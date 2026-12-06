/* Atlas visual v0.3.3. Sem regras de jogo; mantém proporção e fallback. */
(function () {
  'use strict';
  const SB = window.SB;
  const frames = {"pause":[2,2,75,76],"play":[82,19,76,42],"coin":[162,2,75,76],"shield":[242,2,75,76],"wave":[325,2,70,76],"gauge":[402,3,76,74],"upgrade":[483,2,74,76],"sell":[563,2,74,76],"info":[3,82,73,76],"warning":[82,87,76,66],"check":[162,82,76,76],"lock":[249,82,62,76],"rapid":[322,84,76,72],"damage":[402,84,76,72],"splash":[482,84,76,72],"burn":[562,84,76,72],"chain":[2,164,76,71],"pierce":[82,162,76,75],"range":[162,163,76,74],"critical":[242,163,76,74],"stun":[322,163,76,74],"slow":[402,163,76,74],"armor":[482,162,76,76],"repair":[562,162,75,76],"income":[2,242,76,76],"overdrive":[82,243,76,73],"reload":[162,242,76,76],"speed":[242,245,76,69],"multi":[322,245,76,69],"radar":[402,243,76,74],"trap":[482,246,76,68],"ultimate":[562,244,76,72],"pad1":[2,326,76,68],"pad2":[82,325,76,70],"pad3":[162,322,76,75],"pad4":[242,322,76,75],"road":[322,328,76,64],"vent":[402,323,76,73],"portal":[482,324,76,71],"core":[562,334,76,51],"boiler":[2,415,76,50],"chimney":[99,402,42,76],"generator":[162,412,76,56],"lamp":[267,402,26,76],"crate":[322,403,76,73],"barrier":[402,416,76,48],"scrapheap":[482,423,76,34],"gear":[562,403,76,74],"target":[2,483,76,73],"selection":[83,482,74,76],"alert":[162,486,76,68],"waypoint":[242,482,76,75],"coinfx":[322,495,76,49],"bullet":[402,512,76,15],"shell":[500,503,39,34],"flameshell":[562,511,76,18],"spark":[13,570,54,60],"electric":[92,564,55,72],"blast":[165,562,70,76],"flash":[242,571,76,57]};
  let image = null, ready = false;
  function draw(ctx, name, x, y, w, h, angle=0, anchor=0.5) {
    const f = frames[name];
    if (!ready || !f || !Number.isFinite(x+y+w+h+angle) || w <= 0 || h <= 0) return false;
    const scale = Math.min(w/f[2], h/f[3]), dw=f[2]*scale, dh=f[3]*scale;
    ctx.save(); ctx.translate(x,y); if(angle) ctx.rotate(angle);
    ctx.drawImage(image,...f,-dw/2,-dh*anchor,dw,dh); ctx.restore(); return true;
  }
  // Existing menu sheets are four equal-width frames, loaded independently.
  const ships = {};
  function shipFrame(time, phase=0) { return ((Math.floor(time*14+phase)%4)+4)%4; }
  function drawShip(ctx,name,x,y,w,time,phase=0) {
    const im=ships[name]; if(!im || !im.complete || !im.naturalWidth || im.naturalWidth%4) return false;
    const sw=im.naturalWidth/4, sh=im.naturalHeight, h=w*sh/sw;
    ctx.drawImage(im,shipFrame(time,phase)*sw,0,sw,sh,x-w/2,y-h/2,w,h);
    return true;
  }
  SB.Art = { frames, draw, drawShip, shipFrame, get ready(){return ready;} };
  if(typeof Image !== 'undefined') {
    image=new Image();
    image.onload=()=>{ if(image.naturalWidth!==640||image.naturalHeight!==640)return;
      ready=true; if(typeof document !== 'undefined') document.documentElement.classList.add('game-art-ready');
      if(SB.App && SB.App.renderer) SB.App.renderer.dirty=true;
    };
    image.src='assets/art/game.webp';
    if(typeof document !== 'undefined') for(const name of ['far','mid','near']) {
      const im=ships[name]=new Image(); im.src='assets/menu/airship-'+name+'.webp';
    }
  }
})();
