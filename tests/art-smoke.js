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
      if(key==='arc'||key==='ellipse')assert(args[2]>=0&&(key!=='ellipse'||args[3]>=0),key);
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

// O mesmo desenho atende às miniaturas e à partida nas doze famílias.
const modern = require('./loadcore')(path.resolve(__dirname, '..'), true);
modern.Save.load();
const arena = new modern.Defense();
arena.newRun({mapId: modern.Forge.training.id});
let checked = 0;
function render(t) {
  trace.length = 0;
  SB.Sprites.drawTower(detailed,t,1.8);
  assert.equal(stack.length,0);
  assert.equal(detailed.globalAlpha,1);
  return JSON.stringify(trace);
}
for (const type of modern.Forge.ids) {
  const paths = Object.keys(modern.Forge.book[type].paths);
  const models = new Set();
  for (let level=1; level<=5; level++) {
    for (const spec of level<3 ? [null] : paths) {
      const t = new modern.Tower(arena,arena.map.slots[0],type,level,spec);
      models.add(render(t));
      SB.Sprites.towerIcon(detailed,type,64,level,spec);
      assert.equal(stack.length,0);
      for (const density of [0.5,1]) {
        arena.fx.density = density;
        for (const aim of [-2.6,-0.4,0.7,2.2]) {
          const frames=[];
          for (const [charge,kick,flash,stun,ability] of [
            [0,0,0,0,0],[.8,0,0,0,0],[.8,1,.05,0,0],[.8,1,.05,1,0],[0,0,0,0,1]
          ]) {
            Object.assign(t,{aim,charge,kick,flash,stun,ability,spinAngle:charge,ringAngle:charge});
            const snapshot = () => JSON.stringify({...t,game:null});
            const before = snapshot();
            frames.push(render(t));
            assert.equal(snapshot(),before);
            checked++;
          }
          assert.notEqual(frames[0],frames[2],type+' pulso');
          assert.notEqual(frames[2],frames[3],type+' pane');
          assert.notEqual(frames[0],frames[4],type+' habilidade');
          assert.equal(render(t),frames[4],type+' quadro estável');
        }
      }
    }
  }
  assert.equal(models.size,11,type+' níveis e ramos visuais');
}
assert.equal(checked,5280);
console.log(checked+' estados visuais das doze torres em Canvas 2D verificados.');

// A luz do Observatório acompanha a lente mesmo se o alvo muda entre quadros.
global.window={SB:modern};
delete require.cache[require.resolve('../js/sprites')];
require('../js/sprites');
const scope=new modern.Tower(arena,arena.map.slots[0],'scope',5,'crack');
arena.towers=[scope];
for(const dx of [-80,80])for(const dy of [-45,45]){
  scope.link={x:scope.x+dx,y:scope.y-41+dy};
  scope.aim=1.4;
  scope.flash=.18;
  trace.length=0;
  modern.Forge.signals(detailed,arena,false);
  const [,x,y]=trace.find(([k])=>k==='moveTo');
  const length=Math.hypot(dx,dy);
  assert(Math.abs(x-scope.x-25*dx/length)<1e-6);
  assert(Math.abs(y-scope.y+41-25*dy/length)<1e-6);
  scope.fault=1;
  trace.length=0;
  modern.Forge.signals(detailed,arena,true);
  assert(!trace.some(([k,u,v])=>k==='lineTo'&&u===scope.link.x&&v===scope.link.y));
  scope.fault=0;
  assert.equal(stack.length,0);
}

// Bestiário. Uma pose imóvel deve produzir os mesmos comandos inclusive em pausa.
function enemyFrame(e,alpha=1,scale=1){
  const state=JSON.stringify({...e,game:null,path:null});
  trace.length=0;
  SB.Sprites.drawEnemy(detailed,e,alpha,scale);
  assert.equal(stack.length,0);assert.equal(detailed.globalAlpha,1);
  assert.equal(JSON.stringify({...e,game:null,path:null}),state);
  return JSON.stringify(trace);
}
const actions={
  crawler:{walk:2.6},sprinter:{abilityTime:3.25},armored:{thick:true,plate:0},
  riveter:{abilityTime:2.86},wasp:{anim:1.2},courier:{hp:70},
  lantern:{discharged:true},boss:{stompT:.23},signalman:{bellAt:.9}
};
let poses=0;
for(const type of Object.keys(SB.ENEMIES)){
  for(const density of [.5,1])for(const ang of [0,Math.PI/2,Math.PI,-Math.PI/2]){
    game.fx.density=density;
    const e=Object.assign(new SB.Enemy(game,1,type,0),{ang,walk:.4,anim:1});
    const base=enemyFrame(e);
    const action=Object.assign({},e,actions[type]);
    assert.notEqual(base,enemyFrame(action),type+' em ação');
    for(const instance of [e,action,{...action,hit:.1,markTime:1,burnT:1},
      {...action,hasteT:.4},{...action,slowT:.2},{...action,affliction:{freeze:.5,stun:.5}}]){
      for(const zoom of [1,1.32]){
        const alpha=zoom===1?1:.43;
        assert.equal(enemyFrame(instance,alpha,zoom),enemyFrame(instance,alpha,zoom),type);
        poses++;
      }
    }
  }
  SB.Sprites.enemyIcon(detailed,type,48);assert.equal(stack.length,0);
}
assert.equal(poses,864);
const signal=new SB.Enemy(game,3,'signalman',0);
assert.equal(signal.bellAt,undefined);
signal.signalT=.01;signal.update(1/60);
assert.equal(signal.bellAt,signal.anim);
assert.equal(signal.signalT,signal.def.signalEvery);
console.log(poses+' poses de Devoradores e chefes, incluindo o toque real do sino.');
