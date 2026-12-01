const test = require('node:test');
const assert = require('node:assert/strict');
const {SIGNS,SIGN_MAP} = require('../curriculum.js');
const {auditSign,buildReport} = require('../scripts/audit-texts.cjs');
const clone = id => JSON.parse(JSON.stringify(SIGN_MAP[id]));
const codes = s => auditSign(s).map(i=>i.code);

test('all 1713 entries have 14 readable text fields without known editorial defects',()=>{
  const r = buildReport(SIGNS);
  assert.equal(r.summary.signsChecked,1713);
  assert.equal(r.summary.textFieldsChecked,1713*14);
  assert.equal(r.summary.entriesWithEditorialErrors,0);
  assert.ok(r.entries.every(e=>e.linguisticStatus==='not_certified'));
});

test('missing fields, placeholders and unsupported national usage are detected',()=>{
  const s=clone('A');delete s.params.locationEn;s.params.movementPt='TODO';s.regionEn='Widely used across Brazil.';
  assert.ok(codes(s).includes('empty_text'));
  assert.ok(codes(s).includes('placeholder_or_markup'));
  assert.ok(codes(s).includes('unsourced_national_usage'));
});

test('motion and expression descriptions no longer hide recognized variants behind generic defaults',()=>{
  for(const s of SIGNS){
    assert.notEqual(s.params.movementPt,'Com movimento contínuo',s.id);
    assert.notEqual(s.params.movementEn,'Continuous motion',s.id);
    if(s.face!=='neutral'){
      assert.notEqual(s.params.expressionPt,'Neutra',s.id);
      assert.notEqual(s.params.expressionEn,'Neutral',s.id);
    }
  }
  const s=clone('CHORAR');s.params.expressionPt='Neutra';
  assert.ok(codes(s).includes('neutral_expression_conflict'));
});

test('explicit palm orientation conflicts and bilingual body-location changes are caught',()=>{
  const s=clone('CALMA');s.params.orientationPt='Palma para frente';
  assert.ok(codes(s).includes('explicit_palm_conflict'));
  // Explicit mismatch fixture: the current DOENTE variant uses the backs of the hands.
  const d=clone('DOENTE');d.params.handshapePt='Uma mão na testa e outra no peito';
  d.params.handshapeEn='One hand on forehead and other on stomach';
  assert.ok(codes(d).includes('bilingual_body_location'));
  assert.ok(!codes(SIGN_MAP.DOENTE).includes('bilingual_body_location'));
  assert.match(SIGN_MAP.ACONTECER.params.orientationEn,/start facing down.*face up/);
  assert.match(SIGN_MAP.MORRER.params.orientationEn,/start facing up.*face down/);
});

test('objects are explicitly mimed and literal anatomical actions were removed',()=>{
  for(const id of ['CAFE','CELULAR','JORNALISTA','MOTO','JIU_JITSU','TACA','CAMERA','MICROFONE']){
    assert.match(SIGN_MAP[id].params.handshapePt,/vazi[ao]/);
    assert.match(SIGN_MAP[id].params.handshapeEn,/empty/i);
  }
  assert.doesNotMatch(SIGN_MAP.FRATURA.params.handshapeEn,/breaking forearm/);
  assert.doesNotMatch(SIGN_MAP.INFARTO.params.handshapePt,/apertando o coração/);
});

test('ambiguous instructions remain reference leads rather than automatic approvals',()=>{
  const a=clone('PAI');
  assert.ok(auditSign(a).some(i=>i.code==='alternative_handshapes'&&i.referenceRequired));
  const r=buildReport([a],[{...a,regionPt:'Texto anterior'}]);
  assert.equal(r.summary.entriesWithEditorialErrors,0);
  assert.equal(r.summary.entriesNeedingReference,1);
  assert.equal(r.entries[0].changedFields.length,1);
  assert.equal(r.entries[0].linguisticStatus,'not_certified');
});
