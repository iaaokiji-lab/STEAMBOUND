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

const modern=require('./loadcore')(process.cwd(),true);
const bursts=new modern.FX(64);
let activated=0;
for(const [type,family] of Object.entries(modern.Forge.book)){
  for(const [path,[spec,def]] of Object.entries(family.paths).entries()){
    if(!def.active)continue;
    bursts.ultimate({type,spec,x:90,y:80});
    const r=bursts.rings.at(-1);
    assert.equal(r.kind,'ultimate');
    assert.equal(r.path,path);
    assert.match(r.color,/^#[0-9a-f]{6}$/);
    activated++;
  }
}
assert.equal(activated,24);
for(let i=0;i<75;i++){
  bursts.impact(i,2,'pierce',.1);
  bursts.arc(points);
  bursts.explosion(i,0,32);
}
assert.equal(bursts.impacts.length,32);
assert.equal(bursts.rings.length,48);
assert.equal(bursts.rings.filter(r=>r.kind==='ultimate').length,24);
assert.equal(bursts.arcs.length,24);
points[1].x=120;
assert.equal(bursts.arcs[0].contacts[0].x,85);
bursts.update(.13);
assert.equal(bursts.impacts.length,0);
bursts.update(1);
assert(!bursts.arcs.length&&!bursts.rings.length);
bursts.impact(0,0,'ice');
bursts.clear();
assert.equal(bursts.impacts.length,0);
console.log('24 sinais de supremas, limites em rajada e expiração dos impactos OK');
