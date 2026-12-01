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
  <title>Central de Ajuda — Libras Fácil | 4u-Labs</title>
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
  </style>
</head>
<body>
  <header><div class="wrap"><a class="brand" href="index.php">🤟 Libras Fácil • 4u-Labs</a></div></header>
  <main>
    <div class="wrap card">
      <a class="back" href="index.php">← Voltar ao Libras Fácil / Back to Libras Fácil</a>
      <h1>Central de Ajuda &amp; Guia Rápido</h1>
      <h2>Dicas para Melhor Reconhecimento na Webcam</h2>
      <ul>
        <li>Posicione-se em um ambiente bem iluminado, com a mão na altura do peito/ombro.</li>
        <li>Escolha no topo se você sinaliza com a mão <strong>Direita</strong> ou <strong>Esquerda</strong>.</li>
        <li>Sem câmera no momento? Ative o <strong>Modo Sem Câmera</strong> para treinar com quizzes visuais e frases.</li>
      </ul>
      <h2>Instalar como Aplicativo (PWA)</h2>
      <p>No Chrome/Edge (PC ou Android), clique em <strong>📲 Instalar App</strong>. No iOS/Safari, toque em <em>Compartilhar ➔ Adicionar à Tela de Início</em>.</p>
      <h2>Contato</h2>
      <p>Sugestões de sinais regionais ou suporte: <a href="index.php?contact=1" style="color:#2dd4bf;">Enviar mensagem / Send a message</a></p>
    </div>
  </main>
  <footer>© <?php echo date('Y'); ?> Fabiano Braga // 4u-Labs • <a href="privacidade.php">Privacidade</a> <a href="termos.php">Termos</a> <a href="index.php?contact=1">Suporte</a></footer>
</body>
</html>
