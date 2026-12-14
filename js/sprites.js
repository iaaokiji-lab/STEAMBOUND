/* STEAMBOUND — arte procedural em Canvas 2D: torres, inimigos, chefe, barras e engrenagens. */
(function () {
  'use strict';
  const SB = window.SB;
  const TAU = Math.PI * 2;
  const C = {
    brass: '#c9923f', brassL: '#e6b866', brassD: '#8a5f26', copper: '#b8602a', copperD: '#7a3d1a',
    iron: '#4a5559', ironD: '#272e32', steel: '#9aa8ac', gold: '#f2c14e', ether: '#5fd0ff', red: '#d9442b'
  };
  const ACCENT = { pierce: '#ff9a3c', turbo: '#ff4a3c', wide: '#ffb347', fire: '#ff5a2a', chain: '#7fd8ff', static: '#b69cff' };

  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function fillRR(ctx, x, y, w, h, r, fill, stroke) {
    rr(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.2; ctx.stroke(); }
  }
  function ell(ctx, x, y, rx, ry, fill, rot) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot || 0, 0, TAU); ctx.fillStyle = fill; ctx.fill(); }
  function circ(ctx, x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); }
  function rivet(ctx, x, y, r) { circ(ctx, x, y, r || 1.3, '#f0c66a'); }
  function gear(ctx, x, y, r, teeth, rot, fill, stroke, hole) {
    const step = TAU / teeth, ri = r * 0.78;
    ctx.beginPath();
    for (let i = 0; i < teeth; i++) {
      const a = rot + i * step;
      ctx.lineTo(x + Math.cos(a - step * 0.5) * ri, y + Math.sin(a - step * 0.5) * ri);
      ctx.lineTo(x + Math.cos(a - step * 0.22) * r, y + Math.sin(a - step * 0.22) * r);
      ctx.lineTo(x + Math.cos(a + step * 0.22) * r, y + Math.sin(a + step * 0.22) * r);
      ctx.lineTo(x + Math.cos(a + step * 0.5) * ri, y + Math.sin(a + step * 0.5) * ri);
    }
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.2; ctx.stroke(); }
    if (hole !== false) { circ(ctx, x, y, r * 0.28, 'rgba(0,0,0,0.45)'); }
  }
  function burst(ctx, x, y, r, c1, c2) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) { const a = i * TAU / 10, rr2 = i % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); }
    ctx.closePath(); ctx.fillStyle = c1; ctx.fill();
    circ(ctx, x, y, r * 0.4, c2);
  }
  const accent = (t) => (t.spec && t.level >= 3 ? ACCENT[t.spec] : null);

  /* ---- utilidades de animação (determinísticas: nada de Math.random no desenho) ---- */
  const hash = (n) => { const s = Math.sin(n * 12.9898) * 43758.5453; return s - Math.floor(s); };
  const isLow = (t) => !!(t.game && t.game.fx && t.game.fx.density < 0.7);
  /** raio em zigue-zague; a forma só muda quando "seed" muda (estável entre quadros próximos) */
  function zap(ctx, x1, y1, x2, y2, seed, amp, color, w) {
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
    ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1);
    for (let i = 1; i < 4; i++) { const o = (hash(seed + i * 3.7) - 0.5) * amp; ctx.lineTo(x1 + dx * i / 4 + nx * o, y1 + dy * i / 4 + ny * o); }
    ctx.lineTo(x2, y2); ctx.stroke();
  }

  /* ---------------- TORRES (origem = base da torre; y negativo = para cima) ---------------- */
  function gatling(ctx, t, time) {
    const lv = t.level, ac = accent(t);
    const sa = t.spinAngle || 0, run = Math.min(1, (t.spinSpeed || 0) / 26), heat = t.heat || 0;
    ctx.translate(run > 0.3 ? Math.sin(time * 64) * 0.3 * run : 0, 0); // trepidação mecânica em alta rotação
    // caldeira lateral com êmbolo e manômetro animados
    fillRR(ctx, -25, -36, 13, 32, 5, C.copper, C.copperD);
    ctx.fillStyle = C.brassL; ctx.fillRect(-25, -28, 13, 2.4); ctx.fillRect(-25, -14, 13, 2.4);
    const pist = Math.sin(sa * 0.5) * run * 2.2;
    ctx.fillStyle = C.steel; ctx.fillRect(-20.2, -41 - pist, 3.4, 6 + pist);
    fillRR(ctx, -22, -43.5 - pist, 7, 3, 1, C.brass, '#4a3010');
    circ(ctx, -18.5, -32, 3.4, '#f6e7c1');
    const na = -0.9 + run * 1.7 + heat * 0.4 + Math.sin(time * 28) * 0.06 * run;
    ctx.strokeStyle = '#7a2a1a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-18.5, -32); ctx.lineTo(-18.5 + Math.sin(na) * 2.8, -32 - Math.cos(na) * 2.8); ctx.stroke();
    // casa
    ctx.beginPath(); ctx.moveTo(-18, 2); ctx.lineTo(18, 2); ctx.lineTo(12, -15); ctx.lineTo(-12, -15); ctx.closePath();
    const g = ctx.createLinearGradient(-18, 0, 18, 0); g.addColorStop(0, C.brassD); g.addColorStop(0.45, C.brassL); g.addColorStop(1, C.brassD);
    ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#4a3010'; ctx.lineWidth = 1.2; ctx.stroke();
    rivet(ctx, -13, -2); rivet(ctx, 13, -2); rivet(ctx, -8, -11); rivet(ctx, 8, -11);
    if (lv >= 2) { fillRR(ctx, -9, -9, 18, 5, 2, C.ironD, '#000'); }
    ctx.strokeStyle = C.brassD; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-19, -10); ctx.quadraticCurveTo(-14, -22, -6, -22); ctx.stroke();
    // torre giratória (sobe levemente a cada tiro)
    ctx.save(); ctx.translate(0, -25 + (t.kick || 0) * 0.7);
    const cs = Math.cos(t.aim); ctx.rotate(t.aim); if (cs < 0) ctx.scale(1, -1);
    const rec = t.recoilPx ? t.recoilPx() : 0, len = 22 + (lv >= 2 ? 4 : 0) + (lv >= 4 ? 4 : 0);
    // três canos orbitando o eixo; desenhados do fundo para a frente, com brilho por profundidade
    const bs = [0, 1, 2].map((k) => { const a = sa + k * 2.094; return { oy: Math.sin(a) * 3.6, d: Math.cos(a) }; }).sort((p, q) => p.d - q.d);
    for (const b of bs) fillRR(ctx, 6 - rec, b.oy - (1.2 + 0.35 * b.d), len, 2.4 + 0.7 * b.d, 1, b.d > 0.2 ? '#6a777b' : b.d > -0.4 ? '#4a5559' : C.ironD);
    if (heat > 0.4) { ctx.fillStyle = 'rgba(255,110,40,' + Math.min(0.55, (heat - 0.4) * 0.9) + ')'; ctx.fillRect(6 + len * 0.45 - rec, -5.2, len * 0.55, 10.4); }
    ctx.fillStyle = C.brass; ctx.fillRect(6 + len * 0.55 - rec, -5, 3, 10);
    if (ac) { ctx.fillStyle = ac; ctx.fillRect(6 + len * 0.78 - rec, -5.5, 3, 11); }
    fillRR(ctx, -9, -7, 17, 14, 3, C.iron, '#111');
    circ(ctx, -6, 0, 6.2, C.brass); circ(ctx, -6, 0, 3, C.ironD);
    for (let k = 0; k < 3; k++) { const a = sa + k * 2.094; circ(ctx, -6 + Math.cos(a) * 4.7, Math.sin(a) * 4.7, 0.9, '#f0c66a'); }
    gear(ctx, 1, -9.6, 3.4, 8, sa * 0.8, C.brassL, '#4a3010', false);
    if (t.flash > 0) { const f = t.flash / 0.05; burst(ctx, 8 + len - rec, 0, 6 + f * 6, '#ffb347', '#fff6c2'); }
    ctx.restore();
  }
  function cannon(ctx, t, time) {
    const lv = t.level, ac = accent(t), rc = t.kick || 0;
    const rec = t.recoilPx ? t.recoilPx() : 0;
    ctx.save(); ctx.scale(1 + rc * 0.025, 1 - rc * 0.03); // a estrutura "afunda" no coice
    // tanque de pressão: manômetro e válvula reagem ao disparo
    fillRR(ctx, -26, -37, 13, 26, 5, C.copper, C.copperD);
    ctx.fillStyle = C.brassL; ctx.fillRect(-26, -30, 13, 2.2); ctx.fillRect(-26, -19, 13, 2.2);
    ctx.fillStyle = C.steel; ctx.fillRect(-20.5, -41 - rc * 2.5, 2.6, 5 + rc * 2.5);
    circ(ctx, -19.5, -26, 2.6, '#f6e7c1');
    const na = -0.8 + rc * 1.5; ctx.strokeStyle = '#7a2a1a'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(-19.5, -26); ctx.lineTo(-19.5 + Math.sin(na) * 2.2, -26 - Math.cos(na) * 2.2); ctx.stroke();
    fillRR(ctx, -20, -21, 40, 19, 4, C.ironD, '#000');
    rivet(ctx, -15, -17); rivet(ctx, 15, -17); rivet(ctx, 0, -6);
    for (const sx of [-15, 15]) {
      circ(ctx, sx, -7, 9, '#1d2427'); circ(ctx, sx, -7, 6.5, C.brassD); circ(ctx, sx, -7, 2, C.brassL);
      ctx.strokeStyle = C.brassL; ctx.lineWidth = 1;
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4 + t.shots * 0.2 + rc * 0.5; ctx.beginPath(); ctx.moveTo(sx + Math.cos(a) * 6, -7 + Math.sin(a) * 6); ctx.lineTo(sx - Math.cos(a) * 6, -7 - Math.sin(a) * 6); ctx.stroke(); }
    }
    ctx.save(); ctx.translate(0, -24);
    const cs = Math.cos(t.aim); ctx.rotate(t.aim); if (cs < 0) ctx.scale(1, -1);
    const L = 26 + (lv >= 3 ? 4 : 0) + (lv >= 4 ? 4 : 0), W = 11 + (lv >= 2 ? 2 : 0) + (lv >= 4 ? 2 : 0);
    // pistões hidráulicos laterais: cilindro fixo, haste recolhe no recuo, cabeça presa ao cano
    for (const sy of [-1, 1]) {
      const y = sy * (W / 2 + 3.4);
      fillRR(ctx, -9, y - 1.9, 15, 3.8, 1.5, '#7f8d91', '#1a2023');
      ctx.fillStyle = C.brassL; ctx.fillRect(-9, y - 2.1, 2, 4.2);
      ctx.fillStyle = C.steel; ctx.fillRect(6, y - 0.8, Math.max(1, 6 - rec), 1.6);
      fillRR(ctx, 12 - rec, y - 2.3, 3.6, 4.6, 1, C.brassD, '#2a1706');
    }
    circ(ctx, -7 - rec, 0, W * 0.78, C.ironD); circ(ctx, -7 - rec, 0, W * 0.4, C.brass);
    fillRR(ctx, -4 - rec, -W / 2, L + 4, W, 3, C.iron, '#0b0f10');
    ctx.fillStyle = C.brass; ctx.fillRect(2 - rec, -W / 2 - 1, 4, W + 2); ctx.fillRect(13 - rec, -W / 2 - 1, 4, W + 2);
    fillRR(ctx, L - 3 - rec, -W / 2 - 2.5, 7, W + 5, 2, C.brassL, '#5a3c14');
    if (ac) { ctx.fillStyle = ac; ctx.fillRect(L - 9 - rec, -W / 2 + 1, 3, W - 2); }
    if (t.flash > 0) {
      const f = t.flash / 0.12;
      ctx.globalAlpha = f * 0.55; circ(ctx, L + 8 - rec, 0, 12 + 12 * f, '#ffcf70'); ctx.globalAlpha = 1;
      burst(ctx, L + 6 - rec, 0, 8 + 16 * f, '#ff9a2e', '#fff2c0');
    }
    ctx.restore(); ctx.restore();
  }
  function tesla(ctx, t, time) {
    const lv = t.level, ac = accent(t) || C.ether, stun = t.stun > 0, low = isLow(t);
    const ch = stun ? 0 : (t.charge || 0), fl = t.flash > 0 ? t.flash / 0.2 : 0, ra = t.ringAngle || 0;
    const en = Math.min(1, ch * 0.85 + fl);                       // intensidade de energia (carga + descarga)
    fillRR(ctx, -16, -17, 32, 19, 4, C.brassD, '#3a2410');
    const g = ctx.createLinearGradient(-16, 0, 16, 0); g.addColorStop(0, '#6e4a1e'); g.addColorStop(0.5, C.brassL); g.addColorStop(1, '#6e4a1e');
    rr(ctx, -14, -15, 28, 15, 3); ctx.fillStyle = g; ctx.fill();
    rivet(ctx, -10, -8); rivet(ctx, 10, -8); rivet(ctx, 0, -4);
    ctx.fillStyle = C.steel; ctx.fillRect(-1.8, -52, 3.6, 36);
    const rings = 5 + (lv >= 3 ? 1 : 0), ys = [];
    for (let i = 0; i < rings; i++) {
      const y = -20 - i * 5.6, w = 13.5 - i * 1.5, dir = i % 2 ? 1 : -1;
      ys.push([y, w]);
      ell(ctx, 0, y, w, 3.3, i % 2 ? C.copper : C.copperD);
      ell(ctx, -w * 0.25, y - 0.8, w * 0.6, 1.1, 'rgba(255,220,160,0.4)');
      // brilho que contorna o anel + rebites orbitando (sentidos alternados; aceleram ao carregar)
      const a0 = ra * dir + i * 1.3;
      ctx.strokeStyle = en > 0.35 ? 'rgba(190,240,255,0.9)' : 'rgba(255,225,170,0.8)'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.ellipse(0, y, w, 3.3, 0, a0, a0 + 0.9); ctx.stroke();
      for (let k = 0; k < 2; k++) {
        const a = a0 + k * Math.PI + 1.6, c = Math.cos(a);
        if (c > 0) circ(ctx, Math.sin(a) * w * 0.9, y + c * 2.6, 0.95, en > 0.35 ? '#bff0ff' : '#f0c66a');
      }
    }
    if (!stun) { // núcleo de energia visível entre os anéis
      ctx.globalAlpha = 0.18 + 0.5 * en; ctx.fillStyle = '#9fe6ff'; ctx.fillRect(-0.9, -52, 1.8, 34); ctx.globalAlpha = 1;
    }
    for (const sx of [-1, 1]) {
      ctx.strokeStyle = C.brassD; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(sx * 4, -32); ctx.lineTo(sx * 17, -34); ctx.stroke();
      circ(ctx, sx * 17, -35, 3.2 + en * 0.8, stun ? '#444' : en > 0.4 ? '#bff0ff' : ac);
    }
    // pequenos arcos entre os anéis: raros em repouso, frequentes ao carregar/descarregar
    if (!stun) {
      const step = Math.floor(time * 16), chance = 0.05 + en * 0.75, maxA = low ? 1 : rings - 1;
      let n = 0;
      for (let i = 0; i < rings - 1 && n < maxA; i++) {
        if (hash(step * 1.37 + i * 5.1 + (t.slot ? t.slot.id : 0) * 11) > chance) continue;
        const side = hash(step + i * 9.3) < 0.5 ? -1 : 1, a = ys[i], b = ys[i + 1];
        if (!low) zap(ctx, side * a[1] * 0.95, a[0], side * b[1] * 0.95, b[0], step * 3 + i, 4 + en * 3, 'rgba(95,208,255,0.35)', 3.2);
        zap(ctx, side * a[1] * 0.95, a[0], side * b[1] * 0.95, b[0], step * 3 + i, 4 + en * 3, 'rgba(210,248,255,0.95)', 1.1);
        n++;
      }
    }
    // esfera de Éter: pulsação, carregamento e brilho de descarga
    const sy = -55, pulse = 0.5 + 0.5 * Math.sin(time * (5 + en * 9));
    const glow = stun ? 0.12 : 0.4 + 0.25 * pulse + 0.35 * en + fl * 0.5, R = 24 + en * 10 + fl * 16;
    const rg = ctx.createRadialGradient(0, sy, 1, 0, sy, R);
    rg.addColorStop(0, 'rgba(160,230,255,' + Math.min(1, glow) + ')'); rg.addColorStop(1, 'rgba(95,208,255,0)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(0, sy, R + 2, 0, TAU); ctx.fill();
    circ(ctx, 0, sy, 8.4 + pulse * en * 0.7, '#2a4d58');
    circ(ctx, 0, sy, 6.6 + pulse * en * 1.2, stun ? '#556' : en > 0.6 ? '#eafcff' : '#bff0ff'); circ(ctx, -2, sy - 2, 2.2, '#fff');
    if (!stun) {
      for (let k = 0; k < 2; k++) { const a = ra * 2.2 + k * Math.PI; circ(ctx, Math.cos(a) * 3.6, sy + Math.sin(a) * 3.6, 1.1, 'rgba(255,255,255,0.9)'); }
      ctx.strokeStyle = 'rgba(190,240,255,0.85)'; ctx.lineWidth = 1.2;
      for (let k = 0; k < 2; k++) { // arcos ao redor da esfera (determinísticos por tempo)
        const a = time * 4 + k * 3.3 + Math.sin(time * 9 + k) * 0.5; ctx.beginPath();
        let px = Math.cos(a) * 8, py = sy + Math.sin(a) * 8; ctx.moveTo(px, py);
        for (let s = 1; s <= 3; s++) { px = Math.cos(a) * (8 + s * 4) + Math.sin(time * 40 + s * k) * 2; py = sy + Math.sin(a) * (8 + s * 4) + Math.cos(time * 37 + s) * 2; ctx.lineTo(px, py); }
        ctx.stroke();
      }
      if (ch > 0.08 && !low) { // energia convergindo para a esfera antes da descarga
        for (let k = 0; k < 4; k++) {
          const a = ra * 1.6 + k * 1.571, rr2 = 9 + (1 - ch) * 20;
          ctx.globalAlpha = Math.min(1, ch * 1.2); circ(ctx, Math.cos(a) * rr2, sy + Math.sin(a) * rr2 * 0.8, 1.4, '#bff0ff');
        }
        ctx.globalAlpha = 1;
      }
    }
    if (fl > 0) { // descarga: anel de choque + núcleo branco
      ctx.strokeStyle = 'rgba(225,250,255,' + fl + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, sy, 10 + (1 - fl) * 24, 0, TAU); ctx.stroke();
      ctx.globalAlpha = fl; circ(ctx, 0, sy, 7, '#fff'); ctx.globalAlpha = 1;
    }
  }
  // Ferragens e acabamento das novas máquinas: a mesma paleta e escala das torres originais.
  function metal(ctx, x, w, dark, light) {
    const g = ctx.createLinearGradient(x, 0, x+w, 0);
    g.addColorStop(0,dark); g.addColorStop(0.38,light); g.addColorStop(0.65,light); g.addColorStop(1,dark);
    return g;
  }
  function pipe(ctx,x1,y1,x2,y2,bx,by) {
    for (const [w,c] of [[5.2,'#37271b'],[3.4,C.copper],[1,C.brassL]]) {
      ctx.strokeStyle=c; ctx.lineWidth=w; ctx.beginPath(); ctx.moveTo(x1,y1); ctx.quadraticCurveTo(bx,by,x2,y2); ctx.stroke();
    }
  }
  function dial(ctx,x,y,r,value) {
    circ(ctx,x,y,r+1.3,'#352419'); circ(ctx,x,y,r+0.5,C.brassL); circ(ctx,x,y,r,'#f6e7c1');
    for(let i=0;i<5;i++) {
      const a=-2.1+i*1.05;
      circ(ctx,x+Math.sin(a)*(r-0.7),y-Math.cos(a)*(r-0.7),0.38,'#7c6545');
    }
    const a=-1.7+value*3.4;
    ctx.strokeStyle='#922e1c'; ctx.lineWidth=0.9; ctx.beginPath(); ctx.moveTo(x,y);
    ctx.lineTo(x+Math.sin(a)*(r-1),y-Math.cos(a)*(r-1)); ctx.stroke(); circ(ctx,x,y,0.7,C.ironD);
  }
  function machineBase(ctx,w) {
    ell(ctx,0,1,w/2+1,5,'rgba(0,0,0,0.35)');
    fillRR(ctx,-w/2,-11,w,14,4,metal(ctx,-w/2,w,C.brassD,C.brassL),'#352419');
    fillRR(ctx,-w/2+3,-9,w-6,7,2,C.ironD,'#171c1f');
    for(const s of [-1,1]) { rivet(ctx,s*(w/2-3),0); rivet(ctx,s*(w/2-11),0); }
  }
  function condenser(ctx,t,time) {
    const lv=t.level, stun=t.stun>0, low=isLow(t);
    const ch=stun?0:Math.max(0,Math.min(1,t.charge||0)), fl=stun?0:Math.max(0,Math.min(1,(t.flash||0)/0.2));
    const phase=stun?0:(t.ringAngle||0), color=lv>=3&&t.spec==='ballast'?'#a7dbed':'#bde7e2';
    // Lastro rebitado, coletor e bocais de descarga.
    machineBase(ctx,46);
    for(const s of [-1,1]) {
      fillRR(ctx,s*19-4,-17,8,13,2,C.iron,'#161d20');
      pipe(ctx,s*19,-13,s*12,-35,s*26,-32);
      ell(ctx,s*22,-13,3,4,C.brassD); ell(ctx,s*23,-13,1.5,2.7,'#252c2d');
    }
    // Três cilindros de pressão, conforme o diário, com pistões que respondem ao ciclo real.
    for(const x of [-14,14,0]) {
      const top=(x===0?-44:-38)-(lv>=4?2:0);
      const lift=stun?0:Math.sin(phase*(lv>=3&&t.spec==='piston'?2.4:1.4)+x*0.15)*0.65+ch*3+fl*4;
      fillRR(ctx,x-6.7,top,13.4,-10-top,5,metal(ctx,x-7,14,C.copperD,C.copper),'#39271d');
      fillRR(ctx,x-4.5,top+4,9,-17-top,3,metal(ctx,x-5,10,'#29474a','#64928d'),'#263637');
      fillRR(ctx,x-1.4,top+7,2.8,-22-top,1,stun?'#52605c':color);
      if(!stun) {
        ctx.save(); ctx.globalAlpha*=0.35+ch*0.55+fl*0.1;
        fillRR(ctx,x-2.1,-20-ch*11,4.2,3+ch*11,1,'#e8fff8'); ctx.restore();
      }
      for(const y of [top+5,-16]) {
        fillRR(ctx,x-7.6,y,15.2,3.5,1.4,C.brass,'#4a3010');
        rivet(ctx,x-5.5,y+1.7,0.8); rivet(ctx,x+5.5,y+1.7,0.8);
      }
      fillRR(ctx,x-2,top-5-lift,4,8+lift,1,C.steel,'#303a3b');
      fillRR(ctx,x-6,top-7-lift,12,4,1.4,C.brassL,'#4a3010');
      rivet(ctx,x,top-5.2-lift,0.8);
    }
    fillRR(ctx,-10,-19,20,16,4,metal(ctx,-10,20,C.ironD,C.iron),'#141a1c');
    dial(ctx,0,-13,4.2,Math.min(1,ch+fl));
    for(const s of [-1,1]) rivet(ctx,s*7,-6,1);
    gear(ctx,-15,-5,4.4,8,phase,C.brassL,'#4a3010');
    gear(ctx,15,-5,4.4,8,-phase,C.brass,'#4a3010');
    if(lv>=2) for(const s of [-1,1]) fillRR(ctx,s*17-3,-25,6,7,2,C.iron,'#222a2b');
    if(lv>=3) {
      if(t.spec==='piston') for(const s of [-1,1]) {
        fillRR(ctx,s*10-2,-31-ch*2,4,13+ch*2,1,C.steel,'#323a3c');
        fillRR(ctx,s*10-3,-33-ch*2,6,3,1,C.brassL,'#4a3010');
      } else {
        fillRR(ctx,-5,-34,10,3,1,color,'#29474a');
        if(t.spec==='ballast') { circ(ctx,0,-28,3.5,C.brassD); circ(ctx,0,-28,2.1,color); }
      }
    }
    if(lv>=4) { for(const x of [-18,18]) rivet(ctx,x,-9,1.7); fillRR(ctx,-8,-3,16,2,1,C.gold); }
    // Vapor local somente no disparo; o anel de alcance existente permanece no FX.
    if(fl>0) {
      ctx.save(); ctx.globalAlpha*=fl*0.65;
      for(const s of [-1,1]) for(let k=0;k<(low?2:4);k++) {
        const p=1-fl,d=5+p*(8+k*4);
        ell(ctx,s*(22+d),-13-k*1.4-p*5,4+p*4,2.2+p*3,'#e8f0f0');
      }
      ctx.restore();
    }
  }
  function beacon(ctx,t,time) {
    const lv=t.level, stun=t.stun>0, low=isLow(t);
    const ch=stun?0:Math.max(0,Math.min(1,t.charge||0)), fl=stun?0:Math.max(0,Math.min(1,(t.flash||0)/0.2));
    const phase=stun?0:(t.ringAngle||0), aim=Number.isFinite(t.aim)?t.aim:-Math.PI/2;
    const color=lv>=3&&t.spec==='lens'?'#a8edff':lv>=3&&t.spec==='shutter'?'#bce6e0':C.ether;
    machineBase(ctx,42);
    // Pedestal, contraventamentos, cabos e transmissão articulada.
    for(const s of [-1,1]) {
      pipe(ctx,s*13,-7,s*5,-35,s*19,-27);
      ctx.strokeStyle=C.ironD; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(s*16,-9); ctx.lineTo(s*6,-34); ctx.stroke();
      ctx.strokeStyle=C.steel; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(s*16,-9); ctx.lineTo(s*6,-34); ctx.stroke();
      rivet(ctx,s*15,-10); rivet(ctx,s*7,-32);
    }
    fillRR(ctx,-7,-45,14,35,3,metal(ctx,-7,14,C.ironD,C.steel),'#22292a');
    for(const y of [-36,-23,-13]) fillRR(ctx,-9,y,18,3.5,1,C.brass,'#4a3010');
    fillRR(ctx,-3,-33,6,13,2,'#2d515e','#182a2d'); fillRR(ctx,-1.2,-32,2.4,11,1,stun?'#52666a':color);
    dial(ctx,0,-12,3.4,Math.min(1,ch+fl));
    gear(ctx,-10,-39,5,9,phase,C.brassL,'#4a3010'); gear(ctx,10,-39,5,9,-phase,C.brass,'#4a3010');
    if(lv>=2) for(const s of [-1,1]) fillRR(ctx,s*10-2,-31,4,12,1,C.copper,'#4a3010');
    if(lv>=4) fillRR(ctx,-10,-5,20,2,1,C.gold);
    // Centro da lente em x=20, alinhado a beaconLens() em towers.js.
    ctx.save(); ctx.translate(0,-48); ctx.rotate(aim);
    if(Math.cos(aim)<0) ctx.scale(1,-1);
    fillRR(ctx,-15,-8,25,16,4,metal(ctx,-15,25,C.ironD,C.iron),'#182021');
    fillRR(ctx,-17,-5,7,10,2,C.copperD,'#39271d');
    for(const y of [-5,5]) {
      fillRR(ctx,-9,y-1,15,2,1,C.brassL,'#4a3010');
      for(const x of [-9,2]) rivet(ctx,x,y,0.9);
    }
    fillRR(ctx,-7,-3.2,10,6.4,2,'#183640','#16282b');
    fillRR(ctx,-6,-2.2,Math.max(1,8*(0.15+ch*0.85)),4.4,1,stun?'#4d6266':color);
    fillRR(ctx,8,-10,8,20,3,metal(ctx,8,8,C.brassD,C.brassL),'#432b16');
    fillRR(ctx,13,-11,5,22,2,C.brass,'#422a13');
    ell(ctx,18,0,3.5,9.3,'#1a343f'); ell(ctx,19,0,2.5,7.6,stun?'#52666a':color); ell(ctx,19.4,-2,1,3,'#e4fbff');
    if(lv>=3&&t.spec==='lens') {
      ell(ctx,18.6,0,3,9.2,'rgba(145,226,255,0.45)');
      ctx.strokeStyle=C.brassL; ctx.lineWidth=1.2; ctx.beginPath(); ctx.ellipse(18,0,3.7,10,0,0,TAU); ctx.stroke();
    } else if(lv>=3&&t.spec==='shutter') {
      const opening=2.2+ch*2.3+fl*2.5;
      for(const s of [-1,1]) fillRR(ctx,16,s*opening-(s<0?3:0),4,3,1,C.iron,'#1a2023');
    } else if(lv>=3) { rivet(ctx,10,-8); rivet(ctx,10,8); }
    if(!stun) {
      const strength=Math.min(1,0.25+ch*0.55+fl*0.75);
      if(!low) {
        const r=12+ch*5+fl*8, rg=ctx.createRadialGradient(20,0,1,20,0,r);
        rg.addColorStop(0,'rgba(160,230,255,'+strength+')'); rg.addColorStop(1,'rgba(95,208,255,0)');
        circ(ctx,20,0,r,rg);
      }
      ctx.save(); ctx.globalAlpha*=strength; ell(ctx,20,0,1.5+fl*2,3+ch*2+fl*3,'#eafcff'); ctx.restore();
      if(fl>0) { ctx.save(); ctx.globalAlpha*=fl; burst(ctx,20,0,4+fl*5,color,'#fff'); ctx.restore(); }
    }
    ctx.restore();
  }
  // Estruturas locais em coordenadas do campo. A mesma montagem atende aos retratos e à arena.
  const inks={alchemy:'#b4ed77',automata:'#ffd479',ice:'#9befff',sky:'#ffbd68',scope:'#6ce6cc',repair:'#ff8c55',aether:'#b4a4ff'};
  function assembly(c,t,tm){
    const h=inks[t.type],spin=(t.stun>0?0:t.ringAngle||0),lift=(t.kick||0)*3;
    const box=(x,y,w,v,color=C.brass)=>fillRR(c,x,y,w,v,2,metal(c,x,w,C.ironD,color),'#181e20');
    const wheel=(x,y,r,a)=>gear(c,x,y,r,11,a,C.brass,'#442e16',C.ironD);
    function line(x,y,a,b,col=C.brassL,w=1.6){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=col;c.lineWidth=w;c.stroke();}
    function jewel(x,y,r){circ(c,x,y,r+2,C.ironD);circ(c,x,y,r+.7,C.brassL);circ(c,x,y,r,h);circ(c,x-1,y-1,r*.52,'#fffceb');}
    function crystal(x,y,n,angle){
      c.save();c.translate(x,y);c.rotate(angle);
      c.beginPath();c.moveTo(0,-n);c.lineTo(6,0);c.lineTo(0,8);c.lineTo(-6,0);c.closePath();
      c.fillStyle=h;c.fill();c.strokeStyle='#223a46';c.stroke();line(0,-n+2,0,5,'white',1.7);
      line(1,-n+7,4,0,'#39738e',1.8);c.restore();
    }
    machineBase(c,48);
    box(-17,-19,34,9,C.copper);box(-14,-24,28,6,C.steel);
    switch(t.type){
     case 'alchemy':
      for(const d of [-1,1]){
        pipe(c,0,-42,17*d,-30,18*d,-55);
        box(14*d-6,-44,12,29,C.brass);box(14*d-4.5,-39,9,19,h);
        for(let i=0;i<3;i++)circ(c,14*d+Math.sin(i*4),-22-((tm*6+i*6)%15),1.25,'#e9ffbc');
        box(14*d-4,-49,8,6,C.copper);
      }
      box(-6,-53,12,32,C.steel);box(-10,-57+lift,20,8,C.copper);
      ell(c,0,-56+lift,8,2,h);dial(c,0,-30,7,.5+.35*Math.sin(spin));break;
     case 'automata':
      box(-21,-39,42,24);box(-23,-44,46,7,C.copper);
      fillRR(c,-14,-35,28,19,2,'#142329');
      for(let i=0;i<4;i++)box(-13,-35+i*3,26,3,C.steel);
      for(const d of [-1,1]){jewel(17*d,-33,2);wheel(18*d,-16,6,d*spin);}
      box(-7,-51,14,8);jewel(0,-50,3);
      if(!t.unit){box(-8,-25,16,10);jewel(0,-21,2);line(-9,-17,-12,-12);line(9,-17,12,-12);}break;
     case 'ice':
      for(const d of [-1,1]){
        pipe(c,d*10,-15,d*17,-37,d*31,-26);
        crystal(d*13,-34-lift,17,d*.36);box(d*13-6,-31,12,10,C.steel);
      }
      crystal(0,-42-lift,21,0);box(-8,-39,16,21,C.steel);
      for(let j=0;j<4;j++)box(-11,-37+5*j,22,3,j%2?C.brass:h);break;
     case 'sky':
      box(-6,-49,12,27,C.steel);
      for(const d of [-1,1]){
        line(d*4,-26,d*23,-49,C.ironD,7);line(d*4,-26,d*23,-49,C.brassL,3);
        line(d*23,-49,d*18,-59,C.copper,4);jewel(d*18,-59,3);
        line(d*18,-59,0,-45,h,1);
      }
      c.save();c.translate(0,-45);c.rotate(.32*Math.sin(spin));
      box(-12,-4,24,8);jewel(0,0,5);c.restore();wheel(0,-20,8,spin);break;
     case 'scope':
      line(-15,-13,0,-44,C.brass,5);line(15,-13,0,-44,C.brass,5);box(-4,-48,8,31,C.copper);
      c.save();c.translate(0,-41);c.rotate(t.aim||0);
      box(-16,-6,34,12);box(8,-8,13,16,C.copper);box(19,-10,6,20);ell(c,25,0,2.5,8,h);
      box(-21,-4,7,8,C.steel);wheel(0,0,8,spin);c.restore();dial(c,0,-21,6,.65);break;
     case 'repair':
      box(-18,-51,11,36,C.copper);line(-14,-48,10,-56,C.steel,2);
      line(-14,-31,11,-47,C.brass,3);box(-21,-54,45,7);wheel(-12,-50,7,-spin);
      line(17,-47,17,-31+lift,C.ironD,3);box(13,-35+lift,8,6,C.steel);
      c.strokeStyle=C.brassL;c.lineWidth=2;c.beginPath();c.arc(17,-26+lift,4,-1.6,2.7);c.stroke();
      box(-11,-31,21,17,C.copper);line(0,-28,0,-17,'#fff7ce',3);line(-5,-22,5,-22,'#fff7ce',3);break;
     case 'aether':
      for(const d of [-1,1]){pipe(c,d*7,-16,d*15,-50,d*32,-48);jewel(d*15,-51,3);}
      crystal(0,-39+Math.sin(spin)*2,17,0);
      for(let i=0;i<2;i++){c.beginPath();c.ellipse(0,-40,19,6,(i?1:-1)*.5+Math.sin(spin)*.16,0,TAU);c.strokeStyle=i?h:C.brassL;c.lineWidth=1.7;c.stroke();}
      box(-11,-26,22,7);jewel(0,-16,4);
    }
    if(t.level>=2)for(const d of [-1,1]){box(d*20-3,-24,6,14,C.copper);rivet(c,20*d,-21);}
    if(t.flash>0)burst(c,0,-40,11*t.flash/.22,h,'#ffffff00');
  }
  // A silhueta comunica o ramo mesmo quando o jogador não distingue as cores.
  function signature(c,t,tm,h){
    const p=t.stun>0?0:tm*(t.ability?6:2.5),v=Math.sin(p),gold=C.brassL,dark='#1a2730';
    function line(x,y,X,Y,color=gold,w=2){
      c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineWidth=w;c.strokeStyle=color;c.stroke();
    }
    function gem(x,y,r,color=h){
      circ(c,x,y,r+2,dark);circ(c,x,y,r+1,gold);circ(c,x,y,r,color);circ(c,x-r*.25,y-r*.25,r*.35,'#fff');
    }
    function ring(x,y,r,b,angle,color=h){
      c.beginPath();c.ellipse(x,y,r,b,angle,0,TAU);c.lineWidth=1.6;c.strokeStyle=color;c.stroke();
    }
    function spike(x,y,s,col=h){
      c.beginPath();c.moveTo(x-5,y);c.lineTo(x,y-s);c.lineTo(x+5,y);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=dark;c.lineWidth=1;c.stroke();line(x,y-2,x,y-s*.72,'#fff',1.3);
    }
    const rim=(x,y,r,angle)=>{gear(c,x,y,r,12,angle,C.brass,dark);circ(c,x,y,r*.62,C.ironD);gem(x,y,r*.28);};
    const bar=(x,y,w,b,col)=>fillRR(c,x,y,w,b,2,col,dark);
    const pair=[-1,1];
    switch(t.spec){
      case 'pierce':
        c.save();c.translate(0,-33);c.rotate(t.aim||0);bar(7-(t.kick||0)*4,-5,26,8,C.steel);
        line(10,-2,31,-2,h,2);bar(27,-7,4,12,gold);c.restore();break;
      case 'turbo':
        rim(-15,-35,14,p*2);for(let j=0;j<3;j++)line(-24+j*5,-44,-30+j*6,-52-v*2,gold,3);break;
      case 'intercept':
        for(const d of pair)for(let i=0;i<3;i++)line(d*14,-31-i*4,d*(27+i*2),-34-i*7-v*2,h,2.6);break;
      case 'wide':
        for(const d of pair)ring(0,-24,25+d*(3+v*2),10+d*2,0,d>0?h:gold);break;
      case 'fire':
        bar(-16,-36,32,20,C.copperD);
        for(let i=-2;i<=2;i++)bar(i*5-2,-32,4,13,i%2?'#ff813c':'#ffda66');
        for(let i=-1;i<=1;i++)spike(i*8,-34,9+4*Math.sin(p*2+i),'#ff802e');break;
      case 'quake':
        for(const d of pair){const x=d*22,y=-36+v*3*d;bar(x-5,y-3,10,16,C.brass);bar(x-8,y+11,16,4,C.steel);gem(x,y,3);}break;
      case 'chain':
        for(const d of pair){line(d*14,-25,d*19,-56,C.steel,3);gem(d*19,-55,4,'#a3ebff');line(d*19,-55,d*12,-50+v*4,h);line(d*12,-50+v*4,0,-55,'#fff');}break;
      case 'static':
        for(const d of pair)ring(0,-40,25,7,d*(.55+.24*v));break;
      case 'surge':
        ring(0,-51,14+v,14+v,0);for(let i=0;i<3;i++)gem(18*Math.cos(p+i*TAU/3),-47+16*Math.sin(p+i*TAU/3),2.8);break;
      case 'ballast':
        for(let i=-1;i<=1;i++){bar(10*i-4,-54+2*v,8,20,C.copper);bar(i*10-5,-57+2*v,10,5,gold);}break;
      case 'push':
        for(const d of pair){const y=-57+d*v*6;bar(d*21-3,y,6,26,C.steel);bar(d*21-7,y-2,14,7,C.copper);}break;
      case 'mist':
        for(const d of pair){pipe(c,d*16,-30,d*20,-53,d*24,-38);for(let i=0;i<3;i++)circ(c,d*(19+Math.sin(i+p)*3),-53-i*5+v*2,3-i*.55,'#b0efff');}break;
      case 'detect':
        ring(0,-39,24,22,0);line(0,-39,22*Math.cos(p),-39+21*Math.sin(p),'#bffcff',2);break;
      case 'analyze':
        for(const d of pair){const x=d*(14+v*3);gem(x,-37,6);line(x,-37,0,-51,h,1.5);line(x,-37,0,-25,h,1.5);}break;
      case 'relay':
        for(const d of pair){line(d*21,-25,d*21,-61);line(d*21,-57,d*32,-54+v*2,h,6);gem(d*21,-61,2);}break;
      case 'acid':
        for(const d of pair){bar(d*20-5,-48,10,24,C.copper);line(d*18,-45,d*24,-31+v*3,'#c7ff76',3);}break;
      case 'poison':
        for(let i=-1;i<=1;i++)spike(i*9,-49,(i?10:18)+v*2,'#a7eb59');break;
      case 'bath':
        ring(0,-43,27,9,.1,gold);for(const d of pair)gem(d*27*Math.cos(p),-43+d*8*Math.sin(p),3,'#ccff86');break;
      case 'block':
        for(const d of pair){bar(d*19-8,-34,16,20,C.steel);bar(d*19-6,-30,12,5,dark);circ(c,d*19+v*3,-28,2,h);}break;
      case 'patrol':
        bar(-20,-49,40,6,C.iron);gem(v*15,-46,4);break;
      case 'drone':
        for(const d of pair){const x=19*d,y=-48+4*d*v;line(x,y,x,y-9);line(x-9,y-9,x+9,y-9,h);gem(x,y,5);}break;
      case 'frost':
        for(let i=0;i<3;i++)line(-13*Math.cos(i*1.05+p*.2),-38-13*Math.sin(i*1.05+p*.2),13*Math.cos(i*1.05+p*.2),-38+13*Math.sin(i*1.05+p*.2),'#d8faff',2);break;
      case 'floor':
        for(let i=0;i<3;i++)ring(0,-25+i*5,19+i*4,5,0,'#a6e8ff');break;
      case 'break':
        for(const d of pair)spike(d*19,-24,33+3*v,'#89d3ff');spike(0,-21,22,'#d9faff');break;
      case 'watch':
        for(let j=0;j<4;j++)line(0,-44,18*Math.cos(p+j*1.57),-44+18*Math.sin(p+j*1.57),gold,4);gem(0,-44,5);break;
      case 'net':
        for(const d of pair){line(d*21,-59,0,-54+4*v);line(d*21,-59,d*21,-32,C.steel,3);gem(d*21,-59,3);}break;
      case 'echo':
        for(const d of pair)for(let j=0;j<3;j++)ring(d*(16+j*5),-35,3,7+j*3+v,0,j%2?h:gold);break;
      case 'star':
        ring(0,-41,21,21,0);for(let i=0;i<9;i++)circ(c,21*Math.cos(p*.2+i*.4),-41+21*Math.sin(p*.2+i*.4),2,gold);break;
      case 'atlas':
        ring(0,-22,23,7,0);for(const d of pair)line(-d*15,-22+v*6,d*15,-22-v*6,gold,3);gem(0,-22,4);break;
      case 'crack':
        for(let i=0;i<3;i++)gem(10*Math.cos(p*.25+i*2.094),-39+10*Math.sin(p*.25+i*2.094),5);break;
      case 'fix':
        line(-14,-42,15,-61+v*3,gold,4);line(15,-61+v*3,24,-42,C.steel,2);bar(18,-44,12,9,'#bd5941');break;
      case 'salvage':
        bar(-21,-29,42,11,C.iron);for(let j=0;j<4;j++)rim(-15+j*10,-24,5,p);break;
      case 'steam':
        for(const d of pair){bar(d*20-4,-50,8,26,C.copper);rim(d*20,-46,8,d*p);}break;
      case 'contagion':
        for(let i=0;i<6;i++)gem(23*Math.cos(i*1.047-p),-39+20*Math.sin(i*1.047-p),2.4,'#c299ff');break;
      case 'stabilize':
        for(let i=0;i<3;i++)ring(0,-45+i*8,22,5+v*1.5,0);break;
      case 'prism':
        for(let i=-1;i<=1;i++)spike(i*(11+v*3),-27,i?24:36,i?h:'#fff4fb');break;
    }
  }
  function trim(c,t,tm){
    const i=Object.keys(SB.Forge.book[t.type].paths).indexOf(t.spec);
    if(i<0)return;
    const color=['#ffb458','#79e6ff','#e3adff'][i],a=t.ringAngle||t.spinAngle||0;
    for(const d of [-1,1]){
      c.save();c.scale(d,1);
      if(i===0){
        fillRR(c,17,-29,9,21,2,metal(c,17,9,C.copperD,C.copper),'#34200b');
        for(let q=0;q<3;q++)fillRR(c,16,-28+q*5,11,2,1,C.brassL);
        ell(c,21,-29,5,2,color);
      }else if(i===1){
        pipe(c,12,-10,24,-27,35,-17);
        gear(c,22,-20,8,10,a*d,C.steel,C.ironD,color);
      }else{
        c.fillStyle=C.brass;c.strokeStyle='#3b291c';c.lineWidth=1.3;
        c.beginPath();c.moveTo(13,-12);c.lineTo(30,-35);c.lineTo(27,-17);c.closePath();c.fill();c.stroke();
        for(let j=0;j<3;j++)circ(c,21+j*3,-16-j*5,1.6,color);
      }
      if(t.level>=4){fillRR(c,22,-14,8,15,2,C.copperD,C.ironD);rivet(c,26,-10);}
      if(t.level===5){
        const h=-37-i*5+Math.sin(a)*1.5;
        pipe(c,26,-12,27,h,33,-25);circ(c,27,h,4,C.brassL);circ(c,27,h,2.8,color);
        if(t.ability>0)burst(c,27,h,8+Math.sin(tm*8)*2,color,'#fff0');
      }
      c.restore();
    }
    if(t.level===5){signature(c,t,tm,color);fillRR(c,-17,-10,34,7,2,C.ironD,C.brassL);for(let n=-2;n<=2;n++)circ(c,n*6,-7,1.6,color);}
  }
  if(SB.Forge){
    SB.Forge.field=(c,g,low)=>{
      if(!g.modern)return;
      c.save();
      if(g.map.region){
        const hue=['','#20799433','#92bbde25','#96427635'][g.map.region];
        c.fillStyle=hue;c.fillRect(-400,-400,1760,1200);
        if(!low){
          for(let i=0;i<38;i++){
            const x=(i*113+g.time*16)%1070-50,y=(i*77+500-g.time*11%500)%500;
            if(g.map.region===1)ell(c,x,400+y*.08,6,1,'#77eafa70');
            else if(g.map.region===2)ell(c,x,y,8,.75,'#f4fcff75',-.15);
            else circ(c,x,y,1.5,'#b783ffb0');
          }
        }
      }
      for(const z of g.zones){
        const h={burn:'#ff8b34',acid:'#afff54',ice:'#94edff',wet:'#6abaff'}[z.kind];
        ell(c,z.x,z.y,z.r,z.r*.48,h+'42');c.strokeStyle=h;c.lineWidth=1;c.stroke();
      }
      for(const a of g.towers)if(a.type==='repair'||a.spec==='relay'||a.spec==='stabilize')
        for(const b of g.towers)if(b!==a&&SB.Forge.dist(a,b)<a.stats.range){
          c.strokeStyle=a.type==='repair'?'#ffbe64aa':'#5adfffa0';c.lineWidth=2;c.setLineDash([5,4]);c.lineDashOffset=-g.time*8;
          c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();
        }
      c.restore();
    };
    SB.Forge.signals=(c,g,low)=>{
      if(!g.modern)return;
      c.save();
      if(SB.UI?.plan)for(const slot of g.map.slots){
        const x=slot.x,y=slot.y+14;
        fillRR(c,x-12,y-7,24,15,3,'#102433','#e3aa52');
        c.textAlign='center';c.fillStyle='#ffedba';c.font='bold 12px sans-serif';
        c.fillText('P'+(slot.id+1),x,y+5);
      }
      for(const t of g.towers){
        if(t.link&&t.flash>0){
          c.globalAlpha=Math.min(1,t.flash*6);c.strokeStyle=inks[t.type];c.lineWidth=2.3;
          c.beginPath();c.moveTo(t.x+(t.type==='scope'?Math.cos(t.aim)*25:0),t.y-41+(t.type==='scope'?Math.sin(t.aim)*25:0));
          c.lineTo(t.link.x,t.link.y);c.stroke();c.globalAlpha=1;
        }
        if(t.unit&&t.unit.until>g.time){
          const x=t.unit.x,y=t.unit.y+5;
          for(const d of [-1,1]){circ(c,x+d*5,y+3,3,'#232629');rivet(c,x+d*5,y+3);}
          fillRR(c,x-8,y-8,16,10,3,C.brass,'#17171c');circ(c,x,y-4,3,C.ironD);circ(c,x,y-4,2,C.ether);
        }
        const n=t.fault||t.work||t.rest;
        if(n>0){
          fillRR(c,t.x-17,t.y-72,34,15,3,'#16222c','#f7bb66');c.textAlign='center';c.fillStyle='#fff2b5';c.font='bold 11px sans-serif';
          c.fillText((t.fault?'! ':t.rest?'~ ':'+ ')+Math.ceil(n)+'s',t.x,t.y-61);
          if(!low){const x=t.x+24,y=t.y-5;fillRR(c,x-3,y-9,7,10,2,C.copper);circ(c,x,y-11,4,C.brassL);circ(c,x-2,y-11,1,C.ironD);circ(c,x-6,y-8+Math.sin(g.time*15)*3,2,C.steel);}
        }
        if(t.hot>0||t.fuel<99){
          fillRR(c,t.x-17,t.y+9,34,4,2,'#1a1d25');c.fillStyle=t.hot?'#ff894e':C.ether;c.fillRect(t.x-16,t.y+10,.32*(t.hot||t.fuel),2);
        }
      }
      for(const e of g.enemies){
        const a=e.affliction;if(!a)continue;
        const x=e.x,y=e.y-e.r-15;
        if(e.id===g.focus||g.towers.some(t=>t.focus===e.id)){c.strokeStyle='#ffca66';c.lineWidth=2;c.beginPath();c.arc(x,e.y,e.r+5,0,TAU);c.stroke();}
        let j=0;
        for(const [k,h] of statusColors)if(a[k]>0){circ(c,x-6+j*6,y,3.5,C.ironD);circ(c,x-6+j*6,y,2.4,h);j++;}
        if(a.freeze)ell(c,x,e.y,e.r,e.r*1.25,'#7bdcff75');
      }
      c.restore();
    };
  }
  const statusColors=Object.entries({wet:'#748fff',electric:'#ffff69',ether:'#d872ff',poison:'#bada38',bleed:'#ff6766',corrosion:'#fcad5e',root:'#f3eace',freeze:'#74edff',chill:'#71cdee',stun:'#fff',confused:'#ebaae9',silence:'#ddcadb'});

  const TOWER_DRAW = { gatling, cannon, tesla, condenser, beacon };

  function drawTower(ctx, t, time) {
    ctx.save(); ctx.translate(t.x, t.y);
    if (t.vib > 0) ctx.translate(Math.sin(time * 90) * t.vib * 1.1, Math.cos(time * 71) * t.vib * 0.8); // vibração do coice
    if (t.level >= 4) { ell(ctx, 0, 2, 30 + Math.sin(time * 3) * 2, 7, 'rgba(242,193,78,0.28)'); }
    if (t.stun > 0) ctx.globalAlpha = 0.72;
    (TOWER_DRAW[t.type]||assembly)(ctx,t,time);
    if(SB.Forge&&t.spec&&(t.game?.modern||!t.game))trim(ctx,t,time);
    ctx.globalAlpha = 1;
    for (let i = 0; i < t.level; i++) circ(ctx, -((t.level - 1) * 4) + i * 8, 5.5, 2.1, t.level >= 4 ? '#ffe28a' : C.gold);
    if (t.stun > 0) {
      for (let k = 0; k < 3; k++) {
        const a = time * 5 + k * 2.1; ctx.fillStyle = '#ffe28a';
        ctx.beginPath(); ctx.arc(Math.cos(a) * 14, -66 + Math.sin(a) * 4, 2.4, 0, TAU); ctx.fill();
      }
    }
    ctx.restore();
  }
  /** ícone da torre para os botões (canvas pequeno) */
  function towerIcon(ctx, type, size, level,spec=null,time=1) {
    ctx.clearRect(0, 0, size, size);
    ctx.save();
    const s = (size / 78);
    ctx.translate(size / 2, size * 0.9); ctx.scale(s, s);
    drawTower(ctx, { x: 0, y: 0, type, level: level || 1, spec, aim: -0.5, recoil: 0, flash: 0, shots: 0, stun: 0,ringAngle:time,spinAngle:time }, time);
    ctx.restore();
  }

  /* ---------------- INIMIGOS ---------------- */
  function crawler(ctx, e) {
    const w = e.walk;
    ctx.strokeStyle = '#3a1410'; ctx.lineWidth = 2;
    for (let pass = 0; pass < 2; pass++) {
      ctx.strokeStyle = pass ? '#5a2218' : '#2e0f0b';
      for (let i = 0; i < 3; i++) {
        const ph = w + i * 2.1 + pass * Math.PI, lx = -6 + i * 6;
        ctx.beginPath(); ctx.moveTo(lx, 3);
        ctx.lineTo(lx + Math.sin(ph) * 3 - 2, 8); ctx.lineTo(lx + Math.sin(ph) * 6 - 3, 11 - Math.max(0, Math.cos(ph)) * 3); ctx.stroke();
      }
    }
    ctx.fillStyle = '#3a1410';
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-7 + k * 5, -6); ctx.lineTo(-5 + k * 5, -11); ctx.lineTo(-3 + k * 5, -6); ctx.fill(); }
    ell(ctx, 0, 0, 12.5, 7.5, '#7a2e24'); ell(ctx, -2, -2.5, 8.5, 3.6, '#a33f30');
    ctx.strokeStyle = '#4a1a14'; ctx.lineWidth = 1;
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-6 + k * 5, -6.5); ctx.lineTo(-6 + k * 5, 6.5); ctx.stroke(); }
    for(let k=0;k<3;k++){ell(ctx,-7+k*5,-3,2.3,1.5,'#c06548');circ(ctx,-7+k*5,3,1.1,'#492018');}
    ell(ctx, 11, -0.5, 5.6, 5, '#8c3a2b');
    circ(ctx, 13.5, -2.2, 1.7, '#ffcf4a'); circ(ctx, 14, 1.3, 1.3, '#ffcf4a');
    ctx.strokeStyle = '#2e0f0b'; ctx.lineWidth = 1.4;
    const jaw=Math.sin(w*1.8)*1.1;
    ctx.beginPath(); ctx.moveTo(16, 2.5); ctx.lineTo(19, 5+jaw); ctx.moveTo(16, 3.4); ctx.lineTo(17.5, 7-jaw); ctx.stroke();
  }
  function armored(ctx, e) {
    const w = e.walk;
    ctx.lineWidth = 3.2;
    for (let pass = 0; pass < 2; pass++) {
      ctx.strokeStyle = pass ? '#3a3026' : '#1d1813';
      for (let i = 0; i < 4; i++) {
        const ph = w * 0.8 + i * 1.7 + pass * Math.PI, lx = -11 + i * 7;
        ctx.beginPath(); ctx.moveTo(lx, 5); ctx.lineTo(lx + Math.sin(ph) * 3, 11); ctx.lineTo(lx + Math.sin(ph) * 5 - 2, 15 - Math.max(0, Math.cos(ph)) * 3); ctx.stroke();
      }
    }
    ell(ctx, 0, 0, 18, 11.5, '#43382f');
    for (let k = 0; k < 3; k++) {
      fillRR(ctx, -14 + k * 9.5, -11.5 + Math.abs(k - 1) * 1.8, 9, 17, 3.5, k === 1 ? '#9a8458' : '#85704a', '#3e301c');
      fillRR(ctx,-13+k*9.5,-9+Math.abs(k-1)*1.8,6,2,1,'#c1a975');
      rivet(ctx, -11 + k * 9.5, -6, 1.1); rivet(ctx, -11 + k * 9.5, 1, 1.1);
    }
    ctx.strokeStyle = '#ff7a2a'; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(-5, -11); ctx.lineTo(-5, 6); ctx.moveTo(4.5, -11); ctx.lineTo(4.5, 6); ctx.stroke();
    ell(ctx, 17, 2, 6.5, 5.4, '#2f2822'); circ(ctx, 20, 0.5, 1.7, '#ff5a2a');
    ctx.fillStyle = '#6a5a40'; ctx.beginPath(); ctx.moveTo(19, -3); ctx.lineTo(26, -6); ctx.lineTo(23, 0); ctx.fill();
  }
  function wasp(ctx, e) {
    const fl = Math.sin(e.anim * 45);
    ctx.fillStyle = 'rgba(190,225,240,0.5)';
    ell(ctx, -1, -8 - fl * 2, 8, 3.2 + fl * 1.4, 'rgba(190,225,240,0.55)', -0.35);
    ell(ctx, 3, -7 + fl * 2, 7, 2.6 - fl * 1.2, 'rgba(210,240,250,0.45)', 0.3);
    ell(ctx, -6, 0, 9, 5, '#d9a21b');
    ctx.fillStyle = '#2a1d08';
    for (let k = 0; k < 3; k++) ctx.fillRect(-11 + k * 4.5, -4.6 + Math.abs(k - 1) * 0.6, 2.2, 9.2 - Math.abs(k - 1) * 1.2);
    ctx.beginPath(); ctx.moveTo(-14, -1.5); ctx.lineTo(-20, 0); ctx.lineTo(-14, 1.5); ctx.fillStyle = '#ff7a2a'; ctx.fill();
    ell(ctx, 3, 0, 4.4, 4, '#3a2a10'); ell(ctx, 8, -0.5, 3.8, 3.6, '#c88f16');
    ell(ctx,-7,-2.7,4,1.1,'#f0c75d');
    ctx.strokeStyle='rgba(218,242,247,0.55)';ctx.lineWidth=0.7;ctx.beginPath();ctx.moveTo(2,-4);ctx.lineTo(-7,-10-fl*2);ctx.moveTo(4,-4);ctx.lineTo(9,-9+fl*2);ctx.stroke();
    circ(ctx, 9.5, -1.5, 1.5, '#ff3a2a');
    ctx.strokeStyle = '#2a1d08'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, 3); ctx.lineTo(-1, 7); ctx.moveTo(4, 3.5); ctx.lineTo(5, 7); ctx.stroke();
  }
  function boss(ctx, e) {
    const w = e.walk * 0.55, t = e.anim;
    const legs = [[-26, 0], [-8, 1], [12, 0], [30, 1]];
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < 4; i++) {
        if ((i % 2) !== pass) continue;
        const hx = legs[i][0], ph = w + i * Math.PI + (pass ? 0 : 0.3);
        const fx = hx + Math.sin(ph) * 11, fy = 37 - Math.max(0, Math.cos(ph)) * 11;
        const kx = hx + 11 + Math.sin(ph) * 4, ky = 16;
        ctx.strokeStyle = pass ? '#262b2e' : '#171b1d'; ctx.lineWidth = 7; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(hx, 4); ctx.lineTo(kx, ky); ctx.lineTo(fx, fy); ctx.stroke();
        circ(ctx, kx, ky, 4.4, C.brassD); circ(ctx, hx, 4, 5, C.brass);
        fillRR(ctx, fx - 7, fy - 2, 14, 5, 2, '#2f3639', '#000');
      }
    }
    // chaminés
    for (const cx of [-26, -14]) {
      fillRR(ctx, cx - 4, -58, 8, 26, 2, '#3a4246', '#000'); fillRR(ctx, cx - 6, -61, 12, 5, 2, C.brassD);
    }
    for(let i=0;i<3;i++){const p=(t*0.6+i/3)%1;ell(ctx,-26-p*8,-62-p*13,3+p*3,2+p*2,'rgba(127,143,145,'+((1-p)*0.26)+')');}
    // casco
    ctx.beginPath(); ctx.moveTo(-42, -4); ctx.lineTo(-44, -26); ctx.lineTo(-30, -36); ctx.lineTo(24, -36); ctx.lineTo(40, -22); ctx.lineTo(42, -2); ctx.lineTo(30, 10); ctx.lineTo(-34, 10); ctx.closePath();
    const g = ctx.createLinearGradient(0, -36, 0, 10); g.addColorStop(0, '#59646a'); g.addColorStop(0.5, '#3d474c'); g.addColorStop(1, '#262d31');
    ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#0b0e0f'; ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = C.brass; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-40, -10); ctx.lineTo(38, -10); ctx.stroke();
    for (let i = 0; i < 8; i++) { rivet(ctx, -34 + i * 10, -16, 1.5); rivet(ctx, -34 + i * 10, 1, 1.5); }
    gear(ctx, -12, -22, 15, 12, t * 1.1, C.copper, '#4a210e'); gear(ctx, 12, -20, 10, 9, -t * 1.6 + 0.3, C.brassL, '#5a3c14');
    // caldeira com brilho
    ell(ctx, -26, -8, 9, 9, '#2a2f32'); circ(ctx, -26, -8, 6, 'rgba(255,120,40,' + (0.55 + 0.3 * Math.sin(t * 5)) + ')');
    // triturador frontal
    fillRR(ctx, 30, -26, 20, 34, 5, '#2a3034', '#000');
    gear(ctx, 42, -12, 11, 9, t * 6, '#9aa8ac', '#2a3034'); gear(ctx, 42, 3, 10, 8, -t * 6, '#8a989c', '#2a3034');
    ctx.fillStyle = '#ff3a2a'; ctx.beginPath(); ctx.moveTo(24, -28); ctx.lineTo(36, -26); ctx.lineTo(24, -22); ctx.closePath(); ctx.fill();
    circ(ctx, 29, -26, 2.4, '#ffd0a0');
  }
  function sprinter(ctx,e) {
    crawler(ctx,e);
    const phase = (e.abilityTime || 0) % 4;
    const glow = e.slowT > 0 ? '#718e9d' : phase >= 3 ? '#fff3a1' : phase > 2.4 ? '#ffaf4e' : '#b79454';
    for (const x of [-9,-2,5]) fillRR(ctx,x,-13,3,9,1,glow,'#55492f');
    if(phase>=3 && !(e.slowT>0)){for(let i=0;i<3;i++)ell(ctx,-14-i*4,1+i,3,0.8,'rgba(255,188,78,'+(0.45-i*0.12)+')');}
  }
  function riveter(ctx,e) {
    armored(ctx,e);
    gear(ctx,-6,-9,8,7,e.anim*2,'#8bbb99','#395446');
    fillRR(ctx,3,-14,14,5,2,'#bccbb5','#384e41');
    const p=(e.abilityTime||0)/3;fillRR(ctx,5,-12,10,2,1,'#2c4038');
    fillRR(ctx,5,-12,Math.max(0.5,10*Math.min(1,p)),2,1,'#92e4a5');
  }
  function courier(ctx, e) {
    const fast = e.hp <= e.maxHp / 2 && !(e.slowT > 0);
    circ(ctx,0,3,11,C.ironD);
    gear(ctx,0,3,9,10,e.walk*.72,C.brass,C.copperD);
    circ(ctx,0,3,4,C.ironD); rivet(ctx,0,3,2);
    ctx.translate(0,Math.sin(e.walk)*.7);
    fillRR(ctx,-11,-12,21,12,3,C.copper,C.ironD);
    fillRR(ctx,-8,-10,13,8,1,'#ffe7a4',C.brassD);
    ctx.strokeStyle=C.copperD; ctx.beginPath();ctx.moveTo(-8,-10);ctx.lineTo(-2,-5);ctx.lineTo(5,-10);ctx.stroke();
    circ(ctx,-2,-6,2.2,C.red);
    fillRR(ctx,-10,-21,2,12,1,C.brassL);
    ctx.fillStyle=fast?'#ff9a36':C.red;
    ctx.beginPath();ctx.moveTo(-9,-21);ctx.lineTo(-22,-18+Math.sin(e.anim*15)*3);ctx.lineTo(-9,-14);ctx.fill();
    circ(ctx,11,-5,5,C.ironD);circ(ctx,11,-5,3.6,fast?'#fff9b8':'#f59422');
    if(fast) ell(ctx,-14,2,9,2,'#ffaa53');
  }
  function lantern(ctx,e) {
    const lit = !e.discharged;
    if (lit) ell(ctx,0,7,17,15,'rgba(72,223,255,.2)');
    for(const dir of [-1,1]) {
      fillRR(ctx,dir*12-6,1,12,3,1,C.brassD);
      ell(ctx,dir*17,2,2,8,C.brassL,e.anim*19*dir);
      circ(ctx,dir*17,2,2.5,C.copper);
    }
    ell(ctx,0,-6,12,12,C.brass);
    ell(ctx,0,-6,10.5,10.5,'#1e415e');
    ell(ctx,0,-6,6,11,C.brassL);
    ell(ctx,0,-6,4.5,11,'#285779');
    fillRR(ctx,-12,-9,24,2,1,C.brassL);
    fillRR(ctx,-7,2,14,12,3,C.brass,C.ironD);
    fillRR(ctx,-5,4,10,7,2,lit?'#55ecff':C.iron);
    if (lit) ell(ctx,0,7,2,3,'#fff');
    fillRR(ctx,-4,13,8,3,1,C.brassD);
  }
  function signalman(ctx,e) {
    const ringing = e.signalT > 5.3;
    fillRR(ctx,-37,6,74,22,10,C.ironD,C.brass);
    for (let x=-26; x<=26; x+=13) gear(ctx,x,17,7,8,e.walk,C.steel,C.iron);
    fillRR(ctx,-33,-9,68,18,4,C.copperD,C.ironD);
    fillRR(ctx,-34,4,68,4,2,C.brassL);
    for (const x of [-24,-11,2,15,28]) rivet(ctx,x,0);
    gear(ctx,-12,-12,18,14,e.walk*.3,C.brass,C.ironD);
    gear(ctx,3,-8,11,10,-e.walk*.45,C.copper,C.ironD);
    fillRR(ctx,-31,-32,6,20,2,C.iron,C.brass);
    fillRR(ctx,-34,-34,12,5,1,C.copperD,C.brassL);
    fillRR(ctx,10,-44,22,40,6,C.ironD,C.brassL);
    const active = e.signalT <= 2 ? 0 : ringing ? 2 : 1;
    for (const [i,color] of ['#ff4932','#ffd35f','#7dff94'].entries()) {
      const y=-36+i*12;
      circ(ctx,21,y,6,C.brassD);
      circ(ctx,21,y,5,i===active?color:'#202a30');
      if(i===active) { circ(ctx,21,y,9,color+'44'); rivet(ctx,20,y-2,2); }
    }
    ctx.save();ctx.translate(21,-55);ctx.rotate(ringing ? Math.sin(e.anim*26)*.5 : 0);
    circ(ctx,0,6,8,C.brass);fillRR(ctx,-11,9,22,4,2,C.gold,C.copperD);
    circ(ctx,0,14,2,C.brassL);rivet(ctx,-3,4,2);ctx.restore();
  }
  const ENEMY_DRAW = { courier, lantern, signalman, crawler, armored, wasp, boss, sprinter, riveter };

  function drawEnemy(ctx, e, alpha, scale = 1) {
    ctx.save();
    ctx.translate(e.x, e.y);
    if (scale !== 1) ctx.scale(scale, scale);
    if (alpha < 1) ctx.globalAlpha = alpha;
    let ang = e.ang;
    const c = Math.cos(ang);
    if (SB.ENEMIES[e.type].boss) { if (c < -0.1) ctx.scale(-1, 1); }
    else if (e.flying) { if (c < -0.1) ctx.scale(-1, 1); ctx.rotate((c < 0 ? -1 : 1) * Math.sin(ang * (c < 0 ? -1 : 1)) * 0.45); }
    else { if (c < -0.1) { ctx.scale(-1, 1); ang = Math.PI - ang; } ctx.rotate(ang); }
    ENEMY_DRAW[e.type](ctx, e);
    if (e.hasteT > 0) {
      ctx.strokeStyle='#ffe068'; ctx.lineWidth=2;
      for(const x of [-e.r-9,-e.r-4]) {
        ctx.beginPath();ctx.moveTo(x,-4);ctx.lineTo(x+3,0);ctx.lineTo(x,4);ctx.stroke();
      }
    }
    if (e.slowT > 0) ell(ctx, 0, 0, e.r * 1.05, e.r * 0.75, 'rgba(110,190,255,0.32)');
    if (e.markTime > 0) { ctx.strokeStyle='#ffda73'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(0,0,e.r+3,0,TAU); ctx.stroke(); }
    if (e.burnT > 0) {
      const f = Math.sin(e.anim * 25) * 2;
      ell(ctx, -3, -e.r * 0.7 + f, 4, 6, 'rgba(255,130,30,0.8)'); ell(ctx, 4, -e.r * 0.6 - f, 3, 5, 'rgba(255,220,80,0.8)');
    }
    if (e.hit > 0) ell(ctx, 0, 0, e.r * 1.05, e.r * 0.75, 'rgba(255,255,255,0.55)');
    ctx.restore();
  }
  function drawBar(ctx, e, selected, scale = 1) {
    const w = e.r * 2 * scale + 10, x = e.x - w / 2, y = e.y - (e.r + (e.flying ? 8 : 12)) * scale, f = e.hp / e.maxHp;
    ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(x - 1, y - 1, w + 2, 6);
    ctx.fillStyle = f > 0.55 ? '#6ed36e' : f > 0.25 ? '#f2c14e' : '#e0503a';
    ctx.fillRect(x, y, w * f, 4);
    if (selected) { ctx.strokeStyle = '#ffe28a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(e.x, e.y, e.r + 6, e.r * 0.8 + 5, 0, 0, TAU); ctx.stroke(); }
  }
  /** ícone de inimigo para a Coleção */
  function enemyIcon(ctx, type, size) {
    ctx.clearRect(0, 0, size, size);
    const def = SB.ENEMIES[type], s = (size * 0.8) / (def.r * 2 + (def.boss ? 50 : 22));
    ctx.save(); ctx.translate(size / 2, size / 2 + (def.boss ? 4 : 0)); ctx.scale(s, s);
    drawEnemy(ctx, { x: 0, y: 0, type, r: def.r, ang: 0, flying: def.flying, walk: 1, anim: 1, slowT: 0, burnT: 0, hit: 0 }, 1);
    ctx.restore();
  }

  SB.Sprites = { C, rr, fillRR, ell, circ, rivet, gear, burst, drawTower, towerIcon, drawEnemy, drawBar, enemyIcon };
})();
