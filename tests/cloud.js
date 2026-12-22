const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {webcrypto}=require('node:crypto');
(async()=>{
 const SB={},navigator={onLine:true};let mode='ok',saved=null,calls=0;
 const response=(status,data)=>({status,ok:status>=200&&status<300,json:async()=>data});
 const fetch=async(url,req)=>{
  calls++; const p=JSON.parse(req.body);
  assert.match(url,/\/rpc\/sb_vault$/); assert.equal(req.credentials,'omit');
  if(mode==='offline')throw new TypeError('network');
  if(mode==='timeout'){const e=new Error('abort');e.name='AbortError';throw e;}
  if(mode==='unavailable')return response(503,{});
  if(mode==='denied')return response(403,{});
  if(mode==='limited')return response(429,{});
  if(mode==='badRevision')return response(200,{revision:999});
  if(p.op==='create'){saved={revision:1,payload:p.payload};return response(200,{revision:1});}
  if(p.op==='read')return response(200,saved);
  if(p.op==='write'){if(p.expected!==saved.revision)return response(400,{message:'revision_conflict'});saved={revision:saved.revision+1,payload:p.payload};return response(200,{revision:saved.revision});}
 };
 vm.runInNewContext(fs.readFileSync('js/cloud.js','utf8'),{window:{SB},crypto:webcrypto,Uint8Array,TextEncoder,TextDecoder,AbortController,btoa,atob,fetch,navigator,TypeError,setTimeout,clearTimeout});
 const C=SB.Cloud,key=C.newKey();assert.match(key,/^SB1-[a-f0-9]{64}$/);
 assert.equal(await C.save(key,0,'campanha teste'),1);assert.notEqual(saved.payload,'campanha teste');
 assert.equal((await C.read(key)).backup,'campanha teste');
 assert.equal(await C.save(key,1,'nova campanha'),2);
 await assert.rejects(C.save(key,1,'old'),/outra revisão/);
 mode='offline';await assert.rejects(C.save(key,2,'x'),/Sem conexão/);
 mode='timeout';await assert.rejects(C.save(key,2,'x'),/não ter sido confirmado/);
 mode='unavailable';await assert.rejects(C.save(key,2,'x'),/503/);
 mode='denied';await assert.rejects(C.save(key,2,'x'),/403/);
 mode='limited';await assert.rejects(C.save(key,2,'x'),/ocupado/);
 mode='badRevision';await assert.rejects(C.save(key,2,'x'),/não confirmou/);
 mode='ok';const before=calls;await assert.rejects(C.save(key,2,'x'.repeat(60000)),/limite/);assert.equal(calls,before);
 navigator.onLine=false;await assert.rejects(C.save(key,2,'x'),/Sem conexão/);assert.equal(calls,before);
 assert.equal(saved.revision,2);
 console.log('Cloud: criptografia, revisão, falha de rede, recusa, timeout e limite aprovados (RPC simulado).');
})().catch(e=>{console.error(e);process.exitCode=1;});
