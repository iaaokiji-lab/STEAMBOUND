/* STEAMBOUND — projéteis reutilizáveis (pool): balas (teleguiadas ou perfurantes) e granadas balísticas. */
(function () {
  'use strict';
  const SB = window.SB;
  const POOL = 160;
  const P = { x: 0, y: 0 };

  class Projectiles {
    constructor(game) {
      this.game = game;
      this.pool = [];
      for (let i = 0; i < POOL; i++) this.pool.push({ on: false });
      this.cursor = 0;
    }
    clear() { for (const b of this.pool) b.on = false; }
    alloc() {
      for (let i = 0; i < POOL; i++) {
        const b = this.pool[(this.cursor + i) % POOL];
        if (!b.on) { this.cursor = (this.cursor + i + 1) % POOL; return b; }
      }
      return null;
    }
    fireBullet(tower, target, mx, my) {
      const b = this.alloc(); if (!b) return;
      const s = tower.stats, speed = SB.TOWERS[tower.type].projSpeed;
      const T = Math.hypot(target.x - mx, target.y - my) / speed;
      target.predict(T, P);
      const piercing = s.pierce > 1;
      let ax = piercing ? P.x : target.x, ay = piercing ? P.y : target.y;
      const dx = ax - mx, dy = ay - my, len = Math.hypot(dx, dy) || 1;
      b.on = true; b.kind = 'bullet'; b.transfer = tower.spec==='pierce' && tower.level===5; b.carry=0; b.x = mx; b.y = my;
      b.vx = (dx / len) * speed; b.vy = (dy / len) * speed; b.speed = speed;
      b.dmg = s.dmg; b.armorPen = s.armorPen; b.home = !piercing; b.target = target;
      b.left = s.pierce; b.hits = []; b.life = (s.range * 1.5) / speed;
      b.trail = piercing ? '#ffb86b' : '#ffe08a';
    }
    fireShell(tower, target, mx, my) {
      const b = this.alloc(); if (!b) return;
      const s = tower.stats, speed = SB.TOWERS[tower.type].projSpeed;
      const dist = Math.hypot(target.x - mx, target.y - my);
      const T = Math.max(0.35, dist / speed);
      target.predict(T, P);
      b.on = true; b.kind = 'shell'; b.sx = mx; b.sy = my; b.tx = P.x; b.ty = P.y;
      b.x = mx; b.y = my; b.t = 0; b.T = T;
      b.h = 36 + Math.hypot(P.x - mx, P.y - my) * 0.28;
      b.dmg = s.dmg; b.splash = s.splash; b.tech=tower.spec; b.grade=tower.level; b.burn = s.burn; b.trailT = 0;
    }
    update(dt) {
      const g = this.game, enemies = g.enemies;
      for (const b of this.pool) {
        if (!b.on) continue;
        if (b.kind === 'shell') {
          b.t += dt;
          const u = Math.min(1, b.t / b.T);
          b.x = b.sx + (b.tx - b.sx) * u;
          b.y = b.sy + (b.ty - b.sy) * u - 4 * b.h * u * (1 - u);
          b.trailT -= dt;
          if (b.trailT <= 0) { b.trailT = 0.04; g.fx.spawn('smoke', b.x, b.y, 0, -4, 0.7, 3, '#8c8c8c', { grow: 6 }); }
          if (u >= 1) { b.on = false; g.explode(b.tx, b.ty, b.splash, b.dmg, 'explosive', { burn: b.burn,tech:b.tech,grade:b.grade }); }
          continue;
        }
        b.life -= dt;
        if (b.life <= 0) { b.on = false; continue; }
        if (b.home) {
          if (!b.target.alive) { b.on = false; continue; }
          const dx = b.target.x - b.x, dy = b.target.y - b.y, len = Math.hypot(dx, dy) || 1;
          b.vx = (dx / len) * b.speed; b.vy = (dy / len) * b.speed;
        }
        if (SB.blocked(g.map,b.x,b.y,b.x+b.vx*dt,b.y+b.vy*dt)) {
          b.on=false;
          g.fx.impact(b.x,b.y,'block',Math.atan2(b.vy,b.vx));
          g.fx.sparks(b.x,b.y,3,'#ffc566');
          continue;
        }
        b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.home) {
          const t = b.target;
          if (Math.hypot(t.x - b.x, t.y - b.y) <= t.r + 3) {
            g.fx.impact(b.x,b.y,'bullet',Math.atan2(b.vy,b.vx));
            t.damage(b.dmg, 'bullet', b); g.fx.sparks(b.x, b.y, 2, '#ffd25a'); b.on = false;
          }
        } else {
          for (const e of enemies) {
            if (!e.alive || b.hits.indexOf(e.id) >= 0) continue;
            if (Math.hypot(e.x - b.x, e.y - b.y) <= e.r + 3) {
              const impact=b.dmg+b.carry; b.carry=0;
              g.fx.impact(b.x,b.y,'pierce',Math.atan2(b.vy,b.vx));
              e.damage(impact, 'bullet', b); b.hits.push(e.id);
              g.fx.sparks(b.x, b.y, 2, '#ffb86b');
              if (--b.left <= 0) { b.on = false; break; }
            }
          }
        }
      }
    }
  }
  SB.Projectiles = Projectiles;
})();
