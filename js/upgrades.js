/* STEAMBOUND — cálculo de atributos das torres, níveis e especializações. */
(function () {
  'use strict';
  const SB = window.SB;

  const Upgrades = {
    /** atributos efetivos de uma torre (nível + especialização + bônus da oficina) */
    computeStats(type, level, spec, dmgBonus) {
      const def = SB.TOWERS[type];
      const L = def.levels[level - 1];
      const s = {
        dmg: L.dmg, cd: L.cd, range: L.range, splash: L.splash || 0,
        chain: L.chain || 0, chainRange: L.chainRange || 0,
        pierce: 1, armorPen: 0, burn: null, slow: null, type: def.damageType
      };
      if (spec && level >= 3 && def.specs[spec]) {
        const sp = def.specs[spec];
        const m = Object.assign({}, sp.mods, level >= 4 ? sp.supreme : null);
        if (m.cdMul) s.cd *= m.cdMul;
        if (m.dmgMul) s.dmg *= m.dmgMul;
        if (m.splashMul) s.splash *= m.splashMul;
        if (m.chainAdd) s.chain += m.chainAdd;
        if (m.chainRangeMul) s.chainRange *= m.chainRangeMul;
        if (m.pierce) s.pierce = m.pierce;
        if (m.armorPen) s.armorPen = m.armorPen;
        if (m.burn) s.burn = m.burn;
        if (m.slow) s.slow = m.slow;
      }
      s.dmg *= 1 + (dmgBonus || 0);
      return s;
    },
    /** custo do próximo nível, ou null se já está no máximo */
    nextCost(tower) {
      return tower.level >= (tower.game?.modern ? 5 : 4) ? null : SB.TOWERS[tower.type].up[tower.level - 1];
    },
    needsSpec(tower) { return tower.level === 2; },
    specList(type) {
      const sp = SB.TOWERS[type].specs;
      return Object.keys(sp).map((id) => Object.assign({ id }, sp[id]));
    }
  };
  SB.Upgrades = Upgrades;
})();
