/* STEAMBOUND — dados centrais: configuração, torres, inimigos, ondas, oficina e textos.
   Todo balanceamento vive aqui. */
(function () {
  'use strict';
  const SB = (window.SB = window.SB || {});

  SB.VERSION = '0.9.24';
  SB.WORLD = { w: 960, h: 480 };

  SB.CONFIG = {
    baseIntegrity: 20,
    startScrap: 150,
    startEther: 3,
    sellRatio: 0.6,
    fixedStep: 1 / 60,
    maxStepsPerFrame: 8,
    speeds: [1, 2, 3],
    particleCap: 360,
    starThresholds: [0.8, 0.4], // fração da integridade máxima para 3 e 2 estrelas
    waveBonusScrap: (waveNumber) => 10 + waveNumber * 3,
    maxResist: 0.9,
    minResist: -0.5
  };

  /* tipos de dano: bullet (cinético rápido), explosive, electric */
  SB.TOWERS = {
    gatling: {
      id: 'gatling', name: 'Metralhadora a Vapor', short: 'Metralhadora',
      cost: 55, damageType: 'bullet', damageLabel: 'Cinético', air: true, ground: true,
      projSpeed: 560,
      desc: 'Dano baixo, cadência altíssima. Atinge alvos terrestres e voadores.',
      levels: [
        { dmg: 5, cd: 0.17, range: 120 },
        { dmg: 7, cd: 0.15, range: 128 },
        { dmg: 9, cd: 0.14, range: 136 },
        { dmg: 12, cd: 0.12, range: 148 }
      ],
      up: [{ scrap: 70, ether: 0 }, { scrap: 110, ether: 2 }, { scrap: 260, ether: 3 }],
      specs: {
        pierce: { name: 'Disparos Perfurantes', desc: 'Projéteis atravessam até 3 alvos e ignoram metade da blindagem.',
          mods: { pierce: 3, armorPen: 0.5 }, supreme: { pierce: 5, armorPen: 0.75 } },
        turbo: { name: 'Câmara Superaquecida', desc: 'Cadência de tiro muito maior.',
          mods: { cdMul: 0.65 }, supreme: { cdMul: 0.5, dmgMul: 1.15 } }
      }
    },
    cannon: {
      id: 'cannon', name: 'Canhão de Pressão', short: 'Canhão',
      cost: 90, damageType: 'explosive', damageLabel: 'Explosivo', air: false, ground: true,
      projSpeed: 270,
      desc: 'Disparo lento e devastador com explosão em área. Só atinge alvos terrestres.',
      levels: [
        { dmg: 42, cd: 2.0, range: 138, splash: 52 },
        { dmg: 58, cd: 1.9, range: 146, splash: 56 },
        { dmg: 76, cd: 1.8, range: 154, splash: 60 },
        { dmg: 105, cd: 1.65, range: 164, splash: 66 }
      ],
      up: [{ scrap: 95, ether: 0 }, { scrap: 140, ether: 2 }, { scrap: 300, ether: 3 }],
      specs: {
        wide: { name: 'Explosão Ampliada', desc: 'Raio de explosão muito maior e mais dano.',
          mods: { splashMul: 1.5, dmgMul: 1.1 }, supreme: { splashMul: 1.8, dmgMul: 1.2 } },
        fire: { name: 'Projétil Incendiário', desc: 'Inimigos atingidos queimam por vários segundos.',
          mods: { burn: { dps: 14, dur: 3.5 } }, supreme: { burn: { dps: 32, dur: 4.5 }, splashMul: 1.15 } }
      }
    },
    tesla: {
      id: 'tesla', name: 'Bobina Tesla', short: 'Tesla',
      cost: 100, damageType: 'electric', damageLabel: 'Elétrico', air: true, ground: true,
      desc: 'Descarga elétrica que salta entre inimigos próximos. Voadores são vulneráveis.',
      levels: [
        { dmg: 15, cd: 1.0, range: 108, chain: 2, chainRange: 72 },
        { dmg: 21, cd: 0.95, range: 114, chain: 2, chainRange: 76 },
        { dmg: 27, cd: 0.9, range: 122, chain: 3, chainRange: 80 },
        { dmg: 36, cd: 0.8, range: 132, chain: 4, chainRange: 88 }
      ],
      chainFalloff: 0.85,
      up: [{ scrap: 100, ether: 0 }, { scrap: 150, ether: 2 }, { scrap: 320, ether: 3 }],
      specs: {
        chain: { name: 'Descarga em Cadeia', desc: 'A descarga salta em mais alvos e por distâncias maiores.',
          mods: { chainAdd: 3, chainRangeMul: 1.3 }, supreme: { chainAdd: 5, chainRangeMul: 1.5 } },
        static: { name: 'Campo Estático', desc: 'Alvos atingidos ficam lentos.',
          mods: { slow: { mul: 0.55, dur: 2.0 } }, supreme: { slow: { mul: 0.4, dur: 2.8 }, dmgMul: 1.15 } }
      }
    }
  };
  SB.TOWERS.condenser = {
    id:'condenser', name:'Condensador de Lastro', short:'Lastro', cost:75, sector:2,
    damageType:'explosive', damageLabel:'Pressão', air:false, ground:true,
    desc:'Descarrega vapor ao redor da base. Cada pulso freia todos os alvos terrestres no alcance por 1,6 s.',
    levels:[{dmg:9,cd:2,range:96},{dmg:15,cd:1.9,range:104},{dmg:20,cd:1.8,range:112},{dmg:26,cd:1.7,range:120}],
    up:SB.TOWERS.gatling.up,
    specs:{
      ballast:{name:'Válvula de retenção',desc:'Aumenta a intensidade e a duração da lentidão.',mods:{slow:{mul:0.48,dur:2}},supreme:{slow:{mul:0.40,dur:2.4}}},
      piston:{name:'Pistão duplo',desc:'Encurta o intervalo entre pulsos.',mods:{cdMul:0.70},supreme:{cdMul:0.55}}
    }
  };
  SB.TOWERS.beacon = {
    id:'beacon', name:'Farol de Inspeção', short:'Farol', cost:85, sector:3,
    damageType:'electric',damageLabel:'Elétrico',air:true,ground:true,
    desc:'Foca o alvo com mais vida no alcance. A marca aumenta em 25% o dano direto recebido por 2 s.',
    levels:[{dmg:13,cd:1.8,range:148},{dmg:18,cd:1.7,range:154},{dmg:25,cd:1.6,range:160},{dmg:32,cd:1.5,range:170}],
    up:SB.TOWERS.tesla.up,
    specs:{
      lens:{name:'Lente de arco',desc:'Concentra a descarga e aumenta o dano direto.',mods:{dmgMul:1.6},supreme:{dmgMul:2.1}},
      shutter:{name:'Obturador rápido',desc:'Renova a marca com maior frequência.',mods:{cdMul:0.65},supreme:{cdMul:0.48}}
    }
  };
  SB.TOWER_ORDER = ['gatling', 'cannon', 'tesla', 'condenser', 'beacon'];
  SB.LEVEL_NAMES = ['I', 'II', 'III', 'IV'];

  /* res: >0 resistência, <0 fraqueza. slowResist reduz efeito de lentidão. */
  SB.ENEMIES = {
    sprinter: {
      id:'sprinter',name:'Sibilante',hp:90,speed:62,r:10,flying:false,
      reward:{scrap:5,ether:0},baseDamage:1,res:{bullet:0,explosive:0,electric:-0.1},
      lore:'O vigia da ponte reconhece o assobio antes de ver as patas. A cada quatro segundos, a criatura dispara por um segundo. A lentidão interrompe a arrancada enquanto dura.'
    },
    riveter: {
      id:'riveter',name:'Rebitador',hp:240,speed:38,r:15,flying:false,
      reward:{scrap:10,ether:0},baseDamage:2,res:{bullet:0.2,explosive:-0.15,electric:0},
      lore:'No pátio da mina, ouvi três pancadas e vi uma placa voltar ao lugar. A cada três segundos repara até 28 de vida de outro aliado ferido a até 80 unidades.'
    },
    crawler: {
      id: 'crawler', name: 'Rastejante', hp: 75, speed: 58, r: 11, flying: false,
      reward: { scrap: 4, ether: 0 }, baseDamage: 1,
      res: { bullet: 0, explosive: 0, electric: 0 },
      lore: 'Devorador comum. Frágil, mas surge em enxames que sobrecarregam defesas lentas.'
    },
    armored: {
      id: 'armored', name: 'Blindado', hp: 380, speed: 34, r: 15, flying: false,
      reward: { scrap: 11, ether: 0 }, baseDamage: 2,
      res: { bullet: 0.55, explosive: -0.2, electric: 0.15 },
      lore: 'Carapaça de escória fundida. Resiste a tiros rápidos, mas teme explosões.'
    },
    wasp: {
      id: 'wasp', name: 'Vespa', hp: 55, speed: 105, r: 9, flying: true,
      reward: { scrap: 6, ether: 0 }, baseDamage: 1,
      res: { bullet: 0, explosive: 0, electric: -0.3 },
      lore: 'Voa por cima das rotas. O Canhão não a alcança; descargas elétricas a derrubam.'
    },
    boss: {
      boss: true,
      id: 'boss', name: 'O Triturador', hp: 4200, speed: 24, r: 36, flying: false,
      reward: { scrap: 150, ether: 2 }, baseDamage: 10, slowResist: 0.5,
      res: { bullet: 0.4, explosive: 0.1, electric: 0.25 },
      stompEvery: 7, stompRadius: 125, stompStun: 2.2,
      lore: 'Quadrúpede de metal e engrenagens. Cada pisada desliga as torres próximas.'
    },
    courier: {
      id:'courier',name:'O Estafeta',hp:160,speed:57,r:14,flying:false,
      reward:{scrap:7,ether:0},baseDamage:2,res:{bullet:0,explosive:-0.15,electric:0},
      lore:'Ao perder metade da vida, acelera 70%. A lentidão interrompe a arrancada.'
    },
    lantern: {
      id:'lantern',name:'A Lanterna',hp:125,speed:74,r:13,flying:true,
      reward:{scrap:8,ether:0},baseDamage:2,res:{bullet:0.5,explosive:0,electric:-0.25},
      lore:'A luz reduz o dano cinético pela metade até a primeira descarga elétrica.'
    },
    signalman: {
      id:'signalman',name:'O Sinaleiro',boss:true,hp:3600,speed:22,r:34,flying:false,
      reward:{scrap:130,ether:2},baseDamage:30,slowResist:0.5,res:{bullet:0.3,explosive:0,electric:0.15},
      signalEvery:6,signalRadius:140,
      lore:'O sino acelera aliados próximos em 50% por 2,5 s. Se alcançar a base, encerra a defesa.'
    }
  };

  /* ondas: grupos { t: tipo, n: quantidade, gap: intervalo, at: atraso inicial } */
  SB.WAVES = [
    { groups: [{ t: 'crawler', n: 8, gap: 1.7 }], ether: 1 },
    { groups: [{ t: 'crawler', n: 12, gap: 1.35 }], ether: 1 },
    { groups: [{ t: 'crawler', n: 10, gap: 1.2 }, { t: 'armored', n: 3, gap: 4.5, at: 6 }], ether: 0 },
    { groups: [{ t: 'crawler', n: 10, gap: 1.1 }, { t: 'wasp', n: 6, gap: 1.6, at: 7 }], ether: 1 },
    { groups: [{ t: 'armored', n: 6, gap: 3.2 }, { t: 'wasp', n: 8, gap: 1.3, at: 4 }], ether: 1 },
    { groups: [{ t: 'crawler', n: 14, gap: 1.0 }, { t: 'armored', n: 5, gap: 3.4, at: 5 }, { t: 'wasp', n: 8, gap: 1.4, at: 9 }], ether: 1 },
    { groups: [{ t: 'armored', n: 10, gap: 2.6 }, { t: 'crawler', n: 14, gap: 0.95, at: 3 }], ether: 1 },
    { groups: [{ t: 'crawler', n: 26, gap: 0.6 }, { t: 'wasp', n: 12, gap: 0.85, at: 6 }, { t: 'armored', n: 6, gap: 3, at: 4 }], ether: 1 },
    { groups: [{ t: 'armored', n: 8, gap: 2.4 }, { t: 'wasp', n: 14, gap: 0.9, at: 2 }, { t: 'crawler', n: 22, gap: 0.7, at: 8 }, { t: 'armored', n: 5, gap: 2.0, at: 24 }], ether: 1 },
    { groups: [{ t: 'boss', n: 1, gap: 1, at: 3 }, { t: 'crawler', n: 16, gap: 0.9, at: 8 }, { t: 'armored', n: 6, gap: 3.5, at: 14 }, { t: 'wasp', n: 10, gap: 1.2, at: 20 }], ether: 0 }
  ];

  /* Oficina: melhorias permanentes (custo em Engrenagens) */
  SB.WORKSHOP = [
    { id: 'scrap', name: 'Estoque de Sucata', icon: 'scrap', desc: '+12 de sucata inicial por nível.',
      max: 5, costs: [15, 25, 40, 60, 90], effect: (l) => l * 12, fmt: (l) => '+' + l * 12 + ' sucata' },
    { id: 'integrity', name: 'Casco Reforçado', icon: 'heart', desc: '+1 de integridade inicial por nível.',
      max: 4, costs: [25, 45, 75, 120], effect: (l) => l, fmt: (l) => '+' + l + ' integridade' },
    { id: 'damage', name: 'Pólvora Refinada', icon: 'bolt', desc: '+4% de dano de todas as torres por nível.',
      max: 5, costs: [30, 50, 80, 120, 170], effect: (l) => l * 0.04, fmt: (l) => '+' + l * 4 + '% dano' }
  ];

  SB.GEARS = { perWaveDefeat: 2, victoryBase: 30, perStar: 10, firstClear: 20 };

  SB.STORY = [
    'Vhaldria foi o auge da engenhosidade. Cidades, trens e aeronaves moviam-se com o Éter, a energia extraída das profundezas do mundo.',
    'Então veio o Coração de Vhaldria, o maior reator já construído. Uma reação em cadeia silenciou as máquinas e derrubou as cidades. O mundo chamou aquilo de O Grande Silêncio.',
    'Das minas e fendas surgiram os Devoradores. Dez anos depois, os sobreviventes vivem em cidades-fortaleza. Você é o engenheiro encarregado de defendê-las — e de descobrir o que realmente aconteceu.'
  ];
})();
