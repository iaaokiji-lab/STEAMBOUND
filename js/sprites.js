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
  // Atlas opcionais: a arte procedural continua disponível se o PNG não carregar.
  const atlases = {};
  if (typeof Image !== 'undefined') {
    for (const name of ['gatling','cannon','tesla','enemies','platforms','ui','effects']) {
      const img = new Image();
      img.src = 'assets/sprites/' + name + '.png';
      atlases[name] = img;
    }
  }
  // Contrato da folha existente: células inteiras, sem distorção, com pivô estável.
  const ATLAS_GRID = { gatling: [4, 12], cannon: [8, 6], tesla: [8, 6], enemies: [10, 8] };
  function atlasFrame(ctx, name, x, y, w, h, dx, dy, dw, dh, anchorY = 1) {
    const img = atlases[name], grid = ATLAS_GRID[name];
    if (!img || !grid || !img.complete || !img.naturalWidth || !img.naturalHeight) return false;
    const [cols, rows] = grid;
    if (img.naturalWidth % cols || img.naturalHeight % rows) return false;
    if (![x, y, w, h, dx, dy, dw, dh, anchorY].every(Number.isFinite) ||
        w <= 0 || h <= 0 || dw <= 0 || dh <= 0 || anchorY < 0 || anchorY > 1) return false;
    const col = Math.round(x * cols), row = Math.round(y * rows);
    const cw = img.naturalWidth / cols, ch = img.naturalHeight / rows;
    if (Math.abs(x * cols - col) > 1e-8 || Math.abs(y * rows - row) > 1e-8 ||
        Math.abs(w * cols - 1) > 1e-8 || Math.abs(h * rows - 1) > 1e-8 ||
        col < 0 || col >= cols || row < 0 || row >= rows) return false;
    const scale = Math.min(dw / cw, dh / ch);
    const width = cw * scale, height = ch * scale;
    // Mantém o centro horizontal e o ponto de apoio original (torre: pé; inimigo: 70%).
    ctx.drawImage(img, col * cw, row * ch, cw, ch,
      dx + (dw - width) / 2, dy + (dh - height) * anchorY, width, height);
    return true;
  }
  function towerAtlas(ctx, t, time) {
    const row = t.level <= 2 ? t.level - 1 :
      (t.level === 4 ? 4 : 2) + (['turbo','fire','static'].includes(t.spec) ? 1 : 0);
    const fire = t.flash > 0, idle = Math.floor(time * 5) % 4;
    const col = fire ? 5 : t.kick > 0.15 ? 6 : t.type === 'tesla' && t.charge > 0.5 ? 4 : idle;
    ctx.save();
    if (t.type !== 'tesla' && Math.cos(t.aim) < 0) ctx.scale(-1, 1);
    const grid = ATLAS_GRID[t.type], sheet = atlases[t.type];
    const normalized = grid && sheet && sheet.naturalWidth === grid[0]*128 && sheet.naturalHeight === grid[1]*128;
    // Folhas normalizadas: base desenhada em y=115 da célula de 128 px.
    // Mantém a mira lógica e os efeitos existentes; arte de direção lateral é provisória.
    const size = t.type === 'tesla' ? 80 : 76;
    const left = normalized ? -size/2 : t.type === 'gatling' ? -66 : -34;
    const top = normalized ? 3-size*115/128 : t.type === 'gatling' ? -39 : -65;
    const width = normalized ? size : t.type === 'gatling' ? 132 : 68;
    const height = normalized ? size : t.type === 'gatling' ? 42 : 68;
    const ok = t.type === 'gatling'
      ? atlasFrame(ctx, t.type, (fire ? 2 : t.kick > 0.15 ? (normalized ? 0 : 3) : idle) / 4,
        (row * 2 + (fire || t.kick > 0.15 ? 1 : 0)) / 12, 1/4, 1/12, left, top, width, height)
      : atlasFrame(ctx, t.type, (t.type === 'tesla' && fire && !normalized ? 6 : col)/8, row/6, 1/8, 1/6, left, top, width, height);
    ctx.restore();
    return ok;
  }
  function enemyAtlas(ctx, e) {
    const ids = {crawler:0, armored:1, wasp:2, boss:3};
    const id = ids[e.type]; if (id === undefined) return false;
    const row = e.hit > 0 || e.slowT > 0 ? 2 : 1;
    const col = e.hit > 0 ? 1 : e.slowT > 0 ? 2 : Math.floor((e.flying ? e.anim * 12 : e.walk) % 5 + 5) % 5;
    const w = e.r * (e.type === 'boss' ? 3.1 : 3.2), h = w * 0.95;
    const sheet = atlases.enemies;
    if (sheet && sheet.naturalWidth === 1280 && sheet.naturalHeight === 1024) {
      const size = e.r * (e.type === 'boss' ? 3.7 : 4);
      const pivot = e.flying ? 88/128 : 115/128;
      const y = (e.flying ? 0 : e.r*0.55) - size*pivot;
      return atlasFrame(ctx,'enemies',(id%2)*0.5+col/10,Math.floor(id/2)*0.5+row/8,1/10,1/8,-size/2,y,size,size,pivot);
    }
    return atlasFrame(ctx,'enemies',(id%2)*0.5+col/10,Math.floor(id/2)*0.5+row/8,1/10,1/8,-w/2,-h*0.7,w,h,0.7);
  }

  const TOWER_DRAW = { gatling, cannon, tesla };

  function drawTower(ctx, t, time) {
    ctx.save(); ctx.translate(t.x, t.y);
    if (t.vib > 0) ctx.translate(Math.sin(time * 90) * t.vib * 1.1, Math.cos(time * 71) * t.vib * 0.8); // vibração do coice
    if (t.level >= 4) { ell(ctx, 0, 2, 30 + Math.sin(time * 3) * 2, 7, 'rgba(242,193,78,0.28)'); }
    if (t.stun > 0) ctx.globalAlpha = 0.72;
    if (!towerAtlas(ctx, t, time)) TOWER_DRAW[t.type](ctx, t, time);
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
  function towerIcon(ctx, type, size, level) {
    ctx.clearRect(0, 0, size, size);
    ctx.save();
    const s = (size / 78);
    ctx.translate(size / 2, size * 0.9); ctx.scale(s, s);
    drawTower(ctx, { x: 0, y: 0, type, level: level || 1, spec: null, aim: -0.5, recoil: 0, flash: 0, shots: 0, stun: 0 }, 1);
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
    ell(ctx, 11, -0.5, 5.6, 5, '#8c3a2b');
    circ(ctx, 13.5, -2.2, 1.7, '#ffcf4a'); circ(ctx, 14, 1.3, 1.3, '#ffcf4a');
    ctx.strokeStyle = '#2e0f0b'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(16, 2.5); ctx.lineTo(19, 5); ctx.moveTo(16, 3.4); ctx.lineTo(17.5, 7); ctx.stroke();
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
  const ENEMY_DRAW = { crawler, armored, wasp, boss };

  function drawEnemy(ctx, e, alpha) {
    ctx.save();
    ctx.translate(e.x, e.y);
    if (alpha < 1) ctx.globalAlpha = alpha;
    let ang = e.ang;
    const c = Math.cos(ang);
    if (e.type === 'boss') { if (c < -0.1) ctx.scale(-1, 1); }
    else if (e.flying) { if (c < -0.1) ctx.scale(-1, 1); ctx.rotate((c < 0 ? -1 : 1) * Math.sin(ang * (c < 0 ? -1 : 1)) * 0.45); }
    else { if (c < -0.1) { ctx.scale(-1, 1); ang = Math.PI - ang; } ctx.rotate(ang); }
    if (!enemyAtlas(ctx, e)) ENEMY_DRAW[e.type](ctx, e);
    if (e.slowT > 0) { ell(ctx, 0, 0, e.r * 1.05, e.r * 0.75, 'rgba(110,190,255,0.32)'); if(SB.Art)SB.Art.draw(ctx,'slow',0,-e.r-9,12,12); }
    if (e.burnT > 0) {
      const f = Math.sin(e.anim * 25) * 2;
      ell(ctx, -3, -e.r * 0.7 + f, 4, 6, 'rgba(255,130,30,0.8)'); ell(ctx, 4, -e.r * 0.6 - f, 3, 5, 'rgba(255,220,80,0.8)');
    }
    if (e.hit > 0) ell(ctx, 0, 0, e.r * 1.05, e.r * 0.75, 'rgba(255,255,255,0.55)');
    ctx.restore();
  }
  function drawBar(ctx, e, selected) {
    const w = e.r * 2 + 10, x = e.x - w / 2, y = e.y - e.r - (e.flying ? 8 : 12), f = e.hp / e.maxHp;
    ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(x - 1, y - 1, w + 2, 6);
    ctx.fillStyle = f > 0.55 ? '#6ed36e' : f > 0.25 ? '#f2c14e' : '#e0503a';
    ctx.fillRect(x, y, w * f, 4);
    if (selected && !(SB.Art && SB.Art.draw(ctx,'target',e.x,e.y,e.r*2+14,e.r*2+14))) { ctx.strokeStyle = '#ffe28a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(e.x, e.y, e.r + 6, e.r * 0.8 + 5, 0, 0, TAU); ctx.stroke(); }
  }
  /** ícone de inimigo para a Coleção */
  function enemyIcon(ctx, type, size) {
    ctx.clearRect(0, 0, size, size);
    const def = SB.ENEMIES[type], s = (size * 0.8) / (def.r * 2 + (type === 'boss' ? 50 : 22));
    ctx.save(); ctx.translate(size / 2, size / 2 + (type === 'boss' ? 4 : 0)); ctx.scale(s, s);
    drawEnemy(ctx, { x: 0, y: 0, type, r: def.r, ang: 0, flying: def.flying, walk: 1, anim: 1, slowT: 0, burnT: 0, hit: 0 }, 1);
    ctx.restore();
  }

  SB.Sprites = { C, rr, fillRR, ell, circ, rivet, gear, burst, drawTower, towerIcon, drawEnemy, drawBar, enemyIcon };
})();
