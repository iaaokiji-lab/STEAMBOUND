'use strict';
// Two viable plans with no Workshop, crew, early start or optional post reward.
const assert=require('node:assert/strict');
const S=require('./loadcore')(process.cwd(),true);S.Save.load();
for(const m of S.WORLD_ONE)for(const plan of [
 ['cannon','tesla','gatling','gatling'],
 ['cannon','tesla','gatling','cannon']
]){
 const g=new S.Defense();g.newRun({mapId:m.id});g.advance=false;g.wind=0;g.signalSide=0;g.postHP=0;
 const budgets=[];
 while(!g.ended&&g.time<1300){
  if(!g.enemiesLeft||Math.floor(g.time*60)%30===0){
   for(const slot of [0,3,1,2])if(!g.towerAt(slot))g.build(slot,plan[slot]);
   if(g.towers.length>=3)for(const t of g.towers)if(t.level<4)g.upgrade(t.slot.id,Object.keys(S.Forge.book[t.type].paths)[0]);
  }
  if(g.canStartWave()&&!g.enemiesLeft){
   if(m.switches&&g.wave===g.waves.total-1)g.switchGate();
   budgets.push([g.econ.scrap,g.econ.ether]);g.startWave();
  }
  g.update(1/60);
 }
 assert(g.result?.won,m.name+' '+plan.join('/'));
 assert(!g.result.postSaved);
 assert.equal(budgets.length,g.waves.total);
 assert(budgets.every(([s,e])=>s>=0&&e>=0));
 console.log(m.name,plan.join('/'),g.integrity+' PV',JSON.stringify(budgets));
}
