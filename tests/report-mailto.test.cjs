const test=require('node:test'),assert=require('node:assert/strict');
const {reportMailto,TEXT}=require('../experience.js');
test('email fallback prepares a draft for the fixed support recipient, preserving Unicode and escaping fields',()=>{
 const input={signId:'GRIPE',signLabel:'Gripe',category:'Imagem',message:'Imagem com dúvida & sem diagnóstico\nLinha 2',name:'Nome & bcc=outro@example.com',email:''};
 const url=new URL(reportMailto(input));
 assert.equal(url.protocol,'mailto:');assert.equal(url.pathname,'fbr4g4@gmail.com');
 assert.deepEqual([...url.searchParams.keys()],['subject','body']);
 assert.match(url.searchParams.get('body'),/Imagem com dúvida & sem diagnóstico\nLinha 2/);
 assert.equal(url.searchParams.has('bcc'),false);
 assert.deepEqual(Object.keys(TEXT.pt).sort(),Object.keys(TEXT.en).sort());
});
