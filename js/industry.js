/* Ciclo de combate da Grande Atualização. Tempos em segundos de simulação. */
(function (S) {
  'use strict';
  const F = S.Forge,
    dist = F.dist;
  const hold = (e, key, n) => {
    if (e.alive) e.affliction[key] = Math.max(e.affliction[key] || 0, n);
  };
  const around = (t, e) => e.alive && Math.hypot(t.x - e.x, t.y - 26 - e.y) <= t.stats.range + e.r * 0.5;
  const pulse = (t, r, color) => t.game.fx.ring(t.x, t.y - 24, r, color, 0.42);
  const note = (e, i) => {
    const g = e.game;
    if (!g.discoveries) g.discoveries = new Set();
    if (!g.discoveries.has(i)) {
      g.discoveries.add(i);
      g.emit('reaction', i);
    }
  };
  F.push = (e, n) => {
    if (!e.alive || e.flying || e.def.boss || e.affliction.immune) return;
    e.d = Math.max(0, e.d - n);
    e.place();
    hold(e, 'immune', 2.5);
  };
  function lock(e, key, duration) {
    if (e.affliction.immune || e.def.boss) return;
    hold(e, key, duration);
    hold(e, 'immune', duration + 2);
  }
  function interrupt(e) {
    if (e.affliction.silence) return;
    hold(e, 'silence', 3);
    if (e.stompT) e.stompT = e.def.stompEvery;
    if (e.signalT) e.signalT = e.def.signalEvery;
    e.abilityTime = 0;
    e.hasteT = 0;
  }
  F.harm = (e, amount, type, o) => {
    const a = e.affliction;
    if (type === 'electric') {
      hold(e, 'electric', 2);
      if (a.ether) {
        interrupt(e);
        a.ether = a.electric = 0;
        note(e, 3);
      }
      if (a.wet && !o?.jump) {
        const next = e.game.enemies.find((x) => x.alive && x !== e && dist(x, e) < 85);
        if (next) {
          a.wet = 0;
          e.game.fx.arc([
            { x: e.x, y: e.y },
            { x: next.x, y: next.y },
          ]);
          next.damage(amount * 0.4, 'electric', { jump: true });
          note(e, 0);
        }
      }
    }
    if (a.freeze && ['bullet', 'physical', 'explosive', 'piercing', 'thermal'].includes(type)) {
      if (type === 'thermal' || e.burnT > 0) {
        e.burnT = 0;
        amount *= 1.65;
        note(e, 4);
      } else {
        amount *= a.fracture ? 1.8 : 1.45;
        note(e, 1);
        if (a.shatter)
          for (const x of e.game.enemies)
            if (x !== e && !x.flying && dist(e, x) < 78) {
              hold(x, 'chill', 3);
              x.applySlow(0.78, 1.5);
            }
      }
      a.fracture = a.shatter = 0;
      a.freeze = 0;
      e.slowT = 0;
      e.slowMul = 1;
    }
    const plate = e.plate;
    if (e.plate > 0) {
      const pierce = type === 'piercing' || o?.armorPen > 0;
      if (a.corrosion && pierce) note(e, 2);
      e.plate = Math.max(0, e.plate - amount * (a.corrosion ? 1.4 : 0.3) * (pierce ? 1.6 : 1));
      if (!e.plate) {
        if (o?.transfer) {
          o.carry = Math.max(0, amount - plate / ((a.corrosion ? 1.4 : 0.3) * 1.6));
          o.transfer = false;
        }
        e.game.salvagePiece(e, true);
        e.game.fx.sparks(e.x, e.y, 8, '#ffa956');
      }
      if (!pierce) amount = Math.max(amount * 0.65, amount - 1);
    }
    if (type === 'ice' && e.type === 'sprinter') amount *= 1.25;
    if (type === 'thermal' && e.type === 'armored') amount *= 0.8;
    if (type === 'aether' && e.type === 'lantern') amount *= 0.7;
    if (a.weak) {
      amount *= 1.35;
      a.weak = 0;
    }
    if (plate && !e.plate && a.acidKey) {
      hold(e, 'weak', 3);
      a.acidKey = 0;
    }
    return amount;
  };
  F.tickEnemy = (e, dt) => {
    const a = e.affliction,
      g = e.game;
    for (const k in a) if (a[k] > 0) a[k] = Math.max(0, a[k] - dt);
    const dot = (a.bleed ? 9 : 0) + (a.poison ? 15 : 0) + (a.corrosion ? 4 : 0);
    if (dot) e.hurt(dot * dt);
    if (!e.alive) return;
    if (a.ether && a.electric) {
      interrupt(e);
      a.ether = a.electric = 0;
      note(e, 3);
    }
    if (a.freeze && e.burnT > 0) e.damage(14, 'thermal');
    if (a.silence || a.stun || a.freeze) {
      if (e.signalT) e.signalT += dt;
      if (e.stompT) e.stompT += dt;
      e.abilityTime = Math.max(-dt, e.abilityTime - dt);
    }
    if (
      !a.silence &&
      (e.type === 'riveter' || (g.map.region === 3 && e.type === 'sprinter')) &&
      !e.sabotaged &&
      e.progress() > 0.27
    ) {
      const t = g.towers.find((t) => dist(e, t) < 113 && !t.guard && !t.fault);
      if (t) {
        e.sabotaged = true;
        t.fault = e.type === 'riveter' ? 6 : 3;
        g.emit('radio', 'Sabotagem · ' + t.def.short + ' em reparo');
      }
    }
  };
  F.zone = (g, p, r, kind, ttl) => {
    const overlap = g.zones.find((z) => z.kind === kind && dist(z, p) < Math.min(z.r, r) * 0.5);
    if (overlap) {
      overlap.ttl = Math.max(overlap.ttl, ttl);
      overlap.r = Math.max(overlap.r, r);
      return;
    }
    if (g.zones.length >= 20) g.zones.shift();
    g.zones.push({ x: p.x, y: p.y, r, kind, ttl });
  };
  F.target = (t, enemies) => {
    const g = t.game;
    if (t.type === 'repair')
      return g.towers
        .filter((x) => x !== t && dist(x, t) < t.stats.range)
        .sort((a, b) => b.fault + b.stun + b.hot - (a.fault + a.stun + a.hot))[0];
    let best,
      score = -Infinity;
    for (const e of enemies) {
      if (!(e.flying ? t.def.air : t.def.ground) || !around(t, e)) continue;
      if (e.affliction.hidden && t.spec !== 'detect' && !t.modules.includes(6) && !e.markTime) continue;
      if (['gatling', 'scope'].includes(t.type) && S.blocked(g.map, t.x, t.y - 26, e.x, e.y)) continue;
      const p = e.progress(),
        d = dist(t, e),
        v = e.speedEff(),
        risk = ((e.def.boss ? 25 : e.def.baseDamage) * Math.max(v, 1)) / Math.max(e.path.length - e.d, 1);
      let value;
      if (e.id === t.focus) value = 1e10;
      else if (e.id === g.focus) value = 1e9;
      else
        switch (t.priority) {
          case 1:
            value = p;
            break;
          case 2:
            value = -p;
            break;
          case 3:
            value = -d;
            break;
          case 4:
            value = d;
            break;
          case 5:
            value = e.hp;
            break;
          case 6:
            value = -e.hp;
            break;
          case 7:
            value = v;
            break;
          case 8:
            value = 2 * e.flying + p;
            break;
          case 9:
            value = 2 * (e.plate > 0) + p;
            break;
          case 10:
            value = (e.def.boss ? 2 : 0) + p;
            break;
          case 11:
            value = risk;
            break;
          default:
            value =
              t.type === 'beacon'
                ? e.hp
                : t.type === 'scope'
                  ? risk + (e.markTime ? 2 : 0)
                  : t.spec === 'intercept'
                    ? 2 * e.flying + p
                    : t.type === 'alchemy'
                      ? 2 * (e.plate > 0) + p
                      : t.type === 'sky'
                        ? v + p
                        : p;
        }
      if (value > score) {
        score = value;
        best = e;
      }
    }
    return best;
  };
  F.tune = (t) => {
    const s = t.stats,
      m = t.modules || [];
    if (m.includes(0)) s.dmg *= 1.14;
    if (m.includes(1)) s.range *= 1.13;
    if (m.includes(2)) s.cd *= 0.88;
    if (m.includes(8)) {
      s.dmg *= 1.28;
      s.range *= 0.9;
    }
    if (m.includes(9)) {
      s.range *= 1.25;
      s.cd *= 1.12;
    }
    if (
      t.level >= 4 &&
      F.path(t) &&
      !['pierce', 'turbo', 'chain', 'static', 'wide', 'fire', 'ballast'].includes(t.spec)
    )
      s.cd *= 0.9;
  };
  F.tickTower = (t, dt) => {
    const g = t.game;
    for (const k of ['boost', 'guard', 'cool', 'ability', 'rest', 'busy'])
      if (t[k] > 0) t[k] = Math.max(0, t[k] - dt);
    if (t.fault > 0) {
      t.fault = Math.max(0, t.fault - dt * (t.modules.includes(7) ? 2 : 1));
      return true;
    }
    if (t.work > 0) {
      t.work = Math.max(0, t.work - dt);
      if (!t.work) {
        if (t.pending) g.promote(t, t.pending);
        g.autosave();
      } else if (!t.pending || t.level === 4) return true;
    }
    const efficient = t.modules.includes(5);
    t.fuel = Math.min(100, t.fuel + dt * (efficient ? 17 : 12));
    t.hot = Math.max(0, t.hot - dt * (t.modules.includes(4) ? 18 : 10));
    if (t.rest > 0) return true;
    if (t.boost || g.power) t.cd -= dt * 0.4;
    if (t.ability && t.spec === 'turbo') t.cd -= dt * 0.7;
    if ((t.type === 'aether' && t.fuel < 20) || (t.spec === 'surge' && t.fuel < 16)) return true;
    if (t.spec === 'detect' && t.level >= 4)
      for (const e of g.enemies) if (around(t, e)) e.affliction.hidden = 0;
    return false;
  };
  F.trigger = (t, target) => {
    const g = t.game,
      p = F.path(t);
    if (t.level !== 5 || !p?.active || t.cool || t.fault || t.work || t.rest || t.stun > 0 || !g.enemiesLeft)
      return false;
    const e = target || F.target(t, g.enemies),
      list = g.enemies.filter((x) => around(t, x) && (x.flying ? t.def.air : t.def.ground));
    const near = g.towers.filter((a) => a !== t && dist(t, a) <= t.stats.range);
    if (!e || (!list.length && t.type !== 'repair')) return false;
    switch (t.spec) {
      case 'turbo':
        t.hot = 0;
        break;
      case 'intercept':
        if (!list.some((x) => x.flying && x.progress() > 0.5)) return false;
        t.focus = list.find((x) => x.flying && x.progress() > 0.5).id;
        break;
      case 'wide':
        for (const x of list)
          if (dist(x, e) < t.stats.splash * 1.4) x.damage(t.stats.dmg * 0.65, 'explosive');
        break;
      case 'fire':
        F.zone(g, e, 84, 'burn', 6);
        break;
      case 'quake':
      case 'echo':
        list.forEach(interrupt);
        break;
      case 'static':
        list.forEach((x) => lock(x, 'root', 2));
        break;
      case 'surge':
        if (t.fuel < 95) return false;
        t.fuel = 0;
        e.damage(t.stats.dmg * 4, 'electric');
        break;
      case 'push':
        list.forEach((x) => F.push(x, 82));
        break;
      case 'mist':
        F.zone(g, e, 104, 'wet', 8);
        break;
      case 'detect':
        list.forEach((x) => {
          x.affliction.hidden = 0;
          x.markTime = 4;
        });
        break;
      case 'relay':
        if (!near.length || !g.focus) return false;
        near.forEach((x) => {
          x.cd = 0;
          x.boost = 3;
        });
        break;
      case 'poison':
        if (!list.some((x) => x.affliction.poison)) return false;
        list.forEach((x) => {
          if (!x.def.boss) hold(x, 'poison', 6);
        });
        break;
      case 'bath':
        F.zone(g, e, 90, 'acid', 8);
        break;
      case 'block':
        list.slice(0, 4).forEach((x) => lock(x, 'root', 2.4));
        break;
      case 'patrol':
        list.forEach((x) => x.damage(72, 'physical'));
        break;
      case 'drone':
      case 'fix':
        if (!near.some((x) => x.fault || x.stun > 0)) return false;
        near.forEach((x) => {
          x.fault = x.stun = 0;
          x.guard = 4;
        });
        break;
      case 'floor':
        F.zone(g, e, 113, 'ice', 7);
        break;
      case 'net':
        list.forEach((x) => x.damage(45, 'electric'));
        break;
      case 'star':
        e.damage(t.stats.dmg * 2, 'piercing');
        break;
      case 'steam':
        if (!near.length || t.fuel < 50) return false;
        t.fuel -= 50;
        near.forEach((x) => {
          x.fuel = Math.min(100, x.fuel + 50 / near.length);
          x.hot = 0;
        });
        break;
      case 'stabilize':
        if (!near.length || t.fuel < 55) return false;
        t.fuel = 0;
        near.forEach((x) => (x.guard = 9));
        break;
      case 'prism': {
        if (t.fuel < 95) return false;
        t.fuel = 0;
        const marked = list.filter((x) => x.markTime > 0);
        if (!marked.length) marked.push(e);
        for (const x of marked) x.damage(350 / marked.length, 'aether');
        break;
      }
      default:
        return false;
    }
    t.cool = 18;
    t.ability = 4;
    pulse(t, 85, '#ffda78');
    g.fx.text(t.x, t.y - 64, p.ult, '#ffed9b');
    return true;
  };
  F.fire = (t, e) => {
    const g = t.game,
      s = t.stats,
      k = t.spec,
      v = t.level === 5,
      iv = t.level >= 4;
    if (v && !t.manual) F.trigger(t, e);
    if (!e.alive && t.type !== 'repair') return true;
    if (k === 'turbo' || k === 'fire') {
      t.hot += k === 'fire' ? 32 : 1.7;
      if (t.hot >= 100) {
        t.hot = 100;
        t.rest = 2;
        t.hot = 24;
      }
    }
    if (t.modules.includes(3) && e.alive) e.applyBurn(5, 2);
    if (t.type === 'aether' || k === 'surge') t.fuel = Math.max(0, t.fuel - (k === 'surge' ? 16 : 32));
    if (t.type === 'gatling') {
      if (k === 'intercept' && e.flying) t.cd *= t.ability ? 0.38 : 0.64;
      return false;
    }
    if (t.type === 'cannon') return false;
    if (t.type === 'tesla') {
      if (k === 'static' && e.slowT) lock(e, 'root', 0.7);
      if (k === 'chain' && v && e.affliction.wet)
        for (const x of g.enemies.filter((x) => x !== e && dist(e, x) < 82).slice(0, 2))
          x.damage(s.dmg * 0.6, 'electric', { jump: true });
      return false;
    }
    if (t.type === 'condenser') {
      for (const x of g.enemies)
        if (around(t, x) && !x.flying) {
          if (k === 'push') F.push(x, iv ? 36 : 25);
          if (k === 'mist') hold(x, 'wet', iv ? 4 : 2.8);
          if (k === 'ballast' && v && x === e && !x.def.boss) {
            x.hasteT = 0;
            hold(x, 'root', 0.36);
          }
        }
      return false;
    }
    if (t.type === 'beacon') {
      if (k === 'analyze') {
        e.markTime = iv ? 3 : 2;
        if (v) hold(e, 'weak', 3);
      }
      if (k === 'detect') e.affliction.hidden = 0;
      if (k === 'relay') for (const x of g.towers) if (x !== t && dist(t, x) < s.range) x.boost = iv ? 2 : 1;
      return false;
    }
    t.shots++;
    t.flash = 0.22;
    t.kick = 1;
    t.busy = 0.85;
    if (t.type === 'repair') {
      e.fault = Math.max(0, e.fault - (k === 'fix' ? 5 : 1.5));
      e.stun = 0;
      e.boost = 2;
      e.hot = Math.max(0, e.hot - 40);
      if (iv && k === 'fix') {
        const a = g.towers.find((x) => x !== e && x.fault && dist(t, x) < s.range);
        if (a) a.fault = Math.max(0, a.fault - 2);
      }
      if (k === 'steam') e.rest = 0;
    } else {
      const a = e.affliction;
      switch (t.type) {
        case 'alchemy':
          for (const x of g.enemies)
            if (!x.flying && x.alive && dist(e, x) < 50) {
              hold(x, 'corrosion', iv ? 5 : 3);
              if (k === 'poison' && !x.def.boss) hold(x, 'poison', iv ? 5 : 3);
              if (k === 'acid' && x.plate) {
                x.plate = Math.max(0.01, x.plate - 22);
                if (v) hold(x, 'acidKey', 5);
              }
              if (x !== e) x.damage(s.dmg * 0.45, 'physical');
            }
          if (k === 'bath') F.zone(g, e, 56, 'acid', iv && a.wet ? 6 : 3);
          break;
        case 'automata':
          t.unit = { x: e.x, y: e.y, until: g.time + 1.9 };
          if (k === 'patrol' && !e.def.boss) hold(e, 'bleed', 3);
          if (k === 'drone') {
            const ally = g.towers.find((x) => x !== t && dist(t, x) < s.range && (x.fault || x.stun));
            if (ally) {
              ally.fault = Math.max(0, ally.fault - 2);
              ally.stun = 0;
            }
          } else if (k !== 'patrol') lock(e, 'root', k === 'block' ? 1.6 : 0.6);
          break;
        case 'ice':
          if (k === 'floor') F.zone(g, e, iv ? 70 : 52, 'ice', iv ? 4 : 2);
          if (k === 'break') {
            hold(e, 'fracture', v ? 6 : 3);
            if (v) hold(e, 'shatter', 6);
          }
          if (e.burnT) {
            e.burnT = 0;
            e.damage(28, 'thermal');
            note(e, 4);
          }
          e.applySlow(0.64, 2.6);
          if (a.chill && !a.immune) {
            lock(e, 'freeze', k === 'frost' ? 2 : 1);
            if (v && k === 'frost') interrupt(e);
          }
          hold(e, 'chill', iv ? 4 : 2);
          break;
        case 'sky':
          if (k === 'echo') {
            hold(e, 'confused', 2);
            e.hasteT = 0;
          }
          if (k === 'net')
            for (const x of g.enemies)
              if (x !== e && x.flying && dist(x, e) < 92) x.damage(s.dmg * 0.5, 'electric');
          if (k === 'watch' && v && !t.cool && e.speedEff() > 80) {
            e.damage(s.dmg, 'physical');
            t.cool = 5;
          }
          break;
        case 'scope':
          if (k === 'atlas') {
            const alt = g.enemies.find((x) => x !== e && around(t, x));
            if (alt) alt.markTime = 2;
            if (v && e.hp <= s.dmg) t.cd *= 0.3;
          }
          if (k === 'crack' && e.thick) {
            if (v) e.markTime = 2;
            hold(e, 'weak', 2);
          }
          break;
        case 'aether':
          if (k === 'stabilize') for (const x of g.towers) if (dist(x, t) < s.range) x.guard = 1.8;
          if (k === 'prism') {
            const alt = g.enemies.find((x) => x !== e && around(t, x) && x.markTime);
            if (alt) alt.damage(s.dmg * 0.5, 'aether');
          }
          hold(e, 'ether', k === 'contagion' ? 7 : 3);
          if (k === 'contagion' && v && a.electric) {
            interrupt(e);
            e.damage(s.dmg, 'aether');
          }
          break;
      }
      e.damage(s.dmg, s.type);
    }
    t.link = { x: e.x, y: e.y - (e.slot ? 22 : 0) };
    g.fx.sparks(e.x, t.link.y, 5, t.type === 'alchemy' ? '#dafa74' : '#8ee3fc');
    g.emit('shot', { type: 'tesla' });
    return true;
  };
})(window.SB);
