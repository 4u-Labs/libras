const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const library = require('../user-library.js');
const {SIGN_MAP, TRAILS, SIGNS} = require('../curriculum.js');
const trails = TRAILS.map(trail => trail.id);
const normalize = value => library.normalizeProgress(value, SIGN_MAP, trails);
const parse = value => library.parseBackup(typeof value === 'string' ? value : JSON.stringify(value), SIGN_MAP, trails);
const envelope = progress => ({app: 'libras-facil', schemaVersion: 1, progress});
const legacy = () => ({xp: 125, streak: 3, handedness: 'left', done: ['OI', 'GRIPE']});

test('legacy progress migrates without losing XP, streak, handedness or completed signs', () => {
  const original = legacy();
  const result = normalize(original);
  assert.deepEqual(result, {...original, favorites: [], collections: [], lastSignId: null, lastTrailId: null});
  assert.deepEqual(original, legacy());
  assert.deepEqual(parse(envelope(original)), result);
});

test('all catalog IDs and personal collections survive a complete export/import round trip', () => {
  const original = {...legacy(), done: SIGNS.map(sign => sign.id), favorites: ['HOJE', 'GRIPE', 'Ç'],
    collections: [{id: 'saude-1', name: 'Saúde & família', signIds: ['GRIPE', 'DOENTE', 'DOR_DE_CABECA']}],
    lastSignId: 'GRIPE', lastTrailId: 'saude'};
  const backup = library.createBackup(original, SIGN_MAP, trails);
  assert.equal(backup.app, 'libras-facil');
  assert.equal(backup.schemaVersion, 1);
  assert.ok(Number.isFinite(Date.parse(backup.exportedAt)));
  assert.deepEqual(parse(backup), original);
  backup.progress.favorites.push('OI');
  backup.progress.collections[0].signIds.push('OI');
  assert.deepEqual(original.favorites, ['HOJE', 'GRIPE', 'Ç']);
  assert.equal(original.collections[0].signIds.length, 3);
});

test('normalization removes obsolete IDs, inherited object names and duplicate signs', () => {
  const source = {...legacy(), done: ['OI','OI','NO_SUCH_SIGN','toString','__proto__',1],
    favorites: ['GRIPE','GRIPE','constructor',null], collections: [
      {id: 'home',name: 'Minha casa',signIds: ['OI','OI','NO_SUCH_SIGN']},
      {id: 'home',name: 'Duplicate',signIds: ['GRIPE']},
      {id: '__proto__',name: 'Generated ID',signIds: ['DOENTE']},
      {id: 'empty',name: '   ',signIds: []}, null],
    lastSignId: 'toString', lastTrailId: 'missing'};
  const result = normalize(source);
  assert.deepEqual(result.done, ['OI']);
  assert.deepEqual(result.favorites, ['GRIPE']);
  assert.deepEqual(result.collections, [
    {id:'home',name:'Minha casa',signIds:['OI']},
    {id:'collection-3',name:'Generated ID',signIds:['DOENTE']}
  ]);
  assert.equal(result.lastSignId, null);
  assert.equal(result.lastTrailId, null);
});

test('normalization bounds counters and collection names and returns a safe default for corrupt storage', () => {
  assert.deepEqual(normalize(null), normalize([]));
  assert.deepEqual(normalize('broken'), normalize({}));
  assert.equal(normalize({xp: Infinity}).xp, 0);
  assert.equal(normalize({xp: '125'}).xp, 0);
  assert.equal(normalize({xp: -5, streak: NaN}).xp, 0);
  assert.equal(normalize({xp: -5, streak: NaN}).streak, 1);
  assert.equal(normalize({xp: 12.9, streak: 4.9}).xp, 12);
  assert.equal(normalize({xp: Number.MAX_SAFE_INTEGER}).xp, library.LIMITS.maxXp);
  assert.equal(normalize({streak: Number.MAX_SAFE_INTEGER}).streak, library.LIMITS.maxStreak);
  const large = Array.from({length: 105}, (_, i) => ({id: `c${i}`, name: `\u0000${'🤟'.repeat(90)}\n`, signIds: ['OI']}));
  const result = normalize({collections: large});
  assert.equal(result.collections.length, 100);
  assert.equal(Array.from(result.collections[0].name).length, 80);
  assert.ok(!result.collections[0].name.includes('\u0000'));
});

