/* STEAMBOUND — gerenciador de ondas: agenda de surgimento, ondas simultâneas e contagem de vivos. */
(function () {
  'use strict';
  const SB = window.SB;

  class WaveManager {
    constructor(game) { this.game = game; this.reset(0); }
    reset(next) {
      this.next = next;          // índice da próxima onda a iniciar
      this.active = [];          // ondas ainda surgindo inimigos
      this.alive = this.game.map.waves.map(() => 0);
      this.cleared = this.game.map.waves.map((_, i) => i < next);
      this.pending = 0;          // inimigos agendados que ainda não surgiram
    }
    get total() { return this.game.map.waves.length; }
    get allStarted() { return this.next >= this.game.map.waves.length; }
    canStart() { return !this.allStarted && this.pending === 0; }
    start() {
      const index = this.next++;
      const list = [];
      for (const g of this.game.map.waves[index].groups) {
        for (let k = 0; k < g.n; k++) list.push({ t: (g.at || 0) + k * g.gap, type: g.t });
      }
      list.sort((a, b) => a.t - b.t);
      this.active.push({ index, time: 0, list, cursor: 0 });
      this.pending += list.length;
      return index;
    }
    spawning(i) { return this.active.some((w) => w.index === i); }
    update(dt) {
      for (const w of this.active) {
        w.time += dt;
        while (w.cursor < w.list.length && w.list[w.cursor].t <= w.time) {
          this.game.spawnEnemy(w.list[w.cursor].type, w.index);
          w.cursor++; this.pending--;
        }
      }
      this.active = this.active.filter((w) => w.cursor < w.list.length);
    }
  }
  SB.WaveManager = WaveManager;
})();
