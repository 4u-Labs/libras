<?php
header("Cache-Control: no-store, no-cache, must-revalidate, max-age=0");
header("Cache-Control: post-check=0, pre-check=0", false);
header("Pragma: no-cache");
header("Expires: Mon, 26 Jul 1997 05:00:00 GMT");

$v = max(
  @filemtime(__DIR__ . '/style.css') ?: 1,
  @filemtime(__DIR__ . '/curriculum.js') ?: 1,
  @filemtime(__DIR__ . '/sign-renderer.js') ?: 1,
  @filemtime(__DIR__ . '/evaluator.js') ?: 1,
  @filemtime(__DIR__ . '/vision.js') ?: 1,
  @filemtime(__DIR__ . '/app.js') ?: 1,
  @filemtime(__DIR__ . '/assets/signs-2d/manifest.json') ?: 1
);
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>Libras Fácil — Tutor Interativo &amp; Ponte em Libras | 4u-Labs</title>
  <meta name="description" content="Aprenda e pratique Libras com ilustrações didáticas em Libras e IA 100% local na webcam, correção dedo a dedo, Kit de Boas-Vindas e Modo Português L2 | 4u-Labs." />
  <link rel="canonical" href="https://4u.ia.br/app/libras/" />
  <link rel="icon" type="image/x-icon" href="favicon.ico?v=<?php echo $v; ?>" />
  <link rel="icon" type="image/png" sizes="32x32" href="favicon-32x32.png?v=<?php echo $v; ?>" />
  <link rel="icon" type="image/png" sizes="16x16" href="favicon-16x16.png?v=<?php echo $v; ?>" />
  <link rel="apple-touch-icon" sizes="192x192" href="icon-192.png?v=<?php echo $v; ?>" />
  <link rel="manifest" href="manifest.json?v=<?php echo $v; ?>" />
  <meta name="theme-color" content="#0b1922" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="4u-Labs" />
  <meta property="og:url" content="https://4u.ia.br/app/libras/" />
  <meta property="og:title" content="Libras Fácil — Tutor Interativo &amp; Ponte em Libras | 4u-Labs" />
  <meta property="og:description" content="Aprenda Libras com ilustrações didáticas e IA 100% local na webcam, correção dedo a dedo, Kit de Boas-Vindas e Modo Português L2." />
  <meta property="og:image" content="https://4u.ia.br/app/libras/icon-512.png" />
  <link rel="stylesheet" href="style.css?v=<?php echo $v; ?>" />
