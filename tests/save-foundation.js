const assert = require('node:assert/strict');
const fs = require('node:fs'), vm = require('node:vm'), crypto = require('node:crypto');
const files = ['data','map','logistics','save','economy','upgrades','effects','enemies','projectiles','towers','waves','game','forge','industry','defense'];
const key = 'steambound.save';
const store = new Map();
let readFails = false;
function boot() {
  const ctx = { crypto, localStorage: { getItem: k => { if (readFails && k === key) throw new Error('unavailable'); return store.get(k) ?? null; }, setItem: (k,v) => store.set(k,v), removeItem: k => store.delete(k) } };
  ctx.window = ctx; vm.createContext(ctx);
  for (const f of files) vm.runInContext(fs.readFileSync('js/'+f+'.js','utf8'),ctx);
  ctx.SB.Save.load(); return ctx.SB;
}
const snapshot = (extra={}) => ({towers:[], integrity:10, nextWave:0, ...extra});
let S = boot(), save = S.Save;
for (const edition of [undefined,23]) {
  assert.equal(save.validate({run:snapshot({edition,mapId:'inexistente'})}).run,null);
  assert.equal(save.validate({run:snapshot({edition,mapId:'constructor'})}).run,null);
  assert.equal(save.validate({run:snapshot({edition,mapId:S.MAP.id})}).run.mapId,S.MAP.id);
}
assert.equal(save.validate({run:snapshot()}).run.mapId,S.MAP.id);
assert.equal(save.validate({run:snapshot({edition:23})}).run,null);
assert.equal(save.validate({run:snapshot({edition:24,mapId:S.MAP.id})}).run,null);
assert.equal(save.validate({run:snapshot({edition:23,mapId:S.Forge.extras[0].id})}).run.mapId,S.Forge.extras[0].id);
assert.equal(save.validate({run:snapshot({mapId:S.Forge.extras[0].id})}).run,null);
save.setRun(snapshot({mapId:S.MAP.id}));
const good = store.get(key);
assert.equal(save.setRun(snapshot({edition:23,mapId:'inexistente'})),false);
assert.equal(store.get(key),good);
assert.equal(save.data.run.mapId,S.MAP.id);
const baseline=JSON.parse(good);
for (const progress of [
  {...baseline,run:snapshot({edition:23,mapId:'inexistente'})},
  {...baseline,run:{...snapshot({mapId:S.MAP.id}),towers:null}},
  {...baseline,v:2,newField:{unique:'preserve'}},
  {...baseline,run:snapshot({edition:24,mapId:S.MAP.id})}
]) {
  const raw=JSON.stringify(progress);
  store.set(key,raw);
  S=boot(); save=S.Save;
  assert.ok(save.protection);
  assert.equal(save.hasRun(),false);
  save.setSetting('volume',0.3);
  assert.equal(save.commit(),false);
  assert.equal(save.resetAll(),false);
  assert.equal(store.get(key),raw);
  const exported=save.exportProgress();
  assert.deepEqual(JSON.parse(exported).progress,progress);
  assert.throws(()=>save.readBackup(exported));
  save.createProfile('Nova campanha');
  assert.equal(save.protection,'');
  assert.equal(save.data.gears,0);
  save.selectProfile('');
  assert.ok(save.protection);
  assert.equal(store.get(key),raw);
  store.delete(key+'.profiles');
}
store.set(key,'{incompleto');
save=boot().Save;
assert.ok(save.protection);
assert.equal(save.exportProgress(),'{incompleto');
assert.equal(save.commit(),false);
assert.equal(store.get(key),'{incompleto');
store.set(key,good);
save=boot().Save;
assert.equal(save.protection,'');
assert.ok(save.hasRun());
assert.ok(save.commit());
console.log('Marco 01.A: IDs/edições, legado sem ID, proteção de versões, exportação original e isolamento por perfil OK.');

for (const ref of ['0.3.0','v0.8.0','v0.9.31']) {
  const raw=fs.readFileSync(__dirname+'/fixtures/save-'+ref+'.json','utf8');
  store.set(key,raw); store.delete(key+'.profiles');
  S=boot(); save=S.Save;
  assert.equal(save.protection,'',ref);
  assert.equal(save.data.gears,42,ref);
  assert.equal(save.data.run.mapId,S.MAP.id,ref);
  assert.equal(save.data.run.towers[0].level,2,ref);
  assert.equal(save.data.run.scrap,125,ref);
  assert.equal(save.data.run.nextWave,1,ref);
  assert.equal(save.data.run.edition,ref==='v0.9.31'?23:undefined,ref);
  assert.equal(store.get(key),raw,ref+' load unchanged');
  assert.equal(save.commit(),true,ref);
  assert.equal(boot().Save.data.run.nextWave,1,ref+' reboot');
}
console.log('Fixtures produzidas pelo código histórico 0.3.0, v0.8.0 e v0.9.31 migradas sem perder progresso.');

// Do not erase data if a transient storage read fails and writes later recover.
const future = JSON.stringify({...baseline,v:2,newField:'preserve'});
store.set(key,future);
save=boot().Save;
readFails=true;
save.load();
assert.ok(save.protection);
assert.equal(JSON.parse(save.exportProgress()).progress.newField,'preserve');
assert.equal(save.commit(),false);
save=boot().Save;
assert.ok(save.protection);
assert.throws(()=>save.exportProgress());
readFails=false;
assert.equal(save.commit(),false);
assert.equal(store.get(key),future);
assert.equal(save.resetAll(),false);
save.load();
assert.equal(JSON.parse(save.exportProgress()).progress.newField,'preserve');
console.log('Falha transitória de leitura: nenhuma sobrescrita ou exportação falsa do original.');
