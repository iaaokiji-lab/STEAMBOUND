/* STEAMBOUND — áudio procedural (Web Audio API). O contexto só é criado/retomado após um toque do jogador. */
(function () {
  'use strict';
  const SB = window.SB;

  const A = {
    ctx: null, master: null, noise: null,
    volume: 0.7, muted: false, last: {},

    init() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.connect(this.ctx.destination);
        const len = this.ctx.sampleRate;
        this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const d = this.noise.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
        this.apply();
      } catch (e) { this.ctx = null; }
    },
    /** chamado em qualquer toque: cria e retoma o contexto (exigência dos navegadores mobile) */
    unlock() {
      this.init();
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    },
    apply() { if (this.master) this.master.gain.value = this.muted ? 0 : this.volume * 0.9; },
    setVolume(v) { this.volume = v; this.apply(); },
    setMuted(m) { this.muted = m; this.apply(); },

    tone(type, f0, f1, dur, vol, delay) {
      const c = this.ctx, t = c.currentTime + (delay || 0);
      const o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.setValueAtTime(f0, t);
      if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.02);
    },
    hiss(freq, q, dur, vol, type, delay) {
      const c = this.ctx, t = c.currentTime + (delay || 0);
      const s = c.createBufferSource(); s.buffer = this.noise;
      const f = c.createBiquadFilter(); f.type = type || 'bandpass'; f.frequency.value = freq; f.Q.value = q;
      const g = c.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f); f.connect(g); g.connect(this.master); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
    },

    /** limita a frequência de cada som para não saturar (metralhadora, etc.) */
    play(name) {
      if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime, gap = this.gaps[name] || 0.03;
      if (now - (this.last[name] || 0) < gap) return;
      this.last[name] = now;
      const fn = this.sounds[name];
      if (fn) fn.call(this);
    },
    gaps: { gatling: 0.07, zap: 0.12, boom: 0.08, die: 0.06 },
    sounds: {
      gatling() { this.hiss(2200, 1.2, 0.05, 0.18); this.tone('square', 220, 120, 0.04, 0.05); },
      cannon() { this.tone('sine', 150, 38, 0.38, 0.55); this.hiss(500, 0.7, 0.3, 0.4, 'lowpass'); },
      zap() { this.tone('sawtooth', 900, 140, 0.16, 0.12); this.hiss(4000, 0.8, 0.14, 0.12, 'highpass'); },
      boom() { this.hiss(420, 0.6, 0.5, 0.55, 'lowpass'); this.tone('sine', 90, 30, 0.45, 0.4); },
      die() { this.hiss(900, 1, 0.16, 0.2); this.tone('square', 260, 70, 0.16, 0.06); },
      build() { this.tone('triangle', 320, 300, 0.12, 0.3); this.tone('triangle', 520, 480, 0.14, 0.25, 0.09); this.hiss(1800, 2, 0.06, 0.15); },
      upgrade() { [392, 523, 659, 784].forEach((f, i) => this.tone('triangle', f, f, 0.16, 0.22, i * 0.07)); },
      sell() { this.tone('square', 880, 880, 0.06, 0.12); this.tone('square', 1320, 1320, 0.12, 0.12, 0.06); },
      wave() { this.tone('sawtooth', 110, 104, 0.9, 0.25); this.tone('sawtooth', 165, 156, 0.9, 0.18); this.hiss(300, 0.5, 0.8, 0.12, 'lowpass'); },
      basehit() { this.tone('sine', 110, 40, 0.5, 0.6); this.tone('square', 440, 440, 0.12, 0.12); this.tone('square', 330, 330, 0.12, 0.12, 0.14); },
      bell() { this.tone("sine", 523, 522, 1.25, 0.28); this.tone("sine", 1052, 1048, 0.81, 0.17); this.tone("sine", 1420, 1410, 0.36, 0.11); },
      stomp() { this.tone('sine', 70, 28, 0.55, 0.7); this.hiss(200, 0.6, 0.5, 0.5, 'lowpass'); },
      error() { this.tone('square', 150, 120, 0.18, 0.18); },
      paper() {
        this.hiss(1650, 0.7, 0.22, 0.055);
        this.hiss(2700, 0.9, 0.27, 0.07, 'bandpass', 0.075);
        this.hiss(730, 0.6, 0.16, 0.09, 'lowpass', 0.22);
      },
      click() { this.tone('triangle', 600, 520, 0.05, 0.14); },
      win() { [392, 494, 587, 784, 988].forEach((f, i) => this.tone('triangle', f, f, 0.3, 0.25, i * 0.13)); },
      lose() { [330, 277, 233, 165].forEach((f, i) => this.tone('sawtooth', f, f * 0.96, 0.45, 0.2, i * 0.22)); },
      clear() { this.tone('triangle', 523, 523, 0.14, 0.2); this.tone('triangle', 784, 784, 0.22, 0.2, 0.1); }
    }
  };

  // v0.8.7: samples locais. Os efeitos procedurais continuam como fallback.
  const policies = {
    gatling: [0, 0.34, 8, 'gatling'],
    cannon: [0.36, 0.56, 2, 'cannon'],
    tesla: [0.24, 0.48, 2, 'zap'],
    condenser: [0.32, 0.49, 2, 'cannon'],
    beacon: [0.26, 0.46, 2, 'zap'],
    crawler_move: [1.25, 0.26, 1, null],
    crawler_death: [0.20, 0.36, 2, 'die']
  };
  const originalPlay = A.play, originalUnlock = A.unlock, originalApply = A.apply;
  const buffers = Object.create(null), previous = Object.create(null), times = Object.create(null);
  const active = new Set();
  let loading = null;
  function singleShot(ctx, input) {
    const sr = input.sampleRate, n = Math.min(input.length, Math.round(sr * 0.045));
    const x = input.getChannelData(0);
    let peak = 0; for (let i=0;i<x.length;i++) peak=Math.max(peak,Math.abs(x[i]));
    let onset=0; while(onset<x.length-1 && Math.abs(x[onset])<peak*0.12) onset++;
    onset=Math.max(0,onset-Math.round(sr*0.001));
    const out=ctx.createBuffer(1,n,sr), y=out.getChannelData(0);
    for(let i=0;i<n;i++) y[i]=(x[onset+i]||0)*Math.min(1,i/Math.max(1,sr*0.001),(n-i-1)/Math.max(1,sr*0.008));
    return out;
  }
  A.preloadSamples = function () {
    if (!this.ctx) return Promise.resolve();
    if (loading) return loading;
    const context = this.ctx;
    loading = Promise.all(Object.keys(policies).flatMap(group => {
      buffers[group] = [];
      return [1, 2, 3, 4].map(async i => {
        try {
          const r = await fetch('assets/audio/sfx/' + group + '_0' + i + '.ogg');
          if (!r.ok) throw new Error('sample indisponível');
          let decoded = await context.decodeAudioData(await r.arrayBuffer());
          // Isola um único transiente da rajada existente, sem reproduzir tiros extras.
          if (group === 'gatling') decoded = singleShot(context, decoded);
          if (decoded && context === this.ctx) buffers[group].push(decoded);
        } catch (_) { /* falha de arquivo/codec: preserva o áudio procedural */ }
      });
    }));
    return loading;
  };
  A.unlock = function () {
    originalUnlock.call(this);
    if (this.ctx) this.preloadSamples();
  };
  A.stopSamples = function () {
    for (const entry of [...active]) {
      active.delete(entry);
      try { entry.source.stop(); } catch (_) {}
      try { entry.source.disconnect(); entry.gain.disconnect(); } catch (_) {}
    }
    for (const key of Object.keys(times)) delete times[key];
  };
  A.apply = function () {
    originalApply.call(this);
    if (this.muted) this.stopSamples();
  };
  A.play = function (name) {
    const p = policies[name];
    if (!p) return originalPlay.call(this, name);
    if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
    const pool = buffers[name];
    if (!pool || !pool.length) {
      if (name === 'gatling') return this.sounds.gatling.call(this);
      if (p[3]) return originalPlay.call(this, p[3]);
      return;
    }
    const now = this.ctx.currentTime;
    if (now - (times[name] ?? -Infinity) < p[0]) return;
    let count = 0;
    for (const entry of active) if (entry.name === name) count++;
    if (active.size >= 8 || count >= p[2]) return;
    let idx = Math.floor(Math.random() * pool.length);
    if (pool.length > 1 && idx === previous[name]) idx = (idx + 1) % pool.length;
    const source = this.ctx.createBufferSource(), gain = this.ctx.createGain();
    source.buffer = pool[idx]; gain.gain.value = p[1];
    const entry = { name, source, gain };
    source.onended = () => {
      active.delete(entry);
      try { source.disconnect(); gain.disconnect(); } catch (_) {}
    };
    try {
      source.connect(gain); gain.connect(this.master);
      active.add(entry); source.start();
      times[name] = now; previous[name] = idx;
    } catch (_) {
      active.delete(entry);
      try { source.disconnect(); gain.disconnect(); } catch (_) {}
      if (p[3]) originalPlay.call(this, p[3]);
    }
  };

  SB.Audio = A;
})();
