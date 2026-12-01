const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const C = require('../curriculum.js');
const source = fs.readFileSync(path.join(__dirname, '../app.js'), 'utf8');
function translator(lang = 'pt') {
  const context = vm.createContext({ C, lang, forceSpellLetters: false });
  const start = source.indexOf('  function normToken(');
  const end = source.indexOf('  function renderSpeller()', start);
  assert.ok(start >= 0 && end > start);
  vm.runInContext(source.slice(start, end) + '\nglobalThis.resolve = resolveSpellerItems;globalThis.lookup = lookupWordSign;', context);
  return context;
}
function ids(context, text) {
  return Array.from(context.resolve(text).items).filter(x => x.sign).map(x => x.sign.id);
}
test('Pará remains a state while para in a phrase remains a preposition', () => {
  const t = translator();
  assert.deepEqual(ids(t, 'Pará'), ['PARA']);
  assert.deepEqual(ids(t, 'PARA'), ['PARA']);
  assert.deepEqual(ids(t, 'vou para Pará'), ['IR', 'PARA_DESTINO', 'PARA']);
  assert.deepEqual(ids(t, 'para mim'), ['PARA_DESTINO', 'EU']);
  assert.deepEqual(ids(t, 'pra'), ['PARA_DESTINO']);
  assert.deepEqual(ids(t, 'para destino'), ['PARA_DESTINO']);
  assert.equal(t.lookup('PARA').id, 'PARA');
});
test('existing alias exceptions retain their meanings', () => {
  const t = translator();
  for (const [word, expected] of Object.entries({SIGO:'SEGUIR',USA:'USAR',BEBE:'BEBE',CRIANCA:'CRIANCA',FALAR:'FALAR',CARRO:'CARRO',COLAR:'COLAR',TREM:'TREM',TENIS:'TENIS',COMO:'COMO'})) {
    assert.equal(t.lookup(word)?.id, expected, word);
  }
});
test('every new canonical sign ID remains searchable', () => {
  const t = translator();
  const added = C.SIGNS.slice(1401);
  assert.equal(added.length, 312);
  for (const sign of added) assert.equal(t.lookup(sign.id.replace(/_/g, ' '))?.id, sign.id, sign.id);
});

function expectPhrase(t, phrase, expected) {
  assert.deepEqual(ids(t, phrase), expected, phrase);
  assert.equal(t.resolve(phrase).spelledCount, 0, `${phrase}: unexpected fingerspelling`);
}

test('health, sensations and emotions reuse catalog signs across gender and number', () => {
  const t = translator();
  const cases = [
    ['gripado', 'GRIPE'], ['gripada', 'GRIPE'], ['gripados', 'GRIPE'], ['gripadas', 'GRIPE'],
    ['febril', 'FEBRE'], ['febris', 'FEBRE'], ['alérgica', 'ALERGIA'], ['alergicos', 'ALERGIA'],
    ['asmáticas', 'ASMA'], ['diabéticos', 'DIABETES'], ['enjoada', 'ENJOO'], ['enjoados', 'ENJOO'],
    ['nauseado', 'ENJOO'], ['tonta', 'TONTURA'], ['tontos', 'TONTURA'], ['sonolenta', 'SONO'],
    ['sonolentos', 'SONO'], ['suada', 'SUOR'], ['famintas', 'FOME'], ['sedento', 'SEDE'],
    ['amedrontado', 'MEDO'], ['medrosas', 'MEDO'], ['envergonhada', 'VERGONHA'],
    ['raivosas', 'RAIVA'], ['ciumentos', 'CIUME'], ['invejosa', 'INVEJA'], ['culpadas', 'CULPA'],
    ['arrependido', 'ARREPENDIMENTO'], ['aliviada', 'ALIVIO'], ['gratos', 'GRATIDAO'],
    ['agradecidas', 'GRATIDAO'], ['carinhoso', 'CARINHO'], ['solitárias', 'SOLIDAO'],
    ['sozinhos', 'SOLIDAO'], ['entediada', 'TEDIO'], ['decepcionados', 'DECEPCAO'],
    ['desesperada', 'DESESPERO'], ['animados', 'EMPOLGADO'], ['entusiasmadas', 'EMPOLGADO'],
    ['exausta', 'CANSADO'], ['grávidas', 'GRAVIDA'], ['resfriada', 'RESFRIADO'],
    ['cansadas', 'CANSADO'], ['felizes', 'FELIZ'], ['doentes', 'DOENTE'], ['saudáveis', 'SAUDAVEL'],
    ['gentis', 'GENTIL'], ['incríveis', 'INCRIVEL'],
  ];
  for (const [word, sign] of cases) {
    const verb = word.endsWith('s') ? 'estamos' : 'estou';
    expectPhrase(t, `${verb} ${word}`, ['ESTAR', sign]);
    expectPhrase(t, `${verb.toUpperCase()} ${word.toUpperCase()}`, ['ESTAR', sign]);
  }
});

