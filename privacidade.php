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
  </style>
</head>
<body>
  <header><div class="wrap"><a class="brand" href="index.php">🤟 Libras Fácil • 4u-Labs</a></div></header>
  <main>
    <div class="wrap card">
      <a class="back" href="index.php">← Voltar ao Libras Fácil / Back to Libras Fácil</a>
      <h1>Política de Privacidade &amp; LGPD</h1>
      <p>Última atualização: <?php echo date('d/m/Y'); ?></p>
      <h2>1. Câmera 100% Local (Privacy by Design &amp; Retenção Zero)</h2>
      <p>O <strong>Libras Fácil</strong> processa os quadros da sua webcam exclusivamente na memória do seu próprio navegador via WebAssembly/WebGL (MediaPipe). <strong>Nenhuma imagem, vídeo ou dado biométrico é gravado, armazenado ou enviado para servidores externos.</strong></p>
      <h2>2. Dados Locais &amp; LGPD</h2>
      <p>Seu progresso (XP, medalhas, preferência de mão destro/canhoto e idioma) é salvo apenas localmente no <code>localStorage</code> do dispositivo, em total conformidade com a LGPD (Lei nº 13.709/2018).</p>
      <h2>3. Contato</h2>
      <p>Dúvidas: <a href="mailto:contato@4u.ia.br" style="color:#2dd4bf;">contato@4u.ia.br</a> ou via <a href="suporte.php" style="color:#2dd4bf;">Central de Ajuda</a>.</p>
    </div>
  </main>
  <footer>© <?php echo date('Y'); ?> Fabiano Braga // 4u-Labs • <a href="privacidade.php">Privacidade</a> <a href="termos.php">Termos</a> <a href="suporte.php">Suporte</a></footer>
</body>
</html>
