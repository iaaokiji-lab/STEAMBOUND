const assert=require('node:assert/strict');
const SB=require('./loadcore')(require('node:path').resolve(__dirname,'..'));
const g=new SB.Game();
assert.equal(g.build(0,'condenser').ok,false);
g.newRun({mapId:SB.STATION.id}); assert.equal(g.build(0,'condenser').ok,true);
assert.equal(g.build(1,'beacon').ok,false);
g.newRun({mapId:SB.WORLD_ONE[2].id});
const slot=g.map.slots[0];
function nearby(type,id) {
  const e=new SB.Enemy(g,id,type,0);e.x=slot.x;e.y=slot.y-26;g.enemies.push(e);return e;
}
const fast=nearby('sprinter',1), air=nearby('wasp',2), repair=nearby('riveter',3);
const cold=new SB.Tower(g,slot,'condenser',3,'ballast');
fast.abilityTime=3.2;assert.equal(fast.speedEff(),2*fast.def.speed);
cold.fire(fast);assert(fast.speedEff()<fast.def.speed);assert.equal(air.hp,air.maxHp);
const light=new SB.Tower(g,slot,'beacon',3,'lens');
assert.equal(light.findTarget(g.enemies),repair); light.fire(repair);
assert.equal(repair.damage(8,'electric'),10);
air.hp=5;repair.abilityTime=3;repair.update(1/60);assert.equal(air.hp,33);
for (const map of SB.WORLD_ONE.slice(2)) for(const w of map.waves) for(const group of w.groups) assert(SB.ENEMIES[group.t]);
console.log('Liberação das torres, pulso terrestre, arrancada, marca e reparo verificados.');
