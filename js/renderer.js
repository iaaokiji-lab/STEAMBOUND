/* STEAMBOUND — renderização: ajuste de resolução, camadas em cache e composição de cada quadro. */
(function () {
  'use strict';
  const SB = window.SB;
  const S = SB.Sprites, TAU = Math.PI * 2;
  const W = SB.WORLD.w, H = SB.WORLD.h;

  // The painted flags under the lower rail span source rows 568–582.
  const yardY = row => -9 + row * 563 / 782;
  const treadOffset = yardY(575) - SB.MAP.ground.pts[0][1];
  const feet = { crawler:11, armored:15, boss:40, courier:14, signalman:28, sprinter:11, riveter:15 };

  class Renderer {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d', { alpha: false });
      this.far = document.createElement('canvas');
      this.near = document.createElement('canvas');
      this.low = false;
      this.halos = new Map();
      this.maxDpr = 2; // teto de resolução interna; a adaptação automática pode reduzi-lo em aparelhos lentos
      this.valley = document.getElementById('valley');
      this.yard = document.getElementById('yard-art');
      this.kit = document.getElementById('rail-kit');
      this.junction = document.getElementById('junction-art');
      this.bridge = document.getElementById('bridge-art');
      this.echoArt = {echo:document.getElementById('echo-art'),signal:document.getElementById('signal-art')};
      this.hall = document.getElementById('station-art');
      this.yard.addEventListener('load', () => { this.dirty = true; });
      this.valley.addEventListener('load', () => { this.dirty = true; });
      this.resize();
    }
    camera(zoom, slot) {
      this.zoom = zoom;
      const x=slot ? this.cssW/2-(this.ox+slot.x*this.k) : 0;
      const y=slot ? this.cssH/2-(this.oy+(slot.y-25)*this.k) : 0;
      this.pan(x*zoom,y*zoom);
      const control = document.getElementById('field-zoom');
      control.textContent = zoom>1 ? '−' : '＋';
      control.setAttribute('aria-pressed',String(zoom>1));
      control.setAttribute('aria-label',zoom>1 ? 'Restaurar visão geral' : 'Ampliar campo');
    }
    pan(x,y) {
      const limit = (d,v) => Math.max(-d*(this.zoom-1)/2,Math.min(v,d*(this.zoom-1)/2));
      this.panX=limit(this.cssW,x);
      this.panY=limit(this.cssH,y);
      this.canvas.style.transform = this.zoom===1 ? '' : 'translate('+this.panX+'px,'+this.panY+'px) scale('+this.zoom+')';
    }
    /** ajusta a resolução interna ao tamanho disponível (limite de DPR e de pixels) */
    resize() {
      const w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight);
      let d = Math.min(window.devicePixelRatio || 1, this.maxDpr);
      while (w * h * d * d > 2.4e6 && d > 1) d -= 0.25;
      d = Math.max(1, d);
      this.cssW = w; this.cssH = h; this.dpr = d;
      this.canvas.width = Math.round(w * d); this.canvas.height = Math.round(h * d);
      this.canvas.style.width = w + 'px'; this.canvas.style.height = h + 'px';
      // Fit the playable strip between the actual control bars. The same
      // transform drives rendering, pointer picking and the tower panel.
      const hud = document.getElementById('hud');
      const inGame = !hud.hidden;
      const top = inGame ? document.getElementById('hud-top').getBoundingClientRect().bottom : 0;
      const floor = inGame ? document.getElementById('hud-bottom').getBoundingClientRect().top : h;
      const low = inGame ? 44 : 0, high = inGame ? 458 : H;
      // Include the entire arch left of the spawn point in the touch transform.
      this.camera(1);
      const left = inGame ? -64 : 0;
      this.k = Math.min(w / (W-left), Math.max(1, floor - top) / (high - low));
      this.ox = (w - (W+left) * this.k) / 2;
      this.oy = (top + floor - (low + high) * this.k) / 2;
      this.dirty = true;
    }
    setMaxDpr(v) { if (v !== this.maxDpr) { this.maxDpr = v; this.resize(); } }
    toWorld(cx,cy) {
      return {x:((cx-this.panX-this.cssW/2)/this.zoom+this.cssW/2-this.ox)/this.k,
              y:((cy-this.panY-this.cssH/2)/this.zoom+this.cssH/2-this.oy)/this.k};
    }
    toScreen(wx,wy) {
      return {x:(this.ox+wx*this.k-this.cssW/2)*this.zoom+this.cssW/2+this.panX,
              y:(this.oy+wy*this.k-this.cssH/2)*this.zoom+this.cssH/2+this.panY};
    }

    portal(c, x, y, size, offset = 13) {
      const floor = y + offset;
      c.fillStyle = '#130d0a';
      c.fillRect(x-size*.31, floor-size*.66, size*.62, size*.66);
      c.drawImage(this.kit, 6,48,696,696, x-size/2,floor-size,size,size);
    }
    platform(c, x, end, y) {
      // Reuse the painted walking surface in sections with a shared baseline.
      for (let start=x; start<end; start+=380) {
        const width = Math.min(380,end-start);
        c.drawImage(this.yard,555,550,width*1.4,48,start,y-3,width+.4,33);
      }
    }
    // Steelwork is cached with the scenery. The web and flanges come from
    // the painted iron pier in the mine, including its riveted splice.
    trestles(c, ext) {
      const steel = (a,b,x,y,width) => {
        const len = Math.hypot(x-a,y-b);
        c.save();
        c.translate(a,b);
        c.rotate(Math.atan2(a-x,y-b));
        const count = Math.ceil(len / (width*4.5));
        for(let n=0;n<count;n++)
          c.drawImage(this.junction,405,182,67,202,-width/2,n*len/count,width,len/count+1);
        c.restore();
      };
      const {yard, corridor} = this.map.routes;
      const lower = corridor.pts[0][1]+25;
      const left = corridor.pts[3][0];
      const end = corridor.pts[1][0];
      const shaft = yard.pts[1][0];
      const top = 166;
      const bottom = Math.max(520,ext.y1+5);
      // Short braces transfer each deck to its pier. Leave the centre
      // open so moving enemies remain legible against the ravine.
      for (const x of [left,shaft,end,868]) {
        const foot = x===868 ? top : lower;
        for (const dir of [-1,1]) {
          if (x!==left || dir===1) steel(x,top+64,x+dir*58,top,13);
          if(x!==868 && !(x===end && dir===1)) steel(x,lower+56,x+dir*51,lower,17);
        }
        steel(x,foot,x,bottom,54);
        steel(x,top,x,foot+8,32);
      }
      steel(0, yard.pts[0][1],0,bottom,60);
      steel(0,lower,end,lower,22);
      for (const {x,y} of this.map.slots) {
        steel(x,top,x,y+10,21);
        if (x <= end) steel(x,y,x,lower,21);
        else steel(x,y+29,end,y+83,22);
        steel(x-32,y+3,x,y+36,10);
        steel(x+32,y+3,x,y+36,10);
      }
    }
    // A suspended pump hangs from the deck, clear of the last lift.
    pumpFrame(c, x, y, deck) {
      this.pump={x,y};
      c.save();
      c.translate(x,y);
      const edge='#160f0d', brass=c.createLinearGradient(-15,0,15,0);
      for(const [stop,color] of [[0,'#492917'],[.2,'#b46c2e'],[.32,'#ffd982'],[.48,'#a85b22'],[.85,'#482317'],[1,'#98582a']])
        brass.addColorStop(stop,color);
      const iron=c.createLinearGradient(-27,0,27,0);
      iron.addColorStop(0,'#111317');iron.addColorStop(.25,'#525253');iron.addColorStop(1,'#16181d');
      for (const u of [-33,33]) {
        c.fillStyle=edge; c.fillRect(u-4,deck-y,8,y-deck+34);
        c.fillStyle='#72533a'; c.fillRect(u-3,deck-y,2,y-deck+34);
        for(const v of [deck-y+7,30]) S.fillRR(c,u-6,v-4,12,8,2,brass,edge);
      }
      S.fillRR(c,-43,31,86,8,2,'#65412c',edge);
      S.fillRR(c,-28,-30,56,61,7,iron,edge);
      for(let i=-22;i<=23;i+=9) {
        c.fillStyle='#383738';c.fillRect(i,-26,3,53);
        S.rivet(c,i,34,1.4);
      }
      S.fillRR(c,-12,-58,24,29,3,brass,edge);
      c.fillStyle='#d38d49';c.fillRect(-8,-56,4,26);
      for(const v of [-59,-34]) S.fillRR(c,-16,v,32,6,2,brass,edge);
      S.fillRR(c,13,-50,9,22,2,'#71482f',edge);
      S.fillRR(c,10,-53,15,6,2,brass,edge);
      for(const v of [-56,-31,-24,27]){
        c.fillStyle='#f6bf686e';c.fillRect(-14,v-2,28,1);
        for(const u of [-12,12]) S.rivet(c,u,v,1);
      }
      for(const u of [-33,33]){
        for(let v=deck-y+12;v<29;v+=18) {
          S.fillRR(c,u-5,v,10,4,1,'#523a2b',edge);
          S.rivet(c,u,v+1,1);
        }
      }
      S.circ(c,0,7,24,edge);
      S.circ(c,0,7,22,'#544131');
      c.restore();
    }
    industry(game) {
      const c=this.ctx, t=game.time, {x,y}=this.pump;
      const bridge=this.map===SB.WORLD_ONE[2], mine=this.map===SB.WORLD_ONE[3];
      const phase=t*(bridge?1.5:mine?3:2.4);
      const angle=this.low?0:phase;
      c.save(); c.translate(x,y);
      S.gear(c,0,7,20,12,angle,'#a16a37','#211916');
      S.circ(c,0,7,13,'#392e28');
      S.circ(c,0,7,5,'#d3954e');
      // Fixed 28-unit rod, crank pin and vertically constrained piston.
      const px=11*Math.cos(angle), py=7+11*Math.sin(angle);
      const piston=py-Math.sqrt(28*28-px*px);
      c.fillStyle='#aa9580';c.fillRect(-3,-28,6,piston+28);
      c.beginPath();c.moveTo(0,piston);c.lineTo(px,py);
      c.strokeStyle='#201918';c.lineWidth=8;c.stroke();
      c.strokeStyle='#b79569';c.lineWidth=4;c.stroke();
      S.circ(c,px,py,3,'#ffd481');
      if(bridge){
        const bottom=64+18*Math.sin(angle);
        for(const u of [-12,12]) {
          c.fillStyle='#1d1510';c.fillRect(u-2,39,4,bottom-39);
          c.fillStyle='#936640';c.fillRect(u-1,39,1,bottom-39);
        }
        for(let j=0;j<3;j++) {
          S.fillRR(c,-20,bottom+j*6,40,6,1,'#463329','#100e0d');
          c.fillStyle='#b88753';c.fillRect(-18,bottom+j*6+1,36,1);
        }
      } else if(mine) {
        c.fillStyle='#ff873f';
        for(let j=-2;j<=2;j++) c.fillRect(j*7-2,32,4,5);
      } else {
        S.circ(c,-20,-19,9,'#1b120f');
        S.circ(c,-20,-19,7,'#e1be79');
        c.translate(-20,-19);c.rotate(.8*Math.sin(angle));
        c.fillStyle='#441711';c.fillRect(-1,-6,2,8);
      }
      c.restore();
      if(this.low) return;
      c.save();
      c.globalCompositeOperation='lighter';
      const region=game.map.region;
      const warm=region===3 || (!region && mine);
      const wind=region===2 || (!region && bridge);
      const wet=region===1 || (!region && this.useYard);
      const tint=warm?'#ff7430':wind?'#ffd591':'#95d9ff';
      if(mine) this.halo(x,y+35,37,'#ff6123',.32+.12*Math.cos(phase));
      this.halo(x,y-45,55,tint,.16+.09*Math.cos(angle));
      for(let i=0;i<8;i++){
        const u=(phase/TAU+i*.048)%1;
        this.halo(x+17+(wind?-56:13)*u+6*Math.sin(9*u+i)*u,y-54-65*u,
          6+22*u,'#c2d8df',.24*(1-u));
      }
      // Distant light and mist, behind the train, route markers and units.
      for(let i=0;i<3;i++){
        const u=(t*(wind ? .04:.019)+i/3)%1;
        const cx=wind?950-1020*u:285+i*219+20*Math.cos(t*.5+i);
        this.halo(cx,wind?338+25*Math.sin(i*5):94,wind?111:126,tint,
          wind ? .18*Math.sin(Math.PI*u):.1+.035*Math.sin(i+t));
      }
      if(wet || wind) {
        c.globalAlpha=wet ? .28:.38;
        c.strokeStyle=wet?'#acd5ed':'#ffe2af'; c.lineWidth=1.3;c.beginPath();
        for(let i=0;i<54;i++){
          const u=(i*.38197+t*(.45+.07*(i%5)))%1;
          const a=wind?1010-1120*u:(i*157)%1100-45-65*u;
          const b=wind?64+(i*137)%362+9*Math.sin(8*u+i):30+440*u;
          c.moveTo(a,b);c.lineTo(a-(wind?12:1.6),b+(wind?1:11));
        }
        c.stroke();
      }
      c.restore();
    }
    drawHall(c, ext) {
      const w = Math.max(1120,ext.x1-ext.x0+8);
      const x = (ext.x0+ext.x1-w)/2;
      c.fillStyle='#122027';
      c.fillRect(x,ext.y0-4,w,ext.y1-ext.y0+8);
      const roof = Math.min(15,ext.y0);
      const bridge = this.map === SB.WORLD_ONE[2];
      const mine = this.map === SB.WORLD_ONE[3];
      const supported = bridge || mine || this.map.echo;
      if (supported) {
        // Align the masonry with the lower rails even on ultrawide screens.
        const floor = this.map.routes.corridor.pts[0][1]+20;
        const y = Math.min(10, ext.y0-4);
        if (mine) c.drawImage(this.junction,x,y,w,(floor-y)*809/580);
        else c.drawImage(this.echoArt[this.map.art] || this.bridge,x,y,w,Math.max(540,ext.y1+5)-y);
        this.trestles(c,ext);
      }
      else c.drawImage(this.hall,x,roof,w,485-roof);
      c.fillStyle='rgba(6,14,22,.32)';
      c.fillRect(x,supported ? ext.y0-4 : roof,w,supported ? ext.y1-ext.y0+8 : 485-roof);
      // Brick plinth below the lower freight line.
      if (!supported) for(let i=x;i<ext.x1;i+=230) c.drawImage(this.yard,590,596,320,175,i,413,231,126);
      this.pumpFrame(c,810,311,163);
      if(!supported) {
        for(const {x,y} of this.map.slots) {
          const floor=y>300 ? 416 : 286;
          c.drawImage(this.yard,439,201,57,203,x-10,y,20,floor-y);
        }
      }
      const routes = Object.values(this.map.routes);
      for (const {pts} of routes) {
        for (let i=1; i<pts.length; i++) {
          const [a,b]=pts[i-1], [u,v]=pts[i];
          if (a===u) c.drawImage(this.yard,439,201,57,203,a-17,v-4,34,b-v+25);
          else if (b!==145) this.platform(c, Math.min(a,u)-(a===0?38:12),Math.max(a,u)+12,b);
        }
      }
      for(const route of routes) {
        this.portal(c,...route.pts[0],SB.Scene.archSize(this.map,route));
      }
      this.platform(c,173,ext.x1+5,145);
      for (const {x,y} of this.map.slots) {
        c.save();
        const depth = supported ? 26 : y>300 ? 32 : Math.min(37, 265-y);
        c.beginPath(); c.moveTo(x-40,y); c.lineTo(x-9,y+depth); c.lineTo(x+9,y+depth); c.lineTo(x+40,y); c.clip();
        c.drawImage(this.yard,586,306,128,60,x-40,y,80,depth);
        c.restore();
        c.save(); c.beginPath(); c.ellipse(x,y+2,41,9,0,0,TAU); c.clip();
        c.drawImage(this.yard,583,285,134,30,x-42,y-7,84,18); c.restore();
      }
    }
    drawYard(c, ext) {
      // Art pixels aligned to the two chain shafts and three mounting plates.
      // Only the outer scenery expands on ultrawide devices.
      const src = [0, 467, 650, 988, 1278, 1510, 2010];
      const dst = [Math.min(-190,ext.x0-4), 140, 250, 480, 690, 820, Math.max(1175,ext.x1+4)];
      c.fillStyle = '#241c19';
      c.fillRect(ext.x0-4,ext.y0-4,ext.x1-ext.x0+8,ext.y1-ext.y0+8);
      const pixel = 1/(this.dpr*this.k);
      for (let i=0; i<src.length-1; i++) {
        c.drawImage(this.yard,src[i],0,src[i+1]-src[i],this.yard.naturalHeight,
          dst[i],yardY(0),dst[i+1]-dst[i]+pixel,yardY(782)-yardY(0));
      }
      // Replace the old downhill tunnel with rock, level floor and a separate arch.
      const edge = dst[0] + (140-dst[0])*345/467;
      // Preserve the scale of the foreground foliage. Blend it into the
      // existing hillside only over the footprint of the old arch.
      const layer = this.near;
      layer.width = this.far.width; layer.height = this.far.height;
      const rock = layer.getContext('2d');
      rock.setTransform(c.getTransform());
      const left = dst[0]+(140-dst[0])*104/467;
      rock.drawImage(this.yard,0,120,239,342,left,308,edge-left+1,246);
      rock.globalCompositeOperation='destination-in';
      const fade = (x,y,u,v) => {
        const g=rock.createLinearGradient(x,y,u,v);
        g.addColorStop(0,'transparent'); g.addColorStop(1,'black');
        rock.fillStyle=g; rock.fillRect(left-1,307,edge-left+4,250);
      };
      fade(left,0,left+32,0);
      fade(0,308,0,367);
      fade(edge,0,edge-24,0);
      c.save(); c.resetTransform(); c.drawImage(layer,0,0); c.restore();
      // A single unbroken strip runs from behind the arch to the lift.
      // Use precisely the same vertical transform as the rest of the painting.
      const end = 690 + (1475-1278)*130/(1510-1278);
      c.drawImage(this.yard,336,550,1475-336,782-550,
        -55,yardY(550),end+55,yardY(782)-yardY(550));
      this.portal(c,...SB.MAP.ground.pts[0],106,treadOffset);
      this.pumpFrame(c,738,348,284);
      const dock = this.map.slots[3];
      c.drawImage(this.yard,583,285,134,82,dock.x-42,dock.y-7,84,52);
      // Dim the masonry slightly behind moving units.
      c.fillStyle = 'rgba(13,21,31,.21)';
      c.fillRect(ext.x0-4,ext.y0-4,ext.x1-ext.x0+8,ext.y1-ext.y0+8);
    }
    rebuild() {
      const d = this.dpr, k = this.k;
      const ext = { x0: -this.ox / k, x1: (this.cssW - this.ox) / k, y0: -this.oy / k, y1: (this.cssH - this.oy) / k };
      this.ext = ext;
      for (const [cv, fn] of [[this.far, SB.Scene.drawFar], [this.near, SB.Scene.drawNear]]) {
        cv.width = this.canvas.width; cv.height = this.canvas.height;
        const c = cv.getContext('2d');
        c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height);
        c.setTransform(d * k, 0, 0, d * k, d * this.ox, d * this.oy);
        const painted = this.map === SB.MAP && this.valley.naturalWidth > 0;
        if (this.useHall) {
          if (cv === this.far) this.drawHall(c,ext);
        } else if (this.useYard) {
          if (cv === this.far) this.drawYard(c, ext);
        } else if (!this.playing && cv === this.near) {
          continue;
        } else if (painted && cv === this.far) {
          const w = ext.x1 - ext.x0 + 8, h = ext.y1 - ext.y0 + 8;
          const scale = Math.max(w / this.valley.naturalWidth, h / this.valley.naturalHeight);
          const iw = this.valley.naturalWidth * scale, ih = this.valley.naturalHeight * scale;
          c.drawImage(this.valley, (ext.x0+ext.x1-iw)/2, (ext.y0+ext.y1-ih)/2, iw, ih);
          const shade = c.createLinearGradient(0, ext.y0, 0, ext.y1);
          shade.addColorStop(0,'#100e180c');
          shade.addColorStop(.38,'#09142368');
          shade.addColorStop(1,'#08162696');
          c.fillStyle = shade;
          c.fillRect(ext.x0-4,ext.y0-4,w,h);
        } else fn(c, ext, this.map, painted);
      }
      this.dirty = false;
    }
    world(sx, sy) {
      const d = this.dpr, k = this.k;
      this.ctx.setTransform(d * k, 0, 0, d * k, d * (this.ox + sx * k), d * (this.oy + sy * k));
    }
    background(time, game, shake) {
      const map = game ? (game.map.scene||game.map) : SB.MAP;
      const artReady = !!game && this.yard.naturalWidth > 0 && this.kit.naturalWidth > 0;
      const useYard = artReady && (map === SB.MAP || map.prologue);
      const useHall = artReady && ((map === SB.STATION && this.hall.naturalWidth > 0) ||
        (this.junction.naturalWidth > 0 && (map === SB.WORLD_ONE[3] || (map.echo && this.echoArt[map.art].naturalWidth > 0) ||
          (map === SB.WORLD_ONE[2] && this.bridge.naturalWidth > 0))));
      if (this.playing !== !!game || useYard !== this.useYard || useHall !== this.useHall) {
        this.useHall = useHall;
        this.playing = !!game;
        this.useYard = useYard;
        this.dirty = true;
      }
      if (this.map !== map) { this.map = map; this.dirty = true; }
      if (this.dirty) this.rebuild();
      const ctx = this.ctx, d = this.dpr, k = this.k;
      const sx = shake ? Math.sin(time * 97) * shake * 0.3 : 0, sy = shake ? Math.cos(time * 83) * shake * 0.3 : 0;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = '#0b1a21'; ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
      const px = Math.round(sx * k * d), py = Math.round(sy * k * d);
      ctx.drawImage(this.far, px, py);
      this.world(sx, sy);
      const painted = map === SB.MAP && this.valley.naturalWidth > 0;
      if(this.useHall || this.useYard) this.industry(game);
      if (this.useHall) {
        SB.Scene.drawStation(ctx,time,game,this.low,this.kit);
        return {sx,sy};
      }
      if (this.useYard) {
        if (!this.low) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          this.halo(897,95,42,game.integrity <= 5 ? '#ff5019' : '#56ffff',.32+.17*Math.sin(time*3));
          ctx.restore();
        }
        return { sx, sy };
      }
      SB.Scene.drawFarDynamic(ctx, time, this.ext, this.low, map, painted);
      if (!game) return { sx, sy };
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(this.near, px, py);
      this.world(sx, sy);
      SB.Scene.drawNearDynamic(ctx, time, game, this.low);
      return { sx, sy };
    }

    /** cena do menu: cenário + fumaça */
    drawMenu(time, fx) {
      this.background(time, null, 0);
      if (!this.valley.naturalWidth) this.drawFX(fx);
    }

    footCorrection(e, scale) {
      if ((!this.useYard && !this.useHall) || e.flying || !(e.type in feet)) return 0;
      // Enemy.place already offsets the centre. Only move the artwork,
      // leaving simulation, prediction and picking unchanged.
      const horizontal = Math.abs(Math.cos(e.ang));
      return horizontal < .5 ? 0 : (this.useHall ? 13 : treadOffset) - e.offsetY() - feet[e.type]*scale;
    }

    /** quadro da partida. ui = { armed, hint } */
    // Plano sobre as coordenadas reais da simulação. Ciano indica o portão
    // confirmado para a próxima onda, âmbar tracejado indica a alternativa.
    blueprint(game) {
      const c=this.ctx, map=game.map;
      const {x0,x1,y0,y1}=this.ext;
      c.save();
      c.fillStyle='rgba(3,35,53,.55)';
      c.fillRect(x0,y0,x1-x0,y1-y0);
      c.beginPath();
      for(let x=Math.floor(x0/40)*40;x<x1;x+=40){c.moveTo(x,y0); c.lineTo(x,y1);}
      for(let y=Math.floor(y0/40)*40;y<y1;y+=40){c.moveTo(x0,y); c.lineTo(x1,y);}
      c.strokeStyle='rgba(115,214,244,.14)'; c.lineWidth=1; c.stroke();
      const route=(path,ink,dash,active)=>{
        c.beginPath();
        c.setLineDash(dash);
        for(const [x,y] of path.pts) c.lineTo(x,y);
        c.lineJoin='round'; c.strokeStyle=ink; c.lineWidth=active?4:2.6; c.stroke();
        if(!active) return;
        c.setLineDash([]);
        for(let d=34+(this.low?0:game.time*27%122);d<path.length;d+=122) {
          const p=path.at(d);
          c.save(); c.translate(p.x,p.y); c.rotate(p.ang);
          c.beginPath(); c.moveTo(-8,-8); c.lineTo(2,0); c.lineTo(-8,8);
          c.lineWidth=4; c.strokeStyle='#e6ffff'; c.stroke(); c.restore();
        }
      };
      if(map.routes) route(map.routes[game.gate==='yard'?'corridor':'yard'],'#e6ad63',[13,11],false);
      if(map.waves.some(w=>w.groups.some(g=>SB.ENEMIES[g.t].flying)))
        route(map.air,'#ecc2ff',[3,8],false);
      route(map.routes?.[game.gate] || map.ground,'#64e5ff',[],true);
      c.restore();
    }
    // Setor de tiro direto encoberto pela caldeira. Os limites são as tangentes
    // do disco usado na escolha de alvo e na colisão do projétil.
    shadow(game,slot,r) {
      const o=game.map.cover;
      if (!o) return;
      const x=slot.x,y=slot.y-26,dx=o.x-x,dy=o.y-y,d=Math.hypot(dx,dy);
      if (d>=r+o.r || d<=o.r) return;
      const a=Math.atan2(dy,dx), b=Math.asin(o.r/d), near=Math.sqrt(d*d-o.r*o.r);
      const c=this.ctx;
      c.save(); c.translate(x,y); c.rotate(a);
      c.beginPath(); c.arc(0,0,r,-b,b);
      c.lineTo(near*Math.cos(b),near*Math.sin(b));
      c.lineTo(near*Math.cos(b),-near*Math.sin(b)); c.closePath();
      c.fillStyle='#ff644047'; c.fill(); c.clip();
      c.strokeStyle='#ff967eaa'; c.lineWidth=1.5;
      for(let u=0;u<r*2;u+=9){
        c.beginPath(); c.moveTo(u-r,-r); c.lineTo(u+r,r); c.stroke();
      }
      c.restore();
    }
    // Eventos locais. A variação de vento é salva com a partida e nunca muda a mira.
    shift(game) {
      const c=this.ctx, m=game.map, t=game.time, wind=game.signalSide?1:-1;
      c.save();
      if(m===SB.WORLD_ONE[2] && game.wave>=3) {
        c.strokeStyle='#d6eaff44'; c.lineWidth=1;
        c.beginPath();
        for(let i=0;i<68;i++){
          const y=(i*113+t*260)%490, x=(i*47+y*.23*wind+1100)%1100-50;
          c.moveTo(x,y); c.lineTo(x+3*wind,y+12);
        }
        c.stroke();
      } else if(m===SB.MAP || m.prologue) {
        const phase=(t%23)/23;
        c.strokeStyle='#261b1a'; c.lineWidth=2.4;
        for(let i=0;i<4;i++){
          const x=480+wind*(phase*1170-580-i*20),y=92+6*Math.sin(t+i)+i*4;
          const flap=5*Math.sin(t*9+i);
          c.beginPath(); c.moveTo(x-7,y+flap); c.quadraticCurveTo(x-4,y-2,x,y+1);
          c.quadraticCurveTo(x+4,y-2,x+7,y+flap); c.stroke();
        }
      }
      // Silhuetas da equipe no passadiço. Recolhem-se antes da primeira onda.
      if (!game.wave || game.state==='won') {
        for(let i=0;i<3;i++) {
          const phase=t*6+i, x=670+18*i+17*Math.sin(t*.7+i*.3), y=m.assignment.y;
          c.save(); c.translate(x,y);
          c.strokeStyle='#231c1a'; c.lineWidth=3;
          c.beginPath(); c.moveTo(-2-2*Math.sin(phase),0); c.lineTo(0,-9);
          c.lineTo(2+2*Math.sin(phase),0); c.stroke();
          S.fillRR(c,-4,-17,8,10,2,'#583f2b','#201b18');
          S.circ(c,0,-20,4,'#402c22'); S.circ(c,0,-22,4,'#cc8941');
          S.fillRR(c,-5,-22,11,2,1,'#f5b35b');
          c.restore();
        }
      }
      c.restore();
    }

    fieldDetails(game,ui) {
      const c=this.ctx,t=game.time,a=game.map.assignment,o=game.map.cover;
      c.save();
      for(const mark of game.scars) {
        c.globalAlpha=Math.max(0,.75-(t-mark.time)*.25);
        S.ell(c,mark.x,mark.y,13,3,'#20120a');
        S.ell(c,mark.x,mark.y,7,1,'#ed8433');
      }
      c.globalAlpha=1;
      if(ui.plan && !game.ended) this.blueprint(game);
      if(o) {
        c.save(); c.translate(o.x,o.y);
        const floor=(game.map.routes?.corridor.pts[0][1] ?? 400)-o.y;
        const ledge=game.map.slots[3];
        S.fillRR(c,ledge.x-o.x,19,o.x-ledge.x+22,8,2,'#634934','#1e1916');
        for(const dx of [-14,14]){
          S.fillRR(c,dx-4,22,8,floor-22,1,'#4e4943','#211a16');
          S.rivet(c,dx,23,2);
        }
        const metal=c.createLinearGradient(-18,0,18,0);
        ['#402617','#b86b34','#e7a966','#914423','#452516'].forEach((v,i)=>metal.addColorStop(i/4,v));
        S.fillRR(c,-23,18,46,7,2,'#61574a','#131a1b');
        S.fillRR(c,-17,-21,34,42,10,metal,'#211612');
        for(const y of [-14,9]) {
          S.fillRR(c,-20,y,40,6,2,'#424448','#14171b');
          for(const x of [-14,0,14]) S.rivet(c,x,y+3,1.6);
        }
        S.circ(c,0,0,8,'#302219','#edb165');
        S.circ(c,0,0,5,'#f6d08a');
        c.strokeStyle='#702819'; c.lineWidth=2; c.beginPath(); c.moveTo(0,1);
        c.lineTo(3+Math.sin(t*4),-3); c.stroke();
        if(ui.plan){
          c.setLineDash([4,4]); c.beginPath(); c.arc(0,0,o.r+5,0,TAU);
          c.lineWidth=2; c.strokeStyle='#ff9578'; c.stroke();
        }
        c.restore();
      }
      if(game.postActive && !game.ended) {
        c.save(); c.translate(a.x,a.y);
        S.fillRR(c,-4,-39,8,39,2,'#907247','#16191d');
        S.fillRR(c,-27,-45,54,23,5,'#101d29','#d3a967');
        for(let j=0;j<3;j++) S.circ(c,(j-1)*15,-34,5,j<game.postHP?'#ffcf51':'#654034');
        c.restore();
      }
      if(game.state==='won') {
        c.save(); c.translate(a.x,a.y);
        const rise=this.low?1:Math.min(1,Math.max(0,t-game.finishedAt)*2);
        S.fillRR(c,-2,-74,5,74,2,'#dbac62','#392721');
        S.circ(c,0,-76,4,'#ffc057');
        c.translate(0,-72*rise);
        c.beginPath(); c.moveTo(2,0);
        for(let x=2;x<=61;x+=2) c.lineTo(x,3*Math.sin(x*.11-5*t));
        for(let x=60;x>=2;x-=2) c.lineTo(x,33+3*Math.sin(x*.11-5*t));
        c.closePath(); c.fillStyle='#a13c20'; c.fill(); c.strokeStyle='#f9ad51'; c.stroke();
        S.circ(c,24,16,9,'#ffdf9c'); S.circ(c,24,16,5,'#822c18'); c.restore();
      }
      c.restore();
    }

    drawGame(game, ui) {
      const ctx = this.ctx, time = game.time;
      this.background(time, game, game.shake);
      if (!this.low) this.atmosphere(game);
      if (!this.low) this.shift(game);
      this.fieldDetails(game,ui);
      this.drawStompWarning(game);
      SB.Forge?.field?.(ctx,game,this.low);
      this.drawSlots(game, ui, time);
      const towers = game.towers.slice().sort((a, b) => a.y - b.y);
      for (const t of towers) S.drawTower(ctx, t, time);
      this.drawRange(game, ui);
      const scale = e => e.def.boss ? 1 : Math.min(1.32, Math.max(1.08, .82 / this.k));
      const ground = [], air = [];
      for (const e of game.enemies) (e.flying ? air : ground).push(e);
      ground.sort((a, b) => a.y - b.y);
      for (const e of ground) {
        const zoom = scale(e);
        ctx.save();
        ctx.translate(0,this.footCorrection(e,zoom));
        S.drawEnemy(ctx,e,Math.min(1,e.d / (this.useYard || this.useHall ? 16 : 45)),zoom);
        ctx.restore();
      }
      this.drawProjectiles(game);
      SB.Forge?.signals?.(ctx,game,this.low);
      for (const e of air) S.drawEnemy(ctx, e, 1, scale(e));
      for (const e of game.enemies) {
        if (e.def.boss) continue;
        const sel = game.selectedEnemy === e.id;
        if (sel || e.showBar > 0 || e.hp < e.maxHp) {
          const zoom = scale(e);
          ctx.save();
          ctx.translate(0,this.footCorrection(e,zoom));
          S.drawBar(ctx,e,sel,zoom);
          ctx.restore();
        }
      }
      this.drawFX(game.fx);

    }

    drawSlots(game, ui, time) {
      const ctx = this.ctx;
      for (const s of game.map.slots) {
        if (game.towerAt(s.id)) continue;
        const sel = game.selectedSlot === s.id, hot = sel || ui.armed;
        const pulse = 0.5 + 0.5 * Math.sin(time * 4 + s.id);
        ctx.save(); ctx.translate(s.x, s.y);
        ctx.strokeStyle = hot ? 'rgba(255,214,110,' + (0.65 + pulse * 0.35) + ')' : 'rgba(255,214,110,0.4)';
        ctx.lineWidth = hot ? 2.6 : 1.8;
        ctx.beginPath();
        if (this.useYard || this.useHall) {
          ctx.ellipse(0,-2,41,7,0,0,TAU);
          if (!hot) ctx.strokeStyle = 'transparent';
        } else for (let i = 0; i < 6; i++) { const a = i * TAU / 6; ctx.lineTo(Math.cos(a) * 25, Math.sin(a) * 6.5 - 1); }
        ctx.closePath(); ctx.stroke();
        if(ui.plan) {
          ctx.strokeStyle='#f5ce80'; ctx.lineWidth=2.3; ctx.stroke();
        }
        if (hot) { ctx.fillStyle = 'rgba(255,214,110,' + (0.12 + pulse * 0.1) + ')'; ctx.fill(); }
        const by = this.useHall ? -12 : -20 + Math.sin(time * 3 + s.id) * 2;
        if (this.useHall) { ctx.shadowColor = '#140900'; ctx.shadowBlur = 4; }
        ctx.strokeStyle = hot ? '#ffe28a' : 'rgba(255,226,138,0.7)'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-7, by); ctx.lineTo(7, by); ctx.moveTo(0, by - 7); ctx.lineTo(0, by + 7); ctx.stroke();
        ctx.lineCap = 'butt';
        if (sel) { ctx.strokeStyle = '#fff3b0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, -2, 34, 11, 0, 0, TAU); ctx.stroke(); }
        ctx.restore();
        if (ui.armed && SB.TOWERS[ui.armed]) {
          const r = SB.TOWERS[ui.armed].levels[0].range;
          if(ui.armed==='gatling') this.shadow(game,s,r);
          ctx.fillStyle = 'rgba(255,214,120,0.05)'; ctx.beginPath(); ctx.arc(s.x, s.y - 26, r, 0, TAU); ctx.fill();
          ctx.strokeStyle = 'rgba(255,214,120,0.35)'; ctx.lineWidth = 1.2; ctx.setLineDash([5, 5]); ctx.stroke(); ctx.setLineDash([]);
        }
      }
    }
    drawRange(game) {
      const t = game.selectedSlot != null ? game.towerAt(game.selectedSlot) : null;
      if (!t) return;
      const ctx = this.ctx;
      if(t.type==='gatling') this.shadow(game,t.slot,t.stats.range);
      ctx.fillStyle = 'rgba(255,214,120,0.10)'; ctx.beginPath(); ctx.arc(t.x, t.y - 26, t.stats.range, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(255,224,140,0.85)'; ctx.lineWidth = 1.8; ctx.setLineDash([7, 5]); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = '#fff3b0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(t.x, t.y + 2, 34, 11, 0, 0, TAU); ctx.stroke();
    }
    // Cache one small feathered brush per palette colour, shared by all frames.
    halo(x,y,r,color,opacity) {
      let brush=this.halos.get(color);
      if (!brush) {
        brush=document.createElement('canvas');
        brush.width=brush.height=96;
        const c=brush.getContext('2d'), gradient=c.createRadialGradient(48,48,0,48,48,48);
        gradient.addColorStop(0,color);
        gradient.addColorStop(.42,color+'77');
        gradient.addColorStop(1,color+'00');
        c.fillStyle=gradient; c.fillRect(0,0,96,96);
        this.halos.set(color,brush);
      }
      this.ctx.globalAlpha=opacity;
      this.ctx.drawImage(brush,x-r,y-r,r*2,r*2);
    }
    atmosphere(game) {
      const c=this.ctx, t=game.time;
      c.save();
      c.globalCompositeOperation='lighter';
      const breeze=game.map.region===2 || (!game.map.region && this.map===SB.WORLD_ONE[2]);
      const mine=game.map.region===3 || (!game.map.region && this.map===SB.WORLD_ONE[3]);
      if (this.useHall) {
        const gate=game.map.routes[game.gate].pts[0];
        this.halo(gate[0]+1,SB.Scene.signalY(game.map,game.map.routes[game.gate]),23,'#63ffa4',.42+.15*Math.sin(t*4));
        const dx=game.state==='won' ? Math.min(220,(t-game.departedAt)*75) : 0;
        this.halo(game.map.base.x+dx-26,game.map.base.y-22,36,'#ffae46',.38+.05*Math.sin(9*t));
      }
      // Dust drifting in the station, wind on the bridge, cinders in the mine.
      if (this.useYard || this.useHall) {
        for (let i=0;i<24;i++) {
          const u=(i*.618+t*(.065+.009*(i%6)))%1;
          const x=breeze ? 1000-1100*u : (i*337)%950+18*Math.sin(t*.8+i);
          const y=breeze ? 85+(i*173)%320+12*Math.sin(u*12+i) : 429-340*u;
          const alpha=.65*Math.sin(u*Math.PI);
          const color=game.map.region===1 ? '#a8deff' : mine||this.useYard ? '#ffa53a' : '#ffdf98';
          this.halo(x,y,4+i%4,color,alpha*.45);
          c.globalAlpha=alpha; c.fillStyle=color;
          c.fillRect(x,y,breeze ? 4 : 1.8,1.6);
        }
      }
      for (const l of game.fx.lights) {
        const a=l.life/l.max;
        this.halo(l.x,l.y,l.radius*(1.25-.25*a),l.color,.68*a*a);
      }
      c.restore();
    }
    drawProjectiles(game) {
      const c=this.ctx;
      c.save();
      for(const b of game.projectiles.pool){
        if(!b.on)continue;
        c.save();
        if(b.kind==='bullet'){
          c.translate(b.x,b.y);c.rotate(Math.atan2(b.vy,b.vx));
          const length=Math.min(24,b.speed*.023);
          c.fillStyle=b.trail;
          c.beginPath();c.moveTo(-length,0);c.lineTo(0,-1.8);c.lineTo(3,0);c.lineTo(0,1.8);c.fill();
          c.fillStyle='#fffeed';c.fillRect(-4,-.8,6,1.6);
          if(!b.home){
            c.strokeStyle='#ff9141';c.lineWidth=1.3;
            c.beginPath();c.moveTo(-11,-3);c.lineTo(-3,0);c.lineTo(-11,3);c.stroke();
          }
        }else{
          // Traço da parábola real e orientação pela sua tangente no instante atual.
          const u=Math.min(1,b.t/b.T),dx=b.tx-b.sx,dy=b.ty-b.sy;
          const heat=b.burn?'#ff7134':'#ffda89';
          c.strokeStyle=heat;c.globalAlpha=.4+.45*u;c.lineWidth=1.5;
          c.beginPath();c.ellipse(b.tx,b.ty,13-7*u,6-3*u,0,0,TAU);c.stroke();
          if(!this.low){
            for(let i=4;i>0;i--){
              const v=u-i*.026;
              if(v<0)continue;
              c.globalAlpha=(5-i)*.15;
              S.circ(c,b.sx+dx*v,b.sy+dy*v-4*b.h*v*(1-v),4-i*.5,heat);
            }
          }
          c.globalAlpha=1;c.translate(b.x,b.y);c.rotate(Math.atan2(dy-4*b.h*(1-2*u),dx));
          c.fillStyle='#192126';c.beginPath();c.ellipse(0,0,6,4.6,0,0,TAU);c.fill();
          c.fillStyle='#98adb3';c.fillRect(-3,-3,6,1.4);
          c.fillStyle=heat;c.fillRect(-4,-3.8,2,7.6);
          if(b.burn)S.circ(c,-6,0,2.4,heat);
        }
        c.restore();
      }
      c.restore();
    }
    drawContact(hit){
      const c=this.ctx,u=hit.age/hit.duration,k=hit.kind;
      const r=4+9*(1-(1-u)**2);
      c.save();c.translate(hit.x,hit.y);c.rotate(hit.angle);
      c.globalAlpha=1-u*u;c.lineWidth=1.8;c.lineCap='round';
      const line=(x,y,X,Y)=>{c.moveTo(x,y);c.lineTo(X,Y);};
      c.strokeStyle='#ffedb3';c.beginPath();
      switch(k){
        case 'bullet': case 'pierce': case 'block': {
          const end=k==='pierce'?r:-r;
          c.strokeStyle=k==='block'?'#c0d5dd':k==='pierce'?'#ffad54':'#fff5bb';
          line(0,0,end,r*.65);line(0,0,end,-r*.65);
          if(k==='block')line(0,-6,0,6);
          if(k==='pierce')line(0,0,r*1.35,0);
          break;
        }
        case 'repair':
          c.strokeStyle='#99ffbd';c.translate(0,-12*u);c.lineWidth=3;
          line(-6,0,6,0);line(0,-6,0,6);break;
        case 'alchemy':
          c.strokeStyle='#b8f972';
          for(let i=-1;i<=1;i++){c.moveTo(i*6+3,-r+4*i*i);c.arc(i*6,-r+4*i*i,3,0,TAU);}
          break;
        case 'ice':
          c.strokeStyle='#bbf7ff';
          for(let i=0;i<6;i++){line(3,0,r,0);line(r*.65,0,r*.8,2);c.rotate(TAU/6);}
          break;
        case 'aether':
          c.strokeStyle='#d4baff';c.moveTo(0,-r);c.lineTo(r*.7,0);c.lineTo(0,r);c.lineTo(-r*.7,0);c.closePath();break;
        case 'scope': case 'sky':
          c.strokeStyle=k==='sky'?'#ffca72':'#86ffe9';
          for(let i=0;i<4;i++){line(5,0,18-r+6,0);c.rotate(TAU/4);}
          if(k==='scope'){c.moveTo(8,0);c.arc(0,0,8,0,TAU);}
          break;
        default:
          for(let i=0;i<4;i++){line(4,4,r,4);line(4,4,4,r);c.rotate(TAU/4);}
      }
      c.stroke();c.restore();
    }
    drawWave(r){
      const c=this.ctx,u=r.t/r.life,blast=r.kind==='blast',ult=r.kind==='ultimate';
      const radius=r.r+(r.max-r.r)*(blast?1-(1-u)**3:u);
      c.save();c.translate(r.x,r.y);c.strokeStyle=r.color;c.globalAlpha=.92*(1-u);
      c.lineWidth=4-3*u;
      if(ult){
        // Aros interrompidos representam a ativação, sem sugerir uma área de dano.
        const radius=28+(r.max-28)*(1-(1-u)**3), count=3+r.path;
        c.rotate(.85*u);c.globalAlpha=Math.min(1,2*(1-u));
        for(let i=0;i<count;i++){
          c.beginPath();c.arc(0,0,radius,.13,TAU/count-.13);c.stroke();
          c.fillStyle='#fff4b3';c.fillRect(radius-4,-1.5,8,3);
          if(!this.low){
            c.beginPath();c.arc(0,0,radius-5,.2,TAU/count-.2);
            c.lineWidth=1;c.stroke();c.lineWidth=4-3*u;
          }
          c.rotate(TAU/count);
        }
      }else{
        c.beginPath();c.arc(0,0,radius,0,TAU);c.stroke();
        if(blast&&!this.low){
          c.strokeStyle='#fff0ba';c.lineWidth=1.7;
          c.beginPath();
          for(let i=0;i<8;i++){
            c.rotate(TAU/8);
            c.moveTo(radius*.82*Math.cos(.04),radius*.82*Math.sin(.04));
            c.arc(0,0,radius*.82,.04,.48);
            c.moveTo(radius*.88,0);c.lineTo(radius*(1.24-.24*u),0);
          }
          c.stroke();
        }
      }
      c.restore();
    }
    drawFX(fx) {
      const ctx=this.ctx;
      ctx.save();
      for(const r of fx.rings)this.drawWave(r);
      ctx.globalAlpha = 1;
      ctx.font = 'bold 12px "Trebuchet MS", Verdana, sans-serif'; ctx.textAlign = 'center';
      for (const q of fx.p) {
        if (!q.on) continue;
        const a = q.life / q.max;
        switch (q.kind) {
          case 'smoke':
          case 'steam': {
            const steam = q.kind === 'steam';
            if (this.low) {
              ctx.globalAlpha=a*.32;
              S.circ(ctx,q.x,q.y,q.size,q.color);
            } else {
              const radius=q.size*1.55;
              this.halo(q.x,q.y,radius,steam ? '#e1f6ff' : '#56545b',a*.64);
              this.halo(q.x+Math.cos(q.rot)*q.size*.65,q.y-q.size*.35,radius*.73,
                steam ? '#f5fbff' : '#948478',a*.44);
            }
            break;
          }
          case 'fire':
          case 'flash':
            if (this.low) {
              ctx.globalAlpha=a*.8; S.circ(ctx,q.x,q.y,q.size,q.color);
            } else {
              this.halo(q.x,q.y,q.size*1.55,q.color,a*.75);
              if(q.kind==='flash')this.halo(q.x,q.y,q.size*.88,'#fff3ae',a*a);
              else if(a>.52){
                ctx.globalAlpha=.72*a*a;
                S.circ(ctx,q.x,q.y,q.size*.4,'#ffeb99');
              }
            }
            break;
          case 'spark':
            ctx.globalAlpha=Math.min(1,a*2); ctx.strokeStyle=q.color;
            ctx.lineWidth=q.size*.72;
            ctx.beginPath(); ctx.moveTo(q.x,q.y);
            ctx.lineTo(q.x-q.vx*.041,q.y-q.vy*.041); ctx.stroke();
            break;
          case 'cog':
            ctx.globalAlpha=Math.min(1,a*3);
            S.gear(ctx,q.x,q.y,q.size,7,q.rot,q.color,'#35291c');
            break;
          case 'debris':
            ctx.globalAlpha = Math.min(1, a * 2); ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.rot);
            ctx.fillStyle = q.color; ctx.fillRect(-q.size / 2, -q.size / 3, q.size, q.size * 0.66); ctx.restore(); break;
          case 'text':
            ctx.globalAlpha = Math.min(1, a * 2.2); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,0.75)';
            ctx.strokeText(q.txt, q.x, q.y); ctx.fillStyle = q.color; ctx.fillText(q.txt, q.x, q.y); break;
        }
      }
      ctx.globalAlpha = 1;
      for(const hit of fx.impacts)this.drawContact(hit);
      for (const a of fx.arcs) {
        const f = a.life / a.max;
        const layers = a.beacon
          ? [[8,'rgba(255,170,32,'+.26*f+')'],[2,'rgba(255,237,156,'+f+')']]
          : [[7, 'rgba(95,208,255,' + 0.22 * f + ')'], [3.2, 'rgba(140,225,255,' + 0.75 * f + ')'], [1.3, 'rgba(255,255,255,' + f + ')']];
        if(!this.low&&!a.beacon){
          ctx.strokeStyle='#90eaff';ctx.lineWidth=1;ctx.globalAlpha=f*.78;
          ctx.beginPath();
          for(let i=2;i<a.pts.length-2;i+=4){
            const p=a.pts[i],q=a.pts[i+1],dx=q.x-p.x,dy=q.y-p.y;
            const side=i%8===2?1:-1;
            ctx.moveTo(p.x,p.y);ctx.lineTo(q.x-side*dy,q.y+side*dx);
            ctx.lineTo(q.x+dx*.45-side*dy*1.45,q.y+dy*.45+side*dx*1.45);
          }
          ctx.stroke();ctx.globalAlpha=1;
        }
        for (const [w,col] of layers) {
          if(this.low&&w>5)continue;
          ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.beginPath();
          a.pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
          ctx.stroke();
        }
        ctx.globalAlpha=f;ctx.lineWidth=1.6;
        ctx.strokeStyle=a.beacon?'#ffdb78':'#acfbff';
        for(const p of a.contacts){
          ctx.beginPath();ctx.arc(p.x,p.y,4+(1-f)*10,0,TAU);ctx.stroke();
          S.circ(ctx,p.x,p.y,2.7,'#fffde4');
        }
        ctx.globalAlpha=1;
      }
      ctx.restore();
    }
    drawStompWarning(game) {
      const boss = game.enemies.find(e => e.type === 'boss' && e.alive && e.stompT <= 2);
      if (!boss) return;
      // Recalculate the impact zone as the boss turns or slows.
      const {x,y} = boss.predict(boss.stompT, {});
      const c = this.ctx, radius = boss.def.stompRadius;
      c.save();
      c.fillStyle = 'rgba(243,73,34,.12)';
      c.strokeStyle = '#ff9458'; c.lineWidth = 2;
      c.setLineDash([8,5]);
      c.beginPath(); c.arc(x,y,radius,0,TAU); c.fill(); c.stroke();
      c.setLineDash([]);
      if (!this.low) {
        c.lineWidth = 4;
        c.beginPath(); c.arc(x,y,radius,-Math.PI/2,TAU*(1-boss.stompT/2)-Math.PI/2); c.stroke();
      }
      for (const t of game.towers) {
        if (Math.hypot(t.x-x,t.y-y) > radius) continue;
        c.beginPath(); c.ellipse(t.x,t.y,38,10,0,0,TAU); c.stroke();
      }
      c.restore();
    }
  }
  SB.Renderer = Renderer;
})();
