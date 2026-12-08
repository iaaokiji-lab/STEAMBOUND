const assert = require('node:assert/strict');
const SB = require('./loadcore')(require('node:path').resolve(__dirname, '..'));

function atClear(nextWave, integrity) {
  const game = new SB.Game();
  game.waves.reset(nextWave);
  game.waves.cleared[nextWave - 1] = false;
  game.integrity = integrity;
  game.state = 'playing';
  const events = [];
  game.on(name => events.push(name));
  game.update(1 / 60);
  return { events, game };
}

const total = SB.MAP.waves.length;
for (const partial of [{ integrity: 0 }, { nextWave: total }]) {
  assert.equal(SB.Save.validate({run: { towers: [], ...partial }}).run, null);
}
assert.equal(SB.Save.validate({run: { towers: [{slot: 0, type: 'beacon'}] }}).run.towers.length, 0);
const lost = atClear(1, 0);
assert.equal(lost.game.state, 'lost');
assert(!lost.events.includes('waveclear'), 'Derrota concedeu bônus de onda');
assert(!lost.events.includes('autosave'), 'Checkpoint gravado com a base destruída');
const won = atClear(total, 1);
assert.equal(won.game.state, 'won');
assert(won.events.includes('waveclear'));
assert(!won.events.includes('autosave'), 'Última onda gerou um checkpoint repetível');
assert(atClear(1, 1).events.includes('autosave'));

const game = new SB.Game();
game.econ.scrap = 9999;
game.econ.ether = 999;
game.build(0, 'gatling');
const tower = game.towerAt(0);
assert(game.upgrade(0, 'pierce').ok);
assert.equal(tower.spec, null);
assert.equal(game.upgrade(0, 'constructor').ok, false);
assert(game.upgrade(0, 'pierce').ok);
assert(game.upgrade(0, 'turbo').ok);
assert.equal(tower.spec, 'pierce');
console.log('Pontos de retomada, recompensa na derrota e especialização até o nível IV verificados.');
