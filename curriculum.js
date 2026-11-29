/*
 * Copyright (C) 2026 Fabiano Braga // 4u-Labs (4u.ia.br)
 * Licensed under GNU AGPL-3.0
 */
(function (root) {
  'use strict';

  const TRAILS = [
    {
      id: 'alfabeto',
      icon: '🔤',
      titlePt: 'Alfabeto & Números',
      titleEn: 'Alphabet & Numbers',
      descPt: '27 letras (incluindo H, J, K, X, Z, Ç com movimento) + números 0 a 9.',
      descEn: '27 letters (including dynamic H, J, K, X, Z, Ç) + numbers 0 to 9.',
      color: '#14b8a6'
    },
    {
      id: 'familia',
      icon: '🏠',
      titlePt: 'Família & Casa',
      titleEn: 'Family & Home',
      descPt: 'Rotina diária, carinho, sentimentos e sinais essenciais em casa.',
      descEn: 'Daily routine, affection, feelings, and essential home signs.',
      color: '#f59e0b'
    },
    {
      id: 'amigos',
      icon: '🤝',
      titlePt: 'Amigos & Dia a Dia',
      titleEn: 'Friends & Daily Life',
      descPt: 'Cumprimentos naturais, trabalho, estudo e conversas cotidianas.',
      descEn: 'Natural greetings, work, study, and everyday conversations.',
      color: '#38bdf8'
    },
    {
      id: 'saude',
      icon: '🩺',
      titlePt: 'Saúde & Emergência',
      titleEn: 'Health & Emergency',
      descPt: 'Sinais vitais para pedir ajuda, falar de dor, médico e remédio.',
      descEn: 'Vital signs for asking help, pain, doctor, and medicine.',
      color: '#f43f5e'
    },
    {
      id: 'expressoes',
      icon: '🎭',
      titlePt: 'Expressões & Diálogos',
      titleEn: 'Expressions & Dialogs',
      descPt: 'Perguntas, negações e expressões faciais que mudam o sentido.',
      descEn: 'Questions, negations, and facial expressions that shift meaning.',
      color: '#a78bfa'
    }
  ];

  // Compact builder for sign entries
  function s(id, trail, label, labelEn, emoji, cfg) {
    const f = cfg.f; // [thumb, index, middle, ring, pinky] ('ext'|'bent'|'curled'|'any')
    const fingers = { thumb: f[0], index: f[1], middle: f[2], ring: f[3], pinky: f[4] };
    const motion = cfg.motion || null;
    const face = cfg.face || 'neutral';
    const location = cfg.loc || 'neutral';
    const palm = cfg.palm || 'front';
    const spread = !!cfg.spread;
    const pinch = !!cfg.pinch;

    return {
      id,
      trail,
      label,
      labelEn,
      emoji,
      dynamic: motion || false,
      face,
      location,
      regionPt: cfg.regPt || 'Uso amplo em todo o Brasil.',
      regionEn: cfg.regEn || 'Widely used across Brazil.',
      params: {
        handshapePt: cfg.hsPt || `Polegar ${f[0]}, Indicador ${f[1]}, Médio ${f[2]}`,
        handshapeEn: cfg.hsEn || `Thumb ${f[0]}, Index ${f[1]}, Middle ${f[2]}`,
        locationPt: cfg.locPt || (location === 'neutral' ? 'Espaço neutro' : location),
        locationEn: cfg.locEn || (location === 'neutral' ? 'Neutral space' : location),
        movementPt: cfg.movPt || (motion ? 'Com movimento contínuo' : 'Estático (parado)'),
        movementEn: cfg.movEn || (motion ? 'Continuous motion' : 'Static (held)'),
        orientationPt: cfg.oriPt || (palm === 'front' ? 'Palma para frente' : palm === 'in' ? 'Palma para dentro' : 'Palma lateral'),
        orientationEn: cfg.oriEn || (palm === 'front' ? 'Palm forward' : palm === 'in' ? 'Palm inward' : 'Palm sideways'),
        expressionPt: cfg.expPt || (face === 'question' ? 'Sobrancelhas levantadas (Pergunta)' : face === 'negation' ? 'Sobrancelha franzida (Negação)' : face === 'happy' ? 'Sorriso leve' : 'Neutra'),
        expressionEn: cfg.expEn || (face === 'question' ? 'Raised eyebrows (Question)' : face === 'negation' ? 'Furrowed brows (Negation)' : face === 'happy' ? 'Light smile' : 'Neutral')
      },
      rule: {
        fingers,
        spread,
        pinch,
        palm,
        motion,
        face
      },
      pose: {
        fingers: {
          thumb: f[0] === 'any' ? 'ext' : f[0],
          index: f[1] === 'any' ? 'curled' : f[1],
          middle: f[2] === 'any' ? 'curled' : f[2],
          ring: f[3] === 'any' ? 'curled' : f[3],
          pinky: f[4] === 'any' ? 'curled' : f[4]
        },
        spread,
        pinch,
        palm,
        motion,
        location,
        face
      }
    };
  }

  const SIGNS = [
    // --- TRILHA 1: ALFABETO (27) + NÚMEROS (10) = 37 sinais ---
    s('A', 'alfabeto', 'Letra A', 'Letter A', '✊', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'],
      hsPt: 'Punho fechado com polegar encostado ao lado', hsEn: 'Closed fist with thumb resting alongside'
    }),
    s('B', 'alfabeto', 'Letra B', 'Letter B', '🖐️', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'],
      hsPt: '4 dedos esticados unidos, polegar dobrado na palma', hsEn: '4 fingers straight together, thumb tucked across palm'
    }),
    s('C', 'alfabeto', 'Letra C', 'Letter C', '🤏', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], palm: 'side',
      hsPt: 'Mão curvada em formato da letra C', hsEn: 'Hand curved into a C shape'
    }),
    s('Ç', 'alfabeto', 'Letra Ç', 'Letter Ç', '〰️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], palm: 'side', motion: 'shake',
      hsPt: 'Formato de C com leve tremor lateral', hsEn: 'C handshape with gentle lateral shake',
      movPt: 'Tremor rápido lateral', movEn: 'Quick lateral shake'
    }),
    s('D', 'alfabeto', 'Letra D', 'Letter D', '☝️', {
      f: ['bent', 'ext', 'curled', 'curled', 'curled'], pinch: true,
      hsPt: 'Indicador esticado; polegar toca os demais dedos', hsEn: 'Index straight up; thumb touches curled fingers'
    }),
    s('E', 'alfabeto', 'Letra E', 'Letter E', '✊', {
      f: ['curled', 'bent', 'bent', 'bent', 'bent'],
      hsPt: 'Dedos curvados em garra, polegar dobrado abaixo', hsEn: 'Fingers bent like claws, thumb tucked below'
    }),
    s('F', 'alfabeto', 'Letra F', 'Letter F', '👌', {
      f: ['bent', 'bent', 'ext', 'ext', 'ext'], pinch: true,
      hsPt: 'Polegar e indicador unidos; 3 dedos esticados', hsEn: 'Thumb & index pinched; 3 fingers extended'
    }),
    s('G', 'alfabeto', 'Letra G', 'Letter G', '☝️', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], palm: 'side',
      hsPt: 'Indicador e polegar apontando juntos para cima/lado', hsEn: 'Index and thumb extended sideways/up'
    }),
    s('H', 'alfabeto', 'Letra H', 'Letter H', '✌️', {
      f: ['ext', 'ext', 'ext', 'curled', 'curled'], spread: true, motion: 'twist',
      hsPt: 'Indicador e médio abertos com giro do punho', hsEn: 'Index & middle extended with wrist twist',
      movPt: 'Giro suave do punho', movEn: 'Gentle wrist twist'
    }),
    s('I', 'alfabeto', 'Letra I', 'Letter I', '🤙', {
      f: ['curled', 'curled', 'curled', 'curled', 'ext'],
      hsPt: 'Apenas o dedo mínimo esticado para cima', hsEn: 'Only pinky finger extended upward'
    }),
    s('J', 'alfabeto', 'Letra J', 'Letter J', '↪️', {
      f: ['curled', 'curled', 'curled', 'curled', 'ext'], motion: 'arc_j',
      hsPt: 'Dedo mínimo esticado desenhando um J no ar', hsEn: 'Pinky extended tracing a J curve in the air',
      movPt: 'Traçar arco em J para baixo e cima', movEn: 'Trace J-shaped curve down and up'
    }),
    s('K', 'alfabeto', 'Letra K', 'Letter K', '✌️', {
      f: ['ext', 'ext', 'ext', 'curled', 'curled'], spread: true, motion: 'nod',
      hsPt: 'Indicador e médio em V com polegar entre eles + elevação', hsEn: 'Index & middle in V, thumb between + upward lift',
      movPt: 'Pequeno impulso para cima', movEn: 'Small upward lift'
    }),
    s('L', 'alfabeto', 'Letra L', 'Letter L', '👆', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'],
      hsPt: 'Polegar e indicador formando L reto', hsEn: 'Thumb & index forming a crisp L'
    }),
    s('M', 'alfabeto', 'Letra M', 'Letter M', '👇', {
      f: ['curled', 'ext', 'ext', 'ext', 'curled'], palm: 'in',
      hsPt: '3 dedos (indicador, médio, anelar) apontados', hsEn: '3 fingers (index, middle, ring) extended'
    }),
    s('N', 'alfabeto', 'Letra N', 'Letter N', '✌️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], palm: 'in',
      hsPt: '2 dedos (indicador e médio) unidos', hsEn: '2 fingers (index and middle) together'
    }),
    s('O', 'alfabeto', 'Letra O', 'Letter O', '⭕', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], pinch: true,
      hsPt: 'Pontas dos dedos unidas formando um círculo O', hsEn: 'Fingertips touching to form an O circle'
    }),
    s('P', 'alfabeto', 'Letra P', 'Letter P', '✌️', {
      f: ['ext', 'ext', 'bent', 'curled', 'curled'], palm: 'side',
      hsPt: 'Indicador à frente, médio inclinado e polegar no meio', hsEn: 'Index forward, middle angled, thumb in between'
    }),
    s('Q', 'alfabeto', 'Letra Q', 'Letter Q', '👇', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], palm: 'in',
      hsPt: 'Indicador e polegar apontando para baixo', hsEn: 'Index and thumb pointing downward'
    }),
    s('R', 'alfabeto', 'Letra R', 'Letter R', '🤞', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'],
      hsPt: 'Indicador e médio cruzados/unidos para cima', hsEn: 'Index and middle crossed/together upward'
    }),
    s('S', 'alfabeto', 'Letra S', 'Letter S', '✊', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'],
      hsPt: 'Punho fechado com polegar cruzado na frente', hsEn: 'Closed fist with thumb across front'
    }),
    s('T', 'alfabeto', 'Letra T', 'Letter T', '✊', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'],
      hsPt: 'Polegar passando entre o indicador e o médio', hsEn: 'Thumb tucked between index and middle'
    }),
    s('U', 'alfabeto', 'Letra U', 'Letter U', '✌️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'],
      hsPt: 'Indicador e médio esticados e bem unidos', hsEn: 'Index and middle straight and pressed together'
    }),
    s('V', 'alfabeto', 'Letra V', 'Letter V', '✌️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], spread: true,
      hsPt: 'Indicador e médio abertos formando um V', hsEn: 'Index and middle spread apart in a V'
    }),
    s('W', 'alfabeto', 'Letra W', 'Letter W', '🤟', {
      f: ['curled', 'ext', 'ext', 'ext', 'curled'], spread: true,
      hsPt: 'Indicador, médio e anelar abertos para cima', hsEn: 'Index, middle, and ring spread upward'
    }),
    s('X', 'alfabeto', 'Letra X', 'Letter X', '🪝', {
      f: ['curled', 'bent', 'curled', 'curled', 'curled'], motion: 'forward',
      hsPt: 'Indicador em gancho puxado para trás', hsEn: 'Hooked index pulled slightly back',
      movPt: 'Puxar em gancho', movEn: 'Hook pull motion'
    }),
    s('Y', 'alfabeto', 'Letra Y', 'Letter Y', '🤙', {
      f: ['ext', 'curled', 'curled', 'curled', 'ext'],
      hsPt: 'Polegar e mínimo bem esticados (estilo hang loose)', hsEn: 'Thumb and pinky extended wide'
    }),
    s('Z', 'alfabeto', 'Letra Z', 'Letter Z', '⚡', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'zig_z',
      hsPt: 'Indicador esticado traçando um Z no ar', hsEn: 'Index extended tracing a Z in the air',
      movPt: 'Zigue-zague em formato de Z', movEn: 'Zig-zag Z trajectory'
    }),
    // Números 0..9
    s('N0', 'alfabeto', 'Número 0', 'Number 0', '0️⃣', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], pinch: true,
      hsPt: 'Mesma forma da letra O', hsEn: 'Same handshape as letter O'
    }),
    s('N1', 'alfabeto', 'Número 1', 'Number 1', '1️⃣', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'],
      hsPt: 'Apenas o indicador levantado', hsEn: 'Only index finger raised'
    }),
    s('N2', 'alfabeto', 'Número 2', 'Number 2', '2️⃣', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], spread: true,
      hsPt: 'Indicador e médio abertos (como V)', hsEn: 'Index and middle spread (like V)'
    }),
    s('N3', 'alfabeto', 'Número 3', 'Number 3', '3️⃣', {
      f: ['curled', 'ext', 'ext', 'ext', 'curled'], spread: true,
      hsPt: 'Indicador, médio e anelar levantados', hsEn: 'Index, middle, and ring raised'
    }),
    s('N4', 'alfabeto', 'Número 4', 'Number 4', '4️⃣', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], spread: true,
      hsPt: '4 dedos abertos, polegar dobrado', hsEn: '4 fingers spread, thumb folded'
    }),
    s('N5', 'alfabeto', 'Número 5', 'Number 5', '5️⃣', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], spread: true,
      hsPt: 'Mão toda aberta com 5 dedos esticados', hsEn: 'All 5 fingers extended open'
    }),
    s('N6', 'alfabeto', 'Número 6', 'Number 6', '6️⃣', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], palm: 'side',
      hsPt: 'Polegar apontado para cima (estilo 6 em Libras)', hsEn: 'Thumb up handshape for 6 in Libras'
    }),
    s('N7', 'alfabeto', 'Número 7', 'Number 7', '7️⃣', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], palm: 'side',
      hsPt: 'Polegar e indicador abertos lateralmente', hsEn: 'Thumb and index open sideways'
    }),
    s('N8', 'alfabeto', 'Número 8', 'Number 8', '8️⃣', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'shake',
      hsPt: 'Mão fechada (S) com leve balanço', hsEn: 'Closed fist (S) with slight shake'
    }),
    s('N9', 'alfabeto', 'Número 9', 'Number 9', '9️⃣', {
      f: ['bent', 'bent', 'ext', 'ext', 'ext'], pinch: true, palm: 'in',
      hsPt: 'Polegar e indicador unidos voltados para dentro', hsEn: 'Thumb & index pinched facing inward'
    }),

    // --- TRILHA 2: FAMÍLIA & CASA (14 sinais) ---
    s('OI', 'familia', 'Oi / Olá', 'Hi / Hello', '👋', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], spread: true, motion: 'wave', face: 'happy',
      hsPt: 'Mão aberta acenando com sorriso leve', hsEn: 'Open hand waving with friendly smile',
      movPt: 'Aceno lateral suave', movEn: 'Gentle side wave'
    }),
    s('OBRIGADO', 'familia', 'Obrigado(a)', 'Thank You', '🙏', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'forward', face: 'happy',
      hsPt: 'Mão plana partindo da testa para frente', hsEn: 'Flat hand moving forward from forehead',
      locPt: 'Testa ➔ Frente', locEn: 'Forehead ➔ Forward',
      movPt: 'Levar a mão à frente com respeito', movEn: 'Move hand forward smoothly'
    }),
    s('POR_FAVOR', 'familia', 'Por favor', 'Please', '🤲', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Mão aberta fazendo círculo suave no peito', hsEn: 'Open palm circling gently on chest',
      locPt: 'Peito', locEn: 'Chest',
      movPt: 'Movimento circular no peito', movEn: 'Circular motion on chest'
    }),
    s('DESCULPA', 'familia', 'Desculpa', 'Sorry', '😔', {
      f: ['ext', 'curled', 'curled', 'curled', 'ext'], loc: 'chin', motion: 'tap',
      hsPt: 'Configuração em Y tocando o queixo', hsEn: 'Y handshape tapping the chin',
      locPt: 'Queixo', locEn: 'Chin',
      regPt: 'Em algumas regiões usa-se a mão em S no peito.', regEn: 'Some regions use an S-hand circling the chest.'
    }),
    s('FAMILIA', 'familia', 'Família', 'Family', '👨‍👩‍👧', {
      f: ['bent', 'bent', 'ext', 'ext', 'ext'], pinch: true, motion: 'circle', face: 'happy',
      hsPt: 'Mão em F desenhando um círculo unindo o grupo', hsEn: 'F handshape tracing a circle together',
      movPt: 'Movimento circular à frente', movEn: 'Circular motion in front'
    }),
    s('MAE', 'familia', 'Mãe', 'Mother', '👩', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'cheek', motion: 'tap', face: 'happy',
      hsPt: 'Mão curvada próxima à bochecha/queixo', hsEn: 'Curved hand near cheek/chin',
      locPt: 'Bochecha / Queixo', locEn: 'Cheek / Chin',
      regPt: 'Geralmente sinalizado com "Mulher" + "Beijo na mão".', regEn: 'Often signed as "Woman" + "Kiss hand".'
    }),
    s('PAI', 'familia', 'Pai', 'Father', '👨', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'tap', face: 'happy',
      hsPt: 'Mão em A/L próxima ao rosto (homem + carinho)', hsEn: 'Hand near chin/cheek (man + affection)',
      locPt: 'Queixo / Bochecha', locEn: 'Chin / Cheek'
    }),
    s('FILHO', 'familia', 'Filho(a)', 'Child / Son / Daughter', '🧒', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'forward', face: 'happy',
      hsPt: 'Mão saindo do peito para frente', hsEn: 'Flat hand moving outward from chest',
      locPt: 'Peito ➔ Frente', locEn: 'Chest ➔ Forward'
    }),
    s('CASA', 'familia', 'Casa', 'Home / House', '🏠', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'nod',
      hsPt: 'Mãos planas formando o telhado de uma casa', hsEn: 'Flat hands forming a house roof shape'
    }),
    s('AGUA', 'familia', 'Água', 'Water', '💧', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'tap',
      hsPt: 'Mão em L com polegar tocando o queixo', hsEn: 'L handshape with thumb tapping chin',
      locPt: 'Queixo', locEn: 'Chin',
      movPt: 'Dois toques leves no queixo', movEn: 'Two light taps on chin'
    }),
    s('COMIDA', 'familia', 'Comer / Comida', 'Eat / Food', '🍽️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], pinch: true, loc: 'chin', motion: 'tap',
      hsPt: 'Dedos unidos levando em direção à boca', hsEn: 'Pinched fingers moving toward mouth',
      locPt: 'Boca / Queixo', locEn: 'Mouth / Chin'
    }),
    s('FELIZ', 'familia', 'Feliz', 'Happy', '😄', {
      f: ['bent', 'bent', 'ext', 'ext', 'ext'], pinch: true, loc: 'chest', motion: 'nod', face: 'happy',
      hsPt: 'Mão em F subindo próximo ao peito com sorriso', hsEn: 'F handshape rising near chest with smile',
      locPt: 'Peito', locEn: 'Chest'
    }),
    s('CANSADO', 'familia', 'Cansado(a)', 'Tired', '😮‍💨', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'forward',
      hsPt: 'Mãos nos ombros/peito caindo para baixo', hsEn: 'Hands on chest/shoulders dropping down'
    }),
    s('AMOR', 'familia', 'Amor / Amar', 'Love', '❤️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Mãos fechadas cruzadas sobre o coração', hsEn: 'Closed fists resting over heart',
      locPt: 'Peito (coração)', locEn: 'Chest (heart)'
    }),

    // --- TRILHA 3: AMIGOS & DIA A DIA (12 sinais) ---
    s('EU', 'amigos', 'Eu', 'I / Me', '🙋', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], palm: 'in', loc: 'chest',
      hsPt: 'Indicador apontando para o próprio peito', hsEn: 'Index finger pointing to own chest',
      locPt: 'Peito', locEn: 'Chest'
    }),
    s('VOCE', 'amigos', 'Você', 'You', '👉', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'forward',
      hsPt: 'Indicador apontando para a pessoa à frente', hsEn: 'Index finger pointing forward to listener'
    }),
    s('AMIGO', 'amigos', 'Amigo(a)', 'Friend', '🫂', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'tap', face: 'happy',
      hsPt: 'Mão aberta tocando o peito com expressão alegre', hsEn: 'Open palm tapping chest with happy expression',
      locPt: 'Peito', locEn: 'Chest'
    }),
    s('TUDO_BEM', 'amigos', 'Tudo bem', 'All good / Fine', '👍', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], palm: 'side', face: 'happy',
      hsPt: 'Polegar positivo para cima com sorriso', hsEn: 'Thumbs-up with a friendly smile'
    }),
    s('SIM', 'amigos', 'Sim', 'Yes', '✅', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'nod', face: 'happy',
      hsPt: 'Punho fechado (S) balançando para cima e baixo', hsEn: 'Closed fist nodding up and down',
      movPt: 'Aceno vertical do punho', movEn: 'Vertical fist nod'
    }),
    s('NAO', 'amigos', 'Não', 'No', '🚫', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'shake', face: 'negation',
      hsPt: 'Indicador balançando para os lados + expressão negativa', hsEn: 'Index waving side-to-side + negative expression',
      movPt: 'Balançar lateralmente', movEn: 'Side-to-side shake'
    }),
    s('TRABALHAR', 'amigos', 'Trabalhar', 'Work', '💼', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'forward',
      hsPt: 'Mãos em L alternando movimento à frente', hsEn: 'L-hands alternating forward motion'
    }),
    s('ESTUDAR', 'amigos', 'Estudar', 'Study', '📚', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'tap',
      hsPt: 'Mão aberta batendo suavemente na palma oposta', hsEn: 'Flat hand tapping opposite palm'
    }),
    s('GOSTAR', 'amigos', 'Gostar', 'Like', '💛', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Mão aberta deslizando em círculo no peito', hsEn: 'Open palm circling gently on chest',
      locPt: 'Peito', locEn: 'Chest'
    }),
    s('QUERER', 'amigos', 'Querer', 'Want', '🙌', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'forward',
      hsPt: 'Mãos em garra puxando em sua direção', hsEn: 'Clawed hands pulling toward yourself'
    }),
    s('HOJE', 'amigos', 'Hoje / Agora', 'Today / Now', '📅', {
      f: ['ext', 'curled', 'curled', 'curled', 'ext'], motion: 'nod',
      hsPt: 'Mãos em Y abaixando juntas à frente', hsEn: 'Y-hands dropping gently in front'
    }),
    s('AMANHA', 'amigos', 'Amanhã', 'Tomorrow', '🌅', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'cheek', motion: 'forward',
      hsPt: 'Dedo médio partindo da têmpora/rosto para frente', hsEn: 'Finger moving forward from cheek/temple',
      locPt: 'Rosto ➔ Frente', locEn: 'Cheek ➔ Forward'
    }),

    // --- TRILHA 4: SAÚDE & EMERGÊNCIA (6 sinais) ---
    s('AJUDA', 'saude', 'Ajuda / Ajudar', 'Help', '🆘', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'nod',
      hsPt: 'Mão em A apoiada na palma aberta subindo', hsEn: 'A-fist lifted upward on open palm',
      movPt: 'Elevar em direção ao peito', movEn: 'Lift upward together'
    }),
    s('DOR', 'saude', 'Dor / Doendo', 'Pain / Hurt', '🤕', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'shake', face: 'negation',
      hsPt: 'Mão em garra/F vibrando no local da dor', hsEn: 'Bent hand shaking near pain area'
    }),
    s('MEDICO', 'saude', 'Médico(a)', 'Doctor', '🩺', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'tap',
      hsPt: 'Indicador tocando o pulso/peito', hsEn: 'Index tapping pulse/chest area'
    }),
    s('REMEDIO', 'saude', 'Remédio', 'Medicine', '💊', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], pinch: true, loc: 'chin', motion: 'tap',
      hsPt: 'Dedos em pinça levando à boca', hsEn: 'Pinched fingers moving toward mouth'
    }),
    s('URGENTE', 'saude', 'Urgente', 'Urgent', '🚨', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], spread: true, motion: 'shake', face: 'question',
      hsPt: 'Mãos abertas balançando rápido', hsEn: 'Open hands shaking quickly'
    }),
    s('HOSPITAL', 'saude', 'Hospital', 'Hospital', '🏥', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'zig_z',
      hsPt: 'Desenhar uma cruz (+) no braço/frente', hsEn: 'Tracing a cross (+) on arm/front'
    }),

    // --- TRILHA 5: EXPRESSÕES FACIAIS & DIÁLOGOS (6 sinais) ---
    s('TUDO_BEM_Q', 'expressoes', 'Tudo bem? (Pergunta)', 'How are you? (Question)', '❓', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], palm: 'side', face: 'question',
      hsPt: 'Polegar para cima + sobrancelhas bem levantadas', hsEn: 'Thumbs-up + raised eyebrows (question)',
      expPt: 'Sobrancelhas levantadas (obrigatório na pergunta!)', expEn: 'Raised eyebrows (required for question!)'
    }),
    s('NAO_QUERO', 'expressoes', 'Não quero (Negação)', "Don't want (Negation)", '🙅', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'shake', face: 'negation',
      hsPt: 'Mão em garra com negação facial e cabeça', hsEn: 'Bent hand with brow furrow & head shake',
      expPt: 'Sobrancelhas franzidas + leve negar de cabeça', expEn: 'Furrowed brows + slight head shake'
    }),
    s('QUAL_NOME', 'expressoes', 'Qual seu nome?', "What's your name?", '🪪', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'tap', face: 'question',
      hsPt: 'Mão em U tocando + sobrancelhas levantadas', hsEn: 'U-hand tap + raised eyebrows (question)'
    }),
    s('POSSO_AJUDAR', 'expressoes', 'Posso ajudar?', 'Can I help?', '🤝', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'forward', face: 'question',
      hsPt: 'Sinal de AJUDA direcionado à pessoa + pergunta', hsEn: 'HELP sign directed forward + question face'
    }),
    s('ENTENDI', 'expressoes', 'Entendi!', 'I understand!', '💡', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'nod', face: 'happy',
      hsPt: 'Indicador na têmpora/testa com aceno positivo', hsEn: 'Index at temple/forehead with positive nod',
      locPt: 'Testa / Têmpora', locEn: 'Forehead / Temple'
    }),
    s('NAO_ENTENDI', 'expressoes', 'Não entendi', "I didn't understand", '😕', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'shake', face: 'negation',
      hsPt: 'Indicador na testa + expressão de dúvida/negação', hsEn: 'Index at forehead + puzzled/negative face',
      locPt: 'Testa / Têmpora', locEn: 'Forehead / Temple'
    })
  ];

  const POCKET_PHRASES = [
    { id: 'p1', pt: 'Oi! Tudo bem?', en: 'Hi! How are you?', signs: ['OI', 'TUDO_BEM_Q'] },
    { id: 'p2', pt: 'Você quer água?', en: 'Do you want water?', signs: ['VOCE', 'QUERER', 'AGUA'] },
    { id: 'p3', pt: 'Posso ajudar?', en: 'Can I help you?', signs: ['POSSO_AJUDAR'] },
    { id: 'p4', pt: 'Muito obrigado(a)!', en: 'Thank you very much!', signs: ['OBRIGADO'] },
    { id: 'p5', pt: 'Qual é o seu nome?', en: "What's your name?", signs: ['QUAL_NOME'] },
    { id: 'p6', pt: 'Estou com dor, preciso de médico', en: 'I am in pain, I need a doctor', signs: ['DOR', 'MEDICO', 'AJUDA'] },
    { id: 'p7', pt: 'Eu gosto da minha família', en: 'I love/like my family', signs: ['EU', 'GOSTAR', 'FAMILIA'] },
    { id: 'p8', pt: 'Desculpa, não entendi', en: "Sorry, I didn't understand", signs: ['DESCULPA', 'NAO_ENTENDI'] }
  ];

  const GRAMMAR_EXAMPLES = [
    {
      ptPhrase: 'Eu vou trabalhar amanhã.',
      enPhrase: 'I will work tomorrow.',
      librasOrder: 'AMANHÃ + EU + TRABALHAR',
      librasSigns: ['AMANHA', 'EU', 'TRABALHAR'],
      notePt: 'Em Libras, marcadores de tempo (AMANHÃ, HOJE) vêm no início da frase, e o verbo não se conjuga.',
      noteEn: 'In Libras, time markers (TOMORROW, TODAY) go first, and verbs are not conjugated.'
    },
    {
      ptPhrase: 'Você está tudo bem?',
      enPhrase: 'Are you doing well?',
      librasOrder: 'VOCÊ + TUDO-BEM? (sobrancelha levantada)',
      librasSigns: ['VOCE', 'TUDO_BEM_Q'],
      notePt: 'A pergunta é feita pela expressão facial (sobrancelhas levantadas), sem precisar da palavra "está".',
      noteEn: 'Questions are marked by raised eyebrows, without auxiliary verbs.'
    },
    {
      ptPhrase: 'Eu não quero água agora.',
      enPhrase: 'I do not want water now.',
      librasOrder: 'AGORA + ÁGUA + EU + NÃO-QUERER (negação facial)',
      librasSigns: ['HOJE', 'AGUA', 'EU', 'NAO_QUERO'],
      notePt: 'Estrutura Tópico-Comentário: tempo/tema primeiro, e a negação aparece no rosto e no verbo.',
      noteEn: 'Topic-Comment structure: time/topic first, negation shown on face and verb.'
    },
    {
      ptPhrase: 'Eu amo minha família e amigos.',
      enPhrase: 'I love my family and friends.',
      librasOrder: 'EU + AMOR + FAMÍLIA + AMIGO',
      librasSigns: ['EU', 'AMOR', 'FAMILIA', 'AMIGO'],
      notePt: 'Artigos ("o, a") e conectivos curtos são dispensados quando o contexto visual já deixa claro.',
      noteEn: 'Articles and short filler words are omitted when visual context is clear.'
    }
  ];

  const L2_EXERCISES = [
    { signId: 'OBRIGADO', promptPt: 'Qual palavra em Português corresponde a este sinal?', promptEn: 'Which Portuguese word matches this sign?', answer: 'OBRIGADO', options: ['OBRIGADO', 'DESCULPA', 'CASA', 'ÁGUA'] },
    { signId: 'AGUA', promptPt: 'Qual palavra em Português corresponde a este sinal?', promptEn: 'Which Portuguese word matches this sign?', answer: 'ÁGUA', options: ['COMIDA', 'ÁGUA', 'MÉDICO', 'FELIZ'] },
    { signId: 'FAMILIA', promptPt: 'Escolha a tradução correta em Português:', promptEn: 'Choose the correct Portuguese word:', answer: 'FAMÍLIA', options: ['AMIGO', 'TRABALHAR', 'FAMÍLIA', 'CASA'] },
    { signId: 'AJUDA', promptPt: 'Em uma emergência, o que este sinal significa?', promptEn: 'In an emergency, what does this sign mean?', answer: 'AJUDA', options: ['AJUDA', 'DOR', 'HOJE', 'SIM'] },
    { signId: 'AMANHA', promptPt: 'Qual marcador de tempo é este?', promptEn: 'Which time marker is this?', answer: 'AMANHÃ', options: ['HOJE', 'AMANHÃ', 'TRABALHAR', 'ESTUDAR'] },
    { signId: 'TUDO_BEM_Q', promptPt: 'Observe a expressão facial! O que esta frase pergunta?', promptEn: 'Watch the facial expression! What does this ask?', answer: 'TUDO BEM?', options: ['TUDO BEM?', 'NÃO QUERO', 'OBRIGADO', 'CASA'] },
    { signId: 'MEDICO', promptPt: 'Qual profissional este sinal representa?', promptEn: 'Which profession does this sign represent?', answer: 'MÉDICO', options: ['FILHO', 'MÉDICO', 'PAI', 'AMIGO'] },
    { signId: 'POR_FAVOR', promptPt: 'Qual expressão de cortesia é esta?', promptEn: 'Which polite expression is this?', answer: 'POR FAVOR', options: ['POR FAVOR', 'NÃO ENTENDI', 'CANSADO', 'URGENTE'] }
  ];

  const SIGN_MAP = Object.fromEntries(SIGNS.map((item) => [item.id, item]));

  // Anatomical choreography overrides for body-anchored, rotated & two-handed signs
  const CHOREO = {
    EU:           { pointTarget: 'chest', handAngle: -Math.PI / 2 },
    VOCE:         { pointTarget: 'viewer' },
    AJUDA:        { twoHands: 'help' },
    POSSO_AJUDAR: { twoHands: 'help_forward' },
    CASA:         { twoHands: 'roof' },
    FAMILIA:      { twoHands: 'circle_together', shape: 'F' },
    AMOR:         { twoHands: 'hug_heart' },
    TRABALHAR:    { twoHands: 'alternate_forward', shape: 'L' },
    ESTUDAR:      { twoHands: 'study_tap' },
    QUERER:       { twoHands: 'pull_in' },
    HOJE:         { twoHands: 'drop_together', shape: 'Y' },
    URGENTE:      { twoHands: 'mirror_shake' },
    CANSADO:      { twoHands: 'drop_shoulders' },
    M:            { handAngle: Math.PI, shape: 'M' },
    N:            { handAngle: Math.PI, shape: 'N' },
    Q:            { handAngle: Math.PI, shape: 'Q' },
    P:            { handAngle: 0.45, shape: 'P' },
    G:            { handAngle: -0.35, shape: 'G' },
    R:            { crossRM: true, shape: 'R' },
    T:            { shape: 'T' },
    S:            { shape: 'S' },
    B:            { shape: 'B' },
    C:            { shape: 'C' },
    Ç:            { shape: 'Ç' },
    O:            { shape: 'O' },
    F:            { shape: 'F' },
    D:            { shape: 'D' },
    K:            { shape: 'K' },
    X:            { shape: 'X' },
    N0:           { shape: 'N0' },
    N6:           { shape: 'N6' },
    N7:           { shape: 'N7' },
    N9:           { shape: 'N9' }
  };
  for (const [id, extra] of Object.entries(CHOREO)) {
    if (SIGN_MAP[id]) Object.assign(SIGN_MAP[id].pose, extra);
  }

  const api = {
    TRAILS,
    SIGNS,
    SIGN_MAP,
    POCKET_PHRASES,
    GRAMMAR_EXAMPLES,
    L2_EXERCISES
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LibrasCurriculum = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
