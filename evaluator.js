/*
 * Copyright (C) 2026 Fabiano Braga // 4u-Labs (4u.ia.br)
 * Licensed under GNU AGPL-3.0
 */
(function (root) {
  'use strict';

  const FINGER_NAMES_PT = {
    thumb: 'polegar',
    index: 'indicador',
    middle: 'dedo médio',
    ring: 'anelar',
    pinky: 'mínimo'
  };
  const FINGER_NAMES_EN = {
    thumb: 'thumb',
    index: 'index finger',
    middle: 'middle finger',
    ring: 'ring finger',
    pinky: 'pinky finger'
  };

  function dist2D(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  function angle3D(a, b, c) {
    const abx = a.x - b.x, aby = a.y - b.y;
    const cbx = c.x - b.x, cby = c.y - b.y;
    const dot = abx * cbx + aby * cby;
    const mag = Math.hypot(abx, aby) * Math.hypot(cbx, cby);
    if (mag < 1e-6) return 180;
    const cos = Math.max(-1, Math.min(1, dot / mag));
    return (Math.acos(cos) * 180) / Math.PI;
  }

  function classifyFinger(lm, mcpIdx, pipIdx, dipIdx, tipIdx, palmSize) {
    const wrist = lm[0];
    const mcp = lm[mcpIdx];
    const pip = lm[pipIdx];
    const tip = lm[tipIdx];

    const ang = angle3D(mcp, pip, tip);
    const tipToWrist = dist2D(tip, wrist) / palmSize;
    const pipToWrist = dist2D(pip, wrist) / palmSize;

    if (ang > 152 && tipToWrist > pipToWrist * 1.08) return 'ext';
    if (ang > 105 && tipToWrist > 0.95) return 'bent';
    return 'curled';
  }

  function classifyThumb(lm, palmSize) {
    const wrist = lm[0];
    const pinkyMcp = lm[17];
    const indexMcp = lm[5];
    const ip = lm[3];
    const tip = lm[4];

    const tipToPinky = dist2D(tip, pinkyMcp) / palmSize;
    const tipToIndex = dist2D(tip, indexMcp) / palmSize;
    const ang = angle3D(lm[2], ip, tip);

    if (tipToPinky > 1.25 && tipToIndex > 0.65 && ang > 135) return 'ext';
    if (tipToPinky > 0.80) return 'bent';
    return 'curled';
  }

  function extractFeatures(rawLandmarks, handedness = 'right') {
    if (!rawLandmarks || rawLandmarks.length < 21) return null;
    // Normalize and mirror for left hand if needed
    const lm = rawLandmarks.map((p) => ({
      x: handedness === 'left' ? 1 - p.x : p.x,
      y: p.y,
      z: p.z || 0
    }));

    const palmSize = Math.max(0.04, dist2D(lm[0], lm[9]));

    const fingers = {
      thumb: classifyThumb(lm, palmSize),
      index: classifyFinger(lm, 5, 6, 7, 8, palmSize),
      middle: classifyFinger(lm, 9, 10, 11, 12, palmSize),
      ring: classifyFinger(lm, 13, 14, 15, 16, palmSize),
      pinky: classifyFinger(lm, 17, 18, 19, 20, palmSize)
    };

    const pinchDist = dist2D(lm[4], lm[8]) / palmSize;
    const spreadDist = dist2D(lm[8], lm[12]) / palmSize;

    return {
      fingers,
      pinch: pinchDist < 0.42,
      spread: spreadDist > 0.42,
      palmSize,
      wrist: lm[0],
      indexTip: lm[8],
      pinkyTip: lm[20]
    };
  }

  function evaluateMotion(trajectory, motionType) {
    if (!motionType) return true;
    if (!trajectory || trajectory.length < 8) return false;

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    let totalPath = 0;
    for (let i = 0; i < trajectory.length; i++) {
      const pt = trajectory[i];
      if (pt.x < minX) minX = pt.x;
      if (pt.x > maxX) maxX = pt.x;
      if (pt.y < minY) minY = pt.y;
      if (pt.y > maxY) maxY = pt.y;
      if (i > 0) totalPath += dist2D(trajectory[i - 1], pt);
    }
    const spanX = maxX - minX;
    const spanY = maxY - minY;

    switch (motionType) {
      case 'arc_j':
        return spanY > 0.06 && spanX > 0.04 && totalPath > 0.14;
      case 'zig_z':
        return spanX > 0.07 && spanY > 0.06 && totalPath > 0.18;
      case 'wave':
      case 'shake':
        return spanX > 0.05 && totalPath > 0.12;
      case 'nod':
      case 'tap':
        return spanY > 0.04 && totalPath > 0.09;
      case 'circle':
        return spanX > 0.045 && spanY > 0.045 && totalPath > 0.14;
      case 'forward':
      case 'twist':
        return totalPath > 0.07;
      default:
        return totalPath > 0.06;
    }
  }

  function evaluateSign(rawLandmarks, sign, handedness = 'right', trajectory = [], faceState = 'neutral') {
    // This one-hand heuristic cannot verify contact sides or two-hand coordination.
    if (sign && sign.rule.assessmentLimited) {
      return {
        score: 0, passed: false, assessmentLimited: true, fingerStatus: {}, motionOk: false, faceOk: false,
        tipPt: 'Prática visual: compare com a Bia e a descrição. A webcam não avalia o contato ou a coordenação das mãos deste sinal. Use o modo sem câmera para continuar.',
        tipEn: 'Visual practice: compare with Bia and the description. The webcam does not assess contact or hand coordination for this sign. Use no-camera mode to continue.'
      };
    }
    const feat = extractFeatures(rawLandmarks, handedness);
    if (!feat || !sign) {
      return {
        score: 0,
        passed: false,
        fingerStatus: { thumb: false, index: false, middle: false, ring: false, pinky: false },
        motionOk: false,
        faceOk: false,
        tipPt: 'Mostre sua mão na frente da câmera',
        tipEn: 'Show your hand in front of the camera'
      };
    }

    const rule = sign.rule;
    const fingerStatus = {};
    let matchedFingers = 0;
    let firstBadFinger = null;

    for (const k of ['thumb', 'index', 'middle', 'ring', 'pinky']) {
      const expected = rule.fingers[k];
      const actual = feat.fingers[k];
      let ok = expected === 'any' || expected === actual;
      // Allow slight natural bend tolerance for 'bent' vs 'ext'/'curled'
      if (!ok && expected === 'bent' && (actual === 'ext' || actual === 'curled')) {
        // Keep strict unless pinch handles it
        ok = rule.pinch && (k === 'thumb' || k === 'index') && feat.pinch;
      }
      fingerStatus[k] = ok;
      if (ok) matchedFingers++;
      else if (!firstBadFinger) firstBadFinger = { key: k, expected, actual };
    }

    const pinchOk = !rule.pinch || feat.pinch;
    const motionOk = evaluateMotion(trajectory, rule.motion);
    const faceOk = !rule.face || rule.face === 'neutral' || faceState === rule.face;

    let score = (matchedFingers / 5) * 70;
    if (pinchOk) score += 10;
    if (motionOk) score += 12;
    if (faceOk) score += 8;
    score = Math.round(Math.min(100, score));

    const passed = matchedFingers >= 4 && pinchOk && motionOk && (rule.face === 'neutral' || faceOk);

    // Surgical feedback tip
    let tipPt = 'Perfeito! Mantenha firme!';
    let tipEn = 'Perfect! Hold steady!';

    if (firstBadFinger) {
      const ptN = FINGER_NAMES_PT[firstBadFinger.key];
      const enN = FINGER_NAMES_EN[firstBadFinger.key];
      if (firstBadFinger.expected === 'ext') {
        tipPt = `Estique o ${ptN}`;
        tipEn = `Extend your ${enN}`;
      } else if (firstBadFinger.expected === 'curled') {
        tipPt = `Dobre o ${ptN}`;
        tipEn = `Curl your ${enN}`;
      } else {
        tipPt = `Curve levemente o ${ptN}`;
        tipEn = `Bend your ${enN} slightly`;
      }
    } else if (!pinchOk) {
      tipPt = 'Encoste a ponta do polegar no indicador';
      tipEn = 'Touch thumb tip to index finger';
    } else if (!motionOk) {
      tipPt = `Faça o movimento: ${sign.params.movementPt}`;
      tipEn = `Perform motion: ${sign.params.movementEn}`;
    } else if (!faceOk) {
      tipPt = `Ajuste a expressão: ${sign.params.expressionPt}`;
      tipEn = `Adjust expression: ${sign.params.expressionEn}`;
    }

    return {
      score,
      passed,
      fingerStatus,
      motionOk,
      faceOk,
      tipPt,
      tipEn
    };
  }

  const api = {
    extractFeatures,
    evaluateMotion,
    evaluateSign
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LibrasEvaluator = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
