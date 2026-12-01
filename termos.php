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
  <title>Termos de Uso — Libras Fácil | 4u-Labs</title>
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
      <h1>Termos de Uso</h1>
      <p>Última atualização: <?php echo date('d/m/Y'); ?></p>
      <h2>1. Finalidade Educacional &amp; Acessibilidade</h2>
      <p>O <strong>Libras Fácil</strong> é uma ferramenta educacional gratuita da <strong>4u-Labs (4U.IA.BR)</strong> para prática e difusão da Língua Brasileira de Sinais (Libras), respeitando regionalismos e a cultura surda.</p>
      <h2>2. Software Livre (GNU AGPL-3.0)</h2>
      <p>Todo o código-fonte é licenciado sob a <strong>GNU Affero General Public License v3.0 (AGPL-3.0)</strong>. Você pode executar, estudar, modificar e redistribuir mantendo os termos da licença e os créditos originais.</p>
      <h2>3. Condições Gerais</h2>
      <p>O aplicativo é fornecido gratuitamente, sem anúncios e "como está". Consulte também <a href="https://4u.ia.br/termos.html" style="color:#2dd4bf;">4u.ia.br/termos.html</a>.</p>
    </div>
  </main>
  <footer>© <?php echo date('Y'); ?> Fabiano Braga // 4u-Labs • <a href="privacidade.php">Privacidade</a> <a href="termos.php">Termos</a> <a href="index.php?contact=1">Suporte</a></footer>
</body>
</html>
