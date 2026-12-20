/* STEAMBOUND — economia: Sucata, Éter, bônus da oficina e recompensas. */
(function () {
  'use strict';
  const SB = window.SB;

  class Economy {
    constructor(scrap, ether) {
      this.scrap = scrap;
      this.ether = ether;
      this.earnedScrap = 0;
      this.earnedEther = 0;
    }
    can(cost) { return this.scrap >= (cost.scrap || 0) && this.ether >= (cost.ether || 0); }
    spend(cost) {
      if (!this.can(cost)) return false;
      this.scrap -= cost.scrap || 0;
      this.ether -= cost.ether || 0;
      return true;
    }
    gain(r) {
      const s = r.scrap || 0, e = r.ether || 0;
      this.scrap += s; this.ether += e;
      this.earnedScrap += s; this.earnedEther += e;
    }
    static workshopBonuses(levels) {
      const out = {};
      for (const up of SB.WORKSHOP) out[up.id] = up.effect((levels && levels[up.id]) || 0);
      return out;
    }
    static starsFor(integrity, max) {
      const f = integrity / max;
      const [t3, t2] = SB.CONFIG.starThresholds;
      return f >= t3 ? 3 : f >= t2 ? 2 : 1;
    }
    static gearsForResult(res, alreadyCleared, bestWave = 0) {
      const g = SB.GEARS;
      if (res.won) return alreadyCleared ? Math.floor((g.victoryBase + g.perStar * res.stars)/2) : g.victoryBase + g.perStar * res.stars + g.firstClear;
      return Math.max(0, Math.floor((res.wave - bestWave) * g.perWaveDefeat));
    }
    static refund(t, modern, wave) {
      return { scrap:modern&&!wave?t.invested:Economy.sellValue(t.invested),
        ether:modern?(wave?Math.floor((t.etherPaid||0)*0.3):(t.etherPaid||0)):0 };
    }
    static sellValue(invested) { return Math.floor(invested * SB.CONFIG.sellRatio); }
  }
  SB.Economy = Economy;
})();
