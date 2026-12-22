/* STEAMBOUND — salvamento local (LocalStorage) com validação e migração. */
(function () {
  'use strict';
  const SB = window.SB;
  const KEY = 'steambound.save';
  const PROFILE_INDEX = KEY + '.profiles';
  const VERSION = 1;
  let profiles = { active: '', entries: [] }, profileProtection = '';
  const BACKUP_MAX_BYTES = 131072;
  // Igual à codificação UTF-8 (inclusive pares substitutos e caracteres isolados).
  function utf8Size(text) {
    let bytes=0;
    for (const char of text) { const n=char.codePointAt(0); bytes+=n<128?1:n<2048?2:n<65536?3:4; }
    return bytes;
  }
  const record = value => !!value && typeof value === 'object' && !Array.isArray(value);
  function progressKey() {
    return profiles.active ? KEY + '.profile.' + profiles.active : KEY;
  }
  function loadProfiles() {
    profileProtection = '';
    try {
      const raw = window.localStorage.getItem(PROFILE_INDEX);
      if (raw === null) { profiles = { active:'', entries:[] }; return; }
      const index = JSON.parse(raw);
      if (!record(index) || !Array.isArray(index.entries) || typeof index.active !== 'string' ||
          index.entries.some(p => !record(p) || typeof p.name !== 'string' || !p.name.trim() ||
            typeof p.id !== 'string' || !/^[a-f0-9]{32}$/.test(p.id)) ||
          new Set(index.entries.map(p=>p.id)).size !== index.entries.length ||
          (index.active && !index.entries.some(p=>p.id===index.active))) throw new Error('invalid index');
      profiles = { entries:index.entries, active:index.active };
    } catch (_) {
      profileProtection = 'Índice de perfis indisponível ou ilegível. Reabra o jogo; nenhum perfil será substituído.';
    }
  }
  function persistProfiles(index) {
    if (profileProtection) throw new Error(profileProtection);
    window.localStorage.setItem(PROFILE_INDEX, JSON.stringify(index));
    profiles = index;
    memoryStore = null;
  }
  let memoryStore = null; // reserva quando o LocalStorage não está disponível

  const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const num = (x, min, max, def) => {
    if (typeof x !== 'number' && typeof x !== 'string') return def;
    if (typeof x === 'string' && !x.trim()) return def;
    x = Number(x);
    return Number.isFinite(x) ? Math.min(max, Math.max(min, x)) : def;
  };

  function defaults() {
    return {
      v: VERSION, gears: 0, engineer: null, logistics: SB.Logistics.defaults(),
      workshop: { scrap: 0, integrity: 0, damage: 0 },
      levels: {},
      settings: { volume: 0.7, muted: false, music: true, quality: 'high' },
      seen: { intro: false, enemies: {} },
      run: null
    };
  }

  // Legacy checkpoints without a map ID refer to the original first sector only.
  // Never use the gameplay fallback for an explicit, unrecognized checkpoint ID.
  function checkpointMap(r) {
    if (!r || typeof r !== 'object') return null;
    const modern = r.edition === 23;
    if (r.edition !== undefined && !modern) return null;
    if (modern && !SB.Forge) return null;
    const classic = [SB.PROLOGUE, ...SB.WORLD_ONE, ...SB.ECHO];
    if (r.mapId === undefined && !modern) return SB.MAP;
    if (typeof r.mapId !== 'string') return null;
    if (!classic.some(m => m.id === r.mapId) &&
        !(modern && SB.Forge.extras.some(m => m.id === r.mapId))) return null;
    return modern ? SB.Forge.map(r.mapId, true) : SB.mapFor(r.mapId);
  }

  function incompatible(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return 'Salvamento ilegível.';
    if (raw.v !== undefined && raw.v !== VERSION) return 'Versão de salvamento incompatível.';
    if (raw.run != null && (!Array.isArray(raw.run.towers) || !checkpointMap(raw.run))) return 'Fase ou edição do checkpoint incompatível.';
    return '';
  }

  function validateRun(r) {
    if (!r || typeof r !== 'object' || !Array.isArray(r.towers)) return null;
    const modern = r.edition === 23 && SB.Forge;
    const map = checkpointMap(r);
    if (!map || map.training) return null;
    if (num(r.integrity, 0, 99, 1) === 0 || num(r.nextWave, 0, map.waves.length, 0) === map.waves.length) return null;
    const allowedTowers = modern ? SB.Forge.ids : SB.towersFor(map);
    const towers = [];
    const used = new Set();
    for (const t of r.towers) {
      if (!t || !allowedTowers.includes(t.type) || used.has(t.slot)) continue;
      if (!map.slots.some((s) => s.id === t.slot)) continue;
      const def = SB.TOWERS[t.type];
      const level = Math.round(num(t.level, 1, modern ? 5 : 4, 1));
      const spec = level >= 3 && typeof t.spec === 'string' && hasOwn(def.specs, t.spec) ? t.spec : null;
      if (level >= 3 && !spec) continue;
      used.add(t.slot);
      const saved = { slot: t.slot, type: t.type, level, spec, invested: num(t.invested, 0, 99999, def.cost) };
      towers.push(modern ? SB.Forge.cleanTower(saved,t) : saved);
    }
    const maxIntegrity = Math.round(num(r.maxIntegrity, 1, 99, SB.CONFIG.baseIntegrity));
    return {
      ...(modern ? SB.Forge.cleanRun(r,map) : {}),
      postHP:Math.round(num(r.postHP,0,3,3)),
      signalSide:r.signalSide===1?1:0,
      lastBreach:r.lastBreach && hasOwn(SB.ENEMIES,r.lastBreach.type) ? {
        type:r.lastBreach.type, wave:Math.round(num(r.lastBreach.wave,1,map.waves.length,1)),
        damage:Math.round(num(r.lastBreach.damage,0,99,0))} : null,
      mapId: map.id, gate: map.routes && r.gate === 'corridor' ? 'corridor' : 'yard',
      committedGate: r.committedGate === 'corridor' ? 'corridor' : 'yard',
      switchesLeft: map.switches ? Math.round(num(r.switchesLeft, 0, map.switches, map.switches)) : undefined,
      towers,
      scrap: Math.floor(num(r.scrap, 0, 999999, 0)),
      ether: Math.floor(num(r.ether, 0, 999, 0)),
      maxIntegrity,
      integrity: Math.round(num(r.integrity, 1, maxIntegrity, maxIntegrity)),
      nextWave: Math.round(num(r.nextWave, 0, map.waves.length - 1, 0)),
      earnedScrap: Math.floor(num(r.earnedScrap, 0, 9999999, 0)),
      earnedEther: Math.floor(num(r.earnedEther, 0, 9999, 0)),
      kills: Math.floor(num(r.kills, 0, 999999, 0)),
      dmgBonus: num(r.dmgBonus, 0, 2, 0)
    };
  }

  /** valida e completa dados vindos do armazenamento (ausentes, corrompidos ou antigos) */
  function identity(raw) {
    if (typeof raw?.name !== 'string') return null;
    const name = raw.name.replace(/[\u0000-\u001F\u007F-\u009F\u202A-\u202E\u2066-\u2069]/g, '').trim();
    if (!name || name.length > 24) return null;
    const gender = ['feminine','masculine','nonbinary'].includes(raw.gender) ? raw.gender : 'unspecified';
    return { name, gender };
  }

  function validate(raw) {
    const d = defaults();
    if (!raw || typeof raw !== 'object') return d;
    if (raw.v !== undefined && raw.v !== VERSION) throw new Error('Versão de salvamento incompatível.');
    d.engineer = identity(raw.engineer);
    d.logistics = SB.Logistics.clean(raw.logistics);
    d.gears = Math.floor(num(raw.gears, 0, 9999999, 0));
    const w = raw.workshop || {};
    for (const up of SB.WORKSHOP) d.workshop[up.id] = Math.round(num(w[up.id], 0, up.max, 0));
    if (raw.levels && typeof raw.levels === 'object') {
      for (const id of Object.keys(raw.levels)) {
        if (hasOwn(Object.prototype, id)) continue;
        const l = raw.levels[id] || {};
        d.levels[id] = {
          postSaved:!!l.postSaved && !!l.done,
          done: !!l.done,
          stars: Math.round(num(l.stars, 0, 3, 0)),
          bestIntegrity: Math.round(num(l.bestIntegrity, 0, 99, 0)),
          bestWave: Math.round(num(l.bestWave, 0, SB.mapFor(id).waves.length, 0)),
          wins: Math.floor(num(l.wins, 0, 99999, 0))
        };
      }
    }
    const s = raw.settings || {};
    d.settings.volume = num(s.volume, 0, 1, 0.7);
    d.settings.muted = !!s.muted;
    d.settings.music = s.music !== false;
    d.settings.quality = s.quality === 'low' ? 'low' : 'high';
    const seen = raw.seen || {};
    d.seen.intro = !!seen.intro;
    if (seen.enemies && typeof seen.enemies === 'object') {
      for (const id of Object.keys(SB.ENEMIES)) if (seen.enemies[id]) d.seen.enemies[id] = true;
    }
    if(SB.Forge)d.reactions=SB.Forge.reactions.map((_,i)=>!!raw.reactions?.[i]);
    d.run = validateRun(raw.run);
    return d;
  }

  // Preserve pending writes per profile even if the browser still returns stale data.
  const pending = new Map();
  let protectedRaw = null, protection = '', checkedKey = null;
  function status() {
    SB.Save.onStorageChange?.(pending.has(progressKey()) || !!protection || !!profileProtection);
  }
  function loadData() {
    const key = progressKey();
    let txt;
    try {
      txt = pending.has(key) ? pending.get(key) : window.localStorage.getItem(key);
    } catch (_) {
      // A failed read is not proof that a save is absent. Never overwrite it on retry.
      if (checkedKey !== key || !protection) {
        protection = 'Não foi possível ler o salvamento. Reabra o jogo após recuperar o acesso.';
        protectedRaw = null;
      }
      checkedKey = key;
      return defaults();
    }
    checkedKey = key;
    protection = ''; protectedRaw = null;
    if (txt == null) return defaults();
    let raw;
    try { raw = JSON.parse(txt); } catch (_) {
      protectedRaw = txt; protection = 'Salvamento ilegível.';
      return defaults();
    }
    protection = incompatible(raw);
    if (protection) {
      // Keep the exact original in its storage key. No automatic write or reset.
      protectedRaw = txt;
      return raw && typeof raw === 'object' && (raw.v === undefined || raw.v === VERSION)
        ? validate({...raw, run: null}) : defaults();
    }
    return validate(raw);
  }

  function write(data) {
    if (protection || profileProtection) { status(); return false; }
    const key = progressKey(), json = JSON.stringify(data);
    memoryStore = JSON.parse(json);
    try {
      window.localStorage.setItem(key, json);
      pending.delete(key);
    } catch (_) {
      pending.set(key, json);
    }
    status();
    return !pending.has(key);
  }

  SB.Save = {
    data: defaults(),
    load() { loadProfiles(); this.data = loadData(); status(); return this.data; },
    get profiles() { return profiles; },
    createProfile(rawName, backup) {
      if (profileProtection) throw new Error(profileProtection);
      const name = rawName.trim();
      if (!name || name.length > 32) throw new Error('Use um nome de 1 a 32 caracteres.');
      if (profiles.entries.some(p => p.name.toLocaleLowerCase() === name.toLocaleLowerCase())) throw new Error('Esse nome já existe neste aparelho.');
      if (backup && incompatible(backup)) throw new Error(incompatible(backup));
      const data = backup ? validate(backup) : (profiles.entries.length || protection ? defaults() : this.data);
      const bytes = window.crypto.getRandomValues(new Uint8Array(16));
      const id = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
      const key = KEY + '.profile.' + id;
      if (profiles.entries.some(p=>p.id===id) || window.localStorage.getItem(key)!==null) throw new Error('Não foi possível criar um identificador novo. Tente novamente.');
      window.localStorage.setItem(key, JSON.stringify(data));
      try { persistProfiles({ active: id, entries: [...profiles.entries, { id, name }] }); }
      catch (e) { try { window.localStorage.removeItem(key); } catch (_) {} throw e; }
      this.data = loadData(); status();
    },
    selectProfile(id) {
      if (id && !profiles.entries.some(p => p.id === id)) throw new Error('Perfil desconhecido.');
      persistProfiles({ active: id, entries: profiles.entries });
      this.data = loadData(); status();
    },
    exportProgress() {
      if (profileProtection) throw new Error(profileProtection);
      if (protection) {
        if (protectedRaw === null) throw new Error(protection);
        try { JSON.parse(protectedRaw); } catch (_) { return protectedRaw; }
        return '{"game":"STEAMBOUND","format":1,"progress":' + protectedRaw + '}';
      }
      return JSON.stringify({ game: 'STEAMBOUND', format: 1, progress: this.data });
    },
    readBackup(text) {
      if (typeof text !== 'string') throw new Error('Cole o backup completo do STEAMBOUND.');
      if (text.length > BACKUP_MAX_BYTES || utf8Size(text) > BACKUP_MAX_BYTES) throw new Error('Backup muito grande (limite local de 128 KiB em UTF-8).');
      let b;
      try { b = JSON.parse(text); } catch (_) { /* Mensagem de formato abaixo. */ }
      if (!b || b.game !== 'STEAMBOUND' || b.format !== 1 || !b.progress ||
          !record(b.progress) || !record(b.progress.levels) || !record(b.progress.workshop) ||
          Object.values(b.progress.levels).some(l=>!record(l)) ||
          !Number.isFinite(b.progress.gears)) throw new Error('Cole o backup completo do STEAMBOUND.');
      if (b.progress.v !== VERSION) throw new Error('Versão de salvamento incompatível.');
      const problem = incompatible(b.progress);
      if (problem) throw new Error(problem);
      return validate(b.progress);
    },
    get temporary() { return pending.has(progressKey()); },
    get protection() { return profileProtection || protection; },
    get profileProtection() { return profileProtection; },
    commit() { return write(this.data); },
    level(id) {
      if (hasOwn(this.data.levels, id)) return this.data.levels[id];
      return { done: false, stars: 0, bestIntegrity: 0, bestWave: 0, wins: 0 };
    },
    hasRun() { return !!this.data.run; },
    setRun(snapshot) {
      if (profileProtection || protection || (snapshot && (!Array.isArray(snapshot.towers) || !checkpointMap(snapshot)))) return false;
      this.data.run = validateRun(snapshot); return this.commit();
    },
    clearRun() { this.data.run = null; this.commit(); },
    setEngineer(name, gender) {
      const engineer = identity({ name, gender });
      if (!engineer) return false;
      this.data.engineer = engineer;
      this.commit();
      return true;
    },
    setSetting(k, v) { this.data.settings[k] = v; this.commit(); },
    markIntroSeen() { this.data.seen.intro = true; this.commit(); },
    markEnemySeen(id) {
      if (!this.data.seen.enemies[id]) { this.data.seen.enemies[id] = true; this.commit(); }
    },
    /** registra o fim de uma partida (uma única gravação: evita duplicar recompensas) */
    recordResult(levelId, res) {
      const d = this.data;
      const prev = this.level(levelId);
      const prologue = levelId === SB.PROLOGUE.id;
      const bonus = res.won && res.postSaved && !prev.postSaved ? 5 : 0;
      const gears = (prologue ? 0 : SB.Economy.gearsForResult(res, prev.done, prev.bestWave)) + bonus;
      res.postReward = bonus;
      res.logistics = SB.Logistics.reward(d.logistics,prev,res,prologue,(SB.Forge?SB.Forge.map(levelId,true):SB.mapFor(levelId)).name);
      d.gears += gears;
      d.levels[levelId] = {
        postSaved:!!(prev.postSaved || (res.won && res.postSaved)),
        done: prev.done || res.won,
        stars: Math.max(prev.stars, res.won ? res.stars : 0),
        bestIntegrity: res.won ? Math.max(prev.bestIntegrity, res.integrity) : prev.bestIntegrity,
        bestWave: Math.max(prev.bestWave, res.wave),
        wins: prev.wins + (res.won ? 1 : 0)
      };
      d.run = null;
      this.commit();
      return gears;
    },
    logisticsAction(action,id) {
      const l=this.data.logistics, L=SB.Logistics;
      const ok=action==='make'?L.manufacture(l,id):action==='cancel'?L.cancel(l,id):
        action==='collect'?L.collect(l)>0:action==='expand'?L.expand(this.data):false;
      if(ok)this.commit();
      return ok;
    },
    /** compra de melhoria permanente; retorna true se comprou */
    buyUpgrade(id) {
      const up = SB.WORKSHOP.find((u) => u.id === id);
      if (!up) return false;
      const lvl = this.data.workshop[id];
      if (lvl >= up.max) return false;
      const cost = up.costs[lvl];
      if (this.data.gears < cost) return false;
      this.data.gears -= cost;
      this.data.workshop[id] = lvl + 1;
      this.commit();
      return true;
    },
    resetAll() {
      if (protection || profileProtection) { status(); return false; }
      this.data = defaults();
      try {
        window.localStorage.removeItem(progressKey());
        pending.delete(progressKey());
        memoryStore = null;
        status();
      } catch (_) { this.commit(); }
    },
    validate
  };
})();

