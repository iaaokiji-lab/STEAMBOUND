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
  if(p.op==='read')return response(200,mode==='badReadRevision'?{...saved,revision:0}:mode==='badPayload'?{...saved,payload:'!'.repeat(64)}:mode==='tampered'?{...saved,payload:(saved.payload[0]==='A'?'B':'A')+saved.payload.slice(1)}:saved);
  if(p.op==='delete')return response(200,{deleted:mode!=='badDelete'});
  if(p.op==='write'){if(p.expected!==saved.revision)return response(400,{message:'revision_conflict'});saved={revision:saved.revision+1,payload:p.payload};return response(200,{revision:saved.revision});}
 };
 vm.runInNewContext(fs.readFileSync('js/cloud.js','utf8'),{window:{SB},crypto:webcrypto,Uint8Array,TextEncoder,TextDecoder,AbortController,btoa,atob,fetch,navigator,TypeError,setTimeout,clearTimeout});
 const C=SB.Cloud,key=C.newKey();assert.match(key,/^SB1-[a-f0-9]{64}$/);
 assert.equal(await C.save(key,0,'campanha teste com dados de progresso reais'),1);assert.notEqual(saved.payload,'campanha teste com dados de progresso reais');
 assert.equal((await C.read(key)).backup,'campanha teste com dados de progresso reais');
 assert.equal(await C.save(key,1,'nova campanha com dados de progresso reais'),2);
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
 navigator.onLine=true;
 mode='badReadRevision';await assert.rejects(C.read(key),/Resposta de backup inválida/);
 mode='badPayload';await assert.rejects(C.read(key),/Resposta de backup inválida/);
 mode='tampered';await assert.rejects(C.read(key),/autenticar/);
 mode='badDelete';await assert.rejects(C.remove(key,2),/Exclusão não confirmada/);
 mode='ok';await C.remove(key,2);
 const boundary='é'.repeat(24562);
 assert.equal(await C.save(key,2,boundary),3);assert.equal(saved.payload.length,65536);
 assert.equal((await C.read(key)).backup,boundary);
 const n=calls;await assert.rejects(C.save(key,3,boundary+'a'),/limite/);assert.equal(calls,n);
 await assert.rejects(C.save(key,-1,'x'),/Revisão/);assert.equal(calls,n);
 // Dois aparelhos isolados usando o código real de Save e Cloud; só o transporte é simulado.
 function device() {
   const storage=new Map(), localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
   const context={window:{SB:{},crypto:webcrypto,localStorage},crypto:webcrypto,Uint8Array,TextEncoder,TextDecoder,AbortController,btoa,atob,fetch,navigator,TypeError,setTimeout,clearTimeout};
   for(const m of ['data','map','logistics','save','cloud']) vm.runInNewContext(fs.readFileSync('js/'+m+'.js','utf8'),context);
   context.window.SB.Save.load(); return context.window.SB;
 }
 const source=device(),target=device(),secret=source.Cloud.newKey();
 source.Save.createProfile('Engenheiro');source.Save.data.gears=123;source.Save.setEngineer('Éden','masculine');
 source.Save.data.levels[source.MAP.id]={done:true,stars:2,bestIntegrity:19,bestWave:8,wins:1};
 source.Save.setRun({mapId:source.MAP.id,towers:[],integrity:20,nextWave:1});source.Save.commit();
 const progress=source.Save.exportProgress();assert.equal(await source.Cloud.save(secret,0,progress),1);
 target.Save.data.gears=17;target.Save.commit();
 const read=await target.Cloud.read(secret);target.Save.createProfile('Recuperado',target.Save.readBackup(read.backup));
 assert.equal(target.Save.data.gears,123);assert.equal(target.Save.data.engineer.name,'Éden');
 assert.equal(target.Save.level(target.MAP.id).stars,2);assert.equal(target.Save.data.run.nextWave,1);
 target.Save.selectProfile('');assert.equal(target.Save.data.gears,17);
 assert.equal(source.Save.exportProgress(),progress);
 console.log('Cloud: criptografia, revisão, falha de rede, recusa, timeout e limite aprovados (RPC simulado).');
})().catch(e=>{console.error(e);process.exitCode=1;});
