# Libras Fácil — Tutor Interativo & Ponte em Libras | 4u-Labs

[![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-blue.svg)](https://www.gnu.org/licenses/agpl-3.0)
[![ORCID](https://img.shields.io/badge/ORCID-0009--0004--5936--5060-A6CE39?style=for-the-badge&logo=orcid&logoColor=white)](https://orcid.org/0009-0004-5936-5060)

Acesse online: **https://4u.ia.br/app/libras/**

Plataforma web gratuita, open-source e bilíngue (**PT-BR / EN**) para aprender e praticar **Libras (Língua Brasileira de Sinais)** com ilustrações didáticas em estilo Pixar, visão computacional 100% local na webcam (**MediaPipe Hands & Face**), feedback dedo a dedo em tempo real, sinais dinâmicos, expressões faciais gramaticais, **Kit de Boas-Vindas** compartilhável por link, **Modo Português L2 para Surdos** e **PWA offline**.

## Recursos Principais
- **Ilustrações Didáticas de Alta Clareza:** Sinais em estilo Pixar com setas de movimento, expressões faciais gramaticais, zoom e espelhamento instantâneo para Destro/Canhoto.
- **IA 100% Local na Webcam (Zero-Cloud):** Rastreamento de 21 pontos da mão + expressões faciais diretamente no navegador; nenhuma imagem ou vídeo sai do dispositivo.
- **Feedback Cirúrgico Dedo a Dedo:** Esqueleto sobreposto em verde/vermelho indicando exatamente qual dedo, orientação ou movimento ajustar.
- **1.713 sinais em 58 trilhas:** Alfabeto e números, cotidiano, cidadania, países, animais, esportes e as novas trilhas Política & História, Música & Instrumentos e Heróis & Astrologia.
- **1,713 signs across 58 trails:** bilingual PT-BR/EN visual catalog, including Politics & History, Music & Instruments, and Heroes & Astrology.
- **Referências visuais e variações:** os 312 itens das Ondas 08–11 possuem ilustrações da Bia com mãos vazias. Revisão visual não equivale a validação linguística. Cultura pop, clubes, datas e signos podem variar regionalmente; confirme com instrutores e a comunidade surda local.
- **Visual references and variations:** the 312 Wave 08–11 entries use empty-handed Bia illustrations. Visual review is not linguistic validation. Pop culture, clubs, celebrations and zodiac signs can vary regionally; confirm with instructors and the local Deaf community.
- **Cache PWA:** `librasfacil-4ulabs-v32`; a atualização remove somente caches antigos do próprio Libras Fácil.
- **Tradutor & Voz:** reconhecimento local de expressões completas, flexões e equivalências como “gripado → gripe”, “enjoada → enjoo” e “aliviado → alívio”. Abreviações de celular como “hj”, “dps”, “qdo”, “amnh” e “pfv” são expandidas antes de reconhecer as expressões. Texto digitado e transcrição de voz usam o mesmo processamento; termos desconhecidos mantêm a soletração. É um apoio por sinais do catálogo, sem um modelo geral de tradução gramatical de Libras.
- **Translator & Voice:** local matching of full expressions, inflections and lexical equivalents. Typed text and voice transcripts share the same resolver; unknown words remain fingerspelled. This is catalog-based assistance, not a general Libras grammar translation model.
- **Kit de Boas-Vindas (`?kit=...`):** Pessoas surdas e familiares montam listas personalizadas de sinais e geram um link pronto para compartilhar no WhatsApp.
- **Modo Sem Câmera, Dicionário, Construtor de Frases & Modo Português L2.**

## Licença
- **GNU AGPL-3.0**

## Autor
- **Fabiano Braga** — [4u-Labs](https://github.com/4u-Labs) | [4U.IA.BR](https://4u.ia.br) | `contato@4u.ia.br`

## Validação

```bash
node --test tests/*.test.cjs
```

Tamanho dos arquivos do app, excluindo `.git`: **57,8 MB** (PT-BR) / **57.8 MB** (EN); o cache offline é preenchido conforme os recursos são acessados.
