const {JSDOM,VirtualConsole}=require('jsdom');
const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict');
const root=require('node:path').join(__dirname,'..');
const html=cp.execFileSync('php',[root+'/index.php'],{encoding:'utf8'});
const errors=[];const console=new VirtualConsole();console.on('jsdomError',e=>errors.push(e.message));
const dom=new JSDOM(html,{url:'http://127.0.0.1:8765/',runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:console});
const w=dom.window,d=w.document;
w.HTMLCanvasElement.prototype.getContext=()=>null;
w.HTMLElement.prototype.scrollIntoView=function(){};
w.HTMLElement.prototype.scrollBy=function(){};
w.HTMLDialogElement.prototype.showModal=function(){this.open=true;};
w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'));};
w.matchMedia=()=>({matches:false,addEventListener(){}});
w.TextEncoder=TextEncoder;w.TextDecoder=TextDecoder;w.AbortController=AbortController;
let postMode='success',sentBody=null,blobs=[];
w.URL.createObjectURL=blob=>{blobs.push(blob);return 'blob:test'};w.URL.revokeObjectURL=()=>{};
w.HTMLAnchorElement.prototype.click=function(){};
w.fetch=async(url,options={})=>{
 if(options.method==='POST') {sentBody=JSON.parse(options.body);return {ok:postMode==='success',status:postMode==='success'?200:503,json:async()=>postMode==='success'?{ok:true,reference:'DOMTEST12345'}:{ok:false,error:'mail_unavailable'}};}
 return {ok:true,status:200,json:async()=>({csrf:'test-token'})};
};
// Keep existing progress to verify migration in the complete app, not only helpers.
w.localStorage.setItem('4u_lang','pt');
w.localStorage.setItem('librasviva_4ulabs_v1',JSON.stringify({xp:125,streak:3,handedness:'left',done:['OI']}));
for(const name of ['curriculum.js','sign-renderer.js','evaluator.js','vision.js','user-library.js','experience.js','app.js']) w.eval(fs.readFileSync(root+'/'+name,'utf8'));
const $=id=>d.getElementById(id),click=id=>$(id).click();
const input=(id,value)=>{$(id).value=value;$(id).dispatchEvent(new w.Event('input',{bubbles:true}));};
const submit=id=>$(id).dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
const saved=()=>JSON.parse(w.localStorage.getItem('librasviva_4ulabs_v1'));
const ids=container=>Array.from($(container).querySelectorAll('.sign-open')).map(e=>e.dataset.id);
const checks=[];
async function main(){
 assert.equal(errors.length,0,errors.join('\n'));
 assert.equal($('panel-home').hidden,false);assert.equal($('panel-learn').hidden,true);
 assert.equal(saved().xp,125);checks.push('App boot and legacy progress migration');
 input('home-search','gripada');assert.equal(ids('home-results')[0],'GRIPE');
 input('home-search','hj');assert.equal(ids('home-results')[0],'HOJE');
 click('tab-dict');input('dict-search','gripada');assert.equal(ids('dict-grid')[0],'GRIPE');
 d.querySelector('#dict-grid [data-favorite="GRIPE"]').click();assert.deepEqual(saved().favorites,['GRIPE']);
 d.querySelector('#dict-grid [data-collection="GRIPE"]').click();assert.equal($('dialog-collection').open,true);
 $('collection-name').value='Saúde & família';submit('collection-form');assert.equal($('dialog-collection').open,false);
 assert.deepEqual(saved().collections[0].signIds,['GRIPE']);
 checks.push('Shared search in home/dictionary; favorite and collection persistence');
 click('tab-library');assert.equal($('library-filter').selectedOptions[0].textContent,'Saúde & família');assert.deepEqual(ids('library-signs'),['GRIPE']);
 click('btn-rename-collection');$('collection-name').value='   ';submit('collection-form');assert.equal($('dialog-collection').open,true);assert.equal($('collection-form-status').dataset.tone,'error');$('dialog-collection').close();
 click('btn-rename-collection');$('collection-name').value='<img src=x onerror=alert(1)>';submit('collection-form');
 assert.equal($('library-filter').selectedOptions[0].textContent,'<img src=x onerror=alert(1)>');assert.equal($('library-filter').querySelector('img'),null);
 click('btn-rename-collection');$('collection-name').value='Saúde';submit('collection-form');
 click('btn-practice-collection');assert.equal($('panel-learn').hidden,false);assert.equal($('cur-sign-title').textContent,'Gripe');
 click('btn-collection-sign');$('collection-choice').value=saved().collections[0].id;$('collection-choice').dispatchEvent(new w.Event('change'));submit('collection-form');assert.equal(saved().collections[0].signIds.length,1);
 click('tab-library');click('btn-edit-kit');assert.equal($('panel-kit').hidden,false);assert.equal($('kit-selected-count').textContent,'1');
 input('kit-search','hj');assert.equal($('kit-picker').querySelector('button').dataset.id,'HOJE');
 $('kit-picker').querySelector('button').click();assert.equal($('kit-selected-count').textContent,'2');
 input('kit-search','enjoadas');assert.equal($('kit-picker').querySelector('button').dataset.id,'ENJOO');
 $('kit-picker').querySelector('button').click();click('btn-save-kit');$('collection-name').value='Kit editável';submit('collection-form');assert.equal(saved().collections.length,2);
 checks.push('Collections: rename, escaped names, practice, duplicate prevention, Kit editing and search');
 click('tab-library');click('btn-export-progress');assert.equal(blobs.length,1);
 const imported=w.LibrasLibrary.createBackup({...saved(),xp:999,favorites:['HOJE']},w.LibrasCurriculum.SIGN_MAP);
 Object.defineProperty($('import-progress'),'files',{configurable:true,value:[{size:500,text:async()=>JSON.stringify(imported)}]});
 $('import-progress').dispatchEvent(new w.Event('change'));await new Promise(r=>setImmediate(r));
 assert.equal($('dialog-confirm').open,true);assert.equal(saved().xp,125,'import must not replace before confirmation');
 click('btn-confirm-action');assert.equal(saved().xp,999);assert.deepEqual(saved().favorites,['HOJE']);
 checks.push('Export, import preview and confirmed replacement');
 click('tab-dict');input('dict-search','gripada');d.querySelector('#dict-grid [data-report="GRIPE"]').click();
 assert.equal($('dialog-report').open,true);assert.match($('report-sign-summary').textContent,/GRIPE/);
 $('report-message').value='Teste técnico sem informações pessoais.';postMode='error';submit('report-form');await new Promise(r=>setImmediate(r));
 assert.equal($('report-status').dataset.tone,'error');assert.equal($('report-message').value,'Teste técnico sem informações pessoais.');
 postMode='success';submit('report-form');await new Promise(r=>setImmediate(r));
 assert.equal(sentBody.signId,'GRIPE');assert.equal(sentBody.csrf,'test-token');assert.equal($('report-status').dataset.tone,'success');
 checks.push('Report modal prefilled, transport failure preserves input, success confirmation');
 $('dialog-report').close();click('btn-lang');assert.equal(d.documentElement.lang,'en');assert.equal($('tab-library').textContent.trim(),'☆ Library');
 click('tab-home');$('tab-home').dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));assert.equal($('tab-learn').getAttribute('aria-selected'),'true');
 assert.equal(d.activeElement.id,'tab-learn');assert.equal($('btn-lang').textContent,'EN | PT');
 assert.equal(errors.length,0,errors.join('\n'));checks.push('PT/EN switch and keyboard tab navigation');
 dom.window.close();
}
require('node:test')('complete DOM flow: search, personal library, safe import, reports, PT/EN and keyboard', async () => {
  try { await main(); } finally { dom.window.close(); }
});
