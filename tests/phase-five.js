const assert = require('node:assert/strict');
const SB = require('./loadcore')(require('node:path').resolve(__dirname,'..'));

function run(map=SB.PROLOGUE,snapshot=null) {
  const g = new SB.Game();
  g.newRun({mapId:map.id,snapshot});
  return g;
}
function clear(g) {
  assert(g.startWave());
  for(let tick=0;tick<12000 && !g.ended && g.enemiesLeft;tick++) g.update(1/60);
  assert(g.ended || g.canSnapshot());
}
const levels = [...SB.WORLD_ONE,...SB.ECHO,SB.PROLOGUE];
for(const map of levels) {
  const a=map.assignment;
  assert(a.split>0 && a.split<map.waves.length);
  for(const path of map.routes ? Object.values(map.routes) : [map.ground]) {
    const p=path.at(path.length-(path.pts.at(-1)[0]-a.x));
    assert(Math.abs(p.x-a.x)<.01 && Math.abs(p.y-a.y)<.01);
  }
  const g=run(map);
  const flyer=new SB.Enemy(g,1,'wasp',0);
  flyer.d=flyer.path.length;
  g.passPost(flyer);
  assert.equal(g.postHP,3);
  const visitor = new SB.Enemy(g,2,'crawler',0);
  visitor.d=visitor.path.length;
  g.passPost(visitor);
  g.passPost(visitor);
  assert.equal(g.postHP,2);
  if(map.cover) {
    assert.equal(map.slots.length,4);
    assert(g.build(3,'gatling').ok);
    const t=g.towerAt(3),o=map.cover;
    const point={x:o.x+25,y:o.y+10,alive:true,r:11,progress:()=>1};
    assert(SB.blocked(map,t.x,t.y-26,point.x,point.y));
    assert.equal(t.findTarget([point]),null);
    const cannon=new SB.Tower(g,map.slots[3],'cannon',1,null);
    assert.equal(cannon.findTarget([point]),point);
  }
  const restored = run(map,SB.Save.validate({run:g.serialize()}).run);
  assert.equal(restored.signalSide,g.signalSide);
  assert.equal(restored.postHP,2);
  if(map.cover) assert.equal(restored.towerAt(3).type,'gatling');
}

assert.equal(SB.WORLD_ONE.length,4);
assert.equal(SB.nextSector(SB.PROLOGUE),SB.MAP);
assert.equal(SB.availableEcho().length,0);
for(const plan of [[[0,'cannon'],[2,'gatling']],[[3,'gatling'],[1,'cannon']]]) {
  const g=run();
  for(const args of plan) assert(g.build(...args).ok);
  clear(g);
  assert.equal(g.postActive,false);
  const resumed=run(SB.PROLOGUE,SB.Save.validate({run:g.serialize()}).run);
  assert.equal(resumed.task,g.map.assignment.end);
  clear(resumed);
  assert(resumed.result.won && resumed.result.postSaved);
  const first=!SB.Save.level(g.map.id).done;
  assert.equal(SB.Save.recordResult(g.map.id,resumed.result),first?5:0);
  SB.Save.data=SB.Save.validate(SB.Save.data);
  assert.equal(SB.availableSectors().length,1);
}
const partial=run();
partial.build(0,'gatling');
clear(partial); clear(partial);
assert(partial.result.won && !partial.result.postSaved);
const lost=run();
clear(lost);
SB.Save.setRun(lost.serialize());
clear(lost);
assert.equal(lost.result.won,false);
assert.equal(lost.result.lastBreach.type,'crawler');
SB.Save.recordResult(lost.map.id,lost.result);
assert.equal(SB.Save.hasRun(),false);
assert.equal(run().wave,0);
const legacy=SB.Save.validate({run:{mapId:SB.MAP.id,nextWave:6,towers:[],integrity:14}});
assert.equal(run(SB.MAP,legacy.run).wave,6);
for(const hp of [0,1]) {
  const g=run(SB.WORLD_ONE[3]);
  g.postHP=hp;
  const crusher=new SB.Enemy(g,1,'boss',7);
  assert.equal(crusher.hp,hp?1250:1450);
  g.enemyLeaked(crusher);
  assert.equal(g.integrity,0);
}
assert.equal(new SB.Enemy(run(SB.MAP),1,'boss',9).hp,4200);
console.log('Etapa 5 · prólogo, cobertura, sete postos, resgate parcial, retomada, bônus único e chefe OK.');

// Todas as recompensas devem ser alcançáveis em um perfil sem Oficina.
for (const map of levels) {
  const game=run(map);
  const plan=map===SB.ECHO[1] ? [[0,'gatling'],[1,'cannon'],[2,'tesla']] :
    map.echo ? [[0,'cannon'],[1,'tesla'],[2,'gatling']] :
    [[0,'cannon'],[3,'gatling'],[1,'tesla'],[2,'gatling']];
  while(!game.ended && game.time<800){
    for(const [slot,type] of plan) {
      if (game.towerAt(slot)) continue;
      const built=game.build(slot,type);
      if (!built.ok && map===SB.ECHO[1]) break;
    }
    if(game.towers.length>=3) for(const t of game.towers)
      game.upgrade(t.slot.id,Object.keys(t.def.specs)[0]);
    if(game.canStartWave() && !game.enemiesLeft) {
      if(map.switches && game.wave===map.waves.length-1) game.switchGate();
      game.startWave();
    }
    game.update(1/60);
  }
  assert(game.result?.won && game.result.postSaved,map.name);
  console.log(map.name,'· posto salvo com',game.postHP,'de 3 · vitória com',game.integrity);
}
