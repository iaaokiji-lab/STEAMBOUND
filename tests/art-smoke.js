const assert=require('node:assert/strict');global.window={SB:{}};let img;global.Image=class{constructor(){img=this;}set src(v){this.path=v;}};require('../js/art.js');const A=window.SB.Art;const calls=[];const ctx={save(){},restore(){},translate(){},rotate(){},drawImage(...a){calls.push(a);}};assert.equal(A.draw(ctx,'coin',0,0,40,40),false);img.naturalWidth=640;img.naturalHeight=640;img.onload();for(const [name,r] of Object.entries(A.frames)){assert(r[0]>=0&&r[1]>=0&&r[0]+r[2]<=640&&r[1]+r[3]<=640,name);assert(A.draw(ctx,name,0,0,40,20));const a=calls.at(-1);assert(Math.abs(a[7]/a[8]-r[2]/r[3])<1e-9,name+' aspect');}assert(!A.draw(ctx,'invalid',0,0,40,20));console.log(Object.keys(A.frames).length+' atlas frames: bounds, aspect and fallback OK');

assert.deepEqual([0,1,2,3,4,5,6,7].map(i=>A.shipFrame((i+.1)/14)),[0,1,2,3,0,1,2,3]);assert.equal(A.shipFrame(-.01),3);assert.equal(A.drawShip(ctx,'missing',0,0,20,0),false);console.log('Aircraft animation: frame cycling and missing asset fallback OK');


// Folhas opcionais: recorte inteiro, proporção original e pivô estável.
global.window = { SB: {} };
const sheets = {};
global.Image = class { set src(v) { sheets[v.split('/').pop().replace('.png','')] = this; } };
require('../js/sprites.js');
const S = global.window.SB.Sprites;
const spriteCalls = [];
let procedural = 0;
const gradient = {addColorStop() {}};
const canvas = new Proxy({
  drawImage(...a) { spriteCalls.push(a); },
  fill() { procedural++; }, fillRect() { procedural++; },
  createLinearGradient() { return gradient; }, createRadialGradient() { return gradient; }
}, {get(obj,key) {return key in obj ? obj[key] : () => {};}});
const near = (a,b) => assert(Math.abs(a-b)<1e-7, a+' != '+b);
const grids = {gatling:[4,12],cannon:[8,6],tesla:[8,6],enemies:[10,8]};
function ready(name,cw,ch) {
  const [cols,rows] = grids[name];
  Object.assign(sheets[name],{complete:true,naturalWidth:cols*cw,naturalHeight:rows*ch});
}
function check(name,before,anchor,y) {
  assert.equal(spriteCalls.length,before+1);
  const [im,sx,sy,sw,sh,dx,dy,dw,dh]=spriteCalls.at(-1);
  assert.equal(im,sheets[name]);
  assert([sx,sy,sw,sh].every(Number.isInteger));
  assert(sx>=0&&sy>=0&&sx+sw<=im.naturalWidth&&sy+sh<=im.naturalHeight);
  near(dw/dh,sw/sh); near(dx+dw/2,0); near(dy+dh*anchor,y);
}
const specs={gatling:['pierce','turbo'],cannon:['wide','fire'],tesla:['chain','static']};
let towers=0,enemies=0;
for(const name of Object.keys(specs)) {
  ready(name,100,60);
  for(const [level,spec] of [[1,null],[2,null],[3,specs[name][0]],[3,specs[name][1]],[4,specs[name][0]],[4,specs[name][1]]])
    for(const state of [{},{flash:1},{kick:1},{charge:1}])
      for(const time of [0,0.2,0.4,0.6]) {
        const before=spriteCalls.length;
        S.drawTower(canvas,{x:0,y:0,type:name,level,spec,aim:0,flash:0,kick:0,charge:0,shots:0,stun:0,...state},time);
        check(name,before,1,3); towers++;
      }
}
ready('enemies',80,120);
for(const [type,r] of [['crawler',11],['armored',15],['wasp',9],['boss',36]])
  for(const state of [{},{hit:1},{slowT:1}])
    for(let i=0;i<5;i++) {
      const before=spriteCalls.length;
      S.drawEnemy(canvas,{x:0,y:0,type,r,ang:0,flying:type==='wasp',walk:i,anim:i/12,hit:0,slowT:0,burnT:0,...state},1);
      check('enemies',before,0.7,0); enemies++;
    }
const tower={x:0,y:0,type:'gatling',level:1,spec:null,aim:0,flash:0,kick:0,shots:0,stun:0};
const enemy={x:0,y:0,type:'crawler',r:11,ang:0,flying:false,walk:0,anim:0,hit:0,slowT:0,burnT:0};
function fallback(draw) {
  const before=spriteCalls.length,count=procedural;
  draw(); assert.equal(spriteCalls.length,before); assert(procedural>count);
}
sheets.gatling.naturalWidth++; fallback(()=>S.drawTower(canvas,tower,0));
sheets.gatling.complete=false; fallback(()=>S.drawTower(canvas,tower,0));
sheets.enemies.naturalHeight=0; fallback(()=>S.drawEnemy(canvas,enemy,1));
console.log(towers+' quadros de torres, '+enemies+' quadros de inimigos e 3 fallbacks: OK');

 // Contrato específico das folhas normalizadas (128 x 128).
for (const name of Object.keys(specs)) {
  ready(name,128,128);
  for (const [level,spec] of [[1,null],[2,null],[3,specs[name][0]],[3,specs[name][1]],[4,specs[name][0]],[4,specs[name][1]]]) {
    for (const state of [{},{flash:1},{kick:1},{charge:1}]) {
      const before=spriteCalls.length;
      S.drawTower(canvas,{x:0,y:0,type:name,level,spec,aim:0,flash:0,kick:0,charge:0,shots:0,stun:0,...state},0);
      check(name,before,115/128,3);
      if(name==='tesla' && state.flash) assert.equal(spriteCalls.at(-1)[1],5*128);
    }
  }
}
ready('enemies',128,128);
for(const [type,r] of [['crawler',11],['armored',15],['wasp',9],['boss',36]]) {
  const before=spriteCalls.length;
  S.drawEnemy(canvas,{x:0,y:0,type,r,ang:0,flying:type==='wasp',walk:0,anim:0,hit:0,slowT:0,burnT:0},1);
  check('enemies',before,type==='wasp'?88/128:115/128,type==='wasp'?0:r*.55);
}
console.log('76 cenários de folha normalizada: escala, pivô e descarga Tesla OK');
