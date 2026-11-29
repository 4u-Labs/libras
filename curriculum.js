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
    },
    {
      id: 'cores',
      icon: '🎨',
      titlePt: 'Cores',
      titleEn: 'Colors',
      descPt: 'Vermelho, azul, amarelo, verde, preto e branco no dia a dia.',
      descEn: 'Red, blue, yellow, green, black, and white in everyday use.',
      color: '#ef4444'
    },
    {
      id: 'semana',
      icon: '📅',
      titlePt: 'Dias da Semana',
      titleEn: 'Days of the Week',
      descPt: 'Segunda a sexta, domingo e organização da rotina semanal.',
      descEn: 'Monday through Friday, Sunday, and weekly routine.',
      color: '#06b6d4'
    },
    {
      id: 'escola',
      icon: '🏫',
      titlePt: 'Escola & Estudos',
      titleEn: 'School & Study',
      descPt: 'Escola, professor, aluno, livro, caderno e prova.',
      descEn: 'School, teacher, student, book, notebook, and exam.',
      color: '#3b82f6'
    },
    {
      id: 'alimentos',
      icon: '🍽️',
      titlePt: 'Alimentos & Bebidas',
      titleEn: 'Food & Drinks',
      descPt: 'Café, leite, pão, arroz, fruta e suco na mesa.',
      descEn: 'Coffee, milk, bread, rice, fruit, and juice at the table.',
      color: '#f97316'
    },
    {
      id: 'paises',
      icon: '🌎',
      titlePt: 'Países',
      titleEn: 'Countries',
      descPt: 'Brasil, Estados Unidos, Portugal, Argentina, Japão e França.',
      descEn: 'Brazil, USA, Portugal, Argentina, Japan, and France.',
      color: '#10b981'
    },
    {
      id: 'estados',
      icon: '🗺️',
      titlePt: 'Estados do Brasil',
      titleEn: 'Brazilian States',
      descPt: 'São Paulo, Rio de Janeiro, Minas Gerais, Bahia, Paraná e RS.',
      descEn: 'São Paulo, Rio de Janeiro, Minas Gerais, Bahia, Paraná & RS.',
      color: '#22c55e'
    },
    {
      id: 'famosos',
      icon: '⭐',
      titlePt: 'Personalidades',
      titleEn: 'Brazilian Icons',
      descPt: 'Sinais próprios de ícones brasileiros: Pelé, Senna, Silvio, Xuxa, Neymar e Lula.',
      descEn: 'Name signs of Brazilian icons: Pelé, Senna, Silvio, Xuxa, Neymar & Lula.',
      color: '#eab308'
    },
    {
      id: 'fe',
      icon: '🕊️',
      titlePt: 'Religioso & Fé',
      titleEn: 'Faith & Peace',
      descPt: 'Deus, Jesus, Igreja, Orar, Bíblia e Paz com respeito.',
      descEn: 'God, Jesus, Church, Pray, Bible, and Peace.',
      color: '#c084fc'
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
    }),

    // --- TRILHA 6: CORES (6) ---
    s('VERMELHO', 'cores', 'Vermelho', 'Red', '🟥', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'down',
      hsPt: 'Indicador tocando o lábio inferior descendo suavemente', hsEn: 'Index touching lower lip moving gently down',
      locPt: 'Lábio inferior / Queixo', locEn: 'Lower lip / Chin'
    }),
    s('AZUL', 'cores', 'Azul', 'Blue', '🟦', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'arc', face: 'happy',
      hsPt: 'Mão aberta em movimento lateral fluido (A para L)', hsEn: 'Open hand gliding sideways (A to L motion)',
      movPt: 'Movimento lateral em arco', movEn: 'Sideways arc motion'
    }),
    s('AMARELO', 'cores', 'Amarelo', 'Yellow', '🟨', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'down',
      hsPt: 'Indicador deslizando suavemente na lateral do nariz', hsEn: 'Index sliding down along side of nose',
      locPt: 'Lateral do nariz', locEn: 'Side of nose'
    }),
    s('VERDE', 'cores', 'Verde', 'Green', '🟩', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'forward', palm: 'in',
      hsPt: 'Mão direita em V deslizando sobre o dorso da mão esquerda', hsEn: 'Right V-hand sliding over back of left hand',
      locPt: 'Dorso da mão de apoio', locEn: 'Back of support hand'
    }),
    s('PRETO', 'cores', 'Preto', 'Black', '⬛', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'circle',
      hsPt: 'Punho fechado com giro suave na têmpora/testa', hsEn: 'Closed fist rotating gently at temple/forehead',
      locPt: 'Têmpora / Testa', locEn: 'Temple / Forehead'
    }),
    s('BRANCO', 'cores', 'Branco', 'White', '⬜', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'forward', palm: 'in',
      hsPt: 'Mão aberta deslizando pelo antebraço em direção ao pulso', hsEn: 'Open hand sliding along forearm toward wrist',
      locPt: 'Antebraço', locEn: 'Forearm'
    }),

    // --- TRILHA 7: DIAS DA SEMANA (6) ---
    s('SEGUNDA', 'semana', 'Segunda-feira', 'Monday', '2️⃣', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'forehead', motion: 'tap',
      hsPt: 'Configuração de 2 vibrando suavemente na têmpora', hsEn: 'Number 2 handshape tapping gently at temple',
      locPt: 'Têmpora', locEn: 'Temple'
    }),
    s('TERCA', 'semana', 'Terça-feira', 'Tuesday', '3️⃣', {
      f: ['curled', 'ext', 'ext', 'ext', 'curled'], loc: 'forehead', motion: 'tap',
      hsPt: 'Configuração de 3 vibrando suavemente na têmpora', hsEn: 'Number 3 handshape tapping gently at temple',
      locPt: 'Têmpora', locEn: 'Temple'
    }),
    s('QUARTA', 'semana', 'Quarta-feira', 'Wednesday', '4️⃣', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'tap',
      hsPt: 'Configuração de 4 vibrando suavemente na têmpora', hsEn: 'Number 4 handshape tapping gently at temple',
      locPt: 'Têmpora', locEn: 'Temple'
    }),
    s('QUINTA', 'semana', 'Quinta-feira', 'Thursday', '5️⃣', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'tap', spread: true,
      hsPt: 'Mão aberta (5) vibrando suavemente na têmpora', hsEn: 'Open hand (5) tapping gently at temple',
      locPt: 'Têmpora', locEn: 'Temple'
    }),
    s('SEXTA', 'semana', 'Sexta-feira', 'Friday', '📅', {
      f: ['curled', 'bent', 'curled', 'curled', 'curled'], loc: 'face', motion: 'arc',
      hsPt: 'Indicador em gancho (X) riscando a lateral da bochecha', hsEn: 'Hooked index (X) brushing along cheek',
      locPt: 'Bochecha', locEn: 'Cheek'
    }),
    s('DOMINGO', 'semana', 'Domingo', 'Sunday', '☀️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'circle',
      hsPt: 'Mão em D/C fazendo movimento circular suave à frente', hsEn: 'D/C handshape making gentle circle in front',
      movPt: 'Movimento circular', movEn: 'Circular motion'
    }),

    // --- TRILHA 8: ESCOLA & ESTUDOS (6) ---
    s('ESCOLA', 'escola', 'Escola', 'School', '🏫', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'tap',
      hsPt: 'Sinal de CASA seguido de palmas alternadas de ESTUDAR', hsEn: 'HOME roof sign followed by STUDY palm taps',
      locPt: 'Espaço neutro (duas mãos)', locEn: 'Neutral space (two hands)'
    }),
    s('PROFESSOR', 'escola', 'Professor(a)', 'Teacher', '👩‍🏫', {
      f: ['ext', 'ext', 'bent', 'curled', 'curled'], loc: 'forehead', motion: 'forward', face: 'happy',
      hsPt: 'Mão em P próximo à têmpora movendo-se para frente', hsEn: 'P-hand near temple moving forward',
      locPt: 'Têmpora', locEn: 'Temple'
    }),
    s('ALUNO', 'escola', 'Aluno(a)', 'Student', '🎓', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'down',
      hsPt: 'Mão em A na têmpora seguida de palma descendo ao peito', hsEn: 'A-hand at temple followed by palm down to chest',
      locPt: 'Têmpora / Peito', locEn: 'Temple / Chest'
    }),
    s('LIVRO', 'escola', 'Livro', 'Book', '📖', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy', palm: 'up',
      hsPt: 'Duas palmas unidas abrindo-se como um livro', hsEn: 'Both palms together opening like a book',
      movPt: 'Abertura bilateral', movEn: 'Bilateral opening'
    }),
    s('CADERNO', 'escola', 'Caderno', 'Notebook', '📓', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', palm: 'in',
      hsPt: 'Palma esquerda plana e dedos direitos escrevendo sobre ela', hsEn: 'Flat left palm with right fingers writing down on it',
      locPt: 'Palma de apoio', locEn: 'Support palm'
    }),
    s('PROVA', 'escola', 'Prova / Exame', 'Exam / Test', '📝', {
      f: ['ext', 'bent', 'curled', 'curled', 'curled'], motion: 'alternate', pinch: true,
      hsPt: 'Dedos em pinça alternando suavemente à frente', hsEn: 'Pinching fingers alternating gently in front',
      movPt: 'Movimento alternado', movEn: 'Alternating motion'
    }),

    // --- TRILHA 9: ALIMENTOS & BEBIDAS (6) ---
    s('CAFE', 'alimentos', 'Café', 'Coffee', '☕', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'arc', face: 'happy',
      hsPt: 'Mão segurando xícara levando à boca em arco suave', hsEn: 'Hand holding cup curving toward mouth',
      locPt: 'Boca', locEn: 'Mouth'
    }),
    s('LEITE', 'alimentos', 'Leite', 'Milk', '🥛', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'down',
      hsPt: 'Punho vertical abrindo e fechando em movimento de ordenha', hsEn: 'Vertical fist squeezing gently downward',
      movPt: 'Vertical repetido', movEn: 'Repeated vertical motion'
    }),
    s('PAO', 'alimentos', 'Pão', 'Bread', '🍞', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'arc',
      hsPt: 'Mão em concha passando em arco próximo ao queixo/boca', hsEn: 'Cupped hand arcing gently near chin/mouth',
      locPt: 'Boca / Queixo', locEn: 'Mouth / Chin'
    }),
    s('ARROZ', 'alimentos', 'Arroz', 'Rice', '🍚', {
      f: ['ext', 'bent', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'arc', pinch: true,
      hsPt: 'Mão em concha e pinça levando alimento à boca', hsEn: 'Cupped support hand and pinch bringing food to mouth',
      locPt: 'Mão de apoio / Boca', locEn: 'Support hand / Mouth'
    }),
    s('FRUTA', 'alimentos', 'Fruta', 'Fruit', '🍎', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'circle', face: 'happy',
      hsPt: 'Dedos curvados girando suavemente próximo à boca', hsEn: 'Curved fingers rotating gently near mouth',
      locPt: 'Boca', locEn: 'Mouth'
    }),
    s('SUCO', 'alimentos', 'Suco', 'Juice', '🧃', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'arc',
      hsPt: 'Mão em S girando (espremer) seguido de gesto de beber', hsEn: 'S-hand twisting then tipping toward mouth',
      movPt: 'Giro + arco à boca', movEn: 'Twist + arc to mouth'
    }),

    // --- TRILHA 10: PAÍSES (6) ---
    s('BRASIL', 'paises', 'Brasil', 'Brazil', '🇧🇷', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'wave',
      hsPt: 'Mão em B descendo em linha ondulada à frente do corpo', hsEn: 'B-hand moving down in a gentle wave',
      movPt: 'Ondulado para baixo', movEn: 'Wavy downward motion'
    }),
    s('EUA', 'paises', 'Estados Unidos', 'United States', '🇺🇸', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'circle', face: 'happy',
      hsPt: 'Dedos entrelaçados girando suavemente à frente do peito', hsEn: 'Interlaced fingers rotating gently at chest',
      locPt: 'Peito (duas mãos)', locEn: 'Chest (two hands)'
    }),
    s('PORTUGAL', 'paises', 'Portugal', 'Portugal', '🇵🇹', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'arc',
      hsPt: 'Ponta dos dedos no queixo deslizando em arco para fora', hsEn: 'Fingertips at chin gliding outward in an arc',
      locPt: 'Queixo', locEn: 'Chin'
    }),
    s('ARGENTINA', 'paises', 'Argentina', 'Argentina', '🇦🇷', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'down',
      hsPt: 'Dedos curvados descendo em arco elegante à frente', hsEn: 'Curved fingers sweeping downward in front',
      movPt: 'Arco para baixo', movEn: 'Downward arc'
    }),
    s('JAPAO', 'paises', 'Japão', 'Japan', '🇯🇵', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'tap', face: 'happy',
      hsPt: 'Indicador e polegar no canto do olho puxando suavemente', hsEn: 'Thumb and index gently at outer corner of eye',
      locPt: 'Canto do olho', locEn: 'Corner of eye'
    }),
    s('FRANCA', 'paises', 'França', 'France', '🇫🇷', {
      f: ['ext', 'bent', 'ext', 'ext', 'ext'], motion: 'circle', pinch: true,
      hsPt: 'Mão em F girando suavemente o pulso à frente', hsEn: 'F-hand gently rotating wrist in front',
      movPt: 'Giro suave de pulso', movEn: 'Gentle wrist turn'
    }),

    // --- TRILHA 11: ESTADOS DO BRASIL (6) ---
    s('SAO_PAULO', 'estados', 'São Paulo', 'São Paulo', '🏙️', {
      f: ['ext', 'ext', 'bent', 'curled', 'curled'], loc: 'forehead', motion: 'tap', face: 'happy',
      hsPt: 'Mão em P tocando suavemente na têmpora e no peito', hsEn: 'P-hand tapping gently at temple and chest',
      locPt: 'Têmpora / Peito', locEn: 'Temple / Chest'
    }),
    s('RIO_DE_JANEIRO', 'estados', 'Rio de Janeiro', 'Rio de Janeiro', '🏖️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'face', motion: 'down', face: 'happy',
      hsPt: 'Mão em R na lateral do rosto descendo em arco suave', hsEn: 'R-hand beside face sweeping gently down',
      locPt: 'Lateral do rosto', locEn: 'Side of face'
    }),
    s('MINAS_GERAIS', 'estados', 'Minas Gerais', 'Minas Gerais', '⛰️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chin', motion: 'down',
      hsPt: 'Indicador e médio dobrados tocando o queixo descendo', hsEn: 'Index and middle touching chin moving down',
      locPt: 'Queixo', locEn: 'Chin'
    }),
    s('BAHIA', 'estados', 'Bahia', 'Bahia', '🥁', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'circle',
      hsPt: 'Mão em B fazendo movimento circular próximo ao peito', hsEn: 'B-hand making circular motion near chest',
      movPt: 'Circular suave', movEn: 'Gentle circular motion'
    }),
    s('PARANA', 'estados', 'Paraná', 'Paraná', '🌲', {
      f: ['ext', 'ext', 'bent', 'curled', 'curled'], motion: 'circle', face: 'happy',
      hsPt: 'Mão em P girando em círculo à frente do peito', hsEn: 'P-hand circling in front of chest',
      movPt: 'Circular à frente', movEn: 'Circular in front'
    }),
    s('RIO_GRANDE_DO_SUL', 'estados', 'Rio Grande do Sul', 'Rio Grande do Sul', '🧉', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'forward',
      hsPt: 'Mão em L firme movendo-se lateralmente no peito', hsEn: 'L-hand moving firmly sideways across chest',
      movPt: 'Lateral firme', movEn: 'Firm sideways motion'
    }),

    // --- TRILHA 12: PERSONALIDADES BRASILEIRAS (6) ---
    s('PELE', 'famosos', 'Pelé', 'Pelé', '👑', {
      f: ['ext', 'ext', 'bent', 'curled', 'curled'], loc: 'forehead', motion: 'arc', face: 'happy',
      hsPt: 'Mão em P junto à cabeça fazendo arco triunfal para cima', hsEn: 'P-hand near head arcing triumphantly upward',
      locPt: 'Cabeça / Coroa', locEn: 'Head / Crown'
    }),
    s('AYRTON_SENNA', 'famosos', 'Ayrton Senna', 'Ayrton Senna', '🏎️', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'circle',
      hsPt: 'Duas mãos segurando volante imaginário com capacete', hsEn: 'Both hands steering imaginary wheel with helmet',
      locPt: 'Espaço neutro (duas mãos)', locEn: 'Neutral space (two hands)'
    }),
    s('SILVIO_SANTOS', 'famosos', 'Silvio Santos', 'Silvio Santos', '🎙️', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'down', face: 'happy',
      hsPt: 'Sinal característico do microfone no peito com sorriso largo', hsEn: 'Signature chest microphone gesture with big smile',
      locPt: 'Peito', locEn: 'Chest'
    }),
    s('XUXA', 'famosos', 'Xuxa', 'Xuxa', '🌟', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'arc', face: 'happy',
      hsPt: 'Duas mãos na testa fazendo o sinal das chuquinhas', hsEn: 'Both hands at forehead showing signature pigtails',
      locPt: 'Lateral da cabeça', locEn: 'Sides of head'
    }),
    s('NEYMAR', 'famosos', 'Neymar', 'Neymar', '⚽', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'arc',
      hsPt: 'Mão deslizando no topo da cabeça (moicano característico)', hsEn: 'Hand sweeping over top of head (mohawk sign)',
      locPt: 'Topo da cabeça', locEn: 'Top of head'
    }),
    s('LULA', 'famosos', 'Lula', 'Lula', '🧔', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'arc',
      hsPt: 'Sinal próprio próximo ao queixo/barba com movimento curto', hsEn: 'Name sign near chin/beard with short motion',
      locPt: 'Queixo', locEn: 'Chin'
    }),

    // --- TRILHA 13: RELIGIOSO & FÉ (6) ---
    s('DEUS', 'fe', 'Deus', 'God', '✨', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: 'Indicador apontado para cima subindo suavemente', hsEn: 'Index pointing straight up rising gently',
      movPt: 'Subindo para o céu', movEn: 'Rising upward'
    }),
    s('JESUS', 'fe', 'Jesus', 'Jesus', '✝️', {
      f: ['ext', 'ext', 'bent', 'ext', 'ext'], motion: 'tap',
      hsPt: 'Dedo médio tocando suavemente o centro da palma oposta', hsEn: 'Middle finger touching center of opposite palm',
      locPt: 'Palma da mão', locEn: 'Palm of hand'
    }),
    s('IGREJA', 'fe', 'Igreja', 'Church', '⛪', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'up',
      hsPt: 'Mãos em telhado (/\\) com topo unido em torre/cruz', hsEn: 'Hands forming roof (/\\) with steeple peak',
      locPt: 'Espaço neutro (duas mãos)', locEn: 'Neutral space (two hands)'
    }),
    s('ORAR', 'fe', 'Orar / Rezar', 'Pray', '🙏', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'up',
      hsPt: 'Duas palmas unidas à frente do peito em prece serena', hsEn: 'Both palms pressed together at chest in prayer',
      locPt: 'Peito', locEn: 'Chest'
    }),
    s('BIBLIA', 'fe', 'Bíblia', 'Bible', '📜', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', palm: 'up',
      hsPt: 'Palmas unidas abrindo-se como livro sagrado com respeito', hsEn: 'Palms together opening like a sacred book',
      movPt: 'Abertura suave', movEn: 'Gentle opening'
    }),
    s('PAZ', 'fe', 'Paz', 'Peace', '🕊️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', palm: 'up',
      hsPt: 'Duas mãos abertas descendo suavemente para os lados', hsEn: 'Both open hands descending gently outward',
      movPt: 'Descendo aos lados', movEn: 'Descending outward'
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
    { signId: 'POR_FAVOR', promptPt: 'Qual expressão de cortesia é esta?', promptEn: 'Which polite expression is this?', answer: 'POR FAVOR', options: ['POR FAVOR', 'NÃO ENTENDI', 'CANSADO', 'URGENTE'] },
    { signId: 'BRASIL', promptPt: 'Qual país este sinal representa?', promptEn: 'Which country does this sign represent?', answer: 'BRASIL', options: ['BRASIL', 'PORTUGAL', 'ARGENTINA', 'FRANÇA'] },
    { signId: 'ESCOLA', promptPt: 'Qual lugar este sinal indica?', promptEn: 'Which place does this sign indicate?', answer: 'ESCOLA', options: ['ESCOLA', 'IGREJA', 'CASA', 'HOSPITAL'] },
    { signId: 'CAFE', promptPt: 'Qual bebida este sinal representa?', promptEn: 'Which drink does this sign represent?', answer: 'CAFÉ', options: ['CAFÉ', 'LEITE', 'SUCO', 'ÁGUA'] },
    { signId: 'PAZ', promptPt: 'Qual sentimento ou valor este sinal expressa?', promptEn: 'Which value does this sign express?', answer: 'PAZ', options: ['PAZ', 'AMOR', 'AJUDA', 'DOR'] }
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