test('full symptom expressions resolve without inferring a diagnosis', () => {
  const t = translator();
  for (const [phrase, expected] of [
    ['estou gripado', ['ESTAR','GRIPE']],
    ['estou com gripe', ['ESTAR','COM','GRIPE']],
    ['estou resfriado', ['ESTAR','RESFRIADO']],
    ['estou com febre e tosse', ['ESTAR','COM','FEBRE','TOSSE']],
    ['minha cabeça está doendo', ['MEU','DOR_DE_CABECA']],
    ['minha cabeca ta doendo', ['MEU','DOR_DE_CABECA']],
    ['dor na garganta', ['DOR_GARGANTA']],
    ['dor no ouvido', ['DOR_OUVIDO']],
    ['dor na barriga', ['DOR_BARRIGA']],
    ['meu dente dói', ['MEU','DOR_DENTE']],
    ['me sinto enjoada', ['EU','SENTIR','ENJOO']],
  ]) expectPhrase(t, phrase, expected);
});

test('Brazilian mobile abbreviations work alone and within full expressions', () => {
  const t = translator();
  for (const [phrase, expected] of [
    ['hj', ['HOJE']], ['HJ', ['HOJE']], ['hoje', ['HOJE']],
    ['hj tô gripada', ['HOJE','ESTAR','GRIPE']],
    ['hj to cansaDO', ['HOJE','ESTAR','CANSADO']],
    ['hj vc está doente', ['HOJE','VOCE','ESTAR','DOENTE']],
    ['agr estou enjoada', ['AGORA','ESTAR','ENJOO']],
    ['dps quero dormir', ['DEPOIS','QUERER','DORMIR']],
    ['até amnh', ['ATE_AMANHA']], ['pfv', ['POR_FAVOR']], ['pfvr', ['POR_FAVOR']],
    ['oq vc quer', ['O_QUE','VOCE','QUERER']], ['qdo vc vem', ['QUANDO','VOCE','VIR']],
    ['tbm estou gripado', ['TAMBEM','ESTAR','GRIPE']],
    ['obgd', ['OBRIGADO']], ['obgda', ['OBRIGADO']],
    ['bjo', ['BEIJO']], ['bjos', ['BEIJO']], ['abs', ['ABRACO']],
    ['msg', ['MENSAGEM']], ['msgs', ['MENSAGEM']], ['cel', ['CELULAR']],
    ['wpp', ['WHATSAPP']], ['blz', ['TUDO_BEM']],
  ]) expectPhrase(t, phrase, expected);
});

test('negative and separate clauses retain their meaning', () => {
  const t = translator();
  for (const [phrase, expected] of [
    ['não estou gripado', ['NAO','ESTAR','GRIPE']],
    ['hj n estou gripado', ['HOJE','NAO','ESTAR','GRIPE']],
    ['não estou com gripe', ['NAO','ESTAR','COM','GRIPE']],
    ['minha cabeça não dói', ['MEU','CABECA','NAO','DOR']],
    ['n sei', ['NAO_SEI']], ['não quero', ['NAO_QUERO']],
    ['não. Quero', ['NAO','QUERER']], ['não! Quero', ['NAO','QUERER']],
    ['não\nquero', ['NAO','QUERER']],
    ['minha cabeça. Está doendo', ['MEU','CABECA','ESTAR','DOR']],
  ]) expectPhrase(t, phrase, expected);
});

