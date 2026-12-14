'use strict';
const assert = require('node:assert/strict');
const S = require('./loadcore')(require('node:path').resolve(__dirname, '..'), true);
S.Save.load();
const F = S.Forge;
const run = (m = F.training, snapshot = null) => {
  const g = new S.Defense();
  g.newRun({ mapId: m.id, snapshot });
  return g;
};
const save = (g) => S.Save.validate({ run: g.serialize() }).run;
global.window = { SB: S };
require('../js/sprites');
const stack = [],
  grad = { addColorStop() {} };
const ctx = new Proxy(
  { globalAlpha: 1 },
  {
    get(o, k) {
      if (k in o) return o[k];
      return (...args) => {
        for (const a of args) if (typeof a === 'number') assert(Number.isFinite(a), k);
        if (k === 'save') stack.push({ ...o });
        if (k === 'restore') Object.assign(o, stack.pop());
        if (String(k).includes('Gradient')) return grad;
        if (k === 'arc' || k === 'ellipse') assert(args[2] >= 0);
        if (k === 'drawImage') throw Error('bitmap');
      };
    },
  },
);
let paths = 0,
  draws = 0,
  changes = 0;
for (const id of F.ids) {
  const keys = Object.keys(F.book[id].paths);
  assert.equal(keys.length, 3);
  for (const key of keys) {
    const g = run();
    assert(g.build(0, id).ok);
    if (id === 'repair') g.build(1, 'gatling');
    const t = g.towerAt(0);
    for (let level = 1; level <= 5; level++) {
      if (level > 1) assert(g.upgrade(0, key).ok);
      assert.equal(t.level, level);
      if (level >= 3 || key === keys[0]) {
        S.Sprites.drawTower(ctx, t, 1);
        draws++;
        assert(!stack.length);
        if (level >= 3)
          for (const other of keys)
            if (other !== key) {
              assert(g.change(t, other));
              assert(g.change(t, key));
              changes++;
            }
      }
    }
    assert.equal(t.spec, key);
    assert(!g.upgrade(0).ok);
    assert(g.startWave());
    assert(!g.change(t, keys[1]));
    for (let i = 0; i < 3; i++)
      for (const type of ['wasp', 'armored', 'riveter', 'sprinter']) g.spawnEnemy(type, 0);
    for (const e of g.enemies) {
      e.d = e.path.length * 0.35;
      e.place();
    }
    for (let j = 0; j < 1200; j++) g.update(1 / 60);
    for (const e of g.enemies) assert(Number.isFinite(e.hp) && Number.isFinite(e.x));
    assert(Number.isFinite(t.cd) && Number.isFinite(t.stats.dmg));
    paths++;
  }
}
assert.equal(paths, 36);
assert.equal(draws, 132);
assert.equal(changes, 216);
console.log({ paths, draws, changes });
const f = run(S.MAP);
assert.equal(f.waves.total, 5);
f.build(0, 'gatling');
f.upgrade(0);
f.sell(0);
assert.equal(f.econ.scrap, 150);
f.build(0, 'gatling');
f.startWave();
assert(f.build(1, 'cannon').ok);
assert.equal(f.towerAt(1).work, 2);
for (let j = 0; j < 950; j++) f.update(1 / 60);
assert(f.canStartWave());
const before = f.econ.scrap,
  bonus = f.reward;
assert(bonus > 0);
f.startWave();
assert.equal(f.econ.scrap, before + bonus);
assert(!f.startWave());
assert(!f.canSnapshot());
assert.equal(f.concurrent, 2);
const old = run(
  S.MAP,
  S.Save.validate({
    run: {
      mapId: S.MAP.id,
      integrity: 15,
      nextWave: 7,
      towers: [{ type: 'gatling', level: 4, slot: 0, spec: 'turbo' }],
    },
  }).run,
);
assert(!old.modern && old.wave === 7 && old.waves.total === 10 && old.towers.length === 1);
const legacy = run(
  S.WORLD_ONE[3],
  S.Save.validate({
    run: {
      mapId: S.WORLD_ONE[3].id,
      nextWave: 3,
      integrity: 15,
      towers: [
        { type: 'condenser', level: 4, slot: 0, spec: 'piston' },
        { type: 'beacon', level: 3, slot: 1, spec: 'shutter' },
      ],
    },
  }).run,
);
assert.equal(legacy.towers.length, 2);
const high = run(F.extras[11]);
high.econ.scrap = 3600;
high.econ.ether = 20;
high.build(0, 'aether');
for (let i = 1; i < 5; i++) high.upgrade(0, 'prism');
assert(high.equip(high.towers[0], 0));
assert(high.equip(high.towers[0], 2));
const again = run(S.MAP, save(high));
assert(
  again.towers[0].level === 5 && again.towers[0].modules.length === 2 && again.towers[0].spec === 'prism',
);
assert.equal(again.map.id, high.map.id);
again.sell(0);
assert.equal(again.econ.scrap, 3600);
assert.equal(again.econ.ether, 20);
console.log('Retomada clássica e moderna, nível V, módulos, reembolso e antecipação OK');
const lab = run();
assert(!lab.canSnapshot());
assert(!save(lab));
assert(!lab.assist(0));
assert(lab.startWave());
lab.spawnEnemy('armored', 0);
lab.spawnEnemy('crawler', 0);
const [a, b] = lab.enemies;
a.affliction.wet = 3;
a.damage(10, 'electric');
assert(b.hp < b.maxHp);
a.affliction.shatter = 4;
a.affliction.freeze = 2;
a.damage(10, 'physical');
assert(b.affliction.chill > 0 && !b.affliction.freeze);
a.plate = 10;
a.affliction.corrosion = 2;
a.affliction.acidKey = 2;
const strike = { transfer: true, armorPen: 0.5 };
a.damage(20, 'bullet', strike);
assert(strike.carry > 0 && !strike.transfer && a.affliction.weak);
a.affliction.ether = 3;
a.damage(3, 'electric');
assert(a.affliction.silence > 0);
a.affliction.freeze = 2;
a.damage(2, 'thermal');
assert.equal(lab.discoveries.size, 5);
assert(!lab.stand());
lab.integrity = 3;
assert(lab.stand() && lab.shield === 6 && !lab.stand());
assert(!lab.assist(0));
assert(lab.assist(5));
assert(!lab.assist(5));
lab.newRun({ mapId: S.MAP.id });
assert(!lab.discoveries.size && !lab.lastStand);
console.log('Cinco reações, consumo de serviços, treino isolado e reinício OK');
