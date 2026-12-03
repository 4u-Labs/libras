# Libras Fácil — Tutor Interativo & Ponte em Libras | 4u-Labs

[![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-blue.svg)](https://www.gnu.org/licenses/agpl-3.0)
[![ORCID](https://img.shields.io/badge/ORCID-0009--0004--5936--5060-A6CE39?style=for-the-badge&logo=orcid&logoColor=white)](https://orcid.org/0009-0004-5936-5060)

Acesse online: **https://4u.ia.br/app/libras/**

Plataforma web gratuita, open-source e bilíngue (**PT-BR / EN**) para aprender e praticar **Libras (Língua Brasileira de Sinais)** com ilustrações didáticas em estilo Pixar, visão computacional 100% local na webcam (**MediaPipe Hands & Face**), feedback dedo a dedo em tempo real, sinais dinâmicos, expressões faciais gramaticais, **Kit de Boas-Vindas** compartilhável por link, **Modo Português L2 para Surdos** e **PWA offline**.

## Recursos Principais
- **Ilustrações Didáticas de Alta Clareza:** Sinais em estilo Pixar com setas de movimento, expressões faciais gramaticais, zoom e espelhamento instantâneo para Destro/Canhoto.
- **Personagem 3D em Tempo Real (16 Avatares VRM 1.0):** Aba dedicada e carregada sob demanda com 16 personagens de 5 dedos articulados (*Vovó Clarice*, *Yuri c/ Expressões* com 21 morph targets faciais, *Demolidor*, *Policial*, *Maradona*, *Nina*, entre outros), tradução local com corretor de abreviações (`vc`, `tb`, `obg`), velocidade constante configurável (`0,5×–2×`) e botão *Ver em 3D* nos sinais (baseado em [AutoLibras](https://github.com/lucas-arantes/autolibras-tradutor) MIT + pacote `autolibras-sinais` GPL-3.0).
- **IA 100% Local na Webcam (Zero-Cloud):** Rastreamento de 21 pontos da mão + expressões faciais diretamente no navegador; nenhuma imagem ou vídeo sai do dispositivo.
- **Feedback Cirúrgico Dedo a Dedo:** Esqueleto sobreposto em verde/vermelho indicando exatamente qual dedo, orientação ou movimento ajustar.
- **1.713 sinais em 58 trilhas:** Alfabeto e números, cotidiano, cidadania, países, animais, esportes e as novas trilhas Política & História, Música & Instrumentos e Heróis & Astrologia.
- **1,713 signs across 58 trails:** bilingual PT-BR/EN visual catalog, including Politics & History, Music & Instruments, and Heroes & Astrology.
- **Referências visuais e variações:** os 312 itens das Ondas 08–11 possuem ilustrações da Bia com mãos vazias. Revisão visual não equivale a validação linguística. Cultura pop, clubes, datas e signos podem variar regionalmente; confirme com instrutores e a comunidade surda local.
- **Visual references and variations:** the 312 Wave 08–11 entries use empty-handed Bia illustrations. Visual review is not linguistic validation. Pop culture, clubs, celebrations and zodiac signs can vary regionally; confirm with instructors and the local Deaf community.
- **Cache PWA:** `librasfacil-4ulabs-v42`; a atualização remove somente caches antigos do próprio Libras Fácil.
- **Tradutor & Voz:** reconhecimento local de expressões completas, flexões e equivalências como “gripado → gripe”, “enjoada → enjoo” e “aliviado → alívio”. Abreviações de celular como “hj”, “dps”, “qdo”, “amnh” e “pfv” são expandidas antes de reconhecer as expressões. Texto digitado e transcrição de voz usam o mesmo processamento; termos desconhecidos mantêm a soletração. É um apoio por sinais do catálogo, sem um modelo geral de tradução gramatical de Libras.
- **Translator & Voice:** local matching of full expressions, inflections and lexical equivalents. Typed text and voice transcripts share the same resolver; unknown words remain fingerspelled. This is catalog-based assistance, not a general Libras grammar translation model.
- **Kit de Boas-Vindas (`?kit=...`):** Pessoas surdas e familiares montam listas personalizadas de sinais e geram um link pronto para compartilhar no WhatsApp.
- **Modo Sem Câmera, Dicionário, Construtor de Frases & Modo Português L2.**

## Experiência e biblioteca pessoal

- **Início / Home:** continuar do último sinal, buscar no catálogo e comunicar agora; navegação inferior no celular e ferramentas adicionais em “Mais ferramentas”.
- **Busca unificada / Unified search:** dicionário, início e seleção de kits usam o mesmo vocabulário de sinônimos, flexões e abreviações do tradutor, com resultados filtráveis por trilha.
- **Biblioteca / Library:** favoritos e coleções com nome, edição, remoção, prática e reaproveitamento em kits. Os dados permanecem neste navegador. Exportar gera um JSON; importar mostra uma prévia e exige confirmação antes de substituir o progresso. Limite de importação: 2 MB.
- **Acessibilidade / Accessibility:** controles com alvo de 44 px, foco visível, navegação por teclado nas abas, formulários rotulados, estados anunciados e preferência de movimento reduzido. A implementação requer avaliação prática com usuários e tecnologias assistivas; não declara certificação WCAG.
- **Suporte / Support:** o link no rodapé abre um modal de contato geral com nome, e-mail para resposta e mensagem. Envia diretamente para `fbr4g4@gmail.com` e compartilha as proteções de sessão/CSRF e frequência dos relatos. Não exige selecionar um sinal.
- **Relatos / Reports:** o modal identifica o sinal e envia o formulário a `fbr4g4@gmail.com` via `report.php`. O servidor reutiliza a configuração SMTP existente do portal (TLS/SSL, validação de certificado), com fallback para o transporte PHP quando SMTP não está configurado, sem credenciais no repositório, com sessão/CSRF, validação, destinatário fixo e limite por IP/sessão. Sucesso significa aceitação pelo transporte de e-mail; não comprova leitura ou chegada à caixa de entrada. Campos não são perdidos em falhas de envio. Internet é necessária; o endpoint fica fora do cache offline. Se o provedor bloquear o envio, o modal preserva o texto e oferece preparar o e-mail no aplicativo da pessoa; nesse caso, ela precisa concluir o envio no próprio cliente.
- **Privacy:** progress stays local; submitting a report sends only the entered fields and selected sign to the support mailbox. Optional contact information is never included in progress exports. See `privacidade.php` (PT/EN).

## Auditoria incremental do acervo

`python3 scripts/audit-acervo.py --output /caminho/relatorios --cache /caminho/cache.json`

Requer Python 3 com Pillow e Node.js. Executa localmente, sem API e sem consumo de tokens. Verifica todos os arquivos contra o manifest, decodifica as imagens, verifica campos obrigatórios e mantém hashes do arquivo e metadados. Nas próximas execuções só repete a inspeção completa nos itens alterados. Use `--full` para forçar nova checagem. Os relatórios HTML/JSON ficam no destino indicado, fora da aplicação pública.

Os achados visuais documentados estão em `scripts/audit-findings.json` e só são reaproveitados quando o hash da imagem e do texto continua igual; alterações invalidam a revisão. F, T, AUTISMO, TABLET e TARTARUGA tiveram imagem e descrição PT/EN substituídas. Os registros preservam o achado anterior e identificam os arquivos corrigidos por hash, com status `corrected_pending_linguistic_review`. F/T seguem a prancha do Ministério do Turismo (p. 44); AUTISMO ilustra a variante de tamborilar da Gramática da Libras, volume 1 (UFSC), figura 12, p. 139. A perspectiva lateral de TARTARUGA separa os punhos; TABLET usa mãos vazias. A webcam entra em prática visual para esses cinco itens: o avaliador de uma mão não verifica lados de contato nem coordenação entre duas mãos, portanto não concede aprovação automática; o modo sem câmera continua disponível. / The five replacements retain historical findings and remain pending linguistic review. Webcam practice is visual only for these entries; use no-camera mode to continue. O relatório não aprova sinais em Libras e não afirma detectar dedos, objetos ou anatomia automaticamente. A validação linguística do acervo permanece pendente. Consistência entre imagem e texto não garante correção linguística.

## Correções visuais de 01/12/2026 / Visual corrections

Substituídas 46 imagens e revisados os textos PT/EN dos 51 itens da fila. Fontes por verbete estão em `scripts/image-correction-references.json`; os hashes dos WebP selecionados estão em `scripts/image-correction-assets.json`. As imagens foram geradas com a ferramenta integrada, inspecionadas individualmente e novamente após conversão para WebP de 1024×1024. França e Francês compartilham a mesma ilustração porque o INES usa o mesmo vídeo nessas entradas. A versão de FENEIS com contato confuso entre os dedos foi descartada; a imagem final mostra as mãos separadas na aproximação e o texto explica o enlace seguinte. A primeira tentativa de Rainha rejeitada pelo usuário foi descartada; a versão atual segue a variante de uma mão curva sobre a cabeça, documentada pela UFC, p.262.

E-commerce, Mecânico, Silvio Santos e Fortaleza EC continuam com referência linguística pendente, identificada no próprio app. Os objetos físicos das três primeiras imagens foram removidos, sem declarar que a mímica passou a ser um sinal confirmado. O capacete de Ayrton Senna foi preservado como exceção temática solicitada, com aviso de que ele não integra o sinal nem valida um sinal pessoal. Os 56 itens limitados (os cinco anteriores e os 51 desta rodada) usam prática visual na webcam, sem aprovação automática pelo avaliador. A revisão visual não substitui validação por profissionais de Libras e pela comunidade surda.

46 images replaced and bilingual descriptions reviewed for all 51 queued entries. Source URLs and selected asset hashes are recorded in the two JSON files above. Four entries retain explicit pending-reference notices; Senna's helmet remains a disclosed thematic exception. All 56 limited entries use visual webcam practice without automatic sign certification.

## Revisão editorial dos textos / Editorial text checks

`node scripts/audit-texts.cjs --output /caminho/relatorios [--baseline /catalogo-anterior.json]`

Verifica 14 campos PT/EN por sinal (23.982 campos no catálogo atual), sem API ou consumo de tokens. Detecta campos vazios, marcadores de template, descrições genéricas de movimento, expressões incompatíveis com os metadados, afirmações nacionais sem fonte registrada, orientações explicitamente contraditórias e instruções alternativas ou indefinidas. O relatório HTML/JSON inclui todos os textos e, com `--baseline`, as diferenças antes/depois. Não compara automaticamente a descrição com a imagem e não certifica Libras.

A revisão editorial de 01/12/2026 alinhou orientações explícitas, traduziu movimentos antes genéricos e expressões de tristeza/surpresa antes rotuladas como neutras, esclareceu mímicas com mãos vazias e manteve os avisos regionais no campo próprio. As descrições que oferecem configurações alternativas permanecem na fila de referência; nenhuma alternativa foi escolhida automaticamente. Alterações editoriais não comprovam que o gesto ilustrado está linguisticamente correto.

Checks all 14 PT/EN text fields per sign locally, with no API. Optional baseline comparison records field-level changes. Ambiguous instructions remain reference leads. This checks editorial consistency, not image correspondence or linguistic correctness.

## Licença
- **GNU AGPL-3.0**

## Autor
- **Fabiano Braga** — [4u-Labs](https://github.com/4u-Labs) | [4U.IA.BR](https://4u.ia.br) | `contato@4u.ia.br`

## Validação

PHP CLI e Node.js são necessários para a suíte. `jsdom` é dependência exclusiva de desenvolvimento para testar os fluxos DOM; nenhum pacote npm é carregado pelo aplicativo em produção.

```bash
npm ci --ignore-scripts
npm test
```

Tamanho dos arquivos do app, excluindo `.git` e `node_modules`: **61,1 MB** (PT-BR) / **61.1 MB** (EN); o cache offline é preenchido conforme os recursos são acessados.