test('longest catalog expression wins including four-word locations and language names', () => {
  const t = translator();
  for (const [phrase, expected] of [
    ['Rio Grande do Sul', ['RIO_GRANDE_DO_SUL']],
    ['Rio Grande do Norte', ['RIO_GRANDE_DO_NORTE']],
    ['Mato Grosso do Sul', ['MATO_GROSSO_DO_SUL']],
    ['língua brasileira de sinais', ['LIBRAS']],
    ['somos felizes', ['FELIZ']], ['sou médico', ['MEDICO']],
    ['nós somos felizes', ['NOS','FELIZ']], ['São Paulo', ['SAO_PAULO']],
    ['quero somar', ['QUERER','SOMAR']],
  ]) expectPhrase(t, phrase, expected);
});

test('unknown terms keep fingerspelling and explicit spelling preserves original abbreviations', () => {
  const t = translator();
  assert.deepEqual(ids(t, 'Zorvax'), ['Z','O','R','V','A','X']);
  assert.equal(t.resolve('Zorvax').spelledCount, 1);
  assert.deepEqual(ids(t, 'N'), ['N']);
  assert.deepEqual(ids(t, 'Rua N 10'), ['RUA','N','DEZ']);
  // Do not guess meanings for ambiguous shorthand without a safe catalog match.
  assert.deepEqual(ids(t, 'pdc'), ['P','D','C']);
  assert.deepEqual(ids(t, 'fds'), ['FIM_DE_SEMANA']);
  t.forceSpellLetters = true;
  assert.deepEqual(ids(t, 'hj'), ['H','J']);
  assert.deepEqual(ids(t, 'pfv'), ['P','F','V']);
  assert.deepEqual(ids(t, 'gripada'), ['G','R','I','P','A','D','A']);
});

test('English expressions and contractions keep working', () => {
  const t = translator('en');
  for (const [phrase, expected] of [
    ['what time is it', ['QUE_HORAS_SAO']],
    ["I don't know", ['NAO_SEI']], ['I don’t know', ['NAO_SEI']],
    ["I'm dizzy", ['EU','TONTURA']], ['I am sick', ['EU','DOENTE']],
    ['I feel nauseous', ['EU','SENTIR','ENJOO']],
    ['I am feverish', ['EU','FEBRE']], ['I am sleepy', ['EU','SONO']],
  ]) expectPhrase(t, phrase, expected);
  t.forceSpellLetters = true;
  assert.deepEqual(ids(t, "I'm"), ['I','M']);
});

test('the actual voice callback and typed input share the same phrase resolver', () => {
  const t = translator();
  const transcript = 'hj estou gripada';
  let startCount = 0;
  t.window = {SpeechRecognition: class {
    start() { startCount++; this.onresult({results: [[{transcript}]]}); this.onend(); }
  }};
  t.spellerInput = {value: ''};
  t.btnVoiceBridge = {classList: {add() {}, remove() {}}, addEventListener(event, callback) { t.voiceClick = callback; }};
  t.renderSpeller = () => { t.voiceResult = ids(t, t.spellerInput.value); };
  const start = source.indexOf('  const SpeechRec = ');
  const end = source.indexOf('  async function exportSpellerPng()', start);
  vm.runInContext(source.slice(start, end), t);
  t.voiceClick();
  assert.equal(startCount, 1);
  assert.equal(t.spellerInput.value, transcript);
  assert.deepEqual(t.voiceResult, ['HOJE','ESTAR','GRIPE']);
  assert.deepEqual(t.voiceResult, ids(t, transcript));
});

test('shared catalog search understands the same equivalents as the translator', () => {
  const t = translator();
  vm.runInContext('globalThis.search = searchCatalog;',t);
  for(const [query,id] of Object.entries({hj:'HOJE',gripada:'GRIPE',enjoadas:'ENJOO','café':'CAFE',cafe:'CAFE','coração':'CORACAO',coracao:'CORACAO','até amanhã':'ATE_AMANHA','Rio Grande do Sul':'RIO_GRANDE_DO_SUL',pfv:'POR_FAVOR'})) {
    assert.equal(t.search(query)[0]?.id,id,query);
  }
  assert.ok(t.search('grip').some(s=>s.id==='GRIPE'));
  assert.equal(t.search('gripada','cores').length,0);
  assert.equal(t.search('Zorvax').length,0);
  assert.deepEqual(Array.from(t.search('para mim'), sign => sign.id), ['EU','PARA_DESTINO']);
  assert.equal(t.search('').length,1713);
  t.forceSpellLetters=true;
  assert.equal(t.search('hj')[0].id,'HOJE','manual spelling must not disable search');
});
