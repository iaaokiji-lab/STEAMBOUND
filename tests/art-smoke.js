// O jogo clássico deve conseguir desenhar todos os combatentes sem carregar bitmaps.
const assert = require('node:assert/strict');
const path = require('node:path');
const SB = require('./loadcore')(path.resolve(__dirname, '..'));
global.window = { SB };
require('../js/sprites');
let shapes = 0;
const gradient = { addColorStop() {} };
const ctx = new Proxy({
  fill() { shapes++; }, fillRect() { shapes++; },
  createLinearGradient() { return gradient; }, createRadialGradient() { return gradient; },
  drawImage() { throw new Error('Bitmap inesperado no combatente procedural'); }
}, { get: (obj, key) => key in obj ? obj[key] : () => {} });
const game = new SB.Game();
for (const type of SB.TOWER_ORDER) {
  const tower = new SB.Tower(game, game.map.slots[0], type, 1, null, 0);
  const before = shapes;
  SB.Sprites.drawTower(ctx, tower, 0.25);
  assert(shapes > before, type);
}
// Estados visuais: traço instrumentado, sem depender de navegador ou bitmaps.
const trace=[], stack=[];
const detailed=new Proxy({globalAlpha:1},{
  get(obj,key) {
    if(key in obj) return obj[key];
    return (...args)=>{
      for(const a of args) if(typeof a==='number') assert(Number.isFinite(a),String(key));
      if(key==='save') stack.push({...obj});
      if(key==='restore') {
        assert(stack.length>0);
        const state=stack.pop(); for(const k of Object.keys(obj)) delete obj[k]; Object.assign(obj,state);
      }
      if(key==='drawImage') throw Error('Bitmap inesperado');
      if(key==='createLinearGradient'||key==='createRadialGradient') return gradient;
      trace.push([key,...args]);
    };
  },
  set(obj,key,value) {
    if(typeof value==='number') assert(Number.isFinite(value),String(key));
    if(key==='globalAlpha') assert(value>=0&&value<=1);
    obj[key]=value; trace.push([key,value]); return true;
  }
});
let framesTested=0;
for(const type of ['condenser','beacon']) {
  for(const lv of [1,2,3,4]) {
    const specs=lv>=3?[null,...Object.keys(SB.TOWERS[type].specs)]:[null];
    for(const spec of specs) {
      const t=new SB.Tower(game,game.map.slots[0],type,lv,spec);
      for(const density of [0.5,1]) {
        game.fx.density=density;
        const frames=[];
        for(const [charge,flash,stun,aim,phase] of [[0,0,0,0,0],[0.8,0,0,0.5,1],[0.8,0.15,0,Math.PI,2],[0.8,0.15,1,-2,3]]) {
          Object.assign(t,{charge,flash,stun,aim,ringAngle:phase});
          const snapshot=JSON.stringify([t.level,t.spec,t.charge,t.flash,t.stun,t.aim,t.ringAngle,t.stats]);
          trace.length=0; SB.Sprites.drawTower(detailed,t,phase);
          assert.equal(stack.length,0); assert.equal(detailed.globalAlpha,1);
          assert.equal(JSON.stringify([t.level,t.spec,t.charge,t.flash,t.stun,t.aim,t.ringAngle,t.stats]),snapshot);
          assert(trace.length>150,type);
          frames.push(JSON.stringify(trace)); framesTested++;
        }
        assert.equal(new Set(frames).size,4,type);
      }
    }
  }
  SB.Sprites.towerIcon(detailed,type,64,1); assert.equal(stack.length,0);
}
game.fx.density=1;
const lamp=new SB.Tower(game,game.map.slots[0],'beacon',1,null);
lamp.aim=Math.PI/2;
const target=new SB.Enemy(game,99,'crawler',0);
lamp.fire(target);
const origin=game.fx.arcs.at(-1).pts[0];
assert(Math.abs(origin.x-lamp.x)<1e-8&&Math.abs(origin.y-(lamp.y-28))<1e-8);
console.log(framesTested+' estados de desenho das novas torres validados.');
for (const type of Object.keys(SB.ENEMIES)) {
  const enemy = new SB.Enemy(game, 1, type, 0);
  const before = shapes;
  SB.Sprites.drawEnemy(ctx, enemy, 1);
  assert(shapes > before, type);
}
console.log('Cinco torres e nove inimigos desenhados em Canvas 2D.');


require('../js/scene');
const ext={x0:-20,y0:-10,x1:980,y1:490};
const scenes=new Set();
function frame(map,gate,time,low){
  const g=new SB.Game();g.newRun({mapId:map.id});g.gate=gate;
  const snapshot=JSON.stringify(g.serialize());trace.length=0;
  SB.Scene.drawFar(detailed,ext,map);SB.Scene.drawFarDynamic(detailed,time,ext,low,map);
  SB.Scene.drawNear(detailed,ext,map);SB.Scene.drawNearDynamic(detailed,time,g,low);
  assert.equal(stack.length,0);assert.equal(detailed.globalAlpha,1);assert.equal(JSON.stringify(g.serialize()),snapshot);
  return JSON.stringify(trace);
}
for(const map of SB.WORLD_ONE){
  const full=frame(map,'yard',1,false);
  assert.equal(full,frame(map,'yard',1,false));
  assert.notEqual(full,frame(map,'yard',2,false));assert.notEqual(full,frame(map,'yard',1,true));
  if(map.routes)assert.notEqual(full,frame(map,'corridor',1,false));scenes.add(full);
}
assert.equal(scenes.size,4);
for(const type of Object.keys(SB.ENEMIES)){
  const e=new SB.Enemy(game,1,type,0);
  for(const angle of [0,Math.PI/2,Math.PI,-Math.PI/2])for(const t of [0,2.8,3.1]){
    e.ang=angle;e.abilityTime=t;e.anim=t;e.walk=t;SB.Sprites.drawEnemy(detailed,e,1);
    assert.equal(stack.length,0);assert.equal(detailed.globalAlpha,1);
  }
}

console.log('Quatro cenários e 108 estados de inimigos verificados.');
