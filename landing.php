<?php
$v = max(
  @filemtime(__FILE__) ?: 1,
  @filemtime(__DIR__ . '/assets/signs-2d/manifest.json') ?: 1
);
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>Libras Fácil — Aprenda Libras Grátis com 75 Ilustrações e IA Local | 4u-Labs</title>
  <meta name="description" content="Aprenda Libras grátis no navegador: 75 ilustrações didáticas de alta clareza, IA 100% local na webcam (MediaPipe), Soletrador de Nomes em PNG, Jogo da Memória e Pôster A4. Sem cadastro e sem anúncios." />
  <link rel="canonical" href="https://4u.ia.br/app/libras/landing.php" />
  <link rel="icon" type="image/x-icon" href="favicon.ico?v=<?php echo $v; ?>" />
  <link rel="icon" type="image/png" sizes="32x32" href="favicon-32x32.png?v=<?php echo $v; ?>" />
  <link rel="icon" type="image/png" sizes="16x16" href="favicon-16x16.png?v=<?php echo $v; ?>" />
  <link rel="apple-touch-icon" sizes="192x192" href="icon-192.png?v=<?php echo $v; ?>" />
  <meta name="theme-color" content="#071118" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="4u-Labs" />
  <meta property="og:url" content="https://4u.ia.br/app/libras/landing.php" />
  <meta property="og:title" content="Libras Fácil — O Jeito Mais Claro e Privado de Aprender Libras" />
  <meta property="og:description" content="75 sinais ilustrados, IA local na webcam sem gravar vídeo, Soletrador de Nomes em PNG, Cartilha A4 e PWA offline de apenas 3,8 MB." />
  <meta property="og:image" content="https://4u.ia.br/loja/uploads/libras-banner.webp" />
  <style>
    :root {
      --bg: #071118;
      --surface: #0d212d;
      --surface-2: #122a39;
      --border: #17495d;
      --teal: #14b8a6;
      --teal-bright: #2dd4bf;
      --cyan: #22d3ee;
      --amber: #fbbf24;
      --rose: #fb7185;
      --text: #e6f4f9;
      --muted: #94b3c4;
    }
    * { box-sizing: border-box; }
    html, body {
      margin: 0; padding: 0;
      background: radial-gradient(circle at 20% 0%, #103244 0%, #071118 55%, #040b10 100%);
      color: var(--text);
      font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
      line-height: 1.55;
      overflow-x: hidden;
    }
    a { color: inherit; }
    .wrap { max-width: 1180px; margin: 0 auto; padding: 0 16px; }

    /* Topbar */
    .topbar {
      position: sticky; top: 0; z-index: 40;
      background: rgba(7, 17, 24, 0.92);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--border);
    }
    .topbar-in {
      max-width: 1180px; margin: 0 auto; padding: 7px 16px;
      display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
    }
    .brand { display: flex; align-items: center; gap: 10px; text-decoration: none; }
    .app-icon { width: 40px; height: 40px; border-radius: 10px; object-fit: cover; border: 1px solid rgba(45, 212, 191, 0.5); }
    .brand strong { font-size: 1.05rem; color: var(--teal-bright); }
    .nav-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }

    .btn-pill {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 7px 14px; border-radius: 999px; font-weight: 700; font-size: 0.84rem;
      text-decoration: none; cursor: pointer; border: 1px solid var(--border);
      background: #102836; color: var(--text);
    }
    .btn-pill:hover { border-color: var(--teal-bright); }
    .btn-cta {
      background: linear-gradient(135deg, #14b8a6, #0284c7);
      border: none; color: #fff; padding: 11px 22px; font-size: 0.95rem;
      box-shadow: 0 10px 26px rgba(20, 184, 166, 0.28);
    }
    .btn-cta:hover { filter: brightness(1.08); }

    /* Hero */
    .hero { padding: 42px 0 28px; display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 28px; align-items: center; }
    .eyebrow {
      display: inline-block; padding: 5px 12px; border-radius: 999px;
      background: rgba(20, 184, 166, 0.14); border: 1px solid rgba(45, 212, 191, 0.4);
      color: var(--teal-bright); font-size: 0.78rem; font-weight: 700; margin-bottom: 12px;
    }
    h1 { font-size: clamp(1.9rem, 3.6vw, 2.85rem); line-height: 1.14; margin: 0 0 14px; color: #f8fafc; }
    h1 span { color: var(--teal-bright); }
    .hero-sub { color: #cbd5e1; font-size: 1.05rem; margin: 0 0 22px; max-width: 560px; }
    .hero-ctas { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 18px; }
    .trust-strip { display: flex; flex-wrap: wrap; gap: 8px; }
    .trust-pill {
      font-size: 0.78rem; font-weight: 700; color: #99f6e4;
      background: rgba(13, 33, 45, 0.85); border: 1px solid var(--border);
      padding: 5px 10px; border-radius: 8px;
    }

    .hero-showcase {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 18px; padding: 12px; box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45);
    }
    .show-card {
      background: #071b26; border: 1px solid rgba(34, 211, 238, 0.3);
      border-radius: 12px; padding: 6px; text-align: center;
    }
    .show-card img { width: 100%; aspect-ratio: 1 / 1; object-fit: cover; border-radius: 9px; display: block; }
    .show-card span { display: block; margin-top: 5px; font-size: 0.76rem; font-weight: 700; color: var(--teal-bright); }

    /* Sections */
    .sec { padding: 34px 0; }
    .sec-head { text-align: center; max-width: 700px; margin: 0 auto 22px; }
    .sec-head h2 { margin: 0 0 8px; font-size: clamp(1.45rem, 2.6vw, 2rem); color: #f8fafc; }
    .sec-head p { margin: 0; color: var(--muted); font-size: 0.96rem; }

    /* Comparison Table */
    .cmp-wrap {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 16px; overflow-x: auto; box-shadow: 0 14px 34px rgba(0, 0, 0, 0.35);
    }
    table.cmp { width: 100%; border-collapse: collapse; min-width: 620px; }
    .cmp th, .cmp td { padding: 12px 14px; text-align: left; border-bottom: 1px solid rgba(23, 73, 93, 0.55); font-size: 0.88rem; }
    .cmp thead th { background: #0a1b26; color: #f8fafc; font-size: 0.9rem; }
    .cmp thead th.hi { color: var(--teal-bright); background: rgba(20, 184, 166, 0.14); }
    .cmp td.hi { background: rgba(20, 184, 166, 0.06); color: #ecfeff; font-weight: 700; }
    .cmp tr:last-child td { border-bottom: none; }

    /* Grid Cards */
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
    .feat-card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 14px; padding: 16px;
    }
    .feat-card h3 { margin: 0 0 8px; font-size: 1rem; color: var(--amber); }
    .feat-card p { margin: 0; font-size: 0.86rem; color: #cbd5e1; }

    /* FAQ */
    .faq-list { display: grid; gap: 10px; max-width: 860px; margin: 0 auto; }
    .faq-item {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 12px; padding: 14px 16px;
    }
    .faq-item strong { display: block; color: var(--teal-bright); margin-bottom: 4px; font-size: 0.94rem; }
    .faq-item p { margin: 0; font-size: 0.86rem; color: #cbd5e1; }

    /* Bottom CTA */
    .cta-box {
      background: linear-gradient(135deg, rgba(20, 184, 166, 0.18), rgba(2, 132, 199, 0.18));
      border: 1px solid var(--teal-bright); border-radius: 18px;
      padding: 28px 20px; text-align: center; margin: 18px 0 34px;
    }
    .cta-box h2 { margin: 0 0 8px; font-size: 1.55rem; }
    .cta-box p { margin: 0 0 18px; color: #cbd5e1; }

    /* Footer */
    .site-footer {
      border-top: 1px solid var(--border); background: rgba(7, 17, 24, 0.94);
      padding: 20px 16px; text-align: center; font-size: 0.8rem; color: var(--muted);
    }
    .footer-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px 12px; margin-bottom: 10px; }
    .footer-links a { text-decoration: none; color: #cbd5e1; }
    .footer-links a:hover { color: var(--teal-bright); }
    .paypal-link { color: #fda4af !important; font-weight: 700; }

    @media (max-width: 900px) {
      .hero { grid-template-columns: 1fr; padding: 26px 0 18px; }
      .grid-3 { grid-template-columns: 1fr; }
      .grid-4 { grid-template-columns: 1fr 1fr; }
    }
    @media (max-width: 560px) {
      .grid-4 { grid-template-columns: 1fr; }
      .hero-showcase { gap: 7px; padding: 8px; }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-in">
      <a href="./" class="brand">
        <img src="icon-192.png?v=<?php echo $v; ?>" alt="Libras Fácil" class="app-icon" />
        <strong>Libras Fácil</strong>
      </a>
      <div class="nav-actions">
        <button type="button" id="lp-lang-btn" class="btn-pill">🇧🇷 PT</button>
        <a href="./" class="btn-pill btn-cta" data-i18n="nav_open">🚀 Abrir App Grátis</a>
      </div>
    </div>
  </header>

  <main class="wrap">
    <section class="hero">
      <div>
        <span class="eyebrow" data-i18n="eyebrow">🤟 100% Gratuito • Sem Cadastro • IA Local no Navegador</span>
        <h1 data-i18n-html="hero_title">Aprenda <span>Libras de verdade</span> com clareza visual e privacidade total</h1>
        <p class="hero-sub" data-i18n="hero_sub">Esqueça bonecos 3D confusos ou apps cheios de anúncios e assinaturas. O Libras Fácil traz 75 ilustrações didáticas de alta nitidez, correção dedo a dedo na webcam sem enviar nenhum vídeo para servidores, Soletrador de Nomes e Cartilhas A4 prontas para imprimir.</p>
        <div class="hero-ctas">
          <a href="./" class="btn-pill btn-cta" data-i18n="cta_main">🚀 Começar Agora — É Grátis</a>
          <a href="#comparativo" class="btn-pill" data-i18n="cta_cmp">⚡ Ver Comparativo</a>
        </div>
        <div class="trust-strip">
          <span class="trust-pill" data-i18n="t1">🔒 Zero envio de vídeo</span>
          <span class="trust-pill" data-i18n="t2">💸 100% Gratuito &amp; Sem Ads</span>
          <span class="trust-pill" data-i18n="t3">📱 PWA Offline (3,8 MB)</span>
          <span class="trust-pill" data-i18n="t4">✋ Destro &amp; Canhoto</span>
        </div>
      </div>

      <div class="hero-showcase">
        <div class="show-card"><img src="assets/signs-2d/OI.webp" alt="Oi / Olá" /><span data-i18n="s_oi">Oi / Olá</span></div>
        <div class="show-card"><img src="assets/signs-2d/CASA.webp" alt="Casa" /><span data-i18n="s_casa">Casa</span></div>
        <div class="show-card"><img src="assets/signs-2d/AMOR.webp" alt="Amor" /><span data-i18n="s_amor">Amor / Amar</span></div>
        <div class="show-card"><img src="assets/signs-2d/OBRIGADO.webp" alt="Obrigado" /><span data-i18n="s_obg">Obrigado(a)</span></div>
        <div class="show-card"><img src="assets/signs-2d/AJUDA.webp" alt="Ajuda" /><span data-i18n="s_ajuda">Ajuda / Ajudar</span></div>
        <div class="show-card"><img src="assets/signs-2d/ENTENDI.webp" alt="Entendi" /><span data-i18n="s_entendi">Entendi!</span></div>
      </div>
    </section>

    <section id="comparativo" class="sec">
      <div class="sec-head">
        <h2 data-i18n="cmp_title">Por que o Libras Fácil supera os apps comuns?</h2>
        <p data-i18n="cmp_sub">Compare lado a lado antes de escolher onde estudar ou ensinar Libras.</p>
      </div>
      <div class="cmp-wrap">
        <table class="cmp">
          <thead>
            <tr>
              <th data-i18n="c_crit">Recurso</th>
              <th class="hi">🤟 Libras Fácil (4u-Labs)</th>
              <th data-i18n="c_trad">Apps Tradicionais / Avatares 3D</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-i18n="r1_k">Preço &amp; Cadastro</td>
              <td class="hi" data-i18n="r1_a">✅ 100% Gratuito, sem conta e sem anúncios</td>
              <td data-i18n="r1_b">❌ Planos pagos, limites diários e propagandas</td>
            </tr>
            <tr>
              <td data-i18n="r2_k">Clareza das Mãos</td>
              <td class="hi" data-i18n="r2_a">✅ 75 ilustrações didáticas + setas de movimento</td>
              <td data-i18n="r2_b">⚠️ Avatares 3D rígidos com dedos difíceis de ler</td>
            </tr>
            <tr>
              <td data-i18n="r3_k">Correção por Câmera</td>
              <td class="hi" data-i18n="r3_a">✅ MediaPipe IA 100% local (esqueleto dedo a dedo)</td>
              <td data-i18n="r3_b">❌ Só vídeo passivo ou envio de câmera para nuvem</td>
            </tr>
            <tr>
              <td data-i18n="r4_k">Destro &amp; Canhoto</td>
              <td class="hi" data-i18n="r4_a">✅ Espelhamento instantâneo (visual + webcam)</td>
              <td data-i18n="r4_b">❌ Quase sempre fixo apenas para destros</td>
            </tr>
            <tr>
              <td data-i18n="r5_k">Ferramentas Extras</td>
              <td class="hi" data-i18n="r5_a">✅ Soletrador PNG, Voz, Kit WhatsApp, Memória e A4</td>
              <td data-i18n="r5_b">❌ Apenas dicionário ou lições lineares</td>
            </tr>
            <tr>
              <td data-i18n="r6_k">Offline &amp; Leveza</td>
              <td class="hi" data-i18n="r6_a">✅ PWA instalável (~3,8 MB totais)</td>
              <td data-i18n="r6_b">❌ Apps pesados (80–300 MB) dependentes de internet</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="sec">
      <div class="sec-head">
        <h2 data-i18n="feat_title">Tudo em um único lugar, pronto para usar</h2>
        <p data-i18n="feat_sub">Projetado para ser simples para iniciantes e poderoso para famílias e escolas.</p>
      </div>
      <div class="grid-3">
        <div class="feat-card">
          <h3 data-i18n="f1_t">📷 Estúdio + Webcam IA Local</h3>
          <p data-i18n="f1_d">Veja os 5 parâmetros da Libras (configuração, local, movimento, orientação e expressão facial) e treine com feedback em tempo real ou no modo Sem Câmera.</p>
        </div>
        <div class="feat-card">
          <h3 data-i18n="f2_t">✍️ Soletrador de Nomes &amp; Cartão PNG</h3>
          <p data-i18n="f2_d">Digite seu nome ou fale no microfone para montar a sequência visual em Libras e baixar um cartão PNG pronto para compartilhar.</p>
        </div>
        <div class="feat-card">
          <h3 data-i18n="f3_t">🤝 Kit de Boas-Vindas (?kit=...)</h3>
          <p data-i18n="f3_d">Escolha de 3 a 12 sinais essenciais, gere um link personalizado e envie no WhatsApp para acolher colegas, alunos ou familiares surdos.</p>
        </div>
        <div class="feat-card">
          <h3 data-i18n="f4_t">🖨️ Pôster &amp; Cartilha A4 Imprimíveis</h3>
          <p data-i18n="f4_d">Imprima em 1 clique o Pôster completo do Alfabeto (A–Z + Ç) ou a cartilha ilustrada do seu Kit para colar na sala de aula ou em casa.</p>
        </div>
        <div class="feat-card">
          <h3 data-i18n="f5_t">⚡ Arcade 60s &amp; Jogo da Memória</h3>
          <p data-i18n="f5_d">Desafie sua família no WhatsApp em 60 segundos ou treine associação visual ligando ilustrações e palavras no Jogo da Memória.</p>
        </div>
        <div class="feat-card">
          <h3 data-i18n="f6_t">🔄 Ponte Rápida &amp; Português L2</h3>
          <p data-i18n="f6_d">Frases prontas em tela cheia para comunicação imediata e módulo bilíngue Libras ➔ Português escrito para apoiar alunos surdos.</p>
        </div>
      </div>
    </section>

    <section class="sec">
      <div class="sec-head">
        <h2 data-i18n="who_title">Para quem o Libras Fácil foi feito?</h2>
      </div>
      <div class="grid-4">
        <div class="feat-card"><h3 data-i18n="w1_t">👨‍👩‍👧‍👦 Famílias</h3><p data-i18n="w1_d">Aprenda sinais do dia a dia junto com as crianças usando o Jogo da Memória e o Kit de Boas-Vindas.</p></div>
        <div class="feat-card"><h3 data-i18n="w2_t">🏫 Escolas</h3><p data-i18n="w2_d">Imprima o Pôster A4 do alfabeto, crie cartilhas da turma e use em qualquer Chromebook ou celular sem instalar nada.</p></div>
        <div class="feat-card"><h3 data-i18n="w3_t">🏥 Saúde &amp; Atendimento</h3><p data-i18n="w3_d">Trilha dedicada de Saúde &amp; Emergência + Ponte Rápida em tela cheia para atendimento imediato e humano.</p></div>
        <div class="feat-card"><h3 data-i18n="w4_t">🎓 Estudantes</h3><p data-i18n="w4_d">Pratique datilologia, expressões faciais gramaticais e revise os 75 sinais offline no ônibus.</p></div>
      </div>
    </section>

    <section class="sec">
      <div class="sec-head">
        <h2 data-i18n="faq_title">Perguntas Frequentes</h2>
      </div>
      <div class="faq-list">
        <div class="faq-item"><strong data-i18n="q1">O app é realmente gratuito? Precisa criar conta?</strong><p data-i18n="a1">Sim! 100% gratuito, código aberto (GNU AGPL-3.0), sem cadastro, sem anúncios e sem limites de lições.</p></div>
        <div class="faq-item"><strong data-i18n="q2">Minha câmera é gravada ou enviada para algum servidor?</strong><p data-i18n="a2">Nunca. A inteligência artificial (MediaPipe) roda integralmente dentro do seu próprio navegador.</p></div>
        <div class="faq-item"><strong data-i18n="q3">Funciona no celular sem webcam ou sem internet?</strong><p data-i18n="a3">Sim! Você pode usar o modo Sem Câmera, o Jogo da Memória, o Soletrador e instalar como aplicativo (PWA) para usar offline.</p></div>
        <div class="faq-item"><strong data-i18n="q4">E se eu for canhoto(a)?</strong><p data-i18n="a4">Basta tocar no botão Destro / Canhoto no topo: todas as ilustrações, o Soletrador, as cartilhas A4 e a IA da webcam espelham na hora.</p></div>
      </div>
    </section>

    <section class="cta-box">
      <h2 data-i18n="cta_end_t">Pronto para aprender seus primeiros sinais em 2 minutos?</h2>
      <p data-i18n="cta_end_d">Abra agora direto no navegador — sem downloads pesados, sem login e 100% privado.</p>
      <a href="./" class="btn-pill btn-cta" data-i18n="cta_end_b">🤟 Acessar o Libras Fácil Agora</a>
    </section>
  </main>

  <footer class="site-footer">
    <div class="footer-links">
      <a href="./">App Libras Fácil</a>
      <a href="privacidade.php" data-i18n="f_priv">Privacidade</a>
      <a href="termos.php" data-i18n="f_term">Termos</a>
      <a href="suporte.php" data-i18n="f_sup">Suporte</a>
      <span>•</span>
      <a href="https://4u.ia.br/" target="_blank" rel="noopener">Portal 4U</a>
      <a href="https://4u.ia.br/loja/index.php" target="_blank" rel="noopener">Loja de Apps</a>
      <a href="https://4u.ia.br/suporte.html" target="_blank" rel="noopener">Central de Ajuda</a>
      <a href="https://4u.ia.br/sobre.html" target="_blank" rel="noopener">Sobre 4U</a>
      <a href="https://github.com/4u-Labs/libras" target="_blank" rel="noopener">GitHub</a>
      <a href="https://4u-labs.github.io/" target="_blank" rel="noopener">Blog Dev</a>
      <a href="https://alternativeto.net/user/4u-ia-br/added/" target="_blank" rel="noopener">AlternativeTo</a>
      <a href="https://www.youtube.com/@fbr4g4" target="_blank" rel="noopener">YouTube</a>
      <a href="https://www.instagram.com/fbr4g4/" target="_blank" rel="noopener">Instagram</a>
      <a href="https://www.facebook.com/fbr4g4/" target="_blank" rel="noopener">Facebook</a>
      <a href="https://x.com/fbr4g4" target="_blank" rel="noopener">X</a>
      <a href="https://www.linkedin.com/in/fbr4g4/" target="_blank" rel="noopener">LinkedIn</a>
      <a href="https://www.paypal.com/ncp/payment/L7YRCS984T33N" target="_blank" rel="noopener" class="paypal-link">♡ Apoiar (PayPal)</a>
    </div>
    <div>© <?php echo date('Y'); ?> Fabiano Braga // 4u-Labs • <a href="https://4u.ia.br/" target="_blank" rel="noopener">4U.IA.BR</a></div>
  </footer>

  <script>
    (function () {
      const T = {
        pt: {
          nav_open: '🚀 Abrir App Grátis',
          eyebrow: '🤟 100% Gratuito • Sem Cadastro • IA Local no Navegador',
          hero_title: 'Aprenda <span>Libras de verdade</span> com clareza visual e privacidade total',
          hero_sub: 'Esqueça bonecos 3D confusos ou apps cheios de anúncios e assinaturas. O Libras Fácil traz 75 ilustrações didáticas de alta nitidez, correção dedo a dedo na webcam sem enviar nenhum vídeo para servidores, Soletrador de Nomes e Cartilhas A4 prontas para imprimir.',
          cta_main: '🚀 Começar Agora — É Grátis',
          cta_cmp: '⚡ Ver Comparativo',
          t1: '🔒 Zero envio de vídeo', t2: '💸 100% Gratuito & Sem Ads', t3: '📱 PWA Offline (3,8 MB)', t4: '✋ Destro & Canhoto',
          s_oi: 'Oi / Olá', s_casa: 'Casa', s_amor: 'Amor / Amar', s_obg: 'Obrigado(a)', s_ajuda: 'Ajuda / Ajudar', s_entendi: 'Entendi!',
          cmp_title: 'Por que o Libras Fácil supera os apps comuns?',
          cmp_sub: 'Compare lado a lado antes de escolher onde estudar ou ensinar Libras.',
          c_crit: 'Recurso', c_trad: 'Apps Tradicionais / Avatares 3D',
          r1_k: 'Preço & Cadastro', r1_a: '✅ 100% Gratuito, sem conta e sem anúncios', r1_b: '❌ Planos pagos, limites diários e propagandas',
          r2_k: 'Clareza das Mãos', r2_a: '✅ 75 ilustrações didáticas + setas de movimento', r2_b: '⚠️ Avatares 3D rígidos com dedos difíceis de ler',
          r3_k: 'Correção por Câmera', r3_a: '✅ MediaPipe IA 100% local (esqueleto dedo a dedo)', r3_b: '❌ Só vídeo passivo ou envio de câmera para nuvem',
          r4_k: 'Destro & Canhoto', r4_a: '✅ Espelhamento instantâneo (visual + webcam)', r4_b: '❌ Quase sempre fixo apenas para destros',
          r5_k: 'Ferramentas Extras', r5_a: '✅ Soletrador PNG, Voz, Kit WhatsApp, Memória e A4', r5_b: '❌ Apenas dicionário ou lições lineares',
          r6_k: 'Offline & Leveza', r6_a: '✅ PWA instalável (~3,8 MB totais)', r6_b: '❌ Apps pesados (80–300 MB) dependentes de internet',
          feat_title: 'Tudo em um único lugar, pronto para usar',
          feat_sub: 'Projetado para ser simples para iniciantes e poderoso para famílias e escolas.',
          f1_t: '📷 Estúdio + Webcam IA Local', f1_d: 'Veja os 5 parâmetros da Libras e treine com feedback dedo a dedo em tempo real ou no modo Sem Câmera.',
          f2_t: '✍️ Soletrador de Nomes & Cartão PNG', f2_d: 'Digite seu nome ou fale no microfone para montar a sequência visual em Libras e baixar um cartão PNG pronto para compartilhar.',
          f3_t: '🤝 Kit de Boas-Vindas (?kit=...)', f3_d: 'Escolha de 3 a 12 sinais essenciais, gere um link personalizado e envie no WhatsApp para acolher colegas, alunos ou familiares surdos.',
          f4_t: '🖨️ Pôster & Cartilha A4 Imprimíveis', f4_d: 'Imprima em 1 clique o Pôster completo do Alfabeto (A–Z + Ç) ou a cartilha ilustrada do seu Kit para colar na sala de aula ou em casa.',
          f5_t: '⚡ Arcade 60s & Jogo da Memória', f5_d: 'Desafie sua família no WhatsApp em 60 segundos ou treine associação visual ligando ilustrações e palavras no Jogo da Memória.',
          f6_t: '🔄 Ponte Rápida & Português L2', f6_d: 'Frases prontas em tela cheia para comunicação imediata e módulo bilíngue Libras ➔ Português escrito para apoiar alunos surdos.',
          who_title: 'Para quem o Libras Fácil foi feito?',
          w1_t: '👨‍👩‍👧‍👦 Famílias', w1_d: 'Aprenda sinais do dia a dia junto com as crianças usando o Jogo da Memória e o Kit de Boas-Vindas.',
          w2_t: '🏫 Escolas', w2_d: 'Imprima o Pôster A4 do alfabeto, crie cartilhas da turma e use em qualquer Chromebook ou celular sem instalar nada.',
          w3_t: '🏥 Saúde & Atendimento', w3_d: 'Trilha dedicada de Saúde & Emergência + Ponte Rápida em tela cheia para atendimento imediato e humano.',
          w4_t: '🎓 Estudantes', w4_d: 'Pratique datilologia, expressões faciais gramaticais e revise os 75 sinais offline no ônibus.',
          faq_title: 'Perguntas Frequentes',
          q1: 'O app é realmente gratuito? Precisa criar conta?', a1: 'Sim! 100% gratuito, código aberto (GNU AGPL-3.0), sem cadastro, sem anúncios e sem limites de lições.',
          q2: 'Minha câmera é gravada ou enviada para algum servidor?', a2: 'Nunca. A inteligência artificial (MediaPipe) roda integralmente dentro do seu próprio navegador.',
          q3: 'Funciona no celular sem webcam ou sem internet?', a3: 'Sim! Você pode usar o modo Sem Câmera, o Jogo da Memória, o Soletrador e instalar como aplicativo (PWA) para usar offline.',
          q4: 'E se eu for canhoto(a)?', a4: 'Basta tocar no botão Destro / Canhoto no topo: todas as ilustrações, o Soletrador, as cartilhas A4 e a IA da webcam espelham na hora.',
          cta_end_t: 'Pronto para aprender seus primeiros sinais em 2 minutos?',
          cta_end_d: 'Abra agora direto no navegador — sem downloads pesados, sem login e 100% privado.',
          cta_end_b: '🤟 Acessar o Libras Fácil Agora',
          f_priv: 'Privacidade', f_term: 'Termos', f_sup: 'Suporte'
        },
        en: {
          nav_open: '🚀 Open Free App',
          eyebrow: '🤟 100% Free • No Sign-Up • On-Device Browser AI',
          hero_title: 'Learn <span>Brazilian Sign Language</span> with crystal-clear visuals &amp; total privacy',
          hero_sub: 'Skip stiff 3D avatars and ad-heavy subscriptions. Libras Fácil delivers 75 high-clarity didactic illustrations, 100% local MediaPipe webcam finger coaching, a Name Speller with PNG export, and printable A4 sheets.',
          cta_main: '🚀 Start Learning Free',
          cta_cmp: '⚡ See Comparison',
          t1: '🔒 Zero video uploads', t2: '💸 100% Free & Ad-Free', t3: '📱 Offline PWA (3.8 MB)', t4: '✋ Right & Left-Handed',
          s_oi: 'Hi / Hello', s_casa: 'Home', s_amor: 'Love', s_obg: 'Thank you', s_ajuda: 'Help', s_entendi: 'Got it!',
          cmp_title: 'Why Libras Fácil stands out',
          cmp_sub: 'Compare side by side before choosing where to learn or teach Libras.',
          c_crit: 'Feature', c_trad: 'Typical Apps / 3D Avatars',
          r1_k: 'Price & Account', r1_a: '✅ 100% Free, no sign-up, zero ads', r1_b: '❌ Paid tiers, daily limits, and ads',
          r2_k: 'Hand Clarity', r2_a: '✅ 75 didactic illustrations + motion arrows', r2_b: '⚠️ Stiff 3D rigs with hard-to-read fingers',
          r3_k: 'Camera Coaching', r3_a: '✅ 100% local MediaPipe AI (finger-by-finger)', r3_b: '❌ Passive video only or cloud uploads',
          r4_k: 'Right / Left-Handed', r4_a: '✅ Instant mirroring (visuals + webcam AI)', r4_b: '❌ Usually fixed right-handed only',
          r5_k: 'Extra Tools', r5_a: '✅ Name Speller PNG, Voice, Kits, Memory & A4', r5_b: '❌ Basic dictionary or linear lessons only',
          r6_k: 'Offline & Size', r6_a: '✅ Installable PWA (~3.8 MB total)', r6_b: '❌ Heavy 80–300 MB apps needing constant data',
          feat_title: 'Everything in one clean, fast web app',
          feat_sub: 'Built to be effortless for beginners and powerful for families and schools.',
          f1_t: '📷 Studio + Local Webcam AI', f1_d: 'Study all 5 Libras parameters and practice with real-time finger coaching or No-Camera visual quizzes.',
          f2_t: '✍️ Name Speller & PNG Card', f2_d: 'Type any name or speak a phrase to generate a visual Libras strip and download a shareable PNG card.',
          f3_t: '🤝 Welcome Kit (?kit=...)', f3_d: 'Pick 3–12 essential signs, generate a custom link, and share on WhatsApp to welcome Deaf colleagues, students, or family.',
          f4_t: '🖨️ Printable A4 Poster & Booklet', f4_d: 'Print an A4 Alphabet Poster (A–Z + Ç) or your custom Welcome Kit booklet directly from the browser.',
          f5_t: '⚡ 60s Arcade & Memory Game', f5_d: 'Challenge family on WhatsApp in 60 seconds or match sign illustrations and words in the Visual Memory Game.',
          f6_t: '🔄 Quick Bridge & Portuguese L2', f6_d: 'Fullscreen communication phrases and a bilingual Libras-to-Portuguese mode supporting Deaf learners.',
          who_title: 'Who is Libras Fácil built for?',
          w1_t: '👨‍👩‍👧‍👦 Families', w1_d: 'Learn everyday signs together with kids using the Memory Game and Welcome Kits.',
          w2_t: '🏫 Schools', w2_d: 'Print A4 alphabet posters, share class kits, and run on any Chromebook or phone with zero setup.',
          w3_t: '🏥 Healthcare & Service', w3_d: 'Dedicated Health & Emergency trail plus fullscreen Quick Bridge phrases for immediate communication.',
          w4_t: '🎓 Students', w4_d: 'Practice fingerspelling, grammatical facial expressions, and all 75 signs offline on the go.',
          faq_title: 'Frequently Asked Questions',
          q1: 'Is it really free? Do I need an account?', a1: 'Yes! 100% free, open-source (GNU AGPL-3.0), no registration, no ads, and no lesson caps.',
          q2: 'Is my webcam recorded or sent to a server?', a2: 'Never. MediaPipe AI runs strictly inside your browser on your own device.',
          q3: 'Does it work on mobile without a camera or offline?', a3: 'Yes! Use No-Camera mode, the Memory Game, the Speller, or install as an offline PWA.',
          q4: 'What if I am left-handed?', a4: 'Tap Left-Handed in the app header: every illustration, speller card, A4 sheet, and webcam AI mirrors instantly.',
          cta_end_t: 'Ready to learn your first signs in 2 minutes?',
          cta_end_d: 'Open directly in your browser — no heavy downloads, no login, 100% private.',
          cta_end_b: '🤟 Open Libras Fácil Now',
          f_priv: 'Privacy', f_term: 'Terms', f_sup: 'Support'
        }
      };
      let lang = 'pt';
      const btn = document.getElementById('lp-lang-btn');
      function apply() {
        const d = T[lang];
        document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
        btn.textContent = lang === 'en' ? '🇺🇸 EN' : '🇧🇷 PT';
        document.querySelectorAll('[data-i18n]').forEach((el) => {
          const k = el.dataset.i18n;
          if (d[k]) el.textContent = d[k];
        });
        document.querySelectorAll('[data-i18n-html]').forEach((el) => {
          const k = el.dataset.i18nHtml;
          if (d[k]) el.innerHTML = d[k];
        });
      }
      btn.addEventListener('click', () => { lang = lang === 'pt' ? 'en' : 'pt'; apply(); });
    })();
  </script>
</body>
</html>
