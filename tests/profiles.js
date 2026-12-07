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
    for (const name of ['data', 'map', 'save']) vm.runInNewContext(fs.readFileSync('js/'+name+'.js','utf8'),ctx);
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
