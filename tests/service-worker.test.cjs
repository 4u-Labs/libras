const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
test('v31 activation preserves caches belonging to other applications', async () => {
  const handlers = {}, deleted = [];
  const legacy = 'librasfacil-4ulabs-v' + 30;
  const other = 'other-app-v' + 30;
  const context = { self: { addEventListener: (event,fn) => { handlers[event]=fn; }, clients: { claim: async()=>{} } }, caches: { keys: async()=>[legacy,'librasfacil-4ulabs-v31',other], delete: async key=>{deleted.push(key);return true;} } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../sw.js'),'utf8'),context);
  let done; handlers.activate({waitUntil:p=>{done=p;}});await done;
  assert.deepEqual(deleted,[legacy]);
});
