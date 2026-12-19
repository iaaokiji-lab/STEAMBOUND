/* STEAMBOUND — partículas, arcos elétricos e anéis. Tudo avança com o tempo da simulação (respeita pausa e velocidade). */
(function () {
  'use strict';
  const SB = window.SB;
  const rnd = Math.random;

  class FX {
    constructor(cap) {
      this.cap = cap;
      this.density = 1; // reduzido em qualidade baixa
      this.p = [];
      for (let i = 0; i < cap; i++) this.p.push({ on: false });
      this.cursor = 0;
      this.impacts = [];
      this.lights = [];
      this.arcs = [];
      this.rings = [];
    }
    clear() {
      for (const q of this.p) q.on = false;
      this.impacts.length = 0; this.lights.length = 0; this.arcs.length = 0; this.rings.length = 0;
    }
    spawn(kind, x, y, vx, vy, life, size, color, o) {
      const q = this.p[this.cursor];
      this.cursor = (this.cursor + 1) % this.cap;
      q.on = true; q.kind = kind; q.x = x; q.y = y; q.vx = vx; q.vy = vy;
      q.life = life; q.max = life; q.size = size; q.color = color;
      q.g = (o && o.g) || 0; q.drag = (o && o.drag) || 0; q.grow = (o && o.grow) || 0;
      q.floor = null;
      q.rot = rnd() * 6.28; q.vr = (o && o.vr) || 0; q.txt = (o && o.txt) || null;
      return q;
    }
    smoke(x, y, size) {
      if (this.density < 0.5 && rnd() < 0.5) return;
      this.spawn('smoke', x, y, (rnd() - 0.3) * 10, -14 - rnd() * 10, 3 + rnd() * 1.6, size || 7, '#9aa0a0', { grow: 7, drag: 0.3 });
    }
    steam(x, y, dx, dy) {
      if (this.density < 0.5 && rnd() < 0.5) return;
      this.spawn('steam', x, y, (dx || 0) + (rnd() - 0.5) * 16, (dy || -20) + (rnd() - 0.5) * 12, 0.7 + rnd() * 0.5, 4 + rnd() * 3, '#e8f0f0', { grow: 14, drag: 1.2 });
    }
    sparks(x, y, n, color) {
      n = Math.ceil(n * this.density);
      for (let i = 0; i < n; i++) {
        const a = rnd() * 6.28, s = 40 + rnd() * 110;
        this.spawn('spark', x, y, Math.cos(a) * s, Math.sin(a) * s - 20, 0.25 + rnd() * 0.35, 1.6 + rnd() * 1.4, color || '#ffd25a', { g: 260 });
      }
    }
    debris(x, y, n, color) {
      n = Math.ceil(n * this.density);
      for (let i = 0; i < n; i++) {
        const a = -rnd() * 3.14, s = 50 + rnd() * 130;
        this.spawn('debris', x, y, Math.cos(a) * s, Math.sin(a) * s, 0.6 + rnd() * 0.5, 2 + rnd() * 3, color || '#6b4a2c', { g: 380, vr: (rnd() - 0.5) * 14 });
      }
    }
    light(x, y, radius, color, duration) {
      if (this.density < 0.5) return;
      if (this.lights.length >= 16) this.lights.shift();
      this.lights.push({x, y, radius, color, life:duration, max:duration});
    }
    wreck(e) {
      const boss = (e.type === 'boss' || e.type === 'signalman');
      const metal = e.type === 'armored' || e.type === 'riveter';
      this.light(e.x,e.y,boss ? 112 : e.r*3.5,e.flying ? '#78dcff' : '#ff913c',0.26);
      if (this.density < 0.5) return;
      const floor = !e.flying && Math.abs(Math.cos(e.ang)) > 0.9
        ? e.y - e.offsetY() + (e.game.map.routes ? 13 : 5) : null;
      const count = boss ? 6 : metal ? 2 : 1;
      for (let i=0;i<count;i++) {
        const size = boss ? 7+i : metal ? 6 : 4;
        const part = this.spawn('cog',e.x,e.y,(i%2 ? 1 : -1)*(23+rnd()*58),
          -65-rnd()*70,1.05,size,metal ? '#a9b9bc' : '#e3a553',{g:430,vr:5+rnd()*9});
        part.floor = floor;
      }
    }
    // Sinais de curta duração. Não disputam o pool de partículas com textos de recompensa.
    impact(x,y,kind,angle=0) {
      if(this.impacts.length>=32)this.impacts.shift();
      this.impacts.push({x,y,kind,angle,age:0,duration:kind==='bullet'||kind==='pierce' ? .12 : .24});
    }
    ultimate(t) {
      const colors={gatling:'#ffd785',cannon:'#ff9656',tesla:'#79ccff',condenser:'#87ffe6',
        beacon:'#ffe494',alchemy:'#b4ed77',automata:'#ffd479',ice:'#9befff',sky:'#ffbd68',
        scope:'#6ce6cc',repair:'#ff8c55',aether:'#c4a4ff'};
      const path=Object.keys(SB.Forge.book[t.type].paths).indexOf(t.spec);
      this.ring(t.x,t.y-24,53,colors[t.type],.68,'ultimate',path);
    }
    explosion(x, y, r) {
      this.light(x,y,r*1.8,'#ff7724',0.34);
      this.ring(x,y,r,'#ffb347',.38,'blast');
      this.spawn('flash', x, y, 0, 0, 0.18, r * 0.8, '#fff2c0');
      const n = Math.ceil((8 + r * 0.25) * this.density);
      for (let i = 0; i < n; i++) {
        const a = rnd() * 6.28, s = 20 + rnd() * r * 1.6;
        this.spawn('fire', x, y, Math.cos(a) * s, Math.sin(a) * s - 15, 0.35 + rnd() * 0.3, 5 + rnd() * r * 0.14, rnd() < 0.5 ? '#ff9a2e' : '#ffd25a', { drag: 2.5, grow: -4 });
      }
      this.sparks(x, y, 8, '#ffd25a');
      this.debris(x, y, 5, '#4a3a2a');
      for (let i = 0; i < 3; i++) this.spawn('smoke', x + (rnd() - 0.5) * r * 0.6, y, (rnd() - 0.5) * 14, -18 - rnd() * 14, 1.5 + rnd(), r * 0.18, '#6c6c6c', { grow: 10, drag: 0.4 });
    }
    /** leque de faíscas (ou lascas de metal, kind='debris') numa direção; respeita a qualidade gráfica */
    cone(x, y, ang, n, color, spread, speed, kind) {
      n = Math.ceil(n * this.density);
      for (let i = 0; i < n; i++) {
        const a = ang + (rnd() - 0.5) * spread, s = speed * (0.45 + rnd() * 0.7);
        if (kind === 'debris') this.spawn('debris', x, y, Math.cos(a) * s, Math.sin(a) * s - 20, 0.5 + rnd() * 0.4, 1.6 + rnd() * 1.6, color, { g: 380, vr: (rnd() - 0.5) * 16 });
        else this.spawn('spark', x, y, Math.cos(a) * s, Math.sin(a) * s, 0.14 + rnd() * 0.16, 1.4 + rnd() * 1.2, color, { g: 160, drag: 2 });
      }
    }
    /** fiapo de fumaça sutil (cano quente) */
    puff(x, y, vx, vy, size, color) {
      if (this.density < 0.5 && rnd() < 0.5) return;
      this.spawn('smoke', x, y, vx + (rnd() - 0.5) * 8, vy - rnd() * 8, 1.1 + rnd() * 0.7, size || 4, color || '#8a8f90', { grow: 6, drag: 0.5 });
    }
    /** nuvem escura saindo da boca do canhão, na direção do tiro */
    muzzleSmoke(x, y, ang, n) {
      n = Math.ceil(n * this.density);
      for (let i = 0; i < n; i++) {
        const s = 22 + rnd() * 30;
        this.spawn('smoke', x, y, Math.cos(ang) * s + (rnd() - 0.5) * 12, Math.sin(ang) * s - 12 - rnd() * 10, 1.2 + rnd() * 0.6, 5 + rnd() * 3, '#5c5f60', { grow: 9, drag: 1.1 });
      }
    }
    ring(x, y, r, color, life, kind='pulse', path=0) {
      if(this.rings.length>=48){
        const i=this.rings.findIndex(v=>v.kind==='blast');
        if(i<0 && kind==='blast')return;
        this.rings.splice(Math.max(0,i),1);
      }
      this.rings.push({x,y,r:4,max:r,life:life||.4,t:0,color:color||'#fff',kind,path});
    }
    text(x, y, txt, color) { this.spawn('text', x, y, 0, -26, 0.9, 11, color || '#ffd25a', { txt, drag: 0.8 }); }
    arc(points, beacon = false) {
      for (const pt of points) this.light(pt.x,pt.y,34,beacon ? '#ffc747' : '#67ceff',0.23);
      if (this.arcs.length >= 24) this.arcs.shift();
      const pts = [], contacts=[];
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1], b = points[i];
        contacts.push({x:b.x,y:b.y});
        const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
        const n = Math.max(3, Math.ceil(len / 9));
        pts.push({ x: a.x, y: a.y });
        for (let k = 1; k < n; k++) {
          const t = k / n, off = beacon ? 0 : (rnd() - 0.5) * 11;
          pts.push({ x: a.x + dx * t - (dy / len) * off, y: a.y + dy * t + (dx / len) * off });
        }
      }
      pts.push({ x: points[points.length - 1].x, y: points[points.length - 1].y });
      this.arcs.push({ pts, contacts, beacon, life: 0.2, max: 0.2 });
    }
    update(dt) {
      for(let i=this.impacts.length-1;i>=0;i--){
        const hit=this.impacts[i];
        if((hit.age+=dt)>=hit.duration)this.impacts.splice(i,1);
      }
      for (let i=this.lights.length-1;i>=0;i--) {
        if ((this.lights[i].life -= dt) <= 0) this.lights.splice(i,1);
      }
      for (const q of this.p) {
        if (!q.on) continue;
        q.life -= dt;
        if (q.life <= 0) { q.on = false; continue; }
        if (q.drag) { const f = Math.max(0, 1 - q.drag * dt); q.vx *= f; q.vy *= f; }
        q.vy += q.g * dt;
        q.x += q.vx * dt; q.y += q.vy * dt;
        if (q.floor !== null && q.vy > 0 && q.y + q.size >= q.floor) {
          q.y = q.floor - q.size;
          q.vy = q.vy > 38 ? -q.vy*0.33 : 0;
          q.vx *= 0.57; q.vr *= 0.52;
        }
        q.size += q.grow * dt; if (q.size < 0.3) q.size = 0.3;
        q.rot += q.vr * dt;
      }
      for (let i = this.arcs.length - 1; i >= 0; i--) { this.arcs[i].life -= dt; if (this.arcs[i].life <= 0) this.arcs.splice(i, 1); }
      for (let i = this.rings.length - 1; i >= 0; i--) {
        const r = this.rings[i]; r.t += dt;
        if (r.t >= r.life) this.rings.splice(i, 1);
      }
    }
  }
  SB.FX = FX;
})();
