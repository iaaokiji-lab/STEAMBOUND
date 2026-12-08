const assert = require('node:assert/strict');
const path = require('node:path');
const SB = require('./loadcore')(path.resolve(__dirname, '..'));
for (const plan of [[[0,'cannon'],[2,'gatling'],[1,'tesla']], [[0,'cannon'],[2,'gatling'],[1,'condenser']], [[0,'cannon'],[2,'gatling'],[1,'beacon']]]) {
for (const map of SB.WORLD_ONE.slice(2)) {
  const game = new SB.Game();
  game.newRun({ mapId: map.id });
  assert.equal(game.switchGate(), false);

  let tick = 0;
  while (!game.ended && tick++ < 60000) {
    for (const [slot,type] of plan) {
      if (!game.towerAt(slot)) { if (!game.build(slot,type).ok) break; }
    }
    if (game.towers.length === 3) {
      for (const tower of game.towers) game.upgrade(tower.slot.id, Object.keys(tower.def.specs)[0]);
    }
    if (game.canStartWave()) {
      if (map.automatic) {
        assert.equal(game.gate, game.wave % 2 ? 'corridor' : 'yard');
        assert.equal(game.switchGate(), false);
      } else if (game.wave === 2 || game.wave === 4) assert(game.switchGate());
      else if (game.wave > 4) assert.equal(game.switchGate(), false);
      const restored = new SB.Game();
      restored.newRun({ snapshot: SB.Save.validate({ run: game.serialize() }).run });
      assert.equal(restored.map.id, game.map.id);
      assert.equal(restored.gate, game.gate);
      assert.equal(restored.wave, game.wave);
      assert.equal(restored.switchesLeft, game.switchesLeft);
      assert(game.startWave());
      assert.equal(game.switchGate(), false);
    }
    game.update(1/60);
    for (const enemy of game.enemies) {
      assert.equal(enemy.path, enemy.flying ? game.map.air : game.map.routes[game.gate]);
    }
  }
  assert.equal(game.state, 'won', map.name);
  assert.equal(game.wave, map.waves.length);
  console.log(map.name, plan[2][1], 'vitória, integridade', game.integrity);
}

}
const levels = SB.Save.data.levels;
for (const [i, sector] of SB.WORLD_ONE.entries()) {
  assert.equal(SB.availableSectors().length, i + 1);
  assert.equal(SB.availableSectors().at(-1).id, sector.id);
  levels[sector.id] = {done:true};
}
assert.equal(SB.availableSectors().length, 4);
console.log('Ordem da campanha e acesso aos quatro setores após o epílogo OK.');
