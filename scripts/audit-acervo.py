#!/usr/bin/env python3
"""Auditoria local incremental. Não usa API, não gera imagens, não aprova Libras."""
import argparse, base64, collections, hashlib, html, io, json, subprocess
from datetime import datetime, timezone
from pathlib import Path
from PIL import Image

VERSION = 1

def fingerprint(sign, manifest_entry, image_bytes):
    metadata = json.dumps({'sign':sign,'manifest':manifest_entry},sort_keys=True,ensure_ascii=False).encode()
    return hashlib.sha256(metadata + b'\0' + image_bytes).hexdigest()

def inspect(sign, entry, path, data):
    errors=[]
    if not entry: errors.append('ausente_no_manifest')
    if data is None: errors.append('imagem_ausente')
    dimensions=None
    if data is not None:
        if entry and entry.get('bytes') != len(data): errors.append('tamanho_diverge_do_manifest')
        try:
            with Image.open(io.BytesIO(data)) as im:
                im.load();dimensions=list(im.size)
                if im.format!='WEBP': errors.append('formato_nao_webp')
                if min(im.size)<128: errors.append('resolucao_muito_baixa')
        except Exception: errors.append('imagem_nao_decodifica')
    params=sign.get('params',{})
    for key in ['handshapePt','handshapeEn','locationPt','locationEn','movementPt','movementEn','orientationPt','orientationEn','expressionPt','expressionEn']:
        if not isinstance(params.get(key),str) or not params[key].strip(): errors.append('texto_ausente:'+key)
    if sign.get('location') not in {'neutral','forehead','chest','chin','cheek','face','arm','neck'}: errors.append('local_invalido')
    if set(sign.get('rule',{}).get('fingers',{})) != {'thumb','index','middle','ring','pinky'}: errors.append('regra_dedos_incompleta')
    if any(v not in {'any','ext','bent','curled'} for v in sign.get('rule',{}).get('fingers',{}).values()): errors.append('valor_dedo_invalido')
    return {'id':sign['id'],'label':sign['label'],'file':str(path),'dimensions':dimensions,'errors':errors}

