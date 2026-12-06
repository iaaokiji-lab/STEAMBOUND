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
      stomp() { this.tone('sine', 70, 28, 0.55, 0.7); this.hiss(200, 0.6, 0.5, 0.5, 'lowpass'); },
      error() { this.tone('square', 150, 120, 0.18, 0.18); },
      click() { this.tone('triangle', 600, 520, 0.05, 0.14); },
      win() { [392, 494, 587, 784, 988].forEach((f, i) => this.tone('triangle', f, f, 0.3, 0.25, i * 0.13)); },
      lose() { [330, 277, 233, 165].forEach((f, i) => this.tone('sawtooth', f, f * 0.96, 0.45, 0.2, i * 0.22)); },
      clear() { this.tone('triangle', 523, 523, 0.14, 0.2); this.tone('triangle', 784, 784, 0.22, 0.2, 0.1); }
    }
  };
  SB.Audio = A;
})();
