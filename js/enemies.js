/* STEAMBOUND — inimigos: movimento pela rota, resistências, lentidão, queimadura e chefe. */
(function () {
  'use strict';
  const SB = window.SB;
  const TMP = { x: 0, y: 0, ang: 0 };

  class Enemy {
    constructor(game, id, type, wave) {
      const def = SB.ENEMIES[type];
      this.game = game; this.id = id; this.type = type; this.def = def; this.wave = wave;
      this.flying = def.flying;
      this.path = def.flying ? game.map.air : (game.map.routes ? game.map.routes[game.gate] : game.map.ground);
      this.r = def.r;
      this.maxHp = def.hp; this.hp = def.hp;
      if (type === 'boss' && game.map.stopBoss) this.hp = this.maxHp = game.postHP ? 1250 : 1450;
      this.d = 0; this.alive = true;
      this.anim = id * 0.73; this.walk = 0;
      this.slowT = 0; this.slowMul = 1;
      this.burnT = 0; this.burnDps = 0;
      this.hit = 0; this.showBar = 0;
      this.abilityTime = 0; this.markTime = 0;
      this.signalT = def.signalEvery || 0;
      this.hasteT = 0;
      this.discharged = false;
      this.stompT = def.stompEvery || 0;
      this.x = 0; this.y = 0; this.ang = 0;
      this.place();
    }
    offsetY() { return this.flying ? -26 : -this.r * 0.55; }
    speedEff() {
      const a=this.affliction;
      if(a?.root||a?.stun||a?.freeze)return 0;
      const sprint = this.type === 'sprinter' && this.abilityTime % 4 >= 3 && this.slowT <= 0;
      const dash = this.type === 'courier' && this.hp <= this.maxHp / 2 && this.slowT <= 0;
      return this.def.speed * (a?.confused ? 0.62 : 1) * this.slowMul * (sprint ? 2 : dash ? 1.7 : 1) * (this.hasteT > 0 ? 1.5 : 1);
    }
    progress() { return this.d / this.path.length; }
    place() {
      this.path.at(this.d, TMP);
      this.x = TMP.x; this.ang = TMP.ang;
      this.y = TMP.y + this.offsetY() + (this.flying ? Math.sin(this.anim * 5) * 4 : 0);
    }
    /** posição prevista daqui a T segundos (para mira de projéteis) */
    predict(T, out) {
      this.path.at(Math.min(this.d + this.speedEff() * T, this.path.length), TMP);
      out.x = TMP.x; out.y = TMP.y + this.offsetY();
      return out;
    }
    update(dt) {
      if (!this.alive) return;
      if(this.affliction){SB.Forge.tickEnemy(this,dt);if(!this.alive)return;}
      this.anim += dt;
      this.markTime = Math.max(0, this.markTime - dt);
      this.abilityTime += dt;
      if (this.type === 'riveter' && this.abilityTime >= 3) {
        this.abilityTime -= 3;
        let ally = null;
        for (const e of this.game.enemies) {
          if (e === this || !e.alive || e.hp >= e.maxHp || Math.hypot(this.x-e.x,this.y-e.y)>80) continue;
          if (!ally || e.hp/e.maxHp < ally.hp/ally.maxHp) ally = e;
        }
        if (ally) {
          ally.hp = Math.min(ally.maxHp, ally.hp + 28);
          this.game.fx.ring(ally.x, ally.y, 19, '#92e4a5', 0.4);
        }
      }
      if (this.slowT > 0) { this.slowT -= dt; if (this.slowT <= 0) this.slowMul = 1; }
      if (this.burnT > 0) {
        this.burnT -= dt;
        if(this.affliction)this.damage(this.burnDps*dt,"thermal");else this.hurt(this.burnDps * dt);
        if (!this.alive) return;
        if (this.burnT <= 0) this.burnDps = 0;
      }
      if (this.hit > 0) this.hit -= dt;
      if (this.showBar > 0) this.showBar -= dt;
      this.hasteT = Math.max(0, this.hasteT - dt);
      if (this.signalT && (this.signalT -= dt) <= 0) {
        this.signalT = this.def.signalEvery;
        this.bellAt = this.anim; // Apenas visual. A entrada na rota e uma interrupção também reiniciam signalT.
        this.game.emit("bell", this);
        this.game.fx.ring(this.x,this.y,this.def.signalRadius,'#ffd35f',0.65);
        for (const ally of this.game.enemies) {
          if (ally !== this && ally.alive && Math.hypot(ally.x-this.x,ally.y-this.y) <= this.def.signalRadius) ally.hasteT = 2.5;
        }
      }
      const sp = this.speedEff();
      this.d += sp * dt;
      this.game.passPost(this);
      this.walk += sp * dt * 0.14;
      if (this.d >= this.path.length) { this.alive = false; this.game.enemyLeaked(this); return; }
      this.place();
      if (this.stompT) {
        this.stompT -= dt;
        if (this.stompT <= 0) { this.stompT = this.def.stompEvery; this.game.bossStomp(this); }
      }
    }
    /** dano com resistência/fraqueza por tipo; armorPen reduz resistência positiva */
    damage(amount, type, o) {
      if (!this.alive) return 0;
      if(this.affliction)amount=SB.Forge.harm(this,amount,type,o);
      let res = this.def.res[type==='physical'?'bullet':type] || 0;
      if(this.affliction&&type==='bullet'&&this.thick&&!this.plate)res*=.5;
      if (this.type === 'lantern') {
        if (type === 'electric') this.discharged = true;
        if (type === 'bullet' && this.discharged) res = 0;
      }
      if (res > 0 && o && o.armorPen) res = Math.max(0, res - o.armorPen);
      res = Math.min(SB.CONFIG.maxResist, Math.max(SB.CONFIG.minResist, res));
      const dealt = amount * (1 - res) * (this.markTime > 0 ? 1.25 : 1);
      this.hurt(dealt);
      this.hit = 0.12;
      return dealt;
    }
    hurt(raw) {
      this.hp -= raw;
      this.showBar = 3;
      if (this.hp <= 0 && this.alive) { this.hp = 0; this.alive = false; this.game.enemyKilled(this); }
    }
    applySlow(mul, dur) {
      const eff = 1 - (1 - mul) * (1 - (this.def.slowResist || 0));
      if (this.slowT <= 0 || eff < this.slowMul) this.slowMul = eff;
      this.slowT = Math.max(this.slowT, dur);
    }
    applyBurn(dps, dur) {
      this.burnDps = Math.max(this.burnDps, dps);
      this.burnT = Math.max(this.burnT, dur);
    }
  }
  SB.Enemy = Enemy;
})();
