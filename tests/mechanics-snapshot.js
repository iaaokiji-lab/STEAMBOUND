/* Registra métricas determinísticas da simulação (dano, cadência, economia, ondas) para comparar versões.
   Uso: node tests/mechanics-snapshot.js > saida.json */
const path = require('path');
const SB = require('./loadcore.js')(path.resolve(__dirname, '..'));
const B = (slot, type) => ({ a: 'b', slot, type }), U = (slot, spec) => ({ a: 'u', slot, spec });
const plans = {
  A: [B(0,'gatling'),B(1,'cannon'),B(2,'tesla'),U(0),U(1),U(2),U(0,'pierce'),U(1,'wide'),U(2,'chain'),U(0),U(1),U(2)],
  B: [B(0,'gatling'),B(1,'cannon'),B(2,'tesla'),U(0),U(1),U(2),U(0,'turbo'),U(1,'fire'),U(2,'static'),U(0),U(1),U(2)],
  C: [B(0,'cannon'),B(1,'cannon'),B(2,'gatling'),U(0),U(1),U(2),U(0,'wide'),U(1,'fire'),U(2,'pierce'),U(0),U(1)]
};
const out = {};
for (const k of Object.keys(plans)) {
  const g = new SB.Game(); g.newRun({});
  let i = 0, t = 0, probe = null;
  while (!g.ended && t < 2400) {
    while (i < plans[k].length) { const a = plans[k][i]; const r = a.a === 'b' ? g.build(a.slot, a.type) : g.upgrade(a.slot, a.spec); if (r.ok) i++; else break; }
    if (g.canStartWave() && g.enemies.length === 0) g.startWave();
    g.update(1 / 60); t += 1 / 60;
    if (!probe && t >= 200) probe = { enemyHp: Math.round(g.enemies.reduce((s, e) => s + e.hp, 0) * 100) / 100, enemyD: Math.round(g.enemies.reduce((s, e) => s + e.d, 0) * 100) / 100, n: g.enemies.length };
  }
  out[k] = {
    state: g.state, ticks: Math.round(t * 60), integrity: g.integrity, kills: g.kills, scrap: g.econ.scrap, ether: g.econ.ether,
    earned: g.econ.earnedScrap, shots: g.towers.map((x) => x.shots), stats: g.towers.map((x) => [x.type, x.level, x.spec, x.stats.dmg, x.stats.cd, x.stats.range]), probe
  };
}
console.log(JSON.stringify(out, null, 1));
