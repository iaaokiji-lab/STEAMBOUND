const assert = require('node:assert/strict');
const path = require('node:path');
const SB = require('./loadcore')(path.resolve(__dirname, '..'));
for (const gate of ['yard', 'corridor']) {
  const game = new SB.Game();
  game.newRun({ mapId: SB.STATION.id });
  assert.equal(game.switchGate(), false);
  const plan = [[0,'cannon'],[2,'gatling'],[1,'tesla']];
  let tick = 0;
  while (!game.ended && tick++ < 60000) {
    for (const [slot,type] of plan) {
      if (!game.towerAt(slot)) { if (!game.build(slot,type).ok) break; }
    }
    if (game.towers.length === 3) {
      for (const tower of game.towers) game.upgrade(tower.slot.id, Object.keys(tower.def.specs)[0]);
    }
    if (game.canStartWave()) {
      if (game.wave && game.gate !== gate) assert(game.switchGate());
      const restored = new SB.Game();
      restored.newRun({ snapshot: SB.Save.validate({ run: game.serialize() }).run });
      assert.equal(restored.map.id, game.map.id);
      assert.equal(restored.gate, game.gate);
      assert.equal(restored.wave, game.wave);
      assert(game.startWave());
      assert.equal(game.switchGate(), false);
    }
    game.update(1/60);
    for (const enemy of game.enemies) {
      assert.equal(enemy.path, enemy.flying ? game.map.air : game.map.routes[game.gate]);
    }
  }
  assert.equal(game.state, 'won', gate);
  assert.equal(game.wave, 6);
  console.log(gate, 'vitória, integridade', game.integrity);
}