</head>
<body>
  <!-- Topbar -->
  <header class="topbar">
    <div class="brand-group">
      <img src="icon-192.png?v=<?php echo $v; ?>" alt="Libras Fácil" class="app-icon-mini" />
      <span class="brand-name">Libras Fácil</span>
      <span class="xp-pill" id="xp-pill">⭐ <strong id="xp-val">0</strong> XP • 🔥 <strong id="streak-val">1</strong></span>
    </div>

    <div class="topbar-actions">
      <button type="button" id="btn-hand" class="top-btn" title="Alternar Mão Direita / Esquerda">✋ <span data-i18n="hand_right">Destro</span></button>
      <button type="button" id="btn-pwa-install" class="top-btn install-btn" data-i18n="install">📲 Instalar App</button>
      <button type="button" id="btn-lang" class="top-btn">🇧🇷 PT</button>
      <button type="button" id="btn-4ulabs" class="top-btn eco-btn">🌐 4u-Labs</button>
      <a href="https://www.paypal.com/ncp/payment/L7YRCS984T33N" target="_blank" rel="noopener" class="top-btn donate-btn" data-i18n="donate">♡ Apoiar</a>
      <button type="button" id="btn-help" class="top-btn" data-i18n="help">❓ Ajuda</button>
    </div>
  </header>

  <!-- Privacy Strip -->
  <div class="privacy-strip">
    <span data-i18n="privacy_strip">🔒 100% no navegador — sua câmera nunca é gravada nem enviada para servidores.</span>
  </div>

  <!-- Dynamic Kit / Challenge Banner -->
  <div id="context-banner" class="context-banner" hidden>
    <div class="context-banner-text" id="context-banner-text"></div>
    <button type="button" id="btn-clear-context" class="mini-btn" data-i18n="exit_kit">Sair do Kit</button>
  </div>

  <!-- Navigation Tabs -->
  <nav class="mode-tabs" role="tablist">
    <button type="button" class="tab-btn active" data-tab="learn" role="tab">🎓 <span data-i18n="tab_learn">Aprender</span></button>
    <button type="button" class="tab-btn tab-btn-featured" data-tab="bridge" role="tab">✍️ <span data-i18n="tab_bridge">Tradutor &amp; Voz</span></button>
    <button type="button" class="tab-btn" data-tab="dict" role="tab">📖 <span data-i18n="tab_dict_short">Dicionário</span></button>
    <button type="button" class="tab-btn" data-tab="kit" role="tab">🤝 <span data-i18n="tab_kit">Kit Boas-Vindas</span></button>
    <button type="button" class="tab-btn" data-tab="arcade" role="tab">⚡ <span data-i18n="tab_arcade">Arcade</span></button>
    <button type="button" class="tab-btn" data-tab="l2" role="tab">🔄 <span data-i18n="tab_l2">Português L2</span></button>
  </nav>

  <main class="main-wrap">
    <!-- TAB 1: APRENDER -->
    <section id="panel-learn" class="tab-panel active">
      <div id="trails-showcase" class="trails-showcase">
        <div class="trails-header">
          <div class="trails-heading">
            <span class="trails-pill" data-i18n="trails_badge">✨ 53 Categorias • 771 Sinais</span>
            <span class="trails-hint" data-i18n="trails_hint">Escolha um tema e explore Libras com a Bia</span>
          </div>
          <div class="trails-controls">
            <button type="button" id="btn-trails-prev" class="scroll-arrow" aria-label="Anterior">‹</button>
            <button type="button" id="btn-trails-next" class="scroll-arrow" aria-label="Próximo">›</button>
            <button type="button" id="btn-toggle-all-trails" class="mini-btn trails-all-btn">📂 <span data-i18n="trails_all">Ver Todas (53)</span></button>
          </div>
        </div>
        <div id="trails-search-wrap" class="trails-search-wrap" hidden>
          <input type="search" id="trails-filter-input" placeholder="🔍 Filtrar categorias (ex.: Gírias, Regionalismos, Esportes)..." />
        </div>
        <div class="carousel-fade-wrap">
          <div id="trails-grid" class="trails-grid"></div>
        </div>
      </div>

      <div class="home-bridge-bar">
        <span class="home-bridge-label" data-i18n="home_bridge_lbl">✍️ Tradutor Rápido:</span>
        <input type="text" id="home-bridge-input" placeholder="Digite uma frase para a Bia traduzir em Libras (ex.: Bom dia, estou com fome uai!)..." />
        <div class="home-bridge-actions">
          <button type="button" id="btn-home-bridge-go" class="primary-btn">✍️ <span data-i18n="home_bridge_go">Traduzir</span></button>
          <button type="button" id="btn-home-bridge-voice" class="mini-btn">🎙️ <span data-i18n="voice_btn">Falar</span></button>
        </div>
      </div>

      <div class="signs-bar-wrap">
        <button type="button" id="btn-signs-prev" class="scroll-arrow scroll-arrow-sm" aria-label="Sinais anteriores">‹</button>
        <div id="signs-strip" class="signs-strip"></div>
        <button type="button" id="btn-signs-next" class="scroll-arrow scroll-arrow-sm" aria-label="Próximos sinais">›</button>
      </div>

      <div class="studio-grid">
        <!-- Left: Articulated Hand & Face Demonstrator -->
        <div class="card studio-card">
          <div class="card-head">
            <div>
              <span class="sign-emoji" id="cur-sign-emoji">✊</span>
              <h2 id="cur-sign-title">Letra A</h2>
            </div>
            <div class="studio-controls">
              <button type="button" id="btn-zoom-2d" class="mini-btn" title="Aproximar / Ajustar imagem">🔍 <span data-i18n="zoom_img">Ampliar</span></button>
            </div>
          </div>

          <div class="canvas-box">
            <canvas id="demo-canvas"></canvas>
            <span class="region-badge" id="cur-region-note"></span>
          </div>

          <div class="params-grid" id="params-grid">
            <div class="param-item"><span class="p-lbl" data-i18n="p_hs">Configuração</span><strong id="p-hs-val"></strong></div>
            <div class="param-item"><span class="p-lbl" data-i18n="p_loc">Local</span><strong id="p-loc-val"></strong></div>
            <div class="param-item"><span class="p-lbl" data-i18n="p_mov">Movimento</span><strong id="p-mov-val"></strong></div>
            <div class="param-item"><span class="p-lbl" data-i18n="p_ori">Orientação</span><strong id="p-ori-val"></strong></div>
            <div class="param-item param-wide"><span class="p-lbl" data-i18n="p_exp">Expressão Facial</span><strong id="p-exp-val"></strong></div>
          </div>
        </div>

        <!-- Right: Webcam AI Studio & No-Camera Fallback -->
        <div class="card studio-card">
          <div class="card-head">
            <h3 data-i18n="practice_title">Praticar &amp; Corrigir</h3>
            <div class="practice-switch">
              <button type="button" id="btn-mode-cam" class="mini-btn active">📷 <span data-i18n="mode_cam">Webcam IA</span></button>
              <button type="button" id="btn-mode-nocam" class="mini-btn">🧠 <span data-i18n="mode_nocam">Sem Câmera</span></button>
              <button type="button" id="btn-expand-cam" class="mini-btn" title="Ampliar Câmera">⛶ <span data-i18n="expand_cam">Ampliar</span></button>
            </div>
          </div>

          <!-- Webcam Mode -->
          <div id="webcam-area" class="webcam-area">
            <div class="video-box">
              <video id="cam-video" playsinline muted></video>
              <canvas id="cam-overlay"></canvas>
              <div id="cam-placeholder" class="cam-placeholder">
                <p data-i18n="cam_desc">Ative sua câmera local para receber correção dedo a dedo em tempo real.</p>
                <button type="button" id="btn-start-cam" class="primary-btn">📷 <span data-i18n="start_cam">Ativar Câmera Local</span></button>
              </div>
            </div>

            <div class="eval-bar-wrap">
              <div class="eval-bar-track"><div id="eval-bar-fill" class="eval-bar-fill"></div></div>
              <span id="eval-score-lbl" class="eval-score">0%</span>
            </div>

            <div id="eval-tip" class="eval-tip" data-i18n="tip_idle">Aguardando câmera ou escolha "Sem Câmera" para treinar por quiz.</div>

            <div class="studio-footer-btns">
              <button type="button" id="btn-stop-cam" class="mini-btn" hidden>⏹ <span data-i18n="stop_cam">Desligar Câmera</span></button>
              <button type="button" id="btn-next-sign" class="primary-btn">➡ <span data-i18n="next_sign">Próximo Sinal</span></button>
            </div>
          </div>

          <!-- No-Camera Quiz Fallback -->
          <div id="nocam-area" class="nocam-area" hidden>
            <p class="nocam-prompt" data-i18n="nocam_prompt">Observe a animação ao lado e escolha qual sinal está sendo feito:</p>
            <div id="nocam-options" class="quiz-options"></div>
            <div id="nocam-feedback" class="eval-tip"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- TAB 2: KIT DE BOAS-VINDAS -->
    <section id="panel-kit" class="tab-panel" hidden>
      <div class="card">
        <h2 data-i18n="kit_title">🤝 Kit de Boas-Vindas em Libras</h2>
        <p class="muted" data-i18n="kit_desc">Crie um link personalizado com seus sinais essenciais para enviar no grupo da família, escola ou trabalho!</p>

        <div class="kit-form-row">
          <label for="kit-author-name" data-i18n="kit_name_lbl">Seu nome ou mensagem curta:</label>
          <input type="text" id="kit-author-name" maxlength="60" placeholder="Ex.: Oi! Sou o Lucas, aprenda esses sinais comigo" />
        </div>

        <p class="kit-count-lbl"><span data-i18n="kit_selected">Sinais selecionados:</span> <strong id="kit-selected-count">0</strong> (3–12)</p>
        <div id="kit-picker" class="kit-picker"></div>

        <div class="kit-actions">
          <button type="button" id="btn-gen-kit" class="primary-btn">🔗 <span data-i18n="kit_gen">Gerar Link do Kit</span></button>
          <button type="button" id="btn-launch-kit" class="mini-btn" disabled>▶ <span data-i18n="kit_test">Praticar Este Kit</span></button>
          <button type="button" id="btn-print-kit" class="mini-btn">🖨️ <span data-i18n="print_kit">Imprimir Cartilha A4</span></button>
        </div>

        <div id="kit-result" class="kit-result" hidden>
          <input type="text" id="kit-url-output" readonly />
          <button type="button" id="btn-copy-kit" class="mini-btn">📋 <span data-i18n="copy">Copiar</span></button>
          <a id="btn-wa-kit" target="_blank" rel="noopener" class="primary-btn">💬 WhatsApp</a>
        </div>
      </div>
    </section>

    <!-- TAB 3: ARCADE BLITZ & DESAFIO EM FAMÍLIA -->
    <section id="panel-arcade" class="tab-panel" hidden>
      <div class="card arcade-card">
        <div class="arcade-top">
          <div>
            <h2 data-i18n="arcade_title">⚡ Desafio Arcade (60s)</h2>
            <p class="muted" data-i18n="arcade_desc">Acerte o máximo de sinais em 60 segundos e desafie sua família no WhatsApp!</p>
          </div>
          <div class="arcade-stats">
            <span>⏱️ <strong id="arc-time">60</strong>s</span>
            <span>🏆 <strong id="arc-score">0</strong></span>
            <span>🔥 x<strong id="arc-combo">1</strong></span>
          </div>
        </div>

        <div class="arcade-stage">
          <canvas id="arcade-canvas"></canvas>
          <div id="arcade-options" class="quiz-options"></div>
        </div>

        <div class="arcade-actions">
          <button type="button" id="btn-start-arcade" class="primary-btn">🎮 <span data-i18n="arcade_start">Iniciar Desafio (60s)</span></button>
          <a id="btn-wa-challenge" target="_blank" rel="noopener" class="mini-btn" hidden>🏆 <span data-i18n="arcade_share">Desafiar Família no WhatsApp</span></a>
        </div>
      </div>

      <div class="card memory-card" style="margin-top:14px;">
        <div class="arcade-top">
          <div>
            <h2 data-i18n="mem_title">🃏 Jogo da Memória Visual</h2>
            <p class="muted" data-i18n="mem_desc">Encontre os 6 pares ligando a ilustração ao sinal em Libras!</p>
          </div>
          <div class="arcade-stats">
            <span>✅ <strong id="mem-pairs">0</strong>/6</span>
            <span>👆 <strong id="mem-moves">0</strong></span>
            <button type="button" id="btn-new-memory" class="mini-btn">🔄 <span data-i18n="mem_new">Novo Jogo</span></button>
          </div>
        </div>
        <div id="memory-grid" class="memory-grid"></div>
      </div>
    </section>

    <!-- TAB 2: TRADUTOR DE FRASES, NOMES & VOZ -->
    <section id="panel-bridge" class="tab-panel" hidden>
      <div class="card speller-card">
        <h2 data-i18n="speller_title">✍️ Tradutor de Frases, Nomes &amp; Voz</h2>
        <p class="muted" data-i18n="speller_desc">Digite ou cole um texto longo (ou fale no microfone) para a Bia traduzir em sequência de Libras!</p>
        <div class="speller-controls">
          <textarea id="speller-input" rows="3" maxlength="3000" placeholder="Digite ou cole uma frase longa ou texto completo para a Bia traduzir em Libras..."></textarea>
          <div class="speller-actions">
            <button type="button" id="btn-play-speller" class="primary-btn">▶ <span data-i18n="play_seq">Reproduzir em Sequência</span></button>
            <button type="button" id="btn-voice-bridge" class="mini-btn">🎙️ <span data-i18n="voice_btn">Falar</span></button>
            <button type="button" id="btn-spell-letters" class="mini-btn">🔤 <span data-i18n="spell_letters">Só soletrar</span></button>
            <button type="button" id="btn-export-speller" class="mini-btn">📸 <span data-i18n="export_png">Baixar Cartão PNG</span></button>
            <button type="button" id="btn-clear-speller" class="mini-btn">🗑️ <span data-i18n="clear_btn">Limpar</span></button>
          </div>
        </div>
        <div class="speller-examples">
          <button type="button" class="speller-ex-chip" data-phrase="Bom dia! Tudo bem com você?">🌅 Bom dia! Tudo bem?</button>
          <button type="button" class="speller-ex-chip" data-phrase="Quero aprender mais sobre Libras, você me ensina?">🤟 Quero aprender Libras</button>
          <button type="button" class="speller-ex-chip" data-phrase="Hoje vou pra escola estudar bastante, depois quero jantar, uai!">🤠 Estou estudando uai!</button>
          <button type="button" class="speller-ex-chip" data-phrase="Ele farmou aura no six seven!">🔥 Farmar aura no six seven</button>
        </div>
        <div id="speller-stats" class="speller-stats"></div>
        <div id="speller-strip" class="speller-strip"></div>
      </div>

      <div class="card" style="margin-top:14px;">
        <h2 data-i18n="pocket_title">⚡ Ponte Rápida de Bolso (Tela Cheia)</h2>
        <p class="muted" data-i18n="pocket_desc">Precisa se comunicar agora? Toque em uma frase pronta para exibir os sinais em tela cheia.</p>
        <div id="pocket-grid" class="pocket-grid"></div>
      </div>
    </section>

    <!-- TAB 3: DICIONÁRIO VISUAL -->
    <section id="panel-dict" class="tab-panel" hidden>
      <div class="card">
        <div class="dict-head">
          <h2 data-i18n="dict_title">📖 Dicionário Visual (771 Sinais)</h2>
          <div class="dict-actions">
            <button type="button" id="btn-print-alphabet" class="mini-btn">🖨️ <span data-i18n="print_alpha">Pôster A4 Alfabeto</span></button>
            <select id="dict-trail-filter" aria-label="Filtrar por categoria"></select>
            <input type="search" id="dict-search" placeholder="🔍 Buscar sinal..." />
          </div>
        </div>
        <div id="dict-status-bar" class="dict-status-bar"></div>
        <div id="dict-grid" class="dict-grid"></div>
        <div id="dict-sentinel" class="dict-sentinel">
          <button type="button" id="btn-dict-more" class="mini-btn" hidden>Carregar mais sinais</button>
        </div>
      </div>

      <div class="card" style="margin-top:14px;">
        <h2 data-i18n="grammar_title">🧩 Português vs. Gramática da Libras</h2>
        <p class="muted" data-i18n="grammar_desc">Veja por que Libras não é "Português sinalizado" — tempo e tópico vêm primeiro.</p>
        <div id="grammar-list" class="grammar-list"></div>
      </div>
    </section>

    <!-- TAB 5: MODO BILÍNGUE (PORTUGUÊS L2 PARA SURDOS) -->
    <section id="panel-l2" class="tab-panel" hidden>
      <div class="card l2-card">
        <h2 data-i18n="l2_title">🔄 Modo Bilíngue: Libras ➔ Português (L2)</h2>
        <p class="muted" data-i18n="l2_desc">Pratique associar o sinal em Libras à palavra ou frase escrita em Português.</p>

        <div class="l2-stage">
          <canvas id="l2-canvas"></canvas>
          <div class="l2-right">
            <p id="l2-prompt" class="l2-prompt"></p>
            <div id="l2-options" class="quiz-options"></div>
            <div id="l2-feedback" class="eval-tip"></div>
            <button type="button" id="btn-next-l2" class="primary-btn" style="margin-top:10px;">➡ <span data-i18n="l2_next">Próximo Exercício</span></button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- Footer -->
  <footer class="site-footer">
    <div class="footer-links">
      <a href="landing.php" data-i18n="about_link">Sobre</a>
      <a href="privacidade.php" data-i18n="privacy_link">Privacidade</a>
      <a href="termos.php" data-i18n="terms_link">Termos</a>
      <a href="suporte.php" data-i18n="support_link">Suporte</a>
      <span class="sep">•</span>
      <a href="https://github.com/4u-Labs" target="_blank" rel="noopener">GitHub</a>
      <a href="https://4u-labs.github.io/" target="_blank" rel="noopener">Blog Dev</a>
      <a href="https://alternativeto.net/user/4u-ia-br/added/" target="_blank" rel="noopener">AlternativeTo</a>
      <a href="https://www.youtube.com/@fbr4g4" target="_blank" rel="noopener">YouTube</a>
      <a href="https://www.instagram.com/fbr4g4/" target="_blank" rel="noopener">Instagram</a>
      <a href="https://www.facebook.com/fbr4g4/" target="_blank" rel="noopener">Facebook</a>
      <a href="https://x.com/fbr4g4" target="_blank" rel="noopener">X</a>
      <a href="https://www.linkedin.com/in/fbr4g4/" target="_blank" rel="noopener">LinkedIn</a>
    </div>
    <div class="footer-copy">
      © <?php echo date('Y'); ?> Fabiano Braga // 4u-Labs • <a href="https://4u.ia.br/" target="_blank" rel="noopener">4U.IA.BR</a>
    </div>
  </footer>

  <!-- Modal 4u-Labs (14 Links Oficiais) -->
  <div id="modal-4ulabs" class="modal-backdrop" hidden>
    <div class="modal-card">
      <div class="modal-head">
        <h2 data-i18n="eco_title">4u-Labs — Aplicativos, suporte e comunidade</h2>
        <button type="button" class="modal-close" data-close-modal="modal-4ulabs">✕</button>
      </div>
      <div class="eco-grid">
        <div class="eco-col">
          <h3 data-i18n="eco_inst">Institucional</h3>
          <a href="https://4u.ia.br/" target="_blank" rel="noopener" data-i18n="eco_portal">Portal 4U</a>
          <a href="https://4u.ia.br/loja/index.php" target="_blank" rel="noopener" data-i18n="eco_store">Loja de Apps</a>
          <a href="https://4u.ia.br/suporte.html" target="_blank" rel="noopener" data-i18n="eco_help">Central de Ajuda</a>
          <a href="https://4u.ia.br/sobre.html" target="_blank" rel="noopener" data-i18n="eco_about">Sobre 4U</a>
          <a href="https://4u.ia.br/termos.html" target="_blank" rel="noopener" data-i18n="eco_terms">Termos</a>
          <a href="https://4u.ia.br/politica.html" target="_blank" rel="noopener" data-i18n="eco_privacy">Privacidade</a>
        </div>
        <div class="eco-col">
          <h3 data-i18n="eco_comm">Comunidade &amp; Redes</h3>
          <a href="https://github.com/4u-Labs" target="_blank" rel="noopener">GitHub</a>
          <a href="https://4u-labs.github.io/" target="_blank" rel="noopener">Blog Dev</a>
          <a href="https://alternativeto.net/user/4u-ia-br/added/" target="_blank" rel="noopener">AlternativeTo</a>
          <a href="https://www.youtube.com/@fbr4g4" target="_blank" rel="noopener">YouTube</a>
          <a href="https://www.instagram.com/fbr4g4/" target="_blank" rel="noopener">Instagram</a>
          <a href="https://www.facebook.com/fbr4g4/" target="_blank" rel="noopener">Facebook</a>
          <a href="https://x.com/fbr4g4" target="_blank" rel="noopener">X / Twitter</a>
          <a href="https://www.linkedin.com/in/fbr4g4/" target="_blank" rel="noopener">LinkedIn</a>
        </div>
      </div>
      <div class="modal-foot">
        <a href="https://www.paypal.com/ncp/payment/L7YRCS984T33N" target="_blank" rel="noopener" class="paypal-cta" data-i18n="eco_donate">♡ Apoiar o Projeto (PayPal)</a>
      </div>
    </div>
  </div>

  <!-- Modal Ajuda -->
  <div id="modal-help" class="modal-backdrop" hidden>
    <div class="modal-card help-modal-card">
      <div class="modal-head">
        <h2 data-i18n="help_title">Como Usar o Libras Fácil</h2>
        <button type="button" class="modal-close" data-close-modal="modal-help">✕</button>
      </div>
      <div id="help-body" class="help-body"></div>
    </div>
  </div>

  <!-- Modal Ponte Rápida Tela Cheia -->
  <div id="modal-pocket" class="modal-backdrop" hidden>
    <div class="modal-card">
      <div class="modal-head">
        <h2 id="pocket-modal-title"></h2>
        <button type="button" class="modal-close" data-close-modal="modal-pocket">✕</button>
      </div>
      <canvas id="pocket-canvas" style="width:100%;height:260px;border-radius:12px;"></canvas>
      <div id="pocket-sign-chips" class="pocket-sign-chips"></div>
    </div>
  </div>

  <!-- Modal Reproduzir em Sequência -->
  <div id="modal-sequence" class="modal-backdrop" hidden>
    <div class="modal-card seq-modal-card">
      <div class="modal-head">
        <h2 data-i18n="seq_title">▶ Tradução em Sequência</h2>
        <div style="display:flex;align-items:center;gap:10px;">
          <span id="seq-counter" class="trails-pill">1 / 1</span>
          <button type="button" class="modal-close" data-close-modal="modal-sequence">✕</button>
        </div>
      </div>
      <div class="seq-stage">
        <img id="seq-img" class="seq-img" alt="" />
        <div id="seq-caption" class="seq-caption"></div>
        <div class="seq-progress"><div id="seq-progress-bar"></div></div>
      </div>
      <div class="seq-controls">
        <button type="button" id="btn-seq-prev" class="mini-btn" aria-label="Anterior">⏮</button>
        <button type="button" id="btn-seq-toggle" class="primary-btn">⏸ Pausar</button>
        <button type="button" id="btn-seq-next" class="mini-btn" aria-label="Próximo">⏭</button>
        <div class="seq-speeds">
          <button type="button" class="mini-btn seq-speed-btn" data-seq-speed="1400">0.5x</button>
          <button type="button" class="mini-btn seq-speed-btn active" data-seq-speed="900">1x</button>
          <button type="button" class="mini-btn seq-speed-btn" data-seq-speed="550">1.5x</button>
        </div>
      </div>
    </div>
  </div>

  <section id="print-sheet" class="print-sheet" aria-hidden="true"></section>

  <script src="curriculum.js?v=<?php echo $v; ?>"></script>
  <script src="sign-renderer.js?v=<?php echo $v; ?>"></script>
  <script src="evaluator.js?v=<?php echo $v; ?>"></script>
  <script src="vision.js?v=<?php echo $v; ?>"></script>
  <script src="app.js?v=<?php echo $v; ?>"></script>
</body>
</html>
