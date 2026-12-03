/*
 * Copyright (C) 2026 Fabiano Braga // 4u-Labs (4u.ia.br)
 * Licensed under GNU AGPL-3.0
 */
(() => {
  'use strict';

  const C = window.LibrasCurriculum;
  const Renderer = window.LibrasSignRenderer;
  const Vision = window.LibrasVision;

  const I18N = {
    pt: {
      hand_right: 'Destro',
      hand_left: 'Canhoto',
      install: '📲 Instalar App',
      donate: '♡ Apoiar',
      help: '❓ Ajuda',
      privacy_strip: '🔒 Sua câmera fica no seu dispositivo — não gravamos nem enviamos imagens.',
      exit_kit: 'Sair do Kit',
      tab_learn: 'Aprender',
      tab_bridge: 'Tradutor & Voz',
      tab_dict_short: 'Dicionário',
      tab_kit: 'Kit Boas-Vindas',
      tab_arcade: 'Arcade',
      tab_dict: 'Dicionário & Ponte',
      tab_l2: 'Português L2',
      home_bridge_lbl: '✍️ Tradutor Rápido:',
      home_bridge_go: 'Traduzir',
      replay: 'Repetir',
      zoom_img: 'Ampliar',
      zoom_reset: 'Ajustar',
      p_hs: 'Configuração',
      p_loc: 'Local',
      p_mov: 'Movimento',
      p_ori: 'Orientação',
      p_exp: 'Expressão Facial',
      practice_title: 'Praticar & Corrigir',
      mode_cam: 'Webcam IA',
      mode_nocam: 'Sem Câmera',
      expand_cam: 'Ampliar',
      normal_cam: 'Normal',
      cam_desc: 'Ative sua câmera local para receber correção dedo a dedo em tempo real.',
      start_cam: 'Ativar Câmera Local',
      stop_cam: 'Desligar Câmera',
      tip_idle: 'Aguardando câmera ou escolha "Sem Câmera" para treinar por quiz.',
      next_sign: 'Próximo Sinal',
      nocam_prompt: 'Observe a animação ao lado e escolha qual sinal está sendo feito:',
      kit_title: '🤝 Kit de Boas-Vindas em Libras',
      kit_desc: 'Crie um link personalizado com seus sinais essenciais para enviar no grupo da família, escola ou trabalho!',
      kit_name_lbl: 'Seu nome ou mensagem curta:',
      kit_selected: 'Sinais selecionados:',
      kit_gen: 'Gerar Link do Kit',
      kit_test: 'Praticar Este Kit',
      print_kit: 'Imprimir Cartilha A4',
      copy: 'Copiar',
      arcade_title: '⚡ Desafio Arcade (60s)',
      arcade_desc: 'Acerte o máximo de sinais em 60 segundos e desafie sua família no WhatsApp!',
      arcade_start: 'Iniciar Desafio (60s)',
      arcade_share: 'Desafiar Família no WhatsApp',
      mem_title: '🃏 Jogo da Memória Visual',
      mem_desc: 'Encontre os 6 pares ligando a ilustração ao sinal em Libras!',
      mem_new: 'Novo Jogo',
      speller_title: '✍️ Tradutor de Frases, Nomes & Voz',
      speller_desc: 'Digite ou fale. A Bia reconhece expressões, sinônimos e flexões; palavras fora do catálogo são soletradas.',
      play_seq: 'Reproduzir em Sequência',
      clear_btn: 'Limpar',
      seq_title: '▶ Tradução em Sequência',
      voice_btn: 'Falar',
      spell_letters: 'Só soletrar',
      export_png: 'Baixar Cartão PNG',
      print_alpha: 'Pôster A4 Alfabeto',
      pocket_title: '⚡ Ponte Rápida de Bolso (Tela Cheia)',
      pocket_desc: 'Precisa se comunicar agora? Toque em uma frase pronta para exibir os sinais em tela cheia.',
      grammar_title: '🧩 Português vs. Gramática da Libras',
      grammar_desc: 'Veja por que Libras não é "Português sinalizado" — tempo e tópico vêm primeiro.',
      dict_title: '📖 Dicionário Visual (1.713 Sinais)',
      trails_badge: '✨ 58 Categorias • 1.713 Sinais',
      trails_hint: 'Escolha um tema e explore Libras com a Bia',
      trails_all: 'Ver Todas (58)',
      trails_collapse: 'Recolher',
      l2_title: '🔄 Modo Bilíngue: Libras ➔ Português (L2)',
      l2_desc: 'Pratique associar o sinal em Libras à palavra ou frase escrita em Português.',
      l2_next: 'Próximo Exercício',
      about_link: 'Sobre',
      privacy_link: 'Privacidade',
      terms_link: 'Termos',
      support_link: 'Suporte',
      eco_title: '4u-Labs — Aplicativos, suporte e comunidade',
      eco_inst: 'Institucional',
      eco_comm: 'Comunidade & Redes',
      eco_portal: 'Portal 4U',
      eco_store: 'Loja de Apps',
      eco_help: 'Central de Ajuda',
      eco_about: 'Sobre 4U',
      eco_terms: 'Termos',
      eco_privacy: 'Privacidade',
      eco_donate: '♡ Apoiar o Projeto (PayPal)',
      help_title: 'Como Usar o Libras Fácil',
      help_1: 'Escolha uma trilha ou abra o Dicionário para ver a animação articulada do sinal.',
      help_2: 'Ative sua câmera local (100% no navegador) para receber correção dedo a dedo em verde/vermelho.',
      help_3: 'Sem câmera? Use o modo "Sem Câmera" para treinar por quiz visual.',
      help_4: 'Use "Kit Boas-Vindas" para criar um link personalizado com seus sinais e mandar para família e amigos!',
      ios_install: 'Para instalar no iOS/Safari: toque em Compartilhar ➔ "Adicionar à Tela de Início".'
    },
    en: {
      hand_right: 'Right-Hand',
      hand_left: 'Left-Hand',
      install: '📲 Install App',
      donate: '♡ Donate',
      help: '❓ Help',
      privacy_strip: '🔒 Your camera stays on your device — images are never recorded or uploaded.',
      exit_kit: 'Exit Kit',
      tab_learn: 'Learn',
      tab_bridge: 'Translator & Voice',
      tab_dict_short: 'Dictionary',
      tab_kit: 'Welcome Kit',
      tab_arcade: 'Arcade',
      tab_dict: 'Dictionary & Bridge',
      tab_l2: 'Portuguese L2',
      home_bridge_lbl: '✍️ Quick Translator:',
      home_bridge_go: 'Translate',
      replay: 'Replay',
      zoom_img: 'Zoom',
      zoom_reset: 'Reset',
      p_hs: 'Handshape',
      p_loc: 'Location',
      p_mov: 'Movement',
      p_ori: 'Orientation',
      p_exp: 'Facial Expression',
      practice_title: 'Practice & Feedback',
      mode_cam: 'Webcam AI',
      mode_nocam: 'No Camera',
      expand_cam: 'Expand',
      normal_cam: 'Normal',
      cam_desc: 'Enable your local webcam for real-time finger-by-finger feedback.',
      start_cam: 'Enable Local Camera',
      stop_cam: 'Stop Camera',
      tip_idle: 'Waiting for camera, or switch to "No Camera" for visual quiz practice.',
      next_sign: 'Next Sign',
      nocam_prompt: 'Watch the animation on the left and pick the matching sign:',
      kit_title: '🤝 Libras Welcome Kit',
      kit_desc: 'Create a custom link with your essential signs to share with family, school, or coworkers!',
      kit_name_lbl: 'Your name or short greeting:',
      kit_selected: 'Selected signs:',
      kit_gen: 'Generate Kit Link',
      kit_test: 'Practice This Kit',
      print_kit: 'Print A4 Booklet',
      copy: 'Copy',
      arcade_title: '⚡ Arcade Blitz (60s)',
      arcade_desc: 'Match as many signs as you can in 60 seconds and challenge your family on WhatsApp!',
      arcade_start: 'Start Challenge (60s)',
      arcade_share: 'Challenge Family on WhatsApp',
      mem_title: '🃏 Visual Memory Game',
      mem_desc: 'Match all 6 pairs linking each Pixar illustration to its Libras sign!',
      mem_new: 'New Game',
      speller_title: '✍️ Phrase, Name & Voice Translator',
      speller_desc: 'Type or speak. Bia recognizes expressions, synonyms and word forms; words outside the catalog are fingerspelled.',
      play_seq: 'Play Sequence',
      clear_btn: 'Clear',
      seq_title: '▶ Sequence Playback',
      voice_btn: 'Speak',
      spell_letters: 'Spell letters only',
      export_png: 'Download PNG Card',
      print_alpha: 'A4 Alphabet Poster',
      pocket_title: '⚡ Quick Pocket Bridge (Fullscreen)',
      pocket_desc: 'Need to communicate right now? Tap a phrase to display its animated signs fullscreen.',
      grammar_title: '🧩 Portuguese vs. Libras Grammar',
      grammar_desc: 'See why Libras is not "signed Portuguese" — time and topic come first.',
      dict_title: '📖 Visual Dictionary (1,713 Signs)',
      trails_badge: '✨ 58 Categories • 1,713 Signs',
      trails_hint: 'Pick a topic and explore Libras with Bia',
      trails_all: 'View All (58)',
      trails_collapse: 'Collapse',
      l2_title: '🔄 Bilingual Mode: Libras ➔ Portuguese (L2)',
      l2_desc: 'Practice matching Libras signs to written Portuguese words and phrases.',
      l2_next: 'Next Exercise',
      about_link: 'About',
      privacy_link: 'Privacy',
      terms_link: 'Terms',
      support_link: 'Support',
      eco_title: '4u-Labs — Apps, support and community',
      eco_inst: 'Institutional',
      eco_comm: 'Community & Social',
      eco_portal: '4U Portal',
      eco_store: 'App Store',
      eco_help: 'Help Center',
      eco_about: 'About 4U',
      eco_terms: 'Terms',
      eco_privacy: 'Privacy',
      eco_donate: '♡ Support Project (PayPal)',
      help_title: 'How to Use Libras Fácil',
      help_1: 'Pick a trail or open the Dictionary to watch the articulated sign animation.',
      help_2: 'Enable your local webcam (100% in-browser) for green/red finger-by-finger coaching.',
      help_3: 'No webcam? Switch to "No Camera" mode for visual quiz training.',
      help_4: 'Use "Welcome Kit" to create a custom sign link and share it with family & friends!',
      ios_install: 'To install on iOS/Safari: tap Share ➔ "Add to Home Screen".'
    }
  };

  // --- State ---
  const STORAGE_KEY = 'librasviva_4ulabs_v1';
  let lang = (() => {
    const u = new URLSearchParams(window.location.search).get('lang');
    if (u === 'pt' || u === 'en') return u;
    const s = localStorage.getItem('4u_lang');
    if (s === 'pt' || s === 'en') return s;
    return (navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en';
  })();

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return window.LibrasLibrary.normalizeProgress(JSON.parse(raw), C.SIGN_MAP);
    } catch (_) {}
    return window.LibrasLibrary.normalizeProgress({}, C.SIGN_MAP);
  }
  const prog = loadProgress();
  let experience = null;
  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prog)); return true; } catch (_) { return false; }
  }

  let currentTrailId = prog.lastTrailId || C.TRAILS[0].id;
  let currentSign = C.SIGN_MAP[prog.lastSignId] || C.SIGNS.find((sign) => sign.trail === currentTrailId) || C.SIGNS[0];
  currentTrailId = currentSign.trail;
  let customKit = null; // { title, signIds }
  let activeSpeed = 1.0;
  let cameraAngle = 'front';
  let camActive = false;
  let holdFrames = 0;
  let signAwarded = false;

  // Renderers
  const demoRenderer = new Renderer(document.getElementById('demo-canvas'));
  const arcadeRenderer = new Renderer(document.getElementById('arcade-canvas'));
  const l2Renderer = new Renderer(document.getElementById('l2-canvas'));
  const pocketRenderer = new Renderer(document.getElementById('pocket-canvas'));
  const vision = new Vision(document.getElementById('cam-video'), document.getElementById('cam-overlay'));

  // --- Subtle Web Audio Chime ---
  let audioCtx = null;
  function playChime(ok = true) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const notes = ok ? [523.25, 659.25, 783.99] : [280, 220];
      notes.forEach((f, i) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now + i * 0.07);
        g.gain.setValueAtTime(0.001, now + i * 0.07);
        g.gain.linearRampToValueAtTime(0.14, now + i * 0.07 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.14);
        osc.connect(g);
        g.connect(audioCtx.destination);
        osc.start(now + i * 0.07);
        osc.stop(now + i * 0.07 + 0.16);
      });
    } catch (_) {}
  }

  function addXp(amount, signId = null) {
    prog.xp += amount;
    if (signId && !prog.done.includes(signId)) prog.done.push(signId);
    saveProgress();
    document.getElementById('xp-val').textContent = prog.xp;
    document.getElementById('streak-val').textContent = prog.streak;
    if (experience) experience.updateHome();
  }

  // --- Learn Tab ---
  function getTrailSigns() {
    if (customKit) {
      return customKit.signIds.map((id) => C.SIGN_MAP[id]).filter(Boolean);
    }
    return C.SIGNS.filter((s) => s.trail === currentTrailId);
  }

  const FEATURED_TRAILS = ['alfabeto', 'familia', 'inclusao_direitos', 'cumprimentos_reg', 'girias_exp', 'amigos'];
  const NEW_TRAIL_BADGES = new Set(['inclusao_direitos', 'cumprimentos_reg', 'girias_exp', 'artes_marciais']);

  function getOrderedTrails() {
    const rank = new Map(FEATURED_TRAILS.map((id, i) => [id, i]));
    return [...C.TRAILS].sort((a, b) => {
      const ra = rank.has(a.id) ? rank.get(a.id) : 999;
      const rb = rank.has(b.id) ? rank.get(b.id) : 999;
      return ra - rb;
    });
  }

  function renderTrails(filterQuery = '') {
    const showcase = document.getElementById('trails-showcase');
    const grid = document.getElementById('trails-grid');
    if (showcase) showcase.hidden = !!customKit;
    grid.hidden = !!customKit;
    const q = (filterQuery || document.getElementById('trails-filter-input')?.value || '').trim().toLowerCase();
    const ordered = getOrderedTrails().filter((t) => {
      if (!q) return true;
      return t.titlePt.toLowerCase().includes(q) || t.titleEn.toLowerCase().includes(q) || t.descPt.toLowerCase().includes(q);
    });
    grid.innerHTML = ordered.map((t) => {
      const title = lang === 'en' ? t.titleEn : t.titlePt;
      const desc = lang === 'en' ? t.descEn : t.descPt;
      const active = t.id === currentTrailId ? 'active' : '';
      const count = C.SIGNS.filter((s) => s.trail === t.id).length;
      const badge = NEW_TRAIL_BADGES.has(t.id) ? '<span class="trail-new-badge">✨</span>' : '';
      return `<button type="button" class="trail-card ${active}" data-trail="${t.id}" style="--trail-accent:${t.color || '#14b8a6'}">
        <div class="trail-card-top">
          <span class="trail-card-name"><span>${t.icon}</span><span>${title}${badge}</span></span>
          <span class="trail-count-badge">${count}</span>
        </div>
        <div class="trail-card-desc">${desc}</div>
      </button>`;
    }).join('');
    grid.querySelectorAll('.trail-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentTrailId = btn.dataset.trail;
        if (grid.classList.contains('expanded')) {
          grid.classList.remove('expanded');
          const fadeWrap = grid.closest('.carousel-fade-wrap');
          if (fadeWrap) fadeWrap.classList.remove('expanded');
          const searchWrap = document.getElementById('trails-search-wrap');
          const filterInp = document.getElementById('trails-filter-input');
          if (searchWrap) searchWrap.hidden = true;
          if (filterInp) filterInp.value = '';
          const allLbl = document.querySelector('#btn-toggle-all-trails [data-i18n]');
          if (allLbl) allLbl.textContent = (I18N[lang] || I18N.pt).trails_all;
        }
        const list = getTrailSigns();
        if (list.length) selectSign(list[0]);
        renderTrails();
        requestAnimationFrame(() => {
          const activeBtn = grid.querySelector('.trail-card.active');
          if (activeBtn) activeBtn.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
        });
      });
    });
  }

  // Smooth horizontal arrows, wheel-to-scroll & "Ver Todas" toggle for trails/signs
  (function bindTrailCarouselControls() {
    const grid = document.getElementById('trails-grid');
    const strip = document.getElementById('signs-strip');
    const btnPrev = document.getElementById('btn-trails-prev');
    const btnNext = document.getElementById('btn-trails-next');
    const btnAll = document.getElementById('btn-toggle-all-trails');
    const btnSignPrev = document.getElementById('btn-signs-prev');
    const btnSignNext = document.getElementById('btn-signs-next');

    if (btnPrev && grid) btnPrev.addEventListener('click', () => grid.scrollBy({ left: -520, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
    if (btnNext && grid) btnNext.addEventListener('click', () => grid.scrollBy({ left: 520, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
    if (btnSignPrev && strip) btnSignPrev.addEventListener('click', () => strip.scrollBy({ left: -360, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
    if (btnSignNext && strip) btnSignNext.addEventListener('click', () => strip.scrollBy({ left: 360, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));

    if (btnAll && grid) {
      btnAll.addEventListener('click', () => {
        const exp = grid.classList.toggle('expanded');
        const fadeWrap = grid.closest('.carousel-fade-wrap');
        if (fadeWrap) fadeWrap.classList.toggle('expanded', exp);
        const searchWrap = document.getElementById('trails-search-wrap');
        const filterInp = document.getElementById('trails-filter-input');
        if (searchWrap) searchWrap.hidden = !exp;
        if (!exp && filterInp) { filterInp.value = ''; renderTrails(''); }
        else if (exp && filterInp) filterInp.focus();
        const span = btnAll.querySelector('[data-i18n]');
        if (span) {
          const dict = I18N[lang] || I18N.pt;
          span.textContent = exp ? dict.trails_collapse : dict.trails_all;
        }
      });
    }
    const trailsFilterInp = document.getElementById('trails-filter-input');
    if (trailsFilterInp) {
      trailsFilterInp.addEventListener('input', (e) => renderTrails(e.target.value));
    }

    if (grid) {
      grid.addEventListener('wheel', (e) => {
        if (grid.classList.contains('expanded') || grid.scrollWidth <= grid.clientWidth) return;
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();
          grid.scrollLeft += e.deltaY;
        }
      }, { passive: false });
    }
    if (strip) {
      strip.addEventListener('wheel', (e) => {
        if (strip.scrollWidth <= strip.clientWidth) return;
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();
          strip.scrollLeft += e.deltaY;
        }
      }, { passive: false });
    }
  })();

  function renderSignStrip() {
    const strip = document.getElementById('signs-strip');
    const list = getTrailSigns();
    strip.innerHTML = list.map((s) => {
      const lbl = lang === 'en' ? s.labelEn : s.label;
      const active = s.id === currentSign.id ? 'active' : '';
      const done = prog.done.includes(s.id) ? 'done' : '';
      return `<button type="button" class="sign-chip ${active} ${done}" data-sign="${s.id}">${s.emoji} ${lbl}</button>`;
    }).join('');
    strip.querySelectorAll('.sign-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = C.SIGN_MAP[btn.dataset.sign];
        if (found) selectSign(found);
      });
    });
  }

  function selectSign(sign) {
    currentSign = sign;
    prog.lastSignId = sign.id;
    prog.lastTrailId = sign.trail;
    saveProgress();
    if (experience) experience.syncSign();
    holdFrames = 0;
    signAwarded = false;
    document.getElementById('eval-bar-fill').style.width = '0%';
    document.getElementById('eval-score-lbl').textContent = '0%';
    document.getElementById('cur-sign-emoji').textContent = sign.emoji;
    document.getElementById('cur-sign-title').textContent = lang === 'en' ? sign.labelEn : sign.label;
    document.getElementById('cur-region-note').textContent = lang === 'en' ? sign.regionEn : sign.regionPt;

    document.getElementById('p-hs-val').textContent = lang === 'en' ? sign.params.handshapeEn : sign.params.handshapePt;
    document.getElementById('p-loc-val').textContent = lang === 'en' ? sign.params.locationEn : sign.params.locationPt;
    document.getElementById('p-mov-val').textContent = lang === 'en' ? sign.params.movementEn : sign.params.movementPt;
    document.getElementById('p-ori-val').textContent = lang === 'en' ? sign.params.orientationEn : sign.params.orientationPt;
    document.getElementById('p-exp-val').textContent = lang === 'en' ? sign.params.expressionEn : sign.params.expressionPt;

    demoRenderer.setHandedness(prog.handedness);
    demoRenderer.setSign(sign);
    if (Renderer.preloadSigns) {
      const list = getTrailSigns();
      const idx = list.findIndex((s) => s.id === sign.id);
      if (idx >= 0) {
        Renderer.preloadSigns([
          list[(idx + 1) % list.length]?.id,
          list[(idx + 2) % list.length]?.id
        ]);
      }
    }
    vision.setConfig({ sign, handedness: prog.handedness });
    renderSignStrip();
    buildNoCamQuiz();
  }

  function nextSign() {
    const list = getTrailSigns();
    const idx = list.findIndex((s) => s.id === currentSign.id);
    const next = list[(idx + 1) % list.length];
    if (next) selectSign(next);
  }

  function buildNoCamQuiz() {
    const box = document.getElementById('nocam-options');
    const fb = document.getElementById('nocam-feedback');
    fb.textContent = '';
    fb.classList.remove('ok');
    const pool = C.SIGNS.filter((s) => s.id !== currentSign.id).sort(() => Math.random() - 0.5).slice(0, 3);
    const opts = [currentSign, ...pool].sort(() => Math.random() - 0.5);
    box.innerHTML = opts.map((o) => {
      const lbl = lang === 'en' ? o.labelEn : o.label;
      return `<button type="button" class="quiz-opt" data-opt="${o.id}">${o.emoji} ${lbl}</button>`;
    }).join('');
    box.querySelectorAll('.quiz-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.opt === currentSign.id) {
          btn.classList.add('correct');
          fb.classList.add('ok');
          fb.textContent = lang === 'en' ? '🎉 Exact match! +15 XP' : '🎉 Acertou em cheio! +15 XP';
          playChime(true);
          addXp(15, currentSign.id);
          renderSignStrip();
        } else {
          btn.classList.add('wrong');
          fb.textContent = lang === 'en' ? 'Almost! Watch the handshape and try again.' : 'Quase! Observe a configuração da mão e tente de novo.';
          playChime(false);
        }
      });
    });
  }

  // --- Camera Controls ---
  const btnModeCam = document.getElementById('btn-mode-cam');
  const btnModeNocam = document.getElementById('btn-mode-nocam');
  const webcamArea = document.getElementById('webcam-area');
  const nocamArea = document.getElementById('nocam-area');

  function setPracticeMode(useCam) {
    btnModeCam.classList.toggle('active', useCam);
    btnModeNocam.classList.toggle('active', !useCam);
    webcamArea.hidden = !useCam;
    nocamArea.hidden = useCam;
    if (!useCam && camActive) stopCam();
  }

  async function startCam() {
    const tip = document.getElementById('eval-tip');
    tip.textContent = lang === 'en' ? 'Loading local AI hand & face tracker...' : 'Carregando IA local de mãos e rosto...';
    try {
      vision.setConfig({
        sign: currentSign,
        handedness: prog.handedness,
        onResult: (res) => {
          document.getElementById('eval-bar-fill').style.width = `${res.score}%`;
          document.getElementById('eval-score-lbl').textContent = res.assessmentLimited
            ? (lang === 'en' ? 'Visual practice' : 'Prática visual') : `${res.score}%`;
          tip.textContent = lang === 'en' ? res.tipEn : res.tipPt;
          tip.classList.toggle('ok', res.passed);
          if (res.passed) {
            holdFrames++;
            if (holdFrames >= 12 && !signAwarded) {
              signAwarded = true;
              playChime(true);
              addXp(25, currentSign.id);
              renderSignStrip();
            }
          } else {
            holdFrames = Math.max(0, holdFrames - 1);
          }
        }
      });
      await vision.startCamera();
      camActive = true;
      document.getElementById('cam-placeholder').hidden = true;
      document.getElementById('btn-stop-cam').hidden = false;
    } catch (err) {
      tip.textContent = lang === 'en'
        ? 'Camera unavailable — switched to No-Camera Quiz mode.'
        : 'Câmera indisponível — alternado para o Modo Sem Câmera.';
      setPracticeMode(false);
    }
  }

  function stopCam() {
    vision.stopCamera();
    camActive = false;
    document.getElementById('cam-placeholder').hidden = false;
    document.getElementById('btn-stop-cam').hidden = true;
  }

  btnModeCam.addEventListener('click', () => setPracticeMode(true));
  btnModeNocam.addEventListener('click', () => setPracticeMode(false));
  const btnExpandCam = document.getElementById('btn-expand-cam');
  if (btnExpandCam) {
    btnExpandCam.addEventListener('click', () => {
      const grid = document.querySelector('.studio-grid');
      const expanded = grid.classList.toggle('cam-expanded');
      btnExpandCam.classList.toggle('active', expanded);
      const dict = I18N[lang] || I18N.pt;
      btnExpandCam.innerHTML = `⛶ <span>${expanded ? dict.normal_cam : dict.expand_cam}</span>`;
    });
  }
  document.getElementById('btn-start-cam').addEventListener('click', startCam);
  document.getElementById('btn-stop-cam').addEventListener('click', stopCam);
  document.getElementById('btn-next-sign').addEventListener('click', nextSign);

  const zoomBtn = document.getElementById('btn-zoom-2d');
  let zoomed2D = false;
  if (zoomBtn) {
    zoomBtn.addEventListener('click', () => {
      zoomed2D = !zoomed2D;
      demoRenderer.setZoom(zoomed2D ? 1.32 : 1.0);
      zoomBtn.classList.toggle('active', zoomed2D);
      const dict = I18N[lang] || I18N.pt;
      const lbl = zoomBtn.querySelector('span');
      if (lbl) lbl.textContent = zoomed2D ? dict.zoom_reset : dict.zoom_img;
    });
  }

  // --- Tab 2: Kit de Boas-Vindas ---
  function getSignThumb(id) {
    return `assets/signs-2d/${id === 'Ç' ? 'CEDILHA' : id}.webp?v=42`;
  }
  function mirrorCls() {
    return prog.handedness === 'left' ? 'mirror-left' : '';
  }

  const selectedKitIds = new Set(['OI', 'OBRIGADO', 'AGUA', 'FAMILIA', 'AMIGO', 'AJUDA']);

  let kitVisibleCount = 72;
  function renderKitPicker() {
    const picker = document.getElementById('kit-picker');
    const mCls = mirrorCls();
    const matches = searchCatalog(document.getElementById('kit-search')?.value || '');
    document.getElementById('kit-search-status').textContent = lang === 'en'
      ? `${matches.length} signs · ${Math.min(kitVisibleCount, matches.length)} shown`
      : `${matches.length} sinais · ${Math.min(kitVisibleCount, matches.length)} exibidos`;
    document.getElementById('btn-kit-more').hidden = kitVisibleCount >= matches.length;
    picker.innerHTML = matches.slice(0, kitVisibleCount).map((s) => {
      const sel = selectedKitIds.has(s.id) ? 'selected' : '';
      const lbl = lang === 'en' ? s.labelEn : s.label;
      return `<button type="button" class="kit-chip ${sel}" data-id="${s.id}" aria-pressed="${selectedKitIds.has(s.id)}"><img class="kit-thumb ${mCls}" src="${getSignThumb(s.id)}" alt="${lbl}" loading="lazy" /><span>${lbl}</span></button>`;
    }).join('');
    document.getElementById('kit-selected-count').textContent = selectedKitIds.size;
    document.getElementById('btn-launch-kit').disabled = selectedKitIds.size < 3;
    document.getElementById('btn-gen-kit').disabled = selectedKitIds.size < 3;
    document.getElementById('btn-print-kit').disabled = selectedKitIds.size < 3;

    picker.querySelectorAll('.kit-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        if (selectedKitIds.has(id)) selectedKitIds.delete(id);
        else if (selectedKitIds.size < 12) selectedKitIds.add(id);
        else experience?.notify(lang === 'en' ? 'A Kit holds up to 12 signs.' : 'O Kit comporta até 12 sinais.');
        renderKitPicker();
      });
    });
  }

  document.getElementById('kit-search').addEventListener('input', () => { kitVisibleCount = 72; renderKitPicker(); });
  document.getElementById('btn-kit-more').addEventListener('click', () => { kitVisibleCount += 72; renderKitPicker(); });

  function encodeKitPayload(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeKitPayload(str) {
    const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  document.getElementById('btn-gen-kit').addEventListener('click', () => {
    const title = (document.getElementById('kit-author-name').value || '').trim() ||
      (lang === 'en' ? 'Welcome! Practice these signs with me' : 'Oi! Aprenda esses sinais para conversar comigo');
    const ids = Array.from(selectedKitIds);
    if (ids.length < 3) return;
    const token = encodeKitPayload({ t: title, s: ids });
    const url = `${window.location.origin}${window.location.pathname}?kit=${token}`;
    document.getElementById('kit-url-output').value = url;
    document.getElementById('kit-result').hidden = false;
    const waText = encodeURIComponent(`🤟 ${title}\n${url}`);
    document.getElementById('btn-wa-kit').href = `https://wa.me/?text=${waText}`;
  });

  document.getElementById('btn-copy-kit').addEventListener('click', () => {
    const inp = document.getElementById('kit-url-output');
    inp.select();
    navigator.clipboard?.writeText(inp.value).catch(() => {});
  });

  document.getElementById('btn-launch-kit').addEventListener('click', () => {
    const title = (document.getElementById('kit-author-name').value || '').trim() ||
      (lang === 'en' ? 'Custom Libras Kit' : 'Kit Personalizado em Libras');
    activateCustomKit(title, Array.from(selectedKitIds));
  });

  function activateCustomKit(title, ids) {
    ids = [...new Set(ids)].filter((id) => Object.prototype.hasOwnProperty.call(C.SIGN_MAP, id));
    if (!ids.length) return;
    customKit = { title, signIds: ids };
    const banner = document.getElementById('context-banner');
    document.getElementById('context-banner-text').textContent = `🤝 ${title} (${ids.length} ${lang === 'en' ? 'signs' : 'sinais'})`;
    banner.hidden = false;
    switchTab('learn');
    renderTrails();
    const list = getTrailSigns();
    if (list.length) selectSign(list[0]);
  }

  document.getElementById('btn-clear-context').addEventListener('click', () => {
    customKit = null;
    document.getElementById('context-banner').hidden = true;
    renderTrails();
    const list = getTrailSigns();
    if (list.length) selectSign(list[0]);
  });

  // --- Tab 3: Arcade Blitz ---
  let arcTimer = null;
  let arcSeconds = 60;
  let arcScore = 0;
  let arcCombo = 1;
  let arcTarget = null;

  function nextArcadeRound() {
    arcTarget = C.SIGNS[Math.floor(Math.random() * C.SIGNS.length)];
    arcadeRenderer.setHandedness(prog.handedness);
    arcadeRenderer.setSign(arcTarget);
    const pool = C.SIGNS.filter((s) => s.id !== arcTarget.id).sort(() => Math.random() - 0.5).slice(0, 3);
    const opts = [arcTarget, ...pool].sort(() => Math.random() - 0.5);
    const box = document.getElementById('arcade-options');
    box.innerHTML = opts.map((o) => {
      const lbl = lang === 'en' ? o.labelEn : o.label;
      return `<button type="button" class="quiz-opt" data-id="${o.id}">${o.emoji} ${lbl}</button>`;
    }).join('');
    box.querySelectorAll('.quiz-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!arcTimer) return;
        if (btn.dataset.id === arcTarget.id) {
          arcScore += 100 * arcCombo;
          arcCombo = Math.min(5, arcCombo + 1);
          playChime(true);
          addXp(10);
        } else {
          arcCombo = 1;
          playChime(false);
        }
        document.getElementById('arc-score').textContent = arcScore;
        document.getElementById('arc-combo').textContent = arcCombo;
        nextArcadeRound();
      });
    });
  }

  document.getElementById('btn-start-arcade').addEventListener('click', () => {
    if (arcTimer) clearInterval(arcTimer);
    arcSeconds = 60;
    arcScore = 0;
    arcCombo = 1;
    document.getElementById('arc-time').textContent = arcSeconds;
    document.getElementById('arc-score').textContent = 0;
    document.getElementById('arc-combo').textContent = 1;
    document.getElementById('btn-wa-challenge').hidden = true;
    nextArcadeRound();

    arcTimer = setInterval(() => {
      arcSeconds--;
      document.getElementById('arc-time').textContent = arcSeconds;
      if (arcSeconds <= 0) {
        clearInterval(arcTimer);
        arcTimer = null;
        const waBtn = document.getElementById('btn-wa-challenge');
        const msg = encodeURIComponent(`⚡ Fiz ${arcScore} pontos no Desafio de Libras do Libras Fácil! Quero ver você bater: ${window.location.origin}${window.location.pathname}?challenge=${arcScore}`);
        waBtn.href = `https://wa.me/?text=${msg}`;
        waBtn.hidden = false;
      }
    }, 1000);
  });

  // --- Tab 4: Dictionary, Pocket & Grammar ---
  function renderPocketAndGrammar() {
    const pGrid = document.getElementById('pocket-grid');
    pGrid.innerHTML = C.POCKET_PHRASES.map((p) => {
      const txt = lang === 'en' ? p.en : p.pt;
      return `<button type="button" class="pocket-btn" data-pid="${p.id}">🗣️ ${txt}</button>`;
    }).join('');
    pGrid.querySelectorAll('.pocket-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = C.POCKET_PHRASES.find((x) => x.id === btn.dataset.pid);
        if (!p) return;
        document.getElementById('pocket-modal-title').textContent = lang === 'en' ? p.en : p.pt;
        const chips = document.getElementById('pocket-sign-chips');
        chips.innerHTML = p.signs.map((id, idx) => {
          const s = C.SIGN_MAP[id];
          if (!s) return '';
          const lbl = lang === 'en' ? s.labelEn : s.label;
          return `<button type="button" class="mini-btn ${idx === 0 ? 'active' : ''}" data-sid="${s.id}"><img class="chip-mini-thumb ${mirrorCls()}" src="${getSignThumb(s.id)}" alt="${lbl}" />${lbl}</button>`;
        }).join('');
        const first = C.SIGN_MAP[p.signs[0]];
        if (first) {
          pocketRenderer.setHandedness(prog.handedness);
          pocketRenderer.setSign(first);
        }
        chips.querySelectorAll('.mini-btn').forEach((cBtn) => {
          cBtn.addEventListener('click', () => {
            chips.querySelectorAll('.mini-btn').forEach((b) => b.classList.remove('active'));
            cBtn.classList.add('active');
            const sg = C.SIGN_MAP[cBtn.dataset.sid];
            if (sg) pocketRenderer.setSign(sg);
          });
        });
        openAppModal('modal-pocket');
      });
    });

    const gList = document.getElementById('grammar-list');
    gList.innerHTML = C.GRAMMAR_EXAMPLES.map((g) => `
      <div class="grammar-card">
        <div class="grammar-pt">💬 "${lang === 'en' ? g.enPhrase : g.ptPhrase}"</div>
        <div class="grammar-libras">🤟 ${g.librasOrder}</div>
        <div class="muted" style="font-size:0.78rem;">${lang === 'en' ? g.noteEn : g.notePt}</div>
      </div>
    `).join('');
  }

  let dictMounted = false;
  let dictFiltered = [];
  let dictShown = 0;
  const DICT_PAGE_SIZE = 36;

  function populateDictTrailFilter() {
    const sel = document.getElementById('dict-trail-filter');
    if (!sel) return;
    const prev = sel.value || 'all';
    const allLabel = lang === 'en' ? `All Categories (${C.TRAILS.length})` : `Todas as Categorias (${C.TRAILS.length})`;
    sel.innerHTML = `<option value="all">${allLabel}</option>` + getOrderedTrails().map((t) => {
      const title = lang === 'en' ? t.titleEn : t.titlePt;
      return `<option value="${t.id}">${t.icon} ${title}</option>`;
    }).join('');
    sel.value = [...sel.options].some((o) => o.value === prev) ? prev : 'all';
  }

  function updateDictStatusBar() {
    const bar = document.getElementById('dict-status-bar');
    const btnMore = document.getElementById('btn-dict-more');
    const total = dictFiltered.length;
    if (bar) {
      bar.textContent = lang === 'en'
        ? `Showing ${dictShown} of ${total} signs`
        : `Mostrando ${dictShown} de ${total} sinais`;
    }
    if (btnMore) btnMore.hidden = dictShown >= total;
  }

  function appendDictionaryBatch() {
    const grid = document.getElementById('dict-grid');
    if (!grid || dictShown >= dictFiltered.length) return;
    const next = dictFiltered.slice(dictShown, dictShown + DICT_PAGE_SIZE);
    const html = next.map((s) => {
      return experience.card(s);
    }).join('');
    grid.insertAdjacentHTML('beforeend', html);
    dictShown += next.length;
    updateDictStatusBar();
  }

  function renderDictionary(query = '', trailFilter) {
    const grid = document.getElementById('dict-grid');
    if (!grid) return;
    const sel = document.getElementById('dict-trail-filter');
    const q = (query !== undefined ? query : (document.getElementById('dict-search')?.value || '')).trim().toLowerCase();
    const tf = trailFilter !== undefined ? trailFilter : (sel ? sel.value : 'all');
    dictFiltered = searchCatalog(q, tf);
    dictShown = 0;
    grid.innerHTML = '';
    appendDictionaryBatch();
  }

  (function bindDictionaryControls() {
    const grid = document.getElementById('dict-grid');
    const search = document.getElementById('dict-search');
    const sel = document.getElementById('dict-trail-filter');
    const btnMore = document.getElementById('btn-dict-more');
    const sentinel = document.getElementById('dict-sentinel');
    populateDictTrailFilter();

    if (grid) {
      grid.addEventListener('click', (e) => {
        const btn = e.target.closest('.sign-open');
        if (!btn) return;
        const s = C.SIGN_MAP[btn.dataset.id];
        if (!s) return;
        customKit = null;
        document.getElementById('context-banner').hidden = true;
        currentTrailId = s.trail;
        switchTab('learn');
        renderTrails();
        selectSign(s);
      });
    }
    if (search) search.addEventListener('input', (e) => { dictMounted = true; renderDictionary(e.target.value); });
    if (sel) sel.addEventListener('change', () => { dictMounted = true; renderDictionary(search?.value || '', sel.value); });
    if (btnMore) btnMore.addEventListener('click', appendDictionaryBatch);
    if (sentinel && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        if (dictMounted && entries.some((en) => en.isIntersecting)) {
          appendDictionaryBatch();
        }
      }, { rootMargin: '220px' });
      obs.observe(sentinel);
    }
  })();

  // --- Tab 5: Português L2 ---
  let l2Idx = 0;
  function renderL2Exercise() {
    const ex = C.L2_EXERCISES[l2Idx % C.L2_EXERCISES.length];
    const sign = C.SIGN_MAP[ex.signId];
    if (sign) {
      l2Renderer.setHandedness(prog.handedness);
      l2Renderer.setSign(sign);
    }
    document.getElementById('l2-prompt').textContent = lang === 'en' ? ex.promptEn : ex.promptPt;
    const fb = document.getElementById('l2-feedback');
    fb.textContent = '';
    fb.classList.remove('ok');
    const box = document.getElementById('l2-options');
    box.innerHTML = ex.options.map((o) => `<button type="button" class="quiz-opt" data-ans="${o}">${o}</button>`).join('');
    box.querySelectorAll('.quiz-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.ans === ex.answer) {
          btn.classList.add('correct');
          fb.classList.add('ok');
          fb.textContent = lang === 'en' ? '✅ Correct Portuguese match! +15 XP' : '✅ Associação perfeita! +15 XP';
          playChime(true);
          addXp(15);
        } else {
          btn.classList.add('wrong');
          fb.textContent = lang === 'en' ? 'Try again!' : 'Tente novamente!';
          playChime(false);
        }
      });
    });
  }
  document.getElementById('btn-next-l2').addEventListener('click', () => {
    l2Idx++;
    renderL2Exercise();
  });

  // --- Tabs, Modals, Language & PWA ---
  function switchTab(tabId) {
    document.querySelectorAll('.tab-btn').forEach((b) => {
      const selected = b.dataset.tab === tabId;
      b.classList.toggle('active', selected);
      b.setAttribute('aria-selected', String(selected));
      b.tabIndex = selected ? 0 : -1;
    });
    if (!document.querySelector(`.tab-btn[data-tab="${tabId}"]`)) {
      document.getElementById('tab-home').tabIndex = 0;
    }
    document.querySelectorAll('[data-open-tab]').forEach((b) => {
      if (b.dataset.openTab === tabId) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    document.getElementById('tools-menu').hidden = true;
    document.getElementById('btn-more-tools').setAttribute('aria-expanded', 'false');
    document.querySelectorAll('.tab-panel').forEach((p) => { p.hidden = p.id !== `panel-${tabId}`; });
    if (tabId === 'dict' && !dictMounted) {
      dictMounted = true;
      renderDictionary(document.getElementById('dict-search')?.value || '');
    }
    if (tabId === 'home') experience?.updateHome();
    if (tabId === 'library') experience?.renderLibrary();
    if (tabId === 'avatar3d') experience?.mountAvatar3d?.();
    if (tabId === 'bridge') renderSpeller();
    if (tabId === 'l2') renderL2Exercise();
    if (tabId === 'arcade' && !arcTarget) nextArcadeRound();
    requestAnimationFrame(() => {
      if (tabId === 'learn') demoRenderer.draw();
      if (tabId === 'arcade') arcadeRenderer.draw();
      if (tabId === 'l2') l2Renderer.draw();
    });
  }

  document.querySelectorAll('.tab-btn').forEach((b) => {
    b.addEventListener('click', () => switchTab(b.dataset.tab));
  });

  document.getElementById('btn-hand').addEventListener('click', () => {
    prog.handedness = prog.handedness === 'right' ? 'left' : 'right';
    saveProgress();
    demoRenderer.setHandedness(prog.handedness);
    arcadeRenderer.setHandedness(prog.handedness);
    l2Renderer.setHandedness(prog.handedness);
    vision.setConfig({ handedness: prog.handedness });
    applyTranslations();
  renderSpeller();
  initMemoryGame();
    renderKitPicker();
    renderDictionary(document.getElementById('dict-search')?.value || '');
    if (typeof renderSpeller === 'function') renderSpeller();
    if (typeof renderMemoryBoard === 'function') renderMemoryBoard();
  });

  function renderHelpModal() {
    const body = document.getElementById('help-body');
    if (!body) return;
    const isEn = lang === 'en';
    const sections = isEn ? [
      {
        title: '🖼️ Didactic Illustrations & Mirroring',
        items: [
          '<strong>Clear Movement Arrows:</strong> Every sign is shown with high-clarity Pixar-style illustrations, exact handshapes, facial expressions, and cyan movement arrows.',
          '<strong>Zoom:</strong> Click <strong>🔍 Zoom</strong> (or scroll over the image) to inspect hand details up close.',
          '<strong>Right / Left-Handed:</strong> Use <strong>✋ Right-Hand / Left-Hand</strong> in the top bar to mirror both the illustrations and webcam AI coaching.'
        ]
      },
      {
        title: '🖐️ The 5 Parameters of Libras',
        items: [
          'Below the illustration, each sign lists its <strong>Handshape</strong>, <strong>Location</strong> (neutral space, forehead, cheek, chin, chest), <strong>Movement</strong>, <strong>Palm Orientation</strong>, and <strong>Facial Expression (ENM)</strong>.',
          'Facial expressions (raised eyebrows for questions, furrowed brows + head shake for negation) are grammatical in Libras and change the meaning of a sign.'
        ]
      },
      {
        title: '📷 Webcam AI Practice & No-Camera Mode',
        items: [
          '<strong>Enable Local Camera:</strong> Face good front lighting and keep your hand at chest/face height. You get a real-time <strong>green/red finger-by-finger skeleton</strong>, accuracy %, and specific tips.',
          '<strong>Larger View:</strong> Click <strong>⛶ Expand</strong> to enlarge the webcam box while practicing.',
          '<strong>No Camera?</strong> Switch to <strong>🧠 No Camera</strong> to train with interactive visual quizzes and still earn XP.'
        ]
      },
      {
        title: '🧭 Guide to the 6 Libras Fácil Tabs',
        items: [
          '<strong>🎓 Learn:</strong> 58 themed categories (1,713 signs) with local XP and daily streak.',
          '<strong>✍️ Translator & Voice:</strong> Type or paste up to 3,000 characters (or speak into the mic), watch the <strong>Sequence Playback</strong> fullscreen, export a PNG card, or use <strong>Quick Pocket Bridge</strong>.',
          '<strong>📖 Dictionary:</strong> Search all 1,713 signs with category filter, instant scroll loading, and compare Portuguese vs. Libras grammar.',
          '<strong>🤝 Welcome Kit:</strong> Pick 3–12 essential signs, generate a custom link, and share via WhatsApp with family, school, or coworkers.',
          '<strong>⚡ Arcade (60s):</strong> Match as many signs as possible in 60 seconds and send a WhatsApp family challenge.',
          '<strong>🔄 Portuguese L2:</strong> Bilingual mode (Libras ➔ written Portuguese) designed to support Deaf learners.'
        ]
      },
      {
        title: '💙 National Deaf Day (Brazil) & Blue September',
        items: [
          '<strong>National Deaf Day (September 26):</strong> Celebrates Brazilian Deaf identity, culture, and community while raising awareness of accessibility, inclusion, rights, and the importance of Libras.',
          'Officialized by <strong>Federal Law No. 11.796 (October 29, 2008)</strong>, honoring the founding of the <strong>National Institute for the Education of the Deaf (INES)</strong> in 1857.',
          '<strong>Blue September 💙:</strong> The entire month of September is dedicated to visibility, valuing Deaf culture, and advocating for the rights of the Deaf community.'
        ],
        table: {
          headers: ['Date', 'Celebration'],
          rows: [
            ['April 24', 'National Libras Day (Brazil)'],
            ['September 21', 'National Day of Struggle for Persons with Disabilities'],
            ['September 23', 'International Day of Sign Languages'],
            ['September 26', 'National Deaf Day (Brazil)'],
            ['September 30', 'International Sign Language Translator & Interpreter Day']
          ]
        }
      },
      {
        title: '🔒 100% Local Privacy & Offline App (PWA)',
        items: [
          '<strong>Zero Server Uploads:</strong> MediaPipe AI runs 100% inside your browser — your webcam is never recorded or transmitted.',
          '<strong>Install Offline:</strong> Tap <strong>📲 Install App</strong> in the top bar (on iOS/Safari, use Share ➔ Add to Home Screen).'
        ]
      },
      {
        title: '💡 Quick Study Tip',
        items: [
          'Start with <strong>Alphabet & Numbers</strong> and <strong>Family & Home</strong>, check the <strong>Facial Expression</strong> badge on every sign, and practice 5 minutes a day.'
        ]
      }
    ] : [
      {
        title: '🖼️ Ilustrações Didáticas & Espelhamento',
        items: [
          '<strong>Setas de Movimento Claras:</strong> cada sinal traz ilustração didática em alta clareza com configuração de mão, expressão facial e setas ciano indicando o movimento.',
          '<strong>Zoom rápido:</strong> clique em <strong>🔍 Ampliar</strong> (ou use o scroll do mouse sobre a imagem) para ver os detalhes dos dedos de perto.',
          '<strong>Destro / Canhoto:</strong> use o botão <strong>✋ Destro / Canhoto</strong> no topo para espelhar tanto as ilustrações quanto a correção na webcam.'
        ]
      },
      {
        title: '🖐️ Os 5 Parâmetros da Libras',
        items: [
          'Abaixo da ilustração você vê os 5 pilares de cada sinal: <strong>Configuração de Mão</strong>, <strong>Local</strong> (espaço neutro, testa, bochecha, queixo, peito), <strong>Movimento</strong>, <strong>Orientação da Palma</strong> e <strong>Expressão Facial</strong>.',
          'Expressões faciais (sobrancelhas levantadas em perguntas, franzidas + negar de cabeça em negações) fazem parte da gramática da Libras e mudam o sentido da frase.'
        ]
      },
      {
        title: '📷 Prática com Webcam IA & Modo Sem Câmera',
        items: [
          '<strong>Ativar Câmera Local:</strong> fique em um local com boa iluminação frontal e mostre a mão na altura do peito/rosto. A IA mostra o <strong>esqueleto verde/vermelho dedo a dedo</strong>, barra de % e dicas em tempo real.',
          '<strong>Tela maior:</strong> clique em <strong>⛶ Ampliar</strong> para expandir a área da webcam durante o treino.',
          '<strong>Sem câmera?</strong> Alterne para <strong>🧠 Sem Câmera</strong> para treinar por quiz visual e continuar ganhando XP.'
        ]
      },
      {
        title: '🧭 Guia das 6 Abas do Libras Fácil',
        items: [
          '<strong>🎓 Aprender:</strong> 58 categorias temáticas (1.713 sinais) com XP e sequência diária.',
          '<strong>✍️ Tradutor & Voz:</strong> digite ou cole textos longos (até 3.000 caracteres), fale no microfone, reproduza em sequência na tela cheia, baixe o cartão PNG ou use a <strong>Ponte Rápida de Bolso</strong>.',
          '<strong>📖 Dicionário:</strong> pesquise os 1.713 sinais com filtro por categoria e compare Português vs. Gramática da Libras.',
          '<strong>🤝 Kit Boas-Vindas:</strong> selecione de 3 a 12 sinais essenciais, gere um link personalizado e envie no WhatsApp para família, escola ou colegas.',
          '<strong>⚡ Arcade (60s):</strong> acerte o máximo de sinais em 60 segundos com combo e desafie sua família no WhatsApp.',
          '<strong>🔄 Português L2:</strong> modo bilíngue (Libras ➔ Português escrito) para apoiar alunos surdos.'
        ]
      },
      {
        title: '💙 Dia Nacional dos Surdos & Setembro Azul',
        items: [
          '<strong>Dia Nacional dos Surdos (26 de setembro):</strong> celebra a identidade, a cultura e a comunidade surda brasileira, além de promover a conscientização sobre acessibilidade, inclusão, direitos e a importância da Língua Brasileira de Sinais (Libras).',
          'A data foi oficializada pela <strong>Lei Federal nº 11.796, de 29 de outubro de 2008</strong>, em homenagem à fundação do <strong>Instituto Nacional de Educação de Surdos (INES)</strong>, em 1857.',
          '<strong>Setembro Azul 💙:</strong> todo o mês de setembro é dedicado à visibilidade, à valorização da cultura surda e à luta pelos direitos da comunidade surda.'
        ],
        table: {
          headers: ['Data', 'Celebração'],
          rows: [
            ['24 de abril', 'Dia Nacional da Libras'],
            ['21 de setembro', 'Dia Nacional de Luta da Pessoa com Deficiência'],
            ['23 de setembro', 'Dia Internacional das Línguas de Sinais'],
            ['26 de setembro', 'Dia Nacional dos Surdos'],
            ['30 de setembro', 'Dia Internacional do Tradutor e Intérprete de Línguas de Sinais']
          ]
        }
      },
      {
        title: '🔒 Privacidade 100% Local & App Offline (PWA)',
        items: [
          '<strong>Zero envio para servidores:</strong> toda a IA (MediaPipe Hands & Face) roda localmente no seu navegador — sua câmera nunca é gravada.',
          '<strong>Instalar como App:</strong> use o botão <strong>📲 Instalar App</strong> no topo (no iPhone/iPad: Compartilhar ➔ Adicionar à Tela de Início).'
        ]
      },
      {
        title: '💡 Dica Rápida de Estudo',
        items: [
          'Comece pelo <strong>Alfabeto & Números</strong> + <strong>Família & Casa</strong>, observe sempre o selo de <strong>Expressão Facial</strong> e pratique 5 minutinhos por dia!'
        ]
      }
    ];

    body.innerHTML = sections.map((sec) => `
      <div class="help-section">
        <h3>${sec.title}</h3>
        <ul class="help-list">
          ${sec.items.map((it) => `<li>${it}</li>`).join('')}
        </ul>
        ${sec.table ? `
          <table class="help-table">
            <thead><tr>${sec.table.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
            <tbody>${sec.table.rows.map((r) => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td></tr>`).join('')}</tbody>
          </table>
        ` : ''}
      </div>
    `).join('');
  }

  function applyTranslations() {
    const dict = I18N[lang] || I18N.pt;
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    localStorage.setItem('4u_lang', lang);

    document.querySelectorAll('[data-close-modal]').forEach((button) => button.setAttribute('aria-label', lang === 'en' ? 'Close' : 'Fechar'));
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });

    const handBtn = document.getElementById('btn-hand');
    handBtn.innerHTML = prog.handedness === 'left'
      ? `🤚 <span>${dict.hand_left}</span>`
      : `✋ <span>${dict.hand_right}</span>`;
    document.getElementById('btn-lang').textContent = lang === 'pt' ? 'PT | EN' : 'EN | PT';
    document.getElementById('btn-lang').setAttribute('aria-label', lang === 'pt' ? 'Idioma: Português. Mudar para English' : 'Language: English. Switch to Português');

    renderTrails();
    renderSignStrip();
    renderKitPicker();
    renderPocketAndGrammar();
    populateDictTrailFilter();
    if (dictMounted) renderDictionary(document.getElementById('dict-search')?.value || '');
    renderHelpModal();
    if (currentSign) selectSign(currentSign);
    if (experience) experience.refresh();
  }

  document.getElementById('btn-lang').addEventListener('click', () => {
    lang = lang === 'pt' ? 'en' : 'pt';
    applyTranslations();
  renderSpeller();
  initMemoryGame();
    renderSpeller();
    renderMemoryBoard();
  });

  // --- Speller, Voice Bridge & PNG Card Export ---
  const spellerInput = document.getElementById('speller-input');
  const spellerStrip = document.getElementById('speller-strip');
  const btnSpellLetters = document.getElementById('btn-spell-letters');
  const btnVoiceBridge = document.getElementById('btn-voice-bridge');
  const btnExportSpeller = document.getElementById('btn-export-speller');
  let forceSpellLetters = false;

  function normToken(str) {
    return String(str || '').toUpperCase()
      .replace(/[ÁÀÂÃ]/g, 'A').replace(/[ÉÈÊ]/g, 'E').replace(/[ÍÌÎ]/g, 'I')
      .replace(/[ÓÒÔÕ]/g, 'O').replace(/[ÚÙÛÜ]/g, 'U')
      .replace(/[^A-ZÇ0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  // Frequent Brazilian mobile spellings. Expand before phrase matching so
  // 'ate amnh' and 'pfv' also reach the existing multiword catalog entries.
  const TEXT_FORMS_PT = {
    HJ: 'HOJE', AMNH: 'AMANHA', DPS: 'DEPOIS', QDO: 'QUANDO', AGR: 'AGORA',
    VC: 'VOCE', VCS: 'VOCE', TB: 'TAMBEM', TBM: 'TAMBEM',
    PFV: 'POR FAVOR', PFVR: 'POR FAVOR', OBG: 'OBRIGADO', OBGD: 'OBRIGADO', OBGDA: 'OBRIGADA',
    BJ: 'BEIJO', BJO: 'BEIJO', BJS: 'BEIJOS', BJOS: 'BEIJOS', ABS: 'ABRACOS',
    MSG: 'MENSAGEM', MSGS: 'MENSAGEM', CEL: 'CELULAR', WPP: 'WHATSAPP', ZAP: 'WHATSAPP',
    BLZ: 'TUDO BEM', OQ: 'O QUE',
  };

  // 'n' is also a letter/initial: treat it as 'não' only before common
  // predicates, rather than rewriting inputs such as 'Rua N 10'.
  const TEXT_NEGATION_FOLLOWERS_PT = new Set([
    'ESTOU', 'ESTA', 'ESTAMOS', 'ESTAO', 'TO', 'TA', 'QUERO', 'QUER', 'QUEREMOS',
    'SEI', 'SABE', 'ENTENDI', 'ENTENDO', 'VOU', 'VAI', 'VAMOS', 'GOSTO', 'GOSTA',
    'TENHO', 'TEM', 'POSSO', 'PODE', 'CONSIGO', 'CONSEGUE', 'SOU', 'SOMOS', 'SAO',
    'E', 'VI', 'FUI', 'FOI', 'ERA', 'VEM', 'VIM', 'AGORA', 'HOJE', 'AMANHA',
  ]);

  const WORD_MAP_PT = {};
  const WORD_MAP_EN = {};
  (function buildDynamicWordMap() {
    const addKey = (map, raw, sid) => {
      const k = normToken(raw);
      if (k && !map[k]) map[k] = sid;
    };
    const expandGender = (map, phrase, sid) => {
      addKey(map, phrase, sid);
      if (/\(A\)/i.test(phrase)) {
        addKey(map, phrase.replace(/\(A\)/gi, ''), sid);
        addKey(map, phrase.replace(/\(A\)/gi, 'a'), sid);
      }
      if (/\(Ã\)/i.test(phrase)) {
        addKey(map, phrase.replace(/\(Ã\)/gi, ''), sid);
        addKey(map, phrase.replace(/ÃO\(Ã\)/gi, 'a').replace(/AO\(A\)/gi, 'a'), sid);
      }
      if (/\(O\)/i.test(phrase)) {
        addKey(map, phrase.replace(/\(O\)/gi, ''), sid);
        addKey(map, phrase.replace(/\(O\)/gi, 'o'), sid);
      }
    };
    const BLOCK_AUTO_VERB = new Set([
      'COMO','PARA','DA','DO','NO','NA','A','O','E','SE','SO','EM',
      'OS','AS','UM','UMA','MAS','JA','TEM','TER','SER','VER','DAR','IR','SOMOS'
    ]);
    const addVerbForms = (map, inf, sid) => {
      const t = normToken(inf);
      if (t.length < 4 || !/(AR|ER|IR)$/.test(t) || t.includes(' ')) return;
      const stem = t.slice(0, -2);
      const cls = t.slice(-2);
      const sfxs = cls === 'AR'
        ? ['O','A','E','AS','ES','AM','EMOS','AMOS','EI','OU','ANDO','ADO','AVA','ARIA']
        : cls === 'ER'
          ? ['O','E','A','ES','EM','EMOS','I','EU','ENDO','IDO','IA','ERIA']
          : ['O','E','A','ES','EM','IMOS','I','IU','INDO','IDO','IA','IRIA'];
      sfxs.forEach((sfx) => {
        const form = stem + sfx;
        if (!BLOCK_AUTO_VERB.has(form)) addKey(map, form, sid);
      });
    };

    C.SIGNS.forEach((s) => {
      if (s.trail === 'alfabeto') return;
      addKey(WORD_MAP_PT, s.id.replace(/_/g, ' '), s.id);
      s.label.split('/').forEach((part) => {
        const cleanPart = part.replace(/\((Pergunta|Negação|Question|Negation|Horário|Time|Twitter)\)/gi, '').trim();
        expandGender(WORD_MAP_PT, cleanPart, s.id);
        if (cleanPart.split(/\s+/).length === 1) addVerbForms(WORD_MAP_PT, cleanPart, s.id);
      });
      s.labelEn.split('/').forEach((part) => {
        const cleanPart = part.replace(/\((Pergunta|Negação|Question|Negation|Horário|Time|Twitter)\)/gi, '').trim();
        expandGender(WORD_MAP_EN, cleanPart, s.id);
      });
    });

    // Canonical IDs must remain reachable even when an earlier label or an
    // automatically conjugated verb happens to produce the same token.
    C.SIGNS.forEach((s) => {
      if (s.trail !== 'alfabeto') WORD_MAP_PT[normToken(s.id.replace(/_/g, ' '))] = s.id;
    });

    const ALIASES_PT = {
      '0':'N0','ZERO':'N0','1':'N1','UM':'N1','UMA':'N1','2':'N2','DOIS':'N2','DUAS':'N2',
      '3':'N3','TRES':'N3','4':'N4','QUATRO':'N4','5':'N5','CINCO':'N5','6':'N6','SEIS':'N6',
      '7':'N7','SETE':'N7','8':'N8','OITO':'N8','9':'N9','NOVE':'N9',
      'OLA':'OI','EAI':'OI','HELLO':'OI','HI':'OI',
      'OBRIGADA':'OBRIGADO','OBG':'OBRIGADO','VLW':'OBRIGADO','VALEU':'OBRIGADO','AGRADECO':'OBRIGADO','THANKS':'OBRIGADO','THANK YOU':'OBRIGADO',
      'POR FAVOR':'POR_FAVOR','PFV':'POR_FAVOR','PLEASE':'POR_FAVOR',
      'DESCULPE':'DESCULPA','DESCULPO':'DESCULPA','PERDAO':'DESCULPA','SORRY':'DESCULPA',
      'MAMAE':'MAE','PAPAI':'PAI','CRIANCA':'CRIANCA','CRIANCAS':'CRIANCA','BEBE':'BEBE',
      'QUERO':'QUERER','QUER':'QUERER','QUEREMOS':'QUERER','QUERIA':'QUERER',
      'VOU':'IR','VAI':'IR','VAMOS':'IR','VAO':'IR','FUI':'IR','FOI':'IR','INDO':'IR',
      'VENHO':'VIR','VEM':'VIR','VIMOS':'VIR','VINDO':'VIR',
      'VEJO':'VER','VE':'VER','VEMOS':'VER','VI':'VER','VENDO':'VER','OLHO':'VER','OLHA':'VER',
      'OUCO':'OUVIR','OUVE':'OUVIR','OUVIMOS':'OUVIR','OUVI':'OUVIR','ESCUTO':'OUVIR','ESCUTA':'OUVIR',
      'SEI':'SABER','SABE':'SABER','SABEMOS':'SABER','SABEM':'SABER','SABIA':'SABER',
      'CONSIGO':'CONSEGUIR','CONSEGUE':'CONSEGUIR','CONSEGUIMOS':'CONSEGUIR',
      'DURMO':'DORMIR','DORME':'DORMIR','DORMINDO':'DORMIR',
      'SIGO':'SEGUIR','SEGUE':'SEGUIR','SEGUINDO':'SEGUIR',
      'FALO':'FALAR','FALA':'FALAR','FALANDO':'FALAR','FALOU':'FALAR','FALEI':'FALAR','FALAMOS':'FALAR',
      'CONVERSO':'CONVERSAR','CONVERSA':'CONVERSAR',
      'ME':'EU','MIM':'EU',
      'VC':'VOCE','VCS':'VOCE','TE':'VOCE',
      'APRENDO':'APRENDER','APRENDE':'APRENDER','APRENDEMOS':'APRENDER','APRENDENDO':'APRENDER',
      'ENSINA':'ENSINAR','ENSINO':'ENSINAR','ENSINAMOS':'ENSINAR','ENSINANDO':'ENSINAR',
      'ESTUDOS':'ESTUDAR',
      'TUDO BEM':'TUDO_BEM','BLZ':'TUDO_BEM','BELEZA':'TUDO_BEM',
      'QUAL NOME':'QUAL_NOME','QUAL SEU NOME':'QUAL_NOME',
      'POSSO AJUDAR':'POSSO_AJUDAR','NAO ENTENDI':'NAO_ENTENDI','NAO QUERO':'NAO_QUERO',
      'DOI':'DOR','DOENDO':'DOR','DORES':'DOR',
      'CARRO':'CARRO','CARROS':'CARRO','ZAP':'WHATSAPP','WHATS':'WHATSAPP',
      'OPENAI':'CHATGPT','CLAUDE':'ANTHROPIC','INTELIGENCIA ARTIFICIAL':'IA',
      'SP':'SAO_PAULO','RJ':'RIO_DE_JANEIRO','MG':'MINAS_GERAIS','RS':'RIO_GRANDE_DO_SUL','PR':'PARANA','BA':'BAHIA',
      'ESTADOS UNIDOS':'EUA','USA':'USAR',
      'SEGUNDA FEIRA':'SEGUNDA','TERCA FEIRA':'TERCA','QUARTA FEIRA':'QUARTA','QUINTA FEIRA':'QUINTA','SEXTA FEIRA':'SEXTA',
      'DOR DE CABECA':'DOR_DE_CABECA','CADEIRA DE RODAS':'CADEIRA_RODAS','ESCOVAR OS DENTES':'ESCOVAR_DENTES',
      'PRESSAO ALTA':'PRESSAO_ALTA','ARCO IRIS':'ARCO_IRIS','QUANTO CUSTA':'QUANTO_CUSTA',
      'POR QUE':'POR_QUE','PORQUE':'PORQUE_MOTIVO','PQ':'POR_QUE','O QUE':'O_QUE',
      'PARA':'PARA','PRA':'PARA_DESTINO','PARA DESTINO':'PARA_DESTINO','TB':'TAMBEM','TBM':'TAMBEM',
      'ALI':'LA','AI':'LA','TE AMO':'TE_AMO','AMO VOCE':'TE_AMO','AMO VC':'TE_AMO',
      'BJ':'BEIJO','BJS':'BEIJO','BEIJOS':'BEIJO','ABS':'ABRACO','ABRACOS':'ABRACO',
      'TD':'TUDO','MT':'MUITO','MTO':'MUITO',
      'BOA':'BOM','BONS':'BOM','BOAS':'BOM',
      'TENHO':'TER','TEM':'TER','TEMOS':'TER','TINHA':'TER',
      'FACO':'FAZER','FAZ':'FAZER','FAZEMOS':'FAZER','FIZ':'FAZER',
      'DOU':'DAR','DAMOS':'DAR','DEU':'DAR',
      'PEGO':'PEGAR','PEGA':'PEGAR','PEGAMOS':'PEGAR',
      'POSSO':'PODER','PODE':'PODER','PODEMOS':'PODER',
      'DEVO':'DEVER','DEVE':'DEVER','DEVEMOS':'DEVER',
      'ADORO':'ADORAR','ADORA':'ADORAR','ADORAMOS':'ADORAR',
      'SINTO':'SENTIR','SENTE':'SENTIR','SENTIMOS':'SENTIR',
      'MOSTRO':'MOSTRAR','MOSTRA':'MOSTRAR',
      'ESCOLHO':'ESCOLHER','ESCOLHE':'ESCOLHER',
      'MUDO':'MUDAR','MUDA':'MUDAR',
      'COMECO':'COMECAR','COMECA':'COMECAR','COMECAMOS':'COMECAR',
      'MASSA':'LEGAL','TOP':'SHOW','DA HORA':'SHOW','QUE PENA':'QUE_PENA',
      'MINHA':'MEU','MEUS':'MEU','MINHAS':'MEU',
      'SUA':'SEU','SEUS':'SEU','SUAS':'SEU',
      'ELAS':'ELES','A GENTE':'NOS',
      'GUARDA CHUVA':'GUARDA_CHUVA','GUARDACHUVA':'GUARDA_CHUVA',
      'BOM DIA':'BOM_DIA','BOA TARDE':'BOA_TARDE','BOA NOITE':'BOA_NOITE',
      'ATE LOGO':'ATE_LOGO','ATE AMANHA':'ATE_AMANHA','BEM VINDO':'BEM_VINDO','BEM VINDA':'BEM_VINDO','FLW':'TCHAU',
      'PAO DE QUEIJO':'PAO_DE_QUEIJO','BAH':'BAH_TCHE','TCHE':'BAH_TCHE',
      'PARQUE DE DIVERSOES':'PARQUE','TRATAMENTO DE CANAL':'TRATAMENTO','CANAL':'DENTE',
      'ESCOVEI OS DENTES':'ESCOVAR_DENTES','ESCOVO OS DENTES':'ESCOVAR_DENTES','ESCOVAR DENTES':'ESCOVAR_DENTES',
      'JORNAL':'TELEJORNAL','TELEVISAO':'TV','NAMORADA':'NAMORADO','NAMORADO':'NAMORADO',
      'ANALGESICO':'REMEDIO','PRATICAR':'TREINAR','PRATIQUEI':'TREINAR','PRATICO':'TREINAR','PRATICA':'TREINAR',
      'BASTANTE':'MUITO','MUITA':'MUITO','MUITAS':'MUITO','MUITOS':'MUITO','TAO':'MUITO','DEMAIS':'MUITO',
      'DELES':'ELES','DELAS':'ELES','DEMOS':'DAR','DEI':'DAR','DERAM':'DAR',
      'RISADA':'RIR','RISADAS':'RIR','RI':'RIR','RIMOS':'RIR','POIS':'PORQUE_MOTIVO',
      'TOMEI':'AGUA','TOMAR':'AGUA','TOMO':'AGUA','TOMA':'AGUA',
      'TOMEI BANHO':'BANHO','TOMAR BANHO':'BANHO','TOMEI UM BANHO':'BANHO',
      'SIDO':'ESTAR','ESTAVA':'ESTAR','ESTAO':'ESTAR','ESTOU':'ESTAR','TO':'ESTAR','ESTA':'ESTAR','ESTAMOS':'ESTAR',
      'FIQUEI':'FICAR','FICANDO':'FICAR','FICO':'FICAR','FICA':'FICAR',
      'PASSADO':'PASSAR','PASSO':'PASSAR','PASSA':'PASSAR','PASSEI':'PASSAR',
      'ACABEI':'TERMINAR','FIM':'TERMINAR','POR FIM':'TERMINAR','ACABAR':'TERMINAR','TERMINARAM':'TERMINAR','TERMINEI':'TERMINAR',
      'ALMOCEI':'ALMOCAR','ALMOCO':'ALMOCAR','JANTEI':'JANTAR','ASSISTI':'ASSISTIR','ASSISTINDO':'ASSISTIR',
      'LIGUEI':'LIGAR','ACORDEI':'ACORDAR','LEVANTEI':'LEVANTAR','ARRUMEI':'ARRUMAR',
      'VOLTEI':'VOLTAR','PERCEBI':'PERCEBER','CONFESSO':'CONFESSAR',
      'DIVERTIMOS':'DIVERTIR','DIVERSOES':'DIVERTIR','DIVERTIDO':'DIVERTIR',
      'SAIDA':'SAIR','MARCADO':'MARCAR','HORARIO':'HORA','HORARIOS':'HORA',
      'GOSTOSA':'GOSTOSO','DELICIOSO':'GOSTOSO','DELICIOSA':'GOSTOSO',
      'SOBRINHA':'SOBRINHO','TIO':'TIA','JIU JITSU':'JIU_JITSU','MUAY THAI':'MUAY_THAI',
      'IFOOD':'DELIVERY','MUSSARELA':'QUEIJO','MUZARELA':'QUEIJO',
      'MELHORAR':'MELHOR','ELEICOES':'ELEICAO','ANIMAIS':'ANIMAL','VARIOS':'DIVERSOS',
      'COISAS':'COISA','DE NOVO':'NOVAMENTE',
      'ANO NOVO':'ANO_NOVO','E MAIL':'EMAIL',
      '10':'DEZ','20':'VINTE','100':'CEM','1000':'MIL','IDENTIDADE':'RG','NO PASSADO':'PASSADO_TEMPO',
      'COMUNIDADE SURDA':'COMUNIDADE_SURDA',
      'LINGUA BRASILEIRA DE SINAIS':'LIBRAS','LINGUAS DE SINAIS':'LIBRAS','LINGUA DE SINAIS':'LIBRAS',
      'APRENDIZADO':'APRENDER','APRENDEREM':'APRENDER',
      'BRASILEIRA':'BRASIL','BRASILEIRO':'BRASIL',
      'ACESSIVEL':'ACESSIBILIDADE',
      'ABERTA':'ABRIR','ABERTO':'ABRIR',
      'TODOS':'TUDO','TODA':'TUDO','TODAS':'TUDO',
      'NECESSIDADE':'PRECISAR','DESEJA':'QUERER','DESEJAR':'QUERER',
      'IMPORTANCIA':'IMPORTANTE',
      'SURDA':'SURDO','SURDAS':'SURDO','SURDOS':'SURDO',
      'CONHECEREM':'CONHECER',
      'NOSSO':'NOS','NOSSA':'NOS','NOSSOS':'NOS','NOSSAS':'NOS',
      'EDUCACIONAL':'EDUCACAO',
      'ESTUDANTE':'ALUNO','ESTUDANTES':'ALUNO',
      'FAMILIARES':'FAMILIA',
      'COMPUTADORES':'COMPUTADOR','CELULARES':'CELULAR',
      'PROFESSORES':'PROFESSOR','INTERPRETES':'INTERPRETE',
      'FACILITANDO':'FACIL','PRATICIDADE':'FACIL','SIMPLES':'FACIL',
      'INTERNACIONAL':'INTERNACIONAL_MUNDO','CELEBRA':'COMEMORAR','COMEMORADO':'COMEMORAR',
      'CONSCIENTIZACAO':'CONSCIENTIZAR','VALORIZACAO':'VALORIZAR','CRIACAO':'CRIAR',
      'DESENVOLVIDA':'DESENVOLVER','APLICACAO':'APLICATIVO','PROGRAMAS':'APLICATIVO',
      'PLATAFORMA':'SITE','PAGINA':'SITE','WEB':'SITE','DISPOSITIVO':'TABLET',
      'GRATUITA':'GRATUITO','ACESSO':'ACESSAR','LOGIN':'CADASTRO','CONECTADA':'CONECTAR',
      'INCLUSIVA':'INCLUSAO','TRANSFORMACAO':'TRANSFORMAR','SOCIAL':'SOCIEDADE',
      'REDES':'REDES_SOCIAIS','REDES SOCIAIS':'REDES_SOCIAIS','DIVULGACAO':'DIVULGAR',
      'PROPOSITO':'OBJETIVO','UTILIZAR':'USAR','OPERACIONAL':'SISTEMA',
      'DIREITOS':'DIREITO','OPORTUNIDADES':'OPORTUNIDADE','BARREIRAS':'BARREIRA',
      'PESSOAS':'PESSOA','EMPRESAS':'EMPRESA','DATAS':'DATA','PROFISSIONAIS':'PROFISSIONAL',
      'IMEDIATAMENTE':'IMEDIATO','TRADUTORES':'TRADUTOR','COMUNICAR':'COMUNICACAO',
      'ACREDITAMOS':'ACREDITAR','ELIMINANDO':'ELIMINAR','CONTRIBUINDO':'CONTRIBUIR',
      'INCENTIVANDO':'INCENTIVAR','REPRESENTAM':'REPRESENTAR','ACONTECE':'ACONTECER',
      'FUNCIONA':'FUNCIONAR','NA PRATICA':'PRATICA','DIA A DIA':'DIA','COMUNIDADE':'COMUNIDADE_SURDA',
      'COMENDO':'COMER','COMEU':'COMER','COMI':'COMER','COMEMOS':'COMER','COMA':'COMER',
      'BEBENDO':'BEBER','BEBEU':'BEBER','BEBI':'BEBER','BEBO':'BEBER','BEBEMOS':'BEBER',
      'PERCO':'PERDER','PERDE':'PERDER','PERDEU':'PERDER','PERDI':'PERDER','PERDENDO':'PERDER',
      'VENCO':'VENCER','VENCE':'VENCER','VENCEU':'VENCER','VENCI':'VENCER','VENCENDO':'VENCER',
      'FUGINDO':'FUGIR','FUGIU':'FUGIR','FUJO':'FUGIR','FUGE':'FUGIR',
      'MORRO':'MORRER','MORRE':'MORRER','MORREU':'MORRER','MORRENDO':'MORRER',
      'CRESCO':'CRESCER','CRESCE':'CRESCER','CRESCEU':'CRESCER','CRESCENDO':'CRESCER',
      'MEDINDO':'MEDIR','MEDIU':'MEDIR','MEDI':'MEDIR','MEDE':'MEDIR','MECO':'MEDIR',
      'TUSSE':'TOSSIR','TOSSINDO':'TOSSIR','TOSSIU':'TOSSIR',
      'PROVO':'PROVAR','EXPERIMENTAR':'PROVAR','EXPERIMENTO':'PROVAR','EXPERIMENTOU':'PROVAR',
      'CONSERTO':'CONSERTAR','CONSERTOU':'CONSERTAR','CONSTRUO':'CONSTRUIR','CONSTRUIU':'CONSTRUIR',
      'COM LICENCA':'COM_LICENCA','DE NADA':'DE_NADA','PRAZER':'PRAZER_CONHECER','PRAZER EM CONHECER':'PRAZER_CONHECER',
      'BOA SORTE':'BOA_SORTE','BOA VIAGEM':'BOA_VIAGEM','BOM APETITE':'BOM_APETITE','SE CUIDA':'SE_CUIDA',
      'QUAL SEU SINAL':'QUAL_SEU_SINAL','NAO SEI':'NAO_SEI','QUE HORAS SAO':'QUE_HORAS_SAO','VAMOS':'VAMOS','BORA':'VAMOS',
      'EMPOLGADA':'EMPOLGADO','ANIMADO':'EMPOLGADO','ANIMADA':'EMPOLGADO',
      'CURIOSA':'CURIOSO','CONFUSA':'CONFUSO','ESTRESSADA':'ESTRESSADO',
      'CORAJOSA':'CORAJOSO','HONESTA':'HONESTO','SIMPATICA':'SIMPATICO',
      'SOZINHO':'SOLIDAO','SOZINHA':'SOLIDAO','GRATO':'GRATIDAO','GRATA':'GRATIDAO','OBRIGADA':'OBRIGADO',
      'MARAVILHOSO':'INCRIVEL','MARAVILHOSA':'INCRIVEL','OTIMO':'EXCELENTE','OTIMA':'EXCELENTE',
      'SECA':'SECO','MOLHADA':'MOLHADO','GROSSA':'GROSSO','FINA':'FINO','LARGA':'LARGO','ESTREITA':'ESTREITO',
      'COMPRIDA':'COMPRIDO','CURTA':'CURTO','BARULHENTA':'BARULHENTO','SILENCIOSA':'SILENCIOSO',
      'SEGURA':'SEGURO','PERIGOSA':'PERIGOSO','VERDADEIRA':'VERDADEIRO','FALSA':'FALSO',
      'OCUPADA':'OCUPADO','PRONTA':'PRONTO','AZEDA':'AZEDO','AMARGA':'AMARGO','APIMENTADA':'APIMENTADO',
      'GORDA':'GORDO','MAGRA':'MAGRO','IDOSA':'IDOSO','RICA':'RICO','POBRE':'POBRE',
      'CRIATIVA':'CRIATIVO','DEDICADA':'DEDICADO','SABIA':'SABIO','RAIVOSO':'RAIVA','CIUMENTO':'CIUME','CIUMENTA':'CIUME',
      'ESPOSO':'MARIDO','NOIVA':'NOIVO','SOGRA':'SOGRO','CUNHADA':'CUNHADO',
      'BEBES':'BEBE','CRIANCAS':'CRIANCA','ADOLESCENTES':'ADOLESCENTE','ADULTOS':'ADULTO','ADULTA':'ADULTO',
      'ADOTAR':'ADOCAO','ADOTIVO':'ADOCAO','JAQUETA':'CASACO','BERMUDA':'SHORTS','CHINELOS':'CHINELO',
      'OCULOS DE SOL':'OCULOS_SOL','OCULOS ESCUROS':'OCULOS_SOL','PRATA':'PRATEADO','VIOLETA':'LILAS','ROXA':'ROXO',
      '11':'ONZE','12':'DOZE','30':'TRINTA','50':'CINQUENTA','1000000':'MILHAO','MILHOES':'MILHAO','PORCENTO':'PORCENTAGEM',
      'SEGUNDO':'SEGUNDO_ORDINAL','TERCEIRO':'TERCEIRO_ORDINAL','PAR':'PAR_NUM','IMPAR':'IMPAR_NUM',
      'FIM DE SEMANA':'FIM_DE_SEMANA','FDS':'FIM_DE_SEMANA','DE MADRUGADA':'MADRUGADA',
      'CORES':'COR','PELE DO CORPO':'PELE_CORPO','TENIS CALCADO':'TENIS_CALCADO',
      'REFRI':'REFRIGERANTE','AGUA DE COCO':'AGUA_DE_COCO','CACHORRO QUENTE':'CACHORRO_QUENTE','HOT DOG':'CACHORRO_QUENTE',
      'BOLACHA':'BISCOITO','BOLACHAS':'BISCOITO','BISCOITOS':'BISCOITO',
      'AIPIM':'MANDIOCA','MACAXEIRA':'MANDIOCA','MEXERICA':'TANGERINA','BERGAMOTA':'TANGERINA','PONKAN':'TANGERINA',
      'MENU':'CARDAPIO','SELF SERVICE':'BUFFET','CARRINHO DE COMPRAS':'CARRINHO_COMPRAS',
      'CAIXA':'CAIXA_MERCADO','OFERTA':'PROMOCAO','OFERTAS':'PROMOCAO','KG':'QUILO','QUILOGRAMA':'QUILO',
      'AZEITE':'OLEO','CALDO':'SOPA','PASTELAO':'PASTEL','PASTEIS':'PASTEL','COXINHAS':'COXINHA',
      'LIMOES':'LIMAO','MANGAS':'MANGA','PERAS':'PERA',
      'MICROONDAS':'MICRO_ONDAS','MICRO ONDAS':'MICRO_ONDAS','MAQUINA DE LAVAR':'MAQUINA_LAVAR',
      'FERRO DE PASSAR':'FERRO_PASSAR','AR CONDICIONADO':'AR_CONDICIONADO','GUARDA ROUPA':'ARMARIO',
      'PASTA DE DENTE':'PASTA_DENTE','CREME DENTAL':'PASTA_DENTE','FIO DENTAL':'FIO_DENTAL',
      'PAPEL HIGIENICO':'PAPEL_HIGIENICO','FAZER A BARBA':'FAZER_BARBA','BARBEAR':'FAZER_BARBA',
      'ALCOOL EM GEL':'ALCOOL_GEL','ALCOOL GEL':'ALCOOL_GEL','LIXO':'LIXEIRA','POUPAR':'ECONOMIZAR',
      'IMPOSTOS':'IMPOSTO','DIVIDAS':'DIVIDA','POSTO DE GASOLINA':'POSTO_GASOLINA',
      'FACULDADE':'UNIVERSIDADE','SALAO DE BELEZA':'SALAO_BELEZA','BARBEARIA':'SALAO_BELEZA',
      'PET SHOP':'PET_SHOP','CADEIA':'PRISAO','TREM DE FERRO':'TREM_TRANSPORTE','KOMBI':'VAN',
      'CAIAQUE':'CANOA','TURISTA':'TURISMO','BILHETE':'PASSAGEM','GUIA TURISTICO':'GUIA_TURISTICO',
      'EXCURSAO':'PASSEIO','MALAS':'MALA','ESTRANGEIRA':'ESTRANGEIRO',
      'CANCER':'CANCER_DOENCA','DERRAME':'AVC','NAUSEA':'ENJOO',
      'DOR DE BARRIGA':'DOR_BARRIGA','DOR DE GARGANTA':'DOR_GARGANTA','DOR DE OUVIDO':'DOR_OUVIDO','DOR DE DENTE':'DOR_DENTE',
      'PRESSAO BAIXA':'PRESSAO_BAIXA','GESTANTE':'GRAVIDA','BAND AID':'CURATIVO','SERINGA':'INJECAO',
      'RECEITA MEDICA':'RECEITA_MEDICA','PRONTO SOCORRO':'PRONTO_SOCORRO','RAIO X':'RAIO_X','FISIOTERAPEUTA':'FISIOTERAPIA',
      'CEGA':'CEGO','DEFICIENCIA VISUAL':'CEGO','BAIXA VISAO':'BAIXA_VISAO','CAO GUIA':'CAO_GUIA','PISO TATIL':'PISO_TATIL',
      'AUTISTA':'AUTISMO','TEA':'AUTISMO','SINDROME DE DOWN':'SINDROME_DOWN',
      'DEFICIENCIA FISICA':'DEFICIENCIA_FISICA','DEFICIENCIA INTELECTUAL':'DEFICIENCIA_INTELECTUAL',
      'APARELHO AUDITIVO':'APARELHO_AUDITIVO','IMPLANTE COCLEAR':'IMPLANTE_COCLEAR',
      'LEGENDAS':'LEGENDA','BILINGUE':'BILINGUISMO','GUIA INTERPRETE':'GUIA_INTERPRETE','PREFERENCIAL':'PRIORIDADE',
      'PLANO DE SAUDE':'PLANO_SAUDE','VITAMINAS':'VITAMINA',
      'DIA NACIONAL DA LIBRAS':'DIA_LIBRAS','DIA DA LIBRAS':'DIA_LIBRAS',
      'DIA NACIONAL DOS SURDOS':'DIA_SURDOS','DIA DOS SURDOS':'DIA_SURDOS',
      'SETEMBRO AZUL':'SETEMBRO_AZUL','ESCOLA BILINGUE':'ESCOLA_BILINGUE','SINALIZAR':'SINALIZACAO',
      'EDUCACAO FISICA':'EDUCACAO_FISICA','LAPIS DE COR':'LAPIS_DE_COR','GIZ DE CERA':'GIZ_DE_CERA','QUADRO':'LOUSA',
      'ATRIZ':'ATOR','CANTOR':'MUSICO','CANTORA':'MUSICO','BARBEIRO':'CABELEIREIRO','COSTUREIRA':'COSTUREIRO','SOLDADO':'MILITAR',
      'LAPTOP':'NOTEBOOK','TELA':'MONITOR','FONE DE OUVIDO':'FONE_OUVIDO','FONES':'FONE_OUVIDO',
      'PEN DRIVE':'PEN_DRIVE','USB':'PEN_DRIVE','WI FI':'WIFI','BATERIA':'BATERIA_CARGA','PASTA':'ARQUIVO',
      'DELETAR':'APAGAR','CONFIGURACOES':'CONFIGURACAO','INSTA':'INSTAGRAM','FACE':'FACEBOOK',
      'LIVE':'LIVE_AO_VIVO','AO VIVO':'LIVE_AO_VIVO','VIRUS':'VIRUS_DIGITAL','NUVEM':'NUVEM_CLOUD','CLOUD':'NUVEM_CLOUD',
      'BUSCAR':'PESQUISAR','CHAMADA DE VIDEO':'CHAMADA_VIDEO','VIDEOCHAMADA':'CHAMADA_VIDEO','COLAR TEXTO':'COLAR_DIGITAL'
    };
    Object.entries(ALIASES_PT).forEach(([k, sid]) => { WORD_MAP_PT[k] = sid; });
    // Explicit lexical equivalents, rather than guessing a sign from a symptom
    // or stripping arbitrary suffixes. Keep flu and a cold as distinct entries.
    const STATE_EQUIVALENTS_PT = {
      GRIPE: ['GRIPADO'], FEBRE: ['FEBRIL'], ALERGIA: ['ALERGICO'],
      ASMA: ['ASMATICO'], DIABETES: ['DIABETICO'], ENJOO: ['ENJOADO', 'NAUSEADO'],
      TONTURA: ['TONTO'], SONO: ['SONOLENTO', 'ENSONADO'],
      SUOR: ['SUADO'], FOME: ['FAMINTO'], SEDE: ['SEDENTO'],
      MEDO: ['AMEDRONTADO', 'MEDROSO'], VERGONHA: ['ENVERGONHADO'],
      RAIVA: ['RAIVOSO'], CIUME: ['CIUMENTO'], INVEJA: ['INVEJOSO'],
      CULPA: ['CULPADO'], ARREPENDIMENTO: ['ARREPENDIDO'], ALIVIO: ['ALIVIADO'],
      GRATIDAO: ['GRATO', 'AGRADECIDO'], CARINHO: ['CARINHOSO'],
      SOLIDAO: ['SOLITARIO', 'SOZINHO'], TEDIO: ['ENTEDIADO'],
      DECEPCAO: ['DECEPCIONADO'], DESESPERO: ['DESESPERADO'],
      EMPOLGADO: ['ANIMADO', 'ENTUSIASMADO'], CANSADO: ['EXAUSTO'],
      GRAVIDA: ['GRAVIDO'],
    };
    Object.entries(STATE_EQUIVALENTS_PT).forEach(([sid, forms]) => {
      if (!C.SIGN_MAP[sid]) return;
      forms.forEach((form) => {
        // Only these listed equivalents receive gender/number expansion.
        const variants = form.endsWith('O')
          ? [form, form.slice(0, -1) + 'A', form + 'S', form.slice(0, -1) + 'AS']
          : [form, form.endsWith('IL') ? form.slice(0, -2) + 'IS' : form + 'S'];
        variants.forEach((key) => { WORD_MAP_PT[key] = sid; });
      });
    });
    const PAIN_EXPRESSIONS_PT = {
      DOR_DE_CABECA: ['CABECA', 'CABEÇA'], DOR_BARRIGA: ['BARRIGA'],
      DOR_GARGANTA: ['GARGANTA'], DOR_OUVIDO: ['OUVIDO'], DOR_DENTE: ['DENTE'],
    };
    Object.entries(PAIN_EXPRESSIONS_PT).forEach(([sid, parts]) => {
      if (!C.SIGN_MAP[sid]) return;
      parts.forEach((part) => {
        [`DOR NA ${part}`, `DOR NO ${part}`, `${part} DOI`,
          `${part} DOENDO`, `${part} ESTA DOENDO`, `${part} TA DOENDO`]
          .forEach((key) => { WORD_MAP_PT[key] = sid; });
      });
    });
    const IRREGULAR_PLURALS_PT = {
      SAUDAVEIS: 'SAUDAVEL', GENTIS: 'GENTIL', FACEIS: 'FACIL',
      DIFICEIS: 'DIFICIL', INCRIVEIS: 'INCRIVEL', AZUIS: 'AZUL',
    };
    Object.entries(IRREGULAR_PLURALS_PT).forEach(([word, sid]) => {
      if (C.SIGN_MAP[sid]) WORD_MAP_PT[word] = sid;
    });
    WORD_MAP_PT.TA = 'ESTAR';
    Object.entries(TEXT_FORMS_PT).forEach(([short, full]) => {
      const sid = WORD_MAP_PT[full];
      if (sid) WORD_MAP_PT[short] = sid;
    });

    const ALIASES_EN = {
      'EATING':'COMER','ATE':'COMER','DRINKING':'BEBER','DRANK':'BEBER',
      'SPEAKING':'FALAR','SPOKE':'FALAR','TALKING':'FALAR','CRYING':'CHORAR','CRIED':'CHORAR',
      'SMILING':'SORRIR','SMILED':'SORRIR','SHOUTING':'GRITAR','SCREAMING':'GRITAR',
      'ASKING':'PERGUNTAR','ASKED':'PERGUNTAR','ANSWERING':'RESPONDER','ANSWERED':'RESPONDER','REPLIED':'RESPONDER',
      'TRYING':'TENTAR','TRIED':'TENTAR','WINNING':'GANHAR','WON':'GANHAR','EARNING':'GANHAR',
      'LOSING':'PERDER','LOST':'PERDER','DEFEATING':'VENCER','OVERCOMING':'VENCER',
      'CUTTING':'CORTAR','BREAKING':'QUEBRAR','BROKE':'QUEBRAR','FIXING':'CONSERTAR','REPAIRING':'CONSERTAR',
      'BUILDING':'CONSTRUIR','BUILT':'CONSTRUIR','HOLDING':'SEGURAR','HELD':'SEGURAR','RELEASING':'SOLTAR',
      'PUSHING':'EMPURRAR','PULLING':'PUXAR','HITTING':'BATER','THROWING':'JOGAR','THREW':'JOGAR',
      'ESCAPING':'FUGIR','LIVING':'MORAR','LIVED':'MORAR','BORN':'NASCER','DYING':'MORRER','DIED':'MORRER',
      'GROWING':'CRESCER','GREW':'CRESCER','MARRYING':'CASAR','MARRIED':'CASAR','DIVORCED':'DIVORCIAR',
      'SENDING':'ENVIAR','SENT':'ENVIAR','WARNING':'AVISAR','INVITING':'CONVIDAR','VISITING':'VISITAR',
      'FIGHTING':'BRIGAR','ARGUING':'BRIGAR','DEFENDING':'DEFENDER','PROTECTING':'PROTEGER',
      'HIDING':'ESCONDER','HID':'ESCONDER','DISCOVERING':'DESCOBRIR','INVENTING':'INVENTAR','IMAGINING':'IMAGINAR',
      'DOUBTING':'DUVIDAR','TRUSTING':'CONFIAR','CONTINUING':'CONTINUAR','DECIDING':'DECIDIR',
      'PLANNING':'PLANEJAR','ORGANIZING':'ORGANIZAR','PARTICIPATING':'PARTICIPAR',
      'COMPLAINING':'RECLAMAR','PRAISING':'ELOGIAR','CRITICIZING':'CRITICAR',
      'SWAPPING':'TROCAR','DIVIDING':'DIVIDIR','ADDING':'SOMAR','COUNTING':'CONTAR',
      'MEASURING':'MEDIR','WEIGHING':'PESAR','SMELLING':'CHEIRAR','TASTING':'PROVAR',
      'CHEWING':'MASTIGAR','SWALLOWING':'ENGOLIR','BREATHING':'RESPIRAR','HURTING':'MACHUCAR',
      'COUGHING':'TOSSIR','SNEEZING':'ESPIRRAR','VOMITING':'VOMITAR','FAINTING':'DESMAIAR',
      'HEALING':'CURAR','CURING':'CURAR','RECOVERING':'SARAR',
      'EXCUSE ME':'COM_LICENCA','YOURE WELCOME':'DE_NADA','NICE TO MEET YOU':'PRAZER_CONHECER',
      'SEE YOU TOMORROW':'ATE_AMANHA','GOOD LUCK':'BOA_SORTE','SAFE TRAVELS':'BOA_VIAGEM',
      'ENJOY YOUR MEAL':'BOM_APETITE','TAKE CARE':'SE_CUIDA','WHAT IS YOUR SIGN':'QUAL_SEU_SINAL',
      'I DONT KNOW':'NAO_SEI','WHAT TIME IS IT':'QUE_HORAS_SAO','LETS GO':'VAMOS',
      'EXCITED':'EMPOLGADO','LONELY':'SOLIDAO','ANGRY':'RAIVA','JEALOUS':'CIUME',
      'ENVIOUS':'INVEJA','GUILTY':'CULPA','REGRETFUL':'ARREPENDIMENTO','RELIEVED':'ALIVIO',
      'HOPEFUL':'ESPERANCA','GRATEFUL':'GRATIDAO','AFFECTIONATE':'CARINHO','BORED':'TEDIO',
      'DISGUSTED':'NOJO','DISAPPOINTED':'DECEPCAO','DESPERATE':'DESESPERO','STRESSED':'ESTRESSADO',
      'HUSBAND':'MARIDO','WIFE':'ESPOSA','BABY':'BEBE','CHILD':'CRIANCA','KIDS':'CRIANCA','TEEN':'ADOLESCENTE',
      'SHIRT':'CAMISA','DRESS':'VESTIDO','JACKET':'CASACO','SNEAKERS':'TENIS_CALCADO','SUNGLASSES':'OCULOS_SOL',
      'SILVER':'PRATEADO','WEEKEND':'FIM_DE_SEMANA','ELEVEN':'ONZE','TWELVE':'DOZE','THIRTY':'TRINTA',
      'FIFTY':'CINQUENTA','MILLION':'MILHAO','PERCENT':'PORCENTAGEM',
      'SODA':'REFRIGERANTE','TEA':'CHA','BEER':'CERVEJA','WINE':'VINHO','ICE':'GELO',
      'SALAD':'SALADA','SOUP':'SOPA','POPCORN':'PIPOCA','SHRIMP':'CAMARAO','COOKIE':'BISCOITO',
      'HONEY':'MEL','BUTTER':'MANTEIGA','LEMON':'LIMAO','LIME':'LIMAO','MANGO':'MANGA',
      'AVOCADO':'ABACATE','COCONUT':'COCO','MENU':'CARDAPIO','DESSERT':'SOBREMESA','TIP':'GORJETA',
      'NAPKIN':'GUARDANAPO','SHOPPING CART':'CARRINHO_COMPRAS','QUEUE':'FILA','SALE':'PROMOCAO',
      'PRICE':'PRECO','BOTTLE':'GARRAFA','OIL':'OLEO','YOGURT':'IOGURTE',
      'FRIDGE':'GELADEIRA','REFRIGERATOR':'GELADEIRA','STOVE':'FOGAO','MICROWAVE':'MICRO_ONDAS',
      'FAN':'VENTILADOR','SHOWER':'CHUVEIRO','PILLOW':'TRAVESSEIRO','BLANKET':'COBERTOR',
      'SALARY':'SALARIO','TAX':'IMPOSTO','DEBT':'DIVIDA','DISCOUNT':'DESCONTO','PROFIT':'LUCRO',
      'LIBRARY':'BIBLIOTECA','STADIUM':'ESTADIO','UNIVERSITY':'UNIVERSIDADE','CAR':'CARRO',
      'TRAIN':'TREM_TRANSPORTE','SHIP':'NAVIO','HELICOPTER':'HELICOPTERO','ROCKET':'FOGUETE',
      'SUITCASE':'MALA','MAP':'MAPA','TICKET':'PASSAGEM','ISLAND':'ILHA',
      'SICK':'DOENTE','ILL':'DOENTE','DIZZY':'TONTURA','SLEEPY':'SONO',
      'NAUSEOUS':'ENJOO','FEVERISH':'FEBRE','FEEL':'SENTIR','FEELING':'SENTIR',
      'COUGH':'TOSSE','ASTHMA':'ASMA','HEART ATTACK':'INFARTO','STROKE':'AVC',
      'DEPRESSION':'DEPRESSAO','NAUSEA':'ENJOO','PREGNANT':'GRAVIDA','BANDAGE':'CURATIVO',
      'INJECTION':'INJECAO','PRESCRIPTION':'RECEITA_MEDICA','XRAY':'RAIO_X','PILL':'COMPRIMIDO',
      'BLIND':'CEGO','BRAILLE':'BRAILLE','AUTISM':'AUTISMO','DEAFBLIND':'SURDOCEGO',
      'SUBTITLES':'LEGENDA','CAPTIONS':'LEGENDA','RAMP':'RAMPA','ELEVATOR':'ELEVADOR',
      'EMPATHY':'EMPATIA','EQUALITY':'IGUALDADE',
      'BLUE SEPTEMBER':'SETEMBRO_AZUL','LIBRAS DAY':'DIA_LIBRAS','DEAF DAY':'DIA_SURDOS',
      'MATH':'MATEMATICA','HISTORY':'HISTORIA','SCIENCE':'CIENCIAS','BIOLOGY':'BIOLOGIA','PHYSICS':'FISICA','CHEMISTRY':'QUIMICA',
      'PENCIL':'LAPIS','ERASER':'BORRACHA','SCISSORS':'TESOURA','CALCULATOR':'CALCULADORA','DICTIONARY':'DICIONARIO',
      'ARCHITECT':'ARQUITETO','SCIENTIST':'CIENTISTA','PILOT':'PILOTO','LAPTOP':'NOTEBOOK','KEYBOARD':'TECLADO',
      'HEADPHONES':'FONE_OUVIDO','MICROPHONE':'MICROFONE','PRINTER':'IMPRESSORA','SEARCH':'PESQUISAR',
      'BLOCK':'BLOQUEAR','VIDEO CALL':'CHAMADA_VIDEO'
    };
    Object.entries(ALIASES_EN).forEach(([k, sid]) => { WORD_MAP_EN[k] = sid; });
  })();

  const LIBRAS_OMIT_PT = new Set([
    'O','A','OS','AS','UM','UMA','UNS','UMAS','DE','DO','DA','DOS','DAS',
    'EM','NO','NA','NOS','NAS','PRO','AO','AOS','E','QUE','SE','POR','PELO','PELA','PELOS','PELAS','NUM','NUMA'
  ]);
  const LIBRAS_OMIT_EN = new Set([
    'THE','A','AN','OF','TO','IN','ON','AT','IS','ARE','AM','AND'
  ]);

  // Resolve the longest catalog expression first, including names with 4+ words.
  const MAX_PHRASE_WORDS = Math.max(1, ...Object.keys(WORD_MAP_PT).concat(Object.keys(WORD_MAP_EN))
    .map((key) => key.split(' ').length));
  // Present-tense copulas carry no standalone catalog sign. In phrases, omit
  // them instead of misreading SOMOS as an automatic conjugation of SOMAR.
  const COPULAS_PT = new Set(['SOU', 'SOMOS', 'SAO', 'ES']);

  // One catalog search for home, dictionary and kits; the same lexical maps
  // used by the translator supply synonyms, inflections and mobile spellings.
  function searchCatalog(query = '', trailId = 'all') {
    const fold = (text) => normToken(text).replace(/Ç/g, 'C');
    const q = fold(query);
    const pool = C.SIGNS.filter((sign) => !trailId || trailId === 'all' || sign.trail === trailId);
    if (!q) return pool;
    const key = normToken(query);
    const full = key.split(' ').map((word) => TEXT_FORMS_PT[word] || word).join(' ');
    const lexicalIds = new Set([WORD_MAP_PT[key], WORD_MAP_EN[key], WORD_MAP_PT[full], WORD_MAP_EN[full]].filter(Boolean));
    const single = lookupWordSign(key);
    if (single) lexicalIds.add(single.id);
    // Full phrases may contain several catalog signs. Unknown words never add
    // alphabet entries as a side effect of fingerspelling during a search.
    const phraseIds = new Set();
    if (full.includes(' ')) resolveSpellerItems(query, false).items.forEach((item) => {
      if (item.sign && item.sign.trail !== 'alfabeto') phraseIds.add(item.sign.id);
    });
    return pool.map((sign) => {
      const values = [sign.label, sign.labelEn, sign.id.replace(/_/g, ' ')].map(fold);
      let rank = lexicalIds.has(sign.id) ? 0 : values.some((value) => value === q) ? 1
        : values.some((value) => value.startsWith(q)) ? 2
          : values.some((value) => value.includes(q)) ? 3 : phraseIds.has(sign.id) ? 4 : 99;
      return { sign, rank };
    }).filter((entry) => entry.rank < 99).sort((a, b) => a.rank - b.rank).map((entry) => entry.sign);
  }

  function getWordMap() {
    return lang === 'en' ? WORD_MAP_EN : WORD_MAP_PT;
  }

  function lookupWordSign(w) {
    if (!w) return null;
    const map = getWordMap();
    const hit = (key) => {
      const sid = map[key] || (lang === 'en' ? WORD_MAP_PT[key] : null);
      return sid && C.SIGN_MAP[sid] ? C.SIGN_MAP[sid] : null;
    };
    if (hit(w)) return hit(w);
    if (w.endsWith('S') && w.length > 3) {
      const res = hit(w.slice(0, -1));
      if (res) return res;
    }
    if (w.endsWith('ES') && w.length > 4) {
      const res = hit(w.slice(0, -2));
      if (res) return res;
    }
    if ((w.endsWith('A') || w.endsWith('AS')) && w.length > 3) {
      const res = hit(w.replace(/AS?$/, 'O'));
      if (res) return res;
    }
    if ((w.endsWith('OES') || w.endsWith('AES')) && w.length > 4) {
      const res = hit(w.slice(0, -3) + 'AO');
      if (res) return res;
    }
    return null;
  }

  function resolveSpellerItems(rawText, spellOnly = forceSpellLetters) {
    let rawStr = (rawText || 'OI LIBRAS').trim();
    if (lang === 'en' && !spellOnly) {
      rawStr = rawStr.replace(/\bdon['’]t\b/gi, 'dont').replace(/\bi['’]m\b/gi, 'I am');
    }
    const tokens = Array.from(rawStr.matchAll(/[A-Za-zÀ-ÿ0-9]+/g))
      .filter((match) => normToken(match[0]));
    const expanded = tokens.flatMap((match, i) => {
      const word = normToken(match[0]);
      const next = tokens[i + 1];
      const shortNegation = word === 'N' && next &&
        !/[.!?;\n]/.test(rawStr.slice(match.index + match[0].length, next.index)) &&
        TEXT_NEGATION_FOLLOWERS_PT.has(normToken(next[0]));
      const full = !spellOnly && lang === 'pt'
        ? (TEXT_FORMS_PT[word] || (shortNegation ? 'NAO' : word)) : word;
      const boundary = i > 0 && /[.!?;\n]/.test(
        rawStr.slice(tokens[i - 1].index + tokens[i - 1][0].length, match.index));
      return full.split(' ').map((part, n) => ({ word: part, raw: match[0], boundary: n === 0 && boundary }));
    });
    const rawTokens = expanded.map((token) => token.raw);
    const words = expanded.map((token) => token.word);
    const phraseBreaks = expanded.map((token) => token.boundary);
    if (!words.length) return { items: [], matchedCount: 0, spelledCount: 0 };
    const items = [];
    const isSentence = words.length >= 3;
    const map = getWordMap();
    const omitSet = lang === 'en' ? LIBRAS_OMIT_EN : LIBRAS_OMIT_PT;
    const hitPhrase = (k) => {
      const sid = map[k] || (lang === 'en' ? WORD_MAP_PT[k] : null);
      return sid && C.SIGN_MAP[sid] ? C.SIGN_MAP[sid] : null;
    };
    let matchedCount = 0;
    let spelledCount = 0;

    for (let i = 0; i < words.length; i++) {
      const w1 = words[i];
      const raw1 = rawTokens[i] || '';

      if (!spellOnly) {
        let phraseSign = null;
        let phraseLength = 0;
        for (let length = Math.min(MAX_PHRASE_WORDS, words.length - i); length >= 2; length--) {
          if (phraseBreaks.slice(i + 1, i + length).some(Boolean)) continue;
          phraseSign = hitPhrase(words.slice(i, i + length).join(' '));
          if (phraseSign) { phraseLength = length; break; }
        }
        if (phraseSign) {
          items.push({ sign: phraseSign, caption: lang === 'en' ? phraseSign.labelEn : phraseSign.label });
          matchedCount++;
          i += phraseLength - 1;
          continue;
        }
        if (lang === 'pt' && words.length >= 2 && COPULAS_PT.has(w1)) continue;
        // Keep the state Pará distinct from the preposition after accent folding.
        // A bare catalog ID resolves to the state; an unaccented word in a phrase
        // remains the preposition. Explicit 'para destino' / 'pra' also work.
        if (lang === 'pt' && w1 === 'PARA') {
          const sid = /[áàâã]/i.test(raw1) || words.length === 1 ? 'PARA' : 'PARA_DESTINO';
          const sign = C.SIGN_MAP[sid];
          if (sign) {
            items.push({ sign, caption: sign.label });
            matchedCount++;
            continue;
          }
        }
        const isAccentedNos = w1 === 'NOS' && /[óòô]/i.test(raw1);
        if (isSentence && omitSet.has(w1) && !isAccentedNos) {
          continue;
        }
        const s1 = lookupWordSign(w1);
        if (s1) {
          items.push({ sign: s1, caption: lang === 'en' ? s1.labelEn : s1.label });
          matchedCount++;
          continue;
        }
      }

      spelledCount++;
      for (const ch of w1) {
        const sid = /\d/.test(ch) ? `N${ch}` : ch;
        const s = C.SIGN_MAP[sid];
        if (s) items.push({ sign: s, caption: ch });
      }
      if (i < words.length - 1) items.push({ space: true });
    }
    return { items: items.slice(0, 500), matchedCount, spelledCount };
  }

  function renderSpeller() {
    if (!spellerStrip) return;
    const raw = (spellerInput && spellerInput.value.trim()) ? spellerInput.value : 'OI LIBRAS';
    const res = resolveSpellerItems(raw);
    const items = res.items;
    const statsEl = document.getElementById('speller-stats');
    if (statsEl) {
      if (lang === 'en') {
        statsEl.textContent = `🎯 ${res.matchedCount} sign(s) matched • ${res.spelledCount} word(s) fingerspelled`;
      } else {
        statsEl.textContent = `🎯 ${res.matchedCount} sinal(is) encontrado(s) • ${res.spelledCount} palavra(s) soletrada(s)`;
      }
    }
    const mCls = mirrorCls();
    spellerStrip.innerHTML = items.map((it) => {
      if (it.space) return `<div class="speller-tile speller-space"><span>␣</span></div>`;
      return `
        <button type="button" class="speller-tile" data-sid="${it.sign.id}">
          <img class="${mCls}" src="${getSignThumb(it.sign.id)}" alt="${it.caption}" />
          <strong>${it.caption}</strong>
        </button>
      `;
    }).join('');
    spellerStrip.querySelectorAll('[data-sid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const s = C.SIGN_MAP[btn.dataset.sid];
        if (!s) return;
        currentTrailId = s.trail;
        switchTab('learn');
        renderTrails();
        selectSign(s);
      });
    });
  }

  if (spellerInput) {
    spellerInput.addEventListener('input', () => {
      spellerInput.style.height = 'auto';
      spellerInput.style.height = Math.min(220, Math.max(76, spellerInput.scrollHeight)) + 'px';
      renderSpeller();
    });
  }
  const btnClearSpeller = document.getElementById('btn-clear-speller');
  if (btnClearSpeller && spellerInput) {
    btnClearSpeller.addEventListener('click', () => {
      spellerInput.value = '';
      spellerInput.style.height = '76px';
      renderSpeller();
      spellerInput.focus();
    });
  }
  document.querySelectorAll('.speller-ex-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      if (!spellerInput) return;
      spellerInput.value = chip.dataset.phrase || '';
      spellerInput.style.height = 'auto';
      spellerInput.style.height = Math.min(220, Math.max(76, spellerInput.scrollHeight)) + 'px';
      renderSpeller();
    });
  });

  // Home Quick Bridge Bar
  const homeBridgeInput = document.getElementById('home-bridge-input');
  const btnHomeBridgeGo = document.getElementById('btn-home-bridge-go');
  const btnHomeBridgeVoice = document.getElementById('btn-home-bridge-voice');
  function launchHomeBridge() {
    if (spellerInput && homeBridgeInput && homeBridgeInput.value.trim()) {
      spellerInput.value = homeBridgeInput.value.trim();
    }
    switchTab('bridge');
    renderSpeller();
  }
  if (btnHomeBridgeGo) btnHomeBridgeGo.addEventListener('click', launchHomeBridge);
  if (homeBridgeInput) {
    homeBridgeInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); launchHomeBridge(); }
    });
  }
  if (btnHomeBridgeVoice) {
    btnHomeBridgeVoice.addEventListener('click', () => {
      switchTab('bridge');
      if (btnVoiceBridge && !btnVoiceBridge.disabled) btnVoiceBridge.click();
    });
  }

  // Sequence Playback Modal
  let seqItems = [];
  let seqIdx = 0;
  let seqPlaying = false;
  let seqSpeedMs = 900;
  let seqTimer = null;

  function stopSequencePlayer() {
    seqPlaying = false;
    if (seqTimer) { clearInterval(seqTimer); seqTimer = null; }
    const btnToggle = document.getElementById('btn-seq-toggle');
    if (btnToggle) btnToggle.textContent = lang === 'en' ? '▶ Play' : '▶ Reproduzir';
  }

  function renderSeqFrame() {
    if (!seqItems.length) return;
    const it = seqItems[seqIdx];
    const img = document.getElementById('seq-img');
    const cap = document.getElementById('seq-caption');
    const cnt = document.getElementById('seq-counter');
    const bar = document.getElementById('seq-progress-bar');
    if (img) {
      img.className = `seq-img ${mirrorCls()}`;
      img.src = getSignThumb(it.sign.id);
      img.alt = it.caption;
    }
    if (cap) cap.textContent = it.caption;
    if (cnt) cnt.textContent = `${seqIdx + 1} / ${seqItems.length}`;
    if (bar) bar.style.width = `${Math.round(((seqIdx + 1) / seqItems.length) * 100)}%`;
  }

  function startSequenceTimer() {
    if (seqTimer) clearInterval(seqTimer);
    seqPlaying = true;
    const btnToggle = document.getElementById('btn-seq-toggle');
    if (btnToggle) btnToggle.textContent = lang === 'en' ? '⏸ Pause' : '⏸ Pausar';
    seqTimer = setInterval(() => {
      if (!seqItems.length) return stopSequencePlayer();
      seqIdx = (seqIdx + 1) % seqItems.length;
      renderSeqFrame();
    }, seqSpeedMs);
  }

  function openSequencePlayer() {
    const raw = (spellerInput && spellerInput.value.trim()) ? spellerInput.value : 'OI LIBRAS';
    seqItems = resolveSpellerItems(raw).items.filter((x) => !x.space);
    if (!seqItems.length) return;
    seqIdx = 0;
    renderSeqFrame();
    const modal = document.getElementById('modal-sequence');
    if (modal) openAppModal(modal.id);
    startSequenceTimer();
  }

  const btnPlaySpeller = document.getElementById('btn-play-speller');
  if (btnPlaySpeller) btnPlaySpeller.addEventListener('click', openSequencePlayer);
  document.getElementById('btn-seq-prev')?.addEventListener('click', () => {
    if (!seqItems.length) return;
    seqIdx = (seqIdx - 1 + seqItems.length) % seqItems.length;
    renderSeqFrame();
  });
  document.getElementById('btn-seq-next')?.addEventListener('click', () => {
    if (!seqItems.length) return;
    seqIdx = (seqIdx + 1) % seqItems.length;
    renderSeqFrame();
  });
  document.getElementById('btn-seq-toggle')?.addEventListener('click', () => {
    if (seqPlaying) stopSequencePlayer();
    else startSequenceTimer();
  });
  document.querySelectorAll('.seq-speed-btn').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.seq-speed-btn').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      seqSpeedMs = Number(b.dataset.seqSpeed) || 900;
      if (seqPlaying) startSequenceTimer();
    });
  });
  if (btnSpellLetters) {
    btnSpellLetters.addEventListener('click', () => {
      forceSpellLetters = !forceSpellLetters;
      btnSpellLetters.classList.toggle('active', forceSpellLetters);
      renderSpeller();
    });
  }

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (btnVoiceBridge) {
    if (!SpeechRec) {
      btnVoiceBridge.disabled = true;
      btnVoiceBridge.title = lang === 'en' ? 'Speech recognition not supported in this browser' : 'Reconhecimento de voz não suportado neste navegador';
    } else {
      btnVoiceBridge.addEventListener('click', () => {
        const rec = new SpeechRec();
        rec.lang = lang === 'en' ? 'en-US' : 'pt-BR';
        rec.interimResults = false;
        btnVoiceBridge.classList.add('active');
        rec.onresult = (ev) => {
          const text = ev.results?.[0]?.[0]?.transcript || '';
          if (spellerInput && text) {
            spellerInput.value = text;
            renderSpeller();
          }
        };
        rec.onend = () => btnVoiceBridge.classList.remove('active');
        rec.onerror = () => btnVoiceBridge.classList.remove('active');
        rec.start();
      });
    }
  }

  async function exportSpellerPng() {
    const raw = (spellerInput && spellerInput.value.trim()) ? spellerInput.value.trim() : 'OI LIBRAS';
    const items = resolveSpellerItems(raw).items.filter((x) => !x.space);
    if (!items.length) return;

    const cols = Math.min(6, Math.max(1, items.length));
    const rows = Math.ceil(items.length / cols);
    const tileW = 176;
    const tileH = 208;
    const gap = 16;
    const pad = 34;
    const headH = 88;
    const footH = 44;
    const cw = Math.max(640, pad * 2 + cols * tileW + (cols - 1) * gap);
    const ch = headH + rows * tileH + (rows - 1) * gap + footH;

    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, cw, ch);
    grad.addColorStop(0, '#071b26');
    grad.addColorStop(1, '#040e14');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, cw, ch);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 26px system-ui, sans-serif';
    ctx.fillText('🤟 Libras Fácil', pad, 42);
    ctx.fillStyle = '#e6f4f9';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillText(raw.toUpperCase().slice(0, 42), pad, 72);

    const imgs = await Promise.all(items.map((it) => new Promise((res) => {
      const im = new Image();
      im.onload = () => res(im);
      im.onerror = () => res(null);
      im.src = getSignThumb(it.sign.id);
    })));

    const startX = (cw - (cols * tileW + (cols - 1) * gap)) / 2;
    items.forEach((it, idx) => {
      const r = Math.floor(idx / cols);
      const c = idx % cols;
      const x = startX + c * (tileW + gap);
      const y = headH + r * (tileH + gap);

      ctx.fillStyle = '#0b2230';
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y, tileW, tileH, 14);
      ctx.fill();
      ctx.stroke();

      const im = imgs[idx];
      if (im) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(x + 8, y + 8, tileW - 16, tileW - 16, 10);
        ctx.clip();
        if (prog.handedness === 'left') {
          ctx.translate(x + tileW - 8, y + 8);
          ctx.scale(-1, 1);
          ctx.drawImage(im, 0, 0, tileW - 16, tileW - 16);
        } else {
          ctx.drawImage(im, x + 8, y + 8, tileW - 16, tileW - 16);
        }
        ctx.restore();
      }

      ctx.fillStyle = '#5eead4';
      ctx.font = 'bold 17px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(it.caption.slice(0, 16), x + tileW / 2, y + tileH - 12);
      ctx.textAlign = 'left';
    });

    ctx.fillStyle = 'rgba(204, 251, 241, 0.72)';
    ctx.font = '600 14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('4u.ia.br/app/libras • 100% Gratuito & Open-Source • 4u-Labs', cw / 2, ch - 16);

    const a = document.createElement('a');
    a.download = `libras-facil-${normToken(raw).toLowerCase().replace(/\s+/g, '-').slice(0, 24) || 'cartao'}.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();
  }
  if (btnExportSpeller) btnExportSpeller.addEventListener('click', exportSpellerPng);

  // --- Printable A4 Alphabet Poster & Welcome Kit Booklet ---
  async function printSignsSheet(title, signs, cols) {
    const sheet = document.getElementById('print-sheet');
    if (!sheet || !signs.length) return;
    const mCls = mirrorCls();
    sheet.innerHTML = `
      <div class="print-header">
        <div>
          <h1>🤟 ${title}</h1>
          <p>${lang === 'en' ? 'Libras Fácil • Free Open-Source Interactive Tutor' : 'Libras Fácil • Tutor Interativo Gratuito e Open-Source'}</p>
        </div>
        <p>4u.ia.br/app/libras</p>
      </div>
      <div class="print-grid cols-${cols}">
        ${signs.map((s) => {
          const lbl = lang === 'en' ? s.labelEn : s.label;
          const hs = lang === 'en' ? s.params.handshapeEn : s.params.handshapePt;
          return `
            <div class="print-card">
              <img class="${mCls}" src="${getSignThumb(s.id)}" alt="${lbl}" />
              <strong>${lbl}</strong>
              <span>${hs}</span>
            </div>
          `;
        }).join('')}
      </div>
    `;
    const imgs = Array.from(sheet.querySelectorAll('img'));
    await Promise.all(imgs.map((im) => (im.decode ? im.decode().catch(() => {}) : Promise.resolve())));
    window.print();
  }

  const btnPrintAlpha = document.getElementById('btn-print-alphabet');
  if (btnPrintAlpha) {
    btnPrintAlpha.addEventListener('click', () => {
      const alpha = C.SIGNS.filter((s) => s.trail === 'alfabeto' && !/^N\d$/.test(s.id));
      printSignsSheet(lang === 'en' ? 'Libras Alphabet Poster (A–Z + Ç)' : 'Pôster do Alfabeto em Libras (A–Z + Ç)', alpha, 5);
    });
  }
  const btnPrintKit = document.getElementById('btn-print-kit');
  if (btnPrintKit) {
    btnPrintKit.addEventListener('click', () => {
      const kitTitle = (document.getElementById('kit-author-name')?.value || '').trim() ||
        (lang === 'en' ? 'Welcome Kit in Libras' : 'Cartilha Kit de Boas-Vindas em Libras');
      const signs = Array.from(selectedKitIds).map((id) => C.SIGN_MAP[id]).filter(Boolean);
      printSignsSheet(kitTitle, signs, 3);
    });
  }

  // --- Visual Memory Game (Arcade Tab) ---
  let memCards = [];
  let memFlipped = [];
  let memLock = false;
  let memPairs = 0;
  let memMoves = 0;

  function renderMemoryBoard() {
    const grid = document.getElementById('memory-grid');
    if (!grid) return;
    const mCls = mirrorCls();
    grid.innerHTML = memCards.map((card, idx) => {
      const s = C.SIGN_MAP[card.id];
      const lbl = lang === 'en' ? s.labelEn : s.label;
      const open = card.revealed || card.matched;
      const cls = `mem-card ${card.revealed ? 'revealed' : ''} ${card.matched ? 'matched' : ''}`;
      let inner = '<span class="mem-back">🤟</span>';
      if (open) {
        inner = card.type === 'img'
          ? `<img class="${mCls}" src="${getSignThumb(card.id)}" alt="${lbl}" />`
          : `<span class="mem-word-tag">🔤 ${lang === 'en' ? 'Word' : 'Palavra'}</span><span class="mem-word-txt">${lbl}</span>`;
      }
      return `<button type="button" class="${cls}" data-idx="${idx}">${inner}</button>`;
    }).join('');

    const pairsEl = document.getElementById('mem-pairs');
    const movesEl = document.getElementById('mem-moves');
    if (pairsEl) pairsEl.textContent = memPairs;
    if (movesEl) movesEl.textContent = memMoves;

    grid.querySelectorAll('.mem-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const c = memCards[idx];
        if (!c || memLock || c.revealed || c.matched) return;
        c.revealed = true;
        memFlipped.push(idx);
        renderMemoryBoard();

        if (memFlipped.length === 2) {
          memMoves++;
          const [i1, i2] = memFlipped;
          const a = memCards[i1];
          const b = memCards[i2];
          if (a.id === b.id && a.type !== b.type) {
            a.matched = true;
            b.matched = true;
            memPairs++;
            memFlipped = [];
            playChime(true);
            addXp(memPairs === 6 ? 70 : 20, a.id);
            renderMemoryBoard();
          } else {
            memLock = true;
            playChime(false);
            setTimeout(() => {
              a.revealed = false;
              b.revealed = false;
              memFlipped = [];
              memLock = false;
              renderMemoryBoard();
            }, 720);
          }
        }
      });
    });
  }

  function initMemoryGame() {
    const picked = [...C.SIGNS].sort(() => Math.random() - 0.5).slice(0, 6);
    memCards = [];
    picked.forEach((s) => {
      memCards.push({ id: s.id, type: 'img', revealed: false, matched: false });
      memCards.push({ id: s.id, type: 'word', revealed: false, matched: false });
    });
    memCards.sort(() => Math.random() - 0.5);
    memFlipped = [];
    memLock = false;
    memPairs = 0;
    memMoves = 0;
    renderMemoryBoard();
  }
  const btnNewMem = document.getElementById('btn-new-memory');
  if (btnNewMem) btnNewMem.addEventListener('click', initMemoryGame);

  document.getElementById('btn-4ulabs').addEventListener('click', () => {
    openAppModal('modal-4ulabs');
  });
  document.getElementById('btn-help').addEventListener('click', () => {
    openAppModal('modal-help');
  });
  const modalReturnFocus = new Map();
  function openAppModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modalReturnFocus.set(id, document.activeElement);
    modal.hidden = false;
    const card = modal.querySelector('.modal-card');
    card.setAttribute('role', 'dialog'); card.setAttribute('aria-modal', 'true');
    const title = card.querySelector('h2');
    if (title) { if (!title.id) title.id = id + '-title'; card.setAttribute('aria-labelledby', title.id); }
    card.querySelector('button, input, select, textarea, a[href]')?.focus();
  }
  function closeAppModal(modal) {
    if (modal.id === 'modal-sequence') stopSequencePlayer();
    modal.hidden = true;
    const previous = modalReturnFocus.get(modal.id);
    if (previous?.isConnected) previous.focus();
  }
  document.querySelectorAll('[data-close-modal]').forEach((button) => {
    button.setAttribute('aria-label', lang === 'en' ? 'Close' : 'Fechar');
    button.addEventListener('click', () => closeAppModal(document.getElementById(button.dataset.closeModal)));
  });
  document.querySelectorAll('.modal-backdrop').forEach((modal) => {
    modal.addEventListener('click', (event) => { if (event.target === modal) closeAppModal(modal); });
  });
  document.addEventListener('keydown', (event) => {
    if (document.querySelector('dialog[open]')) return;
    const modal = Array.from(document.querySelectorAll('.modal-backdrop')).find((element) => !element.hidden);
    if (!modal) return;
    if (event.key === 'Escape') { event.preventDefault(); closeAppModal(modal); return; }
    if (event.key !== 'Tab') return;
    const focusable = Array.from(modal.querySelectorAll('button, input, select, textarea, a[href], [tabindex="0"]'))
      .filter((element) => !element.disabled && element.getClientRects().length);
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
      event.preventDefault(); last?.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
      event.preventDefault(); first?.focus();
    }
  });

  // PWA Install & Service Worker
  let deferredPrompt = null;
  const installBtn = document.getElementById('btn-pwa-install');
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (isStandalone && installBtn) installBtn.style.display = 'none';

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (installBtn && !isStandalone) installBtn.style.display = 'inline-flex';
  });
  if (installBtn) {
    installBtn.addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
      } else {
        alert((I18N[lang] || I18N.pt).ios_install);
      }
    });
  }
  window.addEventListener('appinstalled', () => {
    if (installBtn) installBtn.style.display = 'none';
  });
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
      .then((reg) => reg.update().catch(() => {}))
      .catch(() => {});
  }

  experience = window.LibrasExperience.init({
    C, getLang: () => lang, getProgress: () => prog, saveProgress,
    getCurrentSign: () => currentSign, searchCatalog, getSignThumb, mirrorCls, switchTab,
    openSign: (sign) => {
      customKit = null;
      document.getElementById('context-banner').hidden = true;
      currentTrailId = sign.trail;
      switchTab('learn'); renderTrails(); selectSign(sign);
      document.getElementById('cur-sign-title').scrollIntoView({ block: 'center' });
      document.getElementById('btn-favorite-sign').focus({ preventScroll: true });
    },
    practice: activateCustomKit,
    getKit: () => ({ title: document.getElementById('kit-author-name').value.trim(), ids: [...selectedKitIds] }),
    editKit: (ids, title) => {
      selectedKitIds.clear(); ids.slice(0, 12).forEach((id) => selectedKitIds.add(id));
      document.getElementById('kit-author-name').value = title;
      document.getElementById('kit-search').value = ''; kitVisibleCount = 72;
      renderKitPicker(); switchTab('kit');
      if (ids.length > 12) experience.notify(lang === 'en' ? 'The first 12 signs were loaded into the Kit.' : 'Os primeiros 12 sinais foram carregados no Kit.');
    },
    replaceProgress: (next) => {
      const previous = { ...prog };
      Object.assign(prog, next);
      if (!saveProgress()) { Object.assign(prog, previous); throw new Error('storage'); }
      customKit = null; document.getElementById('context-banner').hidden = true;
      currentSign = C.SIGN_MAP[prog.lastSignId] || C.SIGNS[0]; currentTrailId = currentSign.trail;
      document.getElementById('xp-val').textContent = prog.xp;
      document.getElementById('streak-val').textContent = prog.streak;
      applyTranslations();
    }
  });

  // --- Boot & URL ?kit= / ?challenge= ---
  document.getElementById('xp-val').textContent = prog.xp;
  document.getElementById('streak-val').textContent = prog.streak;

  const params = new URLSearchParams(window.location.search);
  const kitParam = params.get('kit');
  const chalParam = params.get('challenge');
  const tabParam = params.get('tab');

  applyTranslations();
  renderSpeller();
  initMemoryGame();
  switchTab('home');

  if (kitParam) {
    try {
      const decoded = decodeKitPayload(kitParam);
      if (decoded && Array.isArray(decoded.s) && decoded.s.length) {
        activateCustomKit(decoded.t || 'Kit em Libras', decoded.s);
      }
    } catch (_) {}
  } else if (chalParam) {
    document.getElementById('context-banner-text').textContent = `🏆 ${lang === 'en' ? 'Family Challenge! Beat' : 'Desafio em Família! Tente bater'} ${chalParam} pts!`;
    document.getElementById('context-banner').hidden = false;
    switchTab('arcade');
  } else if (tabParam === 'avatar3d') {
    switchTab('avatar3d');
  }
})();
