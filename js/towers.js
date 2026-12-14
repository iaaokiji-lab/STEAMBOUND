/* STEAMBOUND — torres: detecção, seleção de alvo e ataques (metralhadora, canhão e Tesla). */
(function () {
  'use strict';
  const SB = window.SB;

  class Tower {
    constructor(game, slot, type, level, spec, invested) {
      this.game = game; this.slot = slot; this.type = type;
      this.level = level || 1; this.spec = spec || null;
      this.invested = invested != null ? invested : SB.TOWERS[type].cost;
      this.x = slot.x; this.y = slot.y;
      this.cd = 0.25; this.stun = 0;
      this.aim = -Math.PI / 2; this.recoil = 0; this.flash = 0; this.spin = 0; this.shots = 0;
      // estado puramente visual (não afeta dano, cadência, alcance nem o salvamento)
      this.kick = 0;                                            // recuo visual
      this.spinSpeed = 0; this.spinAngle = 0; this.heat = 0;   // metralhadora
      this.vib = 0; this.smokeT = 0; this.fxT = 0;             // canhão
      this.charge = 0; this.ringAngle = 0;                     // Tesla
      this.born = game.time;
      this.recalc();
    }
    get def() { return SB.TOWERS[this.type]; }
    recalc() { this.stats = SB.Upgrades.computeStats(this.type, this.level, this.spec, this.game.dmgBonus); if(this.game.modern)SB.Forge.tune(this); }
    pivot() { return { x: this.x, y: this.y - 26 }; }
    /** recuo visual em pixels (o mesmo usado pelo desenho); `kick` é só visual, `recoil` segue a origem dos projéteis */
    recoilPx() {
      const r = this.kick;
      if (this.type === 'cannon') return (r * 0.7 + r * r * 0.3) * 11;
      return this.type === 'gatling' ? r * 6.5 : 0;
    }
    /** ponta visual do cano (para faíscas, fumaça e brilho); não afeta a origem dos projéteis */
    muzzleFx() {
      const len = this.type === 'cannon' ? 24 : this.type === 'tesla' ? 0 : 20;
      const py = this.type === 'tesla' ? this.y - 55 : this.y - 26;
      const back = this.recoilPx();
      return { x: this.x + Math.cos(this.aim) * (len - back), y: py + Math.sin(this.aim) * (len - back) };
    }
    muzzle() {
      const len = this.type === 'cannon' ? 24 : this.type === 'tesla' ? 0 : 20;
      const py = this.type === 'tesla' ? this.y - 52 : this.y - 26;
      const back = this.recoil * 4;
      return { x: this.x + Math.cos(this.aim) * (len - back), y: py + Math.sin(this.aim) * (len - back) };
    }
    /** Centro visual da lente: mesma posição do desenho, sem alterar alcance. */
    beaconLens() { return { x: this.x + Math.cos(this.aim) * 20, y: this.y - 48 + Math.sin(this.aim) * 20 }; }
    /** alvo: o inimigo válido dentro do alcance mais adiantado na rota */
    findTarget(enemies) {
      if(this.game.modern)return SB.Forge.target(this,enemies);
      const def = this.def, range = this.stats.range;
      const py = this.type === 'tesla' ? this.y - 40 : this.y - 26;
      let best = null, bp = -1;
      for (const e of enemies) {
        if (!e.alive) continue;
        if (e.flying ? !def.air : !def.ground) continue;
        const dx = e.x - this.x, dy = e.y - py;
        const lim = range + e.r * 0.5;
        if (dx * dx + dy * dy > lim * lim) continue;
        if (this.type === 'gatling' && SB.blocked(this.game.map,this.x,py,e.x,e.y)) continue;
        const p = this.type === 'beacon' ? e.hp : e.progress();
        if (p > bp) { bp = p; best = e; }
      }
      return best;
    }
    update(dt) {
      if (this.recoil > 0) this.recoil = Math.max(0, this.recoil - dt * 6);
      if (this.kick > 0) this.kick = Math.max(0, this.kick - dt * (this.type === 'cannon' ? 2.4 : 7));
      if (this.flash > 0) this.flash -= dt;
      if (this.spin > 0) this.spin = Math.max(0, this.spin - dt * 2);
      if(this.game.modern && SB.Forge.tickTower(this,dt))return;
      if (this.stun > 0) {
        this.stun -= dt;
        if (Math.random() < 0.3) this.game.fx.sparks(this.x, this.y - 30, 1, '#7fd0ff');
        this.animate(dt, false);
        return;
      }
      this.cd -= dt;
      const target = this.findTarget(this.game.enemies);
      if (target) {
        const p = this.pivot();
        this.aim = Math.atan2(target.y - (this.type === 'beacon' ? this.y - 48 : p.y), target.x - p.x);
      }
      this.animate(dt, !!target);
      if (this.cd <= 0 && target) {
        this.cd = this.stats.cd;
        this.fire(target);
      }
    }
    /** animação contínua (usa o tempo da simulação: respeita pausa e 1x/2x/3x). Não altera nenhuma mecânica. */
    animate(dt, active) {
      const fx = this.game.fx;
      if (this.vib > 0) this.vib = Math.max(0, this.vib - dt * 6);
      if (this.type === 'gatling') {
        const MAX = 26; // rad/s
        if (active) this.spinSpeed += (MAX - this.spinSpeed) * Math.min(1, dt * 4.5);
        else this.spinSpeed = this.spinSpeed < 0.05 ? 0 : this.spinSpeed * Math.max(0, 1 - dt * 1.6);
        this.spinAngle += this.spinSpeed * dt;
        this.heat = Math.max(0, this.heat - dt * 0.2);
        const run = this.spinSpeed / MAX;
        if (run > 0.35 && (this.fxT -= dt) <= 0) { this.fxT = 0.3 + (1 - run) * 0.4; fx.steam(this.x - 19, this.y - 44, -6, -22); }
        if (this.heat > 0.55 && (this.smokeT -= dt) <= 0) {
          this.smokeT = 0.2; const m = this.muzzleFx();
          fx.puff(m.x, m.y, Math.cos(this.aim) * 8, -16, 3.5);
        }
      } else if (this.type === 'cannon') {
        if (this.smokeT > 0) {
          this.smokeT -= dt;
          if ((this.fxT -= dt) <= 0) { this.fxT = 0.12; const m = this.muzzleFx(); fx.puff(m.x, m.y, Math.cos(this.aim) * 6, -18, 4.5, '#6c6f70'); }
        }
      } else {
        // carga visual nos últimos 0,45 s do ciclo; a descarga real continua ocorrendo em cd <= 0
        const want = active ? Math.max(0, Math.min(1, 1 - this.cd / 0.45)) : 0;
        this.charge += (want - this.charge) * Math.min(1, dt * (want > this.charge ? 14 : 6));
        this.ringAngle += dt * (0.9 + this.charge * 5 + (this.flash > 0 ? 6 : 0));
        if (this.type === 'tesla' && this.charge > 0.6 && (this.fxT -= dt) <= 0) { this.fxT = 0.16; fx.sparks(this.x, this.y - 55, 1, '#8fe0ff'); }
      }
    }
    fire(target) {
      const g = this.game, m = this.muzzle(), mf = this.muzzleFx();
      if(g.modern && SB.Forge.fire(this,target))return;
      this.shots++;
      if (this.type === 'condenser') {
        const center = this.pivot(), s = this.stats;
        for (const e of g.enemies) {
          if (!e.alive || e.flying || Math.hypot(center.x-e.x,center.y-e.y) > s.range + e.r*0.5) continue;
          const slow = s.slow || {mul:0.65,dur:1.6};
          e.applySlow(slow.mul, slow.dur); e.damage(s.dmg, 'explosive');
        }
        g.fx.light(center.x,center.y,s.range,'#7cffe2',0.4);
        g.fx.ring(center.x,center.y,s.range,'#bde7e2',0.4);
        this.flash = 0.2; g.emit('shot',{type:'cannon',tower:this}); return;
      }
      if (this.type === 'beacon') {
        target.damage(this.stats.dmg, 'electric'); target.markTime = 2;
        g.fx.arc([this.beaconLens(),{x:target.x,y:target.y}],true);
        this.flash = 0.2; g.emit('shot',{type:'tesla',tower:this}); return;
      }
      if (this.type === 'gatling') {
        g.fx.light(mf.x,mf.y,35,'#ffbb53',0.09);
        g.projectiles.fireBullet(this, target, m.x, m.y);
        this.recoil = 1; this.flash = 0.05; this.spin = 1; this.kick = 1;
        this.spinSpeed = Math.min(26, this.spinSpeed + 3);
        this.heat = Math.min(1, this.heat + this.stats.cd * 0.45);
        if (this.shots % 5 === 0) g.fx.steam(mf.x, mf.y, Math.cos(this.aim) * 20, -16);
        g.fx.cone(mf.x, mf.y, this.aim, 3, '#ffe08a', 0.8, 150);
      } else if (this.type === 'cannon') {
        g.fx.light(mf.x,mf.y,68,'#ff8d38',0.19);
        g.projectiles.fireShell(this, target, m.x, m.y);
        this.recoil = 1.6; this.kick = 1; this.flash = 0.12; this.vib = 1; this.smokeT = 1.4; this.fxT = 0;
        for (let i = 0; i < 3; i++) g.fx.steam(mf.x, mf.y, Math.cos(this.aim) * 40, Math.sin(this.aim) * 40 - 14);
        g.fx.muzzleSmoke(mf.x, mf.y, this.aim, 4);
        g.fx.cone(mf.x, mf.y, this.aim, 6, '#ffb347', 1.0, 190);
        g.fx.cone(mf.x, mf.y, this.aim, 4, '#9aa8ac', 1.5, 130, 'debris');
        g.fx.steam(this.x - 14, this.y - 6, -22, -10); g.fx.steam(this.x + 14, this.y - 6, 22, -10);
        g.shake = Math.max(g.shake, 1.5);
      } else {
        this.fireTesla(target, mf);
      }
      g.emit('shot', { type: this.type, tower: this });
    }
    fireTesla(target, m) {
      const g = this.game, s = this.stats;
      const falloff = SB.TOWERS.tesla.chainFalloff;
      const hit = [target];
      const pts = [{ x: m.x, y: m.y }, { x: target.x, y: target.y }];
      const apply = (e, dmg) => {
        g.fx.sparks(e.x, e.y, 5, '#8fe0ff');
        if (s.slow) e.applySlow(s.slow.mul, s.slow.dur);
        e.damage(dmg, 'electric', s);
      };
      let cur = target, dmg = s.dmg;
      apply(target, dmg);
      for (let i = 0; i < s.chain; i++) {
        dmg *= falloff;
        let best = null, bd = s.chainRange;
        for (const e of g.enemies) {
          if (!e.alive || hit.indexOf(e) >= 0) continue;
          const dist = Math.hypot(e.x - cur.x, e.y - cur.y);
          if (dist <= bd) { bd = dist; best = e; }
        }
        if (!best) break;
        hit.push(best); pts.push({ x: best.x, y: best.y });
        apply(best, dmg);
        cur = best;
      }
      g.fx.arc(pts);
      this.flash = 0.2; this.charge = 0.15;
      g.fx.spawn('flash', m.x, m.y, 0, 0, 0.16, 14, '#bff0ff');
      g.fx.ring(m.x, m.y, 26, '#8fe0ff', 0.28);
      g.fx.sparks(m.x, m.y, 6, '#8fe0ff');
    }
  }
  SB.Tower = Tower;
})();
