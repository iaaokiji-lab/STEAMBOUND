const assert = require('node:assert/strict');
const SB = require('./loadcore')(require('node:path').resolve(__dirname, '..'));
const g = new SB.Game();
const fx = g.fx;
for (const map of SB.WORLD_ONE) {
  g.newRun({mapId: map.id});
  const crawler = new SB.Enemy(g, 1, 'crawler', 0);
  fx.wreck(crawler);
  const part = fx.p.find(p => p.on && p.kind === 'cog');
  assert.equal(part.floor, map.ground.pts[0][1] + (map.routes ? 13 : 5));
  let bounced = false;
  for (let i=0;i<64;i++) {
    const before = part.vy;
    fx.update(1/60);
    if (before>0 && part.vy<0) bounced = true;
    assert(part.y+part.size <= part.floor+.001);
  }
  assert(bounced);
  assert(!part.on);
  assert.equal(fx.lights.length,0);
  fx.wreck(new SB.Enemy(g,2,'wasp',0));
  assert.equal(fx.p.find(p=>p.on && p.kind==='cog').floor,null);
}
const points = [{x:0,y:50},{x:85,y:50}];
fx.arc(points,true);
assert(fx.arcs.at(-1).pts.every(p => p.y===50));
fx.arc(points);
assert.equal(fx.arcs.at(-1).beacon,false);
for (let i=0;i<30;i++) fx.explosion(100,200,38);
assert.equal(fx.lights.length,16);
assert.equal(fx.p.length,SB.CONFIG.particleCap);
fx.clear();
assert.equal(fx.lights.length,0);
fx.density=.4;
fx.wreck(new SB.Enemy(g,3,'boss',0));
fx.explosion(10,20,50);
fx.arc(points);
assert.equal(fx.lights.length,0);
assert(!fx.p.some(p=>p.on && p.kind==='cog'));
assert(fx.arcs.length && fx.rings.length);
console.log('Efeitos de combate, contato com o piso, limites e qualidade reduzida OK');
