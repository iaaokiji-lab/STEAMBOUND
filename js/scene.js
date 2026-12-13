/* STEAMBOUND — cenário de Ferrugem Alta: camadas estáticas (cache) e elementos animados. */
(function () {
  'use strict';
  const SB = window.SB;
  const S = SB.Sprites, TAU = Math.PI * 2;
  const M = SB.MAP;
  const TIERS = [{ y: 400, x1: -2000, x2: 820 }, { y: 270, x1: 140, x2: 820 }, { y: 140, x1: 140, x2: 840 }];

  // Cenários distintos; geometria de gameplay permanece em map.js.
  const THEMES = [
    {sky:['#0b1a21','#20313a','#52402e','#94602f'],glow:'255,170,80',far:'#16252c',mid:['#26383f','#1b2a30']},
    {sky:['#111c2a','#293b48','#54483b','#876346'],glow:'255,199,127',far:'#1c2d38',mid:['#35434a','#243037']},
    {sky:['#101d29','#254653','#426369','#657b78'],glow:'164,214,211',far:'#192e38',mid:['#30434a','#1e3038']},
    {sky:['#15191e','#353139','#544037','#775035'],glow:'255,136,72',far:'#29272c',mid:['#403a36','#27282a']}
  ];
  const sector=map=>Math.max(0,SB.WORLD_ONE.indexOf(map));
  function beam(ctx,x1,y1,x2,y2,color,width){
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
  }
  function skyline(ctx,map){
    const n=sector(map);ctx.save();
    if(n===1){
      ctx.fillStyle='#23313a';ctx.beginPath();ctx.moveTo(60,156);ctx.lineTo(178,54);ctx.lineTo(626,54);ctx.lineTo(780,156);ctx.closePath();ctx.fill();
      beam(ctx,178,58,626,58,'#a17d51',4);
      for(let x=178;x<680;x+=48){beam(ctx,x,62,x+32,151,'#42545a',3);beam(ctx,x,151,x+32,62,'#34474f',2);}
      for(const x of [115,400,725])beam(ctx,x,148,x,420,'#23333c',12);
      S.circ(ctx,400,82,20,'#171e24');S.circ(ctx,400,82,16,'#b5a17b');
      for(let i=0;i<12;i++){const a=i*TAU/12;S.circ(ctx,400+Math.cos(a)*13,82+Math.sin(a)*13,1,'#43392b');}
      beam(ctx,400,82,400,71,'#483d2e',2);beam(ctx,400,82,408,87,'#483d2e',2);
    }else if(n===2){
      for(const x of [125,805]){ctx.fillStyle='#263b45';ctx.fillRect(x-16,35,32,445);
        for(let y=42;y<430;y+=32){beam(ctx,x-13,y,x+13,y+28,'#52676c',2);beam(ctx,x+13,y,x-13,y+28,'#3b525a',2);}
        beam(ctx,x-18,35,x+18,35,'#917752',5);}
      ctx.strokeStyle='#41535a';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(125,42);ctx.quadraticCurveTo(465,216,805,42);ctx.stroke();
      for(let x=200;x<805;x+=75){const t=(x-125)/680;beam(ctx,x,42+348*t*(1-t),x,295,'#354a53',2);}
    }else if(n===3){
      for(const x of [110,650]){beam(ctx,x-45,420,x,52,'#393a3a',12);beam(ctx,x+45,420,x,52,'#393a3a',12);
        for(let y=105;y<380;y+=55)beam(ctx,x-45*(y-52)/368,y,x+45*(y-52)/368,y,'#5d5144',4);
        S.circ(ctx,x,58,26,'#302a27');S.circ(ctx,x,58,21,'#65503b');S.circ(ctx,x,58,7,'#302a27');beam(ctx,x+20,58,x+20,390,'#4a4138',2);}
      beam(ctx,165,102,595,102,'#3c3431',12);beam(ctx,165,98,595,98,'#75563a',2);
    }else{
      for(const x of [110,415,710]){S.fillRR(ctx,x-34,56,68,160,18,'#28353a','#19252b');
        beam(ctx,x-34,100,x+34,100,'#796044',3);beam(ctx,x-34,155,x+34,155,'#796044',3);
        beam(ctx,x,56,x,22,'#2e3c42',12);beam(ctx,x,22,x+75,22,'#34444a',12);}
    }
    ctx.restore();
  }
  function drawFar(ctx, ext, map=M) {
    const w = ext.x1 - ext.x0 + 10, h = ext.y1 - ext.y0 + 10;
    const g = ctx.createLinearGradient(0, -80, 0, 480);
    const theme=THEMES[sector(map)];
    [0,0.45,0.75,1].forEach((stop,i)=>g.addColorStop(stop,theme.sky[i]));
    ctx.fillStyle = g; ctx.fillRect(ext.x0 - 5, ext.y0 - 5, w, h);
    const sun = ctx.createRadialGradient(720, 380, 10, 720, 380, 320);
    sun.addColorStop(0,'rgba('+theme.glow+',0.34)');sun.addColorStop(1,'rgba('+theme.glow+',0)');
    ctx.fillStyle = sun; ctx.fillRect(ext.x0 - 5, ext.y0 - 5, w, h);
    for (let k = 0; k < 9; k++) S.ell(ctx, -100 + k * 160, 250 + (k % 3) * 45, 200, 13, 'rgba(180,125,70,0.09)');
    const r = SB.mulberry32(99);
    for (const b of map.scenery.far) {
      if (b.x + b.w < ext.x0 || b.x > ext.x1) continue;
      const top = 480 - b.h;
      ctx.fillStyle = theme.far; ctx.fillRect(b.x, top, b.w, b.h + 40);
      if (b.roof === 0) { ctx.fillRect(b.x + b.w * 0.45, top - 22, 2, 22); }
      else if (b.roof === 1) { ctx.beginPath(); ctx.ellipse(b.x + b.w / 2, top, b.w / 2, 14, 0, Math.PI, 0); ctx.fill(); }
      else { for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(b.x + i * b.w / 3, top); ctx.lineTo(b.x + i * b.w / 3, top - 14); ctx.lineTo(b.x + (i + 1) * b.w / 3, top); ctx.fill(); } }
      if (b.seed > 0.65) ctx.fillRect(b.x + b.w * 0.7, top - 46, 9, 46);
      for (let y = top + 8; y < 470; y += 12) for (let x = b.x + 5; x < b.x + b.w - 6; x += 9) {
        if (r() < 0.16) { ctx.fillStyle = 'rgba(230,170,70,0.4)'; ctx.fillRect(x, y, 3.5, 4.5); }
      }
    }
    skyline(ctx,map);
  }

  function drawNear(ctx, ext, map=M, painted=false) {
    const theme=THEMES[sector(map)];
    const r = SB.mulberry32(5);
    // prédios intermediários
    for (const b of (painted ? [] : map.scenery.mid)) {
      if (b.x + b.w < ext.x0 || b.x > ext.x1) continue;
      const top = 480 - b.h;
      const g = ctx.createLinearGradient(b.x, 0, b.x + b.w, 0); g.addColorStop(0,theme.mid[0]);g.addColorStop(1,theme.mid[1]);
      ctx.fillStyle = g; ctx.fillRect(b.x, top, b.w, b.h + 60);
      ctx.fillStyle = '#10191d'; ctx.fillRect(b.x - 2, top - 4, b.w + 4, 5);
      for (const c of b.chim) {
        const cx = b.x + c.dx;
        ctx.fillStyle = '#2e4047'; ctx.fillRect(cx - c.w / 2, top - c.h, c.w, c.h + 2);
        ctx.fillStyle = '#4a3a2a'; ctx.fillRect(cx - c.w / 2 - 2, top - c.h - 3, c.w + 4, 4);
        ctx.fillStyle = '#1a272c'; ctx.fillRect(cx - c.w / 2, top - c.h * 0.5, c.w, 2);
      }
      for (let y = top + 10; y < 470; y += 13) for (let x = b.x + 6; x < b.x + b.w - 8; x += 11) {
        ctx.fillStyle = r() < 0.2 ? 'rgba(235,170,70,0.65)' : 'rgba(8,14,17,0.55)'; ctx.fillRect(x, y, 5, 6);
      }
      ctx.strokeStyle = '#3a2c20'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(b.x + b.w - 5, top + 6); ctx.lineTo(b.x + b.w - 5, 480); ctx.stroke();
    }
    // chão inferior
    const gr = ctx.createLinearGradient(0, 440, 0, 520); gr.addColorStop(0, '#1c2326'); gr.addColorStop(1, '#0c1011');
    ctx.fillStyle = gr; ctx.fillRect(ext.x0 - 5, 438, ext.x1 - ext.x0 + 10, ext.y1 - 438 + 5);
    for (let x = ext.x0; x < ext.x1; x += 120) {
      S.fillRR(ctx, x + 10, 446, 46, 34, 8, '#2a3438', '#10181b'); S.fillRR(ctx, x + 70, 458, 34, 22, 6, '#232d31', '#10181b');
      ctx.strokeStyle = '#4a3a2a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, 462); ctx.lineTo(x + 120, 462); ctx.stroke();
    }
    if(map.routes){
      ctx.save();
      for(const path of Object.values(map.routes)){
        for(let i=1;i<path.pts.length;i++){
          const a=path.pts[i-1],b=path.pts[i];
          if(a[1]===b[1]){
            const l=Math.min(a[0],b[0]),r=Math.max(a[0],b[0]),y=a[1];
            beam(ctx,l,y+12,r,y+12,'#1c2428',12);
            for(let x=l+28;x<r-12;x+=92){beam(ctx,x,y+14,x,y+38,'#28353b',5);beam(ctx,x,y+38,Math.min(x+27,r),y+14,'#485253',2);}
          }else{
            const x=a[0],top=Math.min(a[1],b[1]),bottom=Math.max(a[1],b[1]);
            for(const dx of [-16,16])beam(ctx,x+dx,top,x+dx,bottom,'#3d4648',4);
            for(let y=top+14;y<bottom-5;y+=24)beam(ctx,x-16,y,x+16,Math.min(y+18,bottom),'#4f504a',2);
          }
        }
      }
      for(const path of Object.values(map.routes)){
        track(ctx,path,'#1b2022',27);track(ctx,path,'#66523b',21);track(ctx,path,'#393a36',15);
        const p={};for(let d=12;d<path.length;d+=18){path.at(d,p);const nx=-Math.sin(p.ang)*9,ny=Math.cos(p.ang)*9;beam(ctx,p.x-nx,p.y-ny,p.x+nx,p.y+ny,'#897351',2);}
        track(ctx,path,'#a3a29a',9);track(ctx,path,'#363b39',5);
      }
      for(const slot of map.slots){
        S.fillRR(ctx,slot.x-29,slot.y+4,58,16,3,'#3b4140','#1c2224');
        for(const dx of [-19,19])beam(ctx,slot.x+dx,slot.y+18,slot.x+dx,slot.y+35,'#344047',5);
        S.fillRR(ctx,slot.x-33,slot.y,66,10,3,'#a27942','#35261c');
        for(const dx of [-25,-15,15,25])S.rivet(ctx,slot.x+dx,slot.y+5,1.3);
      }
      ctx.restore();return;
    }
    // estruturas de apoio
    for (let i = 0; i < TIERS.length; i++) {
      const t = TIERS[i], x1 = Math.max(t.x1, ext.x0 - 20);
      const bottom = i === 0 ? 470 : TIERS[i - 1].y - 12;
      ctx.strokeStyle = '#222c30'; ctx.lineWidth = 9;
      for (let x = Math.ceil(x1 / 110) * 110 + (i * 37) % 110; x < t.x2; x += 110) { ctx.beginPath(); ctx.moveTo(x, t.y + 12); ctx.lineTo(x, bottom); ctx.stroke(); }
      ctx.strokeStyle = '#2c383d'; ctx.lineWidth = 2;
      for (let x = x1; x < t.x2; x += 36) { ctx.beginPath(); ctx.moveTo(x, t.y + 12); ctx.lineTo(x + 18, t.y + 32); ctx.lineTo(x + 36, t.y + 12); ctx.stroke(); }
      ctx.fillStyle = '#323f45'; ctx.fillRect(x1, t.y + 10, t.x2 - x1, 8);
    }
    // elevadores
    for (const sx of [820, 140]) {
      const y1 = sx === 820 ? 270 : 140, y2 = sx === 820 ? 400 : 270;
      ctx.fillStyle = 'rgba(20,28,32,0.8)'; ctx.fillRect(sx - 20, y1 - 12, 40, y2 - y1 + 24);
      ctx.strokeStyle = '#a8b0b2'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx - 17, y1); ctx.lineTo(sx - 17, y2); ctx.moveTo(sx + 17, y1); ctx.lineTo(sx + 17, y2); ctx.stroke();
      ctx.setLineDash([8, 8]); ctx.strokeStyle = '#e8a82a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx - 21, y1); ctx.lineTo(sx - 21, y2); ctx.moveTo(sx + 21, y1); ctx.lineTo(sx + 21, y2); ctx.stroke();
      ctx.strokeStyle = '#181b1c'; ctx.lineDashOffset = 8; ctx.beginPath(); ctx.moveTo(sx - 21, y1); ctx.lineTo(sx - 21, y2); ctx.moveTo(sx + 21, y1); ctx.lineTo(sx + 21, y2); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
      ctx.strokeStyle = '#3a3a3a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(sx, y1 - 14); ctx.lineTo(sx, y2); ctx.stroke();
    }
    // trilhos (caminho)
    const pts = M.groundPts.map((p) => [p[0], p[1]]);
    pts[0][0] = ext.x0 - 20;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], horiz = a[1] === b[1];
      if (horiz) {
        const x1 = Math.min(a[0], b[0]), x2 = Math.max(a[0], b[0]), y = a[1];
        const g = ctx.createLinearGradient(0, y - 12, 0, y + 12); g.addColorStop(0, '#9b7a4c'); g.addColorStop(0.5, '#6e5334'); g.addColorStop(1, '#473421');
        ctx.fillStyle = g; ctx.fillRect(x1 - 14, y - 12, x2 - x1 + 28, 24);
        ctx.fillStyle = '#d8ae6e'; ctx.fillRect(x1 - 14, y - 12, x2 - x1 + 28, 2);
        ctx.fillStyle = 'rgba(25,16,8,0.55)'; for (let x = Math.ceil(x1 / 14) * 14; x < x2; x += 14) ctx.fillRect(x, y - 7, 3, 14);
        ctx.fillStyle = '#d4dcde'; ctx.fillRect(x1 - 14, y - 6, x2 - x1 + 28, 2.5); ctx.fillRect(x1 - 14, y + 3, x2 - x1 + 28, 2.5);
        ctx.strokeStyle = 'rgba(255,214,130,0.45)'; ctx.lineWidth = 2;
        const dir = b[0] > a[0] ? 1 : -1;
        for (let x = x1 + 60; x < x2 - 20; x += 100) { ctx.beginPath(); ctx.moveTo(x - dir * 4, y - 5); ctx.lineTo(x + dir * 4, y); ctx.lineTo(x - dir * 4, y + 5); ctx.stroke(); }
      } else {
        const y1 = Math.min(a[1], b[1]), y2 = Math.max(a[1], b[1]), x = a[0];
        ctx.fillStyle = '#5a432c'; ctx.fillRect(x - 12, y1 - 12, 24, y2 - y1 + 24);
        ctx.fillStyle = '#7a5e3c'; ctx.fillRect(x - 12, y1 - 12, 3, y2 - y1 + 24);
        ctx.fillStyle = '#d4dcde'; ctx.fillRect(x - 6, y1, 2.5, y2 - y1); ctx.fillRect(x + 3, y1, 2.5, y2 - y1);
        ctx.strokeStyle = 'rgba(255,214,130,0.45)'; ctx.lineWidth = 2; const dir = b[1] > a[1] ? 1 : -1;
        for (let y = y1 + 30; y < y2 - 10; y += 50) { ctx.beginPath(); ctx.moveTo(x - 5, y - dir * 4); ctx.lineTo(x, y + dir * 4); ctx.lineTo(x + 5, y - dir * 4); ctx.stroke(); }
      }
      if (i < pts.length - 1) S.circ(ctx, b[0], b[1], 13, '#6e5334');
    }
    // boca da mina (entrada dos Devoradores)
    ctx.fillStyle = '#1a1411';
    ctx.beginPath(); ctx.moveTo(ext.x0 - 20, 300); ctx.lineTo(-30, 310); ctx.lineTo(-6, 350); ctx.lineTo(30, 360); ctx.lineTo(48, 388); ctx.lineTo(44, 412); ctx.lineTo(ext.x0 - 20, 440); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#0a0706'; ctx.beginPath(); ctx.ellipse(18, 400, 20, 36, 0, Math.PI, 0); ctx.fillRect(-2, 400, 40, 12); ctx.fill();
    ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(18, 400, 22, 38, 0, Math.PI, 0); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,90,30,0.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(6, 330); ctx.lineTo(14, 345); ctx.lineTo(8, 358); ctx.lineTo(18, 366); ctx.stroke();
    // pontos de construção (plataformas)
    for (const s of M.slots) {
      const lower = s.y > 300 ? 388 : 258;
      ctx.strokeStyle = '#2c383d'; ctx.lineWidth = 6;
      for (const dx of [-22, 22]) { ctx.beginPath(); ctx.moveTo(s.x + dx, s.y + 9); ctx.lineTo(s.x + dx, lower); ctx.stroke(); }
      ctx.strokeStyle = '#26323a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(s.x - 22, s.y + 12); ctx.lineTo(s.x + 22, lower - 8); ctx.moveTo(s.x + 22, s.y + 12); ctx.lineTo(s.x - 22, lower - 8); ctx.stroke();
      S.fillRR(ctx, s.x - 34, s.y + 1, 68, 9, 3, '#8a5f26', '#3a2410');
      ctx.fillStyle = '#c9923f'; ctx.fillRect(s.x - 32, s.y + 2, 64, 2);
      for (let k = -3; k <= 3; k++) S.rivet(ctx, s.x + k * 10, s.y + 7, 1.2);
    }
    // fortaleza (base)
    const b = M.base;
    const px = ctx.createLinearGradient(b.x - 30, 0, b.x + 80, 0); px.addColorStop(0, '#46535a'); px.addColorStop(1, '#2a3338');
    ctx.fillStyle = px; ctx.fillRect(b.x - 24, b.y + 12, 130, 360);
    for (let y = b.y + 30; y < 470; y += 38) { ctx.fillStyle = '#10181b'; ctx.fillRect(b.x - 24, y, 130, 3); for (let x = b.x - 14; x < b.x + 100; x += 30) S.rivet(ctx, x, y + 9, 1.4); }
    const hull = ctx.createLinearGradient(0, b.y - 80, 0, b.y + 14); hull.addColorStop(0, '#6b777c'); hull.addColorStop(1, '#3c474c');
    ctx.fillStyle = hull; ctx.beginPath(); ctx.moveTo(b.x - 30, b.y + 14); ctx.lineTo(b.x - 30, b.y - 50); ctx.lineTo(b.x - 10, b.y - 70); ctx.lineTo(b.x + 110, b.y - 70); ctx.lineTo(b.x + 110, b.y + 14); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#0e1315'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#c9923f'; ctx.fillRect(b.x - 30, b.y - 52, 140, 4); ctx.fillRect(b.x - 30, b.y - 6, 140, 4);
    S.fillRR(ctx, b.x - 30, b.y - 4, 26, 20, 4, '#0a0f11', '#c9923f');
    ctx.beginPath(); ctx.ellipse(b.x + 46, b.y - 70, 30, 24, 0, Math.PI, 0); ctx.fillStyle = '#c9923f'; ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#8a5f26'; ctx.fillRect(b.x + 44, b.y - 110, 4, 16);
    for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(8,12,14,0.8)'; ctx.fillRect(b.x + i * 28, b.y - 40, 14, 22); }
  }

  /* ---------- animados ---------- */
  function drawFarDynamic(ctx, time, ext, low, map=M, painted=false) {
    if (painted && !low) {
      ctx.save();
      for (let i=0; i<34; i++) {
        const p=(i*.618+time*(.042+.005*(i%6)))%1;
        const x=ext.x0+(i*.382%1)*(ext.x1-ext.x0)+30*Math.sin(i+p*5);
        const y=ext.y1-(ext.y1-ext.y0)*p;
        ctx.globalAlpha=.77*Math.sin(p*Math.PI);
        S.ell(ctx,x,y,1+i%2,1.5+i%2,'#ffc16b');
      }
      ctx.restore();
    }
    for (const g of (map===M&&!painted?M.gears:[])) {
      S.gear(ctx, g.x, g.y, g.r, g.teeth, time * g.speed, 'rgba(28,42,48,0.95)', 'rgba(60,80,88,0.5)');
    }
    ctx.save();
    const n=sector(map);
    if(n===1){
      for(const x of [115,400,725]){const p=0.5+0.5*Math.sin(time*1.8+x);S.circ(ctx,x,155,4,'rgba(255,193,100,'+(0.45+p*0.4)+')');}
    }else if(n===2){
      for(const x of [125,805]){const y=70+Math.sin(time*0.6+x)*18;beam(ctx,x,y-30,x,y+5,'#695d45',2);S.fillRR(ctx,x-12,y,24,23,3,'#64523c','#222c30');S.circ(ctx,x,y+10,3,'#cba15d');}
    }else if(n===3){
      for(const x of [110,650])S.gear(ctx,x,58,17,12,time*0.65,'#64513d','#302a27');
    }
    if(!low){
      for(let i=0;i<Math.min(painted?0:7,map.scenery.chimneys.length);i++){
        const c=map.scenery.chimneys[i];for(let j=0;j<3;j++){const p=(time*0.19+j/3+i*0.13)%1;
          S.ell(ctx,c.x+p*36,c.y-p*58,5+p*15,3+p*8,'rgba(160,172,170,'+((1-p)*0.12)+')');}
      }
    }
    ctx.restore();
    if(low||n===3)return;
    const ax = ((time * 8 + 300) % (ext.x1 - ext.x0 + 520)) + ext.x0 - 260, ay = 92 + Math.sin(time * 0.5) * 6;
    ctx.save(); ctx.translate(ax, ay);
    S.ell(ctx, 0, 0, 62, 20, '#1b2b33'); S.ell(ctx, -8, -5, 46, 7, 'rgba(120,160,170,0.22)');
    ctx.fillStyle = '#12202a'; ctx.beginPath(); ctx.moveTo(-58, 0); ctx.lineTo(-76, -16); ctx.lineTo(-70, 8); ctx.fill();
    S.fillRR(ctx, -16, 18, 32, 10, 3, '#3a2a1a', '#0b0a08');
    ctx.strokeStyle = '#0d1418'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-10, 17); ctx.lineTo(-8, 19); ctx.moveTo(10, 17); ctx.lineTo(8, 19); ctx.stroke();
    const pa = time * 30; ctx.strokeStyle = '#8a989c'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-78, Math.sin(pa) * 9); ctx.lineTo(-78, -Math.sin(pa) * 9); ctx.stroke();
    S.circ(ctx, 52, 4, 2, Math.sin(time * 4) > 0 ? '#ff5a3c' : '#401a14');
    ctx.restore();
  }

  function track(ctx, path, color, width) {
    ctx.beginPath();
    for (const [i, point] of path.pts.entries()) {
      if (i === 0) ctx.moveTo(...point);
      else ctx.lineTo(...point);
    }
    ctx.lineJoin = 'round'; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
  }

  function drawStation(ctx, time, game, low) {
    const map = game.map;
    ctx.save();
    ctx.setLineDash([7, 14]); ctx.lineDashOffset = -time * 15;
    track(ctx, map.routes[game.gate], '#ffcf68', 3);
    ctx.setLineDash([]);ctx.lineDashOffset=0;
    const active=map.routes[game.gate],p={};
    for(let d=45+(time*32)%105;d<active.length-25;d+=105){
      active.at(d,p);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.ang);
      beam(ctx,-5,-4,2,0,'#ffe09a',1.6);beam(ctx,2,0,-5,4,'#ffe09a',1.6);ctx.restore();
    }
    for (const [gate, path] of Object.entries(map.routes)) {
      const y = path.pts[0][1];
      ctx.fillStyle = '#352a20'; ctx.fillRect(18, y - 36, 7, 36);
      S.circ(ctx, 21, y - 36, 5, gate === game.gate ? '#a6f4a0' : '#ff6c57');
    }
    const departure = game.state === 'won' ? Math.min(220, (time - game.departedAt) * 75) : 0;
    ctx.translate(map.base.x + departure, map.base.y - 10);
    S.fillRR(ctx, -38, -24, 59, 24, 8, '#97703c', '#32291e');
    S.fillRR(ctx, 12, -37, 30, 37, 3, '#604735', '#221c18');
    ctx.fillStyle = '#fad792'; ctx.fillRect(18, -32, 15, 12);
    ctx.fillStyle = '#332e27'; ctx.fillRect(-31, -39, 9, 18);
    S.fillRR(ctx,-39,-23,55,18,7,'#a17b46','#332a20');
    for(const x of [-29,-14,1]){beam(ctx,x,-22,x,-6,'#d0a867',2);S.rivet(ctx,x,-13,1.1);}
    S.fillRR(ctx,9,-39,36,6,2,'#4b433b','#211d19');
    S.circ(ctx,-38,-15,5,'#d9b46e');S.circ(ctx,-39,-15,2,'#fff0b6');
    const rodY=1+Math.sin(departure/8)*3;beam(ctx,-28,rodY,22,rodY,'#c8a66a',2);
    if(!low){for(let i=0;i<4;i++){const p=(time*0.46+i/4)%1;S.ell(ctx,-26-p*21,-40-p*27,3+p*8,3+p*5,'rgba(205,211,200,'+((1-p)*0.21)+')');}}
    for (const x of [-28, -4, 22]) {
      S.gear(ctx, x, 1, 8, 9, departure / 8, '#393a35', '#bc965c');
    }
    ctx.restore();
  }

  function drawNearDynamic(ctx, time, game, low) {
    if (game && game.map.routes) { drawStation(ctx, time, game, low); return; }
    // luzes de alerta na entrada e elevadores
    const on = Math.sin(time * 5) > 0;
    S.circ(ctx, 52, 360, 3, on ? '#ff5a3c' : '#4a1a14');
    for (const sx of [820, 140]) {
      const y1 = sx === 820 ? 270 : 140;
      S.circ(ctx, sx, y1 - 14, 3.5, on ? '#ffd25a' : '#5a4010');
    }
    // núcleo de Éter da fortaleza
    const b = M.base, hp = game ? game.integrity / game.maxIntegrity : 1;
    const pulse = 0.65 + 0.25 * Math.sin(time * 3);
    const col = hp > 0.4 ? '95,208,255' : '255,110,70';
    const rg = ctx.createRadialGradient(b.x + 46, b.y - 30, 2, b.x + 46, b.y - 30, 36);
    rg.addColorStop(0, 'rgba(' + col + ',' + pulse + ')'); rg.addColorStop(1, 'rgba(' + col + ',0)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(b.x + 46, b.y - 30, 36, 0, TAU); ctx.fill();
    S.circ(ctx, b.x + 46, b.y - 30, 9, '#1c3a44'); S.circ(ctx, b.x + 46, b.y - 30, 6.5, 'rgba(' + col + ',1)'); S.circ(ctx, b.x + 44, b.y - 32, 2, '#fff');
    if (game && game.baseHit > 0) {
      ctx.fillStyle = 'rgba(255,60,40,' + Math.min(0.5, game.baseHit) + ')'; ctx.fillRect(b.x - 30, b.y - 70, 140, 84);
    }
    for (let i = 0; i < 4; i++) if (hp < 0.4 && Math.sin(time * 6 + i) > 0.2) S.circ(ctx, b.x + i * 28 + 7, b.y - 29, 3, '#ff4a2a');
  }

  SB.Scene = { drawFar, drawNear, drawFarDynamic, drawNearDynamic, TIERS };
})();
