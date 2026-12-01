const test = require('node:test');
const assert = require('node:assert/strict');
const { SIGN_MAP } = require('../curriculum.js');
const { evaluateSign } = require('../evaluator.js');
const references = require('../scripts/image-correction-references.json');
const entries = references.entries;
const pending = ['ECOMMERCE','MECANICO','SILVIO_SANTOS','FORTALEZA_FC'];

test('image correction metadata covers the requested signs without touching the Senna exception', () => {
  assert.equal(Object.keys(entries).length, 50);
  assert.equal(entries.AYRTON_SENNA, undefined);
  assert.equal(entries.EXCELENTE, undefined);
  assert.deepEqual(Object.keys(entries).filter(id => entries[id].status === 'pending_reference').sort(), pending.slice().sort());
  for (const [id, record] of Object.entries(entries)) {
    assert.ok(SIGN_MAP[id], id);
    assert.equal(record.linguisticCertification, false, id);
    if (!pending.includes(id)) assert.ok(record.referenceUrls.length, id);
    for (const url of record.referenceUrls) assert.match(url, /^https:\/\//, id);
  }
});

test('documented variants have complete bilingual parameters and supported locations', () => {
  const locations = new Set(['neutral','forehead','chin','chest','face','cheek','neck','arm']);
  for (const id of Object.keys(entries)) {
    const sign = SIGN_MAP[id];
    assert.ok(locations.has(sign.location), id);
    assert.ok(sign.regionPt && sign.regionEn, id);
    assert.doesNotMatch(sign.regionEn, /INES e UFC/, id);
    if (pending.includes(id)) continue;
    for (const field of ['handshape','location','movement','orientation','expression']) {
      for (const lang of ['Pt','En']) {
        const text = sign.params[field + lang];
        assert.ok(typeof text === 'string' && text.trim().length > 0, `${id}.${field}${lang}`);
        assert.doesNotMatch(text, /undefined|\bany\b|\bcurled\b|\bext\b/, `${id}.${field}${lang}`);
      }
    }
  }
  assert.equal(SIGN_MAP.FILOSOFIA.location, 'forehead');
  for (const digit of ['index','middle','ring','pinky']) assert.equal(SIGN_MAP.FILOSOFIA.rule.fingers[digit], 'ext');
  assert.equal(SIGN_MAP.FILOSOFIA.rule.fingers.thumb, 'bent');
});

test('camera heuristic does not certify researched or unresolved multi-parameter signs', () => {
  const landmarks = Array.from({length:21}, (_,i) => ({x:i/30,y:i/25,z:0}));
  for (const id of Object.keys(entries)) {
    assert.equal(SIGN_MAP[id].rule.assessmentLimited, true, id);
    for (const hand of ['left','right']) {
      const result = evaluateSign(landmarks, SIGN_MAP[id], hand, landmarks, 'happy');
      assert.equal(result.assessmentLimited, true, id);
      assert.equal(result.passed, false, id);
    }
  }
});

test('circular pinches are described independently from the alphabetic F shape', () => {
  for (const id of ['JUSTICA','PERFEITO','XICARA','FENEIS']) {
    const sign = SIGN_MAP[id];
    assert.doesNotMatch(sign.params.handshapePt, /\bem F\b/, id);
    assert.doesNotMatch(sign.params.handshapeEn, /\bF-hand|F-shaped/, id);
    assert.match(sign.params.handshapePt, /círculo|circular|pinça/, id);
  }
  assert.match(SIGN_MAP.FAMILIA.params.handshapePt, /contato lateral/);
  assert.match(SIGN_MAP.FENEIS.params.handshapePt, /ligados como elos/);
  assert.match(SIGN_MAP.FENEIS.params.movementPt, /apenas a aproximação, sem contato/);
  assert.match(SIGN_MAP.FENEIS.params.movementEn, /only the approach, without contact/);
  assert.equal(SIGN_MAP.FENEIS.rule.palm, 'front');
  assert.match(SIGN_MAP.PERFEITO.params.handshapePt, /Uma mão ativa/);
  assert.match(SIGN_MAP.PERFEITO.params.handshapeEn, /One active hand/);
});

test('body representations and compound sequence remain explicit in both languages', () => {
  assert.match(SIGN_MAP.CALCANHAR.params.locationPt, /mão passiva.*representando o calcanhar/);
  assert.match(SIGN_MAP.CALCANHAR.params.locationEn, /passive hand.*representing the heel/);
  assert.match(SIGN_MAP.COLUNA.params.movementPt, /nuca.*descendente à frente/);
  assert.match(SIGN_MAP.COLUNA.params.movementEn, /nape.*downward in front/);
  assert.match(SIGN_MAP.ESCOLA.params.movementPt, /CASA.*ESTUDAR.*somente ESTUDAR/);
  assert.match(SIGN_MAP.ESCOLA.params.movementEn, /HOUSE.*STUDY.*only STUDY/);
  for (const id of ['FRANCA','FRANCES']) {
    assert.deepEqual(SIGN_MAP[id].rule.fingers, SIGN_MAP.FRANCA.rule.fingers);
    assert.equal(SIGN_MAP[id].params.handshapePt, SIGN_MAP.FRANCA.params.handshapePt);
  }
  assert.match(SIGN_MAP.COZINHEIRO.params.handshapePt, /ativa fechada/);
});

test('unresolved entries disclose their specific evidence gap without supplying a new sign', () => {
  for (const id of pending) {
    assert.match(SIGN_MAP[id].params.handshapePt, /Ilustração em revisão/);
    assert.match(SIGN_MAP[id].params.handshapeEn, /Illustration under review/);
  }
  assert.match(SIGN_MAP.MECANICO.regionPt, /vídeo.*indisponível/);
  assert.match(SIGN_MAP.FORTALEZA_FC.regionEn, /city sign does not automatically apply/);
});


test('Queen, tea, perfect and heel use the newly selected documented variants', () => {
  const queen = SIGN_MAP.RAINHA;
  assert.match(queen.params.handshapePt, /Uma mão curva/);
  assert.match(queen.params.handshapeEn, /One curved hand/);
  assert.match(queen.params.locationPt, /topo da cabeça/);
  assert.equal(queen.rule.palm, 'down');
  assert.match(queen.regionPt, /p\.262/);
  assert.deepEqual(entries.RAINHA.referenceUrls, ['https://clubedelibras.ufc.br/wp-content/uploads/2023/03/dic-maos-libras.pdf#page=262']);
  const tea = SIGN_MAP.CHA;
  assert.match(tea.params.handshapePt, /ativa fechada.*passiva aberta/);
  assert.match(tea.params.handshapeEn, /Closed active hand.*passive palm/);
  for (const value of Object.values(tea.rule.fingers)) assert.equal(value, 'curled');
  assert.match(tea.regionPt, /CHÁ1/);
  assert.ok(entries.CHA.referenceUrls.some(url => url.endsWith('/cha1Sm_Prog001.mp4')));
  assert.doesNotMatch(tea.regionPt, /indisponível|não foi confirmada/);
  const perfect = SIGN_MAP.PERFEITO;
  assert.match(perfect.params.handshapePt, /Uma mão ativa.*círculo.*outra mão em repouso/);
  assert.match(perfect.params.movementPt, /uma única mão/);
  assert.doesNotMatch(perfect.regionPt, /não foi confirmada/);
  const heel = SIGN_MAP.CALCANHAR;
  assert.match(heel.params.handshapePt, /indicador ativo estendido.*por baixo/);
  assert.match(heel.params.orientationEn, /palm downward.*index pointing upward/);
  assert.equal(heel.rule.fingers.index, 'ext');
  for (const id of ['RAINHA','CHA','PERFEITO','CALCANHAR']) {
    assert.equal(SIGN_MAP[id].rule.assessmentLimited, true);
    assert.equal(entries[id].linguisticCertification, false);
  }
});

test('Senna remains a limited thematic exception with a playful helmet, outside the correction entries', () => {
  const sign = SIGN_MAP.AYRTON_SENNA;
  assert.equal(entries.AYRTON_SENNA, undefined);
  assert.equal(references.thematicException.id, 'AYRTON_SENNA');
  assert.equal(references.thematicException.helmetPartOfSign, false);
  assert.equal(references.thematicException.linguisticCertification, false);
  assert.equal(sign.rule.assessmentLimited, true);
  assert.equal(sign.rule.palm, 'side');
  assert.match(sign.params.orientationPt, /palmas voltadas uma para a outra/);
  assert.match(sign.params.orientationEn, /palms facing each other/);
  assert.match(sign.regionPt, /capacete.*recurso lúdico.*não faz parte do sinal.*não valida o sinal pessoal/);
  assert.match(sign.regionEn, /helmet.*playful.*not part of the sign.*does not validate/);
  const landmarks = Array.from({length:21}, (_,i) => ({x:i/30,y:i/25,z:0}));
  const result = evaluateSign(landmarks, sign, 'right', landmarks, 'happy');
  assert.equal(result.assessmentLimited, true);
  assert.equal(result.passed, false);
});

test('pending images describe observed movement without presenting an unverified sign as instruction', () => {
  for (const id of pending) {
    const sign = SIGN_MAP[id];
    assert.match(sign.params.movementPt, /^Na ilustração,/);
    assert.match(sign.params.movementEn, /^In the illustration,/);
    assert.match(sign.params.orientationPt, /^Na ilustração,/);
    assert.match(sign.params.orientationEn, /^In the illustration,/);
    assert.match(sign.params.handshapePt, /em revisão/);
    assert.equal(entries[id].status, 'pending_reference');
  }
  assert.match(SIGN_MAP.ECOMMERCE.params.movementPt, /indicador toca a palma vertical/);
  assert.match(SIGN_MAP.MECANICO.params.orientationPt, /palma para baixo/);
  assert.equal(SIGN_MAP.MECANICO.face, 'happy');
  assert.match(SIGN_MAP.MECANICO.params.expressionPt, /Sorriso leve/);
  assert.match(SIGN_MAP.MECANICO.params.expressionEn, /Light smile/);
  assert.match(SIGN_MAP.SILVIO_SANTOS.params.movementPt, /punho fechado desce.*peito/);
  assert.match(SIGN_MAP.FORTALEZA_FC.params.movementPt, /círculo.*avança/);
});

test('final perfect image uses an oblique forward palm and linked FENEIS was regenerated', () => {
  assert.equal(SIGN_MAP.PERFEITO.rule.palm, 'front');
  assert.match(SIGN_MAP.PERFEITO.params.orientationPt, /palma para a frente.*oblíqua.*muda durante/);
  assert.match(SIGN_MAP.PERFEITO.params.orientationEn, /palm facing forward.*oblique.*changes during/);
  assert.equal(entries.FENEIS.action, 'regenerate');
});
