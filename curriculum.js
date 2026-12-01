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
    },
    {
      id: 'ia_tech',
      icon: '🤖',
      titlePt: 'IA & Tecnologia',
      titleEn: 'AI & Tech',
      descPt: 'IA, ChatGPT, Gemini, Anthropic, computador, celular, data center e energia.',
      descEn: 'AI, ChatGPT, Gemini, Anthropic, computer, phone, data center, and energy.',
      color: '#22d3ee'
    },
    {
      id: 'marcas',
      icon: '📱',
      titlePt: 'Marcas & Redes',
      titleEn: 'Tech Brands & Social',
      descPt: 'Rede X, Samsung, Apple, Microsoft, Google, YouTube e WhatsApp.',
      descEn: 'X, Samsung, Apple, Microsoft, Google, YouTube, and WhatsApp.',
      color: '#38bdf8'
    },
    {
      id: 'continentes',
      icon: '🌍',
      titlePt: 'Continentes',
      titleEn: 'Continents',
      descPt: 'África, Ásia, Américas, Europa, Oceania e Antártida.',
      descEn: 'Africa, Asia, Americas, Europe, Oceania, and Antarctica.',
      color: '#14b8a6'
    },
    {
      id: 'veiculos',
      icon: '🚗',
      titlePt: 'Veículos & Trânsito',
      titleEn: 'Vehicles & Traffic',
      descPt: 'Moto, Fusca, caminhão, trator, rodovia, radar, semáforo e pedágio.',
      descEn: 'Motorcycle, Beetle, truck, tractor, highway, radar, traffic light, and toll.',
      color: '#f59e0b'
    },
    {
      id: 'justica',
      icon: '⚖️',
      titlePt: 'Justiça & História',
      titleEn: 'Justice & History',
      descPt: 'Polícia, juiz, lei, advogado e objetos históricos em Libras.',
      descEn: 'Police, judge, law, lawyer, and historical objects in Libras.',
      color: '#64748b'
    },
    {
      id: 'idiomas',
      icon: '🗣️',
      titlePt: 'Idiomas',
      titleEn: 'Languages',
      descPt: 'Idioma, Português, Inglês, Espanhol, Alemão e Francês.',
      descEn: 'Language, Portuguese, English, Spanish, German, and French.',
      color: '#8b5cf6'
    },
    {
      id: 'esportes',
      icon: '⚽',
      titlePt: 'Futebol & Esportes',
      titleEn: 'Soccer & Sports',
      descPt: 'Copa do Mundo, Olimpíadas e grandes clubes brasileiros.',
      descEn: 'World Cup, Olympics, and top Brazilian soccer clubs.',
      color: '#22c55e'
    },
    {
      id: 'animais',
      icon: '🐾',
      titlePt: 'Animais',
      titleEn: 'Animals',
      descPt: 'Domésticos, fazenda, selvagens, aquáticos e répteis.',
      descEn: 'Pets, farm, wild, aquatic, and reptile animals.',
      color: '#eab308'
    },
    {
      id: 'insetos',
      icon: '🐝',
      titlePt: 'Insetos & Aracnídeos',
      titleEn: 'Insects & Arachnids',
      descPt: 'Escorpião, barata, mosquito, aranha, formiga e abelha.',
      descEn: 'Scorpion, cockroach, mosquito, spider, ant, and bee.',
      color: '#84cc16'
    },
    {
      id: 'matematica',
      icon: '➗',
      titlePt: 'Matemática & Medidas',
      titleEn: 'Math & Proportions',
      descPt: 'Metade, inteiro, dobro e triplo com clareza visual.',
      descEn: 'Half, whole, double, and triple with visual clarity.',
      color: '#ec4899'
    },
    {
      id: 'universo',
      icon: '🪐',
      titlePt: 'Astronomia & Natureza',
      titleEn: 'Space & Nature',
      descPt: 'Lua, Sol, Terra, Marte, Saturno, micróbios, árvores e flores.',
      descEn: 'Moon, Sun, Earth, Mars, Saturn, microbes, trees, and flowers.',
      color: '#6366f1'
    },
    {
      id: 'praia',
      icon: '🏖️',
      titlePt: 'Praia & Lazer',
      titleEn: 'Beach & Leisure',
      descPt: 'Praia, piscina, mar, mergulhar, nadar e surfar.',
      descEn: 'Beach, pool, sea, dive, swim, and surf.',
      color: '#06b6d4'
    },
    {
      id: 'midia_compras',
      icon: '📺',
      titlePt: 'TV, Streaming & Compras',
      titleEn: 'TV, Streaming & Shopping',
      descPt: 'Novela, seriado, telejornal, Netflix, Mercado Livre e Shopee.',
      descEn: 'Soap opera, series, news, Netflix, Mercado Livre, and Shopee.',
      color: '#f43f5e'
    },
    {
      id: 'cotidiano_festas',
      icon: '🎉',
      titlePt: 'Comércio & Celebrações',
      titleEn: 'Shops & Celebrations',
      descPt: 'Lavanderia, tabacaria, churrasco, festa e aniversário.',
      descEn: 'Laundry, smoke shop, barbecue, party, and birthday.',
      color: '#fb923c'
    },
    {
      id: 'cultura_surda',
      icon: '🤟',
      titlePt: 'Cultura Surda & Libras',
      titleEn: 'Deaf Culture & Libras',
      descPt: 'Surdo, ouvinte, intérprete, sinal próprio, Libras e acessibilidade.',
      descEn: 'Deaf, hearing, interpreter, name sign, Libras, and accessibility.',
      color: '#14b8a6'
    },
    {
      id: 'criancas',
      icon: '🧸',
      titlePt: 'Crianças & Rotina',
      titleEn: 'Kids & Routine',
      descPt: 'Brincar, brinquedo, bola, parque, banho, escovar os dentes e dormir.',
      descEn: 'Play, toy, ball, park, bath, brush teeth, and sleep.',
      color: '#f472b6'
    },
    {
      id: 'jovens_digital',
      icon: '🎧',
      titlePt: 'Jovens & Redes',
      titleEn: 'Teens & Social',
      descPt: 'Música, dançar, videogame, cinema, foto, vídeo e curtir.',
      descEn: 'Music, dance, videogame, cinema, photo, video, and like.',
      color: '#a855f7'
    },
    {
      id: 'trabalho_financas',
      icon: '💼',
      titlePt: 'Trabalho & Finanças',
      titleEn: 'Work & Finance',
      descPt: 'Dinheiro, Pix, caro, barato, banco, emprego, reunião e contrato.',
      descEn: 'Money, Pix, expensive, cheap, bank, job, meeting, and contract.',
      color: '#10b981'
    },
    {
      id: 'idosos_cuidados',
      icon: '👵',
      titlePt: 'Idosos & Cuidados',
      titleEn: 'Seniors & Care',
      descPt: 'Óculos, bengala, cadeira de rodas, pressão alta, diabetes e cuidar.',
      descEn: 'Glasses, cane, wheelchair, blood pressure, diabetes, and care.',
      color: '#f59e0b'
    },
    {
      id: 'profissoes',
      icon: '👷',
      titlePt: 'Profissões',
      titleEn: 'Professions',
      descPt: 'Enfermeiro, dentista, bombeiro, programador, engenheiro e mais.',
      descEn: 'Nurse, dentist, firefighter, developer, engineer, and more.',
      color: '#0ea5e9'
    },
    {
      id: 'verbos',
      icon: '⚡',
      titlePt: 'Verbos Essenciais',
      titleEn: 'Core Verbs',
      descPt: 'Ir, vir, conversar, ver, ouvir, pensar, saber, esperar e conseguir.',
      descEn: 'Go, come, talk, see, hear, think, know, wait, and achieve.',
      color: '#22d3ee'
    },
    {
      id: 'perguntas_tempo',
      icon: '❓',
      titlePt: 'Perguntas, Tempo & Espaço',
      titleEn: 'Questions, Time & Space',
      descPt: 'O quê, quem, onde, quando, ontem, sempre, direita, perto e fora.',
      descEn: 'What, who, where, when, yesterday, always, right, near, and outside.',
      color: '#fbbf24'
    },
    {
      id: 'clima_casa_cidade',
      icon: '🌦️',
      titlePt: 'Clima, Casa & Cidade',
      titleEn: 'Weather, Home & City',
      descPt: 'Chuva, vento, quarto, cozinha, farmácia, padaria e restaurante.',
      descEn: 'Rain, wind, bedroom, kitchen, pharmacy, bakery, and restaurant.',
      color: '#38bdf8'
    },
    {
      id: 'conectivos',
      icon: '🔗',
      titlePt: 'Conectivos & Verbos',
      titleEn: 'Connectors & Verbs',
      descPt: 'Mais, menos, muito, pouco, com, sem, para, porque, nós, ter, fazer e poder.',
      descEn: 'More, less, much, little, with, without, for, because, us, have, do, and can.',
      color: '#2dd4bf'
    },
    {
      id: 'adjetivos',
      icon: '✨',
      titlePt: 'Adjetivos',
      titleEn: 'Adjectives',
      descPt: 'Bom, ruim, grande, pequeno, novo, velho, bonito, feio, fácil, difícil e rápido.',
      descEn: 'Good, bad, big, small, new, old, pretty, ugly, easy, hard, and fast.',
      color: '#a78bfa'
    },
    {
      id: 'romance_familia',
      icon: '💘',
      titlePt: 'Romance & Família',
      titleEn: 'Romance & Family',
      descPt: 'Saudade, beijo, abraço, paixão, te amo, parabéns, orgulho, respeito e paciência.',
      descEn: 'Missing someone, kiss, hug, passion, I love you, congrats, pride, respect, and patience.',
      color: '#fb7185'
    },
    {
      id: 'girias_exp',
      icon: '😎',
      titlePt: 'Gírias & Expressões',
      titleEn: 'Slang & Expressions',
      descPt: 'Legal, show, que pena, mentira, sério, calma, nossa, preguiça, fofoca e chato.',
      descEn: 'Cool, awesome, what a shame, lie, serious, calm, wow, lazy, gossip, and annoying.',
      color: '#f59e0b'
    },
    {
      id: 'emocoes',
      icon: '🎭',
      titlePt: 'Emoções',
      titleEn: 'Emotions',
      descPt: 'Triste, bravo, medo, vergonha, ansioso e surpreso com expressão facial marcante.',
      descEn: 'Sad, angry, fear, shame, anxious, and surprised with clear facial expressions.',
      color: '#ec4899'
    },
    {
      id: 'meses',
      icon: '🗓️',
      titlePt: 'Meses do Ano',
      titleEn: 'Months of the Year',
      descPt: 'Janeiro a Dezembro em Libras para datas, aniversários e compromissos.',
      descEn: 'January to December in Libras for dates, birthdays, and schedules.',
      color: '#10b981'
    },
    {
      id: 'corpo_roupas',
      icon: '👕',
      titlePt: 'Corpo & Roupas',
      titleEn: 'Body & Clothes',
      descPt: 'Cabeça, olhos, boca, mão, coração, barriga, camiseta, calça, sapato e mochila.',
      descEn: 'Head, eyes, mouth, hand, heart, belly, t-shirt, pants, shoe, and backpack.',
      color: '#60a5fa'
    },
    {
      id: 'cumprimentos_reg',
      icon: '👋',
      titlePt: 'Cumprimentos & Regionalismos',
      titleEn: 'Greetings & Regionalisms',
      descPt: 'Bom dia, boa tarde, boa noite, tchau, até logo, bem-vindo, uai, oxente, bah e pão de queijo.',
      descEn: 'Good morning, afternoon, evening, bye, welcome, and Brazilian regional expressions.',
      color: '#34d399'
    },
    {
      id: 'rotina_diaria',
      icon: '🌅',
      titlePt: 'Rotina Diária & Saúde',
      titleEn: 'Daily Routine & Health',
      descPt: 'Acordar, levantar, manhã, almoçar, jantar, aula, ligar, consulta, dente, TV e eleição.',
      descEn: 'Wake up, get up, morning, lunch, dinner, class, call, appointment, tooth, TV, and election.',
      color: '#fb923c'
    },
    {
      id: 'artes_marciais',
      icon: '🥋',
      titlePt: 'Academia & Artes Marciais',
      titleEn: 'Gym & Martial Arts',
      descPt: 'Academia, jiu-jítsu, judô, muay thai, caratê e capoeira em Libras.',
      descEn: 'Gym, jiu-jitsu, judo, muay thai, karate, and capoeira in Libras.',
      color: '#f43f5e'
    },
    {
      id: 'supermercado',
      icon: '🛒',
      titlePt: 'Supermercado & Cozinha',
      titleEn: 'Grocery & Kitchen',
      descPt: 'Carne, feijão, queijo, sabão, frango e ovo para compras e receitas do dia a dia.',
      descEn: 'Meat, beans, cheese, soap, chicken, and egg for daily shopping and cooking.',
      color: '#84cc16'
    }
    ,
    {
      id: 'sensacoes',
      icon: '😋',
      titlePt: 'Sensações & Necessidades',
      titleEn: 'Sensations & Needs',
      descPt: 'Fome, sede, sono, suor, coceira e tontura para expressar o que você sente no corpo.',
      descEn: 'Hunger, thirst, sleepiness, sweat, itch, and dizziness to express physical sensations.',
      color: '#fb923c'
    },
    {
      id: 'frutas_lanches',
      icon: '🍕',
      titlePt: 'Frutas, Lanches & Doces',
      titleEn: 'Fruits, Snacks & Sweets',
      descPt: 'Banana, maçã, morango, uva, pizza, hambúrguer, chocolate, bolo, sorvete, açaí e feijoada.',
      descEn: 'Banana, apple, strawberry, grape, pizza, burger, chocolate, cake, ice cream, and açaí.',
      color: '#f59e0b'
    },
    {
      id: 'casa_objetos',
      icon: '🛋️',
      titlePt: 'Móveis, Cozinha & Objetos',
      titleEn: 'Furniture, Kitchen & Items',
      descPt: 'Mesa, cadeira, sofá, porta, janela, prato, copo, colher, garfo, faca, toalha e carteira.',
      descEn: 'Table, chair, sofa, door, window, plate, cup, spoon, fork, knife, towel, and wallet.',
      color: '#14b8a6'
    },
    {
      id: 'natureza_viagem',
      icon: '🏔️',
      titlePt: 'Natureza, Viagem & Estações',
      titleEn: 'Nature, Travel & Seasons',
      descPt: 'Montanha, rio, cachoeira, floresta, aeroporto, hotel, metrô, primavera, verão, outono e inverno.',
      descEn: 'Mountain, river, waterfall, forest, airport, hotel, subway, and the four seasons.',
      color: '#22c55e'
    },
    {
      id: 'cidadania_datas',
      icon: '🪪',
      titlePt: 'Documentos, Esportes & Datas',
      titleEn: 'Documents, Sports & Holidays',
      descPt: 'CPF, RG, assinatura, senha, basquete, vôlei, violão, dez a mil, Natal, Ano Novo e Carnaval.',
      descEn: 'ID, signature, password, basketball, volleyball, guitar, big numbers, and Brazilian holidays.',
      color: '#8b5cf6'
    }
    ,{
      id: 'inclusao_direitos',
      icon: '💙',
      titlePt: 'Inclusão & Direitos',
      titleEn: 'Inclusion & Rights',
      descPt: 'Inclusão, direito, cultura, sociedade, comunicação, identidade, pessoa, deficiência, luta e tradutor.',
      descEn: 'Inclusion, rights, culture, society, communication, identity, disability, and sign language advocacy.',
      color: '#38bdf8'
    },
    {
      id: 'educacao_acao',
      icon: '🎯',
      titlePt: 'Educação & Ação',
      titleEn: 'Education & Action',
      descPt: 'Conhecimento, objetivo, incentivar, compreender, acreditar, apresentar, demonstrar e contribuir.',
      descEn: 'Knowledge, goal, encourage, understand, believe, present, demonstrate, and contribute.',
      color: '#10b981'
    },
    {
      id: 'tech_digital',
      icon: '💻',
      titlePt: 'Tecnologia & Acesso Web',
      titleEn: 'Technology & Web Access',
      descPt: 'Tecnologia, aplicativo, navegador, baixar, instalar, site, gratuito, acessar, equipe e redes sociais.',
      descEn: 'Technology, app, browser, download, install, website, free access, team, and social media.',
      color: '#6366f1'
    },
    {"id": "politica_historia", "icon": "🏛️", "titlePt": "Política & História", "titleEn": "Politics & History", "descPt": "Cidadania, instituições e conceitos históricos.", "descEn": "Citizenship, institutions and historical concepts.", "color": "#a78bfa"},
    {"id": "musica_instrumentos", "icon": "🎵", "titlePt": "Música & Instrumentos", "titleEn": "Music & Instruments", "descPt": "Mímica visual de instrumentos e movimentos musicais.", "descEn": "Visual mime of instruments and musical movements.", "color": "#f59e0b"},
    {"id": "herois_astrologia", "icon": "✨", "titlePt": "Heróis & Astrologia", "titleEn": "Heroes & Astrology", "descPt": "Referências de cultura pop e astrologia com variação regional.", "descEn": "Pop culture and astrology references with regional variation.", "color": "#38bdf8"}
  ];

  // Compact builder for sign entries
  const LOC_PT = {
    neutral: 'Espaço neutro',
    forehead: 'Testa / Cabeça',
    chin: 'Queixo / Boca',
    chest: 'Peito / Tronco',
    face: 'Rosto / Bochecha',
    cheek: 'Bochecha',
    temple: 'Têmpora',
    neck: 'Pescoço',
    arm: 'Braço / Antebraço'
  };
  const LOC_EN = {
    neutral: 'Neutral space',
    forehead: 'Forehead / Head',
    chin: 'Chin / Mouth',
    chest: 'Chest / Torso',
    face: 'Face / Cheek',
    cheek: 'Cheek',
    temple: 'Temple',
    neck: 'Neck',
    arm: 'Arm / Forearm'
  };
  const MOV_PT = {
    forward: 'Deslocamento para a frente',
    twist: 'Giro do punho',
    nod: 'Pequenos movimentos para cima e para baixo',
    alternate: 'Movimentos alternados entre as mãos',
    arc_j: 'Traçado em forma de J',
    zig_z: 'Traçado em zigue-zague, formando Z',
    flutter: 'Movimentos leves e alternados dos dedos',
    wave: 'Balanço lateral (aceno)',
    shake: 'Agito rápido',
    circle: 'Movimento circular',
    tap: 'Toques leves repetidos',
    pull: 'Puxar em direção ao corpo',
    push: 'Empurrar para frente',
    up: 'Subida suave',
    down: 'Descida suave',
    slide: 'Deslizamento contínuo',
    open: 'Abertura gradual dos dedos',
    close: 'Fechamento gradual dos dedos',
    oscillate: 'Oscilação alternada',
    arc: 'Movimento em arco',
    straight: 'Trajeto reto'
  };
  const MOV_EN = {
    forward: 'Forward movement',
    twist: 'Wrist rotation',
    nod: 'Small up-and-down movements',
    alternate: 'Alternating movements between the hands',
    arc_j: 'J-shaped path',
    zig_z: 'Z-shaped zigzag path',
    flutter: 'Light alternating finger movements',
    wave: 'Side-to-side wave',
    shake: 'Quick shake',
    circle: 'Circular motion',
    tap: 'Repeated light taps',
    pull: 'Pull toward body',
    push: 'Push forward',
    up: 'Upward motion',
    down: 'Downward motion',
    slide: 'Smooth slide',
    open: 'Gradual opening',
    close: 'Gradual closing',
    oscillate: 'Alternating oscillation',
    arc: 'Arc motion',
    straight: 'Straight path'
  };
  const ORI_PT = {
    front: 'Palma para frente',
    in: 'Palma para dentro',
    side: 'Palma lateral',
    up: 'Palma para cima',
    down: 'Palma para baixo',
    back: 'Palma para trás'
  };
  const ORI_EN = {
    front: 'Palm forward',
    in: 'Palm inward',
    side: 'Palm sideways',
    up: 'Palm upward',
    down: 'Palm downward',
    back: 'Palm backward'
  };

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
      regionPt: cfg.regPt || 'O uso e a forma do sinal podem variar conforme a região e a comunidade surda.',
      regionEn: cfg.regEn || 'Sign usage and form may vary by region and Deaf community.',
      params: {
        handshapePt: cfg.hsPt || `Polegar ${f[0]}, Indicador ${f[1]}, Médio ${f[2]}`,
        handshapeEn: cfg.hsEn || `Thumb ${f[0]}, Index ${f[1]}, Middle ${f[2]}`,
        locationPt: cfg.locPt || LOC_PT[location] || 'Espaço neutro',
        locationEn: cfg.locEn || LOC_EN[location] || 'Neutral space',
        movementPt: cfg.movPt || (motion ? (MOV_PT[motion] || 'Com movimento contínuo') : 'Estático (parado)'),
        movementEn: cfg.movEn || (motion ? (MOV_EN[motion] || 'Continuous motion') : 'Static (held)'),
        orientationPt: cfg.oriPt || ORI_PT[palm] || 'Palma lateral',
        orientationEn: cfg.oriEn || ORI_EN[palm] || 'Palm sideways',
        expressionPt: cfg.expPt || (face === 'question' ? 'Sobrancelhas levantadas (Pergunta)' : face === 'negation' ? 'Sobrancelha franzida (Negação)' : face === 'happy' ? 'Sorriso leve' : face === 'sad' ? 'Expressão triste' : face === 'surprise' ? 'Expressão de surpresa' : 'Neutra'),
        expressionEn: cfg.expEn || (face === 'question' ? 'Raised eyebrows (Question)' : face === 'negation' ? 'Furrowed brows (Negation)' : face === 'happy' ? 'Light smile' : face === 'sad' ? 'Sad expression' : face === 'surprise' ? 'Surprised expression' : 'Neutral')
      },
      rule: {
        ...(cfg.assessmentLimited ? { assessmentLimited: true } : {}),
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
    s('F', 'alfabeto', 'Letra F', 'Letter F', '✋', {
      f: ['bent', 'bent', 'ext', 'ext', 'ext'], assessmentLimited: true,
      hsPt: 'Indicador flexionado; polegar encostado na lateral externa do indicador. Médio, anelar e mínimo estendidos.',
      hsEn: 'Index bent; thumb rests against the outer side of the index. Middle, ring and pinky extended.',
      regPt: 'Alfabeto manual de referência: Ministério do Turismo, Bem Atender no Turismo Acessível, p. 44.',
      regEn: 'Reference manual alphabet: Brazilian Ministry of Tourism, Bem Atender no Turismo Acessível, p. 44.'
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
    s('T', 'alfabeto', 'Letra T', 'Letter T', '✋', {
      f: ['bent', 'bent', 'ext', 'ext', 'ext'], assessmentLimited: true,
      hsPt: 'Indicador flexionado sobre o polegar, que fica na lateral interna do indicador. Médio, anelar e mínimo estendidos.',
      hsEn: 'Index bent over the thumb, with the thumb on the inner side of the index. Middle, ring and pinky extended.',
      regPt: 'Alfabeto manual de referência: Ministério do Turismo, Bem Atender no Turismo Acessível, p. 44. Observe o lado do contato para distinguir de F.',
      regEn: 'Reference manual alphabet: Brazilian Ministry of Tourism, Bem Atender no Turismo Acessível, p. 44. Check the contact side to distinguish it from F.'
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
      "f": [
        "bent",
        "bent",
        "ext",
        "ext",
        "ext"
      ],
      "pinch": true,
      "motion": "arc",
      "face": "neutral",
      "hsPt": "Duas mãos com indicador flexionado e polegar em contato lateral; médio, anular e mínimo estendidos",
      "hsEn": "Both hands with bent index and thumb in lateral contact; middle, ring and pinky extended",
      "movPt": "Fazer semicírculos simétricos e unir os lados das mãos",
      "movEn": "Make symmetric semicircles and bring the sides of the hands together",
      "locPt": "À frente do peito",
      "locEn": "In front of the chest",
      "oriPt": "Palmas voltadas uma para a outra",
      "oriEn": "Palms facing each other",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme INES e UFC, p.308; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES and UFC, p.308; the text describes the sequence and the image shows a key frame.",
      "loc": "chest",
      "palm": "side",
      "assessmentLimited": true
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
      "f": [
        "bent",
        "bent",
        "ext",
        "ext",
        "ext"
      ],
      "pinch": true,
      "loc": "face",
      "motion": "oscillate",
      "face": "happy",
      "hsPt": "Duas mãos com polegar em contato lateral com indicador flexionado e três dedos estendidos",
      "hsEn": "Both hands with thumb in lateral contact with bent index and three fingers extended",
      "locPt": "À frente da parte superior do tronco e das laterais do rosto",
      "locEn": "Before the upper torso and sides of the face",
      "movPt": "Mover as duas mãos em trajetos curtos junto à parte superior do tronco/rosto",
      "movEn": "Move both hands in short paths near the upper torso/face",
      "oriPt": "Palmas orientadas para a frente, variando com o movimento",
      "oriEn": "Palms oriented forward, changing with the movement",
      "expPt": "Sorriso leve durante o movimento",
      "expEn": "Light smile during the movement",
      "regPt": "Variante ilustrada conforme INES, FELIZ2; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES, FELIZ2; the text describes the sequence and the image shows a key frame.",
      "palm": "front",
      "assessmentLimited": true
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
      "f": [
        "bent",
        "bent",
        "bent",
        "bent",
        "bent"
      ],
      "spread": true,
      "motion": "close",
      "face": "neutral",
      "hsPt": "Mão curva com dedos flexionados e polegar oposto, como C aberto",
      "hsEn": "Curved hand with bent fingers and opposing thumb, like an open C",
      "locPt": "Ao lado da boca e da bochecha",
      "locEn": "Beside the mouth and cheek",
      "movPt": "Fechar a mão curva em movimento curto próximo ao rosto",
      "movEn": "Close the curved hand in a short movement near the face",
      "oriPt": "Palma para o corpo",
      "oriEn": "Palm toward the body",
      "expPt": "Olhos atentos e expressão de urgência, como na referência",
      "expEn": "Alert eyes and urgent expression, as in the reference",
      "regPt": "Variante ilustrada conforme INES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES; the text describes the sequence and the image shows a key frame.",
      "loc": "cheek",
      "palm": "in",
      "assessmentLimited": true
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
      "f": [
        "bent",
        "ext",
        "ext",
        "ext",
        "ext"
      ],
      "motion": "tap",
      "hsPt": "Duas mãos abertas; no quadro-chave, ativa aberta sobre palma passiva",
      "hsEn": "Both hands open; in the key frame, open active hand above passive palm",
      "locPt": "À frente do peito",
      "locEn": "In front of the chest",
      "movPt": "Fazer CASA unindo mãos como telhado; depois ESTUDAR tocando a palma passiva com a ativa. A imagem mostra somente ESTUDAR",
      "movEn": "Sign HOUSE by joining the hands as a roof; then STUDY by tapping the passive palm with the active hand. The image shows only STUDY",
      "oriPt": "Na etapa ESTUDAR, palma passiva para cima e ativa voltada para ela",
      "oriEn": "In the STUDY stage, passive palm upward and active palm toward it",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme INES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES; the text describes the sequence and the image shows a key frame.",
      "loc": "chest",
      "palm": "up",
      "face": "neutral",
      "assessmentLimited": true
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
      hsPt: "Com a mão vazia, simule levar uma xícara à boca em arco.", hsEn: "With an empty hand, mime bringing a cup toward the mouth in an arc.",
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
      "f": [
        "any",
        "any",
        "any",
        "any",
        "any"
      ],
      "motion": "close",
      "hsPt": "Mão que passa de configuração curva a dedos reunidos, sem formar um copo",
      "hsEn": "Hand changing from a curved shape to fingers brought together, without forming a cup",
      "movPt": "Abrir e reunir os dedos em movimento curto próximo ao ombro",
      "movEn": "Open and bring the fingers together in a short movement near the shoulder",
      "locPt": "Ao lado do ombro, em espaço neutro",
      "locEn": "Beside the shoulder, in neutral space",
      "oriPt": "Palma oblíqua para a frente",
      "oriEn": "Palm oblique and forward",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme INES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES; the text describes the sequence and the image shows a key frame.",
      "loc": "neutral",
      "palm": "front",
      "face": "neutral",
      "assessmentLimited": true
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
      "f": [
        "bent",
        "bent",
        "ext",
        "ext",
        "ext"
      ],
      "motion": "twist",
      "pinch": true,
      "hsPt": "Indicador flexionado com polegar em contato lateral; três dedos estendidos",
      "hsEn": "Bent index with thumb in lateral contact; three fingers extended",
      "movPt": "Girar suavemente o punho em trajeto curto",
      "movEn": "Gently rotate the wrist in a short path",
      "locPt": "À frente e ao lado do tronco",
      "locEn": "In front of and beside the torso",
      "oriPt": "Palma para a frente, variando com o giro",
      "oriEn": "Palm forward, changing with rotation",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante de França conforme INES e UFC.",
      "regEn": "France variant follows INES and UFC.",
      "loc": "neutral",
      "palm": "front",
      "face": "neutral",
      "assessmentLimited": true
    }),

    // --- TRILHA 11: ESTADOS DO BRASIL (6) ---
    s('SAO_PAULO', 'estados', 'São Paulo', 'São Paulo', '🏙️', {
      "f": [
        "any",
        "any",
        "any",
        "any",
        "any"
      ],
      "loc": "forehead",
      "motion": "tap",
      "face": "neutral",
      "hsPt": "Indicador e médio organizados junto ao polegar destacado, conforme CM11 da fonte",
      "hsEn": "Index and middle arranged beside the extended thumb, following source handshape CM11",
      "locPt": "Lateral da testa e têmpora",
      "locEn": "Side of the forehead and temple",
      "movPt": "Fazer pequeno contato ou movimento junto à têmpora, sem descer ao peito",
      "movEn": "Make a small contact or movement near the temple, without moving down to the chest",
      "oriPt": "Dedos orientados para a lateral da testa",
      "oriEn": "Fingers directed toward the side of the forehead",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme INES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES; the text describes the sequence and the image shows a key frame.",
      "palm": "in",
      "assessmentLimited": true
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
      movPt: 'Lateral firme', movEn: 'Firm sideways motion',
      locPt: "No peito.",
      locEn: "On the chest."
    }),

    // --- TRILHA 12: PERSONALIDADES BRASILEIRAS (6) ---
    s('PELE', 'famosos', 'Pelé', 'Pelé', '👑', {
      f: ['ext', 'ext', 'bent', 'curled', 'curled'], loc: 'forehead', motion: 'arc', face: 'happy',
      hsPt: 'Mão em P junto à cabeça fazendo arco triunfal para cima', hsEn: 'P-hand near head arcing triumphantly upward',
      locPt: 'Cabeça / Coroa', locEn: 'Head / Crown'
    }),
    s('AYRTON_SENNA', 'famosos', 'Ayrton Senna', 'Ayrton Senna', '🏎️', {
      "f": [
        "ext",
        "curled",
        "curled",
        "curled",
        "curled"
      ],
      "motion": "circle",
      "hsPt": "Com as duas mãos vazias, simule segurar e girar um volante.",
      "hsEn": "With both hands empty, mime holding and turning a steering wheel.",
      "locPt": "Espaço neutro (duas mãos)",
      "locEn": "Neutral space (two hands)",
      "assessmentLimited": true,
      "palm": "side",
      "oriPt": "Duas palmas voltadas uma para a outra, como ao segurar um volante vazio",
      "oriEn": "Both palms facing each other, as if holding an empty steering wheel",
      "regPt": "Exceção temática: o capacete é um recurso lúdico da ilustração, não faz parte do sinal e não valida o sinal pessoal de Ayrton Senna.",
      "regEn": "Thematic exception: the helmet is a playful illustration device, is not part of the sign, and does not validate Ayrton Senna’s personal sign."
    }),
    s('SILVIO_SANTOS', 'famosos', 'Silvio Santos', 'Silvio Santos', '🎙️', {
      "f": [
        "ext",
        "curled",
        "curled",
        "curled",
        "curled"
      ],
      "loc": "chest",
      "motion": "down",
      "face": "happy",
      "hsPt": "Ilustração em revisão: realização do sinal ainda não confirmada.",
      "hsEn": "Illustration under review: sign production has not yet been confirmed.",
      "locPt": "Peito",
      "locEn": "Chest",
      "assessmentLimited": true,
      "regPt": "O sinal pessoal de Silvio Santos ainda não foi confirmado por referência; a ilustração está em revisão.",
      "regEn": "Silvio Santos’s personal sign has not yet been confirmed by a reference; the illustration is under review.",
      "movPt": "Na ilustração, o punho fechado desce à frente do peito",
      "movEn": "In the illustration, the closed fist moves downward before the chest",
      "oriPt": "Na ilustração, o punho ativo fica oblíquo diante do peito e a outra mão em repouso",
      "oriEn": "In the illustration, the active fist is oblique before the chest and the other hand rests"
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
    }),

    // --- TRILHA 14: IA & TECNOLOGIA (12) ---
    s('IA', 'ia_tech', 'Inteligência Artificial (IA)', 'Artificial Intelligence (AI)', '🤖', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'arc', face: 'happy',
      hsPt: 'Indicador na têmpora abrindo os dedos para frente', hsEn: 'Index at temple opening hand forward',
      locPt: 'Têmpora', locEn: 'Temple'
    }),
    s('CHATGPT', 'ia_tech', 'ChatGPT', 'ChatGPT', '💬', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'circle', face: 'happy',
      hsPt: 'Mãos em C e G em espiral de conversa à frente do peito', hsEn: 'C and G hands circling in conversation at chest'
    }),
    s('GEMINI', 'ia_tech', 'Gemini', 'Gemini', '✨', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy', spread: true,
      hsPt: 'Duas mãos abrindo-se juntas como estrela brilhante', hsEn: 'Both hands opening together like a bright star'
    }),
    s('ANTHROPIC', 'ia_tech', 'Anthropic / Claude', 'Anthropic / Claude', '🧠', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'forward',
      hsPt: 'Mão direita no peito abrindo-se com serenidade para frente', hsEn: 'Right hand at chest opening gently forward',
      locPt: 'Peito', locEn: 'Chest'
    }),
    s('ROBO', 'ia_tech', 'Robô', 'Robot', '🦾', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'alternate',
      hsPt: 'Antebraços dobrados em ângulo reto em movimento mecânico', hsEn: 'Forearms bent at right angles in mechanical motion'
    }),
    s('PROMPT', 'ia_tech', 'Prompt / Comando', 'Prompt / Command', '⌨️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'forward',
      hsPt: 'Mão digitando e enviando comando para frente', hsEn: 'Hand typing and pushing command forward'
    }),
    s('COMPUTADOR', 'ia_tech', 'Computador', 'Computer', '💻', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'alternate', face: 'happy',
      hsPt: 'Dedos curvados digitando em teclado imaginário', hsEn: 'Curved fingers typing on imaginary keyboard'
    }),
    s('CELULAR', 'ia_tech', 'Celular', 'Smartphone', '📱', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'up',
      hsPt: "Com a mão vazia, simule apoiar um celular e deslizar o polegar sobre a tela.", hsEn: "With an empty hand, mime supporting a phone and swiping its screen with the thumb."
    }),
    s('DATACENTER', 'ia_tech', 'Data Center', 'Data Center', '🗄️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'alternate',
      hsPt: 'Duas mãos planas alinhando camadas verticais de servidores', hsEn: 'Flat hands aligning vertical server rack layers'
    }),
    s('INTERNET', 'ia_tech', 'Internet / Wi-Fi', 'Internet / Wi-Fi', '🌐', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'circle',
      hsPt: 'Mãos abertas com dedos médios girando em conexão', hsEn: 'Open hands with middle fingers circling in connection'
    }),
    s('ENERGIA_ELETRICA', 'ia_tech', 'Energia Elétrica', 'Electric Power', '⚡', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'down',
      hsPt: 'Indicadores desenhando raio em zigue-zague para baixo', hsEn: 'Index fingers tracing lightning bolt downward'
    }),
    s('ENERGIA_RENOVAVEL', 'ia_tech', 'Energia Renovável', 'Renewable Energy', '☀️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'circle', face: 'happy',
      hsPt: 'Palma recebendo luz e mão girando em hélice eólica', hsEn: 'Palm catching light while hand spins like turbine'
    }),

    // --- TRILHA 15: MARCAS & REDES (7) ---
    s('REDE_X', 'marcas', 'Rede X (Twitter)', 'X (Twitter)', '𝕏', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'down',
      hsPt: 'Indicadores cruzados formando um X firme à frente', hsEn: 'Index fingers crossed forming a bold X'
    }),
    s('SAMSUNG', 'marcas', 'Samsung', 'Samsung', '📲', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'arc',
      hsPt: 'Mão em S deslizando em arco oval à frente do peito', hsEn: 'S-hand gliding in oval arc at chest'
    }),
    s('APPLE', 'marcas', 'Apple', 'Apple', '🍎', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'circle',
      hsPt: 'Mão curvada girando junto à bochecha (maçã)', hsEn: 'Curved hand twisting beside cheek (apple)',
      locPt: 'Bochecha', locEn: 'Cheek'
    }),
    s('MICROSOFT', 'marcas', 'Microsoft', 'Microsoft', '🪟', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'circle',
      hsPt: 'Mãos desenhando uma janela quadrada de 4 partes', hsEn: 'Hands framing a 4-pane square window'
    }),
    s('GOOGLE', 'marcas', 'Google', 'Google', '🔍', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'circle',
      hsPt: 'Mão em G girando suavemente como lupa de busca', hsEn: 'G-hand circling gently like a search lens'
    }),
    s('YOUTUBE', 'marcas', 'YouTube', 'YouTube', '▶️', {
      f: ['ext', 'bent', 'curled', 'curled', 'curled'], motion: 'forward',
      hsPt: 'Dedos formando botão play apontando para frente', hsEn: 'Fingers forming play triangle pointing forward'
    }),
    s('WHATSAPP', 'marcas', 'WhatsApp', 'WhatsApp', '💬', {
      f: ['curled', 'ext', 'ext', 'ext', 'curled'], loc: 'face', motion: 'arc', face: 'happy',
      hsPt: 'Mão em W em balão de conversa junto ao rosto', hsEn: 'W-hand arcing like chat bubble beside face',
      locPt: 'Lateral do rosto', locEn: 'Side of face'
    }),

    // --- TRILHA 16: CONTINENTES (6) ---
    s('AFRICA', 'continentes', 'África', 'Africa', '🌍', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'circle',
      hsPt: 'Mão contornando suavemente o rosto até o queixo', hsEn: 'Hand circling gently around face to chin',
      locPt: 'Rosto / Queixo', locEn: 'Face / Chin'
    }),
    s('ASIA', 'continentes', 'Ásia', 'Asia', '🌏', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'arc',
      hsPt: 'Mão em A fazendo arco largo à frente do peito', hsEn: 'A-hand sweeping wide arc across chest'
    }),
    s('AMERICAS', 'continentes', 'Américas', 'Americas', '🌎', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down',
      hsPt: 'Mãos unidas em movimento vertical amplo (Norte a Sul)', hsEn: 'Clasped hands sweeping vertically (North to South)'
    }),
    s('EUROPA', 'continentes', 'Europa', 'Europe', '🏰', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'circle',
      hsPt: 'Mão em E em movimento circular ao lado da têmpora', hsEn: 'E-hand circling beside temple',
      locPt: 'Têmpora', locEn: 'Temple'
    }),
    s('OCEANIA', 'continentes', 'Oceania', 'Oceania', '🏝️', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'wave', pinch: true,
      hsPt: 'Mão em O fazendo ondas suaves à frente do peito', hsEn: 'O-hand making gentle waves across chest'
    }),
    s('ANTARTIDA', 'continentes', 'Antártida', 'Antarctica', '🧊', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'shake',
      hsPt: 'Punhos fechados tremendo de leve junto aos ombros (frio)', hsEn: 'Closed fists shivering gently near shoulders (cold)'
    }),

    // --- TRILHA 17: PERSONALIDADES TECH (5 novos em 'famosos') ---
    s('ELON_MUSK', 'famosos', 'Elon Musk', 'Elon Musk', '🚀', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'up', face: 'happy',
      hsPt: 'Mão subindo rápido como foguete espacial', hsEn: 'Hand launching upward like a rocket'
    }),
    s('DONALD_TRUMP', 'famosos', 'Donald Trump', 'Donald Trump', '🇺🇸', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'arc',
      hsPt: 'Mão passando sobre a testa desenhando o topete', hsEn: 'Hand sweeping over forehead hair wave',
      locPt: 'Testa', locEn: 'Forehead'
    }),
    s('MARK_ZUCKERBERG', 'famosos', 'Mark Zuckerberg', 'Mark Zuckerberg', '🥽', {
      f: ['ext', 'bent', 'curled', 'curled', 'curled'], loc: 'face', motion: 'arc', face: 'happy',
      hsPt: 'Mãos desenhando visor de realidade virtual nos olhos', hsEn: 'Hands outlining VR headset across eyes',
      locPt: 'Olhos', locEn: 'Eyes'
    }),
    s('BILL_GATES', 'famosos', 'Bill Gates', 'Bill Gates', '👓', {
      f: ['ext', 'bent', 'curled', 'curled', 'curled'], loc: 'face', motion: 'tap',
      hsPt: 'Dedos desenhando óculos quadrados nos olhos', hsEn: 'Fingers outlining square glasses at eyes',
      locPt: 'Olhos', locEn: 'Eyes'
    }),
    s('STEVE_JOBS', 'famosos', 'Steve Jobs', 'Steve Jobs', '📱', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'tap',
      hsPt: 'Mão pensativa tocando o queixo com calma', hsEn: 'Thoughtful hand resting calmly at chin',
      locPt: 'Queixo', locEn: 'Chin'
    }),

    // --- TRILHA 18: VEÍCULOS & TRÂNSITO (12) ---
    s('MOTO', 'veiculos', 'Moto', 'Motorcycle', '🏍️', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: "Com os punhos vazios, simule um guidão e gire o pulso direito como ao acelerar.", hsEn: "With empty fists, mime handlebars and turn the right wrist as if accelerating."
    }),
    s('FUSCA', 'veiculos', 'Fusca', 'VW Beetle', '🐞', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Mão desenhando o arco redondo clássico do Fusca', hsEn: 'Hand tracing classic rounded Beetle roof arc'
    }),
    s('CAMINHAO', 'veiculos', 'Caminhão', 'Truck', '🚚', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'circle',
      hsPt: 'Duas mãos girando volante grande na horizontal', hsEn: 'Both hands turning large horizontal steering wheel'
    }),
    s('TRATOR', 'veiculos', 'Trator', 'Tractor', '🚜', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'circle',
      hsPt: 'Mãos em garra girando para frente como rodas grandes', hsEn: 'Curved hands rolling forward like heavy tractor wheels'
    }),
    s('ONIBUS', 'veiculos', 'Ônibus', 'Bus', '🚌', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'down',
      hsPt: 'Mão puxando grande alavanca de câmbio/porta', hsEn: 'Hand pulling large bus gear/door lever'
    }),
    s('AVIAO', 'veiculos', 'Avião', 'Airplane', '✈️', {
      f: ['ext', 'ext', 'curled', 'curled', 'ext'], motion: 'up', face: 'happy',
      hsPt: 'Mão em configuração de avião subindo em diagonal', hsEn: 'Airplane handshape soaring diagonally upward'
    }),
    s('RODOVIA', 'veiculos', 'Rodovia', 'Highway', '🛣️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'forward', palm: 'in',
      hsPt: 'Duas mãos planas paralelas avançando em linha reta', hsEn: 'Two parallel flat hands gliding straight forward'
    }),
    s('ESTRADA', 'veiculos', 'Estrada', 'Road', '🛤️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'wave', palm: 'in',
      hsPt: 'Duas mãos paralelas seguindo em curva sinuosa', hsEn: 'Parallel hands winding forward in curves'
    }),
    s('RADAR', 'veiculos', 'Radar', 'Speed Camera', '📸', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', spread: true,
      hsPt: 'Mão abrindo os dedos no alto como flash de radar', hsEn: 'Hand snapping open overhead like camera flash'
    }),
    s('SEMAFORO', 'veiculos', 'Semáforo', 'Traffic Light', '🚦', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'down',
      hsPt: 'Mão na vertical marcando as 3 luzes do semáforo', hsEn: 'Vertical hand marking the 3 traffic light levels'
    }),
    s('RUA', 'veiculos', 'Rua', 'Street', '🏘️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'forward',
      hsPt: 'Mãos verticais paralelas deslizando curtas para frente', hsEn: 'Vertical parallel hands sliding short distance forward'
    }),
    s('PEDAGIO', 'veiculos', 'Pedágio', 'Toll Booth', '🚧', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'up',
      hsPt: 'Braço esquerdo como cancela subindo após pagamento', hsEn: 'Left arm lifting like toll gate after payment'
    }),

    // --- TRILHA 19: JUSTIÇA & HISTÓRIA (12) ---
    s('POLICIA', 'justica', 'Polícia', 'Police', '👮', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'tap',
      hsPt: 'Mão em C tocando o peito (distintivo policial)', hsEn: 'C-hand tapping chest (police badge)',
      locPt: 'Peito', locEn: 'Chest'
    }),
    s('LADRAO', 'justica', 'Ladrão', 'Thief', '🕵️', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'arc',
      hsPt: "Dedos curvados puxando para o lado, em mímica com a mão vazia.", hsEn: "Curved fingers pulling sideways in an empty-hand mime."
    }),
    s('JUIZ', 'justica', 'Juiz', 'Judge', '👨‍⚖️', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'down',
      hsPt: 'Mão batendo martelo imaginário sobre a palma esquerda', hsEn: 'Hand tapping imaginary gavel onto left palm'
    }),
    s('LEI', 'justica', 'Lei / Justiça', 'Law / Justice', '⚖️', {
      f: ['ext', 'bent', 'curled', 'curled', 'curled'], motion: 'alternate', pinch: true,
      hsPt: 'Duas mãos equilibrando pratos da balança da justiça', hsEn: 'Both hands balancing scales of justice'
    }),
    s('ADVOGADO', 'justica', 'Advogado(a)', 'Lawyer', '💼', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'forward',
      hsPt: 'Mão tocando o peito e defendendo com firmeza', hsEn: 'Hand at chest gesturing firm defense'
    }),
    s('CRIME', 'justica', 'Crime / Prisão', 'Crime / Arrest', '⛓️', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'tap',
      hsPt: 'Dois pulsos cruzados à frente em gesto educativo', hsEn: 'Both wrists crossed in front'
    }),
    s('REVOLVER', 'justica', 'Revólver', 'Revolver', '🎯', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'tap',
      hsPt: 'Mão em L didática com polegar abaixando suavemente', hsEn: 'Didactic L-handshape with thumb dipping gently'
    }),
    s('ESPINGARDA', 'justica', 'Espingarda', 'Rifle', '🎯', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'forward',
      hsPt: 'Duas mãos alinhadas na horizontal na altura do ombro', hsEn: 'Two hands aligned horizontally at shoulder level'
    }),
    s('ESTILINGUE', 'justica', 'Estilingue', 'Slingshot', '🪀', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Mão esquerda em V e direita puxando elástico imaginário', hsEn: 'Left V-hand and right hand pulling imaginary band'
    }),
    s('ARCO_FLECHA', 'justica', 'Arco e Flecha', 'Bow & Arrow', '🏹', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'arc',
      hsPt: "Com as mãos vazias, estenda um braço e simule puxar a corda de um arco com a outra mão.", hsEn: "With empty hands, extend one arm and mime pulling a bowstring with the other hand."
    }),
    s('ESPADA', 'justica', 'Espada', 'Sword', '⚔️', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Mão erguida em gesto clássico de esgrima', hsEn: 'Raised hand in classic fencing gesture'
    }),
    s('ESCUDO', 'justica', 'Escudo', 'Shield', '🛡️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'arc',
      hsPt: 'Braço dobrado à frente do peito como escudo protetor', hsEn: 'Arm bent across chest like a protective shield'
    }),

    // --- TRILHA 20: IDIOMAS (6) ---
    s('IDIOMA', 'idiomas', 'Idioma / Língua', 'Language', '🗣️', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'wave', face: 'happy',
      hsPt: 'Mãos em L saindo da frente da boca em movimento ondulado', hsEn: 'L-hands waving outward from mouth',
      locPt: 'Boca', locEn: 'Mouth'
    }),
    s('PORTUGUES', 'idiomas', 'Português', 'Portuguese', '🇧🇷', {
      f: ['ext', 'ext', 'bent', 'curled', 'curled'], loc: 'chin', motion: 'forward',
      hsPt: 'Mão em P saindo suavemente próximo à boca/queixo', hsEn: 'P-hand moving forward near mouth/chin',
      locPt: 'Queixo', locEn: 'Chin'
    }),
    s('INGLES', 'idiomas', 'Inglês', 'English', '🇬🇧', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'shake', face: 'happy',
      hsPt: 'Mãos entrelaçadas à frente com leve balanço lateral', hsEn: 'Clasped hands rocking gently side to side'
    }),
    s('ESPANHOL', 'idiomas', 'Espanhol', 'Spanish', '🇪🇸', {
      f: ['curled', 'bent', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'circle',
      hsPt: 'Indicador curvado girando próximo ao ombro/peito', hsEn: 'Curved index circling near shoulder/chest'
    }),
    s('ALEMAO', 'idiomas', 'Alemão', 'German', '🇩🇪', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'up',
      hsPt: 'Indicador esticado na lateral da testa apontando para cima', hsEn: 'Index extended at side of forehead pointing up',
      locPt: 'Testa', locEn: 'Forehead'
    }),
    s('FRANCES', 'idiomas', 'Francês', 'French', '🇫🇷', {
      "f": [
        "bent",
        "bent",
        "ext",
        "ext",
        "ext"
      ],
      "loc": "neutral",
      "motion": "twist",
      "pinch": true,
      "hsPt": "Indicador flexionado com polegar em contato lateral; três dedos estendidos",
      "hsEn": "Bent index with thumb in lateral contact; three fingers extended",
      "locPt": "À frente e ao lado do tronco",
      "locEn": "In front of and beside the torso",
      "movPt": "Girar suavemente o punho em trajeto curto",
      "movEn": "Gently rotate the wrist in a short path",
      "oriPt": "Palma para a frente, variando com o giro",
      "oriEn": "Palm forward, changing with rotation",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante de FRANCÊS conforme INES, cuja entrada descreve nacionalidade; o dicionário usa o mesmo vídeo de FRANÇA.",
      "regEn": "FRENCH variant follows INES, whose entry describes nationality; the dictionary uses the same video as FRANCE.",
      "palm": "front",
      "face": "neutral",
      "assessmentLimited": true
    }),

    // --- TRILHA 21: FUTEBOL & ESPORTES (12) ---
    s('COPA_DO_MUNDO', 'esportes', 'Copa do Mundo', 'World Cup', '🏆', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'up', face: 'happy',
      hsPt: 'Duas mãos erguendo a taça triunfante para o alto', hsEn: 'Both hands lifting championship trophy upward'
    }),
    s('OLIMPIADAS', 'esportes', 'Olimpíadas', 'Olympics', '🏅', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'circle', face: 'happy',
      hsPt: 'Mãos em O entrelaçando os anéis olímpicos à frente', hsEn: 'O-hands interlocking Olympic rings in front'
    }),
    s('FLAMENGO', 'esportes', 'Flamengo', 'Flamengo', '❤️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'forward', face: 'happy',
      hsPt: 'Mão desenhando listras horizontais rubro-negras no peito', hsEn: 'Hand tracing horizontal stripes across chest',
      locPt: 'Peito', locEn: 'Chest'
    }),
    s('SAO_PAULO_FC', 'esportes', 'São Paulo FC', 'São Paulo FC', '🔴', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'forward',
      hsPt: 'Dedos desenhando faixas tricolores no centro do peito', hsEn: 'Fingers tracing tricolor stripes on chest',
      locPt: 'Peito', locEn: 'Chest'
    }),
    s('PALMEIRAS', 'esportes', 'Palmeiras', 'Palmeiras', '💚', {
      f: ['ext', 'ext', 'bent', 'curled', 'curled'], loc: 'chest', motion: 'tap', face: 'happy',
      hsPt: 'Mão em P tocando o lado esquerdo do peito (escudo)', hsEn: 'P-hand tapping left chest (crest)',
      locPt: 'Peito', locEn: 'Chest'
    }),
    s('CORINTHIANS', 'esportes', 'Corinthians', 'Corinthians', '🦅', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'arc',
      hsPt: 'Mãos cruzadas à frente do peito (remos e âncora)', hsEn: 'Hands crossed over chest (oars & anchor)'
    }),
    s('BOTAFOGO', 'esportes', 'Botafogo', 'Botafogo', '⭐', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open',
      hsPt: 'Mão abrindo os dedos como estrela solitária no peito', hsEn: 'Hand opening like lone star on chest'
    }),
    s('VASCO', 'esportes', 'Vasco', 'Vasco da Gama', '⚓', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down',
      hsPt: 'Mão deslizando na diagonal pelo peito (faixa vascaína)', hsEn: 'Hand sweeping diagonally across chest'
    }),
    s('GREMIO', 'esportes', 'Grêmio', 'Grêmio', '💙', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'forward',
      hsPt: 'Mão traçando listras horizontais tricolores no peito', hsEn: 'Hand tracing horizontal stripes across chest'
    }),
    s('INTERNACIONAL', 'esportes', 'Internacional', 'Internacional', '🇦🇹', {
      f: ['ext', 'curled', 'curled', 'curled', 'ext'], loc: 'chest', motion: 'tap',
      hsPt: 'Mão em I tocando o lado do coração no peito', hsEn: 'I-hand tapping heart side of chest'
    }),
    s('SANTOS', 'esportes', 'Santos', 'Santos FC', '🐳', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'arc',
      hsPt: 'Mão em S fazendo arco elegante sobre o peito', hsEn: 'S-hand curving gracefully over chest'
    }),
    s('FUTEBOL', 'esportes', 'Futebol / Gol', 'Soccer / Goal', '⚽', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'up', face: 'happy', spread: true,
      hsPt: 'Duas mãos abertas vibrando para o alto em grito de gol', hsEn: 'Both open hands cheering upward for a goal'
    }),

    // --- TRILHA 22: ANIMAIS (18) ---
    s('CACHORRO', 'animais', 'Cachorro', 'Dog', '🐶', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'forward', face: 'happy',
      hsPt: 'Mão curvada próxima à boca imitando focinho/latido', hsEn: 'Curved hand near mouth mimicking dog snout',
      locPt: 'Boca', locEn: 'Mouth'
    }),
    s('GATO', 'animais', 'Gato', 'Cat', '🐱', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'arc', face: 'happy',
      hsPt: 'Dedos saindo da lateral da boca desenhando bigodes de gato', hsEn: 'Fingers sweeping from mouth like cat whiskers',
      locPt: 'Bochecha', locEn: 'Cheek'
    }),
    s('CAVALO', 'animais', 'Cavalo', 'Horse', '🐴', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'forehead', motion: 'tap', face: 'happy',
      hsPt: 'Mão na lateral da testa dobrando dedos como orelha', hsEn: 'Hand at temple bending fingers like horse ear',
      locPt: 'Lateral da testa', locEn: 'Side of forehead'
    }),
    s('PASSARINHO', 'animais', 'Passarinho', 'Bird', '🐦', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'tap', pinch: true,
      hsPt: 'Polegar e indicador abrindo e fechando como bico', hsEn: 'Thumb and index opening and closing like beak',
      locPt: 'Boca', locEn: 'Mouth'
    }),
    s('VACA', 'animais', 'Vaca', 'Cow', '🐄', {
      f: ['ext', 'curled', 'curled', 'curled', 'ext'], loc: 'forehead', motion: 'arc',
      hsPt: 'Mão em Y na lateral da testa girando como chifre', hsEn: 'Y-hand at forehead twisting like cow horn',
      locPt: 'Testa', locEn: 'Forehead'
    }),
    s('PORCO', 'animais', 'Porco', 'Pig', '🐷', {
      f: ['ext', 'ext', 'ext', 'curled', 'curled'], loc: 'chin', motion: 'up',
      hsPt: 'Dorso dos dedos sob o queixo/nariz levantando de leve', hsEn: 'Back of fingers under chin lifting lightly',
      locPt: 'Queixo', locEn: 'Chin'
    }),
    s('LEAO', 'animais', 'Leão', 'Lion', '🦁', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'arc', face: 'happy',
      hsPt: 'Mãos em garra desenhando a juba ao redor da cabeça', hsEn: 'Claw hands framing lion mane around head'
    }),
    s('ONCA', 'animais', 'Onça', 'Jaguar', '🐆', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'tap',
      hsPt: 'Mão em garra marcando as pintas no rosto e no braço', hsEn: 'Claw hand dotting jaguar spots on face and arm'
    }),
    s('ELEFANTE', 'animais', 'Elefante', 'Elephant', '🐘', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'down',
      hsPt: 'Mão saindo do nariz em grande arco ondulado (tromba)', hsEn: 'Hand sweeping from nose in long trunk curve'
    }),
    s('GIRAFA', 'animais', 'Girafa', 'Giraffe', '🦒', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'up', face: 'happy',
      hsPt: 'Mão em C subindo pelo pescoço até acima da cabeça', hsEn: 'C-hand rising up neck high above head'
    }),
    s('URSO', 'animais', 'Urso', 'Bear', '🐻', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'arc',
      hsPt: 'Mãos em garra cruzadas sobre o peito em abraço de urso', hsEn: 'Claw hands crossed on chest in bear hug'
    }),
    s('CANGURU', 'animais', 'Canguru', 'Kangaroo', '🦘', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'forward',
      hsPt: 'Mãos dobradas junto ao peito saltando para frente', hsEn: 'Bent hands at chest hopping forward'
    }),
    s('COBRA', 'animais', 'Cobra', 'Snake', '🐍', {
      f: ['curled', 'bent', 'bent', 'curled', 'curled'], motion: 'wave',
      hsPt: 'Indicador e médio curvados avançando em zigue-zague', hsEn: 'Curved index and middle slithering forward'
    }),
    s('PEIXE', 'animais', 'Peixe', 'Fish', '🐟', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'wave', palm: 'in',
      hsPt: 'Mão plana vertical ondulando como peixe nadando', hsEn: 'Flat vertical hand swimming like a fish'
    }),
    s('BALEIA', 'animais', 'Baleia', 'Whale', '🐋', {
      f: ['ext', 'curled', 'curled', 'curled', 'ext'], motion: 'arc', face: 'happy',
      hsPt: 'Mão em Y fazendo grande arco de mergulho (cauda)', hsEn: 'Y-hand arching like diving whale tail'
    }),
    s('CARANGUEJO', 'animais', 'Caranguejo', 'Crab', '🦀', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Dedos abrindo e fechando dos dois lados como pinças', hsEn: 'Fingers snapping open and shut like crab claws'
    }),
    s('TUBARAO', 'animais', 'Tubarão', 'Shark', '🦈', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'forward',
      hsPt: 'Mão plana sobre a cabeça avançando (barbatana dorsal)', hsEn: 'Flat hand atop head gliding forward (dorsal fin)'
    }),
    s('TARTARUGA', 'animais', 'Tartaruga', 'Turtle', '🐢', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'nod', assessmentLimited: true, face: 'happy',
      hsPt: 'Mão dominante fechada, polegar exposto; a outra mão cobre suavemente o alto do punho, como um casco. Ambas vazias.',
      hsEn: 'Dominant hand closed with thumb exposed; the other hand gently covers the top of the fist like a shell. Both hands empty.',
      movPt: 'Pequeno movimento do polegar exposto; a mão de cobertura permanece apoiada.',
      movEn: 'Small movement of the exposed thumb; the covering hand stays in place.',
      oriPt: 'Punho dominante de lado; palma da mão de cobertura para baixo.',
      oriEn: 'Dominant fist sideways; covering palm facing down.',
      regPt: 'Representação didática de uma variante; confirme a execução com a comunidade surda local.',
      regEn: 'Teaching illustration of a variant; confirm the execution with the local Deaf community.'
    }),

    // --- TRILHA 23: INSETOS & ARACNÍDEOS (6) ---
    s('ESCORPIAO', 'insetos', 'Escorpião', 'Scorpion', '🦂', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'arc',
      hsPt: 'Braço arqueado por cima com indicador em ferrão', hsEn: 'Arm arched overhead with hooked stinger finger'
    }),
    s('BARATA', 'insetos', 'Barata', 'Cockroach', '🪳', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'forward',
      hsPt: 'Dedos mexendo rápido para frente com antenas', hsEn: 'Fingers scurrying forward with antennae'
    }),
    s('MOSQUITO', 'insetos', 'Mosquito / Pernilongo', 'Mosquito', '🦟', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'down', pinch: true,
      hsPt: 'Dedos em bico fino pousando suavemente no antebraço', hsEn: 'Pinched fingers landing gently on forearm',
      locPt: "Antebraço da mão de apoio.",
      locEn: "Supporting forearm."
    }),
    s('ARANHA', 'insetos', 'Aranha', 'Spider', '🕷️', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'forward',
      hsPt: 'Duas mãos com dedos curvados caminhando como aranha', hsEn: 'Both hands with curved fingers walking forward like spider legs'
    }),
    s('FORMIGA', 'insetos', 'Formiga', 'Ant', '🐜', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'forward', pinch: true,
      hsPt: 'Pinça pequena caminhando em passos sobre o braço', hsEn: 'Small pinch walking in tiny steps along arm'
    }),
    s('ABELHA', 'insetos', 'Abelha', 'Bee', '🐝', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'wave', face: 'happy',
      hsPt: 'Pinça tocando a bochecha e saindo em voo zumbindo', hsEn: 'Pinch tapping cheek then buzzing away'
    }),

    // --- TRILHA 24: SAÚDE & SINTOMAS (+8 em 'saude') ---
    s('PANDEMIA', 'saude', 'Pandemia', 'Pandemic', '😷', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'negation',
      hsPt: 'Duas mãos abertas se espalhando em círculo amplo', hsEn: 'Both open hands spreading wide in a circle'
    }),
    s('GRIPE', 'saude', 'Gripe', 'Flu / Cold', '🤧', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'forward',
      hsPt: 'Dedos beliscando suavemente o nariz para frente', hsEn: 'Fingers gently pinching nose outward'
    }),
    s('FEBRE', 'saude', 'Febre', 'Fever', '🤒', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'tap',
      hsPt: 'Dorso da mão na testa verificando temperatura', hsEn: 'Back of hand on forehead checking fever'
    }),
    s('SINUSITE', 'saude', 'Sinusite', 'Sinusitis', '😣', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'tap', face: 'negation',
      hsPt: 'Indicadores tocando ao redor do nariz e maçãs do rosto', hsEn: 'Index fingers pressing around nose and cheeks'
    }),
    s('DOR_DE_CABECA', 'saude', 'Dor de Cabeça', 'Headache', '🤕', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'tap', face: 'negation',
      hsPt: 'Indicadores pulsando suavemente nas duas têmporas', hsEn: 'Index fingers throbbing gently at both temples'
    }),
    s('TORCICOLO', 'saude', 'Torcicolo', 'Stiff Neck', '😖', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'down', face: 'negation',
      hsPt: 'Cabeça inclinada, com a mão apoiada na lateral do pescoço.', hsEn: 'Head tilted, with the hand resting against the side of the neck.',
      locPt: 'Lateral do pescoço.', locEn: 'Side of the neck.'
    }),
    s('DOENTE', 'saude', 'Doente', 'Sick', '🤒', {
      "f": [
        "bent",
        "ext",
        "ext",
        "ext",
        "ext"
      ],
      "loc": "chest",
      "motion": "tap",
      "hsPt": "Mão ativa aberta sobre o dorso da outra mão, relaxada e pendente",
      "hsEn": "Open active hand over the back of the other relaxed, drooping hand",
      "locPt": "À frente do peito",
      "locEn": "In front of the chest",
      "movPt": "Tocar o dorso da mão passiva e manter postura recolhida",
      "movEn": "Touch the back of the passive hand and hold a slightly drawn-in posture",
      "oriPt": "Mão ativa com palma para baixo; passiva relaxada",
      "oriEn": "Active palm downward; passive hand relaxed",
      "expPt": "Expressão abatida e cabeça levemente inclinada",
      "expEn": "Downcast expression and slightly tilted head",
      "regPt": "Variante ilustrada conforme INES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES; the text describes the sequence and the image shows a key frame.",
      "palm": "down",
      "face": "sad",
      "assessmentLimited": true
    }),
    s('SAUDAVEL', 'saude', 'Saudável', 'Healthy', '💪', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'tap', face: 'happy',
      hsPt: 'Punhos batendo com energia e sorriso no peito', hsEn: 'Fists tapping chest with energy and smile'
    }),

    // --- TRILHA 25: MATEMÁTICA & MEDIDAS (4) ---
    s('METADE', 'matematica', 'Metade', 'Half', '🌗', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', palm: 'in',
      hsPt: 'Mão vertical cortando a palma esquerda ao meio', hsEn: 'Vertical hand slicing flat left palm in half'
    }),
    s('INTEIRO', 'matematica', 'Inteiro', 'Whole', '🌕', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'circle',
      hsPt: 'Duas mãos contornando um círculo completo e inteiro', hsEn: 'Both hands tracing a complete whole circle'
    }),
    s('DOBRO', 'matematica', 'Dobro', 'Double', '✖️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'arc',
      hsPt: 'Mão em 2 girando e expandindo para frente', hsEn: 'Number 2 hand arcing and expanding forward'
    }),
    s('TRIPLO', 'matematica', 'Triplo', 'Triple', '3️⃣', {
      f: ['curled', 'ext', 'ext', 'ext', 'curled'], motion: 'arc',
      hsPt: 'Mão em 3 girando e expandindo para frente', hsEn: 'Number 3 hand arcing and expanding forward'
    }),

    // --- TRILHA 26: ASTRONOMIA & NATUREZA (12) ---
    s('LUA', 'universo', 'Lua', 'Moon', '🌙', {
      f: ['ext', 'bent', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'arc', face: 'happy',
      hsPt: 'Polegar e indicador em meia-lua erguidos no alto', hsEn: 'Thumb and index forming crescent moon high up'
    }),
    s('SOL', 'universo', 'Sol', 'Sun', '☀️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', face: 'happy', spread: true,
      hsPt: 'Mão no alto abrindo dedos em raios brilhantes', hsEn: 'Hand overhead opening fingers like sunbeams'
    }),
    s('TERRA', 'universo', 'Planeta Terra', 'Planet Earth', '🌍', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'circle',
      hsPt: "Com as mãos vazias em C, simule apoiar e girar um globo.", hsEn: "With empty C-shaped hands, mime supporting and rotating a globe."
    }),
    s('MARTE', 'universo', 'Marte', 'Mars', '🔴', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'circle',
      hsPt: 'Mão em M contornando planeta circular no alto', hsEn: 'M-hand circling planet high up'
    }),
    s('SATURNO', 'universo', 'Saturno', 'Saturn', '🪐', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'circle',
      hsPt: 'Punho como esfera e indicador desenhando anéis ao redor', hsEn: 'Fist as planet with index tracing rings around'
    }),
    s('UNIVERSO', 'universo', 'Universo', 'Universe', '🌌', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', spread: true,
      hsPt: 'Duas mãos abrindo-se em grande arco cósmico infinito', hsEn: 'Both hands opening wide in cosmic arc'
    }),
    s('MICROBIOS', 'universo', 'Micróbios', 'Microbes', '🦠', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'shake', pinch: true,
      hsPt: 'Polegar e indicador bem próximos vibrando (minúsculo)', hsEn: 'Thumb and index close together vibrating (tiny)'
    }),
    s('BACTERIAS', 'universo', 'Bactérias', 'Bacteria', '🧫', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open',
      hsPt: 'Dedos se espalhando sobre a palma esquerda', hsEn: 'Fingers spreading across left palm'
    }),
    s('MUSGO', 'universo', 'Musgo', 'Moss', '🌿', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'arc',
      hsPt: 'Mão tocando superfície fofa sobre o punho esquerdo', hsEn: 'Hand brushing soft surface over left fist'
    }),
    s('ARVORE', 'universo', 'Árvore', 'Tree', '🌳', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'circle', face: 'happy', spread: true,
      hsPt: 'Cotovelo apoiado na palma com mão aberta girando (copa)', hsEn: 'Elbow resting on palm while open hand rotates (canopy)'
    }),
    s('ARBUSTO', 'universo', 'Arbusto', 'Bush / Shrub', '🪴', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'arc',
      hsPt: 'Mãos desenhando moita baixa arredondada à frente', hsEn: 'Hands shaping low rounded bush in front'
    }),
    s('FLOR', 'universo', 'Flor', 'Flower', '🌸', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'tap', face: 'happy', pinch: true,
      hsPt: 'Dedos em botão cheirando suavemente nos dois lados do nariz', hsEn: 'Bud-shaped fingers smelling gently beside nose'
    }),

    // --- TRILHA 27: PRAIA & LAZER (6) ---
    s('PRAIA', 'praia', 'Praia', 'Beach', '🏖️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'wave', face: 'happy',
      hsPt: 'Duas mãos abertas fazendo ondas suaves com sorriso', hsEn: 'Both open hands making gentle waves with smile'
    }),
    s('PISCINA', 'praia', 'Piscina', 'Swimming Pool', '🏊', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'circle',
      hsPt: 'Dedos desenhando retângulo da piscina à frente', hsEn: 'Fingers outlining rectangular pool in front'
    }),
    s('MAR', 'praia', 'Mar / Oceano', 'Sea / Ocean', '🌊', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'wave',
      hsPt: 'Mãos lado a lado fazendo ondas largas e contínuas', hsEn: 'Hands side by side making wide ocean waves'
    }),
    s('MERGULHAR', 'praia', 'Mergulhar', 'Dive', '🤿', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down',
      hsPt: 'Palmas unidas em ponta mergulhando para baixo', hsEn: 'Pressed palms diving smoothly downward'
    }),
    s('NADAR', 'praia', 'Nadar', 'Swim', '🏊‍♀️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Braços fazendo braçada de nado peito à frente', hsEn: 'Arms sweeping forward in breaststroke'
    }),
    s('SURFAR', 'praia', 'Surfar', 'Surf', '🏄', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'wave',
      hsPt: 'Indicador e médio equilibrando sobre palma (prancha)', hsEn: 'Index and middle balancing on palm (surfboard)'
    }),

    // --- TRILHA 28: TV, STREAMING & COMPRAS (6) ---
    s('NOVELA', 'midia_compras', 'Novela', 'Soap Opera', '🎭', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'alternate', face: 'happy',
      hsPt: 'Mãos alternando com expressão envolvida de capítulos', hsEn: 'Hands alternating with dramatic story expression'
    }),
    s('SERIADO', 'midia_compras', 'Seriado / Série', 'TV Series', '📺', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'forward',
      hsPt: 'Mão em S marcando episódios em sequência no ar', hsEn: 'S-hand stepping horizontally across episodes'
    }),
    s('TELEJORNAL', 'midia_compras', 'Telejornal', 'TV News', '📰', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Mãos abrindo jornal/tela com postura informativa', hsEn: 'Hands opening news screen with anchor posture'
    }),
    s('NETFLIX', 'midia_compras', 'Netflix', 'Netflix', '🎬', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Mão em N deslizando à frente da tela imaginária', hsEn: 'N-hand sliding down in front of screen'
    }),
    s('MERCADO_LIVRE', 'midia_compras', 'Mercado Livre', 'Mercado Livre', '🤝', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'tap', face: 'happy',
      hsPt: 'Duas mãos em aperto de mão simpático no centro', hsEn: 'Both hands shaking warmly at center'
    }),
    s('SHOPEE', 'midia_compras', 'Shopee', 'Shopee', '🛍️', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: "Com a mão vazia em S, simule segurar a alça de uma sacola.", hsEn: "With an empty S-shaped hand, mime holding a shopping bag handle."
    }),
    s('ECOMMERCE', 'midia_compras', 'E-commerce / Loja Online', 'E-commerce / Online Shop', '🛒', {
      "f": [
        "ext",
        "ext",
        "curled",
        "curled",
        "curled"
      ],
      "motion": "tap",
      "face": "happy",
      "hsPt": "Ilustração em revisão: realização do sinal ainda não confirmada.",
      "hsEn": "Illustration under review: sign production has not yet been confirmed.",
      "assessmentLimited": true,
      "regPt": "O gesto ilustrado para e-commerce ainda não tem referência linguística confirmada.",
      "regEn": "The illustrated e-commerce gesture does not yet have a confirmed linguistic reference.",
      "movPt": "Na ilustração, o indicador toca a palma vertical da outra mão",
      "movEn": "In the illustration, the index touches the vertical palm of the other hand",
      "oriPt": "Na ilustração, a palma passiva fica vertical e o indicador ativo aponta para ela",
      "oriEn": "In the illustration, the passive palm is vertical and the active index points toward it"
    }),

    // --- TRILHA 27: COMÉRCIO & CELEBRAÇÕES (5) ---
    s('LAVANDERIA', 'cotidiano_festas', 'Lavanderia', 'Laundry', '🧺', {
      "f": [
        "curled",
        "curled",
        "curled",
        "curled",
        "curled"
      ],
      "motion": "oscillate",
      "face": "neutral",
      "hsPt": "Duas mãos fechadas próximas uma da outra",
      "hsEn": "Both hands closed and close together",
      "locPt": "À frente do peito",
      "locEn": "In front of the chest",
      "movPt": "Esfregar as mãos fechadas em movimentos curtos alternados",
      "movEn": "Rub the closed hands in short alternating movements",
      "oriPt": "Palmas voltadas uma para a outra",
      "oriEn": "Palms facing each other",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Ação LAVAR ROUPA conforme INES, usada como referência da ilustração; o substantivo LAVANDERIA não foi encontrado no índice consultado.",
      "regEn": "WASH CLOTHES action follows INES and informs the illustration; the noun LAUNDRY was not found in the consulted index.",
      "loc": "chest",
      "palm": "side",
      "assessmentLimited": true
    }),
    s('TABACARIA', 'cotidiano_festas', 'Tabacaria', 'Smoke Shop', '💨', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chin', motion: 'forward',
      hsPt: 'Indicador e médio em V próximos à boca afastando de leve', hsEn: 'V-fingers near mouth moving gently outward',
      locPt: 'Boca', locEn: 'Mouth'
    }),
    s('CHURRASCO', 'cotidiano_festas', 'Churrasco', 'Barbecue', '🍖', {
      "f": [
        "curled",
        "ext",
        "curled",
        "curled",
        "curled"
      ],
      "motion": "twist",
      "face": "neutral",
      "hsPt": "Duas mãos com indicadores estendidos e demais dedos recolhidos",
      "hsEn": "Both hands with index fingers extended and remaining fingers folded",
      "locPt": "À frente do peito",
      "locEn": "In front of the chest",
      "movPt": "Cruzar as mãos à frente e separá-las com rotação dos punhos; o quadro mostra os indicadores cruzados",
      "movEn": "Cross the hands in front and separate them while rotating the wrists; the frame shows the crossed index fingers",
      "oriPt": "Palmas voltadas uma para a outra",
      "oriEn": "Palms facing each other",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme INES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES; the text describes the sequence and the image shows a key frame.",
      "loc": "chest",
      "palm": "side",
      "assessmentLimited": true
    }),
    s('FESTA', 'cotidiano_festas', 'Festa', 'Party', '🎉', {
      "f": [
        "ext",
        "curled",
        "curled",
        "curled",
        "ext"
      ],
      "motion": "twist",
      "face": "happy",
      "spread": true,
      "hsPt": "Duas mãos em Y, com polegares e mínimos estendidos",
      "hsEn": "Both hands in Y, thumbs and pinkies extended",
      "locPt": "Diante dos ombros",
      "locEn": "In front of the shoulders",
      "movPt": "Fazer movimentos curtos com os punhos próximos aos ombros",
      "movEn": "Make short wrist movements near the shoulders",
      "oriPt": "Palma para o corpo",
      "oriEn": "Palm toward the body",
      "expPt": "Sorriso leve durante o movimento",
      "expEn": "Light smile during the movement",
      "regPt": "Variante ilustrada conforme INES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES; the text describes the sequence and the image shows a key frame.",
      "loc": "chest",
      "palm": "in",
      "assessmentLimited": true
    }),
    s('ANIVERSARIO', 'cotidiano_festas', 'Aniversário', 'Birthday', '🎂', {
      "f": [
        "ext",
        "curled",
        "curled",
        "curled",
        "ext"
      ],
      "motion": "twist",
      "face": "happy",
      "hsPt": "Duas mãos em Y: polegares e mínimos estendidos, demais dedos recolhidos",
      "hsEn": "Both hands in Y: thumbs and pinkies extended, other fingers folded",
      "locPt": "Diante dos ombros",
      "locEn": "In front of the shoulders",
      "movPt": "Girar os punhos em movimentos curtos, mantendo as duas mãos próximas aos ombros",
      "movEn": "Rotate the wrists in short movements with both hands near the shoulders",
      "oriPt": "Palma para o corpo",
      "oriEn": "Palm toward the body",
      "expPt": "Sorriso leve durante o movimento",
      "expEn": "Light smile during the movement",
      "regPt": "Variante ilustrada conforme INES, ANIVERSÁRIO1; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES, ANIVERSÁRIO1; the text describes the sequence and the image shows a key frame.",
      "loc": "chest",
      "palm": "in",
      "assessmentLimited": true
    }),

    // --- TRILHA 28: CULTURA SURDA & LIBRAS (12) ---
    s('SURDO', 'cultura_surda', 'Surdo', 'Deaf', '🤟', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'arc', face: 'happy',
      hsPt: 'Indicador tocando a orelha e depois a boca com orgulho', hsEn: 'Index touching ear then mouth with pride',
      locPt: 'Orelha / Boca', locEn: 'Ear / Mouth'
    }),
    s('OUVINTE', 'cultura_surda', 'Ouvinte', 'Hearing Person', '👂', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'tap',
      hsPt: 'Mão em concha atrás da orelha captando som', hsEn: 'Cupped hand behind ear catching sound',
      locPt: 'Orelha', locEn: 'Ear'
    }),
    s('INTERPRETE', 'cultura_surda', 'Intérprete de Libras', 'Libras Interpreter', '🗣️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'alternate', face: 'happy',
      hsPt: 'Mãos alternando em tradução clara à frente do peito', hsEn: 'Hands alternating in clear translation at chest'
    }),
    s('SINAL_PROPRIO', 'cultura_surda', 'Sinal Próprio', 'Name Sign', '✨', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'arc', face: 'happy',
      hsPt: 'Sinal de batismo pessoal junto ao rosto/peito', hsEn: 'Personal name sign beside face/chest'
    }),
    s('COMUNIDADE_SURDA', 'cultura_surda', 'Comunidade Surda', 'Deaf Community', '🤝', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'circle', face: 'happy',
      hsPt: 'Mãos em círculo acolhedor unindo pessoas', hsEn: 'Hands circling warmly uniting people'
    }),
    s('ACESSIBILIDADE', 'cultura_surda', 'Acessibilidade', 'Accessibility', '♿', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'forward', face: 'happy',
      hsPt: 'Mão abrindo passagem acolhedora sobre a palma', hsEn: 'Hand opening welcoming path over palm'
    }),
    s('LIBRAS', 'cultura_surda', 'Libras', 'Libras (Brazilian Sign Language)', '🤟', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'circle', face: 'happy', spread: true,
      hsPt: 'Mãos abertas girando alternadas à frente do peito', hsEn: 'Open hands circling alternately in front of chest'
    }),
    s('DATILOLOGIA', 'cultura_surda', 'Datilologia / Soletrar', 'Fingerspelling', '🔤', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'forward',
      hsPt: 'Mão articulando letras em sequência no ar', hsEn: 'Hand articulating letters sequentially in air'
    }),
    s('APRENDER', 'cultura_surda', 'Aprender', 'Learn', '📚', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'tap',
      hsPt: 'Mão fechando os dedos sobre a testa (absorver)', hsEn: 'Hand closing fingers at forehead (absorbing)',
      locPt: 'Testa', locEn: 'Forehead'
    }),
    s('ENSINAR', 'cultura_surda', 'Ensinar', 'Teach', '👩‍🏫', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'forward', face: 'happy',
      hsPt: 'Mãos partindo da testa levando conhecimento à frente', hsEn: 'Hands moving from forehead sharing knowledge forward'
    }),
    s('REPETIR', 'cultura_surda', 'Repetir / De Novo', 'Repeat / Again', '🔁', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'arc',
      hsPt: 'Mão curvada girando em arco sobre a palma esquerda', hsEn: 'Curved hand arcing onto left palm'
    }),
    s('DEVAGAR', 'cultura_surda', 'Devagar', 'Slowly', '🐢', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'forward',
      hsPt: 'Mão deslizando suavemente sobre o dorso da outra', hsEn: 'Hand gliding slowly over back of other hand'
    }),

    // --- TRILHA 29: CRIANÇAS & ROTINA (12) ---
    s('BRINCAR', 'criancas', 'Brincar', 'Play', '🎈', {
      f: ['ext', 'curled', 'curled', 'curled', 'ext'], motion: 'shake', face: 'happy',
      hsPt: 'Duas mãos em Y vibrando alegremente para os lados', hsEn: 'Both Y-hands shaking joyfully sideways'
    }),
    s('BRINQUEDO', 'criancas', 'Brinquedo', 'Toy', '🧸', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'shake', face: 'happy', spread: true,
      hsPt: 'Mãos abertas sacudindo com alegria à frente', hsEn: 'Open hands shaking happily in front'
    }),
    s('BOLA', 'criancas', 'Bola', 'Ball', '⚽', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'circle', face: 'happy',
      hsPt: 'Mãos curvadas contornando uma bola redonda', hsEn: 'Curved hands shaping a round ball'
    }),
    s('BONECA', 'criancas', 'Boneca', 'Doll', '🪆', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'arc', face: 'happy',
      hsPt: 'Braços embalando suavemente uma boneca', hsEn: 'Arms cradling a doll gently'
    }),
    s('BICICLETA', 'criancas', 'Bicicleta', 'Bicycle', '🚲', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'circle', face: 'happy',
      hsPt: 'Punhos pedalando em círculos alternados', hsEn: 'Fists pedaling in alternating circles'
    }),
    s('DESENHAR', 'criancas', 'Desenhar', 'Draw', '🎨', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Indicador desenhando traços sobre a palma esquerda', hsEn: 'Index drawing lines on left palm'
    }),
    s('PARQUE', 'criancas', 'Parque', 'Park', '🌳', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy', spread: true,
      hsPt: 'Mãos abrindo mostrando espaço amplo e verde', hsEn: 'Hands opening showing wide green park'
    }),
    s('ESCORREGADOR', 'criancas', 'Escorregador', 'Slide', '🛝', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', face: 'happy',
      hsPt: 'Mão deslizando em diagonal sobre o braço inclinado', hsEn: 'Hand sliding diagonally down inclined arm'
    }),
    s('BALANCO', 'criancas', 'Balanço', 'Swing', '🪢', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: "Com as mãos vazias, simule segurar cordas e balance para a frente e para trás.", hsEn: "With empty hands, mime holding ropes and sway back and forth."
    }),
    s('BANHO', 'criancas', 'Banho', 'Bath / Shower', '🚿', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'down', face: 'happy',
      hsPt: 'Punhos passando suavemente pelo corpo como lavando', hsEn: 'Fists washing smoothly down chest'
    }),
    s('ESCOVAR_DENTES', 'criancas', 'Escovar os Dentes', 'Brush Teeth', '🪥', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'shake', face: 'happy',
      hsPt: 'Indicador passando na horizontal à frente dos dentes', hsEn: 'Index brushing horizontally across teeth',
      locPt: 'Boca', locEn: 'Mouth'
    }),
    s('DORMIR', 'criancas', 'Dormir', 'Sleep', '😴', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'tap',
      hsPt: 'Cabeça apoiada suavemente nas palmas unidas', hsEn: 'Head resting gently on pressed palms'
    }),

    // --- TRILHA 30: JOVENS & REDES (12) ---
    s('MUSICA', 'jovens_digital', 'Música', 'Music', '🎵', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'wave', face: 'happy',
      hsPt: 'Mão regendo suavemente ao lado do rosto', hsEn: 'Hand conducting gently beside face'
    }),
    s('DANCAR', 'jovens_digital', 'Dançar', 'Dance', '💃', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'wave', face: 'happy', spread: true,
      hsPt: 'Mãos abertas balançando em ritmo animado', hsEn: 'Open hands swaying in lively rhythm'
    }),
    s('VIDEOGAME', 'jovens_digital', 'Videogame', 'Video Game', '🎮', {
      "f": [
        "curled",
        "curled",
        "curled",
        "curled",
        "curled"
      ],
      "motion": "flutter",
      "face": "neutral",
      "hsPt": "Duas mãos fechadas próximas, com polegares livres e ativos",
      "hsEn": "Both hands closed and close together, with thumbs free and active",
      "locPt": "À frente do peito",
      "locEn": "In front of the chest",
      "movPt": "Mover os polegares como ao acionar botões, sem objeto nas mãos",
      "movEn": "Move the thumbs as if pressing buttons, with empty hands",
      "oriPt": "Palmas voltadas para o corpo e ligeiramente para cima",
      "oriEn": "Palms toward the body and slightly upward",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme INES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES; the text describes the sequence and the image shows a key frame.",
      "loc": "chest",
      "palm": "in",
      "assessmentLimited": true
    }),
    s('CINEMA', 'jovens_digital', 'Cinema / Filme', 'Cinema / Movie', '🎬', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'shake', face: 'happy',
      hsPt: 'Mão aberta vibrando de leve à frente da palma', hsEn: 'Open hand vibrating lightly before palm'
    }),
    s('NAMORAR', 'jovens_digital', 'Namorar', 'Date / Romance', '💑', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'tap', face: 'happy',
      hsPt: 'Mãos unidas pelos dedos com expressão carinhosa', hsEn: 'Hands joined together with affectionate smile'
    }),
    s('AMIZADE', 'jovens_digital', 'Amizade', 'Friendship', '🫂', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'shake', face: 'happy',
      hsPt: 'Mãos entrelaçadas balançando juntas com carinho', hsEn: 'Clasped hands rocking together warmly'
    }),
    s('FOTO', 'jovens_digital', 'Foto / Selfie', 'Photo / Selfie', '🤳', {
      "f": [
        "any",
        "any",
        "any",
        "any",
        "any"
      ],
      "loc": "face",
      "motion": "tap",
      "face": "neutral",
      "hsPt": "Duas mãos com polegares horizontais e indicadores dobrados, formando enquadramento vazio",
      "hsEn": "Both hands with horizontal thumbs and bent index fingers, forming an empty frame",
      "locPt": "Diante dos olhos e do rosto",
      "locEn": "In front of the eyes and face",
      "movPt": "Aproximar as mãos do rosto formando enquadramento e fazer o pequeno movimento observado",
      "movEn": "Bring both hands before the face to form a frame and make the small observed movement",
      "oriPt": "Palmas para o rosto; polegares orientados ao centro",
      "oriEn": "Palms toward the face; thumbs toward the center",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante de FOTOGRAFAR1 conforme INES, escolhida para ilustrar a ação de fotografar; sem câmera física.",
      "regEn": "INES PHOTOGRAPH1 variant selected to illustrate taking a photograph; no physical camera.",
      "palm": "in",
      "assessmentLimited": true
    }),
    s('VIDEO', 'jovens_digital', 'Vídeo', 'Video', '📹', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'circle', face: 'happy',
      hsPt: 'Mão em V em movimento circular de filmagem', hsEn: 'V-hand circling like filming camera'
    }),
    s('MENSAGEM', 'jovens_digital', 'Mensagem', 'Message', '📩', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'forward', face: 'happy',
      hsPt: 'Polegar enviando mensagem da palma para frente', hsEn: 'Thumb sending message forward from palm'
    }),
    s('SEGUIR', 'jovens_digital', 'Seguir', 'Follow', '➕', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'forward', face: 'happy',
      hsPt: 'Duas mãos com uma seguindo logo atrás da outra', hsEn: 'Two hands with one following behind the other'
    }),
    s('CURTIR', 'jovens_digital', 'Curtir / Like', 'Like', '👍', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: 'Polegar esticado para cima com sorriso positivo', hsEn: 'Thumb up with cheerful smile'
    }),
    s('COMPARTILHAR', 'jovens_digital', 'Compartilhar', 'Share', '🔗', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open',
      hsPt: 'Mão espalhando da palma para os lados', hsEn: 'Hand spreading outward from palm'
    }),

    // --- TRILHA 31: TRABALHO & FINANÇAS (12) ---
    s('DINHEIRO', 'trabalho_financas', 'Dinheiro', 'Money', '💵', {
      f: ['ext', 'bent', 'bent', 'curled', 'curled'], motion: 'tap', pinch: true, face: 'happy',
      hsPt: 'Dedos esfregando suavemente como contando notas', hsEn: 'Fingers rubbing gently as if counting bills'
    }),
    s('PIX_PAGAR', 'trabalho_financas', 'Pix / Pagar', 'Pix / Pay', '💸', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'forward',
      hsPt: 'Mão deslizando rápido da palma esquerda para frente', hsEn: 'Hand sliding swiftly forward from left palm'
    }),
    s('CARO', 'trabalho_financas', 'Caro', 'Expensive', '📈', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'up',
      hsPt: 'Mão subindo alto indicando valor elevado', hsEn: 'Hand rising high indicating steep price'
    }),
    s('BARATO', 'trabalho_financas', 'Barato', 'Cheap / Affordable', '🏷️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', face: 'happy',
      hsPt: 'Mão descendo suavemente perto da palma', hsEn: 'Hand dipping gently near palm'
    }),
    s('BANCO', 'trabalho_financas', 'Banco', 'Bank', '🏦', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'up',
      hsPt: 'Duas mãos desenhando colunas seguras de banco', hsEn: 'Both hands outlining sturdy bank columns'
    }),
    s('CARTAO', 'trabalho_financas', 'Cartão', 'Card', '💳', {
      "f": [
        "bent",
        "bent",
        "bent",
        "bent",
        "bent"
      ],
      "motion": "twist",
      "hsPt": "Mão em pinça aberta entre polegar e indicador dobrado; demais dedos recolhidos",
      "hsEn": "Open pinch between thumb and bent index; remaining fingers folded",
      "locPt": "Ao lado do rosto e à frente do ombro",
      "locEn": "Beside the face and in front of the shoulder",
      "movPt": "Girar a mão e orientá-la à frente em movimento curto",
      "movEn": "Rotate the hand and orient it forward in a short movement",
      "oriPt": "Palma lateral",
      "oriEn": "Palm sideways",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme INES, CARTÃO2 (cartão de crédito); o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES, CARTÃO2 (cartão de crédito); the text describes the sequence and the image shows a key frame.",
      "loc": "face",
      "palm": "side",
      "face": "neutral",
      "assessmentLimited": true
    }),
    s('EMPREGO', 'trabalho_financas', 'Emprego / Entrevista', 'Job / Interview', '👔', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'alternate',
      hsPt: 'Mãos em diálogo profissional frente a frente', hsEn: 'Hands in professional interview dialogue'
    }),
    s('REUNIAO', 'trabalho_financas', 'Reunião', 'Meeting', '👥', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'circle',
      hsPt: 'Duas mãos fechando os dedos em círculo (mesa)', hsEn: 'Both hands closing into meeting circle'
    }),
    s('CHEFE', 'trabalho_financas', 'Chefe', 'Boss / Manager', '🧑‍💼', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'tap',
      hsPt: 'Mão tocando a testa indicando liderança', hsEn: 'Hand tapping forehead indicating leadership'
    }),
    s('ESCRITORIO', 'trabalho_financas', 'Escritório', 'Office', '🏢', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open',
      hsPt: 'Mãos desenhando mesa e ambiente de escritório', hsEn: 'Hands outlining office desk and room'
    }),
    s('CONTRATO', 'trabalho_financas', 'Contrato', 'Contract', '📃', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'wave',
      hsPt: 'Mão assinando sobre a palma esquerda como papel', hsEn: 'Hand signing across flat left palm'
    }),
    s('APOSENTADORIA', 'trabalho_financas', 'Aposentadoria', 'Retirement', '🌴', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Mãos descansando calmas para os lados após jornada', hsEn: 'Hands resting calmly outward after career'
    }),

    // --- TRILHA 32: FAMÍLIA ESTENDIDA (+6 em 'familia') ---
    s('AVO_M', 'familia', 'Avô', 'Grandfather', '👴', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'down', face: 'happy',
      hsPt: 'Mão tocando suavemente o queixo com carinho', hsEn: 'Hand touching chin warmly',
      locPt: 'Queixo', locEn: 'Chin'
    }),
    s('AVO_F', 'familia', 'Avó', 'Grandmother', '👵', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'tap', face: 'happy',
      hsPt: 'Mão tocando suavemente a bochecha com doçura', hsEn: 'Hand touching cheek gently',
      locPt: 'Bochecha', locEn: 'Cheek'
    }),
    s('NETO', 'familia', 'Neto(a)', 'Grandchild', '👶', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chin', motion: 'down', face: 'happy',
      hsPt: 'Mão em N descendo do queixo para frente', hsEn: 'N-hand moving gently down from chin'
    }),
    s('TIO', 'familia', 'Tio(a)', 'Uncle / Aunt', '🧑', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'tap', face: 'happy',
      hsPt: 'Mão tocando a lateral da testa com sorriso familiar', hsEn: 'Hand tapping side of forehead warmly'
    }),
    s('PRIMO', 'familia', 'Primo(a)', 'Cousin', '🧑‍🤝‍🧑', {
      f: ['ext', 'ext', 'bent', 'curled', 'curled'], loc: 'chest', motion: 'tap', face: 'happy',
      hsPt: 'Mão em P tocando a lateral do peito/cintura', hsEn: 'P-hand tapping side of torso'
    }),
    s('IRMAO', 'familia', 'Irmão(ã)', 'Sibling', '👫', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Dois dedos indicadores lado a lado juntos à frente', hsEn: 'Two index fingers side by side in front'
    }),

    // --- TRILHA 33: IDOSOS & CUIDADOS (6) ---
    s('OCULOS', 'idosos_cuidados', 'Óculos', 'Glasses', '👓', {
      f: ['ext', 'bent', 'curled', 'curled', 'curled'], loc: 'face', motion: 'tap', face: 'happy',
      hsPt: 'Dedos em C ao redor dos olhos ajustando óculos', hsEn: 'C-fingers around eyes adjusting glasses',
      locPt: 'Olhos', locEn: 'Eyes'
    }),
    s('BENGALA', 'idosos_cuidados', 'Bengala', 'Cane', '🦯', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'down',
      hsPt: 'Mão apoiando bengala imaginária ao lado', hsEn: 'Hand resting on imaginary walking cane'
    }),
    s('CADEIRA_RODAS', 'idosos_cuidados', 'Cadeira de Rodas', 'Wheelchair', '♿', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'circle', face: 'happy',
      hsPt: 'Duas mãos girando rodas laterais para frente', hsEn: 'Both hands rolling side wheels forward'
    }),
    s('PRESSAO_ALTA', 'idosos_cuidados', 'Pressão Alta', 'High Blood Pressure', '🩺', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'tap',
      hsPt: 'Mão envolvendo o braço medindo pressão arterial', hsEn: 'Hand wrapping arm checking blood pressure'
    }),
    s('DIABETES', 'idosos_cuidados', 'Diabetes', 'Diabetes', '🩸', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'tap',
      hsPt: 'Indicador tocando a ponta do dedo (teste de glicemia)', hsEn: 'Index tapping fingertip (glucose check)'
    }),
    s('CUIDAR', 'idosos_cuidados', 'Cuidar / Carinho', 'Care / Tenderness', '💛', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'arc', face: 'happy',
      hsPt: 'Braços cruzados acolhendo com ternura no peito', hsEn: 'Arms crossed gently over chest with care'
    }),

    // --- TRILHA 34: PROFISSÕES (12) ---
    s('ENFERMEIRO', 'profissoes', 'Enfermeiro(a)', 'Nurse', '👩‍⚕️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'tap', face: 'happy',
      hsPt: 'Dedo desenhando cruz no peito/braço com sorriso', hsEn: 'Finger tracing cross on chest/arm warmly'
    }),
    s('DENTISTA', 'profissoes', 'Dentista', 'Dentist', '🦷', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'arc', face: 'happy',
      hsPt: 'Indicador apontando sorriso limpo junto à boca', hsEn: 'Index pointing toward bright smile'
    }),
    s('BOMBEIRO', 'profissoes', 'Bombeiro', 'Firefighter', '🧑‍🚒', {
      "f": [
        "bent",
        "ext",
        "ext",
        "ext",
        "ext"
      ],
      "loc": "forehead",
      "motion": "slide",
      "hsPt": "Mão ativa aberta, dedos juntos; outra mão em repouso",
      "hsEn": "Active hand open with fingers together; other hand resting",
      "locPt": "Sobre o topo da cabeça",
      "locEn": "Above the top of the head",
      "movPt": "Deslizar a mão da frente para trás sobre a cabeça, representando o capacete",
      "movEn": "Slide the hand from front to back over the head, representing the helmet",
      "oriPt": "Palma voltada para a cabeça",
      "oriEn": "Palm facing the head",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme INES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES; the text describes the sequence and the image shows a key frame.",
      "palm": "down",
      "face": "neutral",
      "assessmentLimited": true
    }),
    s('MOTORISTA', 'profissoes', 'Motorista', 'Driver', '🚌', {
      "f": [
        "curled",
        "curled",
        "curled",
        "curled",
        "curled"
      ],
      "motion": "twist",
      "face": "neutral",
      "hsPt": "Duas mãos fechadas e separadas, como ao segurar volante vazio",
      "hsEn": "Both hands closed and apart, as if holding an empty steering wheel",
      "locPt": "À frente do peito",
      "locEn": "In front of the chest",
      "movPt": "Girar as mãos como um volante; na sequência da referência, levar ambas às proximidades dos ombros",
      "movEn": "Turn the hands as a steering wheel; in the reference sequence, then bring both hands near the shoulders",
      "oriPt": "Palmas voltadas uma para a outra",
      "oriEn": "Palms facing each other",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme INES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES; the text describes the sequence and the image shows a key frame.",
      "loc": "chest",
      "palm": "side",
      "assessmentLimited": true
    }),
    s('COZINHEIRO', 'profissoes', 'Cozinheiro(a)', 'Chef / Cook', '👨‍🍳', {
      "f": [
        "curled",
        "curled",
        "curled",
        "curled",
        "curled"
      ],
      "motion": "circle",
      "face": "neutral",
      "hsPt": "Mão ativa fechada sobre a palma passiva aberta",
      "hsEn": "Closed active hand above the open passive palm",
      "locPt": "À frente do peito",
      "locEn": "In front of the chest",
      "movPt": "Fazer a marcação de pessoa da variante escolhida e, em seguida, mover a mão ativa sobre a palma passiva como ao mexer; a imagem mostra esta etapa",
      "movEn": "Make the person marker of the selected variant, then move the active hand above the passive palm as if stirring; the image shows this stage",
      "oriPt": "Palma passiva para cima; ativa voltada para a palma passiva",
      "oriEn": "Passive palm upward; active hand toward the passive palm",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Etapa COZINHAR conforme INES; o vídeo COZINHEIRA acrescenta a marca de mulher antes da ação. A imagem registra a etapa de cozinhar.",
      "regEn": "COOK stage follows INES; its FEMALE COOK video adds the woman marker before the action. The image records the cooking stage.",
      "loc": "chest",
      "palm": "down",
      "assessmentLimited": true
    }),
    s('MECANICO', 'profissoes', 'Mecânico', 'Mechanic', '🔧', {
      "f": [
        "ext",
        "curled",
        "curled",
        "curled",
        "curled"
      ],
      "motion": "circle",
      "hsPt": "Ilustração em revisão: realização do sinal ainda não confirmada.",
      "hsEn": "Illustration under review: sign production has not yet been confirmed.",
      "assessmentLimited": true,
      "regPt": "O vídeo do verbete MECÂNICO do INES estava indisponível; o gesto ilustrado não foi confirmado.",
      "regEn": "The INES MECHANIC entry video was unavailable; the illustrated gesture has not been confirmed.",
      "face": "happy",
      "palm": "down",
      "movPt": "Na ilustração, o punho fechado gira à frente do tronco, acima da mão aberta",
      "movEn": "In the illustration, the closed fist rotates before the torso, above the open hand",
      "oriPt": "Na ilustração, o punho ativo tem a palma para baixo e a outra mão fica aberta para cima",
      "oriEn": "In the illustration, the active fist has its palm downward and the other hand is open upward",
      "expPt": "Sorriso leve na ilustração",
      "expEn": "Light smile in the illustration"
    }),
    s('PSICOLOGO', 'profissoes', 'Psicólogo(a)', 'Psychologist', '🧠', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'circle', face: 'happy',
      hsPt: 'Mão no peito e outra em giro calmo na têmpora', hsEn: 'Hand on chest and other circling temple calmly'
    }),
    s('ENGENHEIRO', 'profissoes', 'Engenheiro(a)', 'Engineer', '📐', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'forward',
      hsPt: 'Mãos medindo projeto em ângulo reto à frente', hsEn: 'Hands measuring blueprint at right angle'
    }),
    s('PROGRAMADOR', 'profissoes', 'Programador(a)', 'Developer / Coder', '💻', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'alternate', face: 'happy',
      hsPt: 'Dedos digitando código rápido e formando blocos', hsEn: 'Fingers typing code swiftly and framing blocks'
    }),
    s('VENDEDOR', 'profissoes', 'Vendedor(a)', 'Salesperson', '🛍️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'forward', face: 'happy',
      hsPt: 'Mãos oferecendo produto com sorriso receptivo', hsEn: 'Hands offering product with welcoming smile'
    }),
    s('GARCOM', 'profissoes', 'Garçom', 'Waiter', '🍽️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'forward', face: 'happy', palm: 'up',
      hsPt: 'Palma erguida equilibrando bandeja imaginária', hsEn: 'Raised palm balancing imaginary tray'
    }),
    s('JORNALISTA', 'profissoes', 'Jornalista', 'Journalist', '🎤', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'tap',
      hsPt: "Com a mão vazia, simule segurar um microfone diante da boca.", hsEn: "With an empty hand, mime holding a microphone in front of the mouth."
    }),

    // --- TRILHA 35: VERBOS ESSENCIAIS (12) ---
    s('IR', 'verbos', 'Ir', 'Go', '➡️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'forward', face: 'happy',
      hsPt: 'Indicador apontando e avançando para frente', hsEn: 'Index pointing and moving forward'
    }),
    s('VIR', 'verbos', 'Vir', 'Come', '⬅️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Indicador acenando em arco trazendo para si', hsEn: 'Index beckoning toward self'
    }),
    s('CONVERSAR', 'verbos', 'Conversar / Falar', 'Talk / Chat', '💬', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'alternate', face: 'happy',
      hsPt: 'Mãos alternando saindo da boca em diálogo natural', hsEn: 'Hands alternating from mouth in natural chat'
    }),
    s('VER', 'verbos', 'Ver / Olhar', 'See / Look', '👀', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'face', motion: 'forward',
      hsPt: 'Mão em V saindo dos olhos para frente', hsEn: 'V-hand moving forward from eyes',
      locPt: 'Olhos', locEn: 'Eyes'
    }),
    s('OUVIR', 'verbos', 'Ouvir', 'Hear / Listen', '👂', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'tap',
      hsPt: 'Mão em concha atrás da orelha com atenção', hsEn: 'Cupped hand behind ear listening attentively',
      locPt: 'Orelha', locEn: 'Ear'
    }),
    s('PENSAR', 'verbos', 'Pensar', 'Think', '💭', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'circle',
      hsPt: 'Indicador tocando a têmpora com olhar reflexivo', hsEn: 'Index at temple with thoughtful gaze',
      locPt: 'Têmpora', locEn: 'Temple'
    }),
    s('SABER', 'verbos', 'Saber', 'Know', '💡', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'tap', face: 'happy',
      hsPt: 'Mão tocando a testa com certeza e confiança', hsEn: 'Hand tapping forehead with confidence',
      locPt: 'Testa', locEn: 'Forehead'
    }),
    s('ESQUECER', 'verbos', 'Esquecer', 'Forget', '🤷‍♀️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'open',
      hsPt: 'Mão aberta deslizando da testa para fora', hsEn: 'Open hand wiping outward from forehead'
    }),
    s('LEMBRAR', 'verbos', 'Lembrar', 'Remember', '🧠', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'tap', face: 'happy',
      hsPt: 'Indicador tocando firme a testa ("ah, lembrei!")', hsEn: 'Index tapping forehead ("I remember!")'
    }),
    s('ESPERAR', 'verbos', 'Esperar', 'Wait', '⏳', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'tap', palm: 'up',
      hsPt: 'Mãos abertas para cima mexendo os dedos aguardando', hsEn: 'Open palms up wiggling fingers waiting'
    }),
    s('PRECISAR', 'verbos', 'Precisar', 'Need', '❗', {
      f: ['curled', 'bent', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'tap',
      hsPt: 'Mão em X tocando o peito com expressão decidida', hsEn: 'X-hand tapping chest decisively'
    }),
    s('CONSEGUIR', 'verbos', 'Conseguir', 'Achieve / Succeed', '💪', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: 'Punho firme de vitória subindo determinado', hsEn: 'Firm fist rising in determination'
    }),

    // --- TRILHA 36: PERGUNTAS, TEMPO & ESPAÇO (18) ---
    s('O_QUE', 'perguntas_tempo', 'O quê?', 'What?', '❓', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'question', palm: 'up',
      hsPt: 'Mãos viradas para cima + expressão interrogativa', hsEn: 'Palms up + questioning eyebrows'
    }),
    s('QUEM', 'perguntas_tempo', 'Quem?', 'Who?', '🧑', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'circle', face: 'question',
      hsPt: 'Indicador circulando à frente da boca + pergunta', hsEn: 'Index circling mouth + question face'
    }),
    s('ONDE', 'perguntas_tempo', 'Onde?', 'Where?', '📍', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'shake', face: 'question',
      hsPt: 'Mão aberta balançando lateralmente procurando lugar', hsEn: 'Open hand waving side to side asking where'
    }),
    s('QUANDO', 'perguntas_tempo', 'Quando?', 'When?', '🗓️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'circle', face: 'question',
      hsPt: 'Indicador circulando ao redor do outro indicador', hsEn: 'Index circling around stationary index'
    }),
    s('POR_QUE', 'perguntas_tempo', 'Por quê?', 'Why?', '🤔', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'tap', face: 'question',
      hsPt: 'Dedos tocando a testa pedindo motivo + pergunta', hsEn: 'Fingers at forehead asking why'
    }),
    s('QUANTO_CUSTA', 'perguntas_tempo', 'Quanto custa?', 'How much?', '💲', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'question',
      hsPt: 'Mão abrindo os dedos perguntando valor', hsEn: 'Hand opening fingers asking price'
    }),
    s('ONTEM', 'perguntas_tempo', 'Ontem', 'Yesterday', '⏪', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'arc',
      hsPt: 'Polegar apontando por cima do ombro para trás', hsEn: 'Thumb pointing backward over shoulder'
    }),
    s('AGORA', 'perguntas_tempo', 'Agora', 'Now', '👇', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', palm: 'up',
      hsPt: 'Duas palmas para cima descendo firmes à frente', hsEn: 'Both palms up dropping firmly in front'
    }),
    s('DEPOIS', 'perguntas_tempo', 'Depois', 'Later / After', '⏩', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Mão em L girando o pulso para frente (futuro)', hsEn: 'L-hand turning wrist forward (later)'
    }),
    s('SEMPRE', 'perguntas_tempo', 'Sempre', 'Always', '♾️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'circle', face: 'happy',
      hsPt: 'Indicador fazendo círculo contínuo e infinito', hsEn: 'Index tracing continuous infinity loop'
    }),
    s('NUNCA', 'perguntas_tempo', 'Nunca', 'Never', '🚫', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'arc', face: 'negation',
      hsPt: 'Mão cortando o ar em arco firme + negação', hsEn: 'Hand slicing air in firm arc + negation'
    }),
    s('CEDO_TARDE', 'perguntas_tempo', 'Cedo / Tarde (Horário)', 'Early / Late (Time)', '⌚', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'tap',
      hsPt: 'Indicador apontando o pulso (relógio)', hsEn: 'Index tapping wrist (watch/time)'
    }),
    s('DIREITA', 'perguntas_tempo', 'Direita', 'Right', '👉', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'forward', face: 'happy',
      hsPt: 'Mão apontando claramente para a direita', hsEn: 'Hand pointing clearly to the right'
    }),
    s('ESQUERDA', 'perguntas_tempo', 'Esquerda', 'Left', '👈', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'forward', face: 'happy',
      hsPt: 'Mão apontando claramente para a esquerda', hsEn: 'Hand pointing clearly to the left'
    }),
    s('PERTO', 'perguntas_tempo', 'Perto', 'Near / Close', '🤏', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'tap',
      hsPt: 'Duas mãos paralelas aproximando-se bem perto', hsEn: 'Parallel hands moving close together'
    }),
    s('LONGE', 'perguntas_tempo', 'Longe', 'Far', '🔭', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open',
      hsPt: 'Mãos se afastando bastante com olhar distante', hsEn: 'Hands separating wide with distant gaze'
    }),
    s('DENTRO', 'perguntas_tempo', 'Dentro', 'Inside', '📥', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'forward',
      hsPt: 'Mão direita entrando dentro da mão esquerda em C', hsEn: 'Right hand entering inside left C-hand'
    }),
    s('FORA', 'perguntas_tempo', 'Fora', 'Outside', '📤', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'arc',
      hsPt: 'Mão direita saindo de dentro da mão esquerda em C', hsEn: 'Right hand exiting from inside left C-hand'
    }),

    // --- TRILHA 37: CLIMA, CASA & CIDADE (18) ---
    s('CHUVA', 'clima_casa_cidade', 'Chuva', 'Rain', '🌧️', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'down', face: 'happy',
      hsPt: 'Dedos caindo suavemente do alto como gotas', hsEn: 'Fingers fluttering down like raindrops'
    }),
    s('VENTO', 'clima_casa_cidade', 'Vento', 'Wind', '💨', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'wave', spread: true,
      hsPt: 'Mãos abertas ondulando de um lado ao outro', hsEn: 'Open hands waving side to side'
    }),
    s('CALOR', 'clima_casa_cidade', 'Calor', 'Hot / Heat', '🥵', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'shake',
      hsPt: 'Mão abanando suavemente perto do rosto', hsEn: 'Hand fanning gently near face'
    }),
    s('FRIO', 'clima_casa_cidade', 'Frio', 'Cold', '🥶', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'shake',
      hsPt: 'Braços cruzados abraçando o corpo tremendo de leve', hsEn: 'Arms crossed hugging body shivering slightly'
    }),
    s('TROVAO', 'clima_casa_cidade', 'Trovão', 'Thunder', '⛈️', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'shake',
      hsPt: 'Mãos no alto em gesto forte de estrondo', hsEn: 'Hands overhead gesturing thunderclap'
    }),
    s('ARCO_IRIS', 'clima_casa_cidade', 'Arco-íris', 'Rainbow', '🌈', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'arc', face: 'happy', spread: true,
      hsPt: 'Mão traçando um grande arco colorido no alto', hsEn: 'Hand tracing wide rainbow arc overhead'
    }),
    s('QUARTO', 'clima_casa_cidade', 'Quarto', 'Bedroom', '🛏️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'tap', face: 'happy',
      hsPt: 'Gesto suave de descanso/quarto junto ao rosto', hsEn: 'Gentle bedroom/sleep gesture beside face'
    }),
    s('BANHEIRO', 'clima_casa_cidade', 'Banheiro', 'Bathroom', '🚽', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'circle',
      hsPt: 'Mão girando suavemente indicando banheiro', hsEn: 'Hand circling gently indicating bathroom'
    }),
    s('COZINHA', 'clima_casa_cidade', 'Cozinha', 'Kitchen', '🍳', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'circle', face: 'happy',
      hsPt: 'Mão em C mexendo panela imaginária na cozinha', hsEn: 'C-hand stirring imaginary pot in kitchen'
    }),
    s('SALA', 'clima_casa_cidade', 'Sala', 'Living Room', '🛋️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Mãos contornando ambiente amplo e acolhedor', hsEn: 'Hands framing spacious living room'
    }),
    s('CAMA', 'clima_casa_cidade', 'Cama', 'Bed', '🛌', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'forward',
      hsPt: 'Mãos formando retângulo horizontal plano (cama)', hsEn: 'Hands forming flat horizontal bed'
    }),
    s('CHAVE', 'clima_casa_cidade', 'Chave', 'Key', '🔑', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'circle',
      hsPt: 'Mão girando chave imaginária na fechadura', hsEn: 'Hand turning imaginary key in lock'
    }),
    s('FARMACIA', 'clima_casa_cidade', 'Farmácia', 'Pharmacy', '💊', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Dedo desenhando cruz na palma + remédio', hsEn: 'Finger tracing cross on palm'
    }),
    s('PADARIA', 'clima_casa_cidade', 'Padaria', 'Bakery', '🥖', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'arc',
      hsPt: 'Mão direita em concha tocando a palma esquerda aberta', hsEn: 'Cupped right hand touching open left palm'
    }),
    s('SUPERMERCADO', 'clima_casa_cidade', 'Supermercado', 'Supermarket', '🛒', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'forward', face: 'happy',
      hsPt: 'Mãos empurrando carrinho de supermercado', hsEn: 'Hands pushing supermarket cart'
    }),
    s('CORREIOS', 'clima_casa_cidade', 'Correios', 'Post Office', '✉️', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'forward',
      hsPt: 'Mão colando selo na palma e enviando carta', hsEn: 'Hand stamping palm and sending mail'
    }),
    s('SHOPPING', 'clima_casa_cidade', 'Shopping', 'Shopping Mall', '🏬', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'open', face: 'happy',
      hsPt: "Com as mãos vazias, simule carregar sacolas ao lado do corpo.", hsEn: "With empty hands, mime carrying shopping bags beside the body."
    }),
    s('RESTAURANTE', 'clima_casa_cidade', 'Restaurante', 'Restaurant', '🍽️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chin', motion: 'arc', face: 'happy',
      hsPt: 'Mão em R na boca seguida de gesto acolhedor de mesa', hsEn: 'R-hand at mouth followed by welcoming table gesture'
    }),

    // ===== TRILHA 37: CONECTIVOS & VERBOS (30 sinais) =====
    s('MAIS', 'conectivos', 'Mais', 'More', '➕', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'tap', face: 'happy',
      hsPt: 'Pontas dos dedos das duas mãos se tocando no espaço neutro', hsEn: 'Fingertips of both hands tapping together in neutral space'
    }),
    s('MENOS', 'conectivos', 'Menos', 'Less', '➖', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down',
      hsPt: 'Mão direita descendo em direção à palma esquerda aberta', hsEn: 'Right hand lowering toward open left palm'
    }),
    s('MUITO', 'conectivos', 'Muito', 'Much / A lot', '🙌', {
      f: ['ext', 'bent', 'bent', 'bent', 'bent'], motion: 'open', face: 'happy',
      hsPt: 'Duas mãos em garra abrindo para os lados com expressão intensa', hsEn: 'Both clawed hands opening outward with intense expression'
    }),
    s('POUCO', 'conectivos', 'Pouco', 'Little / Few', '🤏', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'close',
      hsPt: 'Polegar e indicador quase juntos mostrando pequena medida', hsEn: 'Thumb and index nearly pinched showing small amount'
    }),
    s('TUDO', 'conectivos', 'Tudo', 'Everything / All', '🌐', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'circle', face: 'happy',
      hsPt: 'Duas mãos abertas fazendo grande círculo abrangente', hsEn: 'Both open hands sweeping a wide inclusive circle'
    }),
    s('NADA', 'conectivos', 'Nada', 'Nothing', '⭕', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'slide', face: 'negation',
      hsPt: 'Mão em O abrindo para fora com expressão de negação', hsEn: 'O-hand flicking outward with negation expression'
    }),
    s('COM', 'conectivos', 'Com', 'With', '🤝', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'close', face: 'happy',
      hsPt: 'Punhos fechados se aproximando e encostando no centro', hsEn: 'Closed fists coming together at center'
    }),
    s('SEM', 'conectivos', 'Sem', 'Without', '🚫', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'negation',
      hsPt: 'Palmas abertas afastando-se para os lados indicando ausência', hsEn: 'Open palms parting sideways showing absence'
    }),
    s('SOBRE', 'conectivos', 'Sobre', 'About / On', '📖', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'arc',
      hsPt: 'Mão direita passando em arco por cima da palma esquerda', hsEn: 'Right hand arcing over the open left palm'
    }),
    s('PARA_DESTINO', 'conectivos', 'Para', 'For / To', '➡️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'forward',
      hsPt: 'Indicador partindo da têmpora para frente em direção ao destino', hsEn: 'Index moving from temple forward toward destination'
    }),
    s('PORQUE_MOTIVO', 'conectivos', 'Porque', 'Because', '💬', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'tap',
      hsPt: 'Indicadores se encontrando horizontalmente na frente do peito', hsEn: 'Index fingers meeting horizontally in front of chest'
    }),
    s('TAMBEM', 'conectivos', 'Também', 'Also / Too', '✌️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'oscillate', face: 'happy',
      hsPt: 'Indicadores juntos alternando movimento suave lado a lado', hsEn: 'Index fingers together alternating side to side'
    }),
    s('NOS', 'conectivos', 'Nós', 'We / Us', '👥', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'arc', face: 'happy',
      hsPt: 'Indicador desenhando arco de um ombro ao outro no peito', hsEn: 'Index sweeping an arc from shoulder to shoulder across chest'
    }),
    s('ELES', 'conectivos', 'Eles', 'They / Them', '👉', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'arc',
      hsPt: 'Indicador apontando e varrendo em arco lateral para terceiros', hsEn: 'Index pointing and sweeping sideways toward others'
    }),
    s('MEU', 'conectivos', 'Meu', 'My / Mine', '🙋', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'tap', face: 'happy',
      hsPt: 'Palma aberta tocando suavemente o próprio peito', hsEn: 'Open palm tapping softly against own chest'
    }),
    s('SEU', 'conectivos', 'Seu', 'Your / Yours', '🫴', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'push',
      hsPt: 'Palma aberta direcionada para frente em direção ao interlocutor', hsEn: 'Open palm directed forward toward the listener'
    }),
    s('AQUI', 'conectivos', 'Aqui', 'Here', '📍', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Indicadores apontando para baixo logo à frente do corpo', hsEn: 'Index fingers pointing straight down right in front'
    }),
    s('LA', 'conectivos', 'Lá', 'There', '🔭', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'arc',
      hsPt: 'Indicador apontando longe para o lado superior distante', hsEn: 'Index finger pointing far away to the side'
    }),
    s('TER', 'conectivos', 'Ter', 'Have', '✊', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'pull',
      hsPt: 'Mão fechada puxando em direção ao peito indicando posse', hsEn: 'Closed hand pulling toward chest indicating possession'
    }),
    s('FAZER', 'conectivos', 'Fazer', 'Do / Make', '🛠️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'circle', face: 'happy',
      hsPt: 'Punhos girando alternadamente em movimento circular de ação', hsEn: 'Fists rotating alternately in circular working motion'
    }),
    s('DAR', 'conectivos', 'Dar', 'Give', '🎁', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'push', face: 'happy',
      hsPt: 'Palma para cima estendida para frente oferecendo algo', hsEn: 'Upward palm extending forward offering something',
      oriPt: "Palma para cima, estendida para a frente.",
      oriEn: "Palm facing up, extending forward."
    }),
    s('PEGAR', 'conectivos', 'Pegar', 'Take / Grab', '🤏', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'pull',
      hsPt: 'Mão fechando e puxando em direção ao corpo', hsEn: 'Hand closing and pulling back toward body'
    }),
    s('PODER', 'conectivos', 'Poder', 'Can / May', '💪', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Punho firme descendo com decisão no espaço neutro', hsEn: 'Firm fist moving decisively downward'
    }),
    s('DEVER', 'conectivos', 'Dever', 'Must / Should', '☝️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'down',
      hsPt: 'Indicador dobrado descendo com firmeza indicando obrigação', hsEn: 'Bent index moving firmly downward showing obligation'
    }),
    s('ADORAR', 'conectivos', 'Adorar', 'Adore / Love', '🥰', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'arc', face: 'happy',
      hsPt: 'Mão aberta no peito abrindo-se em arco com sorriso radiante', hsEn: 'Open hand at chest sweeping out with radiant smile'
    }),
    s('SENTIR', 'conectivos', 'Sentir', 'Feel', '💓', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'up',
      hsPt: 'Dedo médio subindo suavemente sobre o peito', hsEn: 'Middle finger gliding gently upward on chest'
    }),
    s('MOSTRAR', 'conectivos', 'Mostrar', 'Show', '👀', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'push', face: 'happy',
      hsPt: 'Indicador tocando a palma aberta e avançando para exibir', hsEn: 'Index touching open palm and moving forward to show'
    }),
    s('ESCOLHER', 'conectivos', 'Escolher', 'Choose', '🎯', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'pull',
      hsPt: 'Dedos em pinça puxando uma opção no espaço neutro', hsEn: 'Pinching fingers pulling one option from neutral space'
    }),
    s('MUDAR', 'conectivos', 'Mudar', 'Change', '🔄', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'circle',
      hsPt: 'Braços cruzados girando e invertendo posição no centro', hsEn: 'Crossed arms rotating to swap position at center'
    }),
    s('COMECAR', 'conectivos', 'Começar', 'Start / Begin', '🚀', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Indicador girando entre os dedos em V dando partida', hsEn: 'Index twisting between V-fingers to start'
    }),

    // ===== TRILHA 38: ADJETIVOS (12 sinais) =====
    s('BOM', 'adjetivos', 'Bom', 'Good', '👍', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'forward', face: 'happy',
      hsPt: 'Mão aberta saindo do queixo para frente com sorriso leve', hsEn: 'Open hand moving forward from chin with light smile'
    }),
    s('RUIM', 'adjetivos', 'Ruim', 'Bad', '👎', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', face: 'negation',
      hsPt: 'Mão virando para baixo com expressão franzida de desaprovação', hsEn: 'Hand turning downward with furrowed disapproval'
    }),
    s('GRANDE', 'adjetivos', 'Grande', 'Big / Large', '👐', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Duas mãos abertas afastando-se amplamente para os lados', hsEn: 'Both open hands spreading wide apart'
    }),
    s('PEQUENO', 'adjetivos', 'Pequeno', 'Small / Little', '🤏', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'close',
      hsPt: 'Polegar e indicador quase encostados medindo tamanho pequeno', hsEn: 'Thumb and index nearly touching showing small size'
    }),
    s('NOVO', 'adjetivos', 'Novo', 'New', '✨', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'arc', face: 'happy',
      hsPt: 'Mão deslizando em arco limpo sobre a palma de apoio', hsEn: 'Hand sweeping in clean arc across support palm'
    }),
    s('VELHO', 'adjetivos', 'Velho', 'Old', '👴', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'down',
      hsPt: 'Punho abaixo do queixo descendo como barba longa', hsEn: 'Fist under chin moving down like a long beard'
    }),
    s('BONITO', 'adjetivos', 'Bonito', 'Pretty / Beautiful', '🌸', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'circle', face: 'happy',
      hsPt: 'Mão aberta circulando diante do rosto com sorriso encantado', hsEn: 'Open hand circling before face with bright smile'
    }),
    s('FEIO', 'adjetivos', 'Feio', 'Ugly', '😖', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'slide', face: 'negation',
      hsPt: 'Indicador puxando em frente ao nariz com careta leve', hsEn: 'Index pulling across nose with mild grimace'
    }),
    s('FACIL', 'adjetivos', 'Fácil', 'Easy', '😌', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'up', face: 'happy',
      hsPt: 'Mão deslizando suavemente na lateral da testa para cima', hsEn: 'Hand brushing smoothly upward by temple'
    }),
    s('DIFICIL', 'adjetivos', 'Difícil', 'Hard / Difficult', '😤', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'arc', face: 'negation',
      hsPt: 'Mão em garra na testa com expressão concentrada de esforço', hsEn: 'Clawed hand at forehead with focused effort expression'
    }),
    s('RAPIDO', 'adjetivos', 'Rápido', 'Fast / Quick', '⚡', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'push', face: 'happy',
      hsPt: 'Mãos avançando ágeis para frente mostrando velocidade', hsEn: 'Hands darting forward showing quick speed'
    }),
    s('CERTO', 'adjetivos', 'Certo', 'Right / Correct', '✅', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Indicador apontando para baixo com firmeza confirmando acerto', hsEn: 'Index pointing firmly down confirming right'
    }),

    // ===== TRILHA 39: ROMANCE & FAMÍLIA (12 sinais) =====
    s('SAUDADE', 'romance_familia', 'Saudade', 'Missing Someone', '🥺', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'circle',
      hsPt: 'Punho fechado circulando suavemente sobre o peito com olhar terno', hsEn: 'Closed fist circling gently over chest with tender expression'
    }),
    s('BEIJO', 'romance_familia', 'Beijo', 'Kiss', '😘', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'arc', face: 'happy',
      hsPt: 'Mão saindo dos lábios em arco carinhoso para frente', hsEn: 'Hand blowing an affectionate arc from lips'
    }),
    s('ABRACO', 'romance_familia', 'Abraço', 'Hug', '🤗', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'close', face: 'happy',
      hsPt: 'Braços cruzados envolvendo o próprio tronco com sorriso acolhedor', hsEn: 'Arms crossed wrapping torso with warm smile'
    }),
    s('PAIXAO', 'romance_familia', 'Paixão', 'Passion', '❤️‍🔥', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'arc', face: 'happy',
      hsPt: 'Mão aberta sobre o coração em movimento emotivo', hsEn: 'Open hand over heart with heartfelt sweep'
    }),
    s('CASAMENTO', 'romance_familia', 'Casamento', 'Marriage / Wedding', '💍', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'close', face: 'happy',
      hsPt: 'Mãos entrelaçadas ao centro simbolizando união', hsEn: 'Hands clasping together at center symbolizing union'
    }),
    s('TE_AMO', 'romance_familia', 'Te Amo', 'I Love You', '🤟', {
      f: ['ext', 'ext', 'curled', 'curled', 'ext'], motion: 'oscillate', face: 'happy',
      hsPt: 'Mão em ILY (polegar, indicador e mínimo erguidos) com sorriso', hsEn: 'ILY handshape (thumb, index, pinky raised) with smile'
    }),
    s('PARABENS', 'romance_familia', 'Parabéns', 'Congratulations', '👏', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'tap', face: 'happy',
      hsPt: 'Palmas batendo alegres celebrando conquista', hsEn: 'Hands clapping joyfully in celebration'
    }),
    s('ORGULHO', 'romance_familia', 'Orgulho', 'Pride', '🥹', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'up', face: 'happy',
      hsPt: 'Polegar subindo pelo centro do peito com postura altiva', hsEn: 'Thumb gliding up center chest with proud posture'
    }),
    s('OBEDECER', 'romance_familia', 'Obedecer', 'Obey', '🙇', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'down',
      hsPt: 'Mão aberta partindo da testa e descendo em sinal de acatamento', hsEn: 'Open hand lowering from forehead showing obedience'
    }),
    s('RESPEITO', 'romance_familia', 'Respeito', 'Respect', '🫡', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'forehead', motion: 'arc', face: 'happy',
      hsPt: 'Dedos em R saindo da testa em arco respeitoso', hsEn: 'R-fingers arcing outward from forehead in respect'
    }),
    s('PACIENCIA', 'romance_familia', 'Paciência', 'Patience', '🕊️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down', face: 'happy',
      hsPt: 'Mão aberta descendo devagar pelo peito com calma', hsEn: 'Open hand gliding slowly down chest calmly'
    }),
    s('EDUCACAO', 'romance_familia', 'Educação', 'Politeness / Manners', '🎓', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'arc', face: 'happy',
      hsPt: 'Mão em gesto gentil no peito expressando cordialidade', hsEn: 'Gentle hand gesture at chest showing politeness'
    }),

    // ===== TRILHA 40: GÍRIAS & EXPRESSÕES (18 sinais) =====
    s('LEGAL', 'girias_exp', 'Legal', 'Cool / Nice', '👍', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: 'Joinha com piscadela alegre e movimento para cima', hsEn: 'Thumbs-up with cheerful wink and upward bounce'
    }),
    s('SHOW', 'girias_exp', 'Show', 'Awesome', '🤩', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'shake', face: 'happy',
      hsPt: 'Dois joinhas vibrando com entusiasmo', hsEn: 'Double thumbs-up bouncing with enthusiasm'
    }),
    s('QUE_PENA', 'girias_exp', 'Que Pena', 'What a Shame', '😔', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'arc',
      hsPt: 'Mão no peito com expressão triste de lamento', hsEn: 'Hand on chest with sympathetic sad expression'
    }),
    s('MENTIRA', 'girias_exp', 'Mentira', 'Lie', '🤥', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'slide',
      hsPt: 'Indicador passando sob o nariz com olhar desconfiado', hsEn: 'Index sliding across nose with skeptical glance'
    }),
    s('SERIO', 'girias_exp', 'Sério', 'Serious / Really?', '😮', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'push', face: 'question',
      hsPt: 'Indicador apontando para frente com expressão surpresa questionadora', hsEn: 'Index pointing forward with surprised questioning face'
    }),
    s('CALMA', 'girias_exp', 'Calma', 'Calm Down', '🧘', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', face: 'happy',
      hsPt: 'Ambas as palmas para baixo descendo devagar transmitindo tranquilidade', hsEn: 'Both downward palms lowering slowly for calm',
      oriPt: "Palmas para baixo.",
      oriEn: "Palms facing down."
    }),
    s('NOSSA', 'girias_exp', 'Nossa!', 'Wow!', '😲', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'up', face: 'question',
      hsPt: 'Mãos próximas ao rosto com boca aberta em espanto positivo', hsEn: 'Hands beside face with wide-eyed amazement'
    }),
    s('CREDO', 'girias_exp', 'Credo!', 'Yikes / Gross', '😖', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'wave', face: 'negation',
      hsPt: 'Mão aberta afastando com careta de repulsa leve', hsEn: 'Open hand pushing away with mild grimace'
    }),
    s('PREGUICA', 'girias_exp', 'Preguiça', 'Laziness', '🥱', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'down',
      hsPt: 'Mão cobrindo bocejo com postura relaxada de sono', hsEn: 'Hand over yawn with relaxed sleepy posture'
    }),
    s('FOFOCA', 'girias_exp', 'Fofoca', 'Gossip', '🤭', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'arc', face: 'happy',
      hsPt: 'Mão ao lado da boca sussurrando segredo com olhar curioso', hsEn: 'Hand cupped beside mouth whispering secret'
    }),
    s('RIR', 'girias_exp', 'Rir', 'Laugh', '😂', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'shake', face: 'happy',
      hsPt: 'Mão próxima ao peito/boca acompanhando gargalhada alegre', hsEn: 'Hand near chest/mouth during cheerful laughter'
    }),
    s('FA', 'girias_exp', 'Fã', 'Fan', '🌟', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'tap', face: 'happy',
      hsPt: 'Mãos batendo palmas animadas de admiração', hsEn: 'Hands clapping excitedly in admiration'
    }),
    s('CHATO', 'girias_exp', 'Chato', 'Annoying / Boring', '😒', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'down', face: 'negation',
      hsPt: 'Mão apoiada sob o queixo caindo com cara de tédio', hsEn: 'Hand under chin dropping with bored expression'
    }),
    s('BOBO', 'girias_exp', 'Bobo', 'Silly / Goofy', '😜', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'tap', face: 'happy',
      hsPt: 'Indicador apontando na bochecha/nariz em tom brincalhão', hsEn: 'Index tapping playfully near nose/cheek'
    }),
    s('TEIMOSO', 'girias_exp', 'Teimoso', 'Stubborn', '😠', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'down', face: 'negation',
      hsPt: 'Punho firme com sobrancelhas franzidas de teimosia leve', hsEn: 'Firm fist with stubborn furrowed brows'
    }),
    s('BAGUNCEIRO', 'girias_exp', 'Bagunceiro', 'Messy / Playful', '🤪', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'oscillate', face: 'happy',
      hsPt: 'Mãos agitadas cruzando no ar em tom divertido e bagunceiro', hsEn: 'Hands waving playfully across in energetic mess'
    }),
    s('FOLGADO', 'girias_exp', 'Folgado', 'Chill / Slacker', '😎', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'arc', face: 'happy',
      hsPt: 'Mãos atrás da cabeça relaxando despreocupadamente', hsEn: 'Hands behind head leaning back carefree'
    }),
    s('METIDO', 'girias_exp', 'Metido', 'Snobby / Show-off', '😏', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'up',
      hsPt: 'Mão no ombro com queixo erguido e sorriso convencido', hsEn: 'Hand brushing shoulder with smug raised chin'
    }),

    // ===== TRILHA 41: EMOÇÕES (6 sinais) =====
    s('TRISTE', 'emocoes', 'Triste', 'Sad', '😢', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down',
      hsPt: 'Mão descendo diante do rosto com expressão melancólica', hsEn: 'Hand lowering before face with downcast expression'
    }),
    s('BRAVO', 'emocoes', 'Bravo', 'Angry', '😡', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'up', face: 'negation',
      hsPt: 'Mão em garra subindo pelo peito com rosto irritado', hsEn: 'Clawed hand rising at chest with angry face'
    }),
    s('MEDO', 'emocoes', 'Medo', 'Fear / Scared', '😨', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'shake',
      hsPt: 'Duas mãos abertas tremendo diante do peito com susto', hsEn: 'Both open hands trembling before chest in fear'
    }),
    s('VERGONHA', 'emocoes', 'Vergonha', 'Shame / Shy', '😳', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'up',
      hsPt: 'Mão cobrindo parcialmente a bochecha com olhar tímido', hsEn: 'Hand partially shielding cheek with shy glance'
    }),
    s('ANSIOSO', 'emocoes', 'Ansioso', 'Anxious', '😰', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'shake',
      hsPt: 'Dedos curvados vibrando nervosamente diante do peito', hsEn: 'Curved fingers fluttering nervously before chest'
    }),
    s('SURPRESO', 'emocoes', 'Surpreso', 'Surprised', '😮', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'question',
      hsPt: 'Mãos abrindo ao lado do rosto com olhos arregalados', hsEn: 'Hands opening beside face with wide eyes'
    }),

    // ===== APRENDIZADO (6 sinais adicionados à trilha escola) =====
    s('DUVIDA', 'escola', 'Dúvida', 'Doubt', '🤔', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'tap', face: 'question',
      hsPt: 'Indicador tocando a lateral da testa com sobrancelha franzida', hsEn: 'Index touching temple with questioning brow'
    }),
    s('PERGUNTA', 'escola', 'Pergunta', 'Question', '❓', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'arc', face: 'question',
      hsPt: 'Indicador desenhando ponto de interrogação no ar', hsEn: 'Index tracing a question mark in the air'
    }),
    s('RESPOSTA', 'escola', 'Resposta', 'Answer', '💡', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'push', face: 'happy',
      hsPt: 'Indicador saindo da boca em direção à palma aberta', hsEn: 'Index moving from mouth toward open palm'
    }),
    s('EXEMPLO', 'escola', 'Exemplo', 'Example', '📌', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'arc', face: 'happy',
      hsPt: 'Mão direita demonstrando sobre a palma esquerda estendida', hsEn: 'Right hand demonstrating onto extended left palm'
    }),
    s('TREINAR', 'escola', 'Treinar', 'Practice / Train', '🏋️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'slide', face: 'happy',
      hsPt: 'Punho deslizando repetidamente sobre o antebraço de apoio', hsEn: 'Fist sliding back and forth along support forearm',
      locPt: "Sobre o antebraço de apoio.",
      locEn: "Over the supporting forearm."
    }),
    s('IMPORTANTE', 'escola', 'Importante', 'Important', '⭐', {
      "f": [
        "curled",
        "curled",
        "curled",
        "curled",
        "ext"
      ],
      "motion": "circle",
      "face": "neutral",
      "hsPt": "Mão com dedo mínimo estendido e demais dedos recolhidos",
      "hsEn": "Hand with pinky extended and remaining fingers folded",
      "locPt": "À frente do peito, em posição lateral",
      "locEn": "In front of the chest, to one side",
      "movPt": "Mover o punho em círculo curto repetido",
      "movEn": "Move the wrist in a short repeated circle",
      "oriPt": "Palma lateral",
      "oriEn": "Palm sideways",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme UFC, p.224; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows UFC, p.224; the text describes the sequence and the image shows a key frame.",
      "loc": "chest",
      "palm": "side",
      "assessmentLimited": true
    }),

    // ===== TRILHA 42: MESES DO ANO (12 sinais) =====
    s('JANEIRO', 'meses', 'Janeiro', 'January', '🗓️', {
      f: ['curled', 'curled', 'curled', 'curled', 'ext'], motion: 'arc', face: 'happy',
      hsPt: 'Mão em J desenhando curva no ar (inicial do mês)', hsEn: 'J-hand tracing curve in air'
    }),
    s('FEVEREIRO', 'meses', 'Fevereiro', 'February', '🎭', {
      "f": [
        "bent",
        "bent",
        "ext",
        "ext",
        "ext"
      ],
      "motion": "oscillate",
      "face": "neutral",
      "hsPt": "Mão com indicador flexionado e polegar em contato lateral; três dedos estendidos",
      "hsEn": "Hand with bent index and thumb in lateral contact; three fingers extended",
      "locPt": "Junto ao nariz e à lateral do rosto",
      "locEn": "Near the nose and side of the face",
      "movPt": "Fazer movimento curto com a mão junto ao rosto, conforme a referência",
      "movEn": "Make a short hand movement near the face, following the reference",
      "oriPt": "Palma oblíqua para o rosto",
      "oriEn": "Palm oblique toward the face",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante conforme INES, configuração associada CM54; usar o vídeo para a posição fina dos dedos e do contato junto ao nariz.",
      "regEn": "Variant follows INES, associated handshape CM54; use the video for the fine finger position and contact near the nose.",
      "loc": "face",
      "palm": "in",
      "assessmentLimited": true
    }),
    s('MARCO', 'meses', 'Março', 'March', '🍂', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'oscillate', face: 'happy',
      hsPt: 'Mão em M com três dedos apontados para baixo oscilando', hsEn: 'M-hand with three fingers down oscillating'
    }),
    s('ABRIL', 'meses', 'Abril', 'April', '🌧️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'circle', face: 'happy',
      hsPt: 'Mão em A fazendo pequeno círculo no espaço neutro', hsEn: 'A-hand making small circle in neutral space'
    }),
    s('MAIO', 'meses', 'Maio', 'May', '💐', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Mão em M balançando suavemente para os lados', hsEn: 'M-hand swaying gently side to side'
    }),
    s('JUNHO', 'meses', 'Junho', 'June', '🔥', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: 'Mão em U/J subindo com destaque no espaço neutro', hsEn: 'U/J-hand rising cleanly in neutral space'
    }),
    s('JULHO', 'meses', 'Julho', 'July', '❄️', {
      f: ['curled', 'curled', 'curled', 'curled', 'ext'], motion: 'arc', face: 'happy',
      hsPt: 'Dedo mínimo em J desenhando arco de julho no ar', hsEn: 'Pinky J-hand tracing July arc in air'
    }),
    s('AGOSTO', 'meses', 'Agosto', 'August', '🌬️', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Mão em A subindo em arco lateral', hsEn: 'A-hand rising in side arc'
    }),
    s('SETEMBRO', 'meses', 'Setembro', 'September', '🌺', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'slide', face: 'happy',
      hsPt: 'Mão em S deslizando horizontalmente diante do peito', hsEn: 'S-hand sliding horizontally across chest'
    }),
    s('OUTUBRO', 'meses', 'Outubro', 'October', '🎃', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'circle', face: 'happy',
      hsPt: 'Mão em O fazendo movimento circular claro', hsEn: 'O-hand tracing clear circular motion'
    }),
    s('NOVEMBRO', 'meses', 'Novembro', 'November', '☔', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'slide', face: 'happy',
      hsPt: 'Mão em N deslizando lateralmente no espaço neutro', hsEn: 'N-hand sliding laterally in neutral space'
    }),
    s('DEZEMBRO', 'meses', 'Dezembro', 'December', '🎄', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'down', face: 'happy',
      hsPt: 'Indicador descendo do queixo em arco natalino de barba', hsEn: 'Index lowering from chin in holiday beard arc'
    }),

    // ===== TRILHA 43: CORPO & ROUPAS (12 sinais) =====
    s('CABECA', 'corpo_roupas', 'Cabeça', 'Head', '🗣️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'tap', face: 'happy',
      hsPt: 'Mão aberta tocando levemente a lateral da cabeça', hsEn: 'Open hand lightly tapping side of head'
    }),
    s('OLHOS', 'corpo_roupas', 'Olhos', 'Eyes', '👀', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'tap', face: 'happy',
      hsPt: 'Indicador apontando próximo aos olhos sem encostar', hsEn: 'Index pointing neatly beside eyes'
    }),
    s('BOCA', 'corpo_roupas', 'Boca', 'Mouth', '👄', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'circle', face: 'happy',
      hsPt: 'Indicador circulando ao redor da boca', hsEn: 'Index circling around the mouth'
    }),
    s('MAO', 'corpo_roupas', 'Mão', 'Hand', '🖐️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide', face: 'happy',
      hsPt: 'Mão direita passando pelo dorso/punho da mão esquerda aberta', hsEn: 'Right hand brushing wrist of open left hand'
    }),
    s('CORACAO', 'corpo_roupas', 'Coração', 'Heart', '❤️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'tap', face: 'happy',
      hsPt: 'Palma aberta batendo suavemente sobre o lado esquerdo do peito', hsEn: 'Open palm tapping gently over left chest'
    }),
    s('BARRIGA', 'corpo_roupas', 'Barriga', 'Belly / Stomach', '🤰', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Mão aberta fazendo círculo suave sobre o abdômen', hsEn: 'Open hand circling softly over belly'
    }),
    s('CAMISETA', 'corpo_roupas', 'Camiseta', 'T-shirt', '👕', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'pull', face: 'happy',
      hsPt: 'Dedos em pinça puxando levemente o tecido da camiseta no peito', hsEn: 'Pinching fingers lightly tugging shirt fabric at chest'
    }),
    s('CALCA', 'corpo_roupas', 'Calça', 'Pants / Jeans', '👖', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', face: 'happy',
      hsPt: 'Mãos descendo pelas laterais do quadril indicando as pernas', hsEn: 'Hands sliding down hips indicating trouser legs'
    }),
    s('SAPATO', 'corpo_roupas', 'Sapato', 'Shoe', '👞', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Punhos encostando alternadamente no centro simbolizando sapatos', hsEn: 'Fists tapping together symbolizing shoes'
    }),
    s('MOCHILA', 'corpo_roupas', 'Mochila', 'Backpack', '🎒', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'pull', face: 'happy',
      hsPt: "Com as mãos vazias junto aos ombros, simule segurar as alças de uma mochila.", hsEn: "With empty hands near the shoulders, mime holding backpack straps."
    }),
    s('RELOGIO', 'corpo_roupas', 'Relógio', 'Watch', '⌚', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'arm', motion: 'tap', face: 'happy',
      hsPt: 'Indicador apontando e tocando o pulso onde fica o relógio', hsEn: 'Index tapping wrist where watch sits'
    }),
    s('GUARDA_CHUVA', 'corpo_roupas', 'Guarda-chuva', 'Umbrella', '☂️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: "Com as mãos vazias, simule segurar o cabo e empurrar para cima ao abrir um guarda-chuva.", hsEn: "With empty hands, mime holding a handle and pushing upward to open an umbrella."
    }),

    // ===== TRILHA 44: CUMPRIMENTOS & REGIONALISMOS (12 sinais) =====
    s('BOM_DIA', 'cumprimentos_reg', 'Bom Dia', 'Good Morning', '🌅', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'arc', face: 'happy',
      hsPt: 'Mão aberta saindo do queixo e abrindo como nascer do sol', hsEn: 'Open hand moving from chin opening like sunrise'
    }),
    s('BOA_TARDE', 'cumprimentos_reg', 'Boa Tarde', 'Good Afternoon', '🌤️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'arc', face: 'happy',
      hsPt: 'Mão aberta passando do queixo para frente inclinando suavemente', hsEn: 'Open hand moving forward from chin tilting gently'
    }),
    s('BOA_NOITE', 'cumprimentos_reg', 'Boa Noite', 'Good Evening / Night', '🌙', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', face: 'happy',
      hsPt: 'Mão direita descendo em arco sobre o dorso da mão esquerda', hsEn: 'Right hand arcing down over back of left hand'
    }),
    s('TCHAU', 'cumprimentos_reg', 'Tchau', 'Bye', '👋', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'wave', face: 'happy',
      hsPt: 'Mão aberta acenando lateralmente com sorriso amigável', hsEn: 'Open hand waving side to side with friendly smile'
    }),
    s('ATE_LOGO', 'cumprimentos_reg', 'Até Logo', 'See You Later', '🫡', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Indicador apontando para frente em arco curto de despedida', hsEn: 'Index pointing forward in short farewell arc'
    }),
    s('BEM_VINDO', 'cumprimentos_reg', 'Bem-vindo', 'Welcome', '🤗', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'pull', face: 'happy',
      hsPt: 'Duas mãos abertas trazendo em arco acolhedor ao peito', hsEn: 'Both open hands sweeping warmly toward chest'
    }),
    s('UAI', 'cumprimentos_reg', 'Uai', 'Uai (Minas Gerais)', '🤠', {
      f: ['ext', 'curled', 'curled', 'curled', 'ext'], loc: 'face', motion: 'shake', face: 'question',
      hsPt: 'Mão em Y balançando ao lado do rosto com expressão mineira', hsEn: 'Y-hand shaking beside face with Minas Gerais expression'
,
      regPt: 'Variação regional — pode variar conforme o estado ou usar soletração local.',
      regEn: 'Regional variation — may vary by state or use local fingerspelling.'    }),
    s('TREM', 'cumprimentos_reg', 'Trem (Coisa)', 'Thing (Minas Slang)', '🫰', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Mãos abertas em gesto descontraído indicando algo genérico', hsEn: 'Open hands gesturing casually toward anything'
,
      regPt: 'Variação regional — pode variar conforme o estado ou usar soletração local.',
      regEn: 'Regional variation — may vary by state or use local fingerspelling.'    }),
    s('OXENTE', 'cumprimentos_reg', 'Oxente', 'Oxente (Northeast)', '😲', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'circle', face: 'question',
      hsPt: 'Mão aberta girando diante do peito com espanto divertido', hsEn: 'Open hand circling before chest with playful surprise'
,
      regPt: 'Variação regional — pode variar conforme o estado ou usar soletração local.',
      regEn: 'Regional variation — may vary by state or use local fingerspelling.'    }),
    s('EITA', 'cumprimentos_reg', 'Eita', 'Whoa / Eita', '😮', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'arc', face: 'question',
      hsPt: 'Mão tocando a testa e saindo para o lado em surpresa', hsEn: 'Hand touching forehead and sweeping out in surprise'
,
      regPt: 'Variação regional — pode variar conforme o estado ou usar soletração local.',
      regEn: 'Regional variation — may vary by state or use local fingerspelling.'    }),
    s('BAH_TCHE', 'cumprimentos_reg', 'Bah / Tchê', 'Bah (South Brazil)', '🧉', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', face: 'happy',
      hsPt: 'Mão aberta descendo firme ao lado do peito em expressão gaúcha', hsEn: 'Open hand sweeping firmly down beside chest'
,
      regPt: 'Variação regional — pode variar conforme o estado ou usar soletração local.',
      regEn: 'Regional variation — may vary by state or use local fingerspelling.'    }),
    s('PAO_DE_QUEIJO', 'cumprimentos_reg', 'Pão de Queijo', 'Cheese Bread', '🧀', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'circle', face: 'happy',
      hsPt: 'Mãos curvadas moldando bolinha de pão de queijo', hsEn: 'Curved hands shaping a round cheese bread ball'
,
      regPt: 'Variação regional — pode variar conforme o estado ou usar soletração local.',
      regEn: 'Regional variation — may vary by state or use local fingerspelling.'    }),

    // ===== TRILHA 45: ROTINA DIÁRIA & SAÚDE (24 sinais) =====
    s('ACORDAR', 'rotina_diaria', 'Acordar', 'Wake Up', '⏰', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'face', motion: 'open', face: 'happy',
      hsPt: 'Dedos abrindo junto aos olhos despertando', hsEn: 'Fingers opening beside eyes waking up'
    }),
    s('LEVANTAR', 'rotina_diaria', 'Levantar', 'Get Up / Stand', '🧍', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: 'Dedos em V erguendo-se em pé sobre a palma esquerda', hsEn: 'V-fingers standing upright onto open left palm'
    }),
    s('MANHA', 'rotina_diaria', 'Manhã', 'Morning', '☀️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'arm', motion: 'up', face: 'happy',
      hsPt: 'Mão direita subindo pelo antebraço esquerdo como sol da manhã', hsEn: 'Right hand rising along left forearm like morning sun'
    }),
    s('ARRUMAR', 'rotina_diaria', 'Arrumar', 'Tidy / Organize', '🧹', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide', face: 'happy',
      hsPt: 'Mãos abertas alinhando e organizando da esquerda para a direita', hsEn: 'Open hands aligning neatly from left to right'
    }),
    s('ALMOCAR', 'rotina_diaria', 'Almoçar', 'Have Lunch', '🍽️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'arc', face: 'happy',
      hsPt: 'Mão levando alimento à boca no horário do almoço', hsEn: 'Hand bringing food to mouth for lunch'
    }),
    s('JANTAR', 'rotina_diaria', 'Jantar', 'Have Dinner', '🍲', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'tap', face: 'happy',
      hsPt: 'Mão levando comida à boca em gesto calmo de jantar', hsEn: 'Hand bringing food to mouth for dinner'
    }),
    s('AULA', 'rotina_diaria', 'Aula', 'Class / Lesson', '🏫', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'oscillate', face: 'happy',
      hsPt: 'Mãos abertas saindo do peito em movimento alternado de explicação', hsEn: 'Open hands moving forward alternately explaining class'
    }),
    s('TERMINAR', 'rotina_diaria', 'Terminar', 'Finish / End', '🏁', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Mãos abertas virando rapidamente para fora encerrando ação', hsEn: 'Open hands flipping outward to finish'
    }),
    s('VOLTAR', 'rotina_diaria', 'Voltar', 'Return / Come Back', '↩️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Indicador fazendo curva em U retornando para o corpo', hsEn: 'Index making U-turn back toward body'
    }),
    s('LIGAR', 'rotina_diaria', 'Ligar', 'Call (Phone)', '📞', {
      f: ['ext', 'curled', 'curled', 'curled', 'ext'], loc: 'face', motion: 'tap', face: 'happy',
      hsPt: 'Mão em Y próxima à orelha e boca como telefone', hsEn: 'Y-hand beside ear and mouth like phone'
    }),
    s('HORA', 'rotina_diaria', 'Hora', 'Hour / Time', '🕒', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'arm', motion: 'up', face: 'happy',
      hsPt: 'Indicador tocando o pulso e subindo em destaque', hsEn: 'Index tapping wrist and rising clearly'
    }),
    s('NOVAMENTE', 'rotina_diaria', 'Novamente', 'Again', '🔁', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'arc', face: 'happy',
      hsPt: 'Mão curvada saltando em arco sobre a palma esquerda', hsEn: 'Curved hand hopping in arc onto left palm'
    }),
    s('TV', 'rotina_diaria', 'TV', 'TV / Television', '📺', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'open', face: 'happy',
      hsPt: 'Mãos em L desenhando tela retangular à frente do peito', hsEn: 'L-hands tracing rectangular TV screen'
    }),
    s('PREOCUPADO', 'rotina_diaria', 'Preocupado', 'Worried', '😟', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'circle', face: 'negation',
      hsPt: 'Mãos circulando diante da testa com sobrancelhas franzidas', hsEn: 'Hands circling before forehead with worried brows'
    }),
    s('DELIVERY', 'rotina_diaria', 'Delivery', 'Delivery', '🛵', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'push', face: 'happy',
      hsPt: 'Mãos levando pacote imaginário para frente em entrega', hsEn: 'Hands extending package forward in delivery'
    }),
    s('PEDIR', 'rotina_diaria', 'Pedir', 'Ask / Order', '🙏', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'push', face: 'happy',
      hsPt: 'Mãos unidas inclinando-se suavemente para frente em pedido', hsEn: 'Palms together leaning forward in polite request'
    }),
    s('ELEICAO', 'rotina_diaria', 'Eleição', 'Election', '🗳️', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'down',
      hsPt: 'Mão direita depositando voto em urna formada pela mão esquerda', hsEn: 'Right hand dropping ballot into left-hand box'
    }),
    s('VOTAR', 'rotina_diaria', 'Votar', 'Vote', '✅', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Indicador digitando confirmação na urna sobre a palma esquerda', hsEn: 'Index pressing confirm button on left palm'
    }),
    s('CONSULTA', 'rotina_diaria', 'Consulta', 'Appointment', '🩺', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'tap',
      hsPt: 'Mão direita em C tocando a palma esquerda em atendimento', hsEn: 'C-hand tapping left palm for appointment'
    }),
    s('TRATAMENTO', 'rotina_diaria', 'Tratamento', 'Treatment', '🩹', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'arm', motion: 'slide',
      hsPt: 'Mão cuidando suavemente sobre o antebraço de apoio', hsEn: 'Hand gently treating along support forearm'
    }),
    s('DENTE', 'rotina_diaria', 'Dente', 'Tooth', '🦷', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'tap', face: 'happy',
      hsPt: 'Indicador apontando levemente para os dentes frontais', hsEn: 'Index pointing lightly toward front teeth'
    }),
    s('MARCAR', 'rotina_diaria', 'Marcar', 'Schedule / Mark', '📅', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Indicador marcando ponto de agenda sobre a palma esquerda', hsEn: 'Index marking schedule point on left palm'
    }),
    s('SAIR', 'rotina_diaria', 'Sair', 'Go Out / Exit', '🚪', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'push',
      hsPt: 'Mão direita saindo do arco da mão esquerda para fora', hsEn: 'Right hand exiting through left-hand arch'
    }),
    s('NOITE', 'rotina_diaria', 'Noite', 'Night', '🌃', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down',
      hsPt: 'Mão aberta curvando-se para baixo sobre o punho esquerdo', hsEn: 'Open hand curving down over left fist like sunset'
    }),

    // ===== TRILHA 46: ACADEMIA & ARTES MARCIAIS (6 sinais) =====
    s('ACADEMIA', 'artes_marciais', 'Academia', 'Gym / Workout', '🏋️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: 'Punhos erguendo halteres imaginários em flexão de bíceps', hsEn: 'Fists curling imaginary dumbbells upward'
    }),
    s('JIU_JITSU', 'artes_marciais', 'Jiu-Jítsu', 'Jiu-Jitsu', '🥋', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'pull',
      hsPt: "Com as mãos vazias diante do peito, simule uma pegada na gola de um quimono.", hsEn: "With empty hands in front of the chest, mime gripping a gi collar."
    }),
    s('JUDO', 'artes_marciais', 'Judô', 'Judo', '🤼', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: "Com as mãos vazias, simule uma pegada na gola e na manga, seguida de movimento lateral.", hsEn: "With empty hands, mime gripping a collar and sleeve, followed by a sideways movement."
    }),
    s('MUAY_THAI', 'artes_marciais', 'Muay Thai', 'Muay Thai', '🥊', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'face', motion: 'push',
      hsPt: 'Punhos em guarda alta de combate próximos ao rosto', hsEn: 'Fists in high combat guard near face'
    }),
    s('CARATE', 'artes_marciais', 'Caratê', 'Karate', '🥷', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down',
      hsPt: 'Mão reta com palma lateral em golpe cortante diagonal', hsEn: 'Flat hand with side palm in crisp diagonal chop'
    }),
    s('CAPOEIRA', 'artes_marciais', 'Capoeira', 'Capoeira', '🤸', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'oscillate', face: 'happy',
      hsPt: 'Braços em ginga rítmica alternada diante do tronco', hsEn: 'Arms swinging in rhythmic capoeira ginga'
    }),

    // ===== TRILHA 47: SUPERMERCADO & COZINHA (6 sinais) =====
    s('CARNE', 'supermercado', 'Carne', 'Meat / Beef', '🥩', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Polegar e indicador beliscando suavemente o dorso da mão esquerda', hsEn: 'Thumb and index pinching back of open left hand'
    }),
    s('FEIJAO', 'supermercado', 'Feijão', 'Beans', '🫘', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Indicador direito tocando o indicador esquerdo imitando grão', hsEn: 'Right index tapping left index like a bean'
    }),
    s('QUEIJO', 'supermercado', 'Queijo', 'Cheese', '🧀', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'down', face: 'happy',
      hsPt: 'Mão curvada deslizando para baixo próximo à bochecha', hsEn: 'Curved hand sliding down beside cheek'
    }),
    s('SABAO', 'supermercado', 'Sabão', 'Soap', '🧼', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide', face: 'happy',
      hsPt: 'Dedos esfregando suavemente a palma esquerda como ensaboando', hsEn: 'Fingers rubbing over left palm like lathering soap'
    }),
    s('FRANGO', 'supermercado', 'Frango', 'Chicken', '🍗', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'close', face: 'happy',
      hsPt: 'Polegar e indicador perto da boca fazendo bico de ave', hsEn: 'Thumb and index near mouth mimicking bird beak'
    }),
    s('OVO', 'supermercado', 'Ovo', 'Egg', '🥚', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'open', face: 'happy',
      hsPt: 'Dedos em H tocando-se e abrindo para baixo como quebrando ovo', hsEn: 'H-fingers meeting and opening down like cracking egg'
    }),

    // ===== COMPLEMENTOS: CONECTIVOS (+18), ANIMAIS (+6), ROMANCE/FAMÍLIA (+6) =====
    s('DIA', 'conectivos', 'Dia', 'Day', '🌞', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Mão em D subindo em arco acima do antebraço esquerdo', hsEn: 'D-hand arcing upward above left forearm'
    }),
    s('ANO', 'conectivos', 'Ano', 'Year', '📆', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'circle', face: 'happy',
      hsPt: 'Punho direito dando volta completa ao redor do punho esquerdo', hsEn: 'Right fist circling fully around left fist'
    }),
    s('MES', 'conectivos', 'Mês', 'Month', '🗓️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Indicador direito deslizando para baixo sobre o indicador esquerdo', hsEn: 'Right index sliding down along left index'
    }),
    s('SEMANA', 'conectivos', 'Semana', 'Week', '📅', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide', face: 'happy',
      hsPt: 'Mão direita deslizando horizontalmente sobre a palma esquerda', hsEn: 'Right hand sliding horizontally across left palm'
    }),
    s('MAS', 'conectivos', 'Mas', 'But / However', '🔀', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'open',
      hsPt: 'Indicadores cruzados separando-se para os lados', hsEn: 'Crossed index fingers separating outward'
    }),
    s('MELHOR', 'conectivos', 'Melhor', 'Better / Best', '🏆', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'up', face: 'happy',
      hsPt: 'Mão saindo do queixo e subindo firme em joinha', hsEn: 'Hand moving from chin upward into thumbs-up'
    }),
    s('ESTAR', 'conectivos', 'Estar', 'To Be (State)', '📍', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down',
      hsPt: 'Palmas para baixo descendo suavemente diante do peito', hsEn: 'Downward palms lowering gently before chest',
      oriPt: "Palmas para baixo.",
      oriEn: "Palms facing down."
    }),
    s('PASSAR', 'conectivos', 'Passar', 'Pass / Go By', '⏭️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'push', face: 'happy',
      hsPt: 'Mão direita passando para frente ao lado da mão esquerda', hsEn: 'Right hand passing forward beside left hand'
    }),
    s('FICAR', 'conectivos', 'Ficar', 'Stay / Remain', '🛑', {
      f: ['ext', 'curled', 'curled', 'curled', 'ext'], motion: 'down',
      hsPt: 'Mãos em Y baixando juntas marcando permanência', hsEn: 'Y-hands lowering together marking stay'
    }),
    s('DESCANSAR', 'conectivos', 'Descansar', 'Rest', '😌', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down', face: 'happy',
      hsPt: 'Braços cruzados suavemente sobre o peito em repouso', hsEn: 'Arms resting crossed over chest'
    }),
    s('ASSISTIR', 'conectivos', 'Assistir', 'Watch', '👀', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'face', motion: 'push', face: 'happy',
      hsPt: 'Dedos em V apontando dos olhos para frente observando tela', hsEn: 'V-fingers pointing from eyes forward to watch'
    }),
    s('COMPRAR', 'conectivos', 'Comprar', 'Buy', '🛍️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'push', face: 'happy',
      hsPt: 'Mão direita saindo da palma esquerda para frente em compra', hsEn: 'Right hand moving forward from left palm to buy'
    }),
    s('COMO', 'conectivos', 'Como?', 'How?', '🤷', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'question',
      hsPt: 'Mãos curvadas girando para abrir as palmas para cima em pergunta', hsEn: 'Curved hands rotating palms upward in question',
      oriPt: "Palmas giram até ficarem para cima.",
      oriEn: "Palms rotate to face up."
    }),
    s('COISA', 'conectivos', 'Coisa', 'Thing', '📦', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'oscillate',
      hsPt: 'Mão direita com palma para cima balançando suavemente', hsEn: 'Right upward palm swaying gently',
      oriPt: "Palma direita para cima.",
      oriEn: "Right palm facing up."
    }),
    s('JA', 'conectivos', 'Já', 'Already / Now', '⚡', {
      f: ['ext', 'curled', 'curled', 'curled', 'ext'], motion: 'down',
      hsPt: 'Mão em Y descendo em toque rápido e definitivo', hsEn: 'Y-hand dropping in quick decisive tap'
    }),
    s('PERCEBER', 'conectivos', 'Perceber', 'Notice / Realize', '💡', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'push', face: 'happy',
      hsPt: 'Indicador saindo da têmpora para frente acendendo percepção', hsEn: 'Index moving forward from temple in realization'
    }),
    s('DIVERSOS', 'conectivos', 'Diversos', 'Various / Several', '🌈', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'wave', face: 'happy',
      hsPt: 'Dedos abertos abanando alternadamente mostrando variedade', hsEn: 'Open fingers fluttering across showing variety'
    }),
    s('CONFESSAR', 'conectivos', 'Confessar', 'Confess / Admit', '🫶', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'push',
      hsPt: 'Mãos abertas saindo do peito com sinceridade', hsEn: 'Open hands extending sincerely from chest'
    }),
    s('ZOOLOGICO', 'animais', 'Zoológico', 'Zoo', '🦁', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Mãos abertas simulando grades abrindo para mostrar animais', hsEn: 'Open hands parting like zoo gates'
    }),
    s('ANIMAL', 'animais', 'Animal', 'Animal', '🐾', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'oscillate', face: 'happy',
      hsPt: 'Mãos curvadas no peito balançando como patas de animal', hsEn: 'Curved hands at chest rocking like paws'
    }),
    s('GORILA', 'animais', 'Gorila', 'Gorilla', '🦍', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'tap',
      hsPt: 'Punhos batendo alternadamente de leve no peito como gorila', hsEn: 'Fists lightly drumming chest like a gorilla'
    }),
    s('RINOCERONTE', 'animais', 'Rinoceronte', 'Rhinoceros', '🦏', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'arc',
      hsPt: 'Indicador em chifre curvado subindo da frente do nariz', hsEn: 'Index curving up like horn from nose'
    }),
    s('HIPOPOTAMO', 'animais', 'Hipopótamo', 'Hippopotamus', '🦛', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Mãos abertas abrindo e fechando amplamente como boca de hipopótamo', hsEn: 'Open hands hinging wide like hippo jaws'
    }),
    s('TAMANHO', 'animais', 'Tamanho', 'Size', '📏', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Palmas voltadas uma para a outra medindo dimensão no ar', hsEn: 'Facing palms measuring dimension in air'
    }),
    s('TIA', 'romance_familia', 'Tia', 'Aunt', '👩', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'face', motion: 'tap', face: 'happy',
      hsPt: 'Mão direita tocando suavemente a lateral da testa/bochecha', hsEn: 'Right hand lightly tapping side of temple/cheek'
    }),
    s('SOBRINHO', 'romance_familia', 'Sobrinho(a)', 'Nephew / Niece', '🧒', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'face', motion: 'circle', face: 'happy',
      hsPt: 'Mão em S fazendo movimento circular curto junto à bochecha', hsEn: 'S-hand circling gently beside cheek'
    }),
    s('DIVERTIR', 'romance_familia', 'Divertir', 'Have Fun', '🎉', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'shake', face: 'happy',
      hsPt: 'Mãos abertas vibrando alegres diante do peito', hsEn: 'Open hands fluttering joyfully before chest'
    }),
    s('IMPRESSIONADO', 'romance_familia', 'Impressionado', 'Impressed', '🤩', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'question',
      hsPt: 'Mãos abrindo surpresas diante do rosto com olhos arregalados', hsEn: 'Hands opening wide before face in amazement'
    }),
    s('AGITADO', 'romance_familia', 'Agitado', 'Busy / Hectic', '🌀', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'circle',
      hsPt: 'Mãos girando rápido alternadamente diante do peito', hsEn: 'Hands spinning rapidly alternately before chest'
    }),
    s('GOSTOSO', 'romance_familia', 'Gostoso', 'Delicious / Tasty', '😋', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'circle', face: 'happy',
      hsPt: 'Mão tocando a boca e girando suavemente na bochecha', hsEn: 'Hand touching mouth and circling gently on cheek'
    }),
    s('FOME', 'sensacoes', 'Fome', 'Hungry', '🍽️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'down',
      hsPt: 'Mão em C descendo pelo centro do peito até o estômago', hsEn: 'C-hand moving down center chest to stomach'
    }),
    s('SEDE', 'sensacoes', 'Sede', 'Thirsty', '🥤', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'neck', motion: 'down',
      hsPt: 'Indicador deslizando para baixo na frente do pescoço', hsEn: 'Index sliding down front of throat'
    }),
    s('SONO', 'sensacoes', 'Sono', 'Sleepy', '😴', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'down',
      hsPt: 'Mão descendo diante do rosto fechando os dedos com bocejo', hsEn: 'Hand lowering before face while fingers close'
    }),
    s('SUOR', 'sensacoes', 'Suor', 'Sweat', '💦', {
      f: ['curled', 'bent', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'slide',
      hsPt: 'Indicador curvado passando na testa e sacudindo para o lado', hsEn: 'Bent index wiping forehead and flicking aside'
    }),
    s('COCEIRA', 'sensacoes', 'Coceira', 'Itch', '🤏', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'arm', motion: 'oscillate',
      hsPt: 'Dedos curvados coçando suavemente o antebraço esquerdo', hsEn: 'Curved fingers lightly scratching left forearm'
    }),
    s('TONTURA', 'sensacoes', 'Tontura', 'Dizzy', '💫', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'circle',
      hsPt: 'Mão aberta girando em espiral diante da testa', hsEn: 'Open hand spiraling in front of forehead'
    }),
    s('SABADO', 'semana', 'Sábado', 'Saturday', '🗓️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'close', face: 'happy',
      hsPt: 'Mão em S fechando e abrindo suavemente junto ao queixo', hsEn: 'S-hand opening and closing gently beside chin'
    }),
    s('FERIADO', 'perguntas_tempo', 'Feriado', 'Holiday', '🎉', {
      "f": [
        "bent",
        "ext",
        "ext",
        "ext",
        "ext"
      ],
      "motion": null,
      "face": "neutral",
      "hsPt": "Duas mãos abertas com dedos juntos, braços cruzados",
      "hsEn": "Both hands open with fingers together, arms crossed",
      "locPt": "Sobre os ombros opostos, à frente do peito",
      "locEn": "Over opposite shoulders, in front of the chest",
      "movPt": "Cruzar os braços e apoiar as mãos nos ombros opostos",
      "movEn": "Cross the arms and place the hands on opposite shoulders",
      "oriPt": "Palmas voltadas para os ombros",
      "oriEn": "Palms facing the shoulders",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme INES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES; the text describes the sequence and the image shows a key frame.",
      "loc": "chest",
      "palm": "in",
      "assessmentLimited": true
    }),
    s('FERIAS', 'perguntas_tempo', 'Férias', 'Vacation', '🏖️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'wave', face: 'happy',
      hsPt: 'Polegares perto dos ombros com dedos abertos balançando', hsEn: 'Thumbs near shoulders with open fingers waving'
    }),
    s('MINUTO', 'perguntas_tempo', 'Minuto', 'Minute', '⏱️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'arc',
      hsPt: 'Indicador dando pequeno avanço sobre a palma esquerda vertical', hsEn: 'Index ticking slightly across vertical left palm'
    }),
    s('FUTURO', 'perguntas_tempo', 'Futuro', 'Future', '🔮', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'push', face: 'happy',
      hsPt: 'Mão aberta avançando em arco longo para frente', hsEn: 'Open hand sweeping forward in a long arc'
    }),
    s('PASSADO_TEMPO', 'perguntas_tempo', 'Passado', 'Past', '🕰️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'arc',
      hsPt: 'Mão aberta lançando arco suave para trás sobre o ombro', hsEn: 'Open hand arcing backward over the shoulder'
    }),
    s('ELE', 'conectivos', 'Ele', 'He / Him', '👉', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'straight',
      hsPt: 'Indicador apontando claramente para o lado direito', hsEn: 'Index finger pointing clearly to the side'
    }),
    s('ELA', 'conectivos', 'Ela', 'She / Her', '👩', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'cheek', motion: 'arc', face: 'happy',
      hsPt: 'Mão tocando a bochecha e apontando para o lado', hsEn: 'Hand touching cheek and pointing to the side'
    }),
    s('OUTRO', 'conectivos', 'Outro', 'Other / Another', '🔄', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'arc',
      hsPt: 'Mão em polegar para cima girando o pulso para o lado', hsEn: 'Thumbs-up hand rotating wrist outward'
    }),
    s('ANTES', 'conectivos', 'Antes', 'Before', '⏮️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'pull',
      hsPt: 'Mão aberta recuando em direção ao corpo diante da palma esquerda', hsEn: 'Open hand pulling back before upright left palm'
    }),
    s('TALVEZ', 'conectivos', 'Talvez', 'Maybe', '🤔', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'oscillate', face: 'question',
      hsPt: 'Palmas para cima alternando levemente de altura em dúvida', hsEn: 'Upward palms alternating height in uncertainty',
      oriPt: "Palmas para cima.",
      oriEn: "Palms facing up."
    }),
    s('JUNTOS', 'conectivos', 'Juntos', 'Together', '🤝', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'push', face: 'happy',
      hsPt: 'Dois punhos encostados movendo-se unidos para frente', hsEn: 'Both fists together moving forward in unison'
    }),
    s('ANDAR', 'verbos', 'Andar', 'Walk', '🚶', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'oscillate', face: 'happy',
      hsPt: 'Indicador e médio para baixo alternando passos no espaço neutro', hsEn: 'Index and middle downward alternating walking steps'
    }),
    s('CORRER', 'verbos', 'Correr', 'Run', '🏃', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'push', face: 'happy',
      hsPt: 'Braços dobrados com mãos em L movendo rápido para frente', hsEn: 'Bent arms with L-hands pumping forward like running'
    }),
    s('PULAR', 'verbos', 'Pular', 'Jump', '🦘', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Dedos em V saltando em arco a partir da palma esquerda', hsEn: 'V-fingers leaping upward from open left palm'
    }),
    s('SENTAR', 'verbos', 'Sentar', 'Sit', '🪑', {
      f: ['curled', 'bent', 'bent', 'curled', 'curled'], motion: 'down',
      hsPt: 'Dedos indicador e médio dobrando sobre os da mão esquerda', hsEn: 'Index and middle fingers folding onto left fingers'
    }),
    s('CAIR', 'verbos', 'Cair', 'Fall', '🍂', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'down', face: 'question',
      hsPt: 'Dedos em V tombando da palma esquerda para o lado', hsEn: 'V-fingers tipping off left palm to the side'
    }),
    s('PARAR', 'verbos', 'Parar', 'Stop', '🛑', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down',
      hsPt: 'Lateral da mão direita descendo em corte sobre a palma esquerda', hsEn: 'Edge of right hand chopping cleanly onto left palm'
    }),
    s('ABRIR', 'verbos', 'Abrir', 'Open', '🚪', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Duas mãos unidas no centro separando-se como portas', hsEn: 'Hands together at center opening wide like doors'
    }),
    s('FECHAR', 'verbos', 'Fechar', 'Close', '🔒', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'close',
      hsPt: 'Duas mãos separadas aproximando-se até fechar no centro', hsEn: 'Open hands closing together at center'
    }),
    s('ENTRAR', 'verbos', 'Entrar', 'Enter', '➡️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide', face: 'happy',
      hsPt: 'Mão direita deslizando por baixo do arco da mão esquerda', hsEn: 'Right hand sliding inward under left-hand arch'
    }),
    s('SUBIR', 'verbos', 'Subir', 'Go Up / Climb', '⬆️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: 'Dedos em V subindo degraus imaginários à frente do peito', hsEn: 'V-fingers climbing imaginary steps upward'
    }),
    s('DESCER', 'verbos', 'Descer', 'Go Down', '⬇️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'down',
      hsPt: 'Mão descendo suavemente em degraus para baixo', hsEn: 'Hand stepping smoothly downward'
    }),
    s('TRAZER', 'verbos', 'Trazer', 'Bring', '🤲', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'pull', face: 'happy',
      hsPt: 'Mãos abertas trazendo algo da frente em direção ao peito', hsEn: 'Open hands pulling something toward chest'
    }),
    s('LEVAR', 'verbos', 'Levar', 'Take / Carry', '📦', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'push', face: 'happy',
      hsPt: 'Mãos abertas deslocando algo de um lado para frente', hsEn: 'Open hands carrying something forward'
    }),
    s('COLOCAR', 'verbos', 'Colocar', 'Put / Place', '📍', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'down',
      hsPt: "Com as mãos vazias, simule apoiar algo à frente do corpo.", hsEn: "With empty hands, mime setting something down in front of the body."
    }),
    s('TIRAR', 'verbos', 'Tirar', 'Take Out / Remove', '🤏', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'pull',
      hsPt: 'Mão em pinça puxando algo para fora da palma esquerda', hsEn: 'Pinching hand pulling something off left palm'
    }),
    s('GUARDAR', 'verbos', 'Guardar', 'Keep / Store', '🗄️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'close', face: 'happy',
      hsPt: 'Mão colocando item dentro da mão esquerda em concha', hsEn: 'Right hand tucking item into cupped left hand'
    }),
    s('PROCURAR', 'verbos', 'Procurar', 'Search / Look For', '🔎', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'circle', face: 'question',
      hsPt: 'Mão em C circulando diante dos olhos como lupa', hsEn: 'C-hand circling in front of eyes like magnifier'
    }),
    s('ENCONTRAR', 'verbos', 'Encontrar', 'Find', '💡', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: 'Polegar e indicador pinçando algo do ar e erguendo', hsEn: 'Thumb and index pinching air and lifting in triumph'
    }),
    s('LER', 'verbos', 'Ler', 'Read', '📖', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Dedos em V deslizando de cima para baixo lendo a palma esquerda', hsEn: 'V-fingers scanning down open left palm like a page'
    }),
    s('ESCREVER', 'verbos', 'Escrever', 'Write', '✍️', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'slide', face: 'happy',
      hsPt: "Com os dedos da mão vazia, simule escrever com uma caneta sobre a palma esquerda.", hsEn: "With the fingers of an empty hand, mime writing with a pen on the left palm."
    }),
    s('EXPLICAR', 'verbos', 'Explicar', 'Explain', '💬', {
      "f": [
        "bent",
        "ext",
        "ext",
        "ext",
        "ext"
      ],
      "motion": "alternate",
      "face": "neutral",
      "hsPt": "Duas mãos abertas na etapa final, com dedos juntos",
      "hsEn": "Both hands open in the final stage, with fingers together",
      "locPt": "Início perto das têmporas; depois à frente do tronco",
      "locEn": "Start near the temples; then in front of the torso",
      "movPt": "Iniciar junto às têmporas e continuar com mãos abertas alternando à frente; a imagem mostra a etapa aberta",
      "movEn": "Start near the temples and continue with open hands alternating in front; the image shows the open-hand stage",
      "oriPt": "Na etapa final, palmas voltadas para o corpo e alternando orientação",
      "oriEn": "In the final stage, palms toward the body with alternating orientation",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme INES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES; the text describes the sequence and the image shows a key frame.",
      "loc": "neutral",
      "palm": "in",
      "assessmentLimited": true
    }),
    s('PAGAR', 'verbos', 'Pagar', 'Pay', '💳', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'push',
      hsPt: 'Indicador deslizando para fora a partir da palma esquerda', hsEn: 'Index sliding outward from open left palm'
    }),
    s('RECEBER', 'verbos', 'Receber', 'Receive', '🎁', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'pull', face: 'happy',
      hsPt: 'Mãos abertas fechando ao puxar algo recebido ao peito', hsEn: 'Open hands closing as they pull toward chest'
    }),
    s('VENDER', 'verbos', 'Vender', 'Sell', '🏷️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'push', face: 'happy',
      hsPt: 'Mãos oferecendo mercadoria para frente alternadamente', hsEn: 'Hands offering goods forward alternately'
    }),
    s('LAVAR', 'verbos', 'Lavar', 'Wash', '🫧', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'circle', face: 'happy',
      hsPt: 'Punhos fechados esfregando-se em movimento circular', hsEn: 'Closed fists rubbing together in circular wash'
    }),
    s('LIMPAR', 'verbos', 'Limpar', 'Clean', '✨', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide', face: 'happy',
      hsPt: 'Palma direita deslizando limpando a palma esquerda aberta', hsEn: 'Right palm wiping cleanly across open left palm'
    }),
    s('COZINHAR', 'verbos', 'Cozinhar', 'Cook', '🍳', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'arc', face: 'happy',
      hsPt: 'Mão virando alimento sobre a palma esquerda como frigideira', hsEn: 'Right hand flipping food over left-palm pan'
    }),
    s('DIRIGIR', 'verbos', 'Dirigir', 'Drive', '🚗', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'circle', face: 'happy',
      hsPt: "Com as mãos vazias, simule segurar e girar um volante.", hsEn: "With empty hands, mime holding and turning a steering wheel."
    }),
    s('VIAJAR', 'verbos', 'Viajar', 'Travel', '✈️', {
      f: ['curled', 'bent', 'bent', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Mão em V dobrado fazendo arco amplo para frente', hsEn: 'Bent V-hand sweeping in a wide travel arc'
    }),
    s('CHAMAR', 'verbos', 'Chamar', 'Call / Summon', '🙋', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'arm', motion: 'tap', face: 'happy',
      hsPt: 'Mão batendo suavemente no ombro/braço chamando', hsEn: 'Hand tapping gently on shoulder/arm to call'
    }),
    s('ACEITAR', 'verbos', 'Aceitar', 'Accept', '✅', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'pull', face: 'happy',
      hsPt: 'Mãos abertas fechando suavemente ao puxar ao peito', hsEn: 'Open hands closing softly toward chest'
    }),
    s('RECUSAR', 'verbos', 'Recusar', 'Refuse', '🙅', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'push', face: 'negation',
      hsPt: 'Mão empurrando para o lado negando oferta', hsEn: 'Hand pushing sideways declining an offer'
    }),
    s('PROMETER', 'verbos', 'Prometer', 'Promise', '🤞', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'down',
      hsPt: 'Indicador nos lábios pousando firme sobre a palma esquerda', hsEn: 'Index from lips landing firmly on left palm'
    }),
    s('PERDOAR', 'verbos', 'Perdoar', 'Forgive', '🕊️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide', face: 'happy',
      hsPt: 'Palma direita deslizando suavemente sobre a palma esquerda', hsEn: 'Right palm gliding gently over left palm'
    }),
    s('SONHAR', 'verbos', 'Sonhar', 'Dream', '💭', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'up', face: 'happy',
      hsPt: 'Indicador saindo da testa em movimento ondulado subindo', hsEn: 'Index waving upward from forehead'
    }),
    s('CONHECER', 'verbos', 'Conhecer', 'Know / Meet', '🤝', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'cheek', motion: 'tap', face: 'happy',
      hsPt: 'Pontas dos dedos tocando suavemente a bochecha/queixo', hsEn: 'Fingertips tapping softly near cheek/chin'
    }),
    s('ALTO', 'adjetivos', 'Alto', 'Tall / High', '📏', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'up', face: 'happy',
      hsPt: 'Mão aberta erguida bem acima da cabeça indicando altura', hsEn: 'Open hand raised high above head'
    }),
    s('BAIXO', 'adjetivos', 'Baixo', 'Short / Low', '📉', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down',
      hsPt: 'Mão com palma para baixo descendo perto da cintura', hsEn: 'Downward palm lowering near waist',
      oriPt: "Palma para baixo.",
      oriEn: "Palm facing down."
    }),
    s('FORTE', 'adjetivos', 'Forte', 'Strong', '💪', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: 'Braços flexionados mostrando força com punhos cerrados', hsEn: 'Arms flexed showing strength with fists'
    }),
    s('FRACO', 'adjetivos', 'Fraco', 'Weak', '😮‍💨', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'down',
      hsPt: 'Dedos dobrando-se frouxos sobre a palma esquerda', hsEn: 'Fingers drooping loosely onto left palm'
    }),
    s('LIMPO', 'adjetivos', 'Limpo', 'Clean', '🧼', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide', face: 'happy',
      hsPt: 'Palma direita deslizando limpa sobre a palma esquerda', hsEn: 'Right palm gliding cleanly over left palm'
    }),
    s('SUJO', 'adjetivos', 'Sujo', 'Dirty', '🤢', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'oscillate', face: 'negation',
      hsPt: 'Dorso da mão sob o queixo mexendo os dedos', hsEn: 'Back of hand under chin wiggling fingers'
    }),
    s('CHEIO', 'adjetivos', 'Cheio', 'Full', '🥛', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide', face: 'happy',
      hsPt: 'Mão reta passando rente por cima do punho esquerdo', hsEn: 'Flat hand skimming across top of left fist'
    }),
    s('VAZIO', 'adjetivos', 'Vazio', 'Empty', '🕳️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'slide',
      hsPt: 'Dedo deslizando limpo pelo dorso da mão esquerda', hsEn: 'Finger sliding cleanly across back of left hand'
    }),
    s('CLARO', 'adjetivos', 'Claro', 'Bright / Light', '☀️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'open', face: 'happy',
      hsPt: 'Mãos fechadas diante do rosto abrindo como raios de luz', hsEn: 'Closed hands before face bursting open like light'
    }),
    s('ESCURO', 'adjetivos', 'Escuro', 'Dark', '🌑', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'close',
      hsPt: 'Mãos abertas cruzando diante dos olhos cobrindo a luz', hsEn: 'Open hands crossing before eyes blocking light'
    }),
    s('LENTO', 'adjetivos', 'Lento', 'Slow', '🐢', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'arm', motion: 'slide',
      hsPt: 'Mão deslizando bem devagar ao longo do braço esquerdo', hsEn: 'Hand sliding very slowly along left arm'
    }),
    s('ERRADO', 'adjetivos', 'Errado', 'Wrong', '❌', {
      f: ['ext', 'curled', 'curled', 'curled', 'ext'], loc: 'chin', motion: 'tap', face: 'negation',
      hsPt: 'Mão em Y tocando suavemente o queixo com sobrancelha franzida', hsEn: 'Y-hand tapping chin with furrowed brow'
    }),
    s('IGUAL', 'adjetivos', 'Igual', 'Equal / Same', '🟰', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Dois indicadores paralelos batendo-se lado a lado', hsEn: 'Parallel index fingers tapping side by side'
    }),
    s('DIFERENTE', 'adjetivos', 'Diferente', 'Different', '🔀', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'open',
      hsPt: 'Dois indicadores cruzados separando-se para lados opostos', hsEn: 'Crossed index fingers parting outward'
    }),
    s('PESADO', 'adjetivos', 'Pesado', 'Heavy', '🏋️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', face: 'negation',
      hsPt: 'Palmas para cima baixando com peso imaginário', hsEn: 'Upward palms sinking under heavy weight',
      oriPt: "Palmas para cima.",
      oriEn: "Palms facing up."
    }),
    s('LEVE', 'adjetivos', 'Leve', 'Light (Weight)', '🪶', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'up', face: 'happy',
      hsPt: 'Palmas para cima flutuando levemente para cima', hsEn: 'Upward palms floating lightly upward',
      oriPt: "Palmas para cima.",
      oriEn: "Palms facing up."
    }),
    s('DOCE', 'adjetivos', 'Doce', 'Sweet', '🍯', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'down', face: 'happy',
      hsPt: 'Ponta dos dedos tocando os lábios e descendo suave', hsEn: 'Fingertips brushing lips and sliding gently down'
    }),
    s('SALGADO', 'adjetivos', 'Salgado', 'Salty', '🧂', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chin', motion: 'tap', face: 'happy',
      hsPt: 'Indicador e médio tocando junto ao queixo/lábios', hsEn: 'Index and middle tapping near chin/lips'
    }),
    s('ROSA', 'cores', 'Rosa', 'Pink', '🩷', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'cheek', motion: 'down', face: 'happy',
      hsPt: 'Mão em R deslizando suavemente na bochecha', hsEn: 'R-hand gliding gently down cheek'
    }),
    s('ROXO', 'cores', 'Roxo', 'Purple', '🟣', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'circle', face: 'happy',
      hsPt: 'Mão em R girando suavemente sobre o dorso da mão esquerda', hsEn: 'R-hand circling gently over back of left hand'
    }),
    s('LARANJA', 'cores', 'Laranja', 'Orange', '🟠', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'cheek', motion: 'close', face: 'happy',
      hsPt: 'Mão em C apertando em frente à bochecha como espremendo laranja', hsEn: 'C-hand squeezing beside cheek like an orange'
    }),
    s('MARROM', 'cores', 'Marrom', 'Brown', '🟤', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'cheek', motion: 'down', face: 'happy',
      hsPt: 'Mão em M deslizando suavemente pela bochecha/antebraço', hsEn: 'M-hand gliding smoothly down cheek/forearm'
    }),
    s('CINZA', 'cores', 'Cinza', 'Gray', '🩶', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'oscillate',
      hsPt: 'Mãos abertas passando os dedos entre si alternadamente', hsEn: 'Open hands passing fingers through each other'
    }),
    s('DOURADO', 'cores', 'Dourado', 'Gold', '✨', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'down', face: 'happy',
      hsPt: 'Indicador tocando a orelha/brinco e abrindo cintilante', hsEn: 'Index touching earring and fluttering downward'
    }),
    s('DEZ', 'cidadania_datas', 'Dez', 'Ten', '🔟', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'shake', face: 'happy',
      hsPt: 'Mão com polegar para cima dando pequeno giro lateral', hsEn: 'Thumbs-up hand giving a quick lateral twist'
    }),
    s('VINTE', 'cidadania_datas', 'Vinte', 'Twenty', '2️⃣', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'close', face: 'happy',
      hsPt: 'Polegar e indicador abrindo e fechando em pinça limpa', hsEn: 'Thumb and index pinching cleanly in neutral space'
    }),
    s('CEM', 'cidadania_datas', 'Cem', 'Hundred', '💯', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'open', face: 'happy',
      hsPt: 'Mão em 1 abrindo rapidamente em C no espaço neutro', hsEn: '1-hand snapping open into C-hand'
    }),
    s('MIL', 'cidadania_datas', 'Mil', 'Thousand', '🔢', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'tap', face: 'happy',
      hsPt: 'Dedos dobrados batendo na palma esquerda aberta em destaque', hsEn: 'Bent fingers tapping open left palm'
    }),
    s('PRIMEIRO', 'cidadania_datas', 'Primeiro', 'First', '🥇', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'circle', face: 'happy',
      hsPt: 'Indicador erguido girando no topo destacando o 1º lugar', hsEn: 'Raised index circling at top for 1st place'
    }),
    s('ULTIMO', 'cidadania_datas', 'Último', 'Last', '🔚', {
      f: ['curled', 'curled', 'curled', 'curled', 'ext'], motion: 'tap',
      hsPt: 'Dedo mínimo direito tocando a ponta do mínimo esquerdo', hsEn: 'Right pinky tapping tip of left pinky'
    }),
    s('BANANA', 'frutas_lanches', 'Banana', 'Banana', '🍌', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Mão descascando suavemente o indicador esquerdo vertical', hsEn: 'Right hand peeling vertical left index like banana'
    }),
    s('MACA', 'frutas_lanches', 'Maçã', 'Apple', '🍎', {
      f: ['curled', 'bent', 'curled', 'curled', 'curled'], loc: 'cheek', motion: 'circle', face: 'happy',
      hsPt: 'Nó do indicador girando na bochecha', hsEn: 'Index knuckle twisting against cheek'
    }),
    s('MORANGO', 'frutas_lanches', 'Morango', 'Strawberry', '🍓', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Mão beliscando suavemente a ponta do indicador esquerdo', hsEn: 'Hand lightly pinching tip of left index'
    }),
    s('UVA', 'frutas_lanches', 'Uva', 'Grape', '🍇', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Dedos pinçando uvas imaginárias sobre o punho esquerdo', hsEn: 'Fingers plucking imaginary grapes over left fist'
    }),
    s('MELANCIA', 'frutas_lanches', 'Melancia', 'Watermelon', '🍉', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'oscillate', face: 'happy',
      hsPt: "Com as mãos vazias, simule apoiar uma fatia larga perto da boca.", hsEn: "With empty hands, mime supporting a wide slice near the mouth."
    }),
    s('ABACAXI', 'frutas_lanches', 'Abacaxi', 'Pineapple', '🍍', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'up', face: 'happy',
      hsPt: 'Mão aberta sobre o punho esquerdo imitando coroa do abacaxi', hsEn: 'Open hand rising over left fist like pineapple crown'
    }),
    s('PIZZA', 'frutas_lanches', 'Pizza', 'Pizza', '🍕', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'arc', face: 'happy',
      hsPt: 'Mão em pinça levando fatia triangular até a boca', hsEn: 'Pinching hand bringing pizza slice to mouth'
    }),
    s('HAMBURGUER', 'frutas_lanches', 'Hambúrguer', 'Burger', '🍔', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'close', face: 'happy',
      hsPt: "Com as duas mãos vazias em concha, simule apoiar um lanche diante da boca.", hsEn: "With both empty hands cupped, mime supporting a burger in front of the mouth."
    }),
    s('BATATA', 'frutas_lanches', 'Batata', 'Potato', '🥔', {
      f: ['curled', 'bent', 'bent', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Dedos dobrados tocando o dorso da mão esquerda como garfo', hsEn: 'Bent fingers tapping back of left hand like fork'
    }),
    s('TOMATE', 'frutas_lanches', 'Tomate', 'Tomato', '🍅', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'down', face: 'happy',
      hsPt: 'Indicador nos lábios e depois cortando sobre o punho esquerdo', hsEn: 'Index from lips slicing down over left fist'
    }),
    s('MACARRAO', 'frutas_lanches', 'Macarrão', 'Pasta / Noodles', '🍝', {
      f: ['curled', 'curled', 'curled', 'curled', 'ext'], motion: 'wave', face: 'happy',
      hsPt: 'Dedos mínimos afastando-se em movimento ondulado', hsEn: 'Pinkies waving outward like spaghetti strands'
    }),
    s('CHOCOLATE', 'frutas_lanches', 'Chocolate', 'Chocolate', '🍫', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'circle', face: 'happy',
      hsPt: 'Mão em C girando sobre o dorso da mão esquerda fechada', hsEn: 'C-hand circling over back of closed left hand'
    }),
    s('BOLO', 'frutas_lanches', 'Bolo', 'Cake', '🎂', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'down', face: 'happy',
      hsPt: 'Mão em C pousando sobre a palma esquerda aberta', hsEn: 'C-hand landing onto open left palm like cake'
    }),
    s('SORVETE', 'frutas_lanches', 'Sorvete', 'Ice Cream', '🍦', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'circle', face: 'happy',
      hsPt: 'Punho levando casquinha imaginária perto da boca', hsEn: 'Fist circling imaginary ice cream cone near mouth'
    }),
    s('ACAI', 'frutas_lanches', 'Açaí', 'Açaí', '🫐', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'up', face: 'happy',
      hsPt: 'Mão com colher levando da tigela até a boca', hsEn: 'Hand spooning from left-hand bowl to mouth'
    }),
    s('FEIJOADA', 'frutas_lanches', 'Feijoada', 'Feijoada', '🍲', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'circle', face: 'happy',
      hsPt: 'Mão mexendo panela grande imaginária sobre o braço esquerdo', hsEn: 'Hand stirring big pot over left arm'
    }),
    s('ACUCAR', 'frutas_lanches', 'Açúcar', 'Sugar', '🍬', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'down', face: 'happy',
      hsPt: 'Dedos salpicando grãos doces diante da boca', hsEn: 'Fingers sprinkling sweet grains before mouth'
    }),
    s('SAL', 'frutas_lanches', 'Sal', 'Salt', '🧂', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'tap',
      hsPt: 'Indicador e médio batendo de leve como saleiro', hsEn: 'Index and middle tapping lightly like salt shaker'
    }),
    s('MESA', 'casa_objetos', 'Mesa', 'Table', '🪑', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open',
      hsPt: 'Duas mãos planas deslizando formando o tampo da mesa', hsEn: 'Flat hands sliding outward forming tabletop'
    }),
    s('CADEIRA', 'casa_objetos', 'Cadeira', 'Chair', '🪑', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Indicador e médio apoiando sobre os da mão esquerda', hsEn: 'Index and middle tapping onto left fingers like seat'
    }),
    s('SOFA', 'casa_objetos', 'Sofá', 'Sofa / Couch', '🛋️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Mãos desenhando encosto e assento largo de sofá', hsEn: 'Hands outlining wide sofa seat and armrests'
    }),
    s('PORTA', 'casa_objetos', 'Porta', 'Door', '🚪', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'arc',
      hsPt: 'Mãos planas abrindo a direita em dobradiça como porta', hsEn: 'Flat hands hinging right hand open like a door'
    }),
    s('JANELA', 'casa_objetos', 'Janela', 'Window', '🪟', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'up', face: 'happy',
      hsPt: 'Mãos horizontais subindo a superior como janela abrindo', hsEn: 'Horizontal hands lifting top hand like window'
    }),
    s('ESPELHO', 'casa_objetos', 'Espelho', 'Mirror', '🪞', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'circle', face: 'happy',
      hsPt: 'Mão aberta diante do rosto girando como reflexo', hsEn: 'Open hand before face turning like mirror reflection'
    }),
    s('PRATO', 'casa_objetos', 'Prato', 'Plate', '🍽️', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'circle',
      hsPt: 'Dedos em pinça contornando círculo raso à frente', hsEn: 'Pinching fingers tracing round plate'
    }),
    s('COPO', 'casa_objetos', 'Copo', 'Cup / Glass', '🥛', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'down',
      hsPt: 'Mão em C pousando sobre a palma esquerda aberta', hsEn: 'C-hand setting down onto open left palm'
    }),
    s('COLHER', 'casa_objetos', 'Colher', 'Spoon', '🥄', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chin', motion: 'arc', face: 'happy',
      hsPt: 'Dedos curvados levando alimento da palma esquerda à boca', hsEn: 'Curved fingers scooping from left palm to mouth'
    }),
    s('GARFO', 'casa_objetos', 'Garfo', 'Fork', '🍴', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'tap',
      hsPt: 'Indicador e médio espetando suavemente a palma esquerda', hsEn: 'Index and middle poking open left palm'
    }),
    s('FACA', 'casa_objetos', 'Faca', 'Knife', '🔪', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'slide',
      hsPt: 'Indicador deslizando em corte de vaivém sobre o esquerdo', hsEn: 'Index slicing back and forth across left index'
    }),
    s('PANELA', 'casa_objetos', 'Panela', 'Pot / Pan', '🍳', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: "Com as mãos vazias, simule segurar duas alças laterais e erguer uma panela.", hsEn: "With empty hands, mime gripping two side handles and lifting a pot."
    }),
    s('TOALHA', 'casa_objetos', 'Toalha', 'Towel', '🛁', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'neck', motion: 'oscillate', face: 'happy',
      hsPt: "Com as mãos vazias, simule secar a região atrás dos ombros e do pescoço com uma toalha.", hsEn: "With empty hands, mime drying behind the shoulders and neck with a towel."
    }),
    s('ESCOVA', 'casa_objetos', 'Escova', 'Brush', '🪥', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'down', face: 'happy',
      hsPt: 'Mão passando suavemente pelos fios como escovando cabelo', hsEn: 'Hand brushing smoothly down hair'
    }),
    s('PAPEL', 'casa_objetos', 'Papel', 'Paper', '📄', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'tap',
      hsPt: 'Palma direita batendo suavemente sobre a palma esquerda', hsEn: 'Right palm tapping softly onto open left palm'
    }),
    s('CANETA', 'casa_objetos', 'Caneta', 'Pen', '🖊️', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: "Com a mão vazia, simule apoiar uma caneta entre polegar e indicador e clicar sua ponta.", hsEn: "With an empty hand, mime holding a pen between thumb and index and clicking its tip."
    }),
    s('BOLSA', 'casa_objetos', 'Bolsa', 'Bag / Purse', '👜', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'tap', face: 'happy',
      hsPt: "Com a mão vazia junto ao ombro, simule segurar a alça de uma bolsa.", hsEn: "With an empty hand near the shoulder, mime holding a purse strap."
    }),
    s('CARTEIRA', 'casa_objetos', 'Carteira', 'Wallet', '👛', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Mãos unidas abrindo como carteira dobrável', hsEn: 'Joined hands opening like a bifold wallet'
    }),
    s('NARIZ', 'corpo_roupas', 'Nariz', 'Nose', '👃', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'tap', face: 'happy',
      hsPt: 'Indicador tocando suavemente a ponta do próprio nariz', hsEn: 'Index lightly tapping tip of own nose'
    }),
    s('ORELHA', 'corpo_roupas', 'Orelha', 'Ear', '👂', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'face', motion: 'tap',
      hsPt: 'Polegar e indicador pinçando suavemente o lóbulo da orelha', hsEn: 'Thumb and index gently pinching earlobe'
    }),
    s('CABELO', 'corpo_roupas', 'Cabelo', 'Hair', '💇', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'pull', face: 'happy',
      hsPt: 'Mão segurando suavemente uma mecha do cabelo', hsEn: 'Hand gently holding a strand of hair'
    }),
    s('PESCOCO', 'corpo_roupas', 'Pescoço', 'Neck', '🧣', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'neck', motion: 'tap',
      hsPt: 'Mão em C tocando suavemente a frente do pescoço', hsEn: 'C-hand lightly touching front of neck'
    }),
    s('OMBRO', 'corpo_roupas', 'Ombro', 'Shoulder', '🤷', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'tap', face: 'happy',
      hsPt: 'Mão tocando firmemente o ombro esquerdo', hsEn: 'Hand tapping left shoulder'
    }),
    s('BRACO', 'corpo_roupas', 'Braço', 'Arm', '💪', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'arm', motion: 'slide',
      hsPt: 'Mão deslizando suavemente pelo antebraço esquerdo', hsEn: 'Hand sliding smoothly along left forearm'
    }),
    s('PERNA', 'corpo_roupas', 'Perna', 'Leg', '🦵', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'down',
      hsPt: 'Indicador apontando para baixo destacando a perna', hsEn: 'Index pointing down toward leg'
    }),
    s('PE', 'corpo_roupas', 'Pé', 'Foot', '🦶', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down',
      hsPt: 'Mão plana batendo suavemente para baixo indicando o pé', hsEn: 'Flat hand tapping downward to indicate foot'
    }),
    s('DEDO', 'corpo_roupas', 'Dedo', 'Finger', '☝️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Mão direita apontando para o indicador esquerdo erguido', hsEn: 'Right hand pointing at raised left index finger'
    }),
    s('JOELHO', 'corpo_roupas', 'Joelho', 'Knee', '🦵', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'down',
      hsPt: 'Mão curvada dando leve toque simbolizando o joelho', hsEn: 'Curved hand tapping downward for knee'
    }),
    s('COSTAS', 'corpo_roupas', 'Costas', 'Back (Body)', '🔙', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'arc',
      hsPt: 'Mão apontando por cima do ombro indicando as costas', hsEn: 'Hand pointing over shoulder toward back'
    }),
    s('SANGUE', 'corpo_roupas', 'Sangue', 'Blood', '🩸', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', face: 'negation',
      hsPt: 'Dedos descendo tremendo a partir do dorso da mão esquerda', hsEn: 'Fingers fluttering down from back of left hand'
    }),
    s('MONTANHA', 'natureza_viagem', 'Montanha', 'Mountain', '⛰️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'up', face: 'happy',
      hsPt: 'Mãos subindo em pico triangular desenhando montanha', hsEn: 'Hands rising into triangular mountain peak'
    }),
    s('RIO', 'natureza_viagem', 'Rio', 'River', '🏞️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'wave', face: 'happy',
      hsPt: 'Mãos abertas serpenteando juntas como correnteza de rio', hsEn: 'Open hands winding forward like river current'
    }),
    s('CACHOEIRA', 'natureza_viagem', 'Cachoeira', 'Waterfall', '🌊', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', face: 'happy',
      hsPt: 'Mãos descendo com dedos vibrando como queda d’água', hsEn: 'Hands cascading down with fluttering fingers'
    }),
    s('FLORESTA', 'natureza_viagem', 'Floresta', 'Forest', '🌲', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'oscillate', face: 'happy',
      hsPt: 'Antebraço erguido girando mão aberta repetindo para o lado', hsEn: 'Raised forearm rotating open hand across like trees'
    }),
    s('FOGO', 'natureza_viagem', 'Fogo', 'Fire', '🔥', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'up', face: 'question',
      hsPt: 'Mãos com dedos subindo tremendo como chamas', hsEn: 'Hands with flickering fingers rising like flames'
    }),
    s('PEDRA', 'natureza_viagem', 'Pedra', 'Stone / Rock', '🪨', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'tap',
      hsPt: 'Punho direito batendo firmemente sobre o punho esquerdo', hsEn: 'Right fist tapping firmly onto left fist'
    }),
    s('AEROPORTO', 'natureza_viagem', 'Aeroporto', 'Airport', '🛫', {
      f: ['ext', 'ext', 'curled', 'curled', 'ext'], motion: 'down', face: 'happy',
      hsPt: 'Mão em avião pousando suavemente sobre a palma esquerda', hsEn: 'Airplane hand landing smoothly onto left palm'
    }),
    s('HOTEL', 'natureza_viagem', 'Hotel', 'Hotel', '🏨', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Mão em H apoiada no indicador esquerdo vertical', hsEn: 'H-hand resting on vertical left index'
    }),
    s('METRO', 'natureza_viagem', 'Metrô', 'Subway / Metro', '🚇', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'straight', face: 'happy',
      hsPt: 'Mão em M deslizando rápido sob a mão esquerda em túnel', hsEn: 'M-hand gliding forward under left-hand tunnel'
    }),
    s('BARCO', 'natureza_viagem', 'Barco', 'Boat', '⛵', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'wave', face: 'happy',
      hsPt: 'Mãos em concha de proa balançando nas ondas', hsEn: 'Cupped hands bobbing forward like a boat'
    }),
    s('TAXI', 'natureza_viagem', 'Táxi', 'Taxi', '🚕', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'push', face: 'happy',
      hsPt: 'Mão em T balançando para frente chamando táxi', hsEn: 'T-hand bobbing forward calling a taxi'
    }),
    s('PASSAPORTE', 'natureza_viagem', 'Passaporte', 'Passport', '🛂', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Mãos abertas como livrinho mostrando documento', hsEn: 'Open hands presenting booklet like passport'
    }),
    s('PRIMAVERA', 'natureza_viagem', 'Primavera', 'Spring', '🌸', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Mão fechada saindo pela mão esquerda e desabrochando', hsEn: 'Closed hand emerging and blooming like flower'
    }),
    s('VERAO', 'natureza_viagem', 'Verão', 'Summer', '🏖️', {
      f: ['curled', 'bent', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'slide', face: 'happy',
      hsPt: 'Indicador curvado na testa seguido de abano alegre', hsEn: 'Bent index wiping brow in sunny summer'
    }),
    s('OUTONO', 'natureza_viagem', 'Outono', 'Autumn / Fall', '🍂', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', face: 'happy',
      hsPt: 'Mão balançando de lado caindo devagar como folha seca', hsEn: 'Hand fluttering downward like falling leaf'
    }),
    s('INVERNO', 'natureza_viagem', 'Inverno', 'Winter', '❄️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'shake', face: 'happy',
      hsPt: 'Punhos fechados junto aos ombros tremendo de frio', hsEn: 'Fists near shoulders shivering lightly'
    }),
    s('NEVE', 'natureza_viagem', 'Neve', 'Snow', '🌨️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', face: 'happy',
      hsPt: 'Mãos descendo suavemente com dedos cintilando como flocos', hsEn: 'Hands drifting down with sparkling fingers like snow'
    }),
    s('NEBLINA', 'natureza_viagem', 'Neblina', 'Fog / Mist', '🌫️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'slide',
      hsPt: 'Mãos passando devagar diante do rosto como névoa', hsEn: 'Hands drifting slowly across face like mist'
    }),
    s('BASQUETE', 'cidadania_datas', 'Basquete', 'Basketball', '🏀', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'up', face: 'happy',
      hsPt: 'Mãos arremessando bola imaginária para a cesta', hsEn: 'Hands shooting imaginary basketball upward'
    }),
    s('VOLEI', 'cidadania_datas', 'Vôlei', 'Volleyball', '🏐', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'up', face: 'happy',
      hsPt: 'Mãos acima da testa dando toque de levantamento', hsEn: 'Hands above forehead setting a volleyball'
    }),
    s('TENIS', 'cidadania_datas', 'Tênis', 'Tennis', '🎾', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Mão com raquete imaginária fazendo rebatida lateral', hsEn: 'Hand swinging imaginary tennis racket'
    }),
    s('VIOLAO', 'cidadania_datas', 'Violão', 'Guitar', '🎸', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'oscillate', face: 'happy',
      hsPt: 'Mão esquerda no braço e direita dedilhando cordas', hsEn: 'Left hand on neck and right hand strumming'
    }),
    s('CANTAR', 'cidadania_datas', 'Cantar', 'Sing', '🎤', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'arm', motion: 'wave', face: 'happy',
      hsPt: 'Mão balançando em ritmo sobre o antebraço esquerdo', hsEn: 'Hand waving rhythmically over left forearm'
    }),
    s('PINTAR', 'cidadania_datas', 'Pintar', 'Paint', '🎨', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'slide', face: 'happy',
      hsPt: 'Mão com pincel imaginário pintando a palma esquerda', hsEn: 'Hand brushing imaginary paint onto left palm'
    }),
    s('CPF', 'cidadania_datas', 'CPF', 'Tax ID (CPF)', '🪪', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'arc',
      hsPt: 'Mão desenhando cartão seguido de identificação no peito', hsEn: 'Hand outlining ID card at chest'
    }),
    s('RG', 'cidadania_datas', 'RG (Identidade)', 'ID Card (RG)', '🆔', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Polegar pressionando a palma esquerda como digital', hsEn: 'Thumb pressing onto left palm like fingerprint'
    }),
    s('ASSINATURA', 'cidadania_datas', 'Assinatura', 'Signature', '🖋️', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'slide',
      hsPt: 'Mão assinando fluidamente sobre a palma esquerda', hsEn: 'Hand signing smoothly across open left palm'
    }),
    s('SENHA', 'cidadania_datas', 'Senha', 'Password', '🔐', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'tap',
      hsPt: 'Mão digitando código atrás da mão esquerda protegendo', hsEn: 'Hand typing secret code behind left hand'
    }),
    s('EMAIL', 'cidadania_datas', 'E-mail', 'Email', '📧', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'circle', face: 'happy',
      hsPt: 'Indicador traçando arroba (@) e enviando para frente', hsEn: 'Index tracing @ spiral and sending forward'
    }),
    s('CARREGADOR', 'cidadania_datas', 'Carregador', 'Charger', '🔌', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'push', face: 'happy',
      hsPt: 'Dedos em V encaixando na palma esquerda como tomada', hsEn: 'V-fingers plugging into left palm like charger'
    }),
    s('NATAL', 'cidadania_datas', 'Natal', 'Christmas', '🎄', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'arc', face: 'happy',
      hsPt: 'Mão em C/N em arco festivo natalino alegre', hsEn: 'C/N-hand sweeping in festive Christmas arc'
    }),
    s('ANO_NOVO', 'cidadania_datas', 'Ano Novo', 'New Year', '🎆', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Mãos subindo e abrindo como fogos de artifício', hsEn: 'Hands rising and bursting like fireworks'
    }),
    s('CARNAVAL', 'cidadania_datas', 'Carnaval', 'Carnival', '🎭', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'shake', face: 'happy',
      hsPt: 'Mãos abertas agitando no alto em ritmo de folia', hsEn: 'Open hands waving joyfully overhead for carnival'
    }),
    s('PASCOA', 'cidadania_datas', 'Páscoa', 'Easter', '🐰', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'forehead', motion: 'oscillate', face: 'happy',
      hsPt: 'Indicador e médio junto à cabeça como orelhas de coelho', hsEn: 'Index and middle beside head like bunny ears'
    }),
    s('PRESENTE', 'cidadania_datas', 'Presente', 'Gift / Present', '🎁', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'pull', face: 'happy',
      hsPt: 'Mãos em X puxando laço imaginário de caixa de presente', hsEn: 'X-hands untying imaginary gift ribbon'
    }),
    s('CONVITE', 'cidadania_datas', 'Convite', 'Invitation', '💌', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'pull', face: 'happy',
      hsPt: 'Mão aberta estendida trazendo em arco convidativo ao peito', hsEn: 'Open hand sweeping warmly toward chest'
    }),
    s('AMBULANCIA', 'saude', 'Ambulância', 'Ambulance', '🚑', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'circle', face: 'question',
      hsPt: 'Mão girando no alto como giroflex de sirene', hsEn: 'Hand spinning overhead like ambulance siren'
    }),
    s('ACIDENTE', 'saude', 'Acidente', 'Accident', '💥', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'close', face: 'question',
      hsPt: 'Dois punhos colidindo suavemente no centro em alerta', hsEn: 'Two fists colliding gently at center'
    }),
    s('ALERGIA', 'saude', 'Alergia', 'Allergy', '🤧', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'shake', face: 'negation',
      hsPt: 'Indicador tocando o nariz e afastando com dedos vibrando', hsEn: 'Index tapping nose and shaking outward'
    }),
    s('VACINA', 'saude', 'Vacina', 'Vaccine', '💉', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'arm', motion: 'tap',
      hsPt: 'Mão em seringa aplicando suavemente no braço esquerdo', hsEn: 'Syringe hand gently tapping left upper arm'
    }),
    s('CIRURGIA', 'saude', 'Cirurgia', 'Surgery', '🩺', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'slide',
      hsPt: 'Polegar traçando linha curta cuidadosa sobre a palma esquerda', hsEn: 'Thumb tracing careful line across left palm'
    }),
    s('EXAME', 'saude', 'Exame', 'Medical Exam', '🔬', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'tap',
      hsPt: 'Mão examinando cuidadosamente sobre a palma esquerda', hsEn: 'Hand examining carefully over left palm'
    }),
    s('BRASILIA', 'estados', 'Brasília', 'Brasília', '🏛️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'circle', face: 'happy',
      hsPt: 'Mãos formando cúpula e concha do Congresso Nacional', hsEn: 'Hands forming dome and bowl of National Congress'
    }),
    s('RECIFE', 'estados', 'Recife', 'Recife', '🏖️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'wave', face: 'happy',
      hsPt: 'Mão em R com movimento suave de ondas e frevo', hsEn: 'R-hand with lively wave motion'
    }),
    s('FORTALEZA', 'estados', 'Fortaleza', 'Fortaleza', '☀️', {
      "f": [
        "ext",
        "ext",
        "ext",
        "curled",
        "curled"
      ],
      "motion": "twist",
      "face": "neutral",
      "hsPt": "Indicador e médio estendidos, polegar destacado; anular e mínimo recolhidos",
      "hsEn": "Index and middle extended, thumb extended away; ring and pinky folded",
      "locPt": "Bochecha",
      "locEn": "Cheek",
      "movPt": "Tocar a bochecha e fazer pequeno giro semicircular",
      "movEn": "Touch the cheek and make a small semicircular rotation",
      "oriPt": "Palma lateral",
      "oriEn": "Palm sideways",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme INES e UFC, p.178; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES and UFC, p.178; the text describes the sequence and the image shows a key frame.",
      "loc": "cheek",
      "palm": "side",
      "assessmentLimited": true
    }),
    s('CURITIBA', 'estados', 'Curitiba', 'Curitiba', '🌲', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'arc', face: 'happy',
      hsPt: 'Mão em C deslizando em arco elegante diante do peito', hsEn: 'C-hand gliding in clean arc before chest'
    }),
    s('MANAUS', 'estados', 'Manaus', 'Manaus', '🌳', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'wave', face: 'happy',
      hsPt: 'Mão em M em movimento ondulado de encontro das águas', hsEn: 'M-hand waving like meeting of the rivers'
    }),
    s('FLORIANOPOLIS', 'estados', 'Florianópolis', 'Florianópolis', '🌉', {
      "f": [
        "ext",
        "ext",
        "ext",
        "curled",
        "curled"
      ],
      "motion": "open",
      "face": "neutral",
      "hsPt": "Duas mãos com indicador e médio estendidos e polegares destacados",
      "hsEn": "Both hands with index and middle extended and thumbs extended away",
      "locPt": "Espaço à frente do pescoço e do peito",
      "locEn": "Space before the neck and chest",
      "movPt": "Iniciar com mãos próximas e afastá-las simetricamente em pequeno trajeto angular",
      "movEn": "Start with hands close together and move them apart symmetrically in a short angular path",
      "oriPt": "Palmas voltadas uma para a outra",
      "oriEn": "Palms facing each other",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme INES e UFC, p.179; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES and UFC, p.179; the text describes the sequence and the image shows a key frame.",
      "loc": "neck",
      "palm": "side",
      "assessmentLimited": true
    }),
    s('INCLUSAO', 'inclusao_direitos', 'Inclusão', 'Inclusion', '💙', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'close', face: 'happy',
      hsPt: 'Duas mãos abertas unindo-se de fora para dentro diante do peito', hsEn: 'Both open hands coming together at chest'
    }),
    s('DIREITO', 'inclusao_direitos', 'Direito (Lei)', 'Right / Law', '⚖️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down',
      hsPt: 'Mão direita deslizando de cima para baixo sobre a palma esquerda vertical', hsEn: 'Right hand sliding down vertical left palm'
    }),
    s('CULTURA', 'inclusao_direitos', 'Cultura', 'Culture', '🎭', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'circle', face: 'happy',
      hsPt: 'Mão em C girando suavemente perto da lateral da cabeça', hsEn: 'C-hand circling gently beside head/temple'
    }),
    s('SOCIEDADE', 'inclusao_direitos', 'Sociedade', 'Society', '🌐', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Duas mãos em C/S desenhando círculo amplo horizontal diante do peito', hsEn: 'Hands tracing wide horizontal circle before chest'
    }),
    s('COMUNICACAO', 'inclusao_direitos', 'Comunicação', 'Communication', '💬', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'oscillate', face: 'happy',
      hsPt: 'Duas mãos em C alternando movimento da boca para frente em diálogo', hsEn: 'C-hands alternating forward from mouth in dialogue'
    }),
    s('IDENTIDADE', 'inclusao_direitos', 'Identidade', 'Identity', '🪪', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Polegar direito pressionando suavemente a palma esquerda aberta', hsEn: 'Right thumb pressing onto open left palm'
    }),
    s('PESSOA', 'inclusao_direitos', 'Pessoa', 'Person', '🧑', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'forehead', motion: 'down', face: 'happy',
      hsPt: 'Mão em P tocando a testa e descendo diante do corpo', hsEn: 'P-hand touching forehead and lowering'
    }),
    s('DEFICIENCIA', 'inclusao_direitos', 'Deficiência', 'Disability', '♿', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'slide',
      hsPt: 'Mão em D deslizando suavemente diante do peito', hsEn: 'D-hand sliding gently across chest'
    }),
    s('LUTA', 'inclusao_direitos', 'Luta / Lutar', 'Struggle / Fight', '✊', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'oscillate', face: 'negation',
      hsPt: 'Dois punhos fechados alternando movimento firme para frente', hsEn: 'Closed fists alternating firmly forward'
    }),
    s('VISIBILIDADE', 'inclusao_direitos', 'Visibilidade', 'Visibility', '👁️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'open', face: 'happy',
      hsPt: 'Duas mãos partindo dos olhos abrindo-se amplamente para frente', hsEn: 'Hands opening wide forward from eyes'
    }),
    s('VALORIZAR', 'inclusao_direitos', 'Valorizar', 'Value / Appreciate', '🌟', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'up', face: 'happy',
      hsPt: 'Dedos em pinça tocando o peito e erguendo-se em destaque', hsEn: 'Pinching fingers lifting from chest with respect'
    }),
    s('CONSCIENTIZAR', 'inclusao_direitos', 'Conscientizar', 'Raise Awareness', '💡', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'open',
      hsPt: 'Indicador na têmpora abrindo a mão em direção ao interlocutor', hsEn: 'Index at temple opening toward listener'
    }),
    s('DATA', 'inclusao_direitos', 'Data', 'Date', '📅', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Mão em D tocando suavemente a palma esquerda como calendário', hsEn: 'D-hand tapping open left palm like calendar'
    }),
    s('COMEMORAR', 'inclusao_direitos', 'Comemorar', 'Celebrate', '🎉', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'shake', face: 'happy',
      hsPt: 'Mãos abertas/em C balançando alegres no alto ao lado da cabeça', hsEn: 'Hands waving cheerfully overhead in celebration'
    }),
    s('HOMENAGEM', 'inclusao_direitos', 'Homenagem', 'Tribute / Honor', '🏅', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'arc', face: 'happy',
      hsPt: 'Mão aberta saindo da testa em arco elegante para frente', hsEn: 'Open hand sweeping forward from forehead in tribute'
    }),
    s('NACIONAL', 'inclusao_direitos', 'Nacional', 'National', '🇧🇷', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Mão em N fazendo movimento circular diante do peito', hsEn: 'N-hand circling neatly before chest'
    }),
    s('INTERNACIONAL_MUNDO', 'inclusao_direitos', 'Internacional / Mundial', 'International / World', '🌍', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Duas mãos desenhando globo redondo à frente do peito', hsEn: 'Both hands outlining round globe before chest'
    }),
    s('TRADUTOR', 'inclusao_direitos', 'Tradutor', 'Translator / Interpreter', '🤟', {
      f: ['curled', 'ext', 'ext', 'curled', 'ext'], motion: 'oscillate', face: 'happy',
      hsPt: 'Duas mãos em V/abertas alternando giro no centro traduzindo', hsEn: 'Hands rotating alternately at center translating'
    }),
    s('CONHECIMENTO', 'educacao_acao', 'Conhecimento', 'Knowledge', '🧠', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'tap', face: 'happy',
      hsPt: 'Mão aberta tocando a testa e recolhendo com firmeza', hsEn: 'Open hand tapping forehead with wisdom'
    }),
    s('OBJETIVO', 'educacao_acao', 'Objetivo / Meta', 'Goal / Objective', '🎯', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'straight',
      hsPt: 'Indicador direito encontrando a ponta do indicador esquerdo firme', hsEn: 'Right index meeting left index tip firmly'
    }),
    s('INCENTIVAR', 'educacao_acao', 'Incentivar', 'Encourage', '🙌', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'up', face: 'happy',
      hsPt: 'Duas mãos empurrando suavemente para cima apoiando alguém', hsEn: 'Both hands lifting gently upward in encouragement'
    }),
    s('COMPREENDER', 'educacao_acao', 'Compreender', 'Comprehend / Understand', '💡', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'close', face: 'happy',
      hsPt: 'Mão fechando-se suavemente junto à testa assimilando ideia', hsEn: 'Hand closing gently by forehead grasping idea'
    }),
    s('ACREDITAR', 'educacao_acao', 'Acreditar', 'Believe', '🤝', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'down', face: 'happy',
      hsPt: 'Indicador tocando a testa e descendo firme sobre a palma esquerda', hsEn: 'Index touching forehead and landing on left palm'
    }),
    s('OPORTUNIDADE', 'educacao_acao', 'Oportunidade', 'Opportunity', '🚪', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'arc', face: 'happy',
      hsPt: 'Mão em O avançando rapidamente em arco aproveitando momento', hsEn: 'O-hand sweeping forward in arc'
    }),
    s('APRESENTAR', 'educacao_acao', 'Apresentar', 'Present / Introduce', '🎤', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'push', face: 'happy',
      hsPt: 'Duas mãos abertas com palmas para cima estendendo ao público', hsEn: 'Open upward palms presenting forward',
      oriPt: "Palmas para cima enquanto as mãos avançam.",
      oriEn: "Palms facing up as the hands extend forward."
    }),
    s('DEMONSTRAR', 'educacao_acao', 'Demonstrar', 'Demonstrate / Show', '👀', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'push', face: 'happy',
      hsPt: 'Mão exibindo e apontando sobre a palma esquerda aberta', hsEn: 'Hand pointing and showing over open left palm'
    }),
    s('FUNCIONAR', 'educacao_acao', 'Funcionar', 'Work / Operate', '⚙️', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'push', face: 'happy',
      hsPt: 'Dois polegares para cima movendo-se juntos para frente', hsEn: 'Both thumbs-up moving forward together'
    }),
    s('CRIAR', 'educacao_acao', 'Criar', 'Create', '✨', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'up', face: 'happy',
      hsPt: 'Mão saindo da testa girando e abrindo em espiral criativa', hsEn: 'Hand spiraling upward from forehead'
    }),
    s('USAR', 'educacao_acao', 'Usar / Utilizar', 'Use / Utilize', '🛠️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'circle', face: 'happy',
      hsPt: 'Mão em U tocando e girando suavemente na palma', hsEn: 'U-hand circling gently against palm'
    }),
    s('DESENVOLVER', 'educacao_acao', 'Desenvolver', 'Develop', '📈', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'up', face: 'happy',
      hsPt: 'Punhos fechados girando e subindo em espiral crescente', hsEn: 'Closed fists spiraling upward before chest'
    }),
    s('PRATICA', 'educacao_acao', 'Prática / Na Prática', 'Practice', '⚡', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Dois punhos girando em movimento contínuo de execução', hsEn: 'Fists rotating continuously in execution'
    }),
    s('IMEDIATO', 'educacao_acao', 'Imediato / Imediatamente', 'Immediate', '⏱️', {
      f: ['ext', 'curled', 'curled', 'curled', 'ext'], motion: 'down', face: 'happy',
      hsPt: 'Mão em Y descendo rápido em um único toque firme', hsEn: 'Y-hand dropping in one quick firm tap'
    }),
    s('ALEM', 'educacao_acao', 'Além', 'Beyond / Furthermore', '🔭', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'arc', face: 'happy',
      hsPt: 'Mão passando por cima da mão esquerda indo mais longe', hsEn: 'Hand arcing over left hand going farther'
    }),
    s('REPRESENTAR', 'educacao_acao', 'Representar', 'Represent', '🏛️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Mão em R apoiando-se firmemente sobre a palma esquerda', hsEn: 'R-hand resting firmly onto open left palm'
    }),
    s('CONTRIBUIR', 'educacao_acao', 'Contribuir', 'Contribute', '🤲', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'close', face: 'happy',
      hsPt: 'Duas mãos colocando algo juntas no centro compartilhado', hsEn: 'Both hands placing together at shared center'
    }),
    s('AMPLIAR', 'educacao_acao', 'Ampliar / Expandir', 'Expand / Broaden', '📐', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Mãos abrindo-se bem largo para os lados expandindo', hsEn: 'Hands spreading wide apart expanding'
    }),
    s('TECNOLOGIA', 'tech_digital', 'Tecnologia', 'Technology', '🔬', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Dedo médio tocando com precisão a palma de apoio', hsEn: 'Middle finger tapping precisely on support palm'
    }),
    s('APLICATIVO', 'tech_digital', 'Aplicativo', 'App / Application', '📱', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'circle', face: 'happy',
      hsPt: 'Mão em A desenhando quadrado de ícone sobre a palma esquerda', hsEn: 'A-hand tracing app icon square by left palm'
    }),
    s('NAVEGADOR', 'tech_digital', 'Navegador', 'Browser', '🌐', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide', face: 'happy',
      hsPt: 'Duas mãos abertas deslizando sobre tela imaginária', hsEn: 'Open hands sliding across imaginary browser screen'
    }),
    s('BAIXAR', 'tech_digital', 'Baixar (Download)', 'Download', '⬇️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', face: 'happy',
      hsPt: 'Mão aberta descendo verticalmente para a palma esquerda', hsEn: 'Open hand moving downward to left palm'
    }),
    s('INSTALAR', 'tech_digital', 'Instalar', 'Install', '📲', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Mão encaixando firmemente de cima para baixo na palma esquerda', hsEn: 'Hand fitting firmly downward onto left palm'
    }),
    s('SITE', 'tech_digital', 'Site / Plataforma', 'Website / Platform', '💻', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'circle', face: 'happy',
      hsPt: 'Indicador traçando contorno de página retangular à frente', hsEn: 'Index tracing rectangular web page outline'
    }),
    s('GRATUITO', 'tech_digital', 'Gratuito / Grátis', 'Free (No Cost)', '🆓', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'push', face: 'happy',
      hsPt: 'Mão deslizando livremente para fora a partir do peito', hsEn: 'Hand gliding freely outward from chest'
    }),
    s('ACESSAR', 'tech_digital', 'Acessar / Acesso', 'Access', '🔓', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide', face: 'happy',
      hsPt: 'Mão deslizando suavemente entrando por passagem na mão esquerda', hsEn: 'Hand sliding inward past upright left hand'
    }),
    s('CADASTRO', 'tech_digital', 'Cadastro / Login', 'Sign Up / Login', '📝', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Polegar anotando dados na palma esquerda aberta', hsEn: 'Thumb tapping entries onto open left palm'
    }),
    s('CONTA', 'tech_digital', 'Conta (Perfil)', 'Account', '👤', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'arc', face: 'happy',
      hsPt: 'Mão em C tocando o peito identificando a própria conta', hsEn: 'C-hand tapping chest for personal account'
    }),
    s('SISTEMA', 'tech_digital', 'Sistema', 'System', '🖥️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'oscillate', face: 'happy',
      hsPt: 'Duas mãos em S alternando movimentos paralelos estruturados', hsEn: 'S-hands moving in structured parallel motion'
    }),
    s('TABLET', 'tech_digital', 'Tablet', 'Tablet', '📱', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy', assessmentLimited: true,
      hsPt: 'Mão de apoio aberta, palma para cima; indicador da mão dominante toca a palma, simulando uma tela. Mãos vazias.',
      hsEn: 'Support hand open, palm up; dominant index taps the palm to represent a screen. Empty hands.',
      movPt: 'Toques leves do indicador na palma de apoio, sem objeto físico.',
      movEn: 'Light index taps on the supporting palm, without a physical object.',
      oriPt: 'Palma de apoio para cima; indicador dominante para baixo.',
      oriEn: 'Supporting palm facing up; dominant index pointing down.',
      regPt: 'Representação didática de uma variante; confirme o uso regional com a comunidade surda local.',
      regEn: 'Teaching illustration of a variant; confirm regional usage with the local Deaf community.'
    }),
    s('EQUIPE', 'tech_digital', 'Equipe', 'Team', '👥', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Duas mãos em E desenhando círculo de grupo unido diante do peito', hsEn: 'E-hands tracing united team circle'
    }),
    s('EMPRESA', 'tech_digital', 'Empresa', 'Company / Business', '🏢', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'circle',
      hsPt: 'Mão em E circulando firmemente diante do peito', hsEn: 'E-hand circling firmly before chest'
    }),
    s('IMPRENSA', 'tech_digital', 'Imprensa / Mídia', 'Press / Media', '📰', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'open', face: 'happy',
      hsPt: 'Mãos em pinça abrindo a partir da boca divulgando notícias', hsEn: 'Pinching hands opening from mouth sharing news'
    }),
    s('PROFISSIONAL', 'tech_digital', 'Profissional', 'Professional', '💼', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'tap', face: 'happy',
      hsPt: 'Mão em P tocando o ombro/peito com postura profissional', hsEn: 'P-hand tapping shoulder/chest professionally'
    }),
    s('REDES_SOCIAIS', 'tech_digital', 'Redes Sociais', 'Social Media', '🌐', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Mãos com dedos entrelaçando em rede e expandindo para os lados', hsEn: 'Fingers interlocking like network and expanding'
    }),
    s('DIVULGAR', 'tech_digital', 'Divulgar', 'Promote / Share', '📢', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open', face: 'happy',
      hsPt: 'Mãos fechadas diante do peito abrindo-se amplamente ao público', hsEn: 'Hands opening wide outward from chest'
    }),
    s('TRANSFORMAR', 'verbos', 'Transformar', 'Transform', '🔄', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'circle', face: 'happy',
      hsPt: 'Duas mãos girando uma ao redor da outra invertendo posição', hsEn: 'Both hands rotating around each other transforming'
    }),
    s('ELIMINAR', 'verbos', 'Eliminar', 'Eliminate / Remove', '🧹', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide', face: 'negation',
      hsPt: 'Palma direita varrendo para fora por cima da palma esquerda', hsEn: 'Right palm sweeping outward over left palm'
    }),
    s('CONECTAR', 'verbos', 'Conectar', 'Connect', '🔗', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'close', face: 'happy',
      hsPt: 'Polegares e indicadores engatando-se em elo firme ao centro', hsEn: 'Thumbs and index fingers linking at center'
    }),
    s('APROXIMAR', 'verbos', 'Aproximar', 'Bring Closer', '🫂', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'close', face: 'happy',
      hsPt: 'Duas mãos abertas separadas aproximando-se suavemente ao centro', hsEn: 'Open hands moving closer together at center'
    }),
    s('ACONTECER', 'verbos', 'Acontecer', 'Happen / Occur', '✨', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'arc', face: 'happy',
      hsPt: 'Palmas para baixo virando juntas para cima no centro', hsEn: 'Downward palms flipping upward together',
      oriPt: "Palmas começam para baixo e giram para cima.",
      oriEn: "Palms start facing down and rotate to face up."
    }),
    s('FERRAMENTA', 'conectivos', 'Ferramenta', 'Tool', '🛠️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Punho direito batendo suavemente sobre o esquerdo em uso', hsEn: 'Right fist tapping left fist like tool'
    }),
    s('BARREIRA', 'conectivos', 'Barreira', 'Barrier / Obstacle', '🧱', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'close', face: 'negation',
      hsPt: 'Mãos verticais erguidas formando muro diante do peito', hsEn: 'Vertical hands forming wall barrier before chest'
    }),
    s('QUALQUER', 'conectivos', 'Qualquer', 'Any / Whichever', '🤷', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'wave', face: 'happy',
      hsPt: 'Mão com palma para cima balançando livremente lado a lado', hsEn: 'Upward palm waving side to side freely',
      oriPt: "Palma para cima.",
      oriEn: "Palm facing up."
    }),
    s('AINDA', 'conectivos', 'Ainda', 'Still / Yet', '⏳', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'straight',
      hsPt: 'Dois polegares apontando para frente deslizando em linha contínua', hsEn: 'Thumbs sliding forward in continuous line'
    }),
    s('POSSIVEL', 'conectivos', 'Possível', 'Possible', '✅', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Duas mãos em S balançando para baixo juntas positivamente', hsEn: 'S-hands nodding downward together'
    }),
    s('ESPECIAL', 'conectivos', 'Especial', 'Special', '⭐', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: 'Mão pinçando o indicador esquerdo e erguendo em destaque', hsEn: 'Hand lifting left index upward in distinction'
    }),
    s('OU', 'conectivos', 'Ou', 'Or', '🔀', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'oscillate', face: 'question',
      hsPt: 'Indicador alternando apontamento entre esquerda e direita', hsEn: 'Index alternating left and right for choice'
    }),
    s('COMER', 'verbos', 'Comer', 'Eat', '🍽️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'tap', face: 'happy',
      hsPt: 'Dedos unidos em cone levando para a boca', hsEn: 'Cone-shaped fingers moving to mouth'
    }),
    s('BEBER', 'verbos', 'Beber', 'Drink', '🥤', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'arc',
      hsPt: 'Mão em C inclinando suavemente até a boca', hsEn: 'C-hand tilting gently toward mouth'
    }),
    s('FALAR', 'verbos', 'Falar', 'Speak / Talk', '🗣️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chin', motion: 'circle', face: 'happy',
      hsPt: 'Mão em P ou dedos diante da boca em círculo', hsEn: 'P-hand circling gently before mouth'
    }),
    s('CHORAR', 'verbos', 'Chorar', 'Cry', '😢', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'down', face: 'sad',
      hsPt: 'Indicadores descendo dos olhos como lágrimas', hsEn: 'Index fingers tracing tears down cheeks'
    }),
    s('SORRIR', 'verbos', 'Sorrir', 'Smile', '😊', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'up', face: 'happy',
      hsPt: 'Indicadores nos cantos da boca puxando para cima', hsEn: 'Index fingers lifting corners of mouth'
    }),
    s('GRITAR', 'verbos', 'Gritar', 'Shout / Scream', '📢', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'push', face: 'surprise',
      hsPt: 'Mão em concha saindo com força da boca para frente', hsEn: 'Cupped hand projecting outward from mouth'
    }),
    s('PERGUNTAR', 'verbos', 'Perguntar', 'Ask', '❓', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'arc', face: 'question',
      hsPt: 'Indicador desenhando gancho de interrogação à frente', hsEn: 'Index drawing question hook forward'
    }),
    s('RESPONDER', 'verbos', 'Responder', 'Answer / Reply', '💬', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'straight',
      hsPt: 'Indicador saindo da boca em linha reta adiante', hsEn: 'Index moving straight forward from mouth'
    }),
    s('TENTAR', 'verbos', 'Tentar', 'Try', '💪', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'push',
      hsPt: 'Duas mãos fechadas avançando com impulso', hsEn: 'Both fists pushing forward with effort'
    }),
    s('GANHAR', 'verbos', 'Ganhar', 'Win / Earn', '🏆', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'close', face: 'happy',
      hsPt: 'Mão aberta puxando de fora fechando no peito', hsEn: 'Open hand pulling inward to closed fist at chest'
    }),
    s('PERDER', 'verbos', 'Perder', 'Lose', '📉', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'down', face: 'sad',
      hsPt: 'Mão em V deslizando da palma esquerda para baixo', hsEn: 'V-hand sliding off left palm downward'
    }),
    s('VENCER', 'verbos', 'Vencer', 'Defeat / Overcome', '✌️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: 'Mão passando por cima e erguendo em V de vitória', hsEn: 'Hand sweeping over and rising in V sign'
    }),
    s('CORTAR', 'verbos', 'Cortar', 'Cut', '✂️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'close',
      hsPt: 'Indicador e médio em tesoura sobre a mão esquerda', hsEn: 'Index and middle cutting like scissors over palm'
    }),
    s('QUEBRAR', 'verbos', 'Quebrar', 'Break', '💥', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'open', face: 'negation',
      hsPt: 'Mãos em S unidas torcendo e separando com força', hsEn: 'S-hands twisting and breaking apart'
    }),
    s('CONSERTAR', 'verbos', 'Consertar', 'Fix / Repair', '🔧', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'circle',
      hsPt: 'Mão em chave girando sobre a palma esquerda', hsEn: 'Right hand turning like wrench on left palm'
    }),
    s('CONSTRUIR', 'verbos', 'Construir', 'Build', '🏗️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'up', face: 'happy',
      hsPt: 'Mãos planas empilhando camadas de baixo para cima', hsEn: 'Flat hands stacking layers upward'
    }),
    s('SEGURAR', 'verbos', 'Segurar', 'Hold', '✊', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'close',
      hsPt: 'Duas mãos fechando firme diante do tronco', hsEn: 'Both hands gripping firmly in front'
    }),
    s('SOLTAR', 'verbos', 'Soltar', 'Release / Drop', '🖐️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Mãos fechadas abrindo os dedos para baixo', hsEn: 'Closed hands opening fingers downward'
    }),
    s('EMPURRAR', 'verbos', 'Empurrar', 'Push', '🫸', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'push', face: 'negation',
      hsPt: 'Duas palmas verticais empurrando para frente', hsEn: 'Both vertical palms pushing forward'
    }),
    s('PUXAR', 'verbos', 'Puxar', 'Pull', '🪢', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'close', face: 'negation',
      hsPt: 'Mãos em garra puxando corda em direção ao peito', hsEn: 'Claw hands pulling toward chest'
    }),
    s('BATER', 'verbos', 'Bater', 'Hit / Knock', '🥊', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'tap', face: 'negation',
      hsPt: 'Punho direito batendo contra a palma esquerda', hsEn: 'Right fist knocking against left palm'
    }),
    s('JOGAR', 'verbos', 'Jogar', 'Throw / Play', '🏀', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'arc', face: 'happy',
      hsPt: 'Mão em concha lançando em arco para frente', hsEn: 'Cupped hand throwing forward in arc'
    }),
    s('FUGIR', 'verbos', 'Fugir', 'Run away / Escape', '🏃', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'slide', face: 'surprise',
      hsPt: 'Indicador escapando rápido debaixo da palma esquerda', hsEn: 'Index escaping quickly from under left palm'
    }),
    s('ACOMPANHAR', 'verbos', 'Acompanhar', 'Accompany', '🤝', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'straight', face: 'happy',
      hsPt: 'Duas mãos em A com polegares avançando juntas', hsEn: 'Both A-hands with thumbs moving forward together'
    }),
    s('MORAR', 'verbos', 'Morar', 'Live / Reside', '🏠', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down', face: 'happy',
      hsPt: 'Mãos em telhado descendo suavemente diante do peito', hsEn: 'Roof-shaped hands lowering gently at chest'
    }),
    s('NASCER', 'verbos', 'Nascer', 'Be born', '👶', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'up', face: 'happy',
      hsPt: 'Mão emergindo de baixo da mão esquerda para cima', hsEn: 'Hand emerging upward from beneath left hand'
    }),
    s('MORRER', 'verbos', 'Morrer', 'Die', '🕊️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', face: 'sad',
      hsPt: 'Palmas para cima virando juntas para baixo', hsEn: 'Upward palms flipping downward together',
      oriPt: "Palmas começam para cima e giram para baixo.",
      oriEn: "Palms start facing up and rotate to face down."
    }),
    s('CRESCER', 'verbos', 'Crescer', 'Grow', '🌱', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'up', face: 'happy',
      hsPt: 'Mão plana subindo em etapas da cintura ao ombro', hsEn: 'Flat hand rising in stages upward'
    }),
    s('CASAR', 'verbos', 'Casar', 'Marry', '💍', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'close', face: 'happy',
      hsPt: 'Duas mãos entrelaçando os dedos diante do peito', hsEn: 'Both hands clasping together at chest'
    }),
    s('DIVORCIAR', 'verbos', 'Divorciar', 'Divorce', '💔', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'open', face: 'sad',
      hsPt: 'Mãos em D unidas separando-se para os lados', hsEn: 'D-hands separating apart to opposite sides'
    }),
    s('ENVIAR', 'verbos', 'Enviar', 'Send', '📤', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'push', face: 'happy',
      hsPt: 'Mão deslizando sobre o dorso da esquerda para frente', hsEn: 'Hand sliding over left hand forward'
    }),
    s('AVISAR', 'verbos', 'Avisar', 'Warn / Notify', '📣', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'push',
      hsPt: 'Dedo médio tocando a mão esquerda e apontando adiante', hsEn: 'Middle finger tapping left hand and pointing ahead'
    }),
    s('CONVIDAR', 'verbos', 'Convidar', 'Invite', '🎟️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'arc', face: 'happy',
      hsPt: 'Palma para cima trazendo em arco para o peito', hsEn: 'Upward palm sweeping inward toward chest',
      oriPt: "Palma para cima.",
      oriEn: "Palm facing up."
    }),
    s('VISITAR', 'verbos', 'Visitar', 'Visit', '🚶', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Mãos em V alternando pequenos círculos à frente', hsEn: 'V-hands alternating small circles forward'
    }),
    s('BRIGAR', 'verbos', 'Brigar', 'Fight / Argue', '💢', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'oscillate', face: 'negation',
      hsPt: 'Indicadores apontando entre si chocando alternadamente', hsEn: 'Index fingers clashing alternately'
    }),
    s('ATRAPALHAR', 'verbos', 'Atrapalhar', 'Disturb / Hinder', '🚧', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide', face: 'negation',
      hsPt: 'Mão direita cortando à frente da mão esquerda', hsEn: 'Right hand cutting across front of left hand'
    }),
    s('DEFENDER', 'verbos', 'Defender', 'Defend', '🛡️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'close',
      hsPt: 'Antebraços cruzados bloqueando diante do peito', hsEn: 'Crossed forearms blocking before chest'
    }),
    s('PROTEGER', 'verbos', 'Proteger', 'Protect', '🤲', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'close', face: 'happy',
      hsPt: 'Mãos abertas envolvendo o espaço diante do coração', hsEn: 'Open hands sheltering space before heart'
    }),
    s('ESCONDER', 'verbos', 'Esconder', 'Hide', '🙈', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'close',
      hsPt: 'Mão fechada deslizando para baixo da mão em concha', hsEn: 'Closed hand tucking under cupped left hand'
    }),
    s('DESCOBRIR', 'verbos', 'Descobrir', 'Discover', '🔎', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'up', face: 'surprise',
      hsPt: 'Indicador erguendo-se debaixo da palma esquerda', hsEn: 'Index rising up from beneath left palm'
    }),
    s('INVENTAR', 'verbos', 'Inventar', 'Invent', '💡', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'up', face: 'happy',
      hsPt: 'Indicador tocando a têmpora abrindo para cima', hsEn: 'Index touching temple and opening upward'
    }),
    s('IMAGINAR', 'verbos', 'Imaginar', 'Imagine', '💭', {
      f: ['curled', 'curled', 'curled', 'curled', 'ext'], loc: 'forehead', motion: 'circle', face: 'happy',
      hsPt: 'Dedo mínimo desenhando espirais perto da têmpora', hsEn: 'Pinky tracing upward spirals near temple'
    }),
    s('DUVIDAR', 'verbos', 'Duvidar', 'Doubt', '🤨', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chin', motion: 'oscillate', face: 'question',
      hsPt: 'Mão em V balançando diante do queixo em dúvida', hsEn: 'V-hand oscillating before chin in doubt'
    }),
    s('CONFIAR', 'verbos', 'Confiar', 'Trust', '🤞', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'face', motion: 'down', face: 'happy',
      hsPt: 'Punho descendo dos olhos até a palma esquerda', hsEn: 'Fist lowering from eyes onto left palm'
    }),
    s('DESISTIR', 'verbos', 'Desistir', 'Give up', '🏳️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down', face: 'sad',
      hsPt: 'Mãos abertas virando para fora e caindo soltas', hsEn: 'Open hands turning outward and dropping'
    }),
    s('CONTINUAR', 'verbos', 'Continuar', 'Continue', '➡️', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'straight',
      hsPt: 'Polegares unidos deslizando em linha reta à frente', hsEn: 'Thumbs together gliding straight forward'
    }),
    s('COMBINAR', 'verbos', 'Combinar', 'Arrange / Agree', '🤝', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'close', face: 'happy',
      hsPt: 'Duas mãos em C encaixando-se no centro', hsEn: 'Both C-hands meeting and fitting at center'
    }),
    s('DECIDIR', 'verbos', 'Decidir', 'Decide', '⚖️', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'face', motion: 'down',
      hsPt: 'Mãos em pinça descendo juntas com firmeza', hsEn: 'Pinching hands lowering together firmly'
    }),
    s('PLANEJAR', 'verbos', 'Planejar', 'Plan', '📋', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'push',
      hsPt: 'Mãos planas paralelas avançando em etapas', hsEn: 'Parallel flat hands advancing in steps'
    }),
    s('ORGANIZAR', 'verbos', 'Organizar', 'Organize', '🗂️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'slide', face: 'happy',
      hsPt: 'Mãos planas verticais alinhando da esquerda à direita', hsEn: 'Vertical flat hands aligning left to right'
    }),
    s('PARTICIPAR', 'verbos', 'Participar', 'Participate', '🙋', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Mão em P descendo em arco na mão esquerda em C', hsEn: 'P-hand arcing down into left C-hand'
    }),
    s('RECLAMAR', 'verbos', 'Reclamar', 'Complain', '😤', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'up', face: 'negation',
      hsPt: 'Dedos curvados raspando para cima no peito', hsEn: 'Curved fingers scraping upward on chest'
    }),
    s('ELOGIAR', 'verbos', 'Elogiar', 'Praise / Compliment', '👏', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open', face: 'happy',
      hsPt: 'Mãos aplaudindo suavemente em destaque no peito', hsEn: 'Hands applauding softly before chest'
    }),
    s('CRITICAR', 'verbos', 'Criticar', 'Criticize', '👎', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'tap', face: 'negation',
      hsPt: 'Indicador traçando corte em X na palma esquerda', hsEn: 'Index tracing cross cut on left palm'
    }),
    s('TROCAR', 'verbos', 'Trocar', 'Exchange / Swap', '🔄', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'oscillate',
      hsPt: 'Duas mãos cruzando de lugar entre si', hsEn: 'Both hands crossing and swapping positions'
    }),
    s('DIVIDIR', 'verbos', 'Dividir', 'Divide / Share', '➗', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open',
      hsPt: 'Mãos planas unidas separando-se simetricamente', hsEn: 'Flat hands separating symmetrically'
    }),
    s('SOMAR', 'verbos', 'Somar', 'Add / Sum', '➕', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'tap',
      hsPt: 'Indicadores cruzando-se em sinal de mais', hsEn: 'Index fingers crossing in plus sign'
    }),
    s('CONTAR', 'verbos', 'Contar', 'Count', '🔢', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'tap',
      hsPt: 'Indicador tocando em sequência os dedos esquerdos', hsEn: 'Index tapping fingers on left hand in sequence'
    }),
    s('MEDIR', 'verbos', 'Medir', 'Measure', '📏', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'open',
      hsPt: 'Duas mãos em L medindo distância no ar', hsEn: 'L-hands measuring width in air'
    }),
    s('PESAR', 'verbos', 'Pesar', 'Weigh', '⚖️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'oscillate',
      hsPt: 'Palmas para cima alternando como pratos de balança', hsEn: 'Upward palms alternating like scale pans',
      oriPt: "Palmas para cima.",
      oriEn: "Palms facing up."
    }),
    s('CHEIRAR', 'verbos', 'Cheirar', 'Smell', '👃', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'up', face: 'happy',
      hsPt: 'Mão aberta abanando o ar em direção ao nariz', hsEn: 'Open hand wafting scent toward nose'
    }),
    s('PROVAR', 'verbos', 'Provar / Experimentar', 'Taste / Try', '👅', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chin', motion: 'tap', face: 'happy',
      hsPt: 'Ponta do dedo tocando suavemente a língua/lábio', hsEn: 'Fingertip tapping gently near tongue/lip'
    }),
    s('MASTIGAR', 'verbos', 'Mastigar', 'Chew', '😋', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'circle',
      hsPt: 'Mão em concha abrindo e fechando diante da boca', hsEn: 'Cupped hand opening and closing near mouth'
    }),
    s('ENGOLIR', 'verbos', 'Engolir', 'Swallow', '💧', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'neck', motion: 'down',
      hsPt: 'Indicador deslizando para baixo na frente do pescoço', hsEn: 'Index sliding downward along front of throat'
    }),
    s('RESPIRAR', 'verbos', 'Respirar', 'Breathe', '🌬️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'up', face: 'happy',
      hsPt: 'Duas mãos sobre o peito subindo e descendo suaves', hsEn: 'Both hands on chest rising and falling calmly'
    }),
    s('MACHUCAR', 'verbos', 'Machucar', 'Hurt / Injure', '🩹', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'circle', face: 'negation',
      hsPt: 'Dois indicadores em gancho torcendo em dor', hsEn: 'Hooked index fingers twisting in pain'
    }),
    s('TOSSIR', 'verbos', 'Tossir', 'Cough', '😷', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'push', face: 'negation',
      hsPt: 'Mão fechada diante da boca em movimento de tosse', hsEn: 'Closed fist before mouth coughing'
    }),
    s('ESPIRRAR', 'verbos', 'Espirrar', 'Sneeze', '🤧', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'face', motion: 'down', face: 'negation',
      hsPt: 'Antebraço diante do nariz em movimento rápido', hsEn: 'Forearm before nose in quick sneeze'
    }),
    s('VOMITAR', 'verbos', 'Vomitar', 'Vomit', '🤢', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'push', face: 'negation',
      hsPt: 'Mão em garra saindo do estômago para fora', hsEn: 'Claw hand projecting outward from stomach'
    }),
    s('DESMAIAR', 'verbos', 'Desmaiar', 'Faint', '😵', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'down', face: 'sad',
      hsPt: 'Mão em V tombando sobre a palma esquerda aberta', hsEn: 'V-hand collapsing onto open left palm'
    }),
    s('CURAR', 'verbos', 'Curar', 'Heal / Cure', '💚', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide', face: 'happy',
      hsPt: 'Mão fechada abrindo e deslizando sobre a esquerda', hsEn: 'Hand opening and gliding over left hand'
    }),
    s('SARAR', 'verbos', 'Sarar', 'Recover', '✨', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open', face: 'happy',
      hsPt: 'Mãos em S cruzadas abrindo firmes no peito', hsEn: 'Crossed S-hands opening wide at chest'
    }),
    s('QUENTE', 'adjetivos', 'Quente', 'Hot', '🔥', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'push', face: 'negation',
      hsPt: 'Mão em garra diante da boca virando para fora', hsEn: 'Claw hand before mouth turning outward'
    }),
    s('GELADO', 'adjetivos', 'Gelado', 'Ice cold', '🧊', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'oscillate', face: 'negation',
      hsPt: 'Dois punhos junto aos ombros vibrando de frio', hsEn: 'Both fists by shoulders shivering with cold'
    }),
    s('MOLE', 'adjetivos', 'Mole', 'Soft', '🧽', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'close', face: 'happy',
      hsPt: 'Duas mãos abertas apertando suavemente o ar', hsEn: 'Both open hands squeezing air softly'
    }),
    s('DURO', 'adjetivos', 'Duro', 'Hard', '🪨', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'tap',
      hsPt: 'Dedos dobrados batendo firme no dorso esquerdo', hsEn: 'Bent fingers knocking firmly on left hand'
    }),
    s('SECO', 'adjetivos', 'Seco', 'Dry', '🏜️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'slide',
      hsPt: 'Indicador dobrado raspando abaixo do queixo', hsEn: 'Bent index scraping sideways under chin'
    }),
    s('MOLHADO', 'adjetivos', 'Molhado', 'Wet', '💧', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down',
      hsPt: 'Duas mãos fechando os dedos em gotas para baixo', hsEn: 'Both hands closing fingers into drops downward'
    }),
    s('GROSSO', 'adjetivos', 'Grosso', 'Thick', '📏', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'open',
      hsPt: 'Mão em C grande mostrando espessura larga', hsEn: 'Large C-hand showing wide thickness'
    }),
    s('FINO', 'adjetivos', 'Fino', 'Thin', '🧵', {
      f: ['curled', 'curled', 'curled', 'curled', 'ext'], motion: 'tap',
      hsPt: 'Dedo mínimo erguido mostrando espessura mínima', hsEn: 'Pinky finger raised showing thinness'
    }),
    s('LARGO', 'adjetivos', 'Largo', 'Wide', '↔️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open', face: 'happy',
      hsPt: 'Mãos planas verticais afastando-se para os lados', hsEn: 'Vertical flat hands spreading wide apart'
    }),
    s('ESTREITO', 'adjetivos', 'Estreito', 'Narrow', '🤏', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'close',
      hsPt: 'Mãos planas verticais aproximando-se ao centro', hsEn: 'Vertical flat hands closing narrow at center'
    }),
    s('COMPRIDO', 'adjetivos', 'Comprido', 'Long', '📐', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'arm', motion: 'slide', face: 'happy',
      hsPt: 'Indicador deslizando ao longo do braço até o ombro', hsEn: 'Index sliding along arm up to shoulder'
    }),
    s('CURTO', 'adjetivos', 'Curto', 'Short', '✂️', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'close',
      hsPt: 'Mãos em pinça próximas mostrando pouca distância', hsEn: 'Pinching hands close showing short distance'
    }),
    s('BARULHENTO', 'adjetivos', 'Barulhento', 'Noisy', '🔊', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'oscillate', face: 'negation',
      hsPt: 'Indicadores perto das orelhas vibrando agitados', hsEn: 'Index fingers vibrating agitated near ears'
    }),
    s('SILENCIOSO', 'adjetivos', 'Silencioso', 'Quiet / Silent', '🤫', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'down',
      hsPt: 'Indicador vertical nos lábios seguido de calma', hsEn: 'Vertical index at lips lowering calmly'
    }),
    s('SEGURO', 'adjetivos', 'Seguro', 'Safe', '🛡️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'down', face: 'happy',
      hsPt: 'Dois punhos cruzados no peito com estabilidade', hsEn: 'Both fists crossed firmly over chest'
    }),
    s('PERIGOSO', 'adjetivos', 'Perigoso', 'Dangerous', '⚠️', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'up', face: 'negation',
      hsPt: 'Polegar raspando para cima sobre o dorso esquerdo', hsEn: 'Thumb scraping upward over left hand'
    }),
    s('VERDADEIRO', 'adjetivos', 'Verdadeiro', 'True', '✅', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'straight', face: 'happy',
      hsPt: 'Mão aberta no centro do peito avançando reta', hsEn: 'Open hand at chest moving straight forward'
    }),
    s('FALSO', 'adjetivos', 'Falso', 'False', '🎭', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'down', face: 'negation',
      hsPt: 'Indicador raspando lateral do nariz para baixo', hsEn: 'Index scraping down side of nose'
    }),
    s('LIVRE', 'adjetivos', 'Livre', 'Free', '🕊️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open', face: 'happy',
      hsPt: 'Punhos cruzados abrindo amplamente para os lados', hsEn: 'Crossed fists opening wide to both sides'
    }),
    s('OCUPADO', 'adjetivos', 'Ocupado', 'Busy', '⏳', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'circle',
      hsPt: 'Mão em O girando rápido diante do peito', hsEn: 'O-hand circling quickly before chest'
    }),
    s('PRONTO', 'adjetivos', 'Pronto', 'Ready', '🚀', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'push', face: 'happy',
      hsPt: 'Palmas para dentro girando rápido para frente', hsEn: 'Inward palms flipping quickly forward',
      oriPt: "Palmas começam para dentro e giram para a frente.",
      oriEn: "Palms start facing inward and rotate forward."
    }),
    s('AZEDO', 'adjetivos', 'Azedo', 'Sour', '🍋', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'tap', face: 'negation',
      hsPt: 'Indicador dobrado no canto da boca com careta', hsEn: 'Bent index at mouth corner with sour face'
    }),
    s('AMARGO', 'adjetivos', 'Amargo', 'Bitter', '☕', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'neck', motion: 'close', face: 'negation',
      hsPt: 'Mão em concha na garganta fechando devagar', hsEn: 'Cupped hand closing slowly at throat'
    }),
    s('APIMENTADO', 'adjetivos', 'Apimentado', 'Spicy', '🌶️', {
      "f": [
        "bent",
        "ext",
        "ext",
        "ext",
        "ext"
      ],
      "loc": "chin",
      "motion": "oscillate",
      "face": "neutral",
      "hsPt": "Mão aberta, dedos juntos e estendidos",
      "hsEn": "Open hand, fingers together and extended",
      "locPt": "Junto à boca e ao queixo",
      "locEn": "Near the mouth and chin",
      "movPt": "Mover a mão em trajeto curto diante da boca e sob o queixo",
      "movEn": "Move the hand in a short path in front of the mouth and beneath the chin",
      "oriPt": "Palma para o corpo",
      "oriEn": "Palm toward the body",
      "expPt": "Boca entreaberta e expressão de ardência, como na referência",
      "expEn": "Mouth slightly open with the burning sensation expression shown in the reference",
      "regPt": "Variante ilustrada conforme INES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES; the text describes the sequence and the image shows a key frame.",
      "palm": "in",
      "assessmentLimited": true
    }),
    s('GORDO', 'adjetivos', 'Gordo', 'Chubby / Fat', '🐻', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'arc',
      hsPt: 'Mãos em concha desenhando volume lateral largo', hsEn: 'Cupped hands outlining wide volume at sides'
    }),
    s('MAGRO', 'adjetivos', 'Magro', 'Thin / Slim', '🎋', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down',
      hsPt: 'Mãos descendo próximas nas laterais do tronco', hsEn: 'Hands lowering close along sides of torso'
    }),
    s('JOVEM', 'adjetivos', 'Jovem', 'Young', '🌟', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'up', face: 'happy',
      hsPt: 'Duas mãos abertas subindo pelo peito aos ombros', hsEn: 'Both open hands rising lightly up chest'
    }),
    s('IDOSO', 'adjetivos', 'Idoso', 'Elderly', '👴', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'arc',
      hsPt: 'Mão em S apoiando bengala imaginária à frente', hsEn: 'S-hand holding imaginary cane forward'
    }),
    s('RICO', 'adjetivos', 'Rico', 'Rich', '💎', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: 'Mão fechando na palma esquerda e subindo cheia', hsEn: 'Hand closing on left palm and rising'
    }),
    s('POBRE', 'adjetivos', 'Pobre', 'Poor', '🪙', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'arm', motion: 'down', face: 'sad',
      hsPt: 'Mão em P tocando cotovelo deslizando para baixo', hsEn: 'P-hand sliding down from left elbow'
    }),
    s('INTELIGENTE', 'adjetivos', 'Inteligente', 'Intelligent', '🧠', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'up', face: 'happy',
      hsPt: 'Dedo tocando a testa saindo luminoso para cima', hsEn: 'Finger tapping forehead and rising brightly'
    }),
    s('INCRIVEL', 'adjetivos', 'Incrível', 'Amazing', '🤩', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'up', face: 'surprise',
      hsPt: 'Duas mãos abertas subindo vibrantes diante do rosto', hsEn: 'Both open hands rising vibrantly near face'
    }),
    s('PERFEITO', 'adjetivos', 'Perfeito', 'Perfect', '👌', {
      "f": [
        "bent",
        "bent",
        "ext",
        "ext",
        "ext"
      ],
      "loc": "chest",
      "motion": "oscillate",
      "face": "neutral",
      "hsPt": "Uma mão ativa com as pontas do polegar e indicador formando círculo e os outros três dedos estendidos; outra mão em repouso",
      "hsEn": "One active hand with thumb and index tips forming a circle and the other three fingers extended; the other hand at rest",
      "locPt": "À frente do tronco, com movimento em direção à região do rosto",
      "locEn": "Before the torso, with movement toward the face area",
      "movPt": "Mover uma única mão circular entre a região do rosto e a parte superior do peito, conforme a sequência; a imagem mostra um quadro-chave junto ao peito",
      "movEn": "Move the single circle-shaped hand between the face area and upper chest, following the sequence; the image shows a key frame near the chest",
      "oriPt": "Na imagem, palma para a frente em posição oblíqua; a orientação muda durante o percurso",
      "oriEn": "In the image, palm facing forward at an oblique angle; orientation changes during the path",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante PERFEITO conforme o INES, com configuração circular CM49 e uma única mão ativa.",
      "regEn": "PERFECT variant follows INES, with circular handshape CM49 and a single active hand.",
      "palm": "front",
      "assessmentLimited": true
    }),
    s('SIMPATICO', 'adjetivos', 'Simpático', 'Friendly / Nice', '😄', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down', face: 'happy',
      hsPt: 'Mão aberta descendo suavemente no centro do peito', hsEn: 'Open hand gliding gently down chest'
    }),
    s('GENTIL', 'adjetivos', 'Gentil', 'Kind / Gentle', '🌸', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'push', face: 'happy',
      hsPt: 'Duas mãos abertas acariciando o ar para frente', hsEn: 'Open hands gesturing softly forward'
    }),
    s('CORAJOSO', 'adjetivos', 'Corajoso', 'Brave', '🦁', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'tap', face: 'happy',
      hsPt: 'Dois punhos batendo com firmeza no peito', hsEn: 'Both fists tapping chest with courage'
    }),
    s('CRIATIVO', 'adjetivos', 'Criativo', 'Creative', '🎨', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'circle', face: 'happy',
      hsPt: 'Mão em C girando perto da testa abrindo acima', hsEn: 'C-hand circling near forehead opening up'
    }),
    s('DEDICADO', 'adjetivos', 'Dedicado', 'Dedicated', '🎯', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'straight',
      hsPt: 'Duas mãos em D avançando firmes em linha reta', hsEn: 'Both D-hands advancing firmly forward'
    }),
    s('SABIO', 'adjetivos', 'Sábio', 'Wise', '🦉', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'arc', face: 'happy',
      hsPt: 'Mão tocando a testa e descendo em arco sereno', hsEn: 'Hand touching forehead sweeping calmly down'
    }),
    s('EXCELENTE', 'adjetivos', 'Excelente', 'Excellent', '🌟', {
      f: ['bent', 'bent', 'ext', 'ext', 'ext'], motion: 'push', face: 'happy',
      hsPt: 'Mão em F balançando positivamente em destaque', hsEn: 'F-hand moving positively forward'
    }),
    s('ELEGANTE', 'adjetivos', 'Elegante', 'Elegant', '✨', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'up', face: 'happy',
      hsPt: 'Mão em 5 fechando em F subindo diante do peito', hsEn: 'Open hand closing to F rising at chest'
    }),
    s('HONESTO', 'adjetivos', 'Honesto', 'Honest', '🤝', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'straight', face: 'happy',
      hsPt: 'Mão em H deslizando reta sobre a palma esquerda', hsEn: 'H-hand sliding straight over left palm'
    }),
    s('RAIVA', 'emocoes', 'Raiva', 'Anger', '😡', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'up', face: 'negation',
      hsPt: 'Mão em garra apertando e subindo tensa no peito', hsEn: 'Claw hand tensing and rising at chest'
    }),
    s('CIUME', 'emocoes', 'Ciúme', 'Jealousy', '😒', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'tap', face: 'negation',
      hsPt: 'Ponta do indicador no canto da boca virando ao lado', hsEn: 'Index tip at mouth corner turning aside'
    }),
    s('INVEJA', 'emocoes', 'Inveja', 'Envy', '😒', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'slide', face: 'negation',
      hsPt: 'Indicador curvado tocando o lábio puxando fora', hsEn: 'Curved index touching lip pulling outward'
    }),
    s('CULPA', 'emocoes', 'Culpa', 'Guilt', '😔', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'tap', face: 'sad',
      hsPt: 'Mão fechada batendo levemente no ombro oposto', hsEn: 'Closed hand tapping gently opposite shoulder'
    }),
    s('ARREPENDIMENTO', 'emocoes', 'Arrependimento', 'Regret', '😞', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'circle', face: 'sad',
      hsPt: 'Mão aberta girando no peito em reflexão', hsEn: 'Open hand circling on chest in regret'
    }),
    s('ALIVIO', 'emocoes', 'Alívio', 'Relief', '😌', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down', face: 'happy',
      hsPt: 'Mão aberta descendo devagar do peito ao abdômen', hsEn: 'Open hand gliding slowly down chest'
    }),
    s('ESPERANCA', 'emocoes', 'Esperança', 'Hope', '🌈', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'push', face: 'happy',
      hsPt: 'Mão tocando a testa cruzando dedos em positivo', hsEn: 'Hand from forehead crossing fingers in hope'
    }),
    s('GRATIDAO', 'emocoes', 'Gratidão', 'Gratitude', '🙏', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'open', face: 'happy',
      hsPt: 'Mãos saindo do queixo e peito abrindo à frente', hsEn: 'Hands from chin and chest opening forward'
    }),
    s('CARINHO', 'emocoes', 'Carinho', 'Affection', '🥰', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'arm', motion: 'slide', face: 'happy',
      hsPt: 'Mão aberta acariciando suavemente a mão/braço', hsEn: 'Open hand caressing left arm gently'
    }),
    s('SOLIDAO', 'emocoes', 'Solidão', 'Loneliness', '🥀', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'circle', face: 'sad',
      hsPt: 'Indicador solitário girando devagar diante do peito', hsEn: 'Lone index circling slowly before chest'
    }),
    s('TEDIO', 'emocoes', 'Tédio', 'Boredom', '🥱', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'cheek', motion: 'circle', face: 'sad',
      hsPt: 'Mão apoiando a bochecha com giro lento', hsEn: 'Hand resting on cheek with slow turn'
    }),
    s('NOJO', 'emocoes', 'Nojo', 'Disgust', '🤢', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'push', face: 'negation',
      hsPt: 'Mão em garra afastando do estômago para frente', hsEn: 'Claw hand pushing away from stomach'
    }),
    s('DECEPCAO', 'emocoes', 'Decepção', 'Disappointment', '😞', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down', face: 'sad',
      hsPt: 'Mão plana caindo sem energia diante do peito', hsEn: 'Flat hand dropping limply before chest'
    }),
    s('DESESPERO', 'emocoes', 'Desespero', 'Despair', '😱', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'oscillate', face: 'surprise',
      hsPt: 'Mãos perto da cabeça vibrando agitadas para fora', hsEn: 'Hands near head shaking outward in despair'
    }),
    s('EMPOLGADO', 'emocoes', 'Empolgado', 'Excited', '🎉', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'up', face: 'happy',
      hsPt: 'Dedos médios alternando toques subindo no peito', hsEn: 'Middle fingers tapping upward on chest'
    }),
    s('CURIOSO', 'emocoes', 'Curioso', 'Curious', '🧐', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'neck', motion: 'push', face: 'question',
      hsPt: 'Mão em pinça puxando suavemente a garganta', hsEn: 'Pinching hand pulling gently at throat'
    }),
    s('CONFUSO', 'emocoes', 'Confuso', 'Confused', '😵‍💫', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'circle', face: 'question',
      hsPt: 'Mãos em garra girando contrárias diante da testa', hsEn: 'Claw hands circling opposite before forehead'
    }),
    s('ESTRESSADO', 'emocoes', 'Estressado', 'Stressed', '😫', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'oscillate', face: 'negation',
      hsPt: 'Mãos fechadas pressionando e vibrando têmporas', hsEn: 'Closed fists pressing temples with tension'
    }),
    s('COM_LICENCA', 'cumprimentos_reg', 'Com licença', 'Excuse me', '🙏', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide', face: 'happy',
      hsPt: 'Dedos deslizando suavemente sobre a palma esquerda', hsEn: 'Fingertips sliding gently across left palm'
    }),
    s('DE_NADA', 'cumprimentos_reg', 'De nada', 'You\'re welcome', '😊', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'push', face: 'happy',
      hsPt: 'Mão saindo do queixo abrindo para frente', hsEn: 'Hand moving from chin opening forward'
    }),
    s('PRAZER_CONHECER', 'cumprimentos_reg', 'Prazer em conhecer', 'Nice to meet you', '🤝', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Mão acariciando o peito em círculo suave', hsEn: 'Hand circling gently on chest warmly'
    }),
    s('ATE_AMANHA', 'cumprimentos_reg', 'Até amanhã', 'See you tomorrow', '👋', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'arc', face: 'happy',
      hsPt: 'Polegar na têmpora girando o punho para frente', hsEn: 'Thumb at temple rotating forward'
    }),
    s('BOA_SORTE', 'cumprimentos_reg', 'Boa sorte', 'Good luck', '🍀', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'up', face: 'happy',
      hsPt: 'Mão em S no queixo abrindo em 5 para cima', hsEn: 'S-hand at chin opening wide upward'
    }),
    s('BOA_VIAGEM', 'cumprimentos_reg', 'Boa viagem', 'Have a good trip', '✈️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Mão em V desenhando arco suave para frente', hsEn: 'V-hand sweeping forward in smooth arc'
    }),
    s('BOM_APETITE', 'cumprimentos_reg', 'Bom apetite', 'Enjoy your meal', '🍽️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'push', face: 'happy',
      hsPt: 'Mão em comer seguida de palma oferecendo à frente', hsEn: 'Eating gesture followed by offering palm'
    }),
    s('SE_CUIDA', 'cumprimentos_reg', 'Se cuida', 'Take care', '💚', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'oscillate', face: 'happy',
      hsPt: 'Punhos em K/V cruzados no peito balançando leve', hsEn: 'Crossed K/V hands rocking gently at chest'
    }),
    s('QUAL_SEU_SINAL', 'cumprimentos_reg', 'Qual seu sinal?', 'What is your sign?', '🤟', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'circle', face: 'question',
      hsPt: 'Mão em S girando para frente apontando ao outro', hsEn: 'S-hand circling forward toward listener'
    }),
    s('NAO_SEI', 'cumprimentos_reg', 'Não sei', 'I don\'t know', '🤷', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'open', face: 'negation',
      hsPt: 'Mão tocando a testa virando aberta para fora', hsEn: 'Hand touching forehead turning open outward'
    }),
    s('QUE_HORAS_SAO', 'cumprimentos_reg', 'Que horas são?', 'What time is it?', '⌚', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'arm', motion: 'tap', face: 'question',
      hsPt: 'Indicador tocando o pulso esquerdo em pergunta', hsEn: 'Index tapping left wrist asking time'
    }),
    s('VAMOS', 'cumprimentos_reg', 'Vamos!', 'Let\'s go!', '🚀', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'push', face: 'happy',
      hsPt: 'Palmas para cima chamando com energia à frente', hsEn: 'Upward palms beckoning energetically forward',
      oriPt: "Palmas para cima.",
      oriEn: "Palms facing up."
    }),
    s('ROSTO', 'corpo_roupas', 'Rosto', 'Face', '😊', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'circle',
      hsPt: 'Indicador desenhando círculo ao redor da face', hsEn: 'Index finger tracing circle around face'
    }),
    s('TESTA', 'corpo_roupas', 'Testa', 'Forehead', '🧠', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'slide',
      hsPt: 'Dedos deslizando horizontalmente sobre a testa', hsEn: 'Fingers sliding horizontally across forehead'
    }),
    s('SOBRANCELHA', 'corpo_roupas', 'Sobrancelha', 'Eyebrow', '🤨', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'arc',
      hsPt: 'Indicador contornando o arco da sobrancelha', hsEn: 'Index tracing arc of eyebrow'
    }),
    s('BOCHECHA', 'corpo_roupas', 'Bochecha', 'Cheek', '😊', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'cheek', motion: 'tap', face: 'happy',
      hsPt: 'Ponta do indicador tocando e girando na bochecha', hsEn: 'Index tip tapping and circling gently on cheek'
    }),
    s('QUEIXO', 'corpo_roupas', 'Queixo', 'Chin', '🧑', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'tap',
      hsPt: 'Indicador tocando firmemente a ponta do queixo', hsEn: 'Index finger tapping tip of chin'
    }),
    s('LABIOS', 'corpo_roupas', 'Lábios', 'Lips', '👄', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'circle',
      hsPt: 'Indicador contornando suavemente os lábios', hsEn: 'Index tracing outline of lips gently'
    }),
    s('LINGUA', 'corpo_roupas', 'Língua', 'Tongue', '👅', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'tap',
      hsPt: 'Indicador apontando para a ponta da língua', hsEn: 'Index pointing to tip of tongue'
    }),
    s('GARGANTA', 'corpo_roupas', 'Garganta', 'Throat', '🗣️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'neck', motion: 'down',
      hsPt: 'Mão em C envolvendo suavemente a frente do pescoço', hsEn: 'C-hand cradling front of throat gently'
    }),
    s('BARBA', 'corpo_roupas', 'Barba', 'Beard', '🧔', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'down',
      hsPt: 'Mão em concha descendo do queixo desenhando barba', hsEn: 'Cupped hand lowering from chin tracing beard'
    }),
    s('BIGODE', 'corpo_roupas', 'Bigode', 'Mustache', '👨', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'open', face: 'happy',
      hsPt: 'Indicadores deslizando acima do lábio para os lados', hsEn: 'Index fingers gliding outward above upper lip'
    }),
    s('LAGRIMA', 'corpo_roupas', 'Lágrima', 'Tear', '💧', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'down', face: 'sad',
      hsPt: 'Indicador traçando gota descendo abaixo do olho', hsEn: 'Index tracing teardrop descending under eye'
    }),
    s('PELE_CORPO', 'corpo_roupas', 'Pele (corpo)', 'Skin', '🖐️', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'tap',
      hsPt: 'Dedos beliscando suavemente a pele da mão esquerda', hsEn: 'Fingers pinching skin lightly on back of hand'
    }),
    s('PEITO', 'corpo_roupas', 'Peito', 'Chest', '🫀', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'tap',
      hsPt: 'Mão aberta tocando firmemente o centro do tórax', hsEn: 'Open hand tapping center of chest'
    }),
    s('CINTURA', 'corpo_roupas', 'Cintura', 'Waist', '🧍', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'slide',
      hsPt: 'Mãos em C marcando as laterais da cintura', hsEn: 'C-hands outlining both sides of waist'
    }),
    s('QUADRIL', 'corpo_roupas', 'Quadril', 'Hip', '💃', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'tap',
      hsPt: 'Mãos abertas apoiando nas laterais do quadril', hsEn: 'Open hands resting on sides of hips'
    }),
    s('COTOVELO', 'corpo_roupas', 'Cotovelo', 'Elbow', '💪', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'arm', motion: 'tap',
      hsPt: "Mão direita apontando para o cotovelo esquerdo.", hsEn: "Right hand pointing to the left elbow."
    }),
    s('PULSO', 'corpo_roupas', 'Pulso / Punho', 'Wrist', '⌚', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'arm', motion: 'circle',
      hsPt: 'Dedos envolvendo o punho esquerdo em círculo', hsEn: 'Fingers wrapping around left wrist'
    }),
    s('UNHA', 'corpo_roupas', 'Unha', 'Nail', '💅', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'tap',
      hsPt: 'Indicador tocando a unha do polegar esquerdo', hsEn: 'Index tapping thumbnail on left hand'
    }),
    s('COXA', 'corpo_roupas', 'Coxa', 'Thigh', '🦵', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide',
      hsPt: 'Mão aberta deslizando na parte superior da perna', hsEn: 'Open hand sliding along upper thigh'
    }),
    s('TORNOZELO', 'corpo_roupas', 'Tornozelo', 'Ankle', '🦶', {
      "f": [
        "curled",
        "ext",
        "curled",
        "curled",
        "curled"
      ],
      "loc": "arm",
      "motion": "tap",
      "hsPt": "Indicador ativo estendido; mão passiva aberta com punho flexionado",
      "hsEn": "Active index extended; passive hand open with wrist flexed",
      "locPt": "Punho da mão passiva, que representa a articulação do pé",
      "locEn": "Passive wrist, representing the ankle joint",
      "movPt": "Apontar ou tocar a região do punho da mão passiva",
      "movEn": "Point to or touch the passive wrist area",
      "oriPt": "Indicador orientado para o punho passivo",
      "oriEn": "Index pointing toward the passive wrist",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme INES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES; the text describes the sequence and the image shows a key frame.",
      "palm": "down",
      "face": "neutral",
      "assessmentLimited": true
    }),
    s('CALCANHAR', 'corpo_roupas', 'Calcanhar', 'Heel', '🦶', {
      "f": [
        "curled",
        "ext",
        "curled",
        "curled",
        "curled"
      ],
      "motion": "tap",
      "face": "neutral",
      "hsPt": "Mão passiva plana e horizontal representa o pé; indicador ativo estendido toca por baixo a base próxima ao punho",
      "hsEn": "Flat horizontal passive hand represents the foot; extended active index touches its underside near the wrist",
      "locPt": "Base inferior da mão passiva, perto do punho, representando o calcanhar",
      "locEn": "Underside of the passive hand near the wrist, representing the heel",
      "movPt": "Tocar com o indicador ativo por baixo a base da mão que representa o pé",
      "movEn": "Use the active index to touch the underside of the hand representing the foot",
      "oriPt": "Mão passiva horizontal, palma para baixo; indicador ativo dirigido para cima, em direção à base",
      "oriEn": "Passive hand horizontal, palm downward; active index pointing upward toward its base",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Representação do pé na mão conforme o vídeo CALCANHAR do INES; o indicador marca a base que representa o calcanhar.",
      "regEn": "Hand representation of the foot follows the INES HEEL video; the index marks the base representing the heel.",
      "loc": "arm",
      "palm": "side",
      "assessmentLimited": true
    }),
    s('OSSO', 'corpo_roupas', 'Osso', 'Bone', '🦴', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'arm', motion: 'tap',
      hsPt: 'Dedos dobrados batendo de leve no antebraço', hsEn: 'Bent fingers tapping firmly on forearm'
    }),
    s('MUSCULO', 'corpo_roupas', 'Músculo', 'Muscle', '💪', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'arm', motion: 'tap', face: 'happy',
      hsPt: 'Braço flexionado com mão apertando o bíceps', hsEn: 'Arm flexed while hand squeezes biceps'
    }),
    s('COLUNA', 'corpo_roupas', 'Coluna', 'Spine', '🦴', {
      "f": [
        "curled",
        "ext",
        "curled",
        "curled",
        "curled"
      ],
      "loc": "chest",
      "motion": "down",
      "hsPt": "Indicador ativo estendido na etapa representada à frente",
      "hsEn": "Active index extended in the stage represented in front",
      "locPt": "Trajeto representado à frente do tronco; sequência começa na nuca",
      "locEn": "Represented path before the torso; sequence starts at the nape",
      "movPt": "Na sequência INES, iniciar atrás da cabeça/nuca e continuar com trajeto descendente à frente; a imagem registra a linha representada",
      "movEn": "In the INES sequence, start behind the head/nape and continue downward in front; the image records the represented line",
      "oriPt": "Na etapa da imagem, indicador voltado para o trajeto vertical",
      "oriEn": "In the image stage, index directed toward the vertical path",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Sequência de COLUNA conforme INES; a imagem preservada representa a linha à frente e não registra o início na nuca.",
      "regEn": "SPINE sequence follows INES; the preserved image represents the line in front and does not record the start at the nape.",
      "palm": "in",
      "face": "neutral",
      "assessmentLimited": true
    }),
    s('CEREBRO', 'corpo_roupas', 'Cérebro', 'Brain', '🧠', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'tap',
      hsPt: 'Mãos em garra sobre a cabeça pulsando suaves', hsEn: 'Claw hands pulsing gently over top of head'
    }),
    s('PULMAO', 'corpo_roupas', 'Pulmão', 'Lung', '🫁', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open', face: 'happy',
      hsPt: 'Mãos abertas nos dois lados do peito expandindo', hsEn: 'Open hands expanding on both sides of chest'
    }),
    s('ESTOMAGO', 'corpo_roupas', 'Estômago', 'Stomach', '🩺', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'circle',
      hsPt: 'Mão em C circulando na boca do estômago', hsEn: 'C-hand circling gently over stomach'
    }),
    s('FIGADO', 'corpo_roupas', 'Fígado', 'Liver', '🩺', {
      "f": [
        "bent",
        "bent",
        "bent",
        "bent",
        "bent"
      ],
      "loc": "chest",
      "motion": "tap",
      "hsPt": "Mão em garra aberta, com dedos separados e curvados",
      "hsEn": "Open claw-shaped hand, fingers spread and curved",
      "locPt": "Lateral direita do abdômen, abaixo das costelas",
      "locEn": "Right side of the abdomen, below the ribs",
      "movPt": "Apoiar ou tocar a lateral direita do abdômen",
      "movEn": "Rest on or touch the right side of the abdomen",
      "oriPt": "Palma para o corpo",
      "oriEn": "Palm toward the body",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme INES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES; the text describes the sequence and the image shows a key frame.",
      "palm": "in",
      "face": "neutral",
      "assessmentLimited": true
    }),
    s('RIM', 'corpo_roupas', 'Rim', 'Kidney', '🩺', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'tap',
      hsPt: 'Mãos em R marcando os dois lados lombares', hsEn: 'R-hands marking both sides of lower back'
    }),
    s('CILIOS', 'corpo_roupas', 'Cílios', 'Eyelashes', '👁️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'arc', face: 'happy',
      hsPt: 'Pontas dos dedos curvando para cima perto dos olhos', hsEn: 'Fingertips curving upward near eyelids'
    }),
    s('MARIDO', 'familia', 'Marido / Esposo', 'Husband', '🤵', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'close', face: 'happy',
      hsPt: 'Sinal de homem seguido de mãos entrelaçadas', hsEn: 'Man sign followed by clasping hands in marriage'
    }),
    s('ESPOSA', 'familia', 'Esposa', 'Wife', '👰', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'cheek', motion: 'close', face: 'happy',
      hsPt: 'Sinal de mulher seguido de mãos entrelaçadas', hsEn: 'Woman sign followed by clasping hands in marriage'
    }),
    s('NAMORADO', 'familia', 'Namorado(a)', 'Boyfriend / Girlfriend', '💑', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'tap', face: 'happy',
      hsPt: 'Dedos médios e polegares tocando-se diante do peito', hsEn: 'Middle fingers and thumbs tapping before chest'
    }),
    s('NOIVO', 'familia', 'Noivo(a)', 'Fiancé(e)', '💍', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'slide', face: 'happy',
      hsPt: 'Mão em N deslizando sobre o dedo da aliança', hsEn: 'N-hand sliding onto ring finger'
    }),
    s('SOGRO', 'familia', 'Sogro(a)', 'Father/Mother-in-law', '👪', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'face', motion: 'down', face: 'happy',
      hsPt: 'Sinal de pai/mãe combinado com mão em S', hsEn: 'Parent sign combined with S-hand'
    }),
    s('CUNHADO', 'familia', 'Cunhado(a)', 'Brother/Sister-in-law', '👪', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'slide', face: 'happy',
      hsPt: 'Mão em C tocando a testa e deslizando ao lado', hsEn: 'C-hand touching forehead sliding sideways'
    }),
    s('GENRO', 'familia', 'Genro', 'Son-in-law', '🤵', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'down', face: 'happy',
      hsPt: 'Sinal de homem seguido de mão em G na palma', hsEn: 'Man sign followed by G-hand on palm'
    }),
    s('NORA', 'familia', 'Nora', 'Daughter-in-law', '👰', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'cheek', motion: 'down', face: 'happy',
      hsPt: 'Sinal de mulher seguido de mão em N na aliança', hsEn: 'Woman sign followed by N-hand'
    }),
    s('PADRASTO', 'familia', 'Padrasto', 'Stepfather', '👨', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'arc', face: 'happy',
      hsPt: 'Sinal de pai combinado com segundo dedo', hsEn: 'Father sign combined with second-finger marker'
    }),
    s('MADRASTA', 'familia', 'Madrasta', 'Stepmother', '👩', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'cheek', motion: 'arc', face: 'happy',
      hsPt: 'Sinal de mãe combinado com segundo dedo', hsEn: 'Mother sign combined with second-finger marker'
    }),
    s('PADRINHO', 'familia', 'Padrinho', 'Godfather', '🤝', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'tap', face: 'happy',
      hsPt: 'Mão em P tocando o ombro em gesto protetor', hsEn: 'P-hand tapping shoulder in blessing'
    }),
    s('MADRINHA', 'familia', 'Madrinha', 'Godmother', '🤝', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'cheek', motion: 'down', face: 'happy',
      hsPt: 'Sinal de mulher seguido de mão em M protetora', hsEn: 'Woman sign followed by protective M-hand'
    }),
    s('BEBE', 'familia', 'Bebê', 'Baby', '👶', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'oscillate', face: 'happy',
      hsPt: 'Braços cruzados embalando suavemente um bebê', hsEn: 'Arms cradling and rocking a baby gently'
    }),
    s('CRIANCA', 'familia', 'Criança', 'Child', '🧒', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'tap', face: 'happy',
      hsPt: 'Mão plana marcando altura baixa com batidinha', hsEn: 'Flat hand marking low height with light tap'
    }),
    s('ADOLESCENTE', 'familia', 'Adolescente', 'Teenager', '🧑', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'up', face: 'happy',
      hsPt: 'Mão aberta subindo da cintura até o ombro', hsEn: 'Open hand rising from waist to shoulder'
    }),
    s('ADULTO', 'familia', 'Adulto', 'Adult', '🧑', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'tap',
      hsPt: 'Mão plana marcando altura elevada acima do ombro', hsEn: 'Flat hand marking tall height above shoulder'
    }),
    s('GEMEOS', 'familia', 'Gêmeos', 'Twins', '👯', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'oscillate', face: 'happy',
      hsPt: 'Mãos em V apontando alternadamente aos dois lados', hsEn: 'V-hands pointing alternately to both sides'
    }),
    s('ADOCAO', 'familia', 'Adoção', 'Adoption', '🫶', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'close', face: 'happy',
      hsPt: 'Mãos abertas trazendo de fora para o abraço no peito', hsEn: 'Open hands bringing inward to hug at chest'
    }),
    s('CAMISA', 'corpo_roupas', 'Camisa', 'Shirt', '👔', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'tap',
      hsPt: 'Dedos segurando e puxando levemente a gola da camisa', hsEn: 'Fingers pinching and pulling shirt collar lightly'
    }),
    s('BLUSA', 'corpo_roupas', 'Blusa', 'Blouse', '👚', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down', face: 'happy',
      hsPt: 'Mãos abertas deslizando pelos ombros e tronco', hsEn: 'Open hands sliding down shoulders and torso'
    }),
    s('VESTIDO', 'corpo_roupas', 'Vestido', 'Dress', '👗', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open', face: 'happy',
      hsPt: 'Mãos abertas descendo do peito abrindo em saia', hsEn: 'Open hands lowering and flaring like dress'
    }),
    s('SAIA', 'corpo_roupas', 'Saia', 'Skirt', '👗', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open',
      hsPt: 'Mãos saindo da cintura abrindo em cone para baixo', hsEn: 'Hands flaring outward from waist downward'
    }),
    s('SHORTS', 'corpo_roupas', 'Shorts / Bermuda', 'Shorts', '🩳', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down',
      hsPt: 'Mãos marcando corte curto na altura da coxa', hsEn: 'Hands marking short hem at upper thigh'
    }),
    s('CASACO', 'corpo_roupas', 'Casaco / Jaqueta', 'Coat / Jacket', '🧥', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'close', face: 'happy',
      hsPt: "Com as mãos vazias, simule puxar as lapelas de um casaco junto aos ombros.", hsEn: "With empty hands, mime pulling jacket lapels near the shoulders."
    }),
    s('MOLETOM', 'corpo_roupas', 'Moletom', 'Hoodie / Sweatshirt', '🧥', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'arc', face: 'happy',
      hsPt: 'Mãos puxando capuz de trás da nuca sobre a cabeça', hsEn: 'Hands pulling hood forward over head'
    }),
    s('TERNO', 'corpo_roupas', 'Terno', 'Suit', '🤵', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down',
      hsPt: 'Mãos planas deslizando pelas lapelas do paletó', hsEn: 'Flat hands gliding down suit lapels'
    }),
    s('GRAVATA', 'corpo_roupas', 'Gravata', 'Tie', '👔', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'neck', motion: 'down',
      hsPt: 'Mão ajustando nó no colarinho descendo no peito', hsEn: 'Hand adjusting tie knot and sliding down chest'
    }),
    s('PIJAMA', 'corpo_roupas', 'Pijama', 'Pajamas', '🛌', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'cheek', motion: 'tap', face: 'happy',
      hsPt: 'Sinal de roupa leve com mãos unidas no rosto', hsEn: 'Clothes sign with hands resting by cheek'
    }),
    s('MEIA', 'corpo_roupas', 'Meia', 'Sock', '🧦', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'oscillate',
      hsPt: 'Indicadores roçando um no outro apontando abaixo', hsEn: 'Index fingers brushing together pointing down'
    }),
    s('CUECA', 'corpo_roupas', 'Cueca', 'Underwear', '🩲', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'down',
      hsPt: 'Mãos em C marcando faixa elástica da cintura', hsEn: 'C-hands marking elastic waistband downward'
    }),
    s('TENIS_CALCADO', 'corpo_roupas', 'Tênis (calçado)', 'Sneakers', '👟', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'close', face: 'happy',
      hsPt: 'Mãos simulando amarrar cadarços em laço rápido', hsEn: 'Hands tying shoelace bow in front'
    }),
    s('BOTA', 'corpo_roupas', 'Bota', 'Boot', '🥾', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'up',
      hsPt: 'Mão fechada subindo indicando cano alto da bota', hsEn: 'Closed hand rising to show tall boot shaft'
    }),
    s('SANDALIA', 'corpo_roupas', 'Sandália', 'Sandal', '👡', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Indicador passando entre os dedos como tira', hsEn: 'Index tracing sandal strap between fingers'
    }),
    s('CHINELO', 'corpo_roupas', 'Chinelo', 'Flip-flops', '🩴', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Mão em V encaixando entre os dedos em chinelo', hsEn: 'V-hand fitting between fingers like flip-flop'
    }),
    s('SALTO_ALTO', 'corpo_roupas', 'Salto alto', 'High heels', '👠', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: 'Indicador apoiando embaixo como salto fino alto', hsEn: 'Index supporting below like high heel'
    }),
    s('UNIFORME', 'corpo_roupas', 'Uniforme', 'Uniform', '🥋', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'down',
      hsPt: 'Mãos em U deslizando juntas pelos ombros ao peito', hsEn: 'U-hands sliding down from shoulders to chest'
    }),
    s('BONE', 'corpo_roupas', 'Boné', 'Cap', '🧢', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'push', face: 'happy',
      hsPt: 'Mão na testa puxando a aba frontal do boné', hsEn: 'Hand at forehead pulling cap brim forward'
    }),
    s('CHAPEU', 'corpo_roupas', 'Chapéu', 'Hat', '👒', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'tap', face: 'happy',
      hsPt: 'Mão aberta tocando topo da cabeça e aba lateral', hsEn: 'Open hand touching top of head and brim'
    }),
    s('TOUCA', 'corpo_roupas', 'Touca', 'Beanie', '🧶', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'down',
      hsPt: 'Duas mãos cobrindo a cabeça até as orelhas', hsEn: 'Both hands covering head down to ears'
    }),
    s('CACHECOL', 'corpo_roupas', 'Cachecol', 'Scarf', '🧣', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'neck', motion: 'circle', face: 'happy',
      hsPt: 'Mão enrolando volta suave ao redor do pescoço', hsEn: 'Hand wrapping scarf gently around neck'
    }),
    s('LUVA', 'corpo_roupas', 'Luva', 'Glove', '🧤', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide',
      hsPt: 'Mão deslizando pelos dedos como calçando luva', hsEn: 'Hand sliding over fingers like putting on glove'
    }),
    s('CINTO', 'corpo_roupas', 'Cinto', 'Belt', '👖', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'close',
      hsPt: 'Mãos fechando fivela no centro da cintura', hsEn: 'Hands buckling belt at center of waist'
    }),
    s('ANEL', 'corpo_roupas', 'Anel', 'Ring', '💍', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'slide', face: 'happy',
      hsPt: 'Dedos deslizando anel no dedo da mão esquerda', hsEn: 'Fingers sliding ring onto left hand finger'
    }),
    s('ALIANCA', 'corpo_roupas', 'Aliança', 'Wedding ring', '💍', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'slide', face: 'happy',
      hsPt: 'Dedos colocando aliança no dedo anelar esquerdo', hsEn: 'Fingers placing wedding ring on ring finger'
    }),
    s('BRINCO', 'corpo_roupas', 'Brinco', 'Earring', '💎', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'face', motion: 'tap', face: 'happy',
      hsPt: 'Dedos pinçando suavemente o lóbulo da orelha', hsEn: 'Fingers pinching earlobe gently'
    }),
    s('COLAR', 'corpo_roupas', 'Colar', 'Necklace', '📿', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'neck', motion: 'down', face: 'happy',
      hsPt: 'Indicadores desenhando corrente em V no colo', hsEn: 'Index fingers tracing necklace V at chest'
    }),
    s('PULSEIRA', 'corpo_roupas', 'Pulseira', 'Bracelet', '📿', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'arm', motion: 'circle', face: 'happy',
      hsPt: 'Dedos girando suavemente ao redor do punho', hsEn: 'Fingers circling gently around left wrist'
    }),
    s('OCULOS_SOL', 'corpo_roupas', 'Óculos de sol', 'Sunglasses', '🕶️', {
      f: ['bent', 'bent', 'ext', 'ext', 'ext'], loc: 'face', motion: 'tap', face: 'happy',
      hsPt: 'Mãos em círculos nos olhos com brilho solar', hsEn: 'Hands making circles around eyes for sunglasses'
    }),
    s('COR', 'cores', 'Cor', 'Color', '🎨', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'oscillate', face: 'happy',
      hsPt: 'Pontas dos dedos tremulando diante do queixo', hsEn: 'Fingertips fluttering gently before chin'
    }),
    s('PRATEADO', 'cores', 'Prateado', 'Silver', '🥈', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'cheek', motion: 'arc', face: 'happy',
      hsPt: 'Mão em P tocando a orelha balançando com brilho', hsEn: 'P-hand near ear waving outward with shine'
    }),
    s('BEGE', 'cores', 'Bege', 'Beige', '🤎', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide',
      hsPt: 'Mão em B deslizando suave sobre a mão esquerda', hsEn: 'B-hand gliding gently over back of left hand'
    }),
    s('LILAS', 'cores', 'Lilás / Violeta', 'Lilac / Violet', '💜', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'circle', face: 'happy',
      hsPt: 'Mão em L girando leve sobre a palma esquerda', hsEn: 'L-hand circling lightly over left palm'
    }),
    s('COLORIDO', 'cores', 'Colorido', 'Colorful', '🌈', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'oscillate', face: 'happy',
      hsPt: 'Duas mãos abertas vibrando espalhando cores', hsEn: 'Both open hands fluttering brightly with colors'
    }),
    s('CALENDARIO', 'perguntas_tempo', 'Calendário', 'Calendar', '📅', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'arc',
      hsPt: 'Mão passando folhas imaginárias sobre a esquerda', hsEn: 'Hand flipping calendar pages over left palm'
    }),
    s('ONZE', 'matematica', 'Número 11', 'Eleven', '1️⃣', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'tap',
      hsPt: 'Indicador estalando duas vezes para frente', hsEn: 'Index finger flicking twice forward'
    }),
    s('DOZE', 'matematica', 'Número 12', 'Twelve', '🔢', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'tap',
      hsPt: 'Mão abrindo indicador e médio rápido de 1 a 2', hsEn: 'Hand snapping index and middle open from 1 to 2'
    }),
    s('TRINTA', 'matematica', 'Número 30', 'Thirty', '🔢', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'slide',
      hsPt: 'Sinal de 3 seguido da mão em O/zero ao lado', hsEn: '3-hand followed immediately by O/zero'
    }),
    s('CINQUENTA', 'matematica', 'Número 50', 'Fifty', '🔢', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'slide',
      hsPt: 'Mão com 5 dedos abertos seguida de zero em O', hsEn: '5 open fingers followed by O/zero'
    }),
    s('MILHAO', 'matematica', 'Milhão', 'Million', '💰', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Mão em M batendo duas vezes na palma esquerda', hsEn: 'M-hand tapping twice onto open left palm'
    }),
    s('PORCENTAGEM', 'matematica', 'Porcentagem (%)', 'Percent', '💯', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'arc',
      hsPt: 'Mão desenhando O, traço diagonal e O no ar', hsEn: 'Hand drawing percent symbol in air'
    }),
    s('SEGUNDO_ORDINAL', 'matematica', 'Segundo (2º)', 'Second', '🥈', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'oscillate', face: 'happy',
      hsPt: 'Dois dedos erguidos balançando lateralmente', hsEn: 'Two fingers raised oscillating side to side'
    }),
    s('TERCEIRO_ORDINAL', 'matematica', 'Terceiro (3º)', 'Third', '🥉', {
      f: ['curled', 'ext', 'ext', 'ext', 'curled'], motion: 'oscillate', face: 'happy',
      hsPt: 'Três dedos erguidos balançando em ordem', hsEn: 'Three fingers raised oscillating in order'
    }),
    s('PAR_NUM', 'matematica', 'Par', 'Even', '👯', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'close',
      hsPt: 'Dois indicadores aproximando-se paralelos', hsEn: 'Two index fingers joining parallel at center'
    }),
    s('IMPAR_NUM', 'matematica', 'Ímpar', 'Odd', '☝️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'oscillate', face: 'question',
      hsPt: 'Um indicador sobrando ao lado de dois dedos', hsEn: 'Single index beside two fingers showing odd'
    }),
    s('FIM_DE_SEMANA', 'perguntas_tempo', 'Fim de semana', 'Weekend', '🏖️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down', face: 'happy',
      hsPt: 'Sinal de semana encerrando com mãos em descanso', hsEn: 'Week sign ending with hands relaxing down'
    }),
    s('MADRUGADA', 'perguntas_tempo', 'Madrugada', 'Dawn / Early morning', '🌙', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'arm', motion: 'arc',
      hsPt: 'Mão em concha passando abaixo do braço esquerdo', hsEn: 'Cupped hand passing beneath left arm'
    }),
    s('REFRIGERANTE', 'alimentos', 'Refrigerante', 'Soda', '🥤', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chin', motion: 'up', face: 'happy',
      hsPt: 'Mão em R abrindo em garra borbulhante diante da boca', hsEn: 'R-hand opening like fizzing bubbles near mouth'
    }),
    s('CHA', 'alimentos', 'Chá', 'Tea', '🍵', {
      "f": [
        "curled",
        "curled",
        "curled",
        "curled",
        "curled"
      ],
      "motion": "circle",
      "face": "neutral",
      "hsPt": "Mão ativa fechada sobre a palma passiva aberta e horizontal",
      "hsEn": "Closed active hand above the open horizontal passive palm",
      "locPt": "À frente do peito, acima da palma passiva",
      "locEn": "Before the chest, above the passive palm",
      "movPt": "Mover a mão fechada em pequenos movimentos sobre a palma passiva, conforme CHÁ1",
      "movEn": "Move the closed hand in small movements above the passive palm, following TEA1",
      "oriPt": "Palma passiva para cima; mão ativa fechada orientada para ela",
      "oriEn": "Passive palm upward; closed active hand oriented toward it",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante CHÁ1 conforme o vídeo do INES; mão fechada em movimento sobre a palma aberta.",
      "regEn": "TEA1 variant follows the INES video; a closed hand moves above the open palm.",
      "loc": "chest",
      "palm": "down",
      "assessmentLimited": true
    }),
    s('CERVEJA', 'alimentos', 'Cerveja', 'Beer', '🍺', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'down', face: 'happy',
      hsPt: 'Mão em C descendo da boca batendo em copo alto', hsEn: 'C-hand lowering from mouth onto tall glass'
    }),
    s('VINHO', 'alimentos', 'Vinho', 'Wine', '🍷', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'cheek', motion: 'circle', face: 'happy',
      hsPt: 'Mão em V desenhando pequeno círculo na bochecha', hsEn: 'V-hand tracing small circle on cheek'
    }),
    s('AGUA_DE_COCO', 'alimentos', 'Água de coco', 'Coconut water', '🥥', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'arc', face: 'happy',
      hsPt: "Faça o sinal de ÁGUA; depois, com as mãos vazias em C, simule apoiar um coco.", hsEn: "Make the WATER sign; then use empty C-shaped hands to mime supporting a coconut."
    }),
    s('GELO', 'alimentos', 'Gelo', 'Ice', '🧊', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'oscillate', face: 'negation',
      hsPt: 'Mão em G vibrando leve perto da boca em frio', hsEn: 'G-hand shivering lightly near mouth for ice'
    }),
    s('SALADA', 'alimentos', 'Salada', 'Salad', '🥗', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Duas mãos em garra misturando folhas de baixo acima', hsEn: 'Claw hands tossing salad leaves upward'
    }),
    s('SOPA', 'alimentos', 'Sopa', 'Soup', '🍲', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'arc', face: 'happy',
      hsPt: 'Mão em concha levando da palma esquerda até a boca', hsEn: 'Cupped hand spooning soup from left palm to mouth'
    }),
    s('LASANHA', 'alimentos', 'Lasanha', 'Lasagna', '🍝', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'up', face: 'happy',
      hsPt: 'Duas mãos planas sobrepondo camadas horizontais', hsEn: 'Flat hands stacking horizontal lasagna layers'
    }),
    s('PASTEL', 'alimentos', 'Pastel', 'Pastel (pastry)', '🥟', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'arc', face: 'happy',
      hsPt: 'Dedos apertando borda curva de pastel em meia-lua', hsEn: 'Fingers crimping curved edge of pastry'
    }),
    s('COXINHA', 'alimentos', 'Coxinha', 'Coxinha', '🍗', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: 'Mão esquerda em cone com a direita moldando ponta', hsEn: 'Left cone hand with right hand shaping tip'
    }),
    s('SANDUICHE', 'alimentos', 'Sanduíche', 'Sandwich', '🥪', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'tap', face: 'happy',
      hsPt: 'Duas mãos planas unidas levando em direção à boca', hsEn: 'Flat hands together moving toward mouth to bite'
    }),
    s('CACHORRO_QUENTE', 'alimentos', 'Cachorro-quente', 'Hot dog', '🌭', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'tap', face: 'happy',
      hsPt: "Com a mão vazia em C, simule levar um pão alongado à boca.", hsEn: "With an empty C-shaped hand, mime bringing an elongated bun toward the mouth."
    }),
    s('TAPIOCA', 'alimentos', 'Tapioca', 'Tapioca', '🫓', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'arc', face: 'happy',
      hsPt: 'Mão peneirando sobre a palma esquerda e dobrando', hsEn: 'Hand sifting over left palm and folding in half'
    }),
    s('CUSCUZ', 'alimentos', 'Cuscuz', 'Couscous', '🍲', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'up', face: 'happy',
      hsPt: 'Mãos moldando cone arredondado subindo no prato', hsEn: 'Hands shaping round cone rising on plate'
    }),
    s('PIPOCA', 'alimentos', 'Pipoca', 'Popcorn', '🍿', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'up', face: 'happy',
      hsPt: 'Indicadores estourando alternadamente para cima', hsEn: 'Index fingers popping upward alternately'
    }),
    s('CAMARAO', 'alimentos', 'Camarão', 'Shrimp', '🦐', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'arc',
      hsPt: 'Indicador dobrando e esticando em gancho curvado', hsEn: 'Index curling and extending like shrimp body'
    }),
    s('SUSHI', 'alimentos', 'Sushi', 'Sushi', '🍣', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chin', motion: 'tap', face: 'happy',
      hsPt: 'Dois dedos como hashis levando pedaço à boca', hsEn: 'Two fingers like chopsticks lifting sushi to mouth'
    }),
    s('BRIGADEIRO', 'alimentos', 'Brigadeiro', 'Brigadeiro', '🍫', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'circle', face: 'happy',
      hsPt: 'Palmas abertas enrolando bolinha em círculo', hsEn: 'Open palms rolling round chocolate truffle'
    }),
    s('PUDIM', 'alimentos', 'Pudim', 'Pudding / Flan', '🍮', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'oscillate', face: 'happy',
      hsPt: 'Mão esquerda em prato com a direita balançando doce', hsEn: 'Left palm plate with right hand wobbling flan'
    }),
    s('TORTA', 'alimentos', 'Torta', 'Pie', '🥧', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', face: 'happy',
      hsPt: 'Mão plana cortando fatia triangular na palma esquerda', hsEn: 'Flat hand slicing triangular pie wedge on palm'
    }),
    s('BISCOITO', 'alimentos', 'Biscoito / Bolacha', 'Cookie / Biscuit', '🍪', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'tap', face: 'happy',
      hsPt: 'Mão em garra levando biscoito redondo aos dentes', hsEn: 'Claw hand bringing round cookie to teeth'
    }),
    s('MEL', 'alimentos', 'Mel', 'Honey', '🍯', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'down', face: 'happy',
      hsPt: 'Indicador deslizando lento do lábio inferior abaixo', hsEn: 'Index sliding slowly down from lower lip'
    }),
    s('PICOLE', 'alimentos', 'Picolé', 'Popsicle', '🍦', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'up', face: 'happy',
      hsPt: "Com a mão vazia, simule apoiar um palito vertical e levar o picolé à boca.", hsEn: "With an empty hand, mime holding an upright stick and bringing a popsicle toward the mouth."
    }),
    s('ALFACE', 'alimentos', 'Alface', 'Lettuce', '🥬', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'open', face: 'happy',
      hsPt: 'Mãos em concha abrindo pétalas folhosas no centro', hsEn: 'Cupped hands opening leafy lettuce head'
    }),
    s('CENOURA', 'alimentos', 'Cenoura', 'Carrot', '🥕', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'slide',
      hsPt: 'Indicador esquerdo descascado pela mão direita', hsEn: 'Right hand peeling extended left index carrot'
    }),
    s('CEBOLA', 'alimentos', 'Cebola', 'Onion', '🧅', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'face', motion: 'circle', face: 'sad',
      hsPt: 'Punho fechado girando perto do canto do olho', hsEn: 'Closed fist circling near eye corner'
    }),
    s('ALHO', 'alimentos', 'Alho', 'Garlic', '🧄', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'down',
      hsPt: 'Mão fechada amassando dente de alho na palma', hsEn: 'Closed fist crushing garlic clove onto palm'
    }),
    s('MILHO', 'alimentos', 'Milho', 'Corn', '🌽', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'oscillate', face: 'happy',
      hsPt: "Com as mãos vazias, simule apoiar uma espiga na horizontal diante da boca.", hsEn: "With empty hands, mime supporting a corn cob horizontally in front of the mouth."
    }),
    s('MANDIOCA', 'alimentos', 'Mandioca / Aipim', 'Cassava', '🥔', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'slide',
      hsPt: 'Mão simulando descascar raiz alongada na esquerda', hsEn: 'Hand peeling elongated root on left hand'
    }),
    s('MANTEIGA', 'alimentos', 'Manteiga', 'Butter', '🧈', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'slide', face: 'happy',
      hsPt: 'Dedos passando suaves sobre a palma como faca', hsEn: 'Fingers spreading butter smoothly over left palm'
    }),
    s('PRESUNTO', 'alimentos', 'Presunto', 'Ham', '🍖', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down',
      hsPt: 'Mão direita fatiando lâminas finas na mão esquerda', hsEn: 'Right hand slicing thin layers beside left hand'
    }),
    s('LINGUICA', 'alimentos', 'Linguiça', 'Sausage', '🌭', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'slide', face: 'happy',
      hsPt: 'Mãos em C pequenas separando gomos em sequência', hsEn: 'Small C-hands separating sausage links in row'
    }),
    s('PIMENTA', 'alimentos', 'Pimenta', 'Pepper', '🌶️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'push', face: 'surprise',
      hsPt: 'Indicador saindo rápido dos lábios para fora', hsEn: 'Index flicking quickly outward from lips'
    }),
    s('KETCHUP', 'alimentos', 'Ketchup', 'Ketchup', '🍅', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'tap', face: 'happy',
      hsPt: 'Mão direita batendo no fundo do frasco invertido', hsEn: 'Right hand tapping bottom of inverted bottle'
    }),
    s('MAIONESE', 'alimentos', 'Maionese', 'Mayonnaise', '🥣', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'circle', face: 'happy',
      hsPt: 'Mão em concha misturando creme na palma esquerda', hsEn: 'Cupped hand mixing creamy sauce on left palm'
    }),
    s('LIMAO', 'frutas_lanches', 'Limão', 'Lime / Lemon', '🍋', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'close', face: 'negation',
      hsPt: 'Mão em C apertando limão espremendo o suco', hsEn: 'C-hand squeezing lemon juice with sour face'
    }),
    s('MANGA', 'frutas_lanches', 'Manga', 'Mango', '🥭', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'down', face: 'happy',
      hsPt: "Com as mãos vazias, simule apoiar uma fruta oval e descascá-la para baixo.", hsEn: "With empty hands, mime supporting an oval fruit and peeling it downward."
    }),
    s('MAMAO', 'frutas_lanches', 'Mamão', 'Papaya', '🍈', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'arc', face: 'happy',
      hsPt: 'Mãos desenhando fruta oval cortando ao meio', hsEn: 'Hands outlining oval papaya cutting in half'
    }),
    s('MELAO', 'frutas_lanches', 'Melão', 'Melon', '🍈', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Mão fechada batendo leve em fruta redonda', hsEn: 'Closed fist tapping round melon lightly'
    }),
    s('PERA', 'frutas_lanches', 'Pêra', 'Pear', '🍐', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'arc',
      hsPt: 'Mão desenhando formato afunilado da pêra', hsEn: 'Hand outlining tapered pear shape'
    }),
    s('PESSEGO', 'frutas_lanches', 'Pêssego', 'Peach', '🍑', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'cheek', motion: 'circle', face: 'happy',
      hsPt: 'Mão acariciando a bochecha pela pele aveludada', hsEn: 'Hand stroking cheek for velvety peach skin'
    }),
    s('AMEIXA', 'frutas_lanches', 'Ameixa', 'Plum', '🫐', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'tap', face: 'happy',
      hsPt: 'Mão em pinça levando ameixa pequena à boca', hsEn: 'Pinching hand bringing small plum to mouth'
    }),
    s('CEREJA', 'frutas_lanches', 'Cereja', 'Cherry', '🍒', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Indicador tocando o mínimo pendurado como cabinho', hsEn: 'Index touching suspended pinky like cherry stem'
    }),
    s('KIWI', 'frutas_lanches', 'Kiwi', 'Kiwi', '🥝', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'circle',
      hsPt: 'Mão em K descrevendo fruta pequena cortada', hsEn: 'K-hand outlining small halved kiwi'
    }),
    s('MARACUJA', 'frutas_lanches', 'Maracujá', 'Passion fruit', '🍈', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'open', face: 'happy',
      hsPt: 'Mão abrindo fruta redonda com sementes calmas', hsEn: 'Hand opening round passion fruit calmly'
    }),
    s('GOIABA', 'frutas_lanches', 'Goiaba', 'Guava', '🍈', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'tap', face: 'happy',
      hsPt: 'Mão em concha levando goiaba firme à boca', hsEn: 'Cupped hand bringing firm guava to mouth'
    }),
    s('CAJU', 'frutas_lanches', 'Caju', 'Cashew fruit', '🥭', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Mão desenhando corpo da fruta com castanha curva', hsEn: 'Hand outlining cashew fruit and curved nut'
    }),
    s('JABUTICABA', 'frutas_lanches', 'Jabuticaba', 'Jabuticaba', '🫐', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'arm', motion: 'tap', face: 'happy',
      hsPt: 'Mão colhendo bolinhas diretamente do tronco/braço', hsEn: 'Hand picking small berries directly from arm trunk'
    }),
    s('ABACATE', 'frutas_lanches', 'Abacate', 'Avocado', '🥑', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'circle', face: 'happy',
      hsPt: 'Mãos desenhando abacate e retirando caroço', hsEn: 'Hands outlining avocado and removing round pit'
    }),
    s('COCO', 'frutas_lanches', 'Coco', 'Coconut', '🥥', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'face', motion: 'oscillate', face: 'happy',
      hsPt: "Com as mãos vazias, simule apoiar e sacudir um coco perto da orelha.", hsEn: "With empty hands, mime supporting and shaking a coconut near the ear."
    }),
    s('TANGERINA', 'frutas_lanches', 'Tangerina / Mexerica', 'Tangerine', '🍊', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'open', face: 'happy',
      hsPt: 'Polegares abrindo e descascando gomos cítricos', hsEn: 'Thumbs peeling apart tangerine segments'
    }),
    s('ACEROLA', 'frutas_lanches', 'Acerola', 'Acerola', '🍒', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'tap', face: 'negation',
      hsPt: 'Pinça mostrando frutinha vermelha azeda à boca', hsEn: 'Pinch showing tiny tart berry to mouth'
    }),
    s('FIGO', 'frutas_lanches', 'Figo', 'Fig', '🫐', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'up', face: 'happy',
      hsPt: 'Mão em concha fechada abrindo a ponta acima', hsEn: 'Closed cupped hand opening tip upward'
    }),
    s('CARDAPIO', 'alimentos', 'Cardápio / Menu', 'Menu', '📋', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open', face: 'happy',
      hsPt: 'Duas mãos abertas como livro dobrado lendo opções', hsEn: 'Both open hands like folded menu reading choices'
    }),
    s('SOBREMESA', 'alimentos', 'Sobremesa', 'Dessert', '🍨', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'arc', face: 'happy',
      hsPt: 'Sinal de doce nos lábios com gesto leve de colher', hsEn: 'Sweet sign at lips with gentle spoon gesture'
    }),
    s('BUFFET', 'alimentos', 'Buffet / Self-service', 'Buffet', '🍽️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'slide', face: 'happy',
      hsPt: "Com as mãos vazias, simule apoiar um prato com uma mão e servir com a outra.", hsEn: "With empty hands, mime supporting a plate with one hand and serving with the other."
    }),
    s('RODIZIO', 'alimentos', 'Rodízio', 'All-you-can-eat', '🥩', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Duas mãos girando em roda contínua diante do peito', hsEn: 'Both hands circling continuously before chest'
    }),
    s('GORJETA', 'alimentos', 'Gorjeta', 'Tip', '💵', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'push', face: 'happy',
      hsPt: "Com a mão vazia, simule pegar e entregar uma quantia adicional à frente.", hsEn: "With an empty hand, mime picking up and handing over an additional payment."
    }),
    s('GUARDANAPO', 'alimentos', 'Guardanapo', 'Napkin', '🧻', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'slide', face: 'happy',
      hsPt: 'Mão plana limpando suavemente os cantos da boca', hsEn: 'Flat hand wiping corners of mouth gently'
    }),
    s('CANUDO', 'alimentos', 'Canudo', 'Straw', '🥤', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'up', face: 'happy',
      hsPt: 'Indicador reto inclinado levando até os lábios', hsEn: 'Straight index tilted like straw to lips'
    }),
    s('BANDEJA', 'alimentos', 'Bandeja', 'Tray', '🍽️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'push', face: 'happy',
      hsPt: "Com a mão direita vazia, palma para cima, simule apoiar uma bandeja.", hsEn: "With the empty right hand palm up, mime supporting a tray.",
      oriPt: "Palma direita para cima.",
      oriEn: "Right palm facing up."
    }),
    s('RESERVA', 'alimentos', 'Reserva', 'Reservation', '🪑', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Mão em R marcando lugar reservado na palma', hsEn: 'R-hand marking reserved spot on left palm'
    }),
    s('XICARA', 'alimentos', 'Xícara', 'Cup / Mug', '☕', {
      "f": [
        "bent",
        "bent",
        "ext",
        "ext",
        "ext"
      ],
      "motion": "up",
      "face": "neutral",
      "hsPt": "Mão ativa em pequena pinça circular entre polegar e indicador; mão passiva plana como pires",
      "hsEn": "Active hand in a small circular thumb-index pinch; passive hand flat as a saucer",
      "locPt": "Palma passiva à frente do peito; mão ativa vai à boca",
      "locEn": "Passive palm before the chest; active hand moves toward the mouth",
      "movPt": "Levar a pinça até a boca e retornar acima da palma passiva",
      "movEn": "Bring the pinch to the mouth and return above the passive palm",
      "oriPt": "Palma passiva para cima; pinça ativa orientada para a boca",
      "oriEn": "Passive palm upward; active pinch toward the mouth",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Pinça CM55 conforme INES para XÍCARA; não é a configuração F alfabética.",
      "regEn": "Pinch handshape CM55 follows INES for CUP; it is not the alphabetic F handshape.",
      "loc": "chin",
      "palm": "in",
      "assessmentLimited": true
    }),
    s('TACA', 'alimentos', 'Taça', 'Wine glass', '🥂', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: "Com os dedos da mão vazia em pinça, simule apoiar a haste de uma taça erguida.", hsEn: "With the empty hand in a pinch, mime holding the stem of a raised glass."
    }),
    s('JARRA', 'alimentos', 'Jarra', 'Pitcher', '🫗', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: "Com a mão vazia, simule segurar uma alça e incline o punho como ao servir uma bebida.", hsEn: "With an empty hand, mime holding a handle and tilt the wrist as if pouring a drink."
    }),
    s('CARRINHO_COMPRAS', 'supermercado', 'Carrinho de compras', 'Shopping cart', '🛒', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'push', face: 'happy',
      hsPt: 'Duas mãos em S empurrando barra do carrinho à frente', hsEn: 'Both S-hands pushing shopping cart forward'
    }),
    s('CESTA', 'supermercado', 'Cesta', 'Basket', '🧺', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'arm', motion: 'up', face: 'happy',
      hsPt: "Com o antebraço dobrado e a mão vazia, simule carregar a alça de uma cesta ao lado do corpo.", hsEn: "With the forearm bent and the hand empty, mime carrying a basket handle beside the body."
    }),
    s('CAIXA_MERCADO', 'supermercado', 'Caixa (pagamento)', 'Checkout', '🧾', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide',
      hsPt: 'Mãos passando produtos no leitor óptico do caixa', hsEn: 'Hands scanning items across checkout scanner'
    }),
    s('FILA', 'supermercado', 'Fila', 'Queue / Line', '🚶', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'straight',
      hsPt: 'Mãos abertas alinhadas em sequência para frente', hsEn: 'Open hands aligned in queue line forward'
    }),
    s('SACOLA', 'supermercado', 'Sacola', 'Bag', '🛍️', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: "Com a mão vazia em gancho, simule carregar as alças de uma sacola.", hsEn: "With an empty hooked hand, mime carrying shopping bag handles."
    }),
    s('PROMOCAO', 'supermercado', 'Promoção / Oferta', 'Sale / Promotion', '🏷️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down', face: 'happy',
      hsPt: 'Duas mãos mostrando placa de preço baixando', hsEn: 'Both hands lowering price sign in promotion'
    }),
    s('PRECO', 'supermercado', 'Preço', 'Price', '💲', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'tap',
      hsPt: 'Pinça desenhando etiqueta e valor na palma esquerda', hsEn: 'Pinch marking price tag value on left palm'
    }),
    s('ETIQUETA', 'supermercado', 'Etiqueta', 'Label / Tag', '🏷️', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Mão em pinça colando pequena etiqueta retangular', hsEn: 'Pinching hand sticking rectangular label'
    }),
    s('VALIDADE', 'supermercado', 'Validade', 'Expiration date', '📅', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'tap',
      hsPt: 'Mão em V verificando prazo no calendário', hsEn: 'V-hand checking expiration date on palm'
    }),
    s('QUILO', 'supermercado', 'Quilo (kg)', 'Kilogram', '⚖️', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'down',
      hsPt: 'Mão em Q pesando sobre a palma esquerda', hsEn: 'Q-hand weighing downward onto left palm'
    }),
    s('LITRO', 'supermercado', 'Litro (L)', 'Liter', '🥛', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: 'Mão em L subindo pela altura da garrafa', hsEn: 'L-hand rising along bottle height'
    }),
    s('PACOTE', 'supermercado', 'Pacote', 'Package', '📦', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'close', face: 'happy',
      hsPt: 'Mãos desenhando embrulho quadrado fechado no centro', hsEn: 'Hands wrapping square package at center'
    }),
    s('LATA', 'supermercado', 'Lata', 'Can', '🥫', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'arc', face: 'happy',
      hsPt: "Com a mão vazia em C, simule apoiar uma lata enquanto a outra mão abre a tampa.", hsEn: "With an empty C-shaped hand, mime supporting a can while the other hand opens its lid."
    }),
    s('GARRAFA', 'supermercado', 'Garrafa', 'Bottle', '🍾', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'up', face: 'happy',
      hsPt: 'Mão em C subindo pelo corpo e estreitando no gargalo', hsEn: 'C-hand rising along bottle body and neck'
    }),
    s('POTE', 'supermercado', 'Pote', 'Jar', '🫙', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'circle', face: 'happy',
      hsPt: 'Mão esquerda em C com a direita rosqueando tampa', hsEn: 'Left C-hand with right hand twisting jar lid'
    }),
    s('CONGELADO', 'supermercado', 'Congelado', 'Frozen', '🧊', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'close', face: 'negation',
      hsPt: 'Mãos travando rígidas como bloco de gelo frio', hsEn: 'Hands locking rigid like frozen ice block'
    }),
    s('OLEO', 'supermercado', 'Óleo / Azeite', 'Oil', '🫒', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: "Com a mão vazia, simule inclinar um frasco e deixar cair gotas.", hsEn: "With an empty hand, mime tilting a bottle to let drops fall."
    }),
    s('FARINHA', 'supermercado', 'Farinha', 'Flour', '🌾', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'down',
      hsPt: 'Dedos esfregando pó fino soltando na palma', hsEn: 'Fingers rubbing fine flour powder downward'
    }),
    s('IOGURTE', 'supermercado', 'Iogurte', 'Yogurt', '🥣', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'arc', face: 'happy',
      hsPt: "Com as mãos vazias, simule levar uma colher de um pote até a boca.", hsEn: "With empty hands, mime bringing a spoon from a cup toward the mouth."
    }),
    s('AMACIANTE', 'supermercado', 'Amaciante', 'Fabric softener', '🧴', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide', face: 'happy',
      hsPt: 'Gesto de despejar seguido de acariciar tecido macio', hsEn: 'Pouring gesture followed by smoothing soft fabric'
    }),
    s('ESPONJA', 'supermercado', 'Esponja', 'Sponge', '🧽', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'circle',
      hsPt: 'Mão apertando e esfregando em círculos na palma', hsEn: 'Hand squeezing and scrubbing sponge on palm'
    }),
    s('DETERGENTE', 'supermercado', 'Detergente', 'Dish soap', '🧴', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Mão apertando frasco vertical esguichando para baixo', hsEn: 'Hand squeezing detergent bottle downward'
    }),
    s('TEMPERO', 'supermercado', 'Tempero', 'Seasoning', '🧂', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Dedos unidos salpicando tempero sobre a comida', hsEn: 'Fingers sprinkling seasoning downward'
    }),
    s('BROCOLIS', 'supermercado', 'Brócolis', 'Broccoli', '🥦', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Mão esquerda em tronco com a direita em copa acima', hsEn: 'Left trunk fist with right hand opening broccoli top'
    }),
    s('GELADEIRA', 'casa_objetos', 'Geladeira', 'Refrigerator', '🧊', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'open',
      hsPt: 'Mão puxando porta vertical abrindo com sinal de frio', hsEn: 'Hand pulling vertical fridge door open with cold'
    }),
    s('FOGAO', 'casa_objetos', 'Fogão', 'Stove', '🔥', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'circle', face: 'happy',
      hsPt: 'Mão girando botão frontal com chamas subindo', hsEn: 'Hand turning stove knob while flames rise'
    }),
    s('MICRO_ONDAS', 'casa_objetos', 'Micro-ondas', 'Microwave', '🍲', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'circle', face: 'happy',
      hsPt: 'Mãos abrindo portinha com prato girando rápido', hsEn: 'Hands opening door with rotating plate inside'
    }),
    s('MAQUINA_LAVAR', 'casa_objetos', 'Máquina de lavar', 'Washing machine', '🫧', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Duas mãos em garra girando em círculo como tambor', hsEn: 'Claw hands rotating in continuous drum circle'
    }),
    s('LIQUIDIFICADOR', 'casa_objetos', 'Liquidificador', 'Blender', '🥤', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'circle',
      hsPt: 'Mão esquerda em copo com dedo girando em espiral', hsEn: 'Left cup hand with index spinning at base'
    }),
    s('FERRO_PASSAR', 'casa_objetos', 'Ferro de passar', 'Iron', '👕', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'slide', face: 'happy',
      hsPt: 'Mão fechada deslizando horizontal sobre a palma', hsEn: 'Closed hand gliding flat across left palm'
    }),
    s('VENTILADOR', 'casa_objetos', 'Ventilador', 'Fan', '💨', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'circle', face: 'happy',
      hsPt: 'Mão aberta girando rápido diante do rosto soprando', hsEn: 'Open hand spinning quickly before face blowing'
    }),
    s('AR_CONDICIONADO', 'casa_objetos', 'Ar-condicionado', 'Air conditioner', '❄️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'down', face: 'happy',
      hsPt: 'Mãos no alto soprando ar frio descendo suave', hsEn: 'Hands overhead blowing cool air gently down'
    }),
    s('LAMPADA', 'casa_objetos', 'Lâmpada', 'Light bulb', '💡', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'open', face: 'happy',
      hsPt: 'Mão em garra para cima abrindo dedos em brilho', hsEn: 'Upward claw hand opening fingers in light burst'
    }),
    s('TOMADA', 'casa_objetos', 'Tomada', 'Power outlet', '🔌', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'tap',
      hsPt: 'Dedos em V encaixando firmemente na palma esquerda', hsEn: 'V-fingers plugging firmly into left palm'
    }),
    s('CHUVEIRO', 'casa_objetos', 'Chuveiro', 'Shower', '🚿', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'down', face: 'happy',
      hsPt: 'Mão acima da cabeça abrindo em jato de água', hsEn: 'Hand overhead opening into falling shower spray'
    }),
    s('TORNEIRA', 'casa_objetos', 'Torneira', 'Faucet / Tap', '🚰', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', face: 'happy',
      hsPt: 'Mão girando registro com dedos em fio de água', hsEn: 'Hand turning tap with fingers streaming water'
    }),
    s('TRAVESSEIRO', 'casa_objetos', 'Travesseiro', 'Pillow', '🛏️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'cheek', motion: 'tap', face: 'happy',
      hsPt: 'Duas mãos unidas apoiando sob a cabeça inclinada', hsEn: 'Both hands joined supporting tilted head'
    }),
    s('LENCOL', 'casa_objetos', 'Lençol', 'Bed sheet', '🛏️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'open', face: 'happy',
      hsPt: "Com as mãos vazias, simule segurar duas pontas de um lençol e afaste as mãos.", hsEn: "With empty hands, mime holding two sheet corners and move the hands apart."
    }),
    s('COBERTOR', 'casa_objetos', 'Cobertor', 'Blanket', '🛌', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'up', face: 'happy',
      hsPt: 'Mãos puxando manta até cobrir o peito e ombros', hsEn: 'Hands pulling cozy blanket up to shoulders'
    }),
    s('ARMARIO', 'casa_objetos', 'Armário / Guarda-roupa', 'Closet / Wardrobe', '🚪', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'open', face: 'happy',
      hsPt: "Com as mãos vazias, simule puxar dois puxadores para abrir portas diante do corpo.", hsEn: "With empty hands, mime pulling two handles to open doors in front of the body."
    }),
    s('TAPETE', 'casa_objetos', 'Tapete', 'Rug / Carpet', '🧶', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open',
      hsPt: 'Palmas para baixo alisando retângulo plano', hsEn: 'Downward palms smoothing flat rectangular rug',
      oriPt: "Palmas para baixo.",
      oriEn: "Palms facing down."
    }),
    s('CORTINA', 'casa_objetos', 'Cortina', 'Curtain', '🪟', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'face', motion: 'open', face: 'happy',
      hsPt: 'Mãos no alto puxando e abrindo cortinas aos lados', hsEn: 'Hands overhead drawing curtains open sideways'
    }),
    s('BALDE', 'casa_objetos', 'Balde', 'Bucket', '🪣', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: "Com a mão vazia, contorne um cilindro no ar e simule segurar uma alça curva.", hsEn: "With an empty hand, outline a cylinder in the air and mime holding a curved handle."
    }),
    s('VASSOURA', 'casa_objetos', 'Vassoura', 'Broom', '🧹', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'oscillate', face: 'happy',
      hsPt: "Com as mãos vazias, simule segurar um cabo comprido e varrer de um lado para o outro.", hsEn: "With empty hands, mime holding a long handle and sweeping from side to side."
    }),
    s('RODO', 'casa_objetos', 'Rodo', 'Squeegee', '🧽', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'oscillate',
      hsPt: "Com as mãos vazias, simule segurar um cabo e puxá-lo em linha reta.", hsEn: "With empty hands, mime holding a handle and pulling it in a straight line."
    }),
    s('MARTELO', 'casa_objetos', 'Martelo', 'Hammer', '🔨', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'down', face: 'negation',
      hsPt: 'Mão fechada batendo firme como martelando prego', hsEn: 'Closed fist hammering downward firmly'
    }),
    s('ESCADA', 'casa_objetos', 'Escada', 'Ladder', '🪜', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'up',
      hsPt: 'Mãos alternando subida de degraus à frente', hsEn: 'Hands alternating climbing ladder rungs upward'
    }),
    s('CADEADO', 'casa_objetos', 'Cadeado', 'Padlock', '🔒', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Mão em gancho encaixando e travando no punho', hsEn: 'Hooked hand locking into closed left fist'
    }),
    s('SHAMPOO', 'rotina_diaria', 'Shampoo', 'Shampoo', '🧴', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'circle', face: 'happy',
      hsPt: 'Mãos esfregando espuma suavemente sobre o cabelo', hsEn: 'Hands rubbing shampoo foam gently on hair'
    }),
    s('CONDICIONADOR', 'rotina_diaria', 'Condicionador', 'Conditioner', '💆', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'down', face: 'happy',
      hsPt: 'Mãos deslizando pelo comprimento alisando os fios', hsEn: 'Hands gliding down length smoothing hair'
    }),
    s('PASTA_DENTE', 'rotina_diaria', 'Pasta de dente', 'Toothpaste', '🪥', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'slide',
      hsPt: 'Polegar espremendo creme sobre o indicador', hsEn: 'Thumb squeezing toothpaste onto index finger'
    }),
    s('FIO_DENTAL', 'rotina_diaria', 'Fio dental', 'Dental floss', '🦷', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'oscillate', face: 'happy',
      hsPt: 'Indicadores passando fio entre os dentes frontais', hsEn: 'Index fingers flossing gently between front teeth'
    }),
    s('PAPEL_HIGIENICO', 'rotina_diaria', 'Papel higiênico', 'Toilet paper', '🧻', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'arc',
      hsPt: 'Mão puxando papel de rolo giratório na esquerda', hsEn: 'Hand unrolling toilet paper from roll'
    }),
    s('DESODORANTE', 'rotina_diaria', 'Desodorante', 'Deodorant', '🧴', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'arm', motion: 'up', face: 'happy',
      hsPt: 'Mão fechada passando roll-on sob o braço esquerdo', hsEn: 'Closed hand applying deodorant under arm'
    }),
    s('PERFUME', 'rotina_diaria', 'Perfume', 'Perfume', '🌸', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'neck', motion: 'tap', face: 'happy',
      hsPt: 'Mão pressionando borrifador perto do pescoço', hsEn: 'Hand spraying perfume bottle near neck'
    }),
    s('PENTE', 'rotina_diaria', 'Pente', 'Comb', '💇', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'arc',
      hsPt: 'Mão em garra penteando suavemente para trás', hsEn: 'Claw hand combing hair back gently'
    }),
    s('PENTEAR', 'rotina_diaria', 'Pentear cabelo', 'Comb hair', '🪮', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'down', face: 'happy',
      hsPt: 'Mão deslizando da testa para a lateral dos fios', hsEn: 'Hand sliding from forehead down hair side'
    }),
    s('FAZER_BARBA', 'rotina_diaria', 'Fazer a barba', 'Shave', '🪒', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], loc: 'cheek', motion: 'down',
      hsPt: 'Mão em lâmina deslizando pelas bochechas e queixo', hsEn: 'L-hand gliding smoothly down cheek and chin'
    }),
    s('ALCOOL_GEL', 'rotina_diaria', 'Álcool em gel', 'Hand sanitizer', '🧴', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Mãos esfregando juntas higienizando as palmas', hsEn: 'Hands rubbing together sanitizing palms'
    }),
    s('LIXEIRA', 'rotina_diaria', 'Lixeira / Lixo', 'Trash can', '🗑️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down',
      hsPt: 'Mão jogando algo dentro de cesto cilíndrico', hsEn: 'Hand tossing item into cylindrical trash bin'
    }),
    s('SALARIO', 'trabalho_financas', 'Salário', 'Salary', '💵', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Sinal de trabalho seguido de dinheiro na palma', hsEn: 'Work sign followed by money entering palm'
    }),
    s('ECONOMIZAR', 'trabalho_financas', 'Economizar / Poupar', 'Save money', '🐷', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Mão guardando dinheiro dentro da mão em cofre', hsEn: 'Hand saving money neatly into closed fist bank'
    }),
    s('INVESTIR', 'trabalho_financas', 'Investir', 'Invest', '📈', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'up', face: 'happy',
      hsPt: 'Mão colocando dinheiro que cresce subindo', hsEn: 'Hand placing money growing upward in chart'
    }),
    s('JUROS', 'trabalho_financas', 'Juros', 'Interest', '📊', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'up', face: 'question',
      hsPt: 'Mão girando e aumentando rápido para cima', hsEn: 'Hand circling and rising steeply upward'
    }),
    s('IMPOSTO', 'trabalho_financas', 'Imposto', 'Tax', '🧾', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'slide', face: 'negation',
      hsPt: 'Mão em I retirando parte do dinheiro da palma', hsEn: 'I-hand taking tax share from open palm'
    }),
    s('DIVIDA', 'trabalho_financas', 'Dívida', 'Debt', '💸', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'down', face: 'sad',
      hsPt: 'Mão em D pesando sobre a palma com preocupação', hsEn: 'D-hand weighing heavily onto open palm'
    }),
    s('EMPRESTIMO', 'trabalho_financas', 'Empréstimo', 'Loan', '🏦', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'oscillate',
      hsPt: 'Mãos passando dinheiro à frente e devolvendo', hsEn: 'Hands lending money forward and returning'
    }),
    s('DESCONTO', 'trabalho_financas', 'Desconto', 'Discount', '🏷️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', face: 'happy',
      hsPt: 'Mão cortando e baixando o preço para baixo', hsEn: 'Hand cutting and lowering price downward'
    }),
    s('TROCO', 'trabalho_financas', 'Troco', 'Change (money)', '🪙', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'arc',
      hsPt: 'Mão pagando e recebendo moedas na palma', hsEn: 'Hand paying and receiving coins back in palm'
    }),
    s('LUCRO', 'trabalho_financas', 'Lucro', 'Profit', '🤑', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'up', face: 'happy',
      hsPt: "Com a mão vazia, simule recolher uma quantia excedente e leve a mão para cima.", hsEn: "With an empty hand, mime collecting a surplus amount and raise the hand."
    }),
    s('PREJUIZO', 'trabalho_financas', 'Prejuízo', 'Financial loss', '📉', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', face: 'sad',
      hsPt: 'Mão mostrando dinheiro caindo rápido para baixo', hsEn: 'Hand dropping downward showing financial loss'
    }),
    s('BOLETO', 'trabalho_financas', 'Boleto', 'Payment slip', '📄', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'slide',
      hsPt: 'Mão desenhando papel com código de barras', hsEn: 'Hand tracing barcode line across payment slip'
    }),
    s('PRACA', 'clima_casa_cidade', 'Praça', 'Town square / Plaza', '🌳', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Mãos desenhando espaço aberto circular arborizado', hsEn: 'Hands outlining open circular town square'
    }),
    s('BIBLIOTECA', 'clima_casa_cidade', 'Biblioteca', 'Library', '📚', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'slide', face: 'happy',
      hsPt: 'Mãos mostrando livros enfileirados em prateleiras', hsEn: 'Hands showing books lined up on shelves'
    }),
    s('TEATRO', 'clima_casa_cidade', 'Teatro', 'Theater', '🎭', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'oscillate', face: 'happy',
      hsPt: 'Mãos em T alternando em arco diante do peito', hsEn: 'T-hands alternating dramatically before chest'
    }),
    s('ESTADIO', 'clima_casa_cidade', 'Estádio', 'Stadium', '🏟️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Mãos em garra desenhando arquibancadas circulares', hsEn: 'Claw hands tracing circular stadium stands'
    }),
    s('DELEGACIA', 'clima_casa_cidade', 'Delegacia', 'Police station', '🚓', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down', face: 'negation',
      hsPt: 'Sinal de polícia seguido de mãos em casa firme', hsEn: 'Police sign followed by firm building roof'
    }),
    s('PREFEITURA', 'clima_casa_cidade', 'Prefeitura', 'City hall', '🏛️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down', face: 'happy',
      hsPt: 'Mão em P seguida de prédio oficial municipal', hsEn: 'P-hand followed by official city building roof'
    }),
    s('RODOVIARIA', 'clima_casa_cidade', 'Rodoviária', 'Bus station', '🚌', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'push', face: 'happy',
      hsPt: 'Sinal de ônibus com volante seguido de embarque', hsEn: 'Bus steering wheel sign moving forward'
    }),
    s('POSTO_GASOLINA', 'clima_casa_cidade', 'Posto de gasolina', 'Gas station', '⛽', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Mão em mangueira abastecendo tanque em O', hsEn: 'Hand fueling hose into O-shaped tank'
    }),
    s('UNIVERSIDADE', 'clima_casa_cidade', 'Universidade / Faculdade', 'University', '🎓', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'forehead', motion: 'circle', face: 'happy',
      hsPt: 'Mão em U girando perto da testa em formatura', hsEn: 'U-hand circling near forehead for university'
    }),
    s('CEMITERIO', 'clima_casa_cidade', 'Cemitério', 'Cemetery', '🪦', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down', face: 'sad',
      hsPt: 'Mãos desenhando cruz vertical em terreno sereno', hsEn: 'Hands outlining vertical cross gently'
    }),
    s('FEIRA', 'clima_casa_cidade', 'Feira', 'Street market', '🥕', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'slide', face: 'happy',
      hsPt: 'Mãos mostrando barracas alinhadas em fila', hsEn: 'Hands showing market stalls aligned in row'
    }),
    s('CARTORIO', 'clima_casa_cidade', 'Cartório', 'Notary office', '🖋️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'down',
      hsPt: 'Mão carimbando firme documento na palma esquerda', hsEn: 'Hand stamping official document onto left palm'
    }),
    s('FORUM', 'clima_casa_cidade', 'Fórum', 'Courthouse', '⚖️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'oscillate',
      hsPt: 'Sinal de balança da justiça seguido de prédio', hsEn: 'Justice scale palms balancing at courthouse'
    }),
    s('LANCHONETE', 'clima_casa_cidade', 'Lanchonete', 'Snack bar', '🍔', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'tap', face: 'happy',
      hsPt: 'Sinal de sanduíche à boca seguido de balcão', hsEn: 'Sandwich gesture to mouth at snack counter'
    }),
    s('ACOUGUE', 'clima_casa_cidade', 'Açougue', 'Butcher shop', '🥩', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down',
      hsPt: 'Mão cortando carne sobre tábua na palma esquerda', hsEn: 'Hand slicing meat over cutting board palm'
    }),
    s('SALAO_BELEZA', 'clima_casa_cidade', 'Salão de beleza', 'Beauty salon', '💇‍♀️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'cheek', motion: 'close', face: 'happy',
      hsPt: 'Dedos em tesoura cortando pontas perto do cabelo', hsEn: 'Scissors fingers trimming hair near cheek'
    }),
    s('PET_SHOP', 'clima_casa_cidade', 'Pet shop', 'Pet shop', '🐾', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'down', face: 'happy',
      hsPt: 'Sinal de animal com patas fofas em cuidados', hsEn: 'Cute animal paws sign for pet shop'
    }),
    s('PRISAO', 'clima_casa_cidade', 'Prisão / Cadeia', 'Prison', '⛓️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'oscillate', face: 'negation',
      hsPt: 'Mãos com dedos abertos cruzando em grades', hsEn: 'Open hands crossing like prison bars'
    }),
    s('CARRO', 'veiculos', 'Carro', 'Car', '🚗', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'oscillate', face: 'happy',
      hsPt: "Com as duas mãos vazias em S, simule segurar e girar um volante.", hsEn: "With both empty hands in S shapes, mime holding and turning a steering wheel."
    }),
    s('TREM_TRANSPORTE', 'veiculos', 'Trem', 'Train', '🚆', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'oscillate', face: 'happy',
      hsPt: 'Dedos deslizando em vai-e-vem sobre o trilho', hsEn: 'Fingers gliding back and forth on train track'
    }),
    s('NAVIO', 'veiculos', 'Navio', 'Ship', '🚢', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'arc', face: 'happy',
      hsPt: 'Mãos unidas em proa balançando sobre ondas', hsEn: 'Hands joined like ship bow riding waves'
    }),
    s('HELICOPTERO', 'veiculos', 'Helicóptero', 'Helicopter', '🚁', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'circle', face: 'happy',
      hsPt: 'Mão aberta girando como hélice sobre o indicador', hsEn: 'Open hand spinning like rotor over index'
    }),
    s('VAN', 'veiculos', 'Van / Kombi', 'Van', '🚐', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'slide', face: 'happy',
      hsPt: 'Mão abrindo porta lateral corrediça para trás', hsEn: 'Hand sliding van side door backward'
    }),
    s('UBER', 'veiculos', 'Carro de aplicativo (Uber)', 'Rideshare', '📱', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'push', face: 'happy',
      hsPt: 'Mão chamando carro pelo celular no volante', hsEn: 'Hands calling rideshare car at steering wheel'
    }),
    s('PATINETE', 'veiculos', 'Patinete', 'Scooter', '🛴', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'push', face: 'happy',
      hsPt: "Com as mãos vazias, simule segurar um guidão e impulsione as mãos à frente.", hsEn: "With empty hands, mime holding handlebars and move the hands forward."
    }),
    s('SKATE', 'veiculos', 'Skate', 'Skateboard', '🛹', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Dois dedos de pé sobre a palma inclinando em curvas', hsEn: 'Two fingers standing on palm curving like skate'
    }),
    s('CANOA', 'veiculos', 'Canoa / Caiaque', 'Canoe / Kayak', '🛶', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'oscillate',
      hsPt: "Com as mãos vazias, simule remar alternadamente dos dois lados do corpo.", hsEn: "With empty hands, mime paddling alternately on both sides of the body."
    }),
    s('SUBMARINO', 'veiculos', 'Submarino', 'Submarine', '🚤', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'down',
      hsPt: 'Polegar em periscópio mergulhando sob a outra mão', hsEn: 'Thumb periscope diving beneath flat left hand'
    }),
    s('FOGUETE', 'veiculos', 'Foguete', 'Rocket', '🚀', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: 'Mão em R decolando rápido vertical para o alto', hsEn: 'R-hand launching straight upward like rocket'
    }),
    s('TELEFERICO', 'veiculos', 'Teleférico', 'Cable car', '🚡', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'up', face: 'happy',
      hsPt: 'Mão pendurada deslizando em cabo diagonal acima', hsEn: 'Closed hand gliding diagonally up cable'
    }),
    s('TURISMO', 'natureza_viagem', 'Turismo / Turista', 'Tourism / Tourist', '📸', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'face', motion: 'circle', face: 'happy',
      hsPt: 'Mão em T girando perto dos olhos observando ao redor', hsEn: 'T-hand circling near eyes sightseeing'
    }),
    s('MALA', 'natureza_viagem', 'Mala', 'Suitcase', '🧳', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'up',
      hsPt: "Com a mão vazia em S ao lado do corpo, simule levantar a alça de uma mala.", hsEn: "With an empty S-shaped hand beside the body, mime lifting a suitcase handle."
    }),
    s('MAPA', 'natureza_viagem', 'Mapa', 'Map', '🗺️', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'open',
      hsPt: 'Mãos em L abrindo folha larga horizontal', hsEn: 'L-hands unfolding wide horizontal map'
    }),
    s('PASSAGEM', 'natureza_viagem', 'Passagem / Bilhete', 'Ticket', '🎫', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Mão em V picotando bilhete sobre a palma esquerda', hsEn: 'V-hand punching ticket over left palm'
    }),
    s('GUIA_TURISTICO', 'natureza_viagem', 'Guia turístico', 'Tour guide', '🧭', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'arc', face: 'happy',
      hsPt: 'Mão conduzindo grupo mostrando pontos turísticos', hsEn: 'Hand pointing and guiding tourists ahead'
    }),
    s('PASSEIO', 'natureza_viagem', 'Passeio / Excursão', 'Tour / Outing', '🚶', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'oscillate', face: 'happy',
      hsPt: 'Mãos em P balançando em caminhada leve', hsEn: 'Hands swinging gently in relaxed stroll'
    }),
    s('POUSADA', 'natureza_viagem', 'Pousada', 'Inn / Guesthouse', '🏡', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'close', face: 'happy',
      hsPt: 'Mãos formando telhado acolhedor de casa pequena', hsEn: 'Hands forming cozy small guesthouse roof'
    }),
    s('CAMERA', 'natureza_viagem', 'Câmera fotográfica', 'Camera', '📷', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'face', motion: 'tap', face: 'happy',
      hsPt: "Com as mãos vazias, simule apoiar uma câmera e pressionar um botão com o indicador.", hsEn: "With empty hands, mime supporting a camera and pressing a button with the index."
    }),
    s('ILHA', 'natureza_viagem', 'Ilha', 'Island', '🏝️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'circle', face: 'happy',
      hsPt: 'Indicador circulando punho fechado como água ao redor', hsEn: 'Index circling closed fist like water around island'
    }),
    s('TRILHA', 'natureza_viagem', 'Trilha', 'Trail / Hike', '🥾', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'slide', face: 'happy',
      hsPt: 'Dois dedos caminhando em zigue-zague sobre a palma', hsEn: 'Two fingers hiking zigzag trail across palm'
    }),
    s('ESTRANGEIRO', 'natureza_viagem', 'Estrangeiro', 'Foreigner', '🌍', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'arc', face: 'happy',
      hsPt: 'Mão saindo da têmpora apontando para fora/longe', hsEn: 'Hand sweeping outward from temple for foreign'
    }),
    s('FRONTEIRA', 'natureza_viagem', 'Fronteira', 'Border', '🛂', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down',
      hsPt: 'Palmas paralelas descendo marcando linha divisória', hsEn: 'Parallel flat palms lowering along border line'
    }),
    s('TOSSE', 'saude', 'Tosse', 'Cough (symptom)', '😷', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'tap', face: 'negation',
      hsPt: 'Mão fechada batendo leve no peito em tosse', hsEn: 'Closed fist tapping chest lightly coughing'
    }),
    s('RESFRIADO', 'saude', 'Resfriado', 'Common cold', '🤧', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'face', motion: 'down', face: 'negation',
      hsPt: 'Dedos apertando suavemente a ponta do nariz', hsEn: 'Fingers pinching nose tip gently for cold'
    }),
    s('ASMA', 'saude', 'Asma', 'Asthma', '🫁', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'close', face: 'negation',
      hsPt: 'Mãos apertando região dos pulmões no peito', hsEn: 'Hands pressing chest lungs struggling to breathe'
    }),
    s('PNEUMONIA', 'saude', 'Pneumonia', 'Pneumonia', '🩺', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'oscillate', face: 'negation',
      hsPt: 'Mão em P tocando ambos os lados dos pulmões', hsEn: 'P-hand tapping both sides of chest lungs'
    }),
    s('DENGUE', 'saude', 'Dengue', 'Dengue', '🦟', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'arm', motion: 'tap', face: 'surprise',
      hsPt: 'Mão em pinça picando o braço como mosquito', hsEn: 'Pinching hand biting forearm like mosquito'
    }),
    s('CANCER_DOENCA', 'saude', 'Câncer', 'Cancer', '🎗️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'close', face: 'sad',
      hsPt: 'Mão em garra fechando sobre o dorso esquerdo', hsEn: 'Claw hand closing slowly over left hand'
    }),
    s('INFARTO', 'saude', 'Infarto', 'Heart attack', '💔', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'close', face: 'negation',
      hsPt: 'Mão em garra fechando junto ao peito, com expressão de dor.', hsEn: 'Claw-shaped hand closing near the chest, with a pained expression.'
    }),
    s('AVC', 'saude', 'AVC / Derrame', 'Stroke', '🧠', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'down', face: 'sad',
      hsPt: 'Mão tocando um lado da cabeça descendo pelo corpo', hsEn: 'Hand sliding down one side from head'
    }),
    s('DEPRESSAO', 'saude', 'Depressão', 'Depression', '😔', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down', face: 'sad',
      hsPt: 'Mãos espalmadas descendo pesadas pelo peito', hsEn: 'Flat palms lowering heavily down chest'
    }),
    s('ENJOO', 'saude', 'Enjoo / Náusea', 'Nausea', '🤢', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'circle', face: 'negation',
      hsPt: 'Mão em garra girando lenta na altura do estômago', hsEn: 'Claw hand circling slowly over stomach'
    }),
    s('DIARREIA', 'saude', 'Diarreia', 'Diarrhea', '😣', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down', face: 'negation',
      hsPt: 'Mão na barriga seguida de queda rápida dos dedos', hsEn: 'Hand on belly followed by fingers dropping fast'
    }),
    s('FRATURA', 'saude', 'Fratura / Quebrado', 'Fracture', '🦴', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'arm', motion: 'open', face: 'negation',
      hsPt: 'Mãos junto ao antebraço, marcando uma mudança de ângulo para representar uma fratura.', hsEn: 'Hands near the forearm, marking an angle change to represent a fracture.'
    }),
    s('DOR_BARRIGA', 'saude', 'Dor de barriga', 'Stomachache', '😣', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'oscillate', face: 'negation',
      hsPt: 'Mão em garra pressionando e vibrando no abdômen', hsEn: 'Claw hand pressing and shaking at abdomen'
    }),
    s('DOR_GARGANTA', 'saude', 'Dor de garganta', 'Sore throat', '🤒', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'neck', motion: 'tap', face: 'negation',
      hsPt: 'Mão junto à parte frontal do pescoço, indicando dor na garganta.', hsEn: 'Hand near the front of the neck, indicating a sore throat.'
    }),
    s('DOR_OUVIDO', 'saude', 'Dor de ouvido', 'Earache', '👂', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'oscillate', face: 'negation',
      hsPt: 'Mão em garra vibrando perto da orelha afetada', hsEn: 'Claw hand vibrating near aching ear'
    }),
    s('DOR_DENTE', 'saude', 'Dor de dente', 'Toothache', '🦷', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'cheek', motion: 'oscillate', face: 'negation',
      hsPt: 'Indicador vibrando perto do dente e bochecha', hsEn: 'Index vibrating near aching tooth and cheek'
    }),
    s('PRESSAO_BAIXA', 'saude', 'Pressão baixa', 'Low blood pressure', '🩺', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'arm', motion: 'down', face: 'sad',
      hsPt: 'Mão no braço seguida de palma descendo fraca', hsEn: 'Hand on arm followed by palm dropping weakly'
    }),
    s('GRAVIDA', 'saude', 'Grávida', 'Pregnant', '🤰', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'arc', face: 'happy',
      hsPt: 'Mãos acariciando em arco a barriga arredondada', hsEn: 'Hands cradling pregnant belly in gentle arc'
    }),
    s('CURATIVO', 'saude', 'Curativo / Band-aid', 'Bandage', '🩹', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'arm', motion: 'tap', face: 'happy',
      hsPt: 'Dois dedos aplicando tira cruzada no braço', hsEn: 'Two fingers applying bandage strip on forearm'
    }),
    s('INJECAO', 'saude', 'Injeção / Seringa', 'Injection', '💉', {
      f: ['ext', 'ext', 'ext', 'curled', 'curled'], loc: 'arm', motion: 'push', face: 'negation',
      hsPt: 'Mão em seringa pressionando êmbolo perto do braço', hsEn: 'Hand pressing syringe plunger near upper arm'
    }),
    s('RECEITA_MEDICA', 'saude', 'Receita médica', 'Prescription', '📝', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'slide',
      hsPt: 'Mão escrevendo rápido com carimbo médico', hsEn: 'Hand writing medical prescription on palm'
    }),
    s('ATESTADO', 'saude', 'Atestado', 'Medical certificate', '📄', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'down',
      hsPt: 'Sinal de médico seguido de folha carimbada', hsEn: 'Doctor sign followed by stamped certificate'
    }),
    s('SUS', 'saude', 'SUS (Saúde Pública)', 'Public health (SUS)', '🏥', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'slide', face: 'happy',
      hsPt: 'Mão realizando S-U-S claro diante do peito', hsEn: 'Hand signing S-U-S clearly before chest'
    }),
    s('PRONTO_SOCORRO', 'saude', 'Pronto-socorro', 'Emergency room', '🚨', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'push', face: 'surprise',
      hsPt: 'Sinal de saúde combinado com gesto urgente', hsEn: 'Health cross combined with urgent gesture'
    }),
    s('RAIO_X', 'saude', 'Raio-X', 'X-ray', '🩻', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'up',
      hsPt: 'Mãos cruzadas diante do peito como radiografia', hsEn: 'Hands crossed over chest like X-ray plate'
    }),
    s('ULTRASSOM', 'saude', 'Ultrassom', 'Ultrasound', '🩺', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Mão deslizando em círculos suaves sobre o abdômen', hsEn: 'Hand gliding in gentle circles on abdomen'
    }),
    s('TERMOMETRO', 'saude', 'Termômetro', 'Thermometer', '🌡️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'arm', motion: 'up',
      hsPt: 'Indicador colocado sob a axila medindo febre', hsEn: 'Index placed under arm checking temperature'
    }),
    s('COMPRIMIDO', 'saude', 'Comprimido', 'Pill / Tablet', '💊', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'tap', face: 'happy',
      hsPt: 'Pinça levando pílula pequena à boca', hsEn: 'Pinching fingers taking pill to mouth'
    }),
    s('XAROPE', 'saude', 'Xarope', 'Syrup', '🥄', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'arc', face: 'happy',
      hsPt: 'Mão levando colher cheia até a boca', hsEn: 'Hand bringing spoonful of syrup to mouth'
    }),
    s('POMADA', 'saude', 'Pomada', 'Ointment', '🧴', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'arm', motion: 'circle', face: 'happy',
      hsPt: 'Indicador espalhando creme em círculos no braço', hsEn: 'Index spreading cream circles on forearm'
    }),
    s('FISIOTERAPIA', 'saude', 'Fisioterapia', 'Physical therapy', '🦿', {
      "f": [
        "bent",
        "bent",
        "bent",
        "bent",
        "bent"
      ],
      "loc": "arm",
      "motion": "slide",
      "face": "neutral",
      "hsPt": "Mão ativa curva/aplanada sobre o antebraço passivo",
      "hsEn": "Active hand curved/flattened above the passive forearm",
      "locPt": "Parte superior do antebraço passivo",
      "locEn": "Upper side of the passive forearm",
      "movPt": "Mover a mão ativa sobre o antebraço passivo, mantendo contato",
      "movEn": "Move the active hand over the passive forearm while keeping contact",
      "oriPt": "Palma ativa voltada para o antebraço",
      "oriEn": "Active palm toward the forearm",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme INES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES; the text describes the sequence and the image shows a key frame.",
      "palm": "down",
      "assessmentLimited": true
    }),
    s('FONOAUDIOLOGO', 'saude', 'Fonoaudiólogo', 'Speech therapist', '🗣️', {
      "f": [
        "bent",
        "bent",
        "bent",
        "bent",
        "bent"
      ],
      "loc": "face",
      "motion": "tap",
      "face": "neutral",
      "hsPt": "Duas mãos curvas, dedos dobrados e entreabertos",
      "hsEn": "Both hands curved, fingers bent and slightly apart",
      "locPt": "Junto às duas orelhas",
      "locEn": "Near both ears",
      "movPt": "Aproximar ou tocar repetidamente as orelhas com as mãos curvas",
      "movEn": "Bring the curved hands toward or repeatedly touch the ears",
      "oriPt": "Palmas voltadas para as orelhas",
      "oriEn": "Palms facing the ears",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme INES e UFC, p.268; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES and UFC, p.268; the text describes the sequence and the image shows a key frame.",
      "palm": "in",
      "assessmentLimited": true
    }),
    s('NUTRICIONISTA', 'saude', 'Nutricionista', 'Nutritionist', '🥗', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Mão em N combinada com alimentação saudável', hsEn: 'N-hand combined with healthy nutrition'
    }),
    s('PSIQUIATRA', 'saude', 'Psiquiatra', 'Psychiatrist', '🧠', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'forehead', motion: 'tap',
      hsPt: 'Mão em P batendo na têmpora com sinal médico', hsEn: 'P-hand tapping temple with doctor sign'
    }),
    s('PEDIATRA', 'saude', 'Pediatra', 'Pediatrician', '👶', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Sinal de médico combinado com criança', hsEn: 'Doctor sign combined with child height'
    }),
    s('OFTALMOLOGISTA', 'saude', 'Oftalmologista', 'Ophthalmologist', '👁️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'tap',
      hsPt: 'Indicador apontando olhos com sinal de médico', hsEn: 'Index pointing to eyes with doctor sign'
    }),
    s('CEGO', 'inclusao_direitos', 'Cego / Deficiência visual', 'Blind', '🦯', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'face', motion: 'down',
      hsPt: 'Indicador e médio dobrados descendo nos olhos', hsEn: 'Bent index and middle lowering before eyes'
    }),
    s('BAIXA_VISAO', 'inclusao_direitos', 'Baixa visão', 'Low vision', '👓', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'close',
      hsPt: 'Mão em concha aproximando-se perto dos olhos', hsEn: 'Cupped hand moving close near eyes'
    }),
    s('BRAILLE', 'inclusao_direitos', 'Braille', 'Braille', '⠃', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide', face: 'happy',
      hsPt: 'Pontas dos dedos lendo pontos em relevo na palma', hsEn: 'Fingertips reading raised Braille dots on palm'
    }),
    s('AUDIODESCRICAO', 'inclusao_direitos', 'Audiodescrição', 'Audio description', '🎧', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'open', face: 'happy',
      hsPt: 'Mão na orelha combinada com mãos descrevendo cena', hsEn: 'Hand at ear combined with hands describing scene'
    }),
    s('CAO_GUIA', 'inclusao_direitos', 'Cão-guia', 'Guide dog', '🦮', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'push', face: 'happy',
      hsPt: "Faça o sinal de CACHORRO; depois, com a mão vazia, simule segurar um arreio.", hsEn: "Make the DOG sign; then use an empty hand to mime holding a harness."
    }),
    s('PISO_TATIL', 'inclusao_direitos', 'Piso tátil', 'Tactile paving', '🟨', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'slide',
      hsPt: 'Dois dedos caminhando sobre relevos na palma', hsEn: 'Two fingers walking over tactile dots on palm'
    }),
    s('AUTISMO', 'inclusao_direitos', 'Autismo (TEA)', 'Autism', '♾️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], spread: true, loc: 'chest', motion: 'flutter', assessmentLimited: true,
      hsPt: 'Duas mãos abertas, dedos separados e levemente flexionados, nas laterais da parte superior do tronco.',
      hsEn: 'Both hands open, fingers spread and slightly bent, beside the upper torso.',
      movPt: 'Tamborilar os dedos nas duas mãos, sem fechar os punhos.',
      movEn: 'Drum the fingers of both hands without closing the fists.',
      locPt: 'Nas laterais do tronco, próximo à altura dos ombros.',
      locEn: 'Beside the torso, near shoulder height.',
      oriPt: 'Palmas oblíquas para a frente, conforme a referência.',
      oriEn: 'Palms angled forward, as in the reference.',
      regPt: 'Variante ilustrada na Gramática da Libras, volume 1 (UFSC), figura 12, p. 139. Há variação de uso; confirme com a comunidade surda local.',
      regEn: 'Variant illustrated in Gramática da Libras, volume 1 (UFSC), figure 12, p. 139. Usage varies; confirm with the local Deaf community.'
    }),
    s('SINDROME_DOWN', 'inclusao_direitos', 'Síndrome de Down', 'Down syndrome', '💛', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'up', face: 'happy',
      hsPt: 'Indicadores tocando cantos dos olhos para cima', hsEn: 'Index fingers touching outer eye corners'
    }),
    s('SURDOCEGO', 'inclusao_direitos', 'Surdocego', 'Deafblind', '🤝', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'down',
      hsPt: 'Sinal de surdo combinado com sinal de cego', hsEn: 'Deaf sign combined with blind sign'
    }),
    s('TDAH', 'inclusao_direitos', 'TDAH', 'ADHD', '⚡', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'oscillate', face: 'happy',
      hsPt: 'Indicadores alternando atenção rápida na cabeça', hsEn: 'Index fingers darting attention around head'
    }),
    s('DEFICIENCIA_FISICA', 'inclusao_direitos', 'Deficiência física', 'Physical disability', '♿', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'arc',
      hsPt: 'Sinal de deficiência combinado com cadeira/apoio', hsEn: 'Disability D-sign with mobility gesture'
    }),
    s('DEFICIENCIA_INTELECTUAL', 'inclusao_direitos', 'Deficiência intelectual', 'Intellectual disability', '💙', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'tap',
      hsPt: 'Mão em D tocando a têmpora com respeito', hsEn: 'D-hand tapping temple respectfully'
    }),
    s('APARELHO_AUDITIVO', 'inclusao_direitos', 'Aparelho auditivo', 'Hearing aid', '🦻', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'arc', face: 'happy',
      hsPt: 'Indicador contornando por trás da orelha', hsEn: 'Index tracing hearing aid curve behind ear'
    }),
    s('IMPLANTE_COCLEAR', 'inclusao_direitos', 'Implante coclear', 'Cochlear implant', '🦻', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'face', motion: 'tap', face: 'happy',
      hsPt: 'Pinça encaixando disco redondo atrás da orelha', hsEn: 'Pinch placing round coil behind ear'
    }),
    s('LEGENDA', 'inclusao_direitos', 'Legenda (CC)', 'Subtitles / Captions', '💬', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'slide',
      hsPt: 'Indicadores deslizando em linha de legenda abaixo', hsEn: 'Index fingers sliding horizontally like captions'
    }),
    s('BILINGUISMO', 'inclusao_direitos', 'Bilinguismo', 'Bilingualism', '🤟', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'push', face: 'happy',
      hsPt: 'Duas mãos em V indicando duas línguas paralelas', hsEn: 'Both V-hands showing two parallel languages'
    }),
    s('INES', 'inclusao_direitos', 'INES', 'INES (National Institute)', '🏛️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'slide', face: 'happy',
      hsPt: 'Sinal institucional histórico do INES no peito', hsEn: 'Historical institutional INES sign at chest'
    }),
    s('GUIA_INTERPRETE', 'inclusao_direitos', 'Guia-intérprete', 'Deafblind interpreter', '🤲', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Mãos sinalizando diretamente na palma (Libras tátil)', hsEn: 'Hands signing directly onto open left palm'
    }),
    s('RAMPA', 'inclusao_direitos', 'Rampa', 'Ramp', '♿', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'up', face: 'happy',
      hsPt: 'Mão plana subindo em plano inclinado suave', hsEn: 'Flat hand rising up smooth ramp incline'
    }),
    s('ELEVADOR', 'inclusao_direitos', 'Elevador', 'Elevator', '🛗', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'up', face: 'happy',
      hsPt: 'Mão em E subindo e descendo verticalmente', hsEn: 'E-hand moving vertically up and down'
    }),
    s('PRIORIDADE', 'inclusao_direitos', 'Prioridade / Preferencial', 'Priority', '⭐', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'push',
      hsPt: 'Mão em P avançando diretamente à frente', hsEn: 'P-hand advancing directly to the front'
    }),
    s('PRECONCEITO', 'inclusao_direitos', 'Preconceito', 'Prejudice', '🚫', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'face', motion: 'open', face: 'negation',
      hsPt: 'Mãos fechadas bloqueando a visão em julgamento', hsEn: 'Closed fists blocking eyes for prejudice'
    }),
    s('EMPATIA', 'inclusao_direitos', 'Empatia', 'Empathy', '💗', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'arc', face: 'happy',
      hsPt: 'Mãos abertas saindo do coração em arco acolhedor', hsEn: 'Open hands sweeping warmly from heart'
    }),
    s('IGUALDADE', 'inclusao_direitos', 'Igualdade', 'Equality', '⚖️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'close', face: 'happy',
      hsPt: 'Indicadores paralelos alinhados na mesma altura', hsEn: 'Parallel index fingers aligned at equal level'
    }),
    s('PARTO', 'saude', 'Parto / Dar à luz', 'Childbirth', '👶', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open', face: 'happy',
      hsPt: 'Mãos abertas saindo em gesto acolhedor de receber', hsEn: 'Open hands sweeping forward welcoming newborn'
    }),
    s('AMAMENTAR', 'saude', 'Amamentar', 'Breastfeed', '🤱', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'oscillate', face: 'happy',
      hsPt: 'Braços cruzados balançando suaves diante do peito', hsEn: 'Crossed arms cradling gently before chest'
    }),
    s('UTI', 'saude', 'UTI', 'ICU', '🏥', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'arm', motion: 'tap', face: 'negation',
      hsPt: 'Mão direita tocando o pulso esquerdo em cuidado urgente', hsEn: 'Right hand tapping left wrist in urgent care'
    }),
    s('PLANO_SAUDE', 'saude', 'Plano de saúde', 'Health insurance', '💳', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'arc', face: 'happy',
      hsPt: 'Dedos desenhando retângulo pequeno diante do peito', hsEn: 'Fingers outlining small card rectangle at chest'
    }),
    s('CARDIOLOGISTA', 'saude', 'Cardiologista', 'Cardiologist', '🫀', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'tap',
      hsPt: 'Mão tocando coração seguida de sinal de médico', hsEn: 'Hand tapping heart followed by doctor pulse sign'
    }),
    s('VITAMINA', 'saude', 'Vitamina', 'Vitamin', '💪', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chin', motion: 'up', face: 'happy',
      hsPt: 'Mão em V nos lábios seguida de força no braço', hsEn: 'V-hand at lips followed by strong arm flex'
    }),
    s('FENEIS', 'inclusao_direitos', 'FENEIS', 'FENEIS', '🏛️', {
      "f": [
        "bent",
        "bent",
        "ext",
        "ext",
        "ext"
      ],
      "loc": "chest",
      "motion": "oscillate",
      "face": "neutral",
      "hsPt": "Na aproximação, duas mãos com círculos entre as pontas do polegar e indicador e três dedos estendidos; depois os círculos são ligados como elos",
      "hsEn": "During approach, both hands form circles between thumb and index tips with three fingers extended; the circles are then linked like chain links",
      "locPt": "À frente do peito",
      "locEn": "In front of the chest",
      "movPt": "Aproximar as mãos, ligar os círculos e fazer pequeno movimento mantendo o enlace; a imagem mostra apenas a aproximação, sem contato entre as mãos",
      "movEn": "Bring the hands closer, link the circles and make a small movement while keeping them linked; the image shows only the approach, without contact between hands",
      "oriPt": "Na imagem, palmas para a frente; uma mão gira lateralmente ao fazer o enlace",
      "oriEn": "In the image, palms face forward; one hand turns sideways when forming the linkage",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante conforme IFRS, campus Alvorada. A imagem mostra a etapa preparatória de aproximação; consulte a sequência em vídeo para o enlace.",
      "regEn": "Variant follows IFRS, Alvorada campus. The image shows the preparatory approach stage; consult the video sequence for the linkage.",
      "palm": "front",
      "assessmentLimited": true
    }),
    s('DIA_LIBRAS', 'inclusao_direitos', 'Dia da Libras (24/04)', 'Libras Day', '🤟', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Sinal de dia combinado com mãos girando em Libras', hsEn: 'Day sign combined with hands circling for Libras'
    }),
    s('DIA_SURDOS', 'inclusao_direitos', 'Dia dos Surdos (26/09)', 'Deaf Day', '💙', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'arc', face: 'happy',
      hsPt: 'Sinal de dia combinado com sinal de surdo', hsEn: 'Day sign combined with Deaf sign ear to mouth'
    }),
    s('SETEMBRO_AZUL', 'inclusao_direitos', 'Setembro Azul', 'Blue September', '💙', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'up', face: 'happy',
      hsPt: 'Mão direita deslizando sobre a palma em destaque azul', hsEn: 'Open hand gliding over palm in Blue September'
    }),
    s('ESCOLA_BILINGUE', 'inclusao_direitos', 'Escola bilíngue', 'Bilingual school', '🏫', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'oscillate', face: 'happy',
      hsPt: 'Duas mãos erguidas em V paralelo diante do peito', hsEn: 'Both hands raised in parallel V before chest'
    }),
    s('SINALIZACAO', 'inclusao_direitos', 'Sinalização', 'Signage / Signing', '🙌', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'oscillate', face: 'happy',
      hsPt: 'Duas mãos alternando movimentos fluidos de Libras', hsEn: 'Both hands alternating fluid signing motion'
    }),
    s('MATEMATICA', 'educacao_acao', 'Matemática', 'Mathematics', '➗', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'circle',
      hsPt: 'Mão em M girando sobre a palma esquerda aberta', hsEn: 'M-hand circling over open left palm'
    }),
    s('GEOGRAFIA', 'educacao_acao', 'Geografia', 'Geography', '🌍', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'circle',
      hsPt: 'Mãos em G desenhando globo terrestre no centro', hsEn: 'G-hands outlining round Earth globe at chest'
    }),
    s('HISTORIA', 'educacao_acao', 'História', 'History', '📜', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'arc',
      hsPt: 'Mão em H girando para trás sobre o ombro', hsEn: 'H-hand sweeping backward over shoulder'
    }),
    s('CIENCIAS', 'educacao_acao', 'Ciências', 'Science', '🧪', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'oscillate',
      hsPt: 'Mãos em C alternando movimento de tubos de ensaio', hsEn: 'C-hands alternating pouring test tubes'
    }),
    s('BIOLOGIA', 'educacao_acao', 'Biologia', 'Biology', '🧬', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Mão em B repetindo círculo diante do peito', hsEn: 'B-hand circling gently before chest'
    }),
    s('FISICA', 'educacao_acao', 'Física', 'Physics', '⚛️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'tap',
      hsPt: 'Indicadores chocando em movimento de energia', hsEn: 'Index fingers colliding in energy impact'
    }),
    s('QUIMICA', 'educacao_acao', 'Química', 'Chemistry', '⚗️', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'oscillate',
      hsPt: 'Mãos em Q alternando mistura de líquidos', hsEn: 'Q-hands alternating mixing lab liquids'
    }),
    s('ARTES', 'educacao_acao', 'Artes', 'Arts', '🎨', {
      f: ['curled', 'curled', 'curled', 'curled', 'ext'], motion: 'slide', face: 'happy',
      hsPt: 'Dedo mínimo desenhando ondas livres na palma', hsEn: 'Pinky tracing wavy brush strokes on palm'
    }),
    s('EDUCACAO_FISICA', 'educacao_acao', 'Educação Física', 'Physical Education', '🏃', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'oscillate', face: 'happy',
      hsPt: 'Mãos alternando movimento esportivo nos braços', hsEn: 'Hands alternating athletic exercise motion'
    }),
    s('FILOSOFIA', 'educacao_acao', 'Filosofia', 'Philosophy', '🦉', {
      "f": [
        "bent",
        "ext",
        "ext",
        "ext",
        "ext"
      ],
      "loc": "forehead",
      "motion": "oscillate",
      "hsPt": "Indicador, médio, anular e mínimo estendidos e separados; polegar dobrado sobre a palma, conforme CM58",
      "hsEn": "Index, middle, ring and pinky extended and spread; thumb folded across the palm, following CM58",
      "locPt": "Lateral da testa",
      "locEn": "Side of the forehead",
      "movPt": "Aproximar e afastar a mão da testa em movimentos curtos",
      "movEn": "Move the hand toward and away from the forehead in short movements",
      "oriPt": "Palma voltada para a frente, oblíqua à testa",
      "oriEn": "Palm facing forward, oblique to the forehead",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme INES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES; the text describes the sequence and the image shows a key frame.",
      "palm": "front",
      "face": "neutral",
      "assessmentLimited": true
    }),
    s('SOCIOLOGIA', 'educacao_acao', 'Sociologia', 'Sociology', '👥', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'circle',
      hsPt: 'Mão em S desenhando círculo de sociedade', hsEn: 'S-hand tracing circle of society at chest'
    }),
    s('LITERATURA', 'educacao_acao', 'Literatura', 'Literature', '📖', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'slide', face: 'happy',
      hsPt: 'Mão em L deslizando sobre a palma em livro', hsEn: 'L-hand sliding across open book palm'
    }),
    s('LAPIS', 'escola', 'Lápis', 'Pencil', '✏️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'down',
      hsPt: 'Indicador nos lábios escrevendo na palma esquerda', hsEn: 'Index from lips writing onto left palm'
    }),
    s('BORRACHA', 'escola', 'Borracha', 'Eraser', '🧽', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'oscillate',
      hsPt: 'Mão fechada esfregando em vai-e-vem na palma', hsEn: 'Closed hand rubbing back and forth erasing'
    }),
    s('APONTADOR', 'escola', 'Apontador', 'Sharpener', '✏️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'circle', face: 'happy',
      hsPt: 'Indicador esquerdo girando dentro da mão em C', hsEn: 'Left index twisting inside right C-hand'
    }),
    s('REGUA', 'escola', 'Régua', 'Ruler', '📏', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'straight',
      hsPt: 'Indicador riscando linha reta ao longo da palma', hsEn: 'Index drawing straight line along flat hand'
    }),
    s('TESOURA', 'escola', 'Tesoura', 'Scissors', '✂️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'oscillate',
      hsPt: 'Indicador e médio abrindo e fechando em corte', hsEn: 'Index and middle snipping like scissors'
    }),
    s('COLA', 'escola', 'Cola', 'Glue', '🧴', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Mão pingando cola e unindo na palma esquerda', hsEn: 'Hand squeezing glue onto left palm'
    }),
    s('LAPIS_DE_COR', 'escola', 'Lápis de cor', 'Colored pencil', '🖍️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'oscillate', face: 'happy',
      hsPt: 'Sinal de lápis combinado com cor no queixo', hsEn: 'Pencil sign combined with color flutter'
    }),
    s('CANETINHA', 'escola', 'Canetinha', 'Marker pen', '🖊️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Mão tirando tampa e colorindo traços largos', hsEn: 'Hand uncapping marker and drawing broad strokes'
    }),
    s('GIZ_DE_CERA', 'escola', 'Giz de cera', 'Crayon', '🖍️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'oscillate', face: 'happy',
      hsPt: "Com a mão vazia, simule apoiar um giz de cera curto e fazer traços para colorir.", hsEn: "With an empty hand, mime holding a short crayon and making coloring strokes."
    }),
    s('PINCEL', 'escola', 'Pincel', 'Paintbrush', '🖌️', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'slide', face: 'happy',
      hsPt: 'Mão deslizando pinceladas suaves no ar', hsEn: 'Hand sweeping soft paintbrush strokes'
    }),
    s('ESTOJO', 'escola', 'Estojo', 'Pencil case', '🎒', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'slide', face: 'happy',
      hsPt: 'Mão puxando zíper horizontal abrindo estojo', hsEn: 'Hand zipping open horizontal pencil case'
    }),
    s('AGENDA', 'escola', 'Agenda', 'Planner / Agenda', '📔', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'tap', face: 'happy',
      hsPt: 'Mãos abrindo caderninho anotando compromissos', hsEn: 'Hands opening planner and jotting notes'
    }),
    s('LOUSA', 'escola', 'Quadro / Lousa', 'Blackboard', '🟩', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open', face: 'happy',
      hsPt: 'Mãos desenhando retângulo largo de quadro à frente', hsEn: 'Hands outlining wide wall blackboard'
    }),
    s('GIZ', 'escola', 'Giz', 'Chalk', '✏️', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'slide',
      hsPt: 'Dedos escrevendo no alto da lousa imaginária', hsEn: 'Fingers writing high on imaginary board'
    }),
    s('CALCULADORA', 'escola', 'Calculadora', 'Calculator', '🧮', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'tap',
      hsPt: 'Dedos digitando teclas rápidas sobre a palma', hsEn: 'Fingers tapping calculator keys on palm'
    }),
    s('DICIONARIO', 'escola', 'Dicionário', 'Dictionary', '📚', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'down',
      hsPt: 'Mãos abrindo livro grosso procurando palavras', hsEn: 'Hands opening thick book scanning words down'
    }),
    s('GRAMPEADOR', 'escola', 'Grampeador', 'Stapler', '📎', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down',
      hsPt: 'Mão batendo firme grampeando sobre a esquerda', hsEn: 'Hand pressing down stapling onto left hand'
    }),
    s('REDACAO', 'escola', 'Redação', 'Essay', '📝', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'slide',
      hsPt: 'Mão escrevendo linhas seguidas na palma esquerda', hsEn: 'Hand writing organized essay lines on palm'
    }),
    s('ARQUITETO', 'profissoes', 'Arquiteto', 'Architect', '📐', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Mão em A desenhando planta e projeto', hsEn: 'A-hand drafting architectural plan on palm'
    }),
    s('VETERINARIO', 'profissoes', 'Veterinário', 'Veterinarian', '🐾', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'arm', motion: 'tap', face: 'happy',
      hsPt: 'Mão em V combinada com cuidado médico animal', hsEn: 'V-hand combined with animal medical care'
    }),
    s('FARMACEUTICO', 'profissoes', 'Farmacêutico', 'Pharmacist', '💊', {
      "f": [
        "curled",
        "curled",
        "curled",
        "curled",
        "curled"
      ],
      "motion": "circle",
      "hsPt": "Mão ativa fechada vertical sobre palma passiva aberta e horizontal",
      "hsEn": "Active hand closed vertically above the open horizontal passive palm",
      "locPt": "À frente do peito",
      "locEn": "In front of the chest",
      "movPt": "Após a marca de pessoa da referência, girar a mão fechada sobre a palma passiva como pilão; a imagem mostra esta etapa",
      "movEn": "After the reference’s person marker, rotate the closed hand above the passive palm as a pestle; the image shows this stage",
      "oriPt": "Palma passiva para cima; mão ativa vertical",
      "oriEn": "Passive palm upward; active hand vertical",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme FarmaLibras, CFF/UNIVASF, trecho SINAL-TERMO; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows FarmaLibras, CFF/UNIVASF, trecho SINAL-TERMO; the text describes the sequence and the image shows a key frame.",
      "loc": "chest",
      "palm": "down",
      "face": "neutral",
      "assessmentLimited": true
    }),
    s('CONTADOR', 'profissoes', 'Contador', 'Accountant', '📊', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'tap',
      hsPt: 'Dedos contando valores e digitando planilha', hsEn: 'Fingers counting figures in spreadsheet'
    }),
    s('ADMINISTRADOR', 'profissoes', 'Administrador', 'Administrator', '💼', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'oscillate',
      hsPt: 'Mãos em A dirigindo processos à frente', hsEn: 'A-hands managing processes ahead'
    }),
    s('ECONOMISTA', 'profissoes', 'Economista', 'Economist', '📈', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'arc',
      hsPt: 'Mão em E com gráfico financeiro em curva', hsEn: 'E-hand tracing financial chart curve'
    }),
    s('DESIGNER', 'profissoes', 'Designer', 'Designer', '🎨', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Mão em D desenhando traços criativos modernos', hsEn: 'D-hand drawing sleek design curve'
    }),
    s('FOTOGRAFO', 'profissoes', 'Fotógrafo', 'Photographer', '📷', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'face', motion: 'tap', face: 'happy',
      hsPt: 'Indicador clicando câmera seguido de pessoa', hsEn: 'Index clicking shutter followed by person'
    }),
    s('ARTISTA', 'profissoes', 'Artista', 'Artist', '🎭', {
      f: ['curled', 'curled', 'curled', 'curled', 'ext'], loc: 'chest', motion: 'up', face: 'happy',
      hsPt: 'Dedo mínimo desenhando no ar com beleza', hsEn: 'Pinky sketching artistically upward'
    }),
    s('MUSICO', 'profissoes', 'Músico', 'Musician', '🎵', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'oscillate', face: 'happy',
      hsPt: 'Mão regendo ritmo musical no ar', hsEn: 'Hand conducting musical rhythm gently'
    }),
    s('ATOR', 'profissoes', 'Ator / Atriz', 'Actor / Actress', '🎭', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Mãos em A alternando movimentos teatrais', hsEn: 'A-hands alternating theatrical motion'
    }),
    s('ESCRITOR', 'profissoes', 'Escritor', 'Writer', '✍️', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'slide', face: 'happy',
      hsPt: 'Mão escrevendo continuamente com fluidez', hsEn: 'Hand writing fluidly across left palm'
    }),
    s('CIENTISTA', 'profissoes', 'Cientista', 'Scientist', '🔬', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'oscillate',
      hsPt: "Com as mãos vazias, simule inclinar tubos de ensaio alternadamente.", hsEn: "With empty hands, mime tilting test tubes alternately."
    }),
    s('ASTRONAUTA', 'profissoes', 'Astronauta', 'Astronaut', '🧑‍🚀', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'arc', face: 'happy',
      hsPt: 'Mãos colocando capacete redondo na cabeça', hsEn: 'Hands placing round astronaut helmet'
    }),
    s('PILOTO', 'profissoes', 'Piloto', 'Pilot', '✈️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'push',
      hsPt: "Com as mãos vazias diante do corpo, simule segurar o manche de um avião.", hsEn: "With empty hands in front of the body, mime holding an aircraft control yoke."
    }),
    s('ELETRICISTA', 'profissoes', 'Eletricista', 'Electrician', '⚡', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'tap',
      hsPt: 'Indicadores tocando em faísca elétrica', hsEn: 'Index fingers sparking like electricity'
    }),
    s('ENCANADOR', 'profissoes', 'Encanador', 'Plumber', '🔧', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'circle',
      hsPt: "Com as mãos vazias, mantenha uma mão em C e simule girar uma ferramenta com a outra.", hsEn: "With empty hands, hold one hand in a C shape and mime turning a tool with the other."
    }),
    s('PEDREIRO', 'profissoes', 'Pedreiro', 'Bricklayer', '🧱', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'arc', face: 'happy',
      hsPt: 'Mão assentando tijolos com colher de pedreiro', hsEn: 'Hand troweling mortar onto bricks'
    }),
    s('MARCENEIRO', 'profissoes', 'Marceneiro', 'Carpenter', '🪚', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'arm', motion: 'oscillate',
      hsPt: 'Mão em serrote cortando madeira em vai-e-vem', hsEn: 'Hand sawing wood back and forth on arm'
    }),
    s('JARDINEIRO', 'profissoes', 'Jardineiro', 'Gardener', '🌿', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Mãos podando flores e plantas com tesoura', hsEn: 'Hands trimming garden plants gently'
    }),
    s('PADEIRO', 'profissoes', 'Padeiro', 'Baker', '🥖', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'down', face: 'happy',
      hsPt: 'Duas mãos sovando massa de pão na mesa', hsEn: 'Both hands kneading bread dough firmly'
    }),
    s('ACOUGUEIRO', 'profissoes', 'Açougueiro', 'Butcher', '🥩', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down',
      hsPt: 'Mão fatiando peças sobre balcão esquerdo', hsEn: 'Hand slicing meat cuts onto left palm'
    }),
    s('CABELEIREIRO', 'profissoes', 'Cabeleireiro', 'Hairdresser', '💇', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'cheek', motion: 'oscillate', face: 'happy',
      hsPt: 'Dedos em tesoura cortando mechas perto do rosto', hsEn: 'Scissors fingers trimming hair near cheek'
    }),
    s('COSTUREIRO', 'profissoes', 'Costureiro', 'Tailor / Seamstress', '🪡', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'arc',
      hsPt: 'Pinça puxando agulha e linha em pontos', hsEn: 'Pinch stitching needle and thread'
    }),
    s('CARTEIRO', 'profissoes', 'Carteiro', 'Mail carrier', '📬', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'push', face: 'happy',
      hsPt: 'Mão selando e entregando carta para frente', hsEn: 'Hand stamping and delivering letter forward'
    }),
    s('PORTEIRO', 'profissoes', 'Porteiro', 'Doorman', '🚪', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Mão girando chave recebendo visitantes', hsEn: 'Hand turning key welcoming visitors'
    }),
    s('SEGURANCA', 'profissoes', 'Segurança', 'Security guard', '🛡️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'push', face: 'negation',
      hsPt: 'Postura alerta observando ambiente com firmeza', hsEn: 'Alert guard posture scanning surroundings'
    }),
    s('RECEPCIONISTA', 'profissoes', 'Recepcionista', 'Receptionist', '🛎️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'push', face: 'happy',
      hsPt: 'Mão cumprimentando e atendendo no balcão', hsEn: 'Hand greeting and assisting at desk'
    }),
    s('AGRICULTOR', 'profissoes', 'Agricultor', 'Farmer', '🌾', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Mão semeando sementes no solo da plantação', hsEn: 'Hand sowing seeds downward on farm'
    }),
    s('MILITAR', 'profissoes', 'Militar / Soldado', 'Soldier / Military', '🎖️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'tap',
      hsPt: 'Mão plana em continência firme na testa', hsEn: 'Flat hand saluting firmly at forehead'
    }),
    s('NOTEBOOK', 'tech_digital', 'Notebook / Laptop', 'Laptop', '💻', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'open', face: 'happy',
      hsPt: 'Palmas abrindo em L como tela articulada', hsEn: 'Palms hinging open like laptop screen'
    }),
    s('TECLADO', 'tech_digital', 'Teclado', 'Keyboard', '⌨️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'tap',
      hsPt: 'Dedos das duas mãos digitando em fileira', hsEn: 'Both hands typing keys along row'
    }),
    s('MOUSE', 'tech_digital', 'Mouse', 'Mouse (computer)', '🖱️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'tap',
      hsPt: 'Mão curvada clicando botão esquerdo do mouse', hsEn: 'Curved hand sliding and clicking mouse'
    }),
    s('MONITOR', 'tech_digital', 'Monitor / Tela', 'Monitor / Screen', '🖥️', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'open', face: 'happy',
      hsPt: 'Indicadores desenhando retângulo largo de tela', hsEn: 'Index fingers framing wide monitor screen'
    }),
    s('IMPRESSORA', 'tech_digital', 'Impressora', 'Printer', '🖨️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide',
      hsPt: 'Mão deslizando folhas impressas para frente', hsEn: 'Hand sliding printed sheet outward'
    }),
    s('FONE_OUVIDO', 'tech_digital', 'Fone de ouvido', 'Headphones', '🎧', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'close', face: 'happy',
      hsPt: 'Mãos em concha encaixando sobre as orelhas', hsEn: 'Cupped hands fitting over both ears'
    }),
    s('MICROFONE', 'tech_digital', 'Microfone', 'Microphone', '🎙️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'tap', face: 'happy',
      hsPt: "Com a mão vazia em S diante da boca, simule apoiar um microfone.", hsEn: "With an empty S-shaped hand in front of the mouth, mime holding a microphone."
    }),
    s('PEN_DRIVE', 'tech_digital', 'Pen drive / USB', 'USB flash drive', '💾', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'slide',
      hsPt: 'Pinça encaixando conector na lateral esquerda', hsEn: 'Pinch plugging USB stick into left hand'
    }),
    s('WIFI', 'tech_digital', 'Wi-Fi', 'Wi-Fi', '📶', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open', face: 'happy',
      hsPt: 'Mão abrindo ondas em leque irradiando acima', hsEn: 'Hand radiating Wi-Fi wave arcs upward'
    }),
    s('BLUETOOTH', 'tech_digital', 'Bluetooth', 'Bluetooth', '📡', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'tap',
      hsPt: 'Mão em B conectando sem fio no ar', hsEn: 'B-hand pairing wirelessly in air'
    }),
    s('BATERIA_CARGA', 'tech_digital', 'Bateria (carga)', 'Battery', '🔋', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'up', face: 'happy',
      hsPt: 'Mão indicando nível de carga subindo na barra', hsEn: 'Hand showing rising battery charge level'
    }),
    s('ARQUIVO', 'tech_digital', 'Arquivo / Pasta', 'File / Folder', '📁', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'close', face: 'happy',
      hsPt: 'Mãos formando pasta guardando documento dentro', hsEn: 'Hands folding folder storing file inside'
    }),
    s('COPIAR', 'tech_digital', 'Copiar', 'Copy', '📋', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'close', face: 'happy',
      hsPt: 'Mão em garra puxando dado da palma e fechando', hsEn: 'Claw hand grabbing copy from left palm'
    }),
    s('COLAR_DIGITAL', 'tech_digital', 'Colar (digital)', 'Paste', '📋', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', face: 'happy',
      hsPt: 'Mão fechada abrindo e fixando dado na palma', hsEn: 'Closed hand opening and pasting onto palm'
    }),
    s('SALVAR', 'tech_digital', 'Salvar', 'Save', '💾', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Mão guardando dado na palma com firmeza', hsEn: 'Hand saving file firmly onto left palm'
    }),
    s('APAGAR', 'tech_digital', 'Apagar / Deletar', 'Delete', '🗑️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'slide', face: 'negation',
      hsPt: 'Mão varrendo conteúdo da palma para o lado', hsEn: 'Hand sweeping content off left palm'
    }),
    s('ATUALIZAR', 'tech_digital', 'Atualizar', 'Update / Refresh', '🔄', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'circle', face: 'happy',
      hsPt: 'Duas mãos girando em setas circulares de refresh', hsEn: 'Both hands rotating in refresh loop'
    }),
    s('CONFIGURACAO', 'tech_digital', 'Configuração', 'Settings', '⚙️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'circle',
      hsPt: 'Mãos em engrenagem girando e ajustando opções', hsEn: 'Hands rotating gears adjusting settings'
    }),
    s('INSTAGRAM', 'tech_digital', 'Instagram', 'Instagram', '📸', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'tap', face: 'happy',
      hsPt: 'Mãos fazendo câmera clicando diante do rosto', hsEn: 'Hands framing Instagram camera click'
    }),
    s('TIKTOK', 'tech_digital', 'TikTok', 'TikTok', '🎵', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'oscillate', face: 'happy',
      hsPt: 'Mãos alternando batida rítmica de vídeo curto', hsEn: 'Hands tapping rhythmic short-video beat'
    }),
    s('FACEBOOK', 'tech_digital', 'Facebook', 'Facebook', '📘', {
      "f": [
        "bent",
        "ext",
        "ext",
        "ext",
        "ext"
      ],
      "loc": "cheek",
      "motion": "oscillate",
      "face": "neutral",
      "hsPt": "Duas mãos abertas, dedos juntos e estendidos",
      "hsEn": "Both hands open, fingers together and extended",
      "locPt": "Laterais do queixo e das bochechas",
      "locEn": "Sides of the chin and cheeks",
      "movPt": "Fazer pequeno movimento com as duas mãos próximas às bochechas",
      "movEn": "Make a small movement with both hands near the cheeks",
      "oriPt": "Palmas voltadas para as laterais do rosto",
      "oriEn": "Palms facing the sides of the face",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "regPt": "Variante ilustrada conforme UFV / Inovar+ CAPES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows UFV / Inovar+ CAPES; the text describes the sequence and the image shows a key frame.",
      "palm": "in",
      "assessmentLimited": true
    }),
    s('LINKEDIN', 'tech_digital', 'LinkedIn', 'LinkedIn', '💼', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'down', face: 'happy',
      hsPt: 'Mão em L conectando com trabalho em rede', hsEn: 'L-hand connecting with professional network'
    }),
    s('TELEGRAM', 'tech_digital', 'Telegram', 'Telegram', '✈️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'push', face: 'happy',
      hsPt: 'Mão em aviãozinho lançando mensagem rápido', hsEn: 'Paper-plane hand sending message forward'
    }),
    s('SPOTIFY', 'tech_digital', 'Spotify', 'Spotify', '🎧', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'oscillate', face: 'happy',
      hsPt: 'Fones no ouvido com ondas musicais subindo', hsEn: 'Headphones on ears with rising music waves'
    }),
    s('COMENTAR', 'tech_digital', 'Comentar', 'Comment', '💬', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'push', face: 'happy',
      hsPt: 'Dedos digitando e enviando comentário abaixo', hsEn: 'Fingers typing and sending comment'
    }),
    s('POSTAR', 'tech_digital', 'Postar / Publicar', 'Post / Publish', '📤', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'up', face: 'happy',
      hsPt: 'Mão lançando foto/texto para cima na tela', hsEn: 'Hand posting content upward to feed'
    }),
    s('PERFIL', 'tech_digital', 'Perfil', 'Profile', '👤', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'circle', face: 'happy',
      hsPt: 'Dedo contornando retrato pequeno de perfil', hsEn: 'Index circling small profile avatar'
    }),
    s('NOTIFICACAO', 'tech_digital', 'Notificação', 'Notification', '🔔', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'oscillate', face: 'surprise',
      hsPt: 'Mão em sino balançando no alto chamando atenção', hsEn: 'Bell hand ringing overhead for alert'
    }),
    s('LIVE_AO_VIVO', 'tech_digital', 'Live (ao vivo)', 'Livestream', '🔴', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open', face: 'happy',
      hsPt: 'Ondas saindo para todos em transmissão ao vivo', hsEn: 'Waves broadcasting live to everyone'
    }),
    s('PODCAST', 'tech_digital', 'Podcast', 'Podcast', '🎙️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'oscillate', face: 'happy',
      hsPt: 'Fones de ouvido com bate-papo ao microfone', hsEn: 'Headphones on during podcast conversation'
    }),
    s('VIRUS_DIGITAL', 'tech_digital', 'Vírus (digital)', 'Computer virus', '🦠', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'push', face: 'surprise',
      hsPt: 'Mão em garra atacando a tela na mão esquerda', hsEn: 'Claw hand attacking left screen palm'
    }),
    s('NUVEM_CLOUD', 'tech_digital', 'Nuvem (Cloud)', 'Cloud storage', '☁️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'up', face: 'happy',
      hsPt: 'Mãos desenhando nuvem alta recebendo arquivos', hsEn: 'Hands outlining high cloud storage'
    }),
    s('LINK', 'tech_digital', 'Link', 'Link / URL', '🔗', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'close', face: 'happy',
      hsPt: 'Indicadores em gancho engatando elo ligado', hsEn: 'Hooked index fingers linking URL chain'
    }),
    s('PESQUISAR', 'tech_digital', 'Pesquisar / Buscar', 'Search', '🔍', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'circle', face: 'question',
      hsPt: 'Mão em C como lupa circulando diante dos olhos', hsEn: 'C-hand magnifying glass circling before eyes'
    }),
    s('BLOQUEAR', 'tech_digital', 'Bloquear', 'Block', '🚫', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'push', face: 'negation',
      hsPt: 'Palma vertical levantada barrando contato firme', hsEn: 'Vertical palm raised firmly blocking access'
    }),
    s('CHAMADA_VIDEO', 'tech_digital', 'Chamada de vídeo', 'Video call', '📹', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'oscillate', face: 'happy',
      hsPt: "Com as mãos vazias, simule apoiar uma tela e sinalizar diante dela.", hsEn: "With empty hands, mime supporting a screen and signing in front of it."
    }),
    s('POLITICA', 'politica_historia', 'Política', 'Politics', '🏛️', {
      "f": [
        "curled",
        "ext",
        "curled",
        "curled",
        "curled"
      ],
      "loc": "chest",
      "motion": "alternate",
      "regPt": "Variante ilustrada conforme INES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES; the text describes the sequence and the image shows a key frame.",
      "hsPt": "Duas mãos com indicadores estendidos e demais dedos recolhidos",
      "hsEn": "Both hands with index fingers extended and remaining fingers folded",
      "locPt": "À frente do peito",
      "locEn": "In front of the chest",
      "movPt": "Fazer movimentos circulares alternados com as duas mãos",
      "movEn": "Make alternating circular movements with both hands",
      "oriPt": "Indicadores orientados alternadamente para dentro e para os lados",
      "oriEn": "Index fingers alternately oriented inward and sideways",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "palm": "side",
      "face": "neutral",
      "assessmentLimited": true
    }),
    s('PRESIDENTE', 'politica_historia', 'Presidente', 'President', '🏛️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos em C/P saindo das têmporas ou faixa presidencial descendo no peito.', hsEn: 'With empty hands: Both curved hands beside temples lowering toward chest.'
    }),
    s('GOVERNADOR', 'politica_historia', 'Governador', 'Governor', '🏛️', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em G tocando o ombro e descendo em faixa estadual.', hsEn: 'With empty hands: G-hand moving down from shoulder.'
    }),
    s('PREFEITO', 'politica_historia', 'Prefeito', 'Mayor', '🏛️', {
      "f": [
        "any",
        "any",
        "any",
        "any",
        "any"
      ],
      "loc": "forehead",
      "motion": "tap",
      "regPt": "Variante ilustrada conforme INES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES; the text describes the sequence and the image shows a key frame.",
      "hsPt": "Polegar, indicador e médio reunidos pelas pontas; anular e mínimo recolhidos, conforme CM23",
      "hsEn": "Thumb, index and middle brought together at their tips; ring and pinky folded, following CM23",
      "locPt": "Testa",
      "locEn": "Forehead",
      "movPt": "Aproximar a mão da testa e fazer o pequeno contato/movimento da referência",
      "movEn": "Bring the hand to the forehead and make the small reference contact/movement",
      "oriPt": "Dedos orientados para a testa; palma oblíqua",
      "oriEn": "Fingers directed toward the forehead; palm oblique",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "palm": "in",
      "face": "neutral",
      "assessmentLimited": true
    }),
    s('DEPUTADO', 'politica_historia', 'Deputado', 'Congressperson', '🏛️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em D descendo em faixa no peito representando parlamentar.', hsEn: 'With empty hands: D-hand lowering across chest.'
    }),
    s('SENADOR', 'politica_historia', 'Senador', 'Senator', '🏛️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em S passando pela lateral do peito em cargo legislativo superior.', hsEn: 'With empty hands: Closed hand lowering beside chest.'
    }),
    s('VEREADOR', 'politica_historia', 'Vereador', 'City councilor', '🏛️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em V descendo em faixa curta sobre o peito em nível municipal.', hsEn: 'With empty hands: V-hand lowering briefly across chest.'
    }),
    s('MINISTRO', 'politica_historia', 'Ministro', 'Minister', '🏛️', {
      f: ['curled', 'bent', 'bent', 'bent', 'curled'], loc: 'chest', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em M apoiada no ombro ou descendo no peito em autoridade executiva.', hsEn: 'With empty hands: M-hand lowering from shoulder.'
    }),
    s('GOVERNO', 'politica_historia', 'Governo', 'Government', '🏛️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Dedo indicador direito tocando a lateral da testa e girando firme em comando.', hsEn: 'With empty hands: Index turning beside temple.'
    }),
    s('CONGRESSO', 'politica_historia', 'Congresso', 'Congress', '🏛️', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mãos formando cúpula e prédio amplo onde parlamentares se reúnem.', hsEn: 'With empty hands: Both flat hands forming an arched contour.'
    }),
    s('CONSTITUICAO', 'politica_historia', 'Constituição', 'Constitution', '🏛️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em C tocando o livro de leis aberto na palma esquerda com respeito.', hsEn: 'With empty hands: Curved hand lowering toward the other open palm.'
    }),
    s('DEMOCRACIA', 'politica_historia', 'Democracia', 'Democracy', '🏛️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mãos em D unindo povo em círculo igualitário com direito a voto.', hsEn: 'With empty hands: Both hands circling toward each other.'
    }),
    s('PARTIDO', 'politica_historia', 'Partido político', 'Political party', '🏛️', {
      f: ['bent', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em P dividindo grupos organizados em siglas distintas.', hsEn: 'With empty hands: P-hand shifting sideways before chest.'
    }),
    s('CANDIDATO', 'politica_historia', 'Candidato', 'Candidate', '🏛️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'push', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em C apresentando-se à frente em disputa eleitoral.', hsEn: 'With empty hands: Curved hand extending forward.'
    }),
    s('URNA', 'politica_historia', 'Urna eleitoral', 'Ballot box', '🏛️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão digitando números na caixa inclinada e confirmando o voto verde.', hsEn: 'With empty hands: Fingers tapping above the other tilted palm.'
    }),
    s('CORRUPCAO', 'politica_historia', 'Corrupção', 'Corruption', '🏛️', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'negation',
      hsPt: 'Com mãos vazias: Mão direita pegando dinheiro escondido por baixo da palma esquerda.', hsEn: 'With empty hands: Pinching hand passing beneath the other flat palm.'
    }),
    s('PROTESTO', 'politica_historia', 'Protesto / Manifestação', 'Protest', '🏛️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'negation',
      hsPt: 'Com mãos vazias: Punho direito erguido em marcha com multidão avançando.', hsEn: 'With empty hands: Closed fist raised firmly beside head.'
    }),
    s('GREVE', 'politica_historia', 'Greve', 'Strike', '🏛️', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'close', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mãos cruzando-se em parada total do trabalho com braços firmes.', hsEn: 'With empty hands: Two forearms crossing firmly before chest.'
    }),
    s('CIDADAO', 'politica_historia', 'Cidadão', 'Citizen', '🏛️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em C tocando o peito e unindo-se ao país/sociedade com direitos.', hsEn: 'With empty hands: Curved hand touching chest.'
    }),
    s('JUSTICA', 'politica_historia', 'Justiça', 'Justice', '🏛️', {
      "f": [
        "bent",
        "bent",
        "ext",
        "ext",
        "ext"
      ],
      "motion": "alternate",
      "regPt": "Configuração circular CM49 conforme INES; as mãos não precisam permanecer sempre no mesmo nível durante o movimento.",
      "regEn": "Circular handshape CM49 follows INES; the hands need not remain at the same level throughout the movement.",
      "hsPt": "Duas mãos com as pontas do polegar e indicador formando círculos; demais dedos estendidos",
      "hsEn": "Both hands with thumb and index tips forming circles; remaining fingers extended",
      "locPt": "À frente do peito",
      "locEn": "In front of the chest",
      "movPt": "Após a etapa inicial da referência, alternar a altura das mãos; a imagem registra um momento da alternância",
      "movEn": "After the initial reference stage, alternate hand height; the image records a moment of the alternation",
      "oriPt": "Palmas voltadas uma para a outra",
      "oriEn": "Palms facing each other",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "loc": "chest",
      "palm": "side",
      "face": "neutral",
      "assessmentLimited": true
    }),
    s('GUERRA', 'politica_historia', 'Guerra', 'War', '🏛️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos com dedos abertos entrelaçados avançando alternadamente em confronto.', hsEn: 'With empty hands: Two spread hands interleaved before chest.'
    }),
    s('REI', 'politica_historia', 'Rei', 'King', '🏛️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em R descendo em faixa real do ombro esquerdo para o quadril direito.', hsEn: 'With empty hands: Crossed fingers tracing a diagonal across chest.'
    }),
    s('RAINHA', 'politica_historia', 'Rainha', 'Queen', '🏛️', {
      "f": [
        "bent",
        "bent",
        "bent",
        "bent",
        "bent"
      ],
      "loc": "forehead",
      "motion": "tap",
      "regPt": "Variante Rei/Rainha conforme o dicionário de configurações hospedado pela UFC, p.262; uma mão curva toca o topo da cabeça.",
      "regEn": "King/Queen variant follows the handshape dictionary hosted by UFC, p.262; one curved hand touches the top of the head.",
      "hsPt": "Uma mão curva, com os dedos dobrados, acima da cabeça; outra mão em repouso",
      "hsEn": "One curved hand with bent fingers above the head; the other hand at rest",
      "locPt": "Sobre o topo da cabeça",
      "locEn": "Above the top of the head",
      "movPt": "Levar a mão curva acima da cabeça e tocar a região superior com os dedos",
      "movEn": "Bring the curved hand above the head and touch its top with the fingers",
      "oriPt": "Palma voltada para baixo, em direção à cabeça",
      "oriEn": "Palm facing downward toward the head",
      "expPt": "Neutra",
      "expEn": "Neutral",
      "palm": "down",
      "face": "neutral",
      "assessmentLimited": true
    }),
    s('INDEPENDENCIA', 'politica_historia', 'Independência', 'Independence', '🏛️', {
      f: ['curled', 'curled', 'curled', 'curled', 'ext'], loc: 'chest', motion: 'open', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Dois punhos em I cruzados rompendo correntes e abrindo para os lados.', hsEn: 'With empty hands: Crossed wrists moving apart with pinkies extended.'
    }),
    s('REPUBLICA', 'politica_historia', 'República', 'Republic', '🏛️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em R girando diante do peito representando governo eleito pelo povo.', hsEn: 'With empty hands: Crossed fingers circling before chest.'
    }),
    s('ESCRAVIDAO', 'politica_historia', 'Escravidão', 'Slavery', '🏛️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'close', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Dois punhos juntos pelos pulsos mostrando correntes presas.', hsEn: 'With empty hands: Both fists held together at the wrists.'
    }),
    s('INDIGENA', 'politica_historia', 'Indígena / Índio', 'Indigenous', '🏛️', {
      "f": [
        "any",
        "any",
        "any",
        "any",
        "any"
      ],
      "loc": "forehead",
      "motion": "tap",
      "regPt": "Variante ilustrada conforme INES, ÍNDIO1 (arquivo indio1Sm_Prog001.mp4); o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES, ÍNDIO1 (arquivo indio1Sm_Prog001.mp4); the text describes the sequence and the image shows a key frame.",
      "hsPt": "Mão ativa com indicador e médio juntos e estendidos; outra mão aberta diante da boca",
      "hsEn": "Active hand with index and middle together and extended; other hand open before the mouth",
      "locPt": "Mão ativa atrás/acima da cabeça; passiva diante da boca",
      "locEn": "Active hand behind/above the head; passive hand before the mouth",
      "movPt": "Posicionar os dois dedos atrás/acima da cabeça e a outra mão junto à boca, conforme a sequência",
      "movEn": "Place the two fingers behind/above the head and the other hand near the mouth, following the sequence",
      "oriPt": "Dois dedos apontam para cima; palma passiva para o rosto",
      "oriEn": "Two fingers point upward; passive palm toward the face",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "palm": "side",
      "face": "neutral",
      "assessmentLimited": true
    }),
    s('MUSEU', 'politica_historia', 'Museu', 'Museum', '🏛️', {
      f: ['curled', 'bent', 'bent', 'bent', 'curled'], loc: 'chest', motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em M formando prédio antigo com colunas preservando objetos históricos.', hsEn: 'With empty hands: M-hand tracing an upright movement.'
    }),
    s('CASTELO', 'politica_historia', 'Castelo', 'Castle', '🏛️', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos desenhando torres altas com ameias quadradas no topo.', hsEn: 'With empty hands: Both flat hands tracing tall contours in empty air.'
    }),
    s('REVOLUCAO', 'politica_historia', 'Revolução', 'Revolution', '🏛️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'negation',
      hsPt: 'Com mãos vazias: Duas mãos em R girando rápido uma ao redor da outra em mudança radical.', hsEn: 'With empty hands: Both crossed-finger hands rotating around each other.'
    }),
    s('IMPERIO', 'politica_historia', 'Império', 'Empire', '🏛️', {
      f: ['curled', 'curled', 'curled', 'curled', 'ext'], loc: 'forehead', motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em I colocando coroa alta sobre a cabeça e estendendo domínio amplo.', hsEn: 'With empty hands: Raised hand tracing a broad contour above head.'
    }),
    s('DITADURA', 'politica_historia', 'Ditadura', 'Dictatorship', '🏛️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'negation',
      hsPt: 'Com mãos vazias: Mão fechada impondo força para baixo fechando a boca em censura.', hsEn: 'With empty hands: Closed hand pressing firmly downward.'
    }),
    s('ANTIGO', 'politica_historia', 'Antigo', 'Ancient / Old', '🏛️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em punho no queixo puxando para baixo como barba longa antiga.', hsEn: 'With empty hands: Fist drawing down from chin.'
    }),
    s('SECULO', 'politica_historia', 'Século', 'Century', '🏛️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão fazendo 100 combinado com giro longo de anos para trás.', hsEn: 'With empty hands: Index tracing a broad backward arc.'
    }),
    s('DINOSSAURO', 'politica_historia', 'Dinossauro', 'Dinosaur', '🏛️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Braço erguido em pescoço longo com mão em garra de mandíbula abrindo e fechando.', hsEn: 'With empty hands: Raised curved hand opening in a jaw-like mime.'
    }),
    s('PIRAMIDE', 'politica_historia', 'Pirâmide', 'Pyramid', '🏛️', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos planas inclinando-se e unindo as pontas no alto em triângulo gigante.', hsEn: 'With empty hands: Inclined hands joining fingertips in a triangle.'
    }),
    s('RELIGIAO', 'fe', 'Religião', 'Religion', '🙏', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em R saindo do coração subindo em arco respeitoso.', hsEn: 'With empty hands: Crossed fingers rising from chest.'
    }),
    s('FE', 'fe', 'Fé', 'Faith', '🙏', {
      f: ['bent', 'bent', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em F tocando a testa e unindo-se firme com a esquerda à frente.', hsEn: 'With empty hands: F-hand near forehead lowering toward other hand.'
    }),
    s('CATOLICO', 'fe', 'Católico', 'Catholic', '🙏', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Dedo desenhando o sinal da cruz diante do corpo ou mão em C em oração.', hsEn: 'With empty hands: Index tracing short perpendicular movements.'
    }),
    s('EVANGELICO', 'fe', 'Evangélico / Protestante', 'Evangelical', '🙏', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em E sobre a Bíblia aberta na palma esquerda com foco.', hsEn: 'With empty hands: E-hand above the other open palm.'
    }),
    s('ESPIRITA', 'fe', 'Espírita', 'Spiritist', '🙏', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos abertas irradiando luz suave do alto para a cabeça e peito.', hsEn: 'With empty hands: Both open hands lowering toward head and chest.'
    }),
    s('UMBANDA', 'fe', 'Umbanda', 'Umbanda', '🙏', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em U realizando saudação serena e batida leve de atabaque espiritual.', hsEn: 'With empty hands: U-hand moving softly above the other palm.'
    }),
    s('CANDOMBLE', 'fe', 'Candomblé', 'Candomblé', '🙏', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos batendo ritmo tradicional de atabaque com reverência cultural.', hsEn: 'With empty hands: Both palms tapping alternately in empty air.'
    }),
    s('BUDISMO', 'fe', 'Budismo', 'Buddhism', '🙏', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Palmas unidas em meditação diante do peito com leve inclinação.', hsEn: 'With empty hands: Palms joined calmly before chest.'
    }),
    s('ISLAMISMO', 'fe', 'Islamismo / Muçulmano', 'Islam', '🙏', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos voltadas para cima em prece seguido de inclinação serena.', hsEn: 'With empty hands: Both open palms facing upward in prayer.'
    }),
    s('JUDAISMO', 'fe', 'Judaísmo / Judeu', 'Judaism', '🙏', {
      f: ['curled', 'curled', 'curled', 'curled', 'ext'], loc: 'chin', motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em J ou desenhando barba/solidéu tradicional no alto da cabeça.', hsEn: 'With empty hands: Extended pinky tracing a short curve beside chin.'
    }),
    s('ANJO', 'fe', 'Anjo', 'Angel', '🙏', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos abertas atrás dos ombros batendo suavemente como asas brancas.', hsEn: 'With empty hands: Both open hands fluttering beside shoulders.'
    }),
    s('CEU', 'fe', 'Céu', 'Heaven / Sky', '🙏', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita plana deslizando em arco amplo no alto sobre a cabeça.', hsEn: 'With empty hands: Flat hand tracing a wide overhead arc.'
    }),
    s('MILAGRE', 'fe', 'Milagre', 'Miracle', '🙏', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'surprise',
      hsPt: 'Com mãos vazias: Duas mãos fechadas abrindo brilhantes do céu para baixo em acontecimento extraordinário.', hsEn: 'With empty hands: Both hands opening downward from shoulder height.'
    }),
    s('BATISMO', 'fe', 'Batismo', 'Baptism', '🙏', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em concha despejando água suave sobre a cabeça ou mergulhando leve.', hsEn: 'With empty hands: Cupped hand tilting above head.'
    }),
    s('BENCAO', 'fe', 'Bênção / Abençoar', 'Blessing', '🙏', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'push', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos abertas saindo da boca/testa descendo em proteção sobre alguém à frente.', hsEn: 'With empty hands: Both open hands extending forward from face.'
    }),
    s('PADRE', 'fe', 'Padre', 'Priest', '🙏', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'neck', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Polegar e indicador marcando o colarinho branco no pescoço seguido de pessoa.', hsEn: 'With empty hands: Thumb and index near the normal shirt collar.'
    }),
    s('PASTOR', 'fe', 'Pastor', 'Pastor', '🙏', {
      f: ['bent', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'push', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em P tocando o coração e estendendo em orientação espiritual.', hsEn: 'With empty hands: P-hand extending forward from chest.'
    }),
    s('CRUZ', 'fe', 'Cruz', 'Cross', '🙏', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'close', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Dois dedos indicadores cruzando-se em ângulo reto diante do peito.', hsEn: 'With empty hands: Both index fingers crossing at right angles.'
    }),
    s('REGIAO_NORTE', 'estados', 'Região Norte', 'North Region', '🗺️', {
      f: ['curled', 'bent', 'bent', 'curled', 'curled'], motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em N apontando para o alto do mapa imaginário do Brasil.', hsEn: 'With empty hands: N-hand indicating high signing space.'
    }),
    s('REGIAO_NORDESTE', 'estados', 'Região Nordeste', 'Northeast Region', '🗺️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita apontando para o canto superior direito do mapa com gesto de sol forte.', hsEn: 'With empty hands: Index pointing diagonally upward.'
    }),
    s('REGIAO_CENTRO_OESTE', 'estados', 'Região Centro-Oeste', 'Central-West Region', '🗺️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em C apontando para o centro do mapa do Brasil diante do peito.', hsEn: 'With empty hands: C-hand indicating central signing space.'
    }),
    s('REGIAO_SUDESTE', 'estados', 'Região Sudeste', 'Southeast Region', '🗺️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em S indicando o lado direito inferior do mapa do Brasil.', hsEn: 'With empty hands: Closed hand indicating lower-right signing space.'
    }),
    s('REGIAO_SUL', 'estados', 'Região Sul', 'South Region', '🗺️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em S apontando para baixo no extremo sul do mapa com leve gesto de frio.', hsEn: 'With empty hands: Closed hand indicating low signing space.'
    }),
    s('DISTRITO_FEDERAL', 'estados', 'Distrito Federal', 'Federal District', '🗺️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita fazendo D-F e indicando o centro exato do mapa.', hsEn: 'With empty hands: D-hand indicating the center before chest.'
    }),
    s('ACRE', 'estados', 'Acre', 'Acre', '🗺️', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em A girando ou apontando para a ponta extrema esquerda do mapa do Norte.', hsEn: 'With empty hands: A-hand rotating toward left signing space.'
    }),
    s('AMAPA', 'estados', 'Amapá', 'Amapá', '🗺️', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em A-P no extremo norte junto à linha do Equador no mapa.', hsEn: 'With empty hands: A-hand marking high signing space.'
    }),
    s('AMAZONAS', 'estados', 'Amazonas', 'Amazonas', '🗺️', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em A desenhando o curso sinuoso de um grande rio e floresta verde.', hsEn: 'With empty hands: A-hand tracing a sinuous movement.'
    }),
    s('PARA', 'estados', 'Pará', 'Pará', '🗺️', {
      f: ['bent', 'ext', 'ext', 'curled', 'curled'], loc: 'forehead', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em P tocando a lateral da testa/têmpora em sinal regional do Pará.', hsEn: 'With empty hands: P-hand touching the side of temple.'
    }),
    s('RONDONIA', 'estados', 'Rondônia', 'Rondônia', '🗺️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em R marcando a parte oeste da região Norte com movimento firme.', hsEn: 'With empty hands: Crossed fingers marking left signing space.'
    }),
    s('RORAIMA', 'estados', 'Roraima', 'Roraima', '🗺️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos em R apontando para o ponto mais alto ao norte do Brasil.', hsEn: 'With empty hands: Both crossed-finger hands rising together.'
    }),
    s('ALAGOAS', 'estados', 'Alagoas', 'Alagoas', '🗺️', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em A desenhando lagoas costeiras no litoral nordestino.', hsEn: 'With empty hands: A-hand tracing a shallow sinuous movement.'
    }),
    s('CEARA', 'estados', 'Ceará', 'Ceará', '🗺️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em C tocando a testa em chapéu de sol ou sinal regional cearense.', hsEn: 'With empty hands: C-hand gently touching forehead.'
    }),
    s('MARANHAO', 'estados', 'Maranhão', 'Maranhão', '🗺️', {
      "f": [
        "curled",
        "ext",
        "ext",
        "ext",
        "curled"
      ],
      "loc": "neck",
      "motion": "twist",
      "regPt": "Variante ilustrada conforme UFC, dicionário de configurações, p.333; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows UFC, dicionário de configurações, p.333; the text describes the sequence and the image shows a key frame.",
      "hsPt": "Indicador, médio e anular estendidos e juntos; demais dedos recolhidos",
      "hsEn": "Index, middle and ring fingers extended together; remaining fingers folded",
      "locPt": "Ao lado do pescoço",
      "locEn": "Beside the neck",
      "movPt": "Girar o punho em movimento curto repetido",
      "movEn": "Rotate the wrist in a short repeated movement",
      "oriPt": "Palma lateral",
      "oriEn": "Palm sideways",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "palm": "side",
      "face": "neutral",
      "assessmentLimited": true
    }),
    s('PARAIBA', 'estados', 'Paraíba', 'Paraíba', '🗺️', {
      f: ['bent', 'ext', 'ext', 'curled', 'curled'], motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em P balançando no ponto mais oriental do mapa do Nordeste.', hsEn: 'With empty hands: P-hand rocking beside chest.'
    }),
    s('PERNAMBUCO', 'estados', 'Pernambuco', 'Pernambuco', '🗺️', {
      f: ['bent', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em P/sombrinha de frevo balançando alegremente no ombro.', hsEn: 'With empty hands: P-hand rocking near shoulder.'
    }),
    s('PIAUI', 'estados', 'Piauí', 'Piauí', '🗺️', {
      f: ['bent', 'ext', 'ext', 'curled', 'curled'], loc: 'chin', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em P tocando o queixo e descendo leve em sinal regional nordestino.', hsEn: 'With empty hands: P-hand lowering gently from chin.'
    }),
    s('RIO_GRANDE_DO_NORTE', 'estados', 'Rio Grande do Norte', 'Rio Grande do Norte', '🗺️', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em R-N marcando a curva do mapa no Nordeste com gesto de brisa.', hsEn: 'With empty hands: Crossed fingers tracing a short curve.'
    }),
    s('SERGIPE', 'estados', 'Sergipe', 'Sergipe', '🗺️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em S desenhando o menor estado no litoral leste nordestino.', hsEn: 'With empty hands: Closed hand making a short side movement.'
    }),
    s('TOCANTINS', 'estados', 'Tocantins', 'Tocantins', '🗺️', {
      f: ['bent', 'curled', 'curled', 'curled', 'curled'], motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em T descendo firme pelo centro-norte do mapa.', hsEn: 'With empty hands: T-hand lowering through central signing space.'
    }),
    s('GOIAS', 'estados', 'Goiás', 'Goiás', '🗺️', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em G girando suavemente diante do peito em sinal do estado de Goiás.', hsEn: 'With empty hands: G-hand rotating before chest.'
    }),
    s('MATO_GROSSO', 'estados', 'Mato Grosso', 'Mato Grosso', '🗺️', {
      f: ['curled', 'bent', 'bent', 'bent', 'curled'], motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em M deslizando sobre a mão em G marcando o Centro-Oeste.', hsEn: 'With empty hands: M-hand gliding over the other G-hand.'
    }),
    s('MATO_GROSSO_DO_SUL', 'estados', 'Mato Grosso do Sul', 'Mato Grosso do Sul', '🗺️', {
      f: ['curled', 'bent', 'bent', 'bent', 'curled'], motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Sinal de Mato Grosso descendo para a parte sul do Centro-Oeste.', hsEn: 'With empty hands: M-hand lowering above the other G-hand.'
    }),
    s('ESPIRITO_SANTO', 'estados', 'Espírito Santo', 'Espírito Santo', '🗺️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em E-S deslizando no litoral sudeste ou sinal de pomba suave.', hsEn: 'With empty hands: E-hand gliding through side signing space.'
    }),
    s('SANTA_CATARINA', 'estados', 'Santa Catarina', 'Santa Catarina', '🗺️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em S-C marcando o litoral sul abaixo do Paraná.', hsEn: 'With empty hands: Closed hand lowering before chest.'
    }),
    s('BELO_HORIZONTE', 'estados', 'Belo Horizonte', 'Belo Horizonte', '🗺️', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em B-H desenhando montanhas suaves no horizonte mineiro.', hsEn: 'With empty hands: Flat hand tracing a soft horizon-like arc.'
    }),
    s('SALVADOR', 'estados', 'Salvador', 'Salvador', '🗺️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'neck', motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em S girando junto ao pescoço/peito representando o Elevador Lacerda e a capital baiana.', hsEn: 'With empty hands: Closed hand rotating near neck and chest.'
    }),
    s('PORTO_ALEGRE', 'estados', 'Porto Alegre', 'Porto Alegre', '🗺️', {
      f: ['bent', 'ext', 'ext', 'curled', 'curled'], motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em P-A marcando a capital gaúcha com gesto de lago/porto ao sul.', hsEn: 'With empty hands: P-hand tracing a low curved movement.'
    }),
    s('BELEM', 'estados', 'Belém', 'Belém', '🗺️', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'cheek', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em B tocando o rosto ou ombro marcando a capital paraense na Amazônia.', hsEn: 'With empty hands: Flat hand gently touching cheek.'
    }),
    s('ALEMANHA', 'paises', 'Alemanha', 'Germany', '🌎', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita fechada com indicador estendido tocando o centro da testa como capacete prussiano.', hsEn: 'With empty hands: Index touching the center of forehead.'
    }),
    s('ITALIA', 'paises', 'Itália', 'Italy', '🌎', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Ponta do dedo indicador direito descendo pelo nariz e contornando a ponta em gancho.', hsEn: 'With empty hands: Index tracing a short curve by nose.'
    }),
    s('ESPANHA', 'paises', 'Espanha', 'Spain', '🌎', {
      f: ['curled', 'bent', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'close', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mãos em X tocando os ombros e cruzando na frente como capa de toureiro ou castanholas.', hsEn: 'With empty hands: Both bent-index hands crossing near shoulders.'
    }),
    s('INGLATERRA', 'paises', 'Inglaterra / Reino Unido', 'England / UK', '🌎', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita aberta cobrindo e segurando suavemente o dorso da mão esquerda firme.', hsEn: 'With empty hands: Open right hand covering the back of left hand.'
    }),
    s('SUICA', 'paises', 'Suíça', 'Switzerland', '🌎', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'close', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Dedos indicadores desenhando uma cruz curta no centro do peito ou ombro.', hsEn: 'With empty hands: Index fingers crossing briefly near chest.'
    }),
    s('HOLANDA', 'paises', 'Holanda / Países Baixos', 'Netherlands', '🌎', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'forehead', motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em H girando ou desenhando abas de chapéu tradicional perto da cabeça.', hsEn: 'With empty hands: Parallel index and middle rotating beside head.'
    }),
    s('CANADA', 'paises', 'Canadá', 'Canada', '🌎', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão direita em A batendo duas vezes na lateral do peito perto do ombro.', hsEn: 'With empty hands: A-hand tapping upper chest near shoulder.'
    }),
    s('MEXICO', 'paises', 'México', 'Mexico', '🌎', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'open', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Dedos polegar e indicador em V/M deslizando dos lados da testa ou bigode em aba de sombrero.', hsEn: 'With empty hands: Thumb and index opening beside forehead.'
    }),
    s('CHILE', 'paises', 'Chile', 'Chile', '🌎', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em C descendo em linha fina e longa na lateral do mapa sul-americano.', hsEn: 'With empty hands: C-hand descending through side signing space.'
    }),
    s('URUGUAI', 'paises', 'Uruguai', 'Uruguay', '🌎', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chin', motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão direita em U girando suavemente perto do queixo ou lateral do peito.', hsEn: 'With empty hands: U-hand rotating beside chin.'
    }),
    s('PARAGUAI', 'paises', 'Paraguai', 'Paraguay', '🌎', {
      f: ['bent', 'ext', 'ext', 'curled', 'curled'], loc: 'cheek', motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em P balançando suavemente ao lado do rosto.', hsEn: 'With empty hands: P-hand rocking gently beside cheek.'
    }),
    s('COLOMBIA', 'paises', 'Colômbia', 'Colombia', '🌎', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'cheek', motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão direita em C girando perto da bochecha/têmpora em sinal do país andino.', hsEn: 'With empty hands: C-hand rotating beside cheek and temple.'
    }),
    s('PERU', 'paises', 'Peru', 'Peru', '🌎', {
      f: ['bent', 'ext', 'ext', 'curled', 'curled'], loc: 'forehead', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em P tocando a lateral da testa descendo leve em direção ao queixo.', hsEn: 'With empty hands: P-hand lowering from temple toward chin.'
    }),
    s('BOLIVIA', 'paises', 'Bolívia', 'Bolivia', '🌎', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em B desenhando o formato do chapéu tradicional acima da cabeça.', hsEn: 'With empty hands: Flat hand tracing a short contour above head.'
    }),
    s('VENEZUELA', 'paises', 'Venezuela', 'Venezuela', '🌎', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'cheek', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em V deslizando suavemente na lateral do rosto/queixo.', hsEn: 'With empty hands: V-hand gliding beside cheek and chin.'
    }),
    s('CUBA', 'paises', 'Cuba', 'Cuba', '🌎', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em C girando perto da lateral da cabeça em ilha caribenha.', hsEn: 'With empty hands: C-hand rotating beside head.'
    }),
    s('AUSTRALIA', 'paises', 'Austrália', 'Australia', '🌎', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão direita em A balançando no queixo ou em salto curto como canguru distante.', hsEn: 'With empty hands: A-hand making a short arc near chin.'
    }),
    s('ISRAEL', 'paises', 'Israel', 'Israel', '🌎', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Dois dedos descendo pelos dois lados do queixo desenhando barba tradicional.', hsEn: 'With empty hands: Both index fingers tracing down beside chin.'
    }),
    s('CHINA', 'paises', 'China', 'China', '🌎', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Dedo indicador direito tocando o ombro esquerdo, ombro direito e descendo na cintura (túnica chinesa).', hsEn: 'With empty hands: Index moving between shoulders and down chest.'
    }),
    s('COREIA_DO_SUL', 'paises', 'Coreia do Sul', 'South Korea', '🌎', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em C/K tocando levemente o canto externo do olho e girando para baixo.', hsEn: 'With empty hands: Curved hand rotating near outer eye corner.'
    }),
    s('RUSSIA', 'paises', 'Rússia', 'Russia', '🌎', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos abertas batendo juntas na altura da cintura como dança tradicional russa.', hsEn: 'With empty hands: Both open hands meeting before lower chest.'
    }),
    s('INDIA', 'paises', 'Índia', 'India', '🌎', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Ponta do dedo indicador direito tocando suavemente o centro da testa entre as sobrancelhas.', hsEn: 'With empty hands: Index touching the center of forehead.'
    }),
    s('EGITO', 'paises', 'Egito', 'Egypt', '🌎', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita desenhando o contorno de pirâmide ou perfil faraônico diante do peito.', hsEn: 'With empty hands: Hand tracing a triangular movement in empty air.'
    }),
    s('AFRICA_DO_SUL', 'paises', 'África do Sul', 'South Africa', '🌎', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'cheek', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Sinal de África no rosto seguido de mão descendo para o sul do mapa.', hsEn: 'With empty hands: Open hand lowering from cheek.'
    }),
    s('MACACO', 'animais', 'Macaco', 'Monkey', '🐾', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos em garra coçando alternadamente as costelas abaixo das axilas.', hsEn: 'With empty hands: Both curved hands scratching alternately beside ribs.'
    }),
    s('ZEBRA', 'animais', 'Zebra', 'Zebra', '🐾', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'question',
      hsPt: 'Com mãos vazias: Dedos abertos da mão direita riscando listras paralelas pelo peito e braço.', hsEn: 'With empty hands: Spread fingers moving across chest and arm.'
    }),
    s('TIGRE', 'animais', 'Tigre', 'Tiger', '🐾', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'cheek', motion: 'open', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'negation',
      hsPt: 'Com mãos vazias: Duas mãos em garra puxando listras das bochechas para os lados como bigodes e garras.', hsEn: 'With empty hands: Both curved hands pulling outward beside cheeks.'
    }),
    s('LOBO', 'animais', 'Lobo', 'Wolf', '🐾', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'push', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão aberta na frente da boca fechando em focinho comprido enquanto uiva para o alto.', hsEn: 'With empty hands: Hand curling forward before mouth.'
    }),
    s('RAPOSA', 'animais', 'Raposa', 'Fox', '🐾', {
      f: ['bent', 'bent', 'ext', 'ext', 'ext'], loc: 'face', motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em F/pinça girando diante do nariz imitando focinho fino e astuto.', hsEn: 'With empty hands: Pinching hand rotating near nose.'
    }),
    s('PANDA', 'animais', 'Panda', 'Panda', '🐾', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em O/C desenhando mancha redonda ao redor do olho e bochechas cheias.', hsEn: 'With empty hands: Curved hand framing one eye gently.'
    }),
    s('COELHO', 'animais', 'Coelho', 'Rabbit', '🐾', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'forehead', motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos em V atrás ou acima das têmporas dobrando os dedos como orelhas compridas.', hsEn: 'With empty hands: Both V-hands bending beside temples.'
    }),
    s('RATO', 'animais', 'Rato', 'Mouse / Rat', '🐾', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Ponta do indicador direito raspando lateralmente a ponta do nariz como focinho pequeno.', hsEn: 'With empty hands: Index sweeping beside nose tip.'
    }),
    s('GALINHA', 'animais', 'Galinha', 'Chicken / Hen', '🐾', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'close', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em bico diante da boca abrindo e fechando enquanto o outro braço bate como asa.', hsEn: 'With empty hands: Gathered fingertips opening and closing before mouth.'
    }),
    s('GALO', 'animais', 'Galo', 'Rooster', '🐾', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão aberta com polegar na testa formando crista alta abrindo o peito em canto.', hsEn: 'With empty hands: Open hand with thumb near forehead and fingers raised.'
    }),
    s('PATO', 'animais', 'Pato', 'Duck', '🐾', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'open', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Polegar e dois dedos diante da boca abrindo e fechando como bico achatado de pato.', hsEn: 'With empty hands: Thumb and two fingers opening before mouth.'
    }),
    s('OVELHA', 'animais', 'Ovelha', 'Sheep', '🐾', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'arm', motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Dois dedos da mão direita simulando tesoura tosquiando lã ao longo do antebraço esquerdo.', hsEn: 'With empty hands: V-shaped fingers moving along opposite forearm.'
    }),
    s('CABRA', 'animais', 'Cabra / Bode', 'Goat', '🐾', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chin', motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em V no queixo (barbinha) subindo à testa em chifres curtos.', hsEn: 'With empty hands: V-hand moving upward from chin.'
    }),
    s('BURRO', 'animais', 'Burro', 'Donkey', '🐾', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'question',
      hsPt: 'Com mãos vazias: Duas mãos planas encostadas nas laterais da cabeça balançando para frente como orelhas grandes.', hsEn: 'With empty hands: Both flat hands tilting beside head.'
    }),
    s('TOURO', 'animais', 'Touro', 'Bull', '🐾', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos em Y/indicadores curvados saindo das têmporas em grandes chifres para frente.', hsEn: 'With empty hands: Both curved index fingers extending from temples.'
    }),
    s('CAMELO', 'animais', 'Camelo', 'Camel', '🐾', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita desenhando duas corcovas onduladas no ar diante do peito.', hsEn: 'With empty hands: Flat hand tracing two shallow wave movements.'
    }),
    s('PERU_AVE', 'animais', 'Peru (ave)', 'Turkey', '🐾', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita pendurada abaixo do nariz balançando como papo de peru.', hsEn: 'With empty hands: Hand hanging gently below nose.'
    }),
    s('PINTINHO', 'animais', 'Pintinho', 'Chick', '🐾', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'open', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Polegar e indicador diante da boca abrindo bem pequenininho em piado delicado.', hsEn: 'With empty hands: Thumb and index opening a tiny gap before mouth.'
    }),
    s('PINGUIM', 'animais', 'Pinguim', 'Penguin', '🐾', {
      "f": [
        "bent",
        "ext",
        "ext",
        "ext",
        "ext"
      ],
      "motion": "oscillate",
      "regPt": "Variante ilustrada conforme INES; o texto descreve a sequência e a imagem mostra um quadro-chave.",
      "regEn": "Illustrated variant follows INES; the text describes the sequence and the image shows a key frame.",
      "face": "neutral",
      "hsPt": "Duas mãos planas, dedos juntos, braços baixos junto ao tronco",
      "hsEn": "Both hands flat, fingers together, arms low beside the torso",
      "locPt": "Laterais baixas do tronco, próximas ao quadril",
      "locEn": "Low sides of the torso, near the hips",
      "movPt": "Oscilar o corpo lateralmente com mãos baixas e braços próximos ao tronco",
      "movEn": "Sway the body sideways with hands low and arms close to the torso",
      "oriPt": "Palmas voltadas para baixo e ligeiramente para fora",
      "oriEn": "Palms facing down and slightly outward",
      "expPt": "Neutra e atenta",
      "expEn": "Neutral and attentive",
      "loc": "neutral",
      "palm": "down",
      "assessmentLimited": true
    }),
    s('FOCA', 'animais', 'Foca', 'Seal', '🐾', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'close', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos planas batendo palmas alegres diante do peito como foca equilibrista.', hsEn: 'With empty hands: Both flat palms meeting in a clapping pose.'
    }),
    s('GOLFINHO', 'animais', 'Golfinho', 'Dolphin', '🐾', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão direita plana mergulhando em grandes saltos em arco sobre as ondas.', hsEn: 'With empty hands: Flat hand tracing a broad diving arc.'
    }),
    s('POLVO', 'animais', 'Polvo', 'Octopus', '🐾', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'question',
      hsPt: 'Com mãos vazias: Mão esquerda em punho como cabeça com os cinco dedos da mão direita mexendo abaixo como tentáculos.', hsEn: 'With empty hands: Five fingers moving below the other closed hand.'
    }),
    s('ESTRELA_MAR', 'animais', 'Estrela-do-mar', 'Starfish', '🐾', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão aberta com cinco dedos bem esticados balançando devagar como estrela no fundo do mar.', hsEn: 'With empty hands: One open hand with five spread fingers.'
    }),
    s('AGUA_VIVA', 'animais', 'Água-viva', 'Jellyfish', '🐾', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em cúpula subindo e abrindo os dedos para baixo pulsando suavemente na água.', hsEn: 'With empty hands: Cupped hand pulsing gently downward.'
    }),
    s('JACARE', 'animais', 'Jacaré / Crocodilo', 'Alligator', '🐾', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos planas sobrepostas diante do peito abrindo e fechando como grande mandíbula dentada.', hsEn: 'With empty hands: Both flat hands opening like a jaw.'
    }),
    s('SAPO', 'animais', 'Sapo', 'Frog', '🐾', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chin', motion: 'push', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'surprise',
      hsPt: 'Com mãos vazias: Mão em V dobrada debaixo do queixo abrindo os dedos em salto para frente.', hsEn: 'With empty hands: Bent V-hand moving forward beneath chin.'
    }),
    s('LAGARTO', 'animais', 'Lagarto', 'Lizard', '🐾', {
      f: ['curled', 'curled', 'curled', 'curled', 'ext'], loc: 'chin', motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Dedo mínimo saindo rápido da boca (língua) e mão deslizando sinuosa pela parede.', hsEn: 'With empty hands: Pinky near mouth with other hand moving sinuously.'
    }),
    s('CAPIVARA', 'animais', 'Capivara', 'Capybara', '🐾', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Dentes superiores visíveis com mão marcando focinho largo e corpo roliço manso.', hsEn: 'With empty hands: Curved hand indicating a broad contour before mouth.'
    }),
    s('TAMANDUA', 'animais', 'Tamanduá', 'Anteater', '🐾', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'face', motion: 'push', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'question',
      hsPt: 'Com mãos vazias: Braço/mão alongando focinho bem comprido para frente com língua fina entrando no formigueiro.', hsEn: 'With empty hands: Gathered fingertips extending forward from face.'
    }),
    s('TATU', 'animais', 'Tatu', 'Armadillo', '🐾', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'close', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão esquerda em concha de casco com a outra mão enrolando por baixo em bola fechada.', hsEn: 'With empty hands: Cupped hand sheltering the other curled hand.'
    }),
    s('PAPAGAIO', 'animais', 'Papagaio', 'Parrot', '🐾', {
      f: ['curled', 'bent', 'curled', 'curled', 'curled'], loc: 'face', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão direita em gancho diante do nariz formando bico curvo abrindo e fechando em tagarelice.', hsEn: 'With empty hands: Bent index moving near nose.'
    }),
    s('ARARA', 'animais', 'Arara', 'Macaw', '🐾', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'open', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Bico curvo diante do rosto seguido de asas largas coloridas batendo amplamente.', hsEn: 'With empty hands: Curved hand near face with other open hand beside shoulder.'
    }),
    s('TUCANO', 'animais', 'Tucano', 'Toucan', '🐾', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'face', motion: 'push', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos unidas estendendo um bico bem longo e grosso à frente do nariz.', hsEn: 'With empty hands: Both hands joined and extending forward near nose.'
    }),
    s('CORUJA', 'animais', 'Coruja', 'Owl', '🐾', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'surprise',
      hsPt: 'Com mãos vazias: Duas mãos em O/C diante dos olhos girando o pescoço atento de um lado ao outro.', hsEn: 'With empty hands: Both curved hands framing eyes.'
    }),
    s('AGUIA', 'animais', 'Águia', 'Eagle', '🐾', {
      f: ['curled', 'bent', 'curled', 'curled', 'curled'], loc: 'face', motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Dedo indicador curvado na ponta do nariz em bico de rapina com olhar firme.', hsEn: 'With empty hands: Bent index curving near nose tip.'
    }),
    s('POMBA', 'animais', 'Pomba', 'Pigeon / Dove', '🐾', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos cruzadas pelos polegares batendo suavemente como asas brancas voando.', hsEn: 'With empty hands: Both open hands crossed at thumbs and fluttering.'
    }),
    s('FLAMINGO', 'animais', 'Flamingo', 'Flamingo', '🐾', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Braço longo e pescoço curvo com perna dobrada equilibrando suavemente.', hsEn: 'With empty hands: Curved raised forearm with gently bent wrist.'
    }),
    s('PAVAO', 'animais', 'Pavão', 'Peacock', '🐾', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'open', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos abertas em leque gigante atrás da cabeça/costas exibindo penas abertas.', hsEn: 'With empty hands: Both spread hands opening beside head.'
    }),
    s('AVESTRUZ', 'animais', 'Avestruz', 'Ostrich', '🐾', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Braço erguido em pescoço bem longo e cabeça pequena olhando para os lados.', hsEn: 'With empty hands: Upright forearm with curved hand near head.'
    }),
    s('BEIJA_FLOR', 'animais', 'Beija-flor', 'Hummingbird', '🐾', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Indicador fino vibrando rápido diante de uma flor na outra mão sem pousar.', hsEn: 'With empty hands: Index vibrating before the other cupped palm.'
    }),
    s('BOTO', 'animais', 'Boto', 'River dolphin', '🐾', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão fazendo salto suave em arco baixo na água amazônica com focinho fino.', hsEn: 'With empty hands: Flat hand tracing a soft low arc.'
    }),
    s('PREGUICA_ANIMAL', 'animais', 'Bicho-preguiça', 'Sloth', '🐾', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mãos em garras penduradas movendo-se em câmera lenta extrema no galho.', hsEn: 'With empty hands: Both softly curled hands hanging in a slow pose.'
    }),
    s('BORBOLETA', 'insetos', 'Borboleta', 'Butterfly', '🦋', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos abertas cruzadas pelos polegares batendo suavemente como asas delicadas.', hsEn: 'With empty hands: Both open hands crossed at thumbs and fluttering.'
    }),
    s('JOANINHA', 'insetos', 'Joaninha', 'Ladybug', '🦋', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'arm', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em concha pequena pousada no braço com dedos marcando pintinhas pretas nas asas.', hsEn: 'With empty hands: Cupped hand resting above opposite forearm.'
    }),
    s('GAFANHOTO', 'insetos', 'Gafanhoto', 'Grasshopper', '🦋', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Dedos dobrados em patas traseiras dando um salto longo rápido para cima e à frente.', hsEn: 'With empty hands: Bent fingers springing upward and forward.'
    }),
    s('MOSCA', 'insetos', 'Mosca', 'Fly', '🦋', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'face', motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Dedo indicador zumbindo em voltas irritantes diante do rosto e mão espantando.', hsEn: 'With empty hands: Index circling before face while other palm shoos.'
    }),
    s('MINHOCA', 'insetos', 'Minhoca', 'Earthworm', '🦋', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'question',
      hsPt: 'Com mãos vazias: Dedo indicador direito rastejando em ondas lentas sobre a palma esquerda.', hsEn: 'With empty hands: Index undulating above the other open palm.'
    }),
    s('CARACOL', 'insetos', 'Caracol', 'Snail', '🦋', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'straight', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Punho esquerdo fechado de concha com dois dedos em anteninhas saindo devagar por baixo.', hsEn: 'With empty hands: Two fingers extending beneath the other fist.'
    }),
    s('FUTSAL', 'esportes', 'Futsal', 'Futsal', '🏅', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'straight', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Sinal de futebol em quadra fechada desenhando retângulo curto com chute rápido.', hsEn: 'With empty hands: Hands tracing a short contour with fingers flicking forward.'
    }),
    s('HANDEBOL', 'esportes', 'Handebol', 'Handball', '🏅', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'push', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em concha erguida atrás do ombro arremessando a bola com força à frente.', hsEn: 'With empty hands: Cupped hand raised behind shoulder in throwing mime.'
    }),
    s('ATLETISMO', 'esportes', 'Atletismo', 'Athletics / Track', '🏅', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Braços dobrados correndo com velocidade em pista reta diante do tronco.', hsEn: 'With empty hands: Both bent arms alternating in a running pose.'
    }),
    s('GINASTICA', 'esportes', 'Ginástica', 'Gymnastics', '🏅', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Braços estendidos em equilíbrio e giro acrobático leve no ar.', hsEn: 'With empty hands: Both open hands extending sideways in balance.'
    }),
    s('BOXE', 'esportes', 'Boxe', 'Boxing', '🏅', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'face', motion: 'push', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Dois punhos fechados diante do rosto alternando socos rápidos de treino no ar.', hsEn: 'With empty hands: Both bare fists alternating in a guard pose.'
    }),
    s('CICLISMO', 'esportes', 'Ciclismo', 'Cycling', '🏅', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos segurando guidão baixo enquanto pedalam em ritmo rápido de corrida.', hsEn: 'With empty hands: Both empty fists rotating before lower chest.'
    }),
    s('PING_PONG', 'esportes', 'Tênis de mesa (Ping-pong)', 'Table tennis', '🏅', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão direita segurando raquete pequena rebatendo bolinha leve em vai-e-vem rápido.', hsEn: 'With empty hands: Closed hand making a quick sideways batting mime.'
    }),
    s('FUTEVOLEI', 'esportes', 'Futevôlei', 'Footvolley', '🏅', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em rede alta enquanto a outra simula cabeceio/chute passando a bola por cima.', hsEn: 'With empty hands: Curved hand arcing over the other upright palm.'
    }),
    s('VOLEI_PRAIA', 'esportes', 'Vôlei de praia', 'Beach volleyball', '🏅', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mãos fazendo toque de vôlei para cima combinado com sinal de areia/praia.', hsEn: 'With empty hands: Both cupped hands rising above forehead.'
    }),
    s('GOLFE', 'esportes', 'Golfe', 'Golf', '🏅', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos juntas segurando taco longo realizando tacada suave em arco por baixo.', hsEn: 'With empty hands: Both fists together in a low swinging mime.'
    }),
    s('BEISEBOL', 'esportes', 'Beisebol', 'Baseball', '🏅', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos segurando taco sobre o ombro girando firme em rebatida horizontal.', hsEn: 'With empty hands: Both fists beside shoulder in a horizontal swing.'
    }),
    s('FUTEBOL_AMERICANO', 'esportes', 'Futebol americano', 'American football', '🏅', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'push', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Dedos entrelaçados chocando ombros com arremesso de bola oval à frente.', hsEn: 'With empty hands: Both hands loosely interlaced and moving forward.'
    }),
    s('REMO', 'esportes', 'Remo / Canoagem', 'Rowing', '🏅', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'close', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos puxando dois remos paralelos para trás em ritmo sincronizado.', hsEn: 'With empty hands: Both fists pulling toward torso together.'
    }),
    s('HIPISMO', 'esportes', 'Hipismo', 'Equestrian', '🏅', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos segurando rédeas à frente balançando em ritmo suave de galope a cavalo.', hsEn: 'With empty hands: Both curled hands rocking gently before chest.'
    }),
    s('ESGRIMA', 'esportes', 'Esgrima', 'Fencing', '🏅', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'push', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita avançando com florete fino reto à frente enquanto a esquerda equilibra atrás.', hsEn: 'With empty hands: Right fist extending straight forward.'
    }),
    s('ESCALADA', 'esportes', 'Escalada', 'Climbing', '🏅', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos em garra alternando pegadas subindo uma parede vertical.', hsEn: 'With empty hands: Both curved hands alternating upward at different heights.'
    }),
    s('YOGA', 'esportes', 'Yoga', 'Yoga', '🏅', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Palmas unidas diante do peito ou braços erguidos em postura equilibrada.', hsEn: 'With empty hands: Palms joined calmly before chest.'
    }),
    s('PILATES', 'esportes', 'Pilates', 'Pilates', '🏅', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'open', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Braços estendidos em alongamento firme e respiração alinhada no centro.', hsEn: 'With empty hands: Both flat hands extending forward and outward.'
    }),
    s('PARAOLIMPIADAS', 'esportes', 'Paraolimpíadas', 'Paralympics', '🏅', {
      f: ['bent', 'bent', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'close', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Sinal de olimpíadas em elos combinado com inclusão esportiva adaptada.', hsEn: 'With empty hands: Both circular finger configurations approaching.'
    }),
    s('SURDOLIMPIADAS', 'esportes', 'Surdolimpíadas', 'Deaflympics', '🏅', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'cheek', motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Sinal de surdo combinado com aros olímpicos celebrando atletas surdos.', hsEn: 'With empty hands: Index near ear with other curved hand before chest.'
    }),
    s('GOL', 'esportes', 'Gol!', 'Goal!', '🏅', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos erguidas vibrando enquanto a bola entra na rede.', hsEn: 'With empty hands: Both open hands raised in celebration.'
    }),
    s('ARBITRO', 'esportes', 'Árbitro / Juiz esportivo', 'Referee', '🏅', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão levando apito à boca e erguendo cartão retangular acima da cabeça.', hsEn: 'With empty hands: Pinching hand near lips with other palm raised.'
    }),
    s('CAMPEAO', 'esportes', 'Campeão', 'Champion', '🏅', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Dois punhos erguidos no alto celebrando o primeiro lugar no pódio.', hsEn: 'With empty hands: Both empty fists raised above shoulders.'
    }),
    s('MEDALHA', 'esportes', 'Medalha', 'Medal', '🏅', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'neck', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mãos desenhando fita ao redor do pescoço e disco redondo apoiado no centro do peito.', hsEn: 'With empty hands: Both index fingers tracing from neck toward chest.'
    }),
    s('PIANO', 'musica_instrumentos', 'Piano / Teclado', 'Piano', '🎵', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Dez dedos das duas mãos tocando teclas horizontais alternadamente no ar.', hsEn: 'With empty hands: Ten naturally curved fingers tapping empty air.'
    }),
    s('BATERIA_MUSICA', 'musica_instrumentos', 'Bateria (instrumento)', 'Drums', '🎵', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos segurando baquetas batendo em ritmo alternado nos pratos e tambores.', hsEn: 'With empty hands: Both empty fists making alternate downward strokes.'
    }),
    s('GUITARRA', 'musica_instrumentos', 'Guitarra', 'Electric guitar', '🎵', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão esquerda no braço do instrumento inclinado enquanto a direita palheta rápido as cordas.', hsEn: 'With empty hands: Right fingers making rhythmic strokes with left hand near shoulder.'
    }),
    s('VIOLINO', 'musica_instrumentos', 'Violino', 'Violin', '🎵', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Queixo apoiado no ombro esquerdo enquanto a mão direita passa o arco suavemente vai-e-vem.', hsEn: 'With empty hands: Right pinching hand sliding sideways with chin tilted left.'
    }),
    s('FLAUTA', 'musica_instrumentos', 'Flauta', 'Flute', '🎵', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos alinhadas na horizontal ao lado da boca dedilhando os furos da flauta transversal.', hsEn: 'With empty hands: Both hands aligned beside mouth with fingers bending.'
    }),
    s('TROMPETE', 'musica_instrumentos', 'Trompete', 'Trumpet', '🎵', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chin', motion: 'push', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mãos diante da boca pressionando três pistos no alto enquanto sopra.', hsEn: 'With empty hands: Hands before mouth with three fingers pressing gently.'
    }),
    s('SAXOFONE', 'musica_instrumentos', 'Saxofone', 'Saxophone', '🎵', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos segurando instrumento curvo descendo diante do tronco dedilhando chaves.', hsEn: 'With empty hands: Both curved hands staggered vertically and tapping.'
    }),
    s('SANFONA', 'musica_instrumentos', 'Sanfona / Acordeão', 'Accordion', '🎵', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos abertas diante do peito abrindo e fechando o fole em sanfona.', hsEn: 'With empty hands: Both open hands moving apart and together.'
    }),
    s('PANDEIRO', 'musica_instrumentos', 'Pandeiro', 'Tambourine', '🎵', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão esquerda segurando aro enquanto a direita bate e balança o pandeiro com ritmo.', hsEn: 'With empty hands: Right palm approaching the other upright palm.'
    }),
    s('TAMBOR', 'musica_instrumentos', 'Tambor', 'Drum', '🎵', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos com baquetas batendo firmemente sobre a superfície redonda de um tambor à frente.', hsEn: 'With empty hands: Both empty fists making downward strokes.'
    }),
    s('HARPA', 'musica_instrumentos', 'Harpa', 'Harp', '🎵', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos dedilhando cordas verticais de cima para baixo em movimento gracioso.', hsEn: 'With empty hands: Both hands plucking empty vertical space.'
    }),
    s('BERIMBAU', 'musica_instrumentos', 'Berimbau', 'Berimbau', '🎵', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão esquerda segurando arco vertical enquanto a direita bate com baqueta e caxixi na corda.', hsEn: 'With empty hands: Right pinch tapping near upright left fist.'
    }),
    s('CARRINHO_BRINQUEDO', 'criancas', 'Carrinho (brinquedo)', 'Toy car', '🧩', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão direita em concha empurrando um carrinho pequeno em curvas sobre o chão/palma.', hsEn: 'With empty hands: Cupped hand gliding above other palm.'
    }),
    s('PIPA', 'criancas', 'Pipa', 'Kite', '🧩', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'close', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos segurando e puxando linha fina guiando uma pipa alta no céu.', hsEn: 'With empty hands: Both pinching hands staggered and pulling gently.'
    }),
    s('PIAO', 'criancas', 'Pião', 'Spinning top', '🧩', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita lançando corda e indicador girando rápido em pião sobre a palma esquerda.', hsEn: 'With empty hands: Index rotating above the other palm.'
    }),
    s('QUEBRA_CABECA', 'criancas', 'Quebra-cabeça', 'Jigsaw puzzle', '🧩', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'close', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos em pinça encaixando peças recortadas juntas sobre a mesa.', hsEn: 'With empty hands: Both empty pinches approaching each other.'
    }),
    s('LEGO', 'criancas', 'Lego / Blocos', 'Building blocks', '🧩', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos empilhando e pressionando bloquinhos uns sobre os outros com encaixe firme.', hsEn: 'With empty hands: Curved hands pressing downward in a stacking mime.'
    }),
    s('URSO_PELUCIA', 'criancas', 'Urso de pelúcia', 'Teddy bear', '🧩', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'close', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Braços abraçando um ursinho macio fofo contra o peito com carinho.', hsEn: 'With empty hands: Both arms curved toward chest in an empty embrace.'
    }),
    s('BAMBOLE', 'criancas', 'Bambolê', 'Hula hoop', '🧩', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Quadril e mãos desenhando círculo horizontal ao redor da cintura girando o aro.', hsEn: 'With empty hands: Both open hands tracing a horizontal circle.'
    }),
    s('PULAR_CORDA', 'criancas', 'Pular corda', 'Jump rope', '🧩', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos girando as pontas da corda nos dois lados do corpo em movimento contínuo.', hsEn: 'With empty hands: Both empty fists rotating beside lower chest.'
    }),
    s('PATINS', 'criancas', 'Patins', 'Roller skates', '🧩', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos planas deslizando alternadamente para os lados em curvas suaves como patinando.', hsEn: 'With empty hands: Both flat hands sliding alternately outward.'
    }),
    s('XADREZ', 'criancas', 'Xadrez', 'Chess', '🧩', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em pinça movendo peça em L ou linha reta sobre o tabuleiro quadriculado.', hsEn: 'With empty hands: Pinching fingers moving above the other palm.'
    }),
    s('BARALHO', 'criancas', 'Baralho / Cartas', 'Playing cards', '🧩', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos embaralhando cartas rapidamente e distribuindo na mesa.', hsEn: 'With empty hands: Both cupped hands alternating in a shuffling mime.'
    }),
    s('DOMINO', 'criancas', 'Dominó', 'Dominoes', '🧩', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em pinça colocando pedrinha retangular encostando na fileira da mesa.', hsEn: 'With empty hands: Empty pinching fingers lowering toward other palm.'
    }),
    s('DADO', 'criancas', 'Dado', 'Dice', '🧩', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão direita fechada sacudindo um dado dentro da palma e lançando sobre a mesa.', hsEn: 'With empty hands: Empty closed hand shaking and tilting toward other palm.'
    }),
    s('MASSINHA', 'criancas', 'Massinha', 'Playdough', '🧩', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'close', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos apertando e modelando massa macia em formas divertidas.', hsEn: 'With empty hands: Both curved hands pressing gently inward.'
    }),
    s('BALAO_FESTA', 'criancas', 'Bexiga / Balão', 'Balloon', '🧩', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'open', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'surprise',
      hsPt: 'Com mãos vazias: Duas mãos abrindo em esfera grande e amarrando o nó na base.', hsEn: 'With empty hands: Both curved hands expanding apart while cheeks puff.'
    }),
    s('GANGORRA', 'criancas', 'Gangorra', 'Seesaw', '🧩', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Braço ou antebraço inclinado balançando um lado sobe e o outro desce alternadamente.', hsEn: 'With empty hands: Forearms tilting alternately up and down.'
    }),
    s('AMARELINHA', 'criancas', 'Amarelinha', 'Hopscotch', '🧩', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Dois dedos saltando alternadamente em um pé e dois pés sobre quadrados desenhados.', hsEn: 'With empty hands: Bent index and middle hopping above other palm.'
    }),
    s('ESCONDE_ESCONDE', 'criancas', 'Esconde-esconde', 'Hide and seek', '🧩', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'face', motion: 'open', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos cobrindo os olhos contando e depois abrindo rápido procurando os amigos.', hsEn: 'With empty hands: Both hands pulling away to reveal eyes.'
    }),
    s('ACAMPAR', 'natureza_viagem', 'Acampar / Acampamento', 'Camping', '🏕️', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos unindo as pontas dos dedos em triângulo de barraca montada na natureza.', hsEn: 'With empty hands: Both hands joining fingertips in a triangular pose.'
    }),
    s('BARRACA', 'natureza_viagem', 'Barraca', 'Tent', '🏕️', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos inclinadas formando teto triangular de lona com entrada aberta no centro.', hsEn: 'With empty hands: Both inclined flat hands forming an inverted V pose.'
    }),
    s('FOGUEIRA', 'natureza_viagem', 'Fogueira', 'Campfire', '🏕️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Dedos abertos das duas mãos subindo tremulando como chamas acima de lenha cruzada.', hsEn: 'With empty hands: Both spread hands fluttering upward.'
    }),
    s('LANTERNA', 'natureza_viagem', 'Lanterna', 'Flashlight', '🏕️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'push', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em S estendida à frente abrindo feixe de luz em cone para adiante.', hsEn: 'With empty hands: Empty fist extending forward.'
    }),
    s('SACO_DORMIR', 'natureza_viagem', 'Saco de dormir', 'Sleeping bag', '🏕️', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão puxando zíper lateral subindo até o peito com gesto de dormir dentro.', hsEn: 'With empty hands: Pinching fingers moving upward beside chest.'
    }),
    s('BUSSOLA', 'natureza_viagem', 'Bússola', 'Compass', '🏕️', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão esquerda em base redonda enquanto o indicador direito gira apontando para o Norte.', hsEn: 'With empty hands: Index circling above the other cupped palm.'
    }),
    s('CORDA', 'natureza_viagem', 'Corda', 'Rope', '🏕️', {
      f: ['bent', 'bent', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos em F/pinça puxando e esticando um fio grosso trançado entre si.', hsEn: 'With empty hands: Both empty pinches pulling outward.'
    }),
    s('CANIVETE', 'natureza_viagem', 'Canivete', 'Pocket knife', '🏕️', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], motion: 'open', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Polegar abrindo uma lâmina dobrável de dentro do punho fechado da mão esquerda.', hsEn: 'With empty hands: Thumb opening beside the other closed fist.'
    }),
    s('REPELENTE', 'natureza_viagem', 'Repelente', 'Insect repellent', '🏕️', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'arm', motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão espantando mosquito seguido de spray/creme passando pelos braços.', hsEn: 'With empty hands: Open hand sweeping along opposite forearm.'
    }),
    s('REDE_DESCANSO', 'natureza_viagem', 'Rede (descanso)', 'Hammock', '🏕️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Dois braços cruzados balançando devagar de um lado para o outro em descanso.', hsEn: 'With empty hands: Both empty arms crossing loosely in a resting pose.'
    }),
    s('LENHA', 'natureza_viagem', 'Lenha', 'Firewood', '🏕️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Dois braços ou mãos carregando troncos empilhados e rachando madeira para fogo.', hsEn: 'With empty hands: Both cupped hands in a carrying mime.'
    }),
    s('ESCOTEIRO', 'natureza_viagem', 'Escoteiro', 'Scout', '🏕️', {
      f: ['curled', 'ext', 'ext', 'ext', 'curled'], loc: 'forehead', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita com três dedos médios erguidos na têmpora em saudação escoteira.', hsEn: 'With empty hands: Three upright fingers beside temple in salute.'
    }),
    s('AREIA', 'praia', 'Areia', 'Sand', '🏖️', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Dedos esfregando suavemente os grãos finos deixando cair entre os dedos.', hsEn: 'With empty hands: Thumb and index rubbing above the other palm.'
    }),
    s('ONDA', 'praia', 'Onda', 'Wave', '🏖️', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita plana subindo e quebrando em curva alta como onda do mar.', hsEn: 'With empty hands: Flat hand rising and curling downward.'
    }),
    s('CONCHA', 'praia', 'Concha', 'Seashell', '🏖️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'open', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos em concha unidas pela base abrindo suavemente mostrando dentro.', hsEn: 'With empty hands: Both cupped hands opening gently from joined bases.'
    }),
    s('PROTETOR_SOLAR', 'praia', 'Protetor solar', 'Sunscreen', '🏖️', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'cheek', motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão espremendo creme e espalhando suavemente sobre bochechas e braços ao sol.', hsEn: 'With empty hands: Open palm gliding gently along cheek.'
    }),
    s('GUARDA_SOL', 'praia', 'Guarda-sol', 'Beach umbrella', '🏖️', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em punho empurrando cabo para cima abrindo uma grande cobertura redonda alta.', hsEn: 'With empty hands: Empty fist pushing upward above shoulder.'
    }),
    s('CADEIRA_PRAIA', 'praia', 'Cadeira de praia', 'Beach chair', '🏖️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mãos abrindo cadeira dobrável e inclinando para trás em descanso ao sol.', hsEn: 'With empty hands: Both open hands moving outward while body leans back.'
    }),
    s('BIQUINI', 'praia', 'Biquíni', 'Bikini', '🏖️', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'neck', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mãos desenhando amarração nas costas/pescoço e laterais da cintura em duas peças.', hsEn: 'With empty hands: Both empty pinches beside neck miming a tie.'
    }),
    s('SUNGA', 'praia', 'Sunga', 'Swim trunks', '🏖️', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos em L marcando lateral curta na linha do quadril para banho de mar.', hsEn: 'With empty hands: Both L-hands marking a short low contour.'
    }),
    s('BOIA', 'praia', 'Boia', 'Swim ring / Float', '🏖️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos desenhando um círculo inflado ao redor da cintura flutuando na água.', hsEn: 'With empty hands: Both curved hands tracing a broad circle.'
    }),
    s('CASTELO_AREIA', 'praia', 'Castelo de areia', 'Sandcastle', '🏖️', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mãos virando baldinho imaginário e modelando torres na areia.', hsEn: 'With empty hands: Cupped hand tilting above the other palm.'
    }),
    s('LANCHA', 'praia', 'Lancha', 'Speedboat', '🏖️', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'push', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em proa cortando a água em alta velocidade para frente deixando rastro.', hsEn: 'With empty hands: Flat joined fingers slicing forward through empty air.'
    }),
    s('SALVA_VIDAS', 'praia', 'Salva-vidas', 'Lifeguard', '🏖️', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'push', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mãos observando o mar e jogando boia ligada a corda para resgate.', hsEn: 'With empty hands: One hand shading brow while other extends forward.'
    }),
    s('DIA_DAS_MAES', 'cidadania_datas', 'Dia das Mães', 'Mother\'s Day', '🎉', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'cheek', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Sinal de dia no rosto seguido de mão beijando suavemente a bochecha em mãe.', hsEn: 'With empty hands: Fingertips touching cheek in a gentle kiss mime.'
    }),
    s('DIA_DOS_PAIS', 'cidadania_datas', 'Dia dos Pais', 'Father\'s Day', '🎉', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Sinal de dia seguido de mão beijando as costas da outra mão em pai.', hsEn: 'With empty hands: Lips approaching the back of the other hand.'
    }),
    s('DIA_DAS_CRIANCAS', 'cidadania_datas', 'Dia das Crianças', 'Children\'s Day', '🎉', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Sinal de dia combinado com mão marcando altura baixa de criança em festa.', hsEn: 'With empty hands: Flat hand marking a low height.'
    }),
    s('DIA_NAMORADOS', 'cidadania_datas', 'Dia dos Namorados', 'Valentine\'s Day', '🎉', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'close', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Sinal de dia seguido das mãos batendo os dedos médios e polegares em namorar.', hsEn: 'With empty hands: Both middle fingers and thumbs approaching gently.'
    }),
    s('FESTA_JUNINA', 'cidadania_datas', 'Festa Junina / São João', 'June Festival', '🎉', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mãos desenhando fogueira acesa e bandeirinhas triangulares penduradas no alto.', hsEn: 'With empty hands: Both open hands tracing a soft rising arc.'
    }),
    s('FORMATURA', 'cidadania_datas', 'Formatura', 'Graduation', '🎉', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão ajustando capelo quadrado na cabeça e jogando o canudo/chapéu para o alto.', hsEn: 'With empty hands: One hand near head while other rises openly.'
    }),
    s('PAPAI_NOEL', 'cidadania_datas', 'Papai Noel', 'Santa Claus', '🎉', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chin', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos descendo do queixo em barba longa fofa e saco de presentes nas costas.', hsEn: 'With empty hands: Both open hands descending from sides of chin.'
    }),
    s('ARVORE_NATAL', 'cidadania_datas', 'Árvore de Natal', 'Christmas tree', '🎉', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos desenhando cone de pinheiro de cima para baixo com brilho de luzes.', hsEn: 'With empty hands: Both flat hands widening downward.'
    }),
    s('PRESEPIO', 'cidadania_datas', 'Presépio', 'Nativity scene', '🎉', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'close', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Mãos formando cabana pequena acolhendo manjedoura no centro com respeito.', hsEn: 'With empty hands: Both inclined hands joining fingertips before chest.'
    }),
    s('RENA', 'cidadania_datas', 'Rena', 'Reindeer', '🎉', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos abertas com dedos esticados saindo das têmporas em galhos de chifres grandes.', hsEn: 'With empty hands: Both spread hands rising beside temples.'
    }),
    s('SINO', 'cidadania_datas', 'Sino', 'Bell', '🎉', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'oscillate', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão direita em S balançando no alto e batendo como badalo de sino natalino.', hsEn: 'With empty hands: Empty fist rocking above shoulder.'
    }),
    s('GUIRLANDA', 'cidadania_datas', 'Guirlanda', 'Wreath', '🎉', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Dois indicadores desenhando um círculo grande na parede com laço no topo.', hsEn: 'With empty hands: Both index fingers tracing a circular movement.'
    }),
    s('CEIA', 'cidadania_datas', 'Ceia', 'Christmas Eve dinner', '🎉', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chin', motion: 'circle', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Sinal de noite escura seguido de mesa farta com família comendo junta.', hsEn: 'With empty hands: Gathered fingertips near mouth with other palm below.'
    }),
    s('PANETONE', 'cidadania_datas', 'Panetone', 'Panettone', '🎉', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mãos desenhando pão alto arredondado no topo cortando uma fatia vertical.', hsEn: 'With empty hands: Flat hand descending beside the other cupped palm.'
    }),
    s('FOGOS_ARTIFICIO', 'cidadania_datas', 'Fogos de artifício', 'Fireworks', '🎉', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'surprise',
      hsPt: 'Com mãos vazias: Duas mãos fechadas subindo rápido e explodindo os dedos em brilho no céu.', hsEn: 'With empty hands: Both spread hands opening upward.'
    }),
    s('BRINDE', 'cidadania_datas', 'Brinde', 'Toast (celebration)', '🎉', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'close', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos segurando taças erguidas tocando suavemente no centro em comemoração.', hsEn: 'With empty hands: Both empty curled hands approaching in celebration.'
    }),
    s('MEIA_NOITE', 'cidadania_datas', 'Meia-noite', 'Midnight', '🎉', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'arm', motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.',
      hsPt: 'Com mãos vazias: Dois ponteiros imaginários no pulso apontando juntos exatamente para o topo (12 horas).', hsEn: 'With empty hands: Index pointing up above the opposite bare wrist.'
    }),
    s('TRENO', 'cidadania_datas', 'Trenó', 'Sleigh', '🎉', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'arc', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos segurando rédeas deslizando em esquis curvos pelo céu.', hsEn: 'With empty hands: Both empty fists gliding gently forward.'
    }),
    s('HALLOWEEN', 'cidadania_datas', 'Halloween', 'Halloween', '🎉', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'circle', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos em garra curvadas diante dos olhos girando em clima assombrado.', hsEn: 'With empty hands: Both curved hands rotating beside eyes.'
    }),
    s('BRUXA', 'cidadania_datas', 'Bruxa', 'Witch', '🎉', {
      f: ['curled', 'bent', 'curled', 'curled', 'curled'], loc: 'face', motion: 'arc', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Dedo indicador curvado na ponta do nariz em nariz adunco seguido de chapéu pontudo.', hsEn: 'With empty hands: Bent index curving near nose.'
    }),
    s('FANTASMA', 'cidadania_datas', 'Fantasma', 'Ghost', '🎉', {
      f: ['bent', 'bent', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'up', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'surprise',
      hsPt: 'Com mãos vazias: Mão em F/garra puxando de baixo para cima ondulando como lençol flutuante.', hsEn: 'With empty hands: Curved hand rising in a wavy motion.'
    }),
    s('VAMPIRO', 'cidadania_datas', 'Vampiro', 'Vampire', '🎉', {
      f: ['curled', 'ext', 'curled', 'curled', 'ext'], loc: 'chin', motion: 'down', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Dois dedos indicador e mínimo em presas descendo da boca com capa levantada.', hsEn: 'With empty hands: Index and pinky pointing down near mouth.'
    }),
    s('ABOBORA', 'cidadania_datas', 'Abóbora', 'Pumpkin', '🎉', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'arc', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Duas mãos desenhando esfera gorda com gomos verticais e tampa no topo.', hsEn: 'With empty hands: Both curved hands tracing a broad round contour.'
    }),
    s('MORCEGO', 'cidadania_datas', 'Morcego', 'Bat', '🎉', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'oscillate', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos com dedos abertos batendo asas pretas diante dos ombros pendurado ao contrário.', hsEn: 'With empty hands: Both spread hands fluttering beside shoulders.'
    }),
    s('CAVEIRA', 'cidadania_datas', 'Caveira / Esqueleto', 'Skull', '🎉', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'tap', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Dedos em garra marcando órbitas fundas dos olhos e maxilar ósseo.', hsEn: 'With empty hands: Both curved hands framing eyes and jaw.'
    }),
    s('MONSTRO', 'cidadania_datas', 'Monstro', 'Monster', '🎉', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'push', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'surprise',
      hsPt: 'Com mãos vazias: Duas mãos em garras tensas erguidas perto dos ombros avançando em susto.', hsEn: 'With empty hands: Both curved hands extending in a playful scare.'
    }),
    s('ZUMBI', 'cidadania_datas', 'Zumbi', 'Zombie', '🎉', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], motion: 'push', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Dois braços estendidos rígidos à frente em passo lento.', hsEn: 'With empty hands: Both arms extended with relaxed flat hands.'
    }),
    s('SUSTO', 'cidadania_datas', 'Susto', 'Scare / Fright', '🎉', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'surprise',
      hsPt: 'Com mãos vazias: Duas mãos fechadas abrindo bruscamente no peito em sobressalto.', hsEn: 'With empty hands: Both hands opening abruptly near chest.'
    }),
    s('FANTASIA', 'cidadania_datas', 'Fantasia (traje)', 'Costume', '🎉', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'tap', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mãos mostrando máscara diante dos olhos seguida de roupa festiva diferente no corpo.', hsEn: 'With empty hands: Both curved hands forming a frame near eyes.'
    }),
    s('TEIA_ARANHA', 'cidadania_datas', 'Teia de aranha', 'Spiderweb', '🎉', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'open', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'question',
      hsPt: 'Com mãos vazias: Dedos abertos esticando fios radiais finos entre as duas mãos no canto.', hsEn: 'With empty hands: Both spread hands stretching outward in empty air.'
    }),
    s('CRUZEIRO', 'esportes', 'Cruzeiro', 'Cruzeiro EC', '🏅', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão direita desenhando cinco estrelas ou constelação em cruz no peito.', hsEn: 'With empty hands: Index tracing short crossing movements near chest.'
    }),
    s('ATLETICO_MG', 'esportes', 'Atlético Mineiro', 'Atlético-MG', '🏅', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], loc: 'forehead', motion: 'up', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão na testa formando crista de galo cantando com orgulho esportivo.', hsEn: 'With empty hands: Open hand raised with thumb near forehead.'
    }),
    s('FLUMINENSE', 'esportes', 'Fluminense', 'Fluminense FC', '🏅', {
      f: ['bent', 'bent', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão direita em F tocando o peito com listras tricolores verticais.', hsEn: 'With empty hands: F-hand lowering near chest.'
    }),
    s('EC_BAHIA', 'esportes', 'Bahia (EC)', 'EC Bahia', '🏅', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em B tocando o lado esquerdo do peito em escudo tricolor baiano.', hsEn: 'With empty hands: Flat hand touching left chest.'
    }),
    s('VITORIA_FC', 'esportes', 'Vitória (EC)', 'EC Vitória', '🏅', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em V cruzando o peito em listras rubro-negras baianas.', hsEn: 'With empty hands: V-hand moving diagonally across chest.'
    }),
    s('ATHLETICO_PR', 'esportes', 'Athletico-PR', 'Athletico-PR', '🏅', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em A/P marcando listras diagonais no peito em escudo paranaense.', hsEn: 'With empty hands: A-hand moving diagonally near chest.'
    }),
    s('CORITIBA', 'esportes', 'Coritiba', 'Coritiba FC', '🏅', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'slide', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em C marcando duas faixas horizontais verdes no centro do peito.', hsEn: 'With empty hands: C-hand tracing short horizontal movements.'
    }),
    s('FORTALEZA_FC', 'esportes', 'Fortaleza (EC)', 'Fortaleza EC', '🏅', {
      "f": [
        "bent",
        "bent",
        "ext",
        "ext",
        "ext"
      ],
      "loc": "chest",
      "motion": "push",
      "regPt": "O sinal específico do Fortaleza Esporte Clube ainda não foi confirmado; não se aplica automaticamente o sinal da cidade.",
      "regEn": "The specific Fortaleza Esporte Clube sign has not yet been confirmed; the city sign does not automatically apply.",
      "face": "happy",
      "hsPt": "Ilustração em revisão: realização do sinal ainda não confirmada.",
      "hsEn": "Illustration under review: sign production has not yet been confirmed.",
      "assessmentLimited": true,
      "movPt": "Na ilustração, a mão com círculo entre polegar e indicador avança à frente do peito",
      "movEn": "In the illustration, the hand with a thumb-index circle moves forward before the chest",
      "oriPt": "Na ilustração, a palma da mão circular fica voltada para a frente em posição oblíqua",
      "oriEn": "In the illustration, the circular hand’s palm faces forward at an oblique angle"
    }),
    s('CEARA_FC', 'esportes', 'Ceará (SC)', 'Ceará SC', '🏅', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'down', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em C no peito combinada com listras alvinegras do clube cearense.', hsEn: 'With empty hands: C-hand lowering near chest.'
    }),
    s('SPORT_RECIFE', 'esportes', 'Sport Recife', 'Sport Recife', '🏅', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'push', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em S combinada com rugido de leão em escudo rubro-negro.', hsEn: 'With empty hands: Closed hand near chest with strong expression.'
    }),
    s('GOIAS_FC', 'esportes', 'Goiás (EC)', 'Goiás EC', '🏅', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em G tocando o coração em verde e branco esmeraldino.', hsEn: 'With empty hands: G-hand touching heart gently.'
    }),
    s('AMERICA_MG', 'esportes', 'América-MG', 'América-MG', '🏅', {
      f: ['ext', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'tap', regPt: 'Referência visual didática; confirme a realização com instrutores e a comunidade surda local.', regEn: 'Educational visual reference; confirm its realization with instructors and the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em A tocando o peito com sinal de coelho mascote do clube.', hsEn: 'With empty hands: A-hand near chest with other V-hand beside temple.'
    }),
    s('REAL_MADRID', 'esportes', 'Real Madrid', 'Real Madrid', '🏅', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'arc', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão colocando coroa real acima da cabeça combinada com R-M no peito.', hsEn: 'With empty hands: Curved hand above head with other hand near chest.'
    }),
    s('BARCELONA', 'esportes', 'Barcelona', 'FC Barcelona', '🏅', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'down', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em B tocando o peito com faixas verticais azul-grená em sinal regional.', hsEn: 'With empty hands: Flat hand sliding downward near chest.'
    }),
    s('PSG', 'esportes', 'PSG (Paris)', 'PSG', '🏅', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'up', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão desenhando Torre Eiffel fina combinada com P-S-G no peito.', hsEn: 'With empty hands: Index tracing a thin upward contour.'
    }),
    s('MANCHESTER_CITY', 'esportes', 'Manchester City', 'Manchester City', '🏅', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'tap', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em M-C sobre o peito em azul-celeste com gesto de barco/escudo.', hsEn: 'With empty hands: Curved hand making a short motion at chest.'
    }),
    s('LIVERPOOL', 'esportes', 'Liverpool', 'Liverpool FC', '🏅', {
      f: ['ext', 'ext', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'tap', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em L batendo no coração em vermelho com gesto de ave liver bird.', hsEn: 'With empty hands: L-hand tapping heart gently.'
    }),
    s('BAYERN_MUNIQUE', 'esportes', 'Bayern de Munique', 'Bayern Munich', '🏅', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'slide', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em B no peito desenhando losangos bávaros inclinados.', hsEn: 'With empty hands: Flat hand moving diagonally near chest.'
    }),
    s('JUVENTUS', 'esportes', 'Juventus', 'Juventus', '🏅', {
      f: ['curled', 'curled', 'curled', 'curled', 'ext'], loc: 'chest', motion: 'down', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em J desenhando listras alvinegras verticais no peito.', hsEn: 'With empty hands: Extended pinky tracing a short hooked movement.'
    }),
    s('MILAN', 'esportes', 'Milan', 'AC Milan', '🏅', {
      f: ['curled', 'bent', 'bent', 'bent', 'curled'], loc: 'chest', motion: 'down', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em M no peito combinada com listras rubro-negras italianas.', hsEn: 'With empty hands: M-hand moving downward near chest.'
    }),
    s('INTER_MILAO', 'esportes', 'Inter de Milão', 'Inter Milan', '🏅', {
      f: ['curled', 'curled', 'curled', 'curled', 'ext'], loc: 'chest', motion: 'down', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão em I no peito combinada com listras azul e preto.', hsEn: 'With empty hands: Extended pinky lowering near chest.'
    }),
    s('BOCA_JUNIORS', 'esportes', 'Boca Juniors', 'Boca Juniors', '🏅', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'slide', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão direita marcando faixa horizontal larga amarela cruzando o peito azul.', hsEn: 'With empty hands: Flat hand tracing a wide horizontal movement.'
    }),
    s('RIVER_PLATE', 'esportes', 'River Plate', 'River Plate', '🏅', {
      f: ['curled', 'ext', 'ext', 'ext', 'ext'], loc: 'chest', motion: 'slide', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Mão direita traçando faixa vermelha diagonal do ombro direito ao quadril esquerdo.', hsEn: 'With empty hands: Flat hand tracing a diagonal across chest.'
    }),
    s('BENFICA', 'esportes', 'Benfica', 'SL Benfica', '🏅', {
      f: ['curled', 'bent', 'curled', 'curled', 'curled'], loc: 'face', motion: 'open', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Sinal de águia no nariz/asas seguido de B no peito em vermelho.', hsEn: 'With empty hands: Curved index near nose with other flat hand near chest.'
    }),
    s('SUPER_HEROI', 'herois_astrologia', 'Super-herói', 'Superhero', '✨', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'open', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Punhos na cintura com capa aberta e S no peito.', hsEn: 'With empty hands: Both empty fists at sides in a proud stance.'
    }),
    s('VILAO', 'herois_astrologia', 'Vilão', 'Villain', '✨', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'face', motion: 'circle', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Mãos em garra curvadas diante do rosto com olhar intenso.', hsEn: 'With empty hands: Both curved hands beside face with theatrical expression.'
    }),
    s('HOMEM_ARANHA', 'herois_astrologia', 'Homem-Aranha', 'Spider-Man', '✨', {
      f: ['ext', 'ext', 'curled', 'curled', 'ext'], motion: 'push', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão lançando teia com polegar, indicador e mínimo estendidos para frente.', hsEn: 'With empty hands: Thumb index and pinky extended with two fingers folded.'
    }),
    s('BATMAN', 'herois_astrologia', 'Batman', 'Batman', '✨', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'up', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Dois indicadores erguidos nos dois lados da cabeça formando orelhas pontudas da máscara.', hsEn: 'With empty hands: Both index fingers rising beside temples.'
    }),
    s('SUPERMAN', 'herois_astrologia', 'Superman', 'Superman', '✨', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'open', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos abrindo a camisa no peito revelando o emblema em S.', hsEn: 'With empty hands: Both empty hands opening apart before intact shirt.'
    }),
    s('MULHER_MARAVILHA', 'herois_astrologia', 'Mulher-Maravilha', 'Wonder Woman', '✨', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'close', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Dois antebraços cruzados em X diante do peito com braceletes defensivos.', hsEn: 'With empty hands: Both bare forearms crossed before chest.'
    }),
    s('HULK', 'herois_astrologia', 'Hulk', 'Hulk', '✨', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'open', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'negation',
      hsPt: 'Com mãos vazias: Dois punhos gigantes erguidos flexionando músculos enormes dos braços.', hsEn: 'With empty hands: Both fists raised with normally proportioned arms.'
    }),
    s('HOMEM_FERRO', 'herois_astrologia', 'Homem de Ferro', 'Iron Man', '✨', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'push', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Palma direita estendida para frente disparando repulsor do centro da mão.', hsEn: 'With empty hands: Clean bare open palm extended forward.'
    }),
    s('CAPITAO_AMERICA', 'herois_astrologia', 'Capitão América', 'Captain America', '✨', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'chest', motion: 'arc', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Braço esquerdo segurando escudo redondo à frente protegendo o peito.', hsEn: 'With empty hands: Curved hand raised protectively before chest.'
    }),
    s('THOR', 'herois_astrologia', 'Thor', 'Thor', '✨', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'up', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita girando martelo pesado pelo cabo e erguendo ao céu com raio.', hsEn: 'With empty hands: Empty fist raised above shoulder.'
    }),
    s('WOLVERINE', 'herois_astrologia', 'Wolverine', 'Wolverine', '✨', {
      f: ['curled', 'ext', 'ext', 'ext', 'curled'], motion: 'push', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'negation',
      hsPt: 'Com mãos vazias: Três dedos esticados saindo entre os nós dos dedos como garras de metal.', hsEn: 'With empty hands: Three natural fingers extended forward.'
    }),
    s('CORINGA', 'herois_astrologia', 'Coringa', 'Joker', '✨', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'cheek', motion: 'open', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Dois indicadores puxando os cantos da boca para cima em sorriso exagerado.', hsEn: 'With empty hands: Both index fingers near mouth corners with broad smile.'
    }),
    s('SIGNO', 'herois_astrologia', 'Signo / Horóscopo', 'Zodiac sign', '✨', {
      f: ['curled', 'curled', 'curled', 'curled', 'curled'], motion: 'circle', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'question',
      hsPt: 'Com mãos vazias: Mão em S girando suavemente perto das estrelas no alto indicando astrologia.', hsEn: 'With empty hands: Closed hand circling gently beside head.'
    }),
    s('ESTRELA', 'herois_astrologia', 'Estrela', 'Star', '✨', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], loc: 'forehead', motion: 'tap', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Dois dedos indicadores tocando-se no alto piscando alternadamente em brilho.', hsEn: 'With empty hands: Both index fingertips touching above eye level.'
    }),
    s('PLANETA', 'herois_astrologia', 'Planeta', 'Planet', '✨', {
      f: ['curled', 'ext', 'curled', 'curled', 'curled'], motion: 'circle', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão esquerda fechada em esfera enquanto o indicador direito orbita ao redor.', hsEn: 'With empty hands: Index moving around the other closed fist.'
    }),
    s('ARIES', 'herois_astrologia', 'Áries', 'Aries', '✨', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'arc', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos curvando das têmporas para trás desenhando chifres de carneiro.', hsEn: 'With empty hands: Both curved hands moving backward beside temples.'
    }),
    s('GEMEOS_SIGNO', 'herois_astrologia', 'Gêmeos (signo)', 'Gemini', '✨', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'chest', motion: 'straight', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.', face: 'happy',
      hsPt: 'Com mãos vazias: Dois dedos em V mostrando duas pessoas gêmeas lado a lado no zodíaco.', hsEn: 'With empty hands: Both V-hands side by side before chest.'
    }),
    s('CANCER_SIGNO', 'herois_astrologia', 'Câncer (signo)', 'Cancer (zodiac)', '✨', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], loc: 'chest', motion: 'open', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos em pinça abrindo e fechando como garras laterais de caranguejo.', hsEn: 'With empty hands: Both empty thumb-index pinches opening gently.'
    }),
    s('VIRGEM_SIGNO', 'herois_astrologia', 'Virgem (signo)', 'Virgo', '✨', {
      f: ['curled', 'ext', 'ext', 'curled', 'curled'], loc: 'cheek', motion: 'down', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão direita em V deslizando suavemente na lateral do queixo ou bochecha.', hsEn: 'With empty hands: V-hand gliding down beside cheek and chin.'
    }),
    s('LIBRA_SIGNO', 'herois_astrologia', 'Libra', 'Libra', '✨', {
      f: ['ext', 'ext', 'ext', 'ext', 'ext'], motion: 'oscillate', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Duas mãos abertas nivelando pratos de balança em perfeito equilíbrio.', hsEn: 'With empty hands: Both open palms held at equal height.'
    }),
    s('SAGITARIO', 'herois_astrologia', 'Sagitário', 'Sagittarius', '✨', {
      f: ['bent', 'bent', 'curled', 'curled', 'curled'], motion: 'close', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão esquerda estendida e direita puxando corda de arco mirando flecha ao alto.', hsEn: 'With empty hands: One hand extended while other pinches empty air near shoulder.'
    }),
    s('CAPRICORNIO', 'herois_astrologia', 'Capricórnio', 'Capricorn', '✨', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], loc: 'forehead', motion: 'arc', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em C saindo da testa em chifre curvo combinado com cauda de peixe.', hsEn: 'With empty hands: C-hand moving outward from forehead.'
    }),
    s('AQUARIO', 'herois_astrologia', 'Aquário', 'Aquarius', '✨', {
      f: ['bent', 'bent', 'bent', 'bent', 'bent'], motion: 'down', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão inclinando jarra imaginária despejando ondas de água fluindo para baixo.', hsEn: 'With empty hands: Cupped hand tilted above the other open palm.'
    }),
    s('JUPITER', 'herois_astrologia', 'Júpiter', 'Jupiter', '✨', {
      f: ['curled', 'curled', 'curled', 'curled', 'ext'], motion: 'circle', regPt: 'Variação regional: sinais de cultura pop, clubes, datas e signos podem variar entre regiões do Brasil; confirme com a comunidade surda local.', regEn: 'Regional variation: signs for pop culture, clubs, celebrations and zodiac signs may differ across Brazil; confirm with the local Deaf community.',
      hsPt: 'Com mãos vazias: Mão em J orbitando amplamente ao redor de um grande planeta imaginário no espaço.', hsEn: 'With empty hands: Extended pinky circling around the other closed fist.'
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
    { signId: 'PAZ', promptPt: 'Qual sentimento ou valor este sinal expressa?', promptEn: 'Which value does this sign express?', answer: 'PAZ', options: ['PAZ', 'AMOR', 'AJUDA', 'DOR'] },
    { signId: 'IA', promptPt: 'Qual conceito tecnológico este sinal representa?', promptEn: 'Which tech concept does this sign represent?', answer: 'IA', options: ['IA', 'ROBÔ', 'CELULAR', 'INTERNET'] },
    { signId: 'CACHORRO', promptPt: 'Qual animal este sinal representa?', promptEn: 'Which animal does this sign represent?', answer: 'CACHORRO', options: ['CACHORRO', 'GATO', 'CAVALO', 'LEÃO'] },
    { signId: 'SOL', promptPt: 'Qual astro este sinal representa?', promptEn: 'Which celestial body does this sign represent?', answer: 'SOL', options: ['SOL', 'LUA', 'TERRA', 'MARTE'] },
    { signId: 'PRAIA', promptPt: 'Qual lugar de lazer este sinal representa?', promptEn: 'Which leisure spot does this sign represent?', answer: 'PRAIA', options: ['PRAIA', 'PISCINA', 'ESCOLA', 'HOSPITAL'] },
    { signId: 'LIBRAS', promptPt: 'Qual língua este sinal representa?', promptEn: 'Which language does this sign represent?', answer: 'LIBRAS', options: ['LIBRAS', 'INGLÊS', 'ESPANHOL', 'FRANCÊS'] },
    { signId: 'DINHEIRO', promptPt: 'O que este sinal representa?', promptEn: 'What does this sign represent?', answer: 'DINHEIRO', options: ['DINHEIRO', 'BANCO', 'CARTÃO', 'CARO'] },
    { signId: 'CHUVA', promptPt: 'Qual fenômeno do clima é este?', promptEn: 'Which weather phenomenon is this?', answer: 'CHUVA', options: ['CHUVA', 'VENTO', 'CALOR', 'FRIO'] },
    { signId: 'MUSICA', promptPt: 'Qual atividade cultural é esta?', promptEn: 'Which cultural activity is this?', answer: 'MÚSICA', options: ['MÚSICA', 'DANÇAR', 'CINEMA', 'VIDEOGAME'] },
    { signId: 'SAUDADE', promptPt: 'Qual sentimento este sinal expressa?', promptEn: 'Which feeling does this sign express?', answer: 'SAUDADE', options: ['SAUDADE', 'MEDO', 'RAIVA', 'VERGONHA'] },
    { signId: 'LEGAL', promptPt: 'Qual gíria ou expressão é esta?', promptEn: 'Which slang expression is this?', answer: 'LEGAL', options: ['LEGAL', 'MENTIRA', 'CHATO', 'CREDO'] },
    { signId: 'TRISTE', promptPt: 'Observe a expressão facial! Qual emoção é esta?', promptEn: 'Watch the facial expression! Which emotion is this?', answer: 'TRISTE', options: ['TRISTE', 'SURPRESO', 'FELIZ', 'BRAVO'] },
    { signId: 'JANEIRO', promptPt: 'Qual mês do ano este sinal representa?', promptEn: 'Which month of the year does this sign represent?', answer: 'JANEIRO', options: ['JANEIRO', 'FEVEREIRO', 'MARÇO', 'DEZEMBRO'] },
    { signId: 'BOM_DIA', promptPt: 'Qual cumprimento este sinal representa?', promptEn: 'Which greeting does this sign represent?', answer: 'BOM DIA', options: ['BOM DIA', 'BOA NOITE', 'TCHAU', 'DESCULPA'] },
    { signId: 'UAI', promptPt: 'Qual expressão regional mineira é esta?', promptEn: 'Which Minas Gerais regional expression is this?', answer: 'UAI', options: ['UAI', 'OXENTE', 'BAH / TCHÊ', 'EITA'] },
    { signId: 'CAPOEIRA', promptPt: 'Qual arte marcial/luta brasileira é esta?', promptEn: 'Which Brazilian martial art is this?', answer: 'CAPOEIRA', options: ['CAPOEIRA', 'JUDÔ', 'CARATÊ', 'JIU-JÍTSU'] },
    { signId: 'ZOOLOGICO', promptPt: 'Qual lugar este sinal representa?', promptEn: 'Which place does this sign represent?', answer: 'ZOOLÓGICO', options: ['ZOOLÓGICO', 'SUPERMERCADO', 'ACADEMIA', 'PARQUE'] }
    ,{ signId: 'INCLUSAO', promptPt: 'Qual conceito social este sinal representa?', promptEn: 'Which social concept does this sign represent?', answer: 'INCLUSÃO', options: ['INCLUSÃO', 'BARREIRA', 'CADASTRO', 'SISTEMA'] },
    { signId: 'COMUNICACAO', promptPt: 'Qual ação fundamental este sinal expressa?', promptEn: 'Which fundamental action does this sign express?', answer: 'COMUNICAÇÃO', options: ['COMUNICAÇÃO', 'IMPRENSA', 'SITE', 'TABLET'] }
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
