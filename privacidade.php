<?php
header("Cache-Control: no-store, no-cache, must-revalidate, max-age=0");
header("Pragma: no-cache");
header("Expires: 0");
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Política de Privacidade &amp; LGPD — Libras Fácil | 4u-Labs</title>
  <link rel="icon" type="image/x-icon" href="favicon.ico" />
  <link rel="icon" type="image/png" sizes="32x32" href="favicon-32x32.png" />
  <style>
    * { box-sizing: border-box; font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; }
    body { margin: 0; background: #071118; color: #e2f1f8; min-height: 100vh; display: flex; flex-direction: column; }
    header { background: #0b1922; border-bottom: 1px solid #164e63; padding: 14px 20px; }
    .wrap { max-width: 820px; margin: 0 auto; width: 100%; }
    .brand { color: #2dd4bf; font-weight: 800; text-decoration: none; font-size: 1.05rem; }
    main { flex: 1; padding: 24px 16px; }
    .card { background: #0d212d; border: 1px solid #155e75; border-radius: 14px; padding: 24px; line-height: 1.65; }
    h1 { color: #2dd4bf; margin-top: 0; font-size: 1.45rem; }
    h2 { color: #fbbf24; font-size: 1.08rem; margin-top: 1.4rem; }
    p, li { color: #cbd5e1; font-size: 0.95rem; }
    a.back { display: inline-block; margin-bottom: 14px; color: #38bdf8; text-decoration: none; font-weight: 600; }
    footer { text-align: center; padding: 16px; font-size: 0.82rem; color: #64748b; border-top: 1px solid #122836; }
    footer a { color: #2dd4bf; text-decoration: none; margin: 0 6px; }
    .language-choice { display: flex; justify-content: flex-end; align-items:center; gap: 6px; }
    .language-choice button { padding: 10px 14px; min-height: 44px; background: #123244; border: 1px solid #67e8f9; border-radius: 8px; color: #fff; cursor: pointer; }
    :focus-visible { outline: 3px solid #fbbf24; outline-offset: 3px; }
    a { color: #67e8f9; }
    [hidden] { display: none !important; }
  </style>
</head>
<body>
  <header><div class="wrap"><a class="brand" href="index.php">🤟 Libras Fácil • 4u-Labs</a></div></header>
  <main>
    <div class="wrap card">
      <a class="back" href="index.php">← Voltar ao Libras Fácil / Back to Libras Fácil</a>
      <div class="language-choice" aria-label="Idioma / Language"><button type="button" data-language="pt">PT</button> | <button type="button" data-language="en">EN</button></div>
      <div data-privacy-language="pt">
      <h1>Política de Privacidade</h1>
      <p>Última atualização: <?php echo date('d/m/Y'); ?></p>
      <h2>1. Câmera 100% Local (Privacy by Design &amp; Retenção Zero)</h2>
      <p>O <strong>Libras Fácil</strong> processa os quadros da sua webcam exclusivamente na memória do seu próprio navegador via WebAssembly/WebGL (MediaPipe). <strong>Nenhuma imagem, vídeo ou dado biométrico é gravado, armazenado ou enviado para servidores externos.</strong></p>
      <h2>2. Progresso e biblioteca pessoal</h2>
      <p>XP, sinais praticados, favoritos, coleções, último sinal, idioma e preferência de mão são armazenados no <code>localStorage</code> deste navegador. Não exigimos conta para esses recursos. Limpar os dados do navegador pode apagar essas informações. A exportação gera um arquivo JSON no seu dispositivo; a importação só substitui os dados após sua confirmação.</p>
      <h2>3. Voz e relatos de problemas</h2>
      <p>O reconhecimento de voz é fornecido pelo navegador e pode depender dos serviços e da política de privacidade do seu fornecedor. O Libras Fácil utiliza o texto transcrito para encontrar sinais do catálogo.</p>
      <p>Ao enviar o formulário “Reportar problema”, o sinal escolhido, a categoria, a descrição e o nome/e-mail opcionais são transmitidos ao nosso servidor e enviados para <strong>fbr4g4@gmail.com</strong>. Esses relatos ficam na caixa de e-mail para atendimento e revisão. Não inclua informações sensíveis. A câmera e o seu progresso não são anexados ao relato.</p>
      <p>A opção “Preparar no meu aplicativo de e-mail” entrega um rascunho ao seu cliente de e-mail; você precisa concluir o envio nele, de acordo com as configurações e a política do seu fornecedor. O formulário usa sessão e controles temporários de frequência para reduzir abuso. Não publicamos automaticamente os relatos ou alterações sugeridas.</p>
      <h2>4. Contato</h2>
      <p>Para dúvidas ou solicitações sobre seus dados, escreva para <a href="mailto:contato@4u.ia.br">contato@4u.ia.br</a>.</p>
      </div>
      <div data-privacy-language="en" hidden>
      <h1>Privacy Policy</h1>
      <h2>1. Local camera processing</h2>
      <p>Libras Fácil processes webcam frames in your browser using MediaPipe. Camera images, recordings and biometric data are not uploaded by the app.</p>
      <h2>2. Progress and personal library</h2>
      <p>XP, practiced signs, favorites, collections, last sign, language and handedness are stored in this browser’s <code>localStorage</code>. No account is required for these features. Clearing browser data may delete them. Export creates a JSON file on your device; import replaces data only after your confirmation.</p>
      <h2>3. Voice and problem reports</h2>
      <p>Speech recognition is provided by your browser and may depend on its vendor’s services and privacy policy. Libras Fácil uses the transcript to find catalog signs.</p>
      <p>When you submit “Report a problem”, the selected sign, category, description and optional name/email are sent to our server and emailed to <strong>fbr4g4@gmail.com</strong>. Reports stay in the mailbox for support and review. Do not include sensitive information. Camera data and your progress are not attached.</p>
      <p>“Prepare in my email app” passes a draft to your email client; you must complete sending there, under your provider’s settings and privacy policy. The form uses a session and temporary rate controls to reduce abuse. Reports and suggested changes are not published automatically.</p>
      <h2>4. Contact</h2><p>For privacy questions or requests, write to <a href="mailto:contato@4u.ia.br">contato@4u.ia.br</a>.</p>
      </div>
    </div>
  </main>
  <footer>© <?php echo date('Y'); ?> Fabiano Braga // 4u-Labs • <a href="privacidade.php">Privacidade</a> <a href="termos.php">Termos</a> <a href="index.php?contact=1">Suporte</a></footer>
  <script>
    (() => {
      function choose(language) {
        document.documentElement.lang = language === 'en' ? 'en' : 'pt-BR';
        document.querySelectorAll('[data-privacy-language]').forEach((section) => { section.hidden = section.dataset.privacyLanguage !== language; });
        document.querySelectorAll('[data-language]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
        try { localStorage.setItem('4u_lang', language); } catch (_) {}
      }
      document.querySelectorAll('[data-language]').forEach((button) => button.addEventListener('click', () => choose(button.dataset.language)));
      let saved = 'pt'; try { saved = localStorage.getItem('4u_lang') || 'pt'; } catch (_) {}
      choose(saved === 'en' ? 'en' : 'pt');
    })();
  </script>
</body>
</html>
