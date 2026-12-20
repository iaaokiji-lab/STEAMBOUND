const assert = require('node:assert/strict');
const vm = require('node:vm'), fs = require('node:fs');
let full = false;
const values = new Map();
function boot() {
  const context = vm.createContext({localStorage:{
    getItem(key) { return values.get(key) ?? null; },
    setItem(key,value) { if (full) throw new Error('QuotaExceeded'); values.set(key,value); }
  }});
  context.window = context;
  for (const file of ['data','map','logistics','save','economy','upgrades','effects','enemies','projectiles','towers','waves','game'])
    vm.runInContext(fs.readFileSync('js/'+file+'.js','utf8'),context);
  context.SB.Save.load();
  return context.SB;
}
const SB = boot(), save = SB.Save, g = new SB.Game();
save.setEngineer('Antigo','unspecified');
let warned;
save.onStorageChange = temporary => warned = temporary;
full = true;
save.setEngineer('Luz','feminine');
assert(warned && save.temporary);
assert.equal(save.load().engineer.name,'Luz');
assert.equal(boot().Save.data.engineer.name,'Antigo');
g.on((event,data) => { if(event === 'autosave') save.setRun(data); });
g.build(0, 'gatling');
g.build(1, 'cannon');
g.startWave();
for(let i=0; i<1500 && !g.canStartWave(); i++) g.update(1/60);
assert.equal(g.enemiesLeft,7);
assert.equal(g.econ.scrap,9);
assert(!g.canSnapshot());
full = false;
assert(save.commit());
assert(!warned);
const restored = boot().Save.data;
assert.equal(restored.engineer.name,'Luz');
assert.equal(restored.run.towers.length,2);
assert.equal(restored.run.scrap,5);
assert.equal(restored.run.nextWave,0);
console.log('Falha de armazenamento, nova tentativa e retomada da primeira defesa OK');
