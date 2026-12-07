const assert = require('node:assert/strict');
const path = require('node:path');
const SB = require('./loadcore')(path.resolve(__dirname, '..'));
const [first, second] = SB.MAP.slots;
const saved = SB.Save.validate({
  gears: { toString: null },
  run: {
    scrap: '125',
    towers: [
      { slot: first.id, type: 'constructor', level: 3 },
      { slot: first.id, type: 'gatling', level: 3, spec: 'constructor' },
      { slot: first.id, type: 'gatling', level: '3', spec: 'pierce' },
      { slot: first.id, type: 'cannon', level: 1 },
      { slot: second.id, type: 'cannon', level: 2 }
    ]
  }
});

assert.equal(saved.gears, 0);
assert.equal(saved.run.scrap, 125);
assert.equal(saved.run.towers.length, 2);
assert.equal(saved.run.towers[0].type, 'gatling');
assert.equal(saved.run.towers[0].level, 3);
assert.equal(saved.run.towers[0].spec, 'pierce');
assert.equal(saved.run.towers[1].type, 'cannon');
assert.equal(saved.run.towers[1].level, 2);
console.log('Partida antiga carregada com entradas inválidas descartadas.');
