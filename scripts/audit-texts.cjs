#!/usr/bin/env node
// Local editorial checks. No API, image generation or linguistic certification.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const PARAM_FIELDS = ['handshapePt','handshapeEn','locationPt','locationEn','movementPt','movementEn','orientationPt','orientationEn','expressionPt','expressionEn'];
const fields = s => Object.fromEntries([
  ['label',s.label],['labelEn',s.labelEn],['regionPt',s.regionPt],['regionEn',s.regionEn],
  ...PARAM_FIELDS.map(k=>[k,(s.params || {})[k]])
]);

function auditSign(sign) {
  const issues = [];
  for (const [field,text] of Object.entries(fields(sign))) {
    if (typeof text !== 'string' || !text.trim()) issues.push({code:'empty_text',field});
    else if (/\b(?:TODO|undefined|null)\b|\$\{|<script/i.test(text)) issues.push({code:'placeholder_or_markup',field});
  }
  const p = sign.params || {};
  if (p.movementPt === 'Com movimento contínuo' || p.movementEn === 'Continuous motion') issues.push({code:'generic_movement'});
  if (sign.regionPt === 'Uso amplo em todo o Brasil.' || sign.regionEn === 'Widely used across Brazil.') issues.push({code:'unsourced_national_usage'});
  if (sign.face !== 'neutral' && (p.expressionPt === 'Neutra' || p.expressionEn === 'Neutral')) issues.push({code:'neutral_expression_conflict'});
  if (/Mímica com mãos vazias, sem objetos nem adereços:|Empty-hand mime, without props or accessories:/.test((p.handshapePt || '')+' '+(p.handshapeEn || ''))) issues.push({code:'production_boilerplate'});
  if (/Variação regional:/.test(p.handshapePt || '') || /Regional variation:/.test(p.handshapeEn || '')) issues.push({code:'duplicated_regional_notice'});
  const pt = p.handshapePt || '', en = p.handshapeEn || '';
  const up = /\bpalmas? (?:direita |esquerda )?para cima\b/i.test(pt);
  const down = /\bpalmas? (?:direita |esquerda )?para baixo\b/i.test(pt);
  if ((up || down) && p.orientationPt === 'Palma para frente' && !/palma (?:esquerda|direita) para (?:frente|baixo|cima)/i.test(pt)) issues.push({code:'explicit_palm_conflict'});
  // These are review leads, not automatic conclusions about Libras correctness.
  if (/\b[A-Z]\/[A-Z]\b|\b(?:em|configuração de) [A-Z] ou\b/.test(pt)) issues.push({code:'alternative_handshapes',referenceRequired:true});
  if (/\b(?:ou|gesto de|gesto suave|sinal próprio|sinal de batismo pessoal)\b/i.test(pt)) issues.push({code:'underspecified_instruction',referenceRequired:true});
  if (/Sinal de (?:pai|mãe) combinado com segundo dedo/i.test(pt)) issues.push({code:'undefined_second_finger',referenceRequired:true});
  if (/\bpeito\b/i.test(pt) && !/barriga|estômago|abdômen/i.test(pt) && /\b(?:stomach|belly|abdomen)\b/i.test(en) && !/\bchest\b/i.test(en)) issues.push({code:'bilingual_body_location',referenceRequired:true});
  if (/\b(?:breaking forearm|apertando o coração)\b/i.test(pt+' '+en)) issues.push({code:'literal_anatomical_action'});
  return issues;
}

function buildReport(signs, baseline = []) {
  const previous = new Map(baseline.map(s=>[s.id,s]));
  const entries = signs.map(s=>{
    const current = fields(s), before = previous.has(s.id) ? fields(previous.get(s.id)) : null;
    const changedFields = before ? Object.keys(current).filter(k=>current[k] !== before[k]).map(k=>({field:k,before:before[k],after:current[k]})) : [];
    return {id:s.id,label:s.label,fields:current,changedFields,issues:auditSign(s),linguisticStatus:'not_certified'};
  });
  const counts = {};
  for (const e of entries) for (const i of e.issues) counts[i.code]=(counts[i.code] || 0)+1;
  return {generatedAt:new Date().toISOString(),scope:'Editorial and internal text consistency; no image-to-text or linguistic approval.',
    summary:{signsChecked:entries.length,textFieldsChecked:entries.reduce((n,e)=>n+Object.keys(e.fields).length,0),
      entriesChanged:entries.filter(e=>e.changedFields.length).length,fieldsChanged:entries.reduce((n,e)=>n+e.changedFields.length,0),
      entriesWithEditorialErrors:entries.filter(e=>e.issues.some(i=>!i.referenceRequired)).length,
      entriesNeedingReference:entries.filter(e=>e.issues.some(i=>i.referenceRequired)).length,issueCounts:counts},entries};
}

function writeReport(report, output) {
  fs.mkdirSync(output,{recursive:true});
  fs.writeFileSync(path.join(output,'revisao-textos.json'),JSON.stringify(report,null,2)+'\n');
  const escape = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const cards = report.entries.map(e=>`<details data-id="${escape(e.id.toLowerCase())}" data-issues="${e.issues.length}" data-changed="${e.changedFields.length}"><summary>${escape(e.id+' — '+e.label)} · ${e.changedFields.length} campos alterados · ${e.issues.length} observações</summary><p>${escape(e.issues.map(i=>i.code).join(', ') || 'Sem alerta nas regras editoriais. Isso não certifica o sinal.')}</p><dl>${Object.entries(e.fields).map(([k,v])=>`<dt>${escape(k)}</dt><dd>${escape(v)}</dd>`).join('')}</dl>${e.changedFields.length?'<h3>Antes → depois</h3>'+e.changedFields.map(c=>`<p><b>${escape(c.field)}</b><br>${escape(c.before)}<br>→ ${escape(c.after)}</p>`).join(''):''}</details>`).join('');
  fs.writeFileSync(path.join(output,'revisao-textos.html'),`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Revisão editorial dos textos</title><style>body{font:16px system-ui;max-width:1100px;margin:auto;padding:20px;background:#0b2532;color:#e7f5fa}details{border:1px solid #277289;border-radius:10px;margin:10px 0;padding:12px}summary{cursor:pointer}input,select{font:inherit;padding:10px;max-width:100%}dt{font-weight:bold;color:#67e8f9}dd{margin:0 0 12px}p{line-height:1.5}</style><h1>Revisão editorial dos textos</h1><p>${escape(JSON.stringify(report.summary))}</p><p>Todos os campos listados passaram pelas verificações locais. Os alertas indicam regras editoriais ou necessidade de referência. A ausência de alerta não valida Libras, não comprova correspondência com a imagem e não substitui revisão linguística.</p><label>Buscar código <input id="search"></label> <label>Exibir <select id="mode"><option value="all">Todos</option><option value="changed">Alterados</option><option value="issues">Com observações</option></select></label>${cards}<script>const filter=()=>{const q=document.getElementById('search').value.toLowerCase(),mode=document.getElementById('mode').value;document.querySelectorAll('details').forEach(d=>{d.hidden=!d.dataset.id.includes(q)||(mode==='changed'&&!Number(d.dataset.changed))||(mode==='issues'&&!Number(d.dataset.issues));});};document.getElementById('search').addEventListener('input',filter);document.getElementById('mode').addEventListener('change',filter);</script></html>`);
}

module.exports = { auditSign,buildReport,writeReport };
if (require.main === module) {
  const args = process.argv.slice(2),get = key => {const i=args.indexOf(key);return i<0?null:args[i+1];};
  const output = get('--output');
  if (!output) {console.error('Usage: node scripts/audit-texts.cjs --output /reports [--baseline /previous-signs.json]');process.exit(2);}
  const baseline = get('--baseline');
  const report = buildReport(require('../curriculum.js').SIGNS,baseline ? JSON.parse(fs.readFileSync(baseline,'utf8')) : []);
  writeReport(report,output);console.log(JSON.stringify(report.summary));
  process.exitCode = report.summary.entriesWithEditorialErrors ? 1 : 0;
}
