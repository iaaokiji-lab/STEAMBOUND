/* STEAMBOUND — mapa Ferrugem Alta (Setor Industrial 01): rotas, pontos de construção e cenário. */
(function () {
  'use strict';
  const SB = window.SB;

  class Path {
    constructor(points) {
      this.pts = points;
      this.cum = [0];
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1], b = points[i];
        this.cum.push(this.cum[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]));
      }
      this.length = this.cum[this.cum.length - 1];
    }
    /** posição na distância d ao longo da rota (escreve em out) */
    at(d, out) {
      out = out || {};
      if (d < 0) d = 0; else if (d > this.length) d = this.length;
      let i = 1;
      while (i < this.pts.length - 1 && this.cum[i] < d) i++;
      const a = this.pts[i - 1], b = this.pts[i];
      const segLen = this.cum[i] - this.cum[i - 1] || 1;
      const t = (d - this.cum[i - 1]) / segLen;
      out.x = a[0] + (b[0] - a[0]) * t;
      out.y = a[1] + (b[1] - a[1]) * t;
      out.ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
      return out;
    }
  }

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const GROUND = [[10, 400], [820, 400], [820, 270], [140, 270], [140, 140], [840, 140]];
  const AIR = [[-60, 330], [200, 215], [520, 255], [780, 175], [870, 128]];

  /* cenário determinístico: prédios distantes e médios, chaminés */
  function genScenery(seed = 1337) {
    const r = mulberry32(seed);
    const far = [], mid = [], chimneys = [];
    for (let x = -480; x < 1450;) {
      const w = 38 + r() * 70;
      far.push({ x, w, h: 100 + r() * 170, roof: Math.floor(r() * 3), seed: r() });
      x += w + r() * 8;
    }
    for (let x = -480; x < 1450;) {
      const w = 56 + r() * 90, h = 55 + r() * 120;
      const b = { x, w, h, seed: r(), chim: [] };
      const n = r() < 0.6 ? 1 + Math.floor(r() * 2) : 0;
      for (let i = 0; i < n; i++) {
        const c = { dx: w * (0.2 + r() * 0.6), h: 28 + r() * 34, w: 9 + r() * 6 };
        b.chim.push(c);
        const cx = x + c.dx;
        if (cx > -40 && cx < 1000) chimneys.push({ x: cx, y: 480 - h - c.h });
      }
      mid.push(b);
      x += w + r() * 24 + 8;
    }
    return { far, mid, chimneys };
  }

  SB.MAP = {
    id: 'ferrugem-alta-01',
    name: 'Ferrugem Alta',
    subtitle: 'Setor Industrial 01',
    ground: new Path(GROUND),
    air: new Path(AIR),
    groundPts: GROUND,
    base: { x: 890, y: 140 },
    entrance: { x: 0, y: 400 },
    slots: [{ id: 0, x: 480, y: 335 }, { id: 1, x: 690, y: 205 }, { id: 2, x: 250, y: 205 }],
    scenery: genScenery(),
    gears: [ // engrenagens decorativas de fundo
      { x: 330, y: 215, r: 66, teeth: 14, speed: 0.12 }, { x: 590, y: 330, r: 48, teeth: 11, speed: -0.17 },
      { x: 900, y: 300, r: 44, teeth: 10, speed: 0.15 }, { x: 70, y: 200, r: 54, teeth: 12, speed: -0.13 }
    ],
    vents: [{ x: 410, y: 270 }, { x: 760, y: 140 }, { x: 60, y: 400 }]
  };
  SB.MAP.waves = SB.WAVES;
  SB.MAP.brief = 'Fábricas abandonadas, trilhos enferrujados e três pontos de construção. Dez ondas de Devoradores avançam pela rota — e algo enorme os acompanha.';
  const yard = new Path([[0, 320], [480, 320], [480, 220], [310, 220], [310, 145], [855, 145]]);
  const corridor = new Path([[0, 400], [740, 400], [740, 270], [190, 270], [190, 145], [855, 145]]);
  SB.STATION = {
    id: 'estacao-ultimo-turno-02', name: 'Estação do Último Turno', subtitle: 'Setor Ferroviário 02',
    brief: '“O manômetro subiu. Faz dez anos que eu espero esse ponteiro mexer.” Defenda os mineiros por seis ondas enquanto a locomotiva ganha pressão. A partir da segunda, escolha o portão antes de iniciar. Vespas voam direto à plataforma. O Condensador da equipe de freios ajuda contra o enxame terrestre.',
    routes: { yard, corridor }, ground: yard,
    air: new Path([[-40, 180], [360, 105], [670, 175], [855, 145]]),
    slots: [{ id: 0, x: 402, y: 252 }, { id: 1, x: 610, y: 210 }, { id: 2, x: 735, y: 185 }],
    base: { x: 870, y: 145 }, scenery: genScenery(2417), vents: [{ x: 872, y: 100 }],
    waves: [
      { groups: [{ t: 'crawler', n: 7, gap: 1.4 }], ether: 1 },
      { groups: [{ t: 'crawler', n: 9, gap: 1.3 }], ether: 1 },
      { groups: [{ t: 'armored', n: 3, gap: 3.4 }], ether: 1 },
      { groups: [{ t: 'crawler', n: 12, gap: 0.95 }, { t: 'wasp', n: 5, gap: 1.8, at: 6 }], ether: 1 },
      { groups: [{ t: 'crawler', n: 14, gap: 0.55 }, { t: 'armored', n: 3, gap: 2.8, at: 10 }], ether: 1 },
      { groups: [{ t: 'armored', n: 5, gap: 2.4 }, { t: 'wasp', n: 7, gap: 1.2, at: 8 }], ether: 0 }
    ]
  };
  // O trem percorre as três instalações da linha após a defesa de Ferrugem Alta.
  function railSector(options, yardPoints, corridorPoints, slots) {
    const routes = { yard: new Path(yardPoints), corridor: new Path(corridorPoints) };
    return { ...SB.STATION, ...options, routes, ground: routes.yard,
      slots: slots.map(([x, y], id) => ({ id, x, y })) };
  }
  function wave(crawlers, armored, wasps) {
    const groups = [];
    if (crawlers) groups.push({ t: 'crawler', n: crawlers, gap: 0.88 });
    if (armored) groups.push({ t: 'armored', n: armored, gap: 2.7, at: crawlers ? 5 : 0 });
    if (wasps) groups.push({ t: 'wasp', n: wasps, gap: 1.5, at: 7 });
    return { groups, ether: 1 };
  }
  const bridge = railSector({
    scenery: genScenery(3811),
    id: 'ponte-contrapesos-03', name: 'Ponte dos Contrapesos', subtitle: 'Setor Ferroviário 03',
    brief: 'O operador aponta a ponte usada pelo trem da mina. Enquanto a equipe trava os contrapesos, as duas galerias se abrem alternadamente. Veja o trilho aceso e construa onde os caminhos se encontram. Os vigias ouviram Sibilantes. O Condensador freia as arrancadas e o Farol marca alvos resistentes.',
    victory: 'A ponte suporta a locomotiva. Sob a placa do último contrapeso, o engenheiro encontra a cópia de uma ordem de retirada. O número do comboio coincide com o registro da estação.',
    automatic: true, objective: 'Travessia', waves: [wave(8,0,0),wave(7,1,0),wave(5,0,4),wave(12,2,0),wave(9,2,4),wave(4,4,5),wave(19,7,10)]
  }, [[0,320],[505,320],[505,225],[295,225],[295,145],[855,145]],
     [[0,390],[695,390],[695,270],[200,270],[200,145],[855,145]],
     [[394,254],[585,208],[735,185]]);
  const junction = railSector({
    scenery: genScenery(4729),
    id: 'entroncamento-mina-04', name: 'Entroncamento da Mina', subtitle: 'Setor Ferroviário 04',
    brief: 'O último desvio leva ao abrigo da mina. Restam duas cargas de vapor para mudar o portão. Examine a previsão antes de cada onda. Rebitadores podem reparar a coluna. A carga só é usada quando você inicia a onda com uma rota diferente.',
    victory: 'O engenheiro traz o último grupo do abrigo para Ferrugem Alta. O operador enfim explica os onze minutos: abriu o desvio para buscar a equipe que ainda estava lá embaixo. No livro, o engenheiro acrescenta os nomes de quem voltou. A linha está segura. A causa do Grande Silêncio continua em aberto.',
    switches: 2, objective: 'Evacuação', waves: [wave(9,0,0),wave(9,1,0),wave(6,0,5),wave(12,2,2),wave(4,4,0),wave(13,1,6),wave(9,5,8),wave(18,10,15)]
  }, [[0,330],[490,330],[490,215],[280,215],[280,145],[855,145]],
     [[0,400],[710,400],[710,275],[215,275],[215,145],[855,145]],
     [[420,275],[621,241],[755,217]]);
  SB.WORLD_ONE = [SB.MAP, SB.STATION, bridge, junction];
  bridge.waves[2].groups.push({t:'sprinter',n:3,gap:1.8,at:3});
  bridge.waves[5].groups.push({t:'sprinter',n:4,gap:1.1,at:7});
  junction.waves[2].groups.push({t:'riveter',n:1,gap:1,at:2});
  junction.waves[4].groups.push({t:'riveter',n:2,gap:3,at:5});
  junction.waves[6].groups.push({t:'sprinter',n:4,gap:1.4,at:4});
  junction.waves[7].groups.push({t:'riveter',n:2,gap:4,at:5});
  SB.towersFor = map => SB.TOWER_ORDER.filter(id => (SB.TOWERS[id].sector || 1) <= SB.WORLD_ONE.indexOf(map) + 1);
  SB.mapFor = id => SB.WORLD_ONE.find(map => map.id === id) || SB.MAP;
  SB.availableSectors = () => {
    const firstLocked = SB.WORLD_ONE.findIndex(map => !SB.Save.level(map.id).done);
    return SB.WORLD_ONE.slice(0, firstLocked < 0 ? undefined : firstLocked + 1);
  };
  SB.Path = Path;
  SB.mulberry32 = mulberry32;
})();