test('invalid backup envelopes and invalid progress types are rejected before replacement', () => {
  for (const value of [null, [], {}, legacy(), envelope(null), envelope({}),
    {...envelope(legacy()), app:'another-app'},
    envelope({...legacy(), xp: -1}), envelope({...legacy(), streak: 3.5}),
    envelope({...legacy(), handedness: 'both'}), envelope({...legacy(), done: ['OI', 1]}),
    envelope({...legacy(), favorites: {OI:true}}), envelope({...legacy(), lastSignId: 123}),
    envelope({...legacy(), collections: [{id:'../bad',name:'Bad',signIds:[]}]}),
    envelope({...legacy(), collections: [{id:'c1',name:'   ',signIds:[]}]}),
    envelope({...legacy(), collections: Array(101).fill({id:'c',name:'A',signIds:[]})})]) {
    assert.throws(() => parse(value), error => error.code === 'INVALID_BACKUP');
  }
  assert.throws(() => parse('{broken'), error => error.code === 'INVALID_JSON');
  assert.throws(() => parse({...envelope(legacy()), schemaVersion: 2}), error => error.code === 'UNSUPPORTED_BACKUP_VERSION');
});

test('the 2 MB import limit measures UTF-8 bytes as well as JavaScript string length', () => {
  assert.throws(() => parse(' '.repeat(library.LIMITS.maxBackupBytes + 1)), error => error.code === 'BACKUP_TOO_LARGE');
  const value = envelope(legacy());
  value.padding = '🤟'.repeat(600000);
  const text = JSON.stringify(value);
  assert.ok(text.length < library.LIMITS.maxBackupBytes);
  assert.throws(() => parse(text), error => error.code === 'BACKUP_TOO_LARGE');
});

test('unrecognized properties cannot pollute prototypes or escape into saved progress', () => {
  const text = '{"app":"libras-facil","schemaVersion":1,"progress":{"xp":1,"streak":1,"handedness":"right","done":["OI"],"__proto__":{"polluted":true},"constructor":{"prototype":{"polluted":true}}}}';
  const result = parse(text);
  assert.equal({}.polluted, undefined);
  assert.equal(Object.prototype.hasOwnProperty.call(result, '__proto__'), false);
  assert.equal(Object.prototype.hasOwnProperty.call(result, 'constructor'), false);
  assert.deepEqual(result.done, ['OI']);
  assert.equal(normalize({...legacy(), collections:[{id:'text',name:'<img src=x onerror=alert(1)>',signIds:[]}]}).collections[0].name,
    '<img src=x onerror=alert(1)>'); // UI must render names as text, never innerHTML.
});

test('trail IDs can be derived from the catalog and the browser UMD API is available', () => {
  assert.equal(library.normalizeProgress({lastTrailId:'saude'}, SIGN_MAP).lastTrailId, 'saude');
  const context = {window:{}};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../user-library.js'),'utf8'), context);
  assert.equal(typeof context.window.LibrasLibrary.normalizeProgress, 'function');
  assert.equal(typeof context.window.LibrasLibrary.createBackup, 'function');
  assert.equal(typeof context.window.LibrasLibrary.parseBackup, 'function');
});

test('collection IDs cannot collide with reserved UI values', () => {
  const result = normalize({...legacy(), collections: [
    {id: 'favorites', name: 'A', signIds: ['OI']},
    {id: 'new', name: 'B', signIds: ['GRIPE']}
  ]});
  assert.deepEqual(result.collections.map(entry => entry.id), ['collection-1','collection-2']);
  assert.throws(() => parse(envelope({...legacy(),collections:[{id:'favorites',name:'A',signIds:[]}]})), error => error.code === 'INVALID_BACKUP');
});
