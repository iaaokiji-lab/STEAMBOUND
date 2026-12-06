const load = require('./loadcore.js');
function run(plan, opts) {
  opts = opts || {};
  const SB = load(require('path').resolve(__dirname,'..'));
  const g = new SB.Game();
  g.newRun({ workshop: opts.workshop });
  let i = 0, t = 0, log = [];
  const minBuilds = opts.minBuilds || 1;
  g.on((n, d) => { if (n === 'waveclear') log.push('w' + (d.index + 1) + ':' + g.integrity + '/' + g.econ.scrap + 's'); });
  while (!g.ended && t < 2400) {
    // executa plano
    while (i < plan.length) {
      const a = plan[i];
      const r = a.a === 'build' ? g.build(a.slot, a.type) : g.upgrade(a.slot, a.spec);
      if (r.ok) i++; else break;
    }
    const builds = plan.slice(0, i).filter((a) => a.a === 'build').length;
    if (builds >= minBuilds && g.canStartWave() && (opts.rush || g.enemies.length === 0)) g.startWave();
    g.update(1 / 60); t += 1 / 60;
  }
  return { result: g.state, t: Math.round(t), int: g.integrity, wave: g.waves.next, planDone: i + '/' + plan.length, scrap: g.econ.scrap, ether: g.econ.ether, log: log.join(' ') };
}
const B = (slot, type) => ({ a: 'build', slot, type }), U = (slot, spec) => ({ a: 'up', slot, spec });
const plans = {
  balanced: [B(0,'gatling'),B(1,'cannon'),B(2,'tesla'),U(0),U(1),U(2),U(0,'pierce'),U(1,'wide'),U(2,'chain'),U(0),U(1),U(2)],
  gatlingOnly: [B(0,'gatling'),B(1,'gatling'),B(2,'gatling'),U(0),U(1),U(2),U(0,'pierce'),U(1,'pierce'),U(2,'pierce'),U(0),U(1),U(2)],
  cannonTesla: [B(0,'cannon'),B(1,'tesla'),B(2,'cannon'),U(0),U(1),U(2),U(0,'wide'),U(1,'static'),U(2,'fire'),U(0),U(1),U(2)],
  teslaHeavy: [B(0,'tesla'),B(1,'tesla'),B(2,'tesla'),U(0),U(1),U(2),U(0,'chain'),U(1,'chain'),U(2,'static'),U(0),U(1),U(2)],
  noUpgrades: [B(0,'gatling'),B(1,'cannon'),B(2,'tesla')],
  twoTowers: [B(0,'gatling'),B(1,'tesla'),U(0),U(1),U(0,'pierce'),U(1,'chain'),U(0),U(1)]
};
for (const k of Object.keys(plans)) console.log(k.padEnd(12), JSON.stringify(run(plans[k])));

// --- diagnóstico do chefe ---
function bossTest(plan, label, hpOverride) {
  const SB = load(require('path').resolve(__dirname,'..'));
  if (hpOverride) SB.ENEMIES.boss.hp = hpOverride;
  const g = new SB.Game(); g.newRun({});
  let i = 0, t = 0, info = 'killed';
  g.on((n, d) => { if (n === 'basehit' && d.type === 'boss') info = 'LEAK boss hp ' + Math.round(d.hp) + '/' + d.maxHp; });
  while (!g.ended && t < 2400) {
    while (i < plan.length) { const a = plan[i]; const r = a.a === 'build' ? g.build(a.slot, a.type) : g.upgrade(a.slot, a.spec); if (r.ok) i++; else break; }
    if (g.canStartWave() && g.enemies.length === 0) g.startWave();
    g.update(1 / 60); t += 1 / 60;
  }
  console.log(label.padEnd(14), g.state, 'int', g.integrity, info, 'plan', i + '/' + plan.length, 'ether', g.econ.ether);
}
const GP = [B(0,'gatling'),B(1,'cannon'),B(2,'tesla'),U(0),U(1),U(2),U(0,'pierce'),U(2,'chain'),U(1,'wide'),U(0),U(2),U(1)];
bossTest(GP, 'balanced');
bossTest([B(0,'gatling'),B(1,'cannon'),B(2,'tesla'),U(0),U(1),U(2),U(1,'wide'),U(0,'pierce'),U(1),U(2,'static'),U(0)], 'cannon-focus');
bossTest([B(0,'cannon'),B(1,'cannon'),B(2,'gatling'),U(0),U(1),U(2),U(0,'wide'),U(1,'fire'),U(2,'pierce'),U(0),U(1)], 'cannon x2');
bossTest(GP, 'balanced hp5500', 5500);
bossTest(GP, 'balanced hp4500', 4500);
