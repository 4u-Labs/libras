const test = require('node:test');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const path = require('node:path');
function php(code) {
  return JSON.parse(execFileSync('php', ['-r', `require ${JSON.stringify(path.join(__dirname, '../report-service.php'))}; ${code}`], {encoding:'utf8'}));
}
test('reports validate catalog ID, message, category and optional reply address', () => {
  const result = php(`$m=['GRIPE'=>['file'=>'GRIPE.webp']]; $good=['signId'=>'GRIPE','category'=>'image','message'=>'Exemplo de relato técnico.']; $out=[];
    foreach ([[],['signId'=>'UNKNOWN'],['category'=>'bad'],['message'=>'curto'],['email'=>"a@example.com\\r\\nBcc:evil@example.com"],['name'=>"Nome\\nHeader"],['website'=>'spam'],['message'=>str_repeat('a',3001)]] as $change) {
      $out[]=libras_report_validate(array_merge($good,$change),$m);
    } echo json_encode($out);`);
  assert.ok(result[0].data);
  for(const item of result.slice(1)) {assert.equal(item.body.ok,false);assert.equal(item.status,400);}
});
test('email recipient is fixed and text is MIME encoded without header injection', () => {
  const mail = php(`$r=['signId'=>'GRIPE','category'=>'regional','message'=>"Relato com acentuação e\\nsegunda linha",'name'=>'Teste','email'=>'return@example.com','lang'=>'pt']; echo json_encode(libras_report_envelope($r,'ABC123'));`);
  assert.equal(mail.to,'fbr4g4@gmail.com');
  assert.equal(mail.headers['Reply-To'],'return@example.com');
  assert.equal(mail.headers['From'],'Libras Facil <fbr4g4@gmail.com>');
  assert.match(Buffer.from(mail.body,'base64').toString(),/acentuação e\nsegunda linha/);
  assert.equal(mail.headers['Content-Transfer-Encoding'],'base64');
});
test('transport result is checked; tests do not deliver real messages', () => {
  const results = php(`$r=['signId'=>'GRIPE','category'=>'image','message'=>'Exemplo sem dados pessoais','name'=>'','email'=>'','lang'=>'pt']; echo json_encode([
    libras_report_deliver($r,static fn($mail)=>$mail['to']==='fbr4g4@gmail.com'),
    libras_report_deliver($r,static fn($mail)=>false),
    libras_report_deliver($r,static function($mail){throw new Exception('fail');})]);`);
  assert.equal(results[0].body.ok,true);assert.match(results[0].body.reference,/^[A-F0-9]{12}$/);
  assert.equal(results[1].status,424);assert.equal(results[2].body.error,'mail_unavailable');
});
test('cross-site requests and hostile origins are rejected', () => {
  const results=php(`echo json_encode([
    libras_report_origin_allowed(['HTTP_HOST'=>'4u.ia.br','HTTP_ORIGIN'=>'https://4u.ia.br']),
    libras_report_origin_allowed(['HTTP_HOST'=>'4u.ia.br','HTTP_ORIGIN'=>'https://evil.example']),
    libras_report_origin_allowed(['HTTP_HOST'=>'4u.ia.br','HTTP_SEC_FETCH_SITE'=>'cross-site']),
    libras_report_origin_allowed(['HTTP_HOST'=>'127.0.0.1:8765','HTTP_ORIGIN'=>'http://127.0.0.1:8765']),
    libras_report_origin_allowed(['HTTP_HOST'=>'4u.ia.br','HTTP_ORIGIN'=>'null'])]);`);
  assert.deepEqual(results,[true,false,false,true,false]);
});
test('rate limiting permits at most one per minute and three per hour', () => {
  const results=php(`$d=sys_get_temp_dir().'/libras-report-test-'.bin2hex(random_bytes(6));
    try{$out=[];foreach([10000,10001,10061,10122,10183,14000] as $now){$out[]=libras_report_rate_limit('test-ip',$d,$now);}echo json_encode($out);}
    finally{foreach(glob($d.'/*') as $file){unlink($file);}rmdir($d);}`);
  assert.deepEqual(results,[true,false,true,true,false,true]);
});
test('SMTP configuration is reused without importing portal code and plaintext transport is refused', () => {
  const result=php(`$f=tempnam(sys_get_temp_dir(),'libras-smtp-');
    try{file_put_contents($f,"SMTP_HOST=localhost\\nSMTP_PORT=465\\nSMTP_SECURE=ssl\\nSMTP_USER=test-user\\nSMTP_PASS=test-password\\nOTHER_SECRET=not-loaded\\n");
      $c=libras_report_smtp_config($f);
      echo json_encode(['keys'=>array_keys($c),'user'=>$c['SMTP_USER'],'insecure'=>libras_report_smtp([],array_merge($c,['SMTP_SECURE'=>'none']))]);
    }finally{unlink($f);}`);
  assert.deepEqual(result.keys,['SMTP_HOST','SMTP_PORT','SMTP_SECURE','SMTP_USER','SMTP_PASS']);
  assert.equal(result.user,'test-user');assert.equal(result.insecure,false);
});

test('SMTP sender follows the authenticated server identity while recipient stays fixed', () => {
  const result=php(`echo json_encode([
    libras_report_sender(['SMTP_USER'=>'sender@gmail.com']),
    libras_report_sender(['SMTP_USER'=>'sender@gmail.com','SMTP_FROM'=>'alias@example.com']),
    libras_report_sender(['SMTP_USER'=>'sender@gmail.com','SMTP_FROM'=>"bad@example.com\\r\\nBcc:evil@example.com"]),
    libras_report_sender([])]);`);
  assert.deepEqual(result,['sender@gmail.com','alias@example.com','sender@gmail.com','fbr4g4@gmail.com']);
});
test('general support accepts contact details without requiring or inventing a sign', () => {
  const result=php(`$good=['kind'=>'support','category'=>'support','signId'=>'','name'=>'Visitante','email'=>'reply@example.com','message'=>'Tenho uma dúvida sobre o aplicativo.'];
    $ok=libras_report_validate($good,[]);$out=['validated'=>$ok,'mail'=>libras_report_envelope($ok['data'],'SUPPORT001'),'errors'=>[]];
    foreach([['name'=>''],['email'=>''],['kind'=>'unknown'],['signId'=>'GRIPE'],['category'=>'image']] as $change)$out['errors'][]=libras_report_validate(array_merge($good,$change),['GRIPE'=>[]]);echo json_encode($out);`);
  assert.equal(result.validated.data.kind,'support');
  assert.equal(result.mail.to,'fbr4g4@gmail.com');
  const body=Buffer.from(result.mail.body,'base64').toString();assert.match(body,/Contato de suporte/);assert.doesNotMatch(body,/Sinal:/);
  assert.equal(result.mail.headers['Reply-To'],'reply@example.com');
  for(const error of result.errors)assert.equal(error.body.ok,false);
});
