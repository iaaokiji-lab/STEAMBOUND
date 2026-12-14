'use strict';
// Simula a campanha sem recompensas anteriores, sem tripulação e sem antecipação.
const assert = require('node:assert/strict');
const S = require(process.cwd() + '/tests/loadcore')(process.cwd(), true);
const F = S.Forge;
S.Save.load();
for (const m of [S.PROLOGUE, ...S.WORLD_ONE, ...S.ECHO, ...F.extras]) {
  const g = new S.Defense();
  g.newRun({ mapId: m.id });
  g.advance = false;
  g.wind = 2;
  g.signalSide = 0;
  const plan = m.prologue
    ? [
        [0, 'cannon'],
        [2, 'gatling'],
      ]
    : m.echo === 2
      ? [
          [0, 'gatling'],
          [1, 'tesla'],
          [2, 'gatling'],
        ]
      : m.echo
        ? [
            [0, 'cannon'],
            [1, 'tesla'],
            [2, 'gatling'],
          ]
        : [
            [0, 'cannon'],
            [3, 'gatling'],
            [1, 'tesla'],
            [2, 'gatling'],
          ];
  while (!g.ended && g.time < 1300) {
    if (!g.enemiesLeft || Math.floor(g.time * 60) % 30 === 0) {
      for (const [slot, type] of plan) if (!g.towerAt(slot) && !g.build(slot, type).ok && m.echo === 2) break;
      if (g.towers.length >= 3)
        for (const t of g.towers) if (t.level < 4) g.upgrade(t.slot.id, Object.keys(F.book[t.type].paths)[0]);
    }
    if (g.canStartWave() && !g.enemiesLeft) {
      if (m.switches && g.wave === m.waves.length - 1) g.switchGate();
      g.startWave();
    }
    g.update(1 / 60);
  }
  assert(g.result?.won, 'Defesa não concluída em ' + m.name + ' · onda ' + g.wave);
  if (m.id === S.MAP.id) assert(g.time >= 180 && g.time <= 300);
  console.log(m.name, g.result?.won, g.wave, g.integrity, g.postHP, Math.floor(g.time));
}
