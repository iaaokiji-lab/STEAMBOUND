const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
function phone() {
  const store = new Map();
  const localStorage = {
    getItem: k => store.get(k) ?? null,
    setItem: (k, v) => store.set(k, v),
    removeItem: k => store.delete(k)
  };
  function boot() {
    const ctx = { window: { SB: {}, crypto, localStorage } };
    for (const name of ['data', 'map', 'logistics', 'save']) vm.runInNewContext(fs.readFileSync('js/'+name+'.js','utf8'),ctx);
    const save = ctx.window.SB.Save;
    save.load(); return save;
  }
  return { boot, store };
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
