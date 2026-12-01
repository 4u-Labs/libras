const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),tls=require('node:tls');
const {execFileSync,spawn}=require('node:child_process');
test('authenticated SMTP checks TLS, recipient, MIME message and rejection replies',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'libras-smtp-'));
 const key=path.join(dir,'key.pem'),cert=path.join(dir,'cert.pem');
 execFileSync('openssl',['req','-x509','-newkey','rsa:2048','-nodes','-keyout',key,'-out',cert,'-days','1','-subj','/CN=localhost','-addext','subjectAltName=DNS:localhost'],{stdio:'ignore'});
 let reject=false,captured=[],commands=[];
 const sockets=new Set();
 const server=tls.createServer({key:fs.readFileSync(key),cert:fs.readFileSync(cert)},socket=>{
  sockets.add(socket);socket.on('close',()=>sockets.delete(socket));socket.on('error',()=>{});
  socket.write('220 test SMTP\r\n');let buffer='',auth=0,data=false;
  socket.on('data',chunk=>{buffer+=chunk.toString();let index;
   while((index=buffer.indexOf('\r\n'))>=0){const line=buffer.slice(0,index);buffer=buffer.slice(index+2);
    if(data){if(line==='.'){data=false;socket.write(reject==='disabled'?'554 5.7.1 Outbound sending is disabled for this account\r\n':'250 accepted\r\n');}else captured.push(line);continue;}
    if(auth===1){assert.equal(Buffer.from(line,'base64').toString(),'test-user');auth=2;socket.write('334 UGFzc3dvcmQ6\r\n');continue;}
    if(auth===2){assert.equal(Buffer.from(line,'base64').toString(),'test-password');auth=0;socket.write(reject===true?'535 denied\r\n':'235 authenticated\r\n');continue;}
    commands.push(line);
    if(line.startsWith('EHLO'))socket.write('250-test\r\n250 AUTH LOGIN\r\n');
    else if(line==='AUTH LOGIN'){auth=1;socket.write('334 VXNlcm5hbWU6\r\n');}
    else if(line.startsWith('MAIL FROM:')||line.startsWith('RCPT TO:'))socket.write('250 ok\r\n');
    else if(line==='DATA'){data=true;socket.write('354 continue\r\n');}
    else if(line==='QUIT'){socket.end('221 goodbye\r\n');}
   }
  });
 });
 server.on('tlsClientError',()=>{});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const run=(trust,sender=null)=>new Promise((resolve,rejectRun)=>{
  const port=server.address().port;
  const code=`require ${JSON.stringify(path.join(__dirname,'../report-service.php'))}; $r=['signId'=>'GRIPE','category'=>'image','message'=>'Synthetic local test only','name'=>'','email'=>'','lang'=>'en'];echo json_encode(libras_report_smtp(libras_report_envelope($r,'TEST0001'),['SMTP_HOST'=>'localhost','SMTP_PORT'=>'${port}','SMTP_SECURE'=>'ssl','SMTP_USER'=>'test-user','SMTP_PASS'=>'test-password'${sender ? ", 'SMTP_FROM'=>" + JSON.stringify(sender) : ''}]));`;
  const args=trust?['-d',`openssl.cafile=${cert}`,'-r',code]:['-r',code];
  const child=spawn('php',args);let output='';child.stdout.on('data',chunk=>output+=chunk);child.on('error',rejectRun);child.on('exit',status=>status===0?resolve(JSON.parse(output)):rejectRun(new Error('PHP failed')));
 });
 try{
  assert.equal(await run(false),false,'untrusted certificate must be rejected');
  assert.equal(await run(true),true);
  assert.ok(commands.includes('MAIL FROM:<fbr4g4@gmail.com>'));assert.ok(commands.includes('RCPT TO:<fbr4g4@gmail.com>'));
  assert.match(captured.join('\n'),/X-Libras-Report: TEST0001/);
  const body=captured.join('\n').split('\n\n').slice(1).join('\n');assert.match(Buffer.from(body,'base64').toString(),/Synthetic local test only/);
  commands=[];captured=[];assert.equal(await run(true,'sender@gmail.com'),true);
  assert.ok(commands.includes('MAIL FROM:<sender@gmail.com>'));assert.ok(commands.includes('RCPT TO:<fbr4g4@gmail.com>'));
  assert.match(captured.join('\n'),/From: Libras Facil <sender@gmail.com>/);
  reject=true;assert.equal(await run(true),false,'authentication rejection must fail the report');
  reject='disabled';assert.equal(await run(true),false,'outbound-disabled provider must never be reported as sent');
 }finally{for(const socket of sockets)socket.destroy();await new Promise(resolve=>server.close(resolve));fs.rmSync(dir,{recursive:true,force:true});}
});
