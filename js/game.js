/* STEAMBOUND — núcleo da simulação (sem DOM): estado da partida, regras, vitória e derrota. */
(function () {
  'use strict';
  const SB = window.SB;
  const CFG = SB.CONFIG;

  class Game {
    constructor() {
      this.listeners = [];
      this.fx = new SB.FX(CFG.particleCap);
      this.projectiles = new SB.Projectiles(this);
      this.map = SB.MAP;
      this.waves = new SB.WaveManager(this);
      this.newRun({});
    }
    on(fn) { this.listeners.push(fn); }
    emit(name, data) { for (const fn of this.listeners) fn(name, data); }

    /** opts.workshop: níveis da oficina; opts.snapshot: partida salva a restaurar */
    newRun(opts) {
      const snapshot = opts.snapshot;
      this.map = SB.mapFor(snapshot ? snapshot.mapId : opts.mapId);
      this.postHP = snapshot?.postHP ?? 3;
      this.signalSide = snapshot?.signalSide ?? (Math.random() < .5 ? 0 : 1);
      this.lastBreach = snapshot?.lastBreach || null;
      this.scars = [];
      this.gate = snapshot && snapshot.nextWave > 0 && snapshot.gate === 'corridor' ? 'corridor' : 'yard';
      this.committedGate = snapshot?.committedGate || this.gate;
      this.switchesLeft = snapshot?.switchesLeft ?? this.map.switches;
      const bonus = SB.Economy.workshopBonuses(opts.workshop);
      this.maxIntegrity = CFG.baseIntegrity + bonus.integrity;
      this.integrity = this.maxIntegrity;
      this.dmgBonus = bonus.damage;
      this.econ = new SB.Economy(CFG.startScrap + bonus.scrap + (this.map.reserve || 0), CFG.startEther);
      this.towers = []; this.slotTower = {};
      this.enemies = [];
      this.projectiles.clear();
      this.fx.clear();
      this.waves.reset(0);
      this.time = 0; this.ambientT = 0;
      this.state = 'ready'; this.result = null;
      this.nextId = 1; this.kills = 0; this.bossKilled = false;
      this.shake = 0; this.baseHit = 0;
      this.selectedSlot = null; this.selectedEnemy = null;
      const s = opts.snapshot;
      if (s) {
        this.maxIntegrity = s.maxIntegrity; this.integrity = s.integrity; this.dmgBonus = s.dmgBonus;
        this.econ.scrap = s.scrap; this.econ.ether = s.ether;
        this.econ.earnedScrap = s.earnedScrap; this.econ.earnedEther = s.earnedEther;
        this.kills = s.kills;
        this.waves.reset(s.nextWave);
        if (s.nextWave > 0) this.state = 'playing';
        for (const t of s.towers) {
          const slot = this.map.slots.find((x) => x.id === t.slot);
          this.addTower(new SB.Tower(this, slot, t.type, t.level, t.spec, t.invested));
        }
      }
    }
    addTower(t) { this.towers.push(t); this.slotTower[t.slot.id] = t; }
    towerAt(slotId) { return this.slotTower[slotId] || null; }
    get ended() { return this.state === 'won' || this.state === 'lost'; }
    get wave() { return this.waves.next; }
    get enemiesLeft() { return this.enemies.length + this.waves.pending; }

    get postActive() {
      for(let i=0;i<this.map.assignment.split;i++) if(!this.waves.cleared[i]) return true;
      return false;
    }
    get task() {
      const a = this.map.assignment;
      return this.postActive && this.postHP ? a.post+' · '+this.postHP+'/3' : a.end;
    }
    passPost(enemy) {
      const a = this.map.assignment;
      if (enemy.flying || enemy.wave >= a.split || !this.postHP || enemy.crossedPost) return;
      const distance = enemy.path.length - (enemy.path.pts.at(-1)[0] - a.x);
      if (enemy.d < distance) return;
      enemy.crossedPost = true;
      this.postHP--;
      this.fx.ring(a.x,a.y-6,38,'#ff9557',.45);
      this.emit('posthit',this.postHP);
    }
    serialize() {
      return {
        postHP:this.postHP, signalSide:this.signalSide, lastBreach:this.lastBreach,
        mapId: this.map.id, gate: this.gate, committedGate: this.committedGate, switchesLeft: this.switchesLeft,
        towers: this.towers.map((t) => ({ slot: t.slot.id, type: t.type, level: t.level, spec: t.spec, invested: t.invested })),
        scrap: this.econ.scrap, ether: this.econ.ether,
        maxIntegrity: this.maxIntegrity, integrity: this.integrity,
        nextWave: this.waves.next, earnedScrap: this.econ.earnedScrap, earnedEther: this.econ.earnedEther,
        kills: this.kills, dmgBonus: this.dmgBonus
      };
    }
    canSnapshot() { return !this.ended && this.integrity > 0 && !this.waves.allStarted && this.waves.pending === 0 && this.enemies.length === 0; }
    autosave() { if (this.canSnapshot()) this.emit('autosave', this.serialize()); }

    /* ---------- ondas ---------- */
    canStartWave() {
      return !this.ended && this.waves.canStart() && (!(this.map.routes || this.map.prologue) || this.enemiesLeft === 0);
    }
    switchGate() {
      if (!this.map.routes || this.map.automatic || this.switchesLeft === 0 || this.wave === 0 || !this.canStartWave()) return false;
      this.gate = this.gate === 'yard' ? 'corridor' : 'yard';
      this.autosave();
      return true;
    }
    startWave() {
      if (!this.canStartWave()) return false;
      this.state = 'playing';
      if (this.map.switches && this.gate !== this.committedGate) this.switchesLeft--;
      this.committedGate = this.gate;
      const i = this.waves.start();
      this.emit('wave', i);
      return true;
    }
    spawnEnemy(type, wave) {
      const e = new SB.Enemy(this, this.nextId++, type, wave);
      this.enemies.push(e);
      this.waves.alive[wave]++;
      this.emit('spawn', e);
    }

    /* ---------- construção e melhorias ---------- */
    build(slotId, type) {
      const slot = this.map.slots.find((s) => s.id === slotId);
      const def = SB.TOWERS[type];
      if (!slot || !def || !SB.towersFor(this.map).includes(type) || this.ended) return { ok: false, reason: 'invalid' };
      if (this.slotTower[slotId]) return { ok: false, reason: 'occupied' };
      if (!this.econ.spend({ scrap: def.cost })) return { ok: false, reason: 'scrap' };
      const t = new SB.Tower(this, slot, type, 1, null, def.cost);
      this.addTower(t);
      this.fx.sparks(slot.x, slot.y - 10, 14, '#ffd25a');
      this.fx.ring(slot.x, slot.y, 40, '#ffd25a', 0.4);
      for (let i = 0; i < 4; i++) this.fx.steam(slot.x + (i - 1.5) * 8, slot.y, 0, -22);
      this.emit('build', t);
      this.autosave();
      return { ok: true, tower: t };
    }
    /** nível 1→2 e 3→4 sem especialização; nível 2→3 exige specId */
    upgrade(slotId, specId) {
      const t = this.towerAt(slotId);
      if (!t || this.ended) return { ok: false, reason: 'invalid' };
      if (t.level >= 4) return { ok: false, reason: 'max' };
      const cost = SB.Upgrades.nextCost(t);
      const choosingSpec = SB.Upgrades.needsSpec(t);
      if (choosingSpec && !Object.prototype.hasOwnProperty.call(t.def.specs, specId)) return { ok: false, reason: 'spec' };
      if (!this.econ.can(cost)) return { ok: false, reason: this.econ.scrap < cost.scrap ? 'scrap' : 'ether' };
      this.econ.spend(cost);
      t.level++;
      t.invested += cost.scrap;
      if (choosingSpec) t.spec = specId;
      t.recalc();
      this.fx.ring(t.x, t.y - 20, 50, '#7fd0ff', 0.45);
      this.fx.sparks(t.x, t.y - 26, 16, '#8fe0ff');
      this.emit('upgrade', t);
      this.autosave();
      return { ok: true, tower: t };
    }
    sell(slotId) {
      const t = this.towerAt(slotId);
      if (!t || this.ended) return { ok: false };
      const value = SB.Economy.sellValue(t.invested);
      this.econ.scrap += value;
      this.towers.splice(this.towers.indexOf(t), 1);
      delete this.slotTower[slotId];
      this.fx.sparks(t.x, t.y - 20, 12, '#ffd25a');
      this.fx.text(t.x, t.y - 40, '+' + value, '#ffd25a');
      this.emit('sell', { tower: t, value });
      this.autosave();
      return { ok: true, value };
    }

    /* ---------- combate ---------- */
    explode(x, y, r, dmg, type, o) {
      for (const e of this.enemies) {
        if (!e.alive || e.flying) continue;
        const dist = Math.max(0, Math.hypot(e.x - x, e.y - y) - e.r * 0.5);
        if (dist > r) continue;
        const f = 1 - 0.4 * (dist / r);
        if(this.modern&&o?.tech==='quake'){SB.Forge.push(e,o.grade>=4?38:18);if(!e.def.boss)e.affliction.stun=.45;}
        if (o && o.burn) e.applyBurn(o.burn.dps, o.burn.dur);
        e.damage(dmg * f, type);
      }
      if(this.modern&&o?.tech==='fire'&&o.grade>=4)SB.Forge.zone(this,{x,y},r*.7,'burn',3);
      this.fx.explosion(x, y, r);
      this.shake = Math.max(this.shake, 3);
      this.emit('boom', { x, y, r });
    }
    enemyKilled(e) {
      this.econ.gain(e.def.reward);
      this.waves.alive[e.wave]--;
      this.kills++;
      if (e.def.boss) this.bossKilled = true;
      const boss = e.def.boss;
      this.fx.text(e.x, e.y - e.r, '+' + e.def.reward.scrap, '#ffd25a');
      if (e.def.reward.ether) this.fx.text(e.x, e.y - e.r - 14, '+' + e.def.reward.ether + ' Éter', '#7fd0ff');
      this.fx.wreck(e);
      if (!e.flying) {
        if (this.scars.length >= 18) this.scars.shift();
        this.scars.push({x:e.x,y:e.y+e.r,time:this.time});
      }
      this.fx.debris(e.x, e.y, boss ? 18 : 5, e.flying ? '#c9a227' : '#5a3a26');
      this.fx.sparks(e.x, e.y, boss ? 30 : 6, '#ffd25a');
      this.fx.spawn('smoke', e.x, e.y, 0, -16, 1.4, boss ? 22 : 8, '#555', { grow: 9 });
      if (boss) {
        for (let i = 0; i < 6; i++) this.fx.explosion(e.x + (i - 2.5) * 16, e.y + ((i * 7) % 3 - 1) * 14, 44);
        this.shake = 14;
      }
      this.emit('kill', e);
    }
    enemyLeaked(e) {
      this.waves.alive[e.wave]--;
      const damage = this.map.stopBoss && e.def.boss ? this.integrity : Math.min(this.integrity,e.def.baseDamage);
      this.lastBreach = {type:e.type,wave:e.wave+1,damage};
      this.integrity -= damage;
      this.baseHit = 0.6;
      const b = this.map.base;
      this.fx.explosion(b.x - 20, b.y, 30);
      this.fx.ring(b.x, b.y, 70, '#ff5a3c', 0.5);
      this.shake = Math.max(this.shake, e.def.boss ? 14 : 5);
      this.emit('basehit', e);
    }
    bossStomp(e) {
      for (const t of this.towers) {
        if (Math.hypot(t.x - e.x, t.y - e.y) <= e.def.stompRadius) t.stun = e.def.stompStun;
      }
      this.fx.ring(e.x, e.y, e.def.stompRadius, '#ffb347', 0.6);
      this.fx.ring(e.x, e.y, e.def.stompRadius * 0.6, '#fff', 0.45);
      this.fx.debris(e.x, e.y + e.r * 0.5, 10, '#6b5a4a');
      this.shake = Math.max(this.shake, 9);
      this.emit('stomp', e);
    }

    /* ---------- seleção ---------- */
    selectSlot(id) { this.selectedSlot = id; this.selectedEnemy = null; this.emit('select'); }
    selectEnemy(e) { this.selectedEnemy = e ? e.id : null; this.selectedSlot = null; if (e) e.showBar = 4; this.emit('select'); }
    deselect() { this.selectedSlot = null; this.selectedEnemy = null; this.emit('select'); }
    enemyById(id) { return this.enemies.find((e) => e.id === id) || null; }
    enemyNear(x, y, extra) {
      let best = null, bd = 1e9;
      for (const e of this.enemies) {
        const d = Math.hypot(e.x - x, e.y - y);
        if (d <= e.r + extra && d < bd) { bd = d; best = e; }
      }
      return best;
    }

    /* ---------- loop de simulação (passo fixo) ---------- */
    update(dt) {
      this.time += dt;
      if (this.shake > 0) this.shake = Math.max(0, this.shake - 28 * dt);
      if (this.baseHit > 0) this.baseHit -= dt;
      this.fx.update(dt);
      while (this.scars.length && this.time-this.scars[0].time>3) this.scars.shift();
      if (this.map.routes && !this.ended) this.ambient(dt);
      if (this.ended) return;
      this.waves.update(dt);
      for (const e of this.enemies) e.update(dt);
      for (const t of this.towers) t.update(dt);
      this.projectiles.update(dt);
      if (this.enemies.some((e) => !e.alive)) this.enemies = this.enemies.filter((e) => e.alive);
      if (this.selectedEnemy && !this.enemyById(this.selectedEnemy)) this.selectedEnemy = null;
      if (this.integrity > 0) this.checkWaveClears();
      this.checkEnd();
    }
    ambient(dt) {
      this.ambientT -= dt;
      if (this.ambientT > 0) return;
      this.ambientT = 0.45;
      // Only the locomotive vents remain in the painted rail sectors.
      this.fx.steam(this.map.base.x + 28, this.map.base.y - 41, 0, -26);
    }
    checkWaveClears() {
      const w = this.waves;
      let cleared = false;
      const wasActive = this.postActive;
      for (let i = 0; i < w.next; i++) {
        if (w.cleared[i] || w.spawning(i) || w.alive[i] > 0) continue;
        w.cleared[i] = true;
        cleared = true;
        if (this.map.automatic && !w.allStarted) this.gate = w.next % 2 ? 'corridor' : 'yard';
        const scrap = CFG.waveBonusScrap(i + 1), ether = this.map.waves[i].ether;
        this.econ.gain({ scrap, ether });
        this.emit('waveclear', { index: i, scrap, ether });
      }
      if (wasActive && !this.postActive) this.emit('handover', this.postHP > 0);
      if (cleared) this.autosave();
    }
    checkEnd() {
      if (this.integrity <= 0) return this.finish(false);
      const w = this.waves;
      if (w.allStarted && w.pending === 0 && this.enemies.length === 0 && w.cleared.every(Boolean)) this.finish(true);
    }
    finish(won) {
      if (this.ended) return;
      if (won && this.map.routes) this.departedAt = this.time;
      this.finishedAt = this.time;
      this.state = won ? 'won' : 'lost';
      this.result = {
        postSaved:won && this.postHP>0, lastBreach:this.lastBreach,
        bossKilled: this.bossKilled, won, wave: won ? this.map.waves.length : this.waves.next,
        integrity: this.integrity, maxIntegrity: this.maxIntegrity,
        stars: won ? SB.Economy.starsFor(this.integrity, this.maxIntegrity) : 0,
        scrap: this.econ.earnedScrap, ether: this.econ.earnedEther, kills: this.kills
      };
      this.deselect();
      this.emit('end', this.result);
    }
  }
  SB.Game = Game;
})();
