const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const C = require('../curriculum.js');
const source = fs.readFileSync(path.join(__dirname, '../app.js'), 'utf8');
function translator(lang = 'pt') {
  const context = vm.createContext({ C, lang, forceSpellLetters: false });
  const start = source.indexOf('  function normToken(');
  const end = source.indexOf('  function renderSpeller()', start);
  assert.ok(start >= 0 && end > start);
  vm.runInContext(source.slice(start, end) + '\nglobalThis.resolve = resolveSpellerItems;globalThis.lookup = lookupWordSign;', context);
  return context;
}
function ids(context, text) {
  return Array.from(context.resolve(text).items).filter(x => x.sign).map(x => x.sign.id);
}
test('Pará remains a state while para in a phrase remains a preposition', () => {
  const t = translator();
  assert.deepEqual(ids(t, 'Pará'), ['PARA']);
  assert.deepEqual(ids(t, 'PARA'), ['PARA']);
  assert.deepEqual(ids(t, 'vou para Pará'), ['IR', 'PARA_DESTINO', 'PARA']);
  assert.deepEqual(ids(t, 'para mim'), ['PARA_DESTINO', 'EU']);
  assert.deepEqual(ids(t, 'pra'), ['PARA_DESTINO']);
  assert.deepEqual(ids(t, 'para destino'), ['PARA_DESTINO']);
  assert.equal(t.lookup('PARA').id, 'PARA');
});
test('existing alias exceptions retain their meanings', () => {
  const t = translator();
  for (const [word, expected] of Object.entries({SIGO:'SEGUIR',USA:'USAR',BEBE:'BEBE',CRIANCA:'CRIANCA',FALAR:'FALAR',CARRO:'CARRO',COLAR:'COLAR',TREM:'TREM',TENIS:'TENIS',COMO:'COMO'})) {
    assert.equal(t.lookup(word)?.id, expected, word);
  }
});
test('every new canonical sign ID remains searchable', () => {
  const t = translator();
  const added = C.SIGNS.slice(1401);
  assert.equal(added.length, 312);
  for (const sign of added) assert.equal(t.lookup(sign.id.replace(/_/g, ' '))?.id, sign.id, sign.id);
});
