const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const C=require('../curriculum.js');
test('audit is incremental and invalidates visual notes after text or image changes',()=>{
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'libras-audit-'));
 try{
  const assets=path.join(temp,'assets/signs-2d');fs.mkdirSync(assets,{recursive:true});
  const image=fs.readFileSync(path.join(__dirname,'../assets/signs-2d/A.webp'));
  fs.writeFileSync(path.join(assets,'A.webp'),image);
  const sign=JSON.parse(JSON.stringify(C.SIGN_MAP.A));
  const save=()=>fs.writeFileSync(path.join(temp,'curriculum.js'),'module.exports='+JSON.stringify({SIGNS:[sign],TRAILS:[{id:'alfabeto'}]})+';');save();
  fs.writeFileSync(path.join(assets,'manifest.json'),JSON.stringify({A:{file:'A.webp',bytes:image.length}}));
  const output=path.join(temp,'report'),cache=path.join(temp,'cache.json'),notes=path.join(temp,'notes.json');
  fs.writeFileSync(notes,'{}');
  const run=(success=true)=>{
   let stdout;
   try{stdout=execFileSync('python3',[path.join(__dirname,'../scripts/audit-acervo.py'),'--root',temp,'--output',output,'--cache',cache,'--notes',notes],{encoding:'utf8'});assert.ok(success,'expected failure');}
   catch(e){if(success)throw e;assert.equal(e.status,1);}
   return JSON.parse(fs.readFileSync(path.join(output,'auditoria-acervo.json'),'utf8'));
  };
  let r=run();assert.equal(r.summary.changedOrNew,1);assert.equal(r.summary.entriesWithTechnicalErrors,0);
  const fingerprint=r.entries[0].fingerprint;
  fs.writeFileSync(notes,JSON.stringify({A:{fingerprint,evidence:'Nota visual sintética de teste.'}}));
  r=run();assert.equal(r.summary.changedOrNew,0);assert.equal(r.summary.documentedReviewFindings,1);
  fs.writeFileSync(notes,JSON.stringify({A:{fingerprint,status:'corrected_pending_linguistic_review',evidence:'Correção visual sintética; sem certificação.'}}));
  r=run();assert.equal(r.summary.documentedReviewFindings,0);assert.equal(r.summary.correctedVisualFindings,1);
  assert.equal(r.entries[0].linguisticStatus,'nao_certificado');
  sign.params.handshapePt+=' Texto alterado.';save();r=run();
  assert.equal(r.summary.changedOrNew,1);assert.equal(r.summary.staleReviews,1);assert.equal(r.entries[0].visualReview,null);
  fs.writeFileSync(path.join(assets,'A.webp'),'invalid image');r=run(false);
  assert.ok(r.entries[0].errors.includes('imagem_nao_decodifica'));assert.equal(r.summary.changedOrNew,1);
  fs.rmSync(path.join(assets,'A.webp'));r=run(false);assert.ok(r.entries[0].errors.includes('imagem_ausente'));
 }finally{fs.rmSync(temp,{recursive:true,force:true});}
});
