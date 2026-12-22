const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
function phone() {
  const store = new Map();
  let readIndexFails=false, writeIndexFails=false;
  const localStorage = {
    getItem: k => { if(readIndexFails && k==='steambound.save.profiles') throw Error('read failure'); return store.get(k) ?? null; },
    setItem: (k, v) => { if(writeIndexFails && k==='steambound.save.profiles') throw Error('write failure'); store.set(k, v); },
    removeItem: k => store.delete(k)
  };
  function boot() {
    const ctx = { window: { SB: {}, crypto, localStorage } };
    for (const name of ['data', 'map', 'logistics', 'save']) vm.runInNewContext(fs.readFileSync('js/'+name+'.js','utf8'),ctx);
    const save = ctx.window.SB.Save;
    save.load(); return save;
  }
  return { boot, store, failRead: value=>{readIndexFails=value;}, failWrite:value=>{writeIndexFails=value;} };
}
const original = phone();
let save = original.boot();
save.data.gears = 35; save.commit();
save.createProfile('Atlas');
const first = save.profiles.active;
assert.equal(save.data.gears,35);
save.data.gears = 56; save.commit();
save.createProfile('Outro');
assert.equal(save.data.gears,0);
save.resetAll();
save.selectProfile(first);
save = original.boot(); assert.equal(save.data.gears,56);
const exported = save.exportProgress();
save.selectProfile(''); assert.equal(save.data.gears,35);
const second = phone().boot();
assert.throws(() => second.readBackup('{"game":"STEAMBOUND"}'));
second.createProfile('Recuperado',second.readBackup(exported));
assert.equal(second.data.gears,56);
assert.throws(() => second.createProfile('recuperado'));
console.log('Migração do visitante, isolamento, reinício e transferência entre dois aparelhos OK.');

assert.equal(second.data.engineer, null);
assert.equal(second.setEngineer('   ', 'masculine'), false);
assert.equal(second.setEngineer('a'.repeat(25), 'feminine'), false);
assert.ok(second.setEngineer('  Luz ', 'feminine'));
const copy = second.readBackup(second.exportProgress());
assert.equal(copy.engineer.name, 'Luz');
assert.equal(copy.engineer.gender, 'feminine');
const source = second.profiles.active;
second.createProfile('Outra campanha');
assert.equal(second.data.engineer, null);
second.selectProfile(source);
assert.equal(second.data.engineer.name, 'Luz');
assert.equal(second.data.gears,56);
assert.equal(second.readBackup(exported).engineer,null);
copy.engineer = { name:'Teste', gender:'__proto__' };
assert.equal(second.readBackup(JSON.stringify({game:'STEAMBOUND',format:1,progress:copy})).engineer.gender,'unspecified');
console.log('Ficha de comando, backup antigo e isolamento por perfil OK.');

const key='steambound.save.profiles', index=original.store.get(key);
original.store.set(key,'{incompleto');
const broken=original.boot();
assert.ok(broken.profileProtection);
const beforeBroken=new Map(original.store);
assert.throws(()=>broken.createProfile('Não sobrescrever'),/Índice de perfis/);
assert.throws(()=>broken.selectProfile(''),/Índice de perfis/);
assert.equal(broken.commit(),false);
assert.equal(broken.resetAll(),false);
assert.throws(()=>broken.exportProgress(),/Índice de perfis/);
assert.deepEqual(original.store,beforeBroken);
original.store.set(key,index);
assert.equal(original.boot().profileProtection,'');
const parsed=JSON.parse(exported);
for (const bad of [{levels:[]},{workshop:[]},{levels:{a:null}}]) {
 const malformed={...parsed,progress:{...parsed.progress,...bad}};
 assert.throws(()=>second.readBackup(JSON.stringify(malformed)));
}
const base=JSON.stringify({...parsed,padding:''});
const remaining=131072-Buffer.byteLength(base);
const padding='é'.repeat(Math.floor(remaining/2))+'a'.repeat(remaining%2);
const exact=JSON.stringify({...parsed,padding});
assert.equal(Buffer.byteLength(exact),131072);
assert.equal(second.readBackup(exact).gears,56);
assert.throws(()=>second.readBackup(JSON.stringify({...parsed,padding:padding+'é'})),/128 KiB/);
console.log('Limite UTF-8, formato e proteção do índice aprovados.');

original.failRead(true);
let failed=original.boot();assert.ok(failed.profileProtection);
assert.throws(()=>failed.createProfile('Falha leitura'),/Índice/);assert.equal(failed.commit(),false);
original.failRead(false);failed=original.boot();assert.equal(failed.profileProtection,'');
const beforeWrite=new Map(original.store), activeBefore=failed.profiles.active;
original.failWrite(true);
assert.throws(()=>failed.createProfile('Falha escrita'),/write failure/);
assert.equal(failed.profiles.active,activeBefore);assert.deepEqual(original.store,beforeWrite);
original.failWrite(false);
console.log('Falhas de leitura/escrita do índice não substituem nenhum perfil.');
