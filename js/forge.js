/* Catálogo da Resistência. O roteiro clássico permanece disponível para retomadas. */
(function (S) {
  'use strict';
  const F = (S.Forge = {});
  const book = (F.book = {
    gatling: {
      name: 'Metralhadora a Vapor',
      paths: {
        pierce: {
          name: 'Perfuradora',
          desc: 'dano perfurante em fila',
          iv: 'Alcança mais um inimigo alinhado dentro do setor livre.',
          ult: 'Agulha de Vhaldria',
          skill: 'passiva. Ao romper uma placa, transfere o impacto restante ao próximo da fila uma vez.',
          active: false,
          art: 'A guia comprida recua em dois tempos.',
        },
        turbo: {
          name: 'Turbina de Saturação',
          desc: 'acelera enquanto mantém o foco',
          iv: 'A ventilação retarda o aquecimento.',
          ult: 'Roda de Fogo',
          skill: 'ativa com alvo visível. Acelera até o limite térmico e abre um período de resfriamento.',
          active: true,
          art: 'A roda lateral gira e as aletas se abrem.',
        },
        intercept: {
          name: 'Interceptadora',
          desc: 'prioriza voadores próximos',
          iv: 'Mantém o acompanhamento ao trocar de direção.',
          ult: 'Andorinha de Bronze',
          skill: 'ativa quando um voador entra na zona final. Acompanha esse alvo até sair do alcance.',
          active: true,
          art: 'O conjunto bascula e um visor em meia-lua acompanha a silhueta.',
        },
      },
    },
    cannon: {
      name: 'Canhão de Pressão',
      paths: {
        wide: {
          name: 'Demolidor',
          desc: 'amplia o impacto',
          iv: 'Reduz a perda de eficácia na borda.',
          ult: 'Martelo da Mina',
          skill: 'ativa sobre um grupo terrestre. Um segundo abalo atinge a borda da área inicial.',
          active: true,
          art: 'Dois anéis de pressão se afastam do centro.',
        },
        fire: {
          name: 'Fornalha',
          desc: 'aplica queimadura térmica',
          iv: 'Mantém uma faixa de brasas temporária no caminho.',
          ult: 'Sol da Fundição',
          skill:
            'ativa sobre um trecho ocupado. Reacende as brasas existentes uma vez, sem acumular áreas iguais.',
          active: true,
          art: 'Portinholas de ferro se abrem sobre o brilho âmbar.',
        },
        quake: {
          name: 'Bombarda Sísmica',
          desc: 'provoca um breve atordoamento',
          iv: 'Empurra alvos leves para trás na própria rota.',
          ult: 'Sino das Profundezas',
          skill:
            'ativa durante uma habilidade interrompível. Um pulso cancela a preparação e respeita imunidades.',
          active: true,
          art: 'O contrapeso desce e a poeira desenha um círculo baixo.',
        },
      },
    },
    tesla: {
      name: 'Bobina Tesla',
      paths: {
        chain: {
          name: 'Tempestade',
          desc: 'acrescenta saltos',
          iv: 'Aumenta a distância entre vizinhos elegíveis.',
          ult: 'Coroa da Serra',
          skill: 'passiva. O primeiro contato úmido permite uma bifurcação sem repetir alvos.',
          active: false,
          art: 'Duas hastes laterais se iluminam em sequência.',
        },
        static: {
          name: 'Campo Estático',
          desc: 'aplica lentidão',
          iv: 'Descargas repetidas imobilizam brevemente.',
          ult: 'Gaiola Azul',
          skill: 'ativa com inimigos reunidos. Forma uma zona de retenção com uma aplicação por alvo.',
          active: true,
          art: 'Aros inclinados se alinham e projetam uma grade curta.',
        },
        surge: {
          name: 'Sobrecarga',
          desc: 'concentra energia em um alvo',
          iv: 'Acumula carga nos intervalos sem alvo.',
          ult: 'Pulso do Dínamo',
          skill: 'ativa com carga cheia. Consome a reserva para atingir um alvo marcado ou prioritário.',
          active: true,
          art: 'O núcleo sobe entre anéis que se apagam após o pulso.',
        },
      },
    },
    condenser: {
      name: 'Condensador de Lastro',
      paths: {
        ballast: {
          name: 'Válvula de Retenção',
          desc: 'intensifica a lentidão',
          iv: 'Prolonga o efeito na saída do raio.',
          ult: 'Âncora do Cais',
          skill: 'passiva. O primeiro alvo veloz de cada pulso perde a arrancada se for suscetível.',
          active: false,
          art: 'O manômetro desce e três cilindros comprimem juntos.',
        },
        push: {
          name: 'Compressor Industrial',
          desc: 'recua a dianteira do grupo',
          iv: 'Um segundo pulso alcança retardatários.',
          ult: 'Maré de Ferro',
          skill:
            'ativa próximo ao posto ameaçado. Afasta o grupo terrestre sem repetir a passagem pelo posto.',
          active: true,
          art: 'Pistões alternam e o vapor se desloca contra o fluxo.',
        },
        mist: {
          name: 'Névoa Condensada',
          desc: 'umedece uma zona',
          iv: 'O vapor permanece entre pulsos.',
          ult: 'Orvalho de Latão',
          skill:
            'ativa numa curva ocupada. Mantém a umidade para uma reação elétrica por alvo durante a janela.',
          active: true,
          art: 'Válvulas altas desenham uma faixa pontilhada sobre o piso.',
        },
      },
    },
    beacon: {
      name: 'Farol de Inspeção',
      paths: {
        detect: {
          name: 'Observatório',
          desc: 'revela presenças ocultas',
          iv: 'Compartilha a detecção com aliados ligados.',
          ult: 'Olho da Vigília',
          skill:
            'ativa diante de um contato anômalo. Varre o setor e mantém os contatos visíveis por uma janela curta.',
          active: true,
          art: 'A cúpula abre e o feixe percorre o arco.',
        },
        analyze: {
          name: 'Analisador Anatômico',
          desc: 'expõe uma fraqueza conhecida',
          iv: 'Renova a vulnerabilidade ao encontrar uma placa rompida.',
          ult: 'Lente do Cirurgião',
          skill: 'passiva. O primeiro acerto compatível na fraqueza revelada recebe um bônus único.',
          active: false,
          art: 'Duas lentes convergem sobre um losango vazado.',
        },
        relay: {
          name: 'Central de Comando',
          desc: 'transmite prioridades',
          iv: 'Melhora a troca de alvo em torres vizinhas.',
          ult: 'Mesa do Operador',
          skill:
            'ativa após uma marca coletiva. Coordena o próximo ciclo dos aliados ligados que tenham alvos válidos.',
          active: true,
          art: 'Bandeirolas se erguem e pontos de luz percorrem os cabos.',
        },
      },
    },
    alchemy: {
      name: 'Dispersor Alquímico',
      paths: {
        acid: {
          name: 'Desincrustador',
          desc: 'desgasta placas',
          iv: 'Transfere o excedente apenas para outra placa do mesmo alvo.',
          ult: 'Chave de Escória',
          skill: 'passiva. A ruptura revela uma fraqueza temporária que o Farol pode renovar.',
          active: false,
          art: 'A carcaça se divide e o indicador de placa se parte.',
        },
        poison: {
          name: 'Esporos de Vidro',
          desc: 'envenenamento com dano periódico físico',
          iv: 'Prolonga o efeito em criaturas orgânicas já afetadas.',
          ult: 'Jardim Selado',
          skill:
            'ativa com vários alvos suscetíveis. Estende o efeito uma vez aos vizinhos, sem propagação em cadeia.',
          active: true,
          art: 'Um domo facetado sobe e libera pontos de luz verdes.',
        },
        bath: {
          name: 'Banho de Óxido',
          desc: 'trata uma faixa do piso',
          iv: 'Uma passagem molhada retém a faixa por mais tempo.',
          ult: 'Canal Ocre',
          skill:
            'ativa numa zona indicada na planta. O primeiro contato de cada criatura reduz a proteção daquela travessia.',
          active: true,
          art: 'O distribuidor gira e delimita o trecho com duas marcas ocres.',
        },
      },
    },
    automata: {
      name: 'Estação de Autômatos',
      paths: {
        block: {
          name: 'Porteiro',
          desc: 'contém brevemente um inimigo leve',
          iv: 'Alterna a guarda com uma unidade reserva.',
          ult: 'Guarda da Estação',
          skill:
            'ativa quando há ameaça ao posto. Forma uma barreira temporária com limite de ocupantes e duração.',
          active: true,
          art: 'Os dois autômatos travam as patas, ladeando o trilho.',
        },
        patrol: {
          name: 'Patrulheiro',
          desc: 'percorre o trecho e causa dano físico',
          iv: 'Aplica sangramento somente em criaturas suscetíveis.',
          ult: 'Ronda do Último Turno',
          skill: 'ativa quando há fuga. Faz uma passagem de retorno até o limite da área e volta à estação.',
          active: true,
          art: 'Uma luz de serviço troca de lado antes do retorno.',
        },
        drone: {
          name: 'Auxiliar',
          desc: 'envia um drone a uma torre próxima',
          iv: 'O drone reduz interferência temporária.',
          ult: 'Enxame de Oficina',
          skill:
            'ativa se houver pane. Distribui a assistência por torres distintas, sem reconstruir uma ruína.',
          active: true,
          art: 'Pequenas cápsulas deixam o hangar e retornam às baias.',
        },
      },
    },
    ice: {
      name: 'Câmara Glacial',
      paths: {
        frost: {
          name: 'Geada',
          desc: 'acumula frio num alvo',
          iv: 'Congela ao atingir o limiar indicado.',
          ult: 'Relógio de Inverno',
          skill: 'passiva. O primeiro congelamento completo interrompe uma preparação vulnerável.',
          active: false,
          art: 'O ponteiro se detém e o aro cria cristais.',
        },
        floor: {
          name: 'Piso Vítreo',
          desc: 'cobre uma curva com gelo',
          iv: 'A área persiste depois do pulso.',
          ult: 'Passagem de Cristal',
          skill:
            'ativa sobre piso habilitado. Estende o trecho lento até a próxima marca da planta sem trocar a rota.',
          active: true,
          art: 'Placas translúcidas surgem na ordem do avanço.',
        },
        break: {
          name: 'Fratura',
          desc: 'prepara alvos para ruptura',
          iv: 'Sinaliza a janela antes do degelo.',
          ult: 'Catedral de Gelo',
          skill:
            'passiva. Romper o gelo de um alvo transfere frio parcial aos vizinhos, sem produzir nova ruptura automática.',
          active: false,
          art: 'Três lâminas de cristal se abrem de dentro para fora.',
        },
      },
    },
    sky: {
      name: 'Interceptador Celeste',
      paths: {
        watch: {
          name: 'Vigia de Altitude',
          desc: 'acompanha o voador mais veloz',
          iv: 'Conserva a leitura de velocidade entre contatos.',
          ult: 'Pico do Vigia',
          skill: 'passiva. A primeira arrancada na faixa aciona uma resposta adicional com recarga própria.',
          active: false,
          art: 'O catavento aponta para o contato e recolhe as pás.',
        },
        net: {
          name: 'Rede de Céu',
          desc: 'cobre voadores agrupados',
          iv: 'Divide o efeito elétrico entre vizinhos em voo.',
          ult: 'Aurora dos Cabos',
          skill: 'ativa contra um grupo aéreo. Cria uma faixa de eletrificação de uso único por alvo.',
          active: true,
          art: 'Um arco luminoso une dois mastros e se desfaz.',
        },
        echo: {
          name: 'Ressonador',
          desc: 'desorienta formações em voo',
          iv: 'Reduz por instantes a vantagem de velocidade do grupo.',
          ult: 'Silêncio do Cume',
          skill: 'ativa ao detectar um sinal interrompível. Suspende o reforço aéreo local por uma janela.',
          active: true,
          art: 'Discos de cobre vibram e um anel tracejado se fecha.',
        },
      },
    },
    scope: {
      name: 'Observatório de Precisão',
      paths: {
        star: {
          name: 'Astrônomo',
          desc: 'prioriza a maior ameaça ao objetivo',
          iv: 'Conserva parte do foco quando um alvo sai.',
          ult: 'Meridiano de Sal',
          skill: 'ativa com foco completo. Concentra a ação no inimigo selecionado dentro do alcance.',
          active: true,
          art: 'O arco graduado encaixa num disco vertical.',
        },
        atlas: {
          name: 'Cartógrafo',
          desc: 'acompanha duas curvas visíveis',
          iv: 'Compartilha o segundo contato com um aliado.',
          ult: 'Atlas de Cobre',
          skill:
            'passiva. Se o alvo cair durante o foco, transfere a leitura a um sucessor válido sem cobrar outro ciclo.',
          active: false,
          art: 'A mesa inferior gira para a nova coordenada.',
        },
        crack: {
          name: 'Leitor de Fendas',
          desc: 'prefere placas já comprometidas',
          iv: 'Mantém a indicação da placa até a ruptura.',
          ult: 'Estrela Partida',
          skill:
            'passiva. O primeiro impacto sobre uma falha exposta abre uma janela de vulnerabilidade, sem duplicar a marca do Farol.',
          active: false,
          art: 'O visor triplo forma uma estrela e depois se separa.',
        },
      },
    },
    repair: {
      name: 'Oficina de Campanha',
      paths: {
        fix: {
          name: 'Equipe de Reparo',
          desc: 'reduz o tempo de avaria',
          iv: 'Assiste uma segunda vizinha após concluir o primeiro serviço.',
          ult: 'Turno Extra',
          skill:
            'ativa em pane grave. Restaura uma torre elegível em potência reduzida até concluir o reparo.',
          active: true,
          art: 'O guindaste se estende e os operários recolhem a lona.',
        },
        salvage: {
          name: 'Recicladora',
          desc: 'recupera sucata de placas rompidas perto da Oficina',
          iv: 'O primeiro abate elegível por um aliado conectado também pode gerar sucata.',
          ult: 'Pátio de Retorno',
          skill:
            'passiva. Ao usar as duas fontes na mesma onda, concede um lote adicional dentro do limite daquela onda.',
          active: false,
          art: 'Uma esteira leva peças ao depósito e o contador avança.',
        },
        steam: {
          name: 'Casa de Máquinas',
          desc: 'fornece resfriamento por tubulação',
          iv: 'Transfere carga excedente a um equipamento compatível.',
          ult: 'Fôlego da Linha',
          skill:
            'ativa com reserva disponível. Redistribui a carga armazenada pela rede, descontando o total na origem.',
          active: true,
          art: 'Válvulas se abrem na direção da transferência.',
        },
      },
    },
    aether: {
      name: 'Projetor de Éter',
      paths: {
        contagion: {
          name: 'Contágio',
          desc: 'aplica contaminação por Éter',
          iv: 'Avisa quando o contato pode reagir com eletricidade.',
          ult: 'Eco do Coração',
          skill:
            'passiva. Uma reação válida interrompe a habilidade em preparação e consome as marcas participantes.',
          active: false,
          art: 'O núcleo pulsa em sentido contrário ao arco elétrico.',
        },
        stabilize: {
          name: 'Estabilizador',
          desc: 'reduz interferência em uma ligação',
          iv: 'Armazena parte da carga perdida em uma falha.',
          ult: 'Farol do Silêncio',
          skill:
            'ativa diante de sabotagem sinalizada. Protege um circuito de uma interferência e esgota a reserva.',
          active: true,
          art: 'Anéis encaixam ao redor do núcleo e um ponto azul percorre o cabo.',
        },
        prism: {
          name: 'Prisma',
          desc: 'divide o dano entre alvos marcados',
          iv: 'Redireciona a parcela de um alvo perdido a outro elegível.',
          ult: 'Aurora de Vhaldria',
          skill:
            'ativa em carga plena. Reúne as parcelas em um alvo ou as reparte pelos marcados, mantendo o orçamento total de dano.',
          active: true,
          art: 'O prisma abre três faces que voltam a se unir.',
        },
      },
    },
  });
  F.ids = Object.keys(book);
  F.modules = [
    'Potência',
    'Alcance',
    'Cadência',
    'Térmico',
    'Refrigeração',
    'Eficiência',
    'Detecção',
    'Manutenção',
    'Experimental',
    'Leitura do Eco',
  ];
  F.priorities = [
    'Automática',
    'Primeiro',
    'Último',
    'Próximo',
    'Distante',
    'Mais vida',
    'Menos vida',
    'Veloz',
    'Voador',
    'Blindado',
    'Chefe',
    'Maior ameaça',
  ];
  F.regions = ['Linha de Ferrugem', 'Bacia das Caldeiras', 'Serra dos Cabos', 'Distrito do Coração'];
  const machines = [
    [
      'alchemy',
      'Alquimia',
      80,
      105,
      1.6,
      24,
      'physical',
      'Físico',
      1,
      0,
      'Corrói placas e enfraquece grupos terrestres.',
    ],
    [
      'automata',
      'Autômatos',
      95,
      125,
      2,
      26,
      'physical',
      'Físico',
      1,
      0,
      'Envia uma unidade mecânica para conter a frente da coluna.',
    ],
    [
      'ice',
      'Glacial',
      90,
      115,
      1.4,
      20,
      'ice',
      'Criogênico',
      1,
      0,
      'Acumula frio até congelar. Impactos quebram o gelo.',
    ],
    [
      'sky',
      'Celeste',
      85,
      155,
      0.8,
      28,
      'physical',
      'Físico',
      0,
      1,
      'Vigia a faixa de voo. Não atinge o solo.',
    ],
    [
      'scope',
      'Precisão',
      110,
      205,
      3,
      118,
      'piercing',
      'Perfurante',
      1,
      1,
      'Foco de longo alcance contra um alvo visível.',
    ],
    [
      'repair',
      'Oficina',
      80,
      125,
      4,
      0,
      'support',
      'Serviço',
      0,
      0,
      'Repara, resfria e acelera uma torre vizinha.',
    ],
    [
      'aether',
      'Éter',
      115,
      145,
      2.4,
      82,
      'aether',
      'Éter',
      1,
      1,
      'Contamina o alvo. Eletricidade interrompe habilidades.',
    ],
  ];
  for (const [id, short, cost, range, cd, dmg, damageType, damageLabel, ground, air, desc] of machines) {
    S.TOWERS[id] = {
      id,
      name: book[id].name,
      short,
      cost,
      ground,
      air,
      sector: 5,
      damageType,
      damageLabel,
      desc,
      levels: [1, 1.36, 1.75, 2.2].map((m, i) => ({
        dmg: Math.round(dmg * m),
        range: range + i * 7,
        cd: cd * (1 - i * 0.07),
      })),
      up: [
        { scrap: 75, ether: 0 },
        { scrap: 115, ether: 2 },
        { scrap: 170, ether: 2 },
      ],
      specs: {},
    };
  }
  S.LEVEL_NAMES[4] = 'V';
  S.CONFIG.speeds = [1, 2, 3, 0.5];
  for (const id of F.ids) {
    const d = S.TOWERS[id],
      l = d.levels[3];
    d.levels[4] = { ...l, dmg: Math.round(l.dmg * 1.21), cd: l.cd * 0.94, range: l.range + 8 };
    d.up[3] = { scrap: 190, ether: 2 };
    for (const [key, p] of Object.entries(book[id].paths)) {
      const prior = d.specs[key];
      if (!prior) d.specs[key] = { ...p, mods: {}, supreme: {} };
    }
  }
  const changes = {
    intercept: { cdMul: 0.82 },
    quake: { splashMul: 1.16 },
    surge: { chainAdd: -2, dmgMul: 2 },
    push: { cdMul: 0.91 },
    mist: { dmgMul: 1.1 },
    analyze: { dmgMul: 1.35 },
    relay: { cdMul: 0.84 },
    poison: { cdMul: 0.82 },
    patrol: { dmgMul: 1.6 },
    star: { dmgMul: 1.36 },
    watch: { cdMul: 0.8 },
    prism: { dmgMul: 1.24 },
  };
  for (const d of Object.values(S.TOWERS))
    for (const [k, v] of Object.entries(d.specs)) if (changes[k]) v.mods = changes[k];
  const base = S.mapFor,
    next = S.nextSector,
    basic = S.towersFor;
  const short = (F.first = {
    ...S.MAP,
    scene: S.MAP,
    assignment: { ...S.MAP.assignment, split: 3 },
    duration: '3–5',
    brief:
      'Cinco ondas. Proteja o depósito até a terceira, depois mantenha a subestação. As Vespas vêm pelo alto. Use o Comando para rever a previsão.',
    victory: 'A subestação voltou a alimentar os trilhos. O próximo trem aguarda na Estação.',
    waves: [0, 1, 2, 3, 7].map((j, i) => ({
      ...S.WAVES[j],
      groups: S.WAVES[j].groups.map((g, k) => ({ ...g, n: [[10], [14], [10, 2], [8, 5], [20, 9, 6]][i][k] })),
    })),
  });
  const missions = [
    [
      'Estação de Bombeamento',
      'Admissão',
      'Mantenha a primeira bomba ligada',
      'O bombeiro encontra uma assinatura recente no quadro de turno.',
      5,
    ],
    [
      'Casas das Palafitas',
      'Enfermaria',
      'Defenda o abrigo elevado',
      'A família resgatada indica a cisterna potável.',
      6,
    ],
    [
      'Pátio das Cisternas',
      'Tanque reserva',
      'Proteja a distribuição',
      'O medidor indica refluxo vindo do dique.',
      6,
    ],
    [
      'Dique das Três Bocas',
      'Comporta',
      'Segure a sala de comando',
      'A água baixou. Há uma passagem até o funicular.',
      8,
    ],
    [
      'Funicular do Sal',
      'Cabine',
      'Cubra a retirada no terminal',
      'A equipe reconheceu um código das antenas.',
      5,
    ],
    [
      'Jardim das Antenas',
      'Retransmissor',
      'Sustente a transmissão',
      'Um pedido de retirada ficou gravado na central.',
      6,
    ],
    [
      'Arquivo Suspenso',
      'Caixa de registros',
      'Defenda o elevador',
      'Os arquivos apontam um gerador na torre.',
      7,
    ],
    [
      'Torre do Vendaval',
      'Gerador',
      'Proteja o transmissor',
      'A transmissão revela uma ligação com a capital.',
      8,
    ],
    [
      'Bairro dos Medidores',
      'Posto auxiliar',
      'Restabeleça a ligação',
      'A corrente desvia para uma galeria subterrânea.',
      6,
    ],
    [
      'Galeria de Alívio',
      'Registrador',
      'Resgate a equipe técnica',
      'Os técnicos encontraram o acesso ao reator.',
      7,
    ],
    [
      'Coração de Vhaldria',
      'Regulador',
      'Estabilize o núcleo',
      'Os reguladores respondem. A última linha está aberta.',
      8,
    ],
    [
      'O Primeiro Turno',
      'Antena',
      'Defenda o núcleo',
      'A energia retorna ao primeiro trecho da rede. O turno continua.',
      9,
    ],
  ];
  F.extras = missions.map(([name, post, end, note, count], i) => {
    const region = 1 + Math.floor(i / 4),
      j = i % 4,
      scene = S.WORLD_ONE[[1, 2, 1, 3][j]],
      boss = j === 3;
    const waves = Array.from({ length: count }, (_, k) => {
      const groups = [{ t: 'crawler', n: 8 + region + 2 * k, at: 0, gap: 1.05 }];
      if (k >= 1) groups.push({ t: 'armored', n: Math.floor((k + region) / 2), at: 4, gap: 3.25 });
      if (k >= 2 || region === 2)
        groups.push({ t: 'wasp', n: region === 2 ? 5 + k : 2 + k, at: 6, gap: 1.45 });
      if (k >= 3)
        groups.push({
          t: ['sprinter', 'courier', 'riveter', 'lantern'][(i + k) % 4],
          n: 2 + Math.floor(k / 3),
          at: 9,
          gap: 2.8,
        });
      if (boss && k === count - 1)
        groups.push({ t: region === 2 ? 'signalman' : 'boss', n: 1, at: 16, gap: 1 });
      return { groups, ether: 2 };
    });
    return {
      ...scene,
      scene,
      region,
      index: i,
      number: j + 1,
      id: 'linha-' + (region + 1) + '-' + (j + 1),
      name,
      subtitle: F.regions[region],
      waves,
      automatic: j === 1,
      switches: j === 3 ? 3 : undefined,
      stopBoss: boss,
      objective: post,
      reserve: 100 + region * 35,
      assignment: {
        ...scene.assignment,
        post,
        end,
        split: Math.floor(count / 2),
        success: 'Equipe a salvo.',
        loss: 'Perdemos o posto.',
      },
      brief:
        'Proteja ' +
        post +
        ' até a onda ' +
        Math.floor(count / 2) +
        '. ' +
        end +
        '. ' +
        [
          'Água nos canais conduz eletricidade.',
          'Repetidores ampliam a detecção aérea.',
          'Vigie as panes da rede.',
        ][region - 1],
      victory: note,
      dispatch: 'Registro de ' + name + ' · ' + note,
    };
  });
  F.training = {
    ...S.STATION,
    scene: S.STATION,
    id: 'oficina-teste',
    name: 'Campo de provas',
    training: true,
    reserve: 9500,
    waves: [...S.STATION.waves, ...S.WAVES.slice(5)],
    assignment: { ...S.STATION.assignment, post: 'Bancada', end: 'Teste os projetos', split: 3 },
  };
  S.mapFor = (id) => F.extras.find((m) => m.id === id) || (id === F.training.id ? F.training : base(id));
  F.map = (id, modern) =>
    modern && base(id).id === S.MAP.id && !F.extras.some((m) => m.id === id) && id !== F.training.id
      ? short
      : S.mapFor(id);
  S.nextSector = (m) =>
    m === short
      ? S.STATION
      : m === F.training
        ? null
        : m.region
          ? F.extras[m.index + 1]
          : m === S.WORLD_ONE[3]
            ? F.extras[0]
            : next(m);
  F.unlocked = (map) =>
    !map.region ||
    (S.WORLD_ONE.every((m) => S.Save.level(m.id).done) &&
      F.extras.slice(0, map.index).every((m) => S.Save.level(m.id).done));
  F.library = (m) => {
    if (m.training) return F.ids;
    let n = 5;
    for (const [i, k] of [
      [0, 6],
      [1, 7],
      [2, 8],
      [4, 9],
      [5, 10],
      [8, 11],
      [9, 12],
    ])
      if (m.index >= i || (S.Save.data && S.Save.level(F.extras[i].id).done)) n = k;
    return n === 5 ? basic(m.scene || m) : F.ids.slice(0, n);
  };
  F.kit = (m) => {
    const ids = F.library(m);
    return ids.length <= 6 || m.training ? ids : [...ids.slice(0, 3), ...ids.slice(-3)];
  };
  S.towersFor = (m) => (m.training || m.region ? F.ids : basic(m.scene || m));
  F.path = (t) => book[t.type]?.paths[t.spec];
  F.defaultGear = [
    'Reparo da base',
    'Sobrecarga das torres',
    'Descarga de vapor',
    'Protocolo da locomotiva',
    'Reativar máquinas',
    'Suprimento de sucata',
    'Acionar comportas',
    'Experimento de Éter',
  ];
  F.dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  F.limit = (v, max = 999) => (Number.isFinite(v) ? Math.min(max, Math.max(0, v)) : 0);
  F.reactions = [
    'Condução na umidade',
    'Ruptura do gelo',
    'Placa corroída',
    'Interrupção por Éter',
    'Choque térmico',
  ];
  F.cleanTower = (t, raw) => {
    const path = book[t.type]?.paths[t.spec];
    t.modules = [
      ...new Set(
        (Array.isArray(raw?.modules) ? raw.modules : []).filter((m) => Number.isInteger(m) && F.modules[m]),
      ),
    ].slice(0, t.level >= 4 ? 2 : t.level >= 2 ? 1 : 0);
    t.priority = Math.floor(F.limit(raw?.priority, 11));
    t.manual = !!raw?.manual;
    for (const key of [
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
    ])
      t[key] = F.limit(raw?.[key], key === 'fuel' ? 100 : 120);
    if (raw?.fuel == null) t.fuel = 100;
    t.pending =
      raw?.pending &&
      t.work &&
      t.level < 5 &&
      (t.level !== 2 || Object.hasOwn(book[t.type].paths, raw.pending))
        ? String(t.level === 2 ? raw.pending : 'up')
        : null;
    return t;
  };
  F.cleanRun = (r, map) => ({
    edition: 23,
    kit: [...new Set((Array.isArray(r.kit) ? r.kit : []).filter((id) => F.ids.includes(id)))].slice(0, 6),
    crew: Array.from({ length: 8 }, (_, i) => !!r.crew?.[i]),
    lastStand: !!r.lastStand,
    scan: Math.floor(F.limit(r.scan, 3)) || 1,
    advance: r.advance !== false,
    clock: r.clock == null ? null : F.limit(r.clock, 10),
    wind: Math.floor(F.limit(r.wind, 2)),
    power: F.limit(r.power, 12),
    shield: F.limit(r.shield, 12),
  });
})(window.SB);
