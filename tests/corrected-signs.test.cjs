const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { SIGN_MAP, SIGNS } = require('../curriculum.js');
const { evaluateSign } = require('../evaluator.js');
const notes = require('../scripts/audit-findings.json');
const corrected = ['F','T','AUTISMO','TABLET','TARTARUGA'];

test('Brazilian F and T keep three extended fingers and distinguish contact sides', () => {
  for (const id of ['F','T']) {
    const s = SIGN_MAP[id];
    for (const digit of ['middle','ring','pinky']) assert.equal(s.rule.fingers[digit], 'ext');
    assert.equal(s.rule.pinch, false, 'tip-to-tip OK must not be required');
    assert.notEqual(s.emoji, '👌');
  }
  assert.match(SIGN_MAP.F.params.handshapePt, /lateral externa/);
  assert.match(SIGN_MAP.T.params.handshapePt, /lateral interna/);
  assert.match(SIGN_MAP.F.params.handshapeEn, /outer side/);
  assert.match(SIGN_MAP.T.params.handshapeEn, /inner side/);
});

test('autism uses documented finger drumming; tablet and turtle describe empty two-hand poses', () => {
  const a = SIGN_MAP.AUTISMO;
  assert.match(a.params.movementPt, /Tamborilar/);
  assert.match(a.params.handshapeEn, /Both hands open/);
  assert.equal(a.face, 'neutral');
  assert.match(a.regionPt, /figura 12, p\. 139/);
  assert.doesNotMatch(a.params.handshapePt, /[Mm]ão em A/);
  const t = SIGN_MAP.TABLET;
  assert.match(t.params.handshapePt, /Mãos vazias/);
  assert.match(t.params.handshapeEn, /Empty hands/);
  assert.doesNotMatch(t.params.handshapePt, /segurando tablet/);
  assert.equal(t.rule.fingers.index, 'ext');
  assert.match(SIGN_MAP.TARTARUGA.params.orientationPt, /cobertura para baixo/);
  assert.match(SIGN_MAP.TARTARUGA.params.movementPt, /polegar/);
});

test('single-hand heuristic cannot award a pass for contact-side or two-hand corrections', () => {
  const limited = new Set(SIGNS.filter(s=>s.rule.assessmentLimited).map(s=>s.id));
  for (const id of corrected) assert.ok(limited.has(id), id);
  const landmarks = Array.from({length:21}, (_,i)=>({x:i/30,y:i/25,z:0}));
  for (const id of corrected) {
    for (const hand of ['left','right']) {
      const r = evaluateSign(landmarks, SIGN_MAP[id], hand, landmarks, 'happy');
      assert.equal(r.passed, false, id);
      assert.equal(r.assessmentLimited, true, id);
      assert.match(r.tipPt, /modo sem câmera/);
      assert.match(r.tipEn, /no-camera mode/);
    }
  }
  assert.equal(evaluateSign(null, SIGN_MAP.A).assessmentLimited, undefined);
});

test('correction records apply to exact final images and preserve prior findings', () => {
  for (const id of corrected) {
    const bytes = fs.readFileSync(path.join(__dirname,'../assets/signs-2d',id+'.webp'));
    assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'), notes[id].assetSha256, id);
    assert.equal(notes[id].status, 'corrected_pending_linguistic_review');
    assert.ok(notes[id].previousFinding.evidence);
  }
});