def run(root, output, cache_path, notes_path=None, full=False):
    root=Path(root).resolve();output=Path(output);output.mkdir(parents=True,exist_ok=True)
    code="const C=require(process.argv[1]);process.stdout.write(JSON.stringify({SIGNS:C.SIGNS,TRAILS:C.TRAILS}));"
    catalog=json.loads(subprocess.check_output(['node','-e',code,str(root/'curriculum.js')],text=True))
    signs=catalog['SIGNS'];manifest=json.loads((root/'assets/signs-2d/manifest.json').read_text())
    cache={}
    if cache_path.exists():
        try:
            previous=json.loads(cache_path.read_text())
            if previous.get('version')==VERSION:cache=previous.get('entries',{})
        except (ValueError,OSError):pass
    notes=json.loads(notes_path.read_text()) if notes_path else {}
    entries={};rows=[];changed=[];hashes=collections.defaultdict(list)
    image_root=(root/'assets/signs-2d').resolve()
    for sign in signs:
        sid=sign['id'];entry=manifest.get(sid);filename=entry.get('file') if entry else ('CEDILHA' if sid=='Ç' else sid)+'.webp'
        path=(image_root/filename).resolve()
        if path.parent != image_root:raise ValueError('Caminho inseguro no manifest: '+sid)
        data=path.read_bytes() if path.is_file() else None
        digest=fingerprint(sign,entry,data or b'')
        if full or cache.get(sid,{}).get('fingerprint')!=digest:
            row=inspect(sign,entry,path,data);changed.append(sid)
        else:row=dict(cache[sid]['result'])
        entries[sid]={'fingerprint':digest,'result':row}
        review=notes.get(sid,{})
        rows.append({**row,'fingerprint':digest,'changed':sid in changed,
            'visualReview':review if review.get('fingerprint')==digest else None,
            'staleReview':bool(review and review.get('fingerprint')!=digest),
            'linguisticStatus':'nao_certificado'})
        if data:hashes[hashlib.sha256(data).hexdigest()].append(sid)
    known=[s['id'] for s in signs]
    counts=collections.Counter(known)
    summary={'catalogSigns':len(signs),'trails':len(catalog['TRAILS']),'changedOrNew':len(changed),'unchanged':len(signs)-len(changed),
        'entriesWithTechnicalErrors':sum(bool(r['errors']) for r in rows),'duplicateIds':[k for k,v in counts.items() if v>1],
        'manifestOrphans':sorted(set(manifest)-set(known)), 'identicalImageGroups':[v for v in hashes.values() if len(v)>1],
        'documentedReviewFindings':sum(bool(r['visualReview']) and r['visualReview'].get('status')!='corrected_pending_linguistic_review' for r in rows),
        'correctedVisualFindings':sum(bool(r['visualReview']) and r['visualReview'].get('status')=='corrected_pending_linguistic_review' for r in rows),
        'staleReviews':sum(r['staleReview'] for r in rows),
        'dynamicEntriesShownAsStaticWebP':sum(bool(s.get('dynamic')) for s in signs),
        'palmFrontMetadata':sum(s.get('rule',{}).get('palm')=='front' for s in signs)}
    report={'generatedAt':datetime.now(timezone.utc).isoformat(),'summary':summary,'limits':[
        'Integridade técnica não comprova configuração de mão, identidade anatômica ou correção em Libras.',
        'Detecção de objetos, fantasias e dedos extras exige revisão visual. O verificador não finge fazer essa detecção.',
        'Os hashes eliminam repetições; toda alteração na imagem ou descrição invalida a nota visual antiga.',
        'Metadados repetidos e gesto estático são indicadores para revisão, não prova de erro linguístico.'],
        'changedIds':changed,'entries':rows}
    (output/'auditoria-acervo.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    queue=[r for r in rows if r['errors'] or r['visualReview'] or r['staleReview'] or r['changed']]
    cards=[]
    for row in queue:
        findings='; '.join(row['errors'])
        review=row['visualReview']
        if review:findings+=(' | ' if findings else '')+review.get('evidence','')
        if row['staleReview']:findings+=' Revisão antiga invalidada: imagem ou texto alterado.'
        if not findings:findings='Pendente de revisão visual e linguística.'
        image=''
        # Embed only documented visual findings: opening the report is local/offline.
        if review and Path(row['file']).is_file():image='<img loading="lazy" src="data:image/webp;base64,'+base64.b64encode(Path(row['file']).read_bytes()).decode()+'" alt="Imagem atual de '+html.escape(row['label'],quote=True)+'">'
        description=next(s['params']['handshapePt'] for s in signs if s['id']==row['id'])
        cards.append('<article data-search="'+html.escape((row['id']+' '+row['label']).lower(),quote=True)+'"><h2>'+html.escape(row['id']+' — '+row['label'])+'</h2>'+image+'<p>'+html.escape(findings)+'</p><p><b>Texto no app:</b> '+html.escape(description)+'</p></article>')
    page='''<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Auditoria do acervo</title><style>body{font:16px system-ui;background:#0b2532;color:#e7f5fa;max-width:1100px;margin:auto;padding:24px}input{padding:12px;width:100%;box-sizing:border-box}article{border:1px solid #277289;border-radius:12px;padding:16px;margin:16px 0;overflow:auto}img{max-width:200px;float:left;margin:0 18px 10px 0}h2{font-size:19px}p{line-height:1.5}a{color:#67e8f9}</style><h1>Auditoria incremental do acervo</h1>'''
    page+='<p>'+html.escape(json.dumps(summary,ensure_ascii=False))+'</p><p><b>Nenhuma aprovação linguística automática.</b> Apenas achados documentados têm imagem incorporada abaixo; demais itens permanecem pendentes.</p><p>Referência do alfabeto: <a href="https://www.gov.br/turismo/pt-br/centrais-de-conteudo-/publicacoes/turismo-acessivel/VOLUME_III_Bem_Atender_no_Turismo_Acessivel.pdf/@@display-file/file">Ministério do Turismo, página 44</a>.</p><input aria-label="Filtrar itens" placeholder="Filtrar por código ou palavra…" id="filter">'+''.join(cards)
    page+='''<script>document.getElementById('filter').addEventListener('input',e=>{const q=e.target.value.toLowerCase();document.querySelectorAll('article').forEach(a=>a.hidden=!a.dataset.search.includes(q));});</script></html>'''
    (output/'auditoria-acervo.html').write_text(page)
    cache_path.parent.mkdir(parents=True,exist_ok=True)
    cache_path.write_text(json.dumps({'version':VERSION,'entries':entries},ensure_ascii=False)+'\n')
    print(json.dumps(summary,ensure_ascii=False))
    return report

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[1])
    parser.add_argument('--output',type=Path,required=True)
    parser.add_argument('--cache',type=Path,required=True)
    parser.add_argument('--notes',type=Path,default=Path(__file__).with_name('audit-findings.json'))
    parser.add_argument('--full',action='store_true')
    args=parser.parse_args()
    result=run(args.root,args.output,args.cache,args.notes,args.full)
    raise SystemExit(1 if result['summary']['entriesWithTechnicalErrors'] or result['summary']['duplicateIds'] else 0)
