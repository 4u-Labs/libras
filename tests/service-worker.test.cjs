const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
test('current SW activation preserves caches belonging to other applications', async () => {
  const swSource = fs.readFileSync(path.join(__dirname,'../sw.js'),'utf8');
  const match = swSource.match(/CACHE_NAME\s*=\s*'([^']+)'/);
  assert.ok(match);
  const current = match[1];
  const handlers = {}, deleted = [];
  const legacy = 'librasfacil-4ulabs-v' + 41;
  const other = 'other-app-v' + 35;
  const context = { self: { addEventListener: (event,fn) => { handlers[event]=fn; }, clients: { claim: async()=>{} } }, caches: { keys: async()=>[legacy,current,other], delete: async key=>{deleted.push(key);return true;} } };
  vm.runInNewContext(swSource,context);
  let done; handlers.activate({waitUntil:p=>{done=p;}});await done;
  assert.deepEqual(deleted,[legacy]);
});
test('3d/sw.js activation preserves Libras Fácil and other app caches', async () => {
  const sw3d = fs.readFileSync(path.join(__dirname, '../3d/sw.js'), 'utf8');
  const match = sw3d.match(/CACHE\s*=\s*"([^"]+)"/);
  assert.ok(match);
  const current = match[1];
  const handlers = {}, deleted = [];
  const loc = new URL('https://4u.ia.br/app/libras/3d/sw.js');
  const context = {
    URL,
    self: {
      location: loc,
      addEventListener: (event, fn) => { handlers[event] = fn; },
      clients: { claim: async () => {} },
      skipWaiting: () => {},
    },
    caches: {
      keys: async () => ['autolibras-v1', 'autolibras-v2', current, 'librasfacil-4ulabs-v44', 'other-app-v1'],
      delete: async (key) => { deleted.push(key); return true; },
    },
  };
  vm.runInNewContext(sw3d, context);
  let done; handlers.activate({ waitUntil: (p) => { done = p; } }); await done;
  assert.deepEqual(deleted, ['autolibras-v1', 'autolibras-v2']);
});
test('3d/sw.js handles navigation requests with query parameters offline', async () => {
  const sw3d = fs.readFileSync(path.join(__dirname, '../3d/sw.js'), 'utf8');
  const handlers = {};
  const context = {
    URL,
    fetch: async () => { throw new Error('offline'); },
    self: {
      location: new URL('https://4u.ia.br/app/libras/3d/sw.js'),
      addEventListener: (event, fn) => { handlers[event] = fn; },
    },
    caches: {
      match: async (url) => ({ ok: true, matchedUrl: url }),
    },
  };
  vm.runInNewContext(sw3d, context);
  let responsePromise;
  handlers.fetch({
    request: { method: 'GET', mode: 'navigate', url: 'https://4u.ia.br/app/libras/3d/index.html?embed=libras&lang=pt' },
    respondWith: (p) => { responsePromise = p; },
  });
  assert.ok(responsePromise);
  const res = await responsePromise;
  assert.equal(res.matchedUrl, 'https://4u.ia.br/app/libras/3d/');
});
test('support session tokens bypass offline caching entirely', () => {
  const handlers = {};
  const context = { URL, self: { location:{origin:'https://4u.ia.br'},addEventListener:(event,fn)=>{handlers[event]=fn;} } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../sw.js'),'utf8'),context);
  let intercepted=false;
  handlers.fetch({request:{method:'GET',url:'https://4u.ia.br/app/libras/report.php'},respondWith:()=>{intercepted=true;}});
  assert.equal(intercepted,false);
});
