const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { SIGNS, TRAILS, SIGN_MAP } = require('../curriculum.js');
const root = path.join(__dirname, '..');
const assetDir = path.join(root, 'assets/signs-2d');
const manifest = JSON.parse(fs.readFileSync(path.join(assetDir, 'manifest.json'), 'utf8'));
test('catalog has 1713 distinct signs and 58 distinct trails', () => {
  assert.equal(SIGNS.length, 1713);
  assert.equal(new Set(SIGNS.map(s => s.id)).size, 1713);
  assert.equal(TRAILS.length, 58);
  assert.equal(new Set(TRAILS.map(t => t.id)).size, 58);
  for (const id of ['politica_historia','musica_instrumentos','herois_astrologia']) assert.ok(TRAILS.some(t => t.id === id));
});
test('all signs have valid metadata and matching manifest WebPs', () => {
  const trails = new Set(TRAILS.map(t => t.id));
  const loc = new Set(['neutral','forehead','chest','chin','cheek','face','arm','neck']);
  assert.equal(Object.keys(manifest).length, 1713);
  for (const sign of SIGNS) {
    assert.ok(trails.has(sign.trail), sign.id);
    assert.ok(loc.has(sign.location), sign.id);
    const file = sign.id === 'Ç' ? 'CEDILHA.webp' : sign.id + '.webp';
    assert.equal(manifest[sign.id]?.file, file, sign.id);
    const bytes = fs.readFileSync(path.join(assetDir, file));
    assert.equal(bytes.subarray(0,4).toString(), 'RIFF', sign.id);
    assert.equal(bytes.subarray(8,12).toString(), 'WEBP', sign.id);
    assert.equal(manifest[sign.id].bytes, bytes.length, sign.id);
    assert.ok(sign.label && sign.labelEn && sign.params.handshapePt && sign.params.handshapeEn, sign.id);
  }
});
test('all 48 marked cultural references disclose regional variation in both languages', () => {
  const ids = [
    'HALLOWEEN','BRUXA','FANTASMA','VAMPIRO','ABOBORA','MORCEGO',
    'CAVEIRA','MONSTRO','ZUMBI','SUSTO','FANTASIA','TEIA_ARANHA',
    'REAL_MADRID','BARCELONA','PSG','MANCHESTER_CITY','LIVERPOOL','BAYERN_MUNIQUE',
    'JUVENTUS','MILAN','INTER_MILAO','BOCA_JUNIORS','RIVER_PLATE','BENFICA',
    'SUPER_HEROI','VILAO','HOMEM_ARANHA','BATMAN','SUPERMAN','MULHER_MARAVILHA',
    'HULK','HOMEM_FERRO','CAPITAO_AMERICA','THOR','WOLVERINE','CORINGA',
    'SIGNO','ESTRELA','PLANETA','ARIES','GEMEOS_SIGNO','CANCER_SIGNO',
    'VIRGEM_SIGNO','LIBRA_SIGNO','SAGITARIO','CAPRICORNIO','AQUARIO','JUPITER'
  ];
  assert.equal(ids.length, 48);
  for (const id of ids) {
    const s=SIGN_MAP[id];assert.ok(s,id);
    assert.match(s.regionPt,/Variação regional/,id);
    assert.match(s.regionEn,/Regional variation/,id);
    assert.doesNotMatch(s.params.handshapePt,/Variação regional:/,id);
    assert.doesNotMatch(s.params.handshapeEn,/Regional variation:/,id);
  }
});
