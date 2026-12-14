const assert = require('node:assert/strict');
const path = require('node:path');
const SB = require('./loadcore')(path.resolve(__dirname, '..'));
const plan = [[0,'cannon'],[2,'gatling'],[1,'tesla']];
for (const map of SB.ECHO) {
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
      } else if (game.wave === 6) assert(game.switchGate());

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
  assert.equal(game.state, "won");
  assert.equal(game.bossKilled, map.echo === 2);
  assert.equal(game.wave, map.waves.length);
  console.log(map.name, 'sem Oficina, vitória, integridade', game.integrity);
}
const [patio,signal] = SB.ECHO;
assert.equal(SB.availableEcho().length,0);
for(const m of SB.WORLD_ONE) SB.Save.data.levels[m.id]={done:true,stars:3};
assert.equal(SB.availableEcho().length,1);
assert.equal(SB.nextSector(SB.WORLD_ONE.at(-1)),patio);
SB.Save.data.levels[patio.id]={done:true,stars:2};
assert.equal(SB.availableEcho().length,2);
assert.equal(SB.nextSector(patio),signal);
assert.equal(SB.nextSector(signal),undefined);
assert.equal(SB.availableSectors().length,4);
const game = new SB.Game();
game.newRun({mapId:signal.id, workshop:{integrity:4}});
const [boss,runner,lamp] = ['signalman','courier','lantern'].map((t,i)=>new SB.Enemy(game,i,t,0));
game.enemies.push(boss,runner,lamp);
runner.damage(80,'bullet');
assert.equal(runner.speedEff(),runner.def.speed*1.7);
runner.applySlow(0.5,1);
assert.equal(runner.speedEff(),runner.def.speed/2);
assert.equal(lamp.damage(20,'bullet'),10);
lamp.damage(10,'electric');
assert.equal(lamp.damage(20,'bullet'),20);
lamp.x=boss.x+141;
boss.signalT=0.01;
boss.update(0.02);
assert.equal(runner.hasteT,2.5);
assert.equal(lamp.hasteT,0);
runner.update(2.51);
assert.equal(runner.hasteT,0);
game.enemyLeaked(boss);
assert.equal(game.integrity,0);
console.log('Desbloqueio, contra-ataques e sino do Ramal do Eco verificados.');
