/* A partida clássica é preservada até o fim de uma tentativa anterior à v0.9.23. */
(function (S) {
  'use strict';
  const F = S.Forge,
    fail = (reason) => ({ ok: false, reason }),
    ok = { ok: true };
  const properties = [
    'modules',
    'priority',
    'manual',
    'fuel',
    'hot',
    'rest',
    'work',
    'fault',
    'cool',
    'ability',
    'cd',
    'etherPaid',
    'boost',
    'busy',
    'guard',
    'stun',
    'pending',
  ];
  class Defense extends S.Game {
    newRun(opts = {}) {
      const r = opts.snapshot;
      this.modern = !r || r.edition === 23;
      super.newRun(opts);
      if (!this.modern) return;
      this.map = F.map(this.map.id, true);
      this.waves.reset(r?.nextWave || 0);
      const progress = S.Save.data ? S.WORLD_ONE.filter((m) => S.Save.level(m.id).done).length : 0;
      this.kit = r?.kit?.length ? r.kit : F.kit(this.map);
      this.scan = r?.scan || (this.map.training ? 3 : 1 + (progress >= 2) + (progress >= 4));
      this.crew = r?.crew || Array(8).fill(false);
      this.lastStand = r?.lastStand || false;
      this.clearance = this.map.training ? 8 : Math.min(8, 3 + progress + (this.map.region ? 1 : 0));
      this.power = r?.power || 0;
      this.shield = r?.shield || 0;
      this.wind = r?.wind ?? Math.floor(Math.random() * 3);
      this.advance = r?.advance !== false;
      this.clock = r?.clock ?? null;
      this.discoveries = new Set();
      const known = new Set();
      this.debuts = this.map.waves.map(({ groups }) => {
        const debut = groups.some((g) => !known.has(g.t));
        for (const g of groups) known.add(g.t);
        return debut;
      });
      this.focus = null;
      this.zones = [];
      this.salvage = {};
      this.crisis = false;
      if (this.map.training) this.econ.ether = 99;
      for (const t of this.towers) {
        F.cleanTower(
          t,
          r.towers.find((v) => v.slot === t.slot.id),
        );
        t.recalc();
      }
    }
    serialize() {
      const s = super.serialize();
      if (this.modern) {
        for (const k of ['crew', 'kit', 'lastStand', 'advance', 'scan', 'power', 'shield', 'clock', 'wind'])
          s[k] = this[k];
        s.edition = 23;
        for (const row of s.towers) for (const key of properties) row[key] = this.towerAt(row.slot)[key];
      }
      return s;
    }
    canSnapshot() {
      return !this.map.training && super.canSnapshot();
    }
    get concurrent() {
      return this.waves.cleared.slice(0, this.wave).filter((v) => !v).length;
    }
    get interval() {
      return (
        this.modern &&
        this.wave > 0 &&
        !this.waves.allStarted &&
        !this.map.prologue &&
        !this.debuts[this.wave] &&
        this.wave !== this.map.assignment.split &&
        !this.map.waves[this.wave].groups.some((g) => S.ENEMIES[g.t].boss) &&
        (!this.map.routes || this.map.automatic || this.map.training)
      );
    }
    canStartWave() {
      if (!this.modern) return super.canStartWave();
      if (this.ended || !this.waves.canStart()) return false;
      if (!this.enemiesLeft) return true;
      return !!(this.interval && !this.map.routes && this.concurrent < 2 && this.clock > 0);
    }
    get reward() {
      return this.interval && this.clock > 0 ? Math.floor(this.clock) : 0;
    }
    startWave() {
      if (!this.modern) return super.startWave();
      if (!this.canStartWave()) return false;
      const n = this.reward;
      const started = super.startWave();
      if (started) this.clock = null;
      if (started && n) {
        this.econ.gain({ scrap: n });
        this.emit('radio', 'Antecipação · +' + n + ' sucata');
      }
      return started;
    }
    build(slot, type) {
      if (!this.modern) return super.build(slot, type);
      const point = this.map.slots.find((s) => s.id === slot);
      if (!point || !this.kit.includes(type) || this.towerAt(slot) || this.ended) return fail('invalid');
      const cost = S.TOWERS[type].cost;
      if (!this.econ.spend({ scrap: cost })) return fail('scrap');
      const t = new S.Tower(this, point, type, 1, null, cost);
      F.cleanTower(t);
      t.work = this.enemiesLeft ? 2 : 0;
      t.cd = 0.25;
      this.addTower(t);
      this.fx.ring(t.x, t.y, 40, '#ffd25a', 0.4);
      this.emit('build', t);
      this.autosave();
      return { ok: true, tower: t };
    }
    promote(t, spec) {
      t.level++;
      if (t.level === 3) t.spec = spec;
      t.pending = null;
      t.work = 0;
      t.recalc();
      this.fx.ring(t.x, t.y - 24, 44, '#5fd0ff', 0.45);
      this.emit('upgrade', t);
    }
    upgrade(id, spec) {
      if (!this.modern) return super.upgrade(id, spec);
      const t = this.towerAt(id);
      if (!t || this.ended || t.level >= 5 || t.work > 0 || t.fault > 0) return fail('invalid');
      if (t.level === 2 && !Object.hasOwn(F.book[t.type].paths, spec)) return fail('spec');
      const price = S.Upgrades.nextCost(t);
      if (!this.econ.spend(price)) return fail(this.econ.scrap < price.scrap ? 'scrap' : 'ether');
      t.invested += price.scrap;
      t.etherPaid += price.ether;
      if (this.enemiesLeft && t.level > 1) {
        t.work = t.level === 4 ? 3 : 2;
        t.pending = t.level === 2 ? spec : 'up';
      } else this.promote(t, spec);
      this.autosave();
      return ok;
    }
    change(t, key) {
      if (
        !this.modern ||
        this.ended ||
        !t ||
        this.enemiesLeft ||
        t.level < 3 ||
        key === t.spec ||
        t.work ||
        t.fault ||
        !Object.hasOwn(F.book[t.type].paths, key) ||
        !this.econ.spend({ scrap: Math.ceil(t.invested / 4) })
      )
        return false;
      t.spec = key;
      t.recalc();
      this.autosave();
      return true;
    }
    sell(id) {
      const t = this.towerAt(id);
      if (!this.modern || !t) return super.sell(id);
      if (this.ended || t.work) return fail('busy');
      const refund=S.Economy.refund(t,true,this.wave);
      this.econ.ether += refund.ether;
      if (this.wave) return {...super.sell(id),ether:refund.ether};
      const value = refund.scrap;
      this.econ.scrap += value;
      this.towers.splice(this.towers.indexOf(t), 1);
      delete this.slotTower[id];
      this.emit('sell', { tower: t, value });
      this.autosave();
      return { ok: true, value, ether:refund.ether };
    }
    equip(t, index) {
      if (!this.modern || this.enemiesLeft || !F.modules[index] || t.work || t.level < 2) return false;
      if (index === 9 && !this.map.training && !S.Save.level(S.ECHO[1].id).done) return false;
      const i = t.modules.indexOf(index);
      if (i >= 0) t.modules.splice(i, 1);
      else if (t.modules.length < (t.level >= 4 ? 2 : 1)) t.modules.push(index);
      else return false;
      t.recalc();
      this.autosave();
      return true;
    }
    spawnEnemy(type, i) {
      super.spawnEnemy(type, i);
      if (!this.modern) return;
      const e = this.enemies.at(-1);
      e.plate = type === 'armored' ? 55 : type === 'boss' ? 140 : 0;
      e.thick = e.plate > 0;
      e.affliction = {};
      if (this.map.region && type === 'boss') e.hp = e.maxHp = 1450 + 350 * this.map.region;
      if (this.map.region === 1 && !e.flying && this.gate === 'corridor') e.affliction.wet = 20;
      if (this.map.region === 2 && e.flying) e.markTime = 4;
      if (this.map.region === 3 && type === 'sprinter') e.affliction.hidden = 3;
      if (this.map.region && this.wind === 2 && type === 'crawler' && i > 1 && e.id % 5 === 0) e.hasteT = 2;
    }
    enemyLeaked(e) {
      if (!this.modern) return super.enemyLeaked(e);
      if (this.shield > 0 && !e.def.boss) {
        this.waves.alive[e.wave]--;
        this.fx.text(e.x, e.y, 'Protegido', '#76daff');
        return;
      }
      super.enemyLeaked(e);
      if (!this.crisis && this.integrity > 0 && this.integrity <= this.maxIntegrity * 0.25) {
        this.crisis = true;
        this.emit('critical');
      }
    }
    salvagePiece(e, broken) {
      if (
        !this.modern ||
        !this.towers.some(
          (t) => t.spec === 'salvage' && t.work <= 0 && !t.fault && F.dist(e, t) < t.stats.range,
        )
      )
        return;
      const row = (this.salvage[e.wave] ??= { total: 0 });
      if (!broken && row.kill) return;
      row[broken ? 'plate' : 'kill'] = true;
      const extra =
        row.kill && row.plate && !row.lot && this.towers.some((t) => t.spec === 'salvage' && t.level === 5);
      if (extra) row.lot = true;
      const n = Math.min(10 - row.total, extra ? 4 : 2);
      if (n) {
        row.total += n;
        this.econ.gain({ scrap: n });
        this.fx.text(e.x, e.y - 22, '+' + n + ' peças', '#ffdd77');
      }
    }
    enemyKilled(e) {
      this.salvagePiece(e, false);
      super.enemyKilled(e);
    }
    assist(i) {
      if (!this.modern || this.ended || !this.enemiesLeft || i < 0 || i >= this.clearance || this.crew[i])
        return false;
      if (i === 0 && this.integrity >= this.maxIntegrity) return false;
      if (i === 1 && !this.towers.length) return false;
      if (i === 4 && !this.towers.some((t) => t.stun > 0 || t.fault > 0 || t.rest > 0)) return false;
      if ([2, 6, 7].includes(i) && !this.enemies.length) return false;
      this.crew[i] = true;
      if (i === 0) this.integrity = Math.min(this.maxIntegrity, this.integrity + 5);
      if (i === 1) this.power = 8;
      if (i === 2) for (const e of this.enemies) if (!e.flying) F.push(e, 62);
      if (i === 3) this.shield = 6;
      if (i === 4) for (const t of this.towers) t.fault = t.stun = t.rest = t.hot = 0;
      if (i === 5) this.econ.gain({ scrap: 65 });
      if (i === 6)
        for (const e of this.enemies)
          if (!e.flying) {
            e.applySlow(0.42, 6);
            e.affliction.wet = 6;
          }
      if (i === 7)
        for (const e of this.enemies) {
          e.affliction.ether = 6;
          e.damage(88, 'aether');
        }
      this.emit('radio', 'Tripulação · ' + F.defaultGear[i]);
      return true;
    }
    stand() {
      const i = this.crew.findIndex((used, k) => k < this.clearance && !used);
      if (
        !this.modern ||
        this.ended ||
        this.lastStand ||
        this.integrity > this.maxIntegrity * 0.25 ||
        i < 0 ||
        !this.enemiesLeft
      )
        return false;
      this.crew[i] = this.lastStand = true;
      this.shield = 6;
      this.power = 10;
      return true;
    }
    update(dt) {
      if (this.modern && !this.ended) {
        this.power = Math.max(0, this.power - dt);
        this.shield = Math.max(0, this.shield - dt);
        for (const z of this.zones) {
          z.ttl -= dt;
          for (const e of this.enemies)
            if (e.alive && !e.flying && F.dist(e, z) <= z.r) {
              if (z.kind === 'burn') e.applyBurn(12, 0.5);
              if (z.kind === 'wet') e.affliction.wet = 2;
              if (z.kind === 'ice') e.applySlow(0.55, 0.5);
              if (z.kind === 'acid') e.affliction.corrosion = 3;
            }
        }
        if (this.zones.some((z) => z.ttl <= 0)) this.zones = this.zones.filter((z) => z.ttl > 0);
        if (
          this.interval &&
          !this.waves.pending &&
          (!this.enemies.length || !this.map.routes) &&
          this.concurrent < 2
        ) {
          if (this.clock == null) this.clock = 10;
          this.clock = Math.max(0, this.clock - dt);
          if (this.clock === 0 && !this.enemies.length && this.advance) this.startWave();
        }
      }
      super.update(dt);
    }
  }
  S.Defense = Defense;
})(window.SB);
