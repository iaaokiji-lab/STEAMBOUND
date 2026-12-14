/* Mesa de projetos e ordens. Só o núcleo da partida liquida custos. */
(function (S) {
  'use strict';
  const F = S.Forge,
    $ = (id) => document.getElementById(id),
    desk = $('desk');
  const btn = (id, text, disabled = false, kind = '') =>
    '<button type="button" data-op="' +
    id +
    '" class="' +
    kind +
    '" ' +
    (disabled ? 'disabled' : '') +
    '>' +
    text +
    '</button>';
  const icon = (id, level = 1, spec = '') =>
    '<canvas width="160" height="160" data-project="' +
    id +
    '" data-rank="' +
    level +
    '" data-spec="' +
    spec +
    '"></canvas>';
  const title = (t) => '<h3>' + t + '</h3>',
    note = (t) => '<p>' + t + '</p>';
  const g = () => S.App.game;
  let resume = false,
    tab = '',
    selection = 0,
    orders = [],
    kits = {},
    feedback = '',
    region = 1;
  let preview;
  function display(name, html) {
    clearInterval(preview);
    const sc = $('desk-scroll')?.scrollTop || 0;
    desk.innerHTML =
      '<header><div><small>STEAMBOUND &nbsp; / &nbsp; ENGENHARIA</small><h2>' +
      name +
      '</h2></div>' +
      btn('exit', resume ? 'Retomar ✕' : 'Fechar ✕', false, 'gold') +
      '</header><section id="desk-scroll">' +
      html +
      '</section><output>' +
      feedback +
      '</output>';
    if (!desk.open) desk.showModal();
    for (const c of desk.querySelectorAll('canvas'))
      S.Sprites.towerIcon(
        c.getContext('2d'),
        c.dataset.project,
        c.width,
        +c.dataset.rank,
        c.dataset.spec || null,
      );
    const models = desk.querySelectorAll('.branches canvas');
    if (models.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      preview = setInterval(() => {
        if (!desk.open) return clearInterval(preview);
        if (document.hidden) return;
        for (const c of models)
          S.Sprites.towerIcon(
            c.getContext('2d'),
            c.dataset.project,
            c.width,
            5,
            c.dataset.spec,
            performance.now() / 1000,
          );
      }, 60);
    }
    $('desk-scroll').scrollTop = sc;
  }
  function atlas() {
    const maps = F.extras.filter((m) => m.region === region);
    display(
      F.regions[region],
      '<div class="regions">' +
        [1, 2, 3]
          .map((i) => btn('region:' + i, F.regions[i], false, i === region ? 'selected' : ''))
          .join('') +
        '</div>' +
        '<div class="sheets">' +
        maps
          .map((m) => {
            const lv = S.Save.level(m.id),
              open = F.unlocked(m);
            return (
              '<article><small>0' +
              m.number +
              ' · ' +
              m.waves.length +
              ' ONDAS &nbsp; ' +
              (lv.done ? '★'.repeat(lv.stars) : '') +
              '</small>' +
              title(m.name) +
              note(m.brief) +
              note('Projetos · ' + F.library(m).length + ' disponíveis') +
              btn('kit:' + m.id, 'Preparar', !open) +
              btn('start:' + m.id, open ? 'Defender' : 'Conclua o setor anterior', !open, 'gold') +
              '</article>'
            );
          })
          .join('') +
        '</div>',
    );
  }
  function library() {
    const seen = S.Save.data.reactions || [];
    display(
      'Diário de engenharia',
      note('12 famílias · 36 tecnologias supremas. Selecione uma torre para comparar os três caminhos.') +
        '<div class="projects">' +
        F.ids
          .map((id) =>
            btn(
              'info:' + id,
              icon(id) +
                '<span>' +
                S.TOWERS[id].name +
                '<small>' +
                S.TOWERS[id].cost +
                ' sucata</small></span>',
            ),
          )
          .join('') +
        '</div>' +
        title('Reações descobertas') +
        note(F.reactions.map((r, i) => (seen[i] ? r : '?')).join('  ·  ')) +
        btn('train', 'Abrir Campo de Provas', false, 'gold'),
    );
  }
  function detail(id) {
    const d = S.TOWERS[id],
      p = F.book[id];
    display(
      d.name,
      btn('library', '‹ Todos os projetos') +
        note(d.desc + ' · ' + d.damageLabel + ' · ' + d.cost + ' sucata') +
        '<div class="projects">' +
        [1, 2]
          .map(
            (l) =>
              '<article>' +
              icon(id, l) +
              '<b>' +
              S.LEVEL_NAMES[l - 1] +
              ' · ' +
              d.levels[l - 1].dmg +
              ' dano · alcance ' +
              d.levels[l - 1].range +
              '</b></article>',
          )
          .join('') +
        '</div>' +
        '<div class="branches">' +
        Object.entries(p.paths)
          .map(
            ([k, a]) =>
              '<article>' +
              icon(id, 5, k) +
              title(a.name) +
              note('III · ' + a.desc) +
              note('IV · ' + a.iv) +
              '<b>V · ' +
              a.ult +
              '</b>' +
              note(a.skill) +
              note(a.art) +
              '</article>',
          )
          .join('') +
        '</div>',
    );
  }
  let kitMap;
  function kit(m) {
    kitMap = m;
    const ids = F.library(m),
      current = (kits[m.id] ??= F.kit(m).slice());
    display(
      'Projetos · ' + m.name,
      note(
        'Escolha até seis projetos. ' +
          current.length +
          '/6 selecionados. A seleção vale para a próxima defesa.',
      ) +
        '<div class="projects">' +
        ids
          .map((id) =>
            btn(
              'toggle:' + id,
              icon(id) +
                '<span>' +
                (current.includes(id) ? '✓ ' : '') +
                S.TOWERS[id].short +
                '<small>' +
                S.TOWERS[id].cost +
                ' sucata</small></span>',
              false,
              current.includes(id) ? 'selected' : '',
            ),
          )
          .join('') +
        '</div>' +
        btn('start:' + m.id, 'Iniciar defesa', !current.length, 'gold') +
        btn('library', 'Diário técnico') +
        btn('train', 'Campo de Provas') +
        (m.region ? btn('region:' + m.region, 'Voltar à região') : ''),
    );
  }
  function actions() {
    const q = g(),
      t = q.towerAt(selection),
      lv = q.level;
    const held = orders.reduce(
      (a, x) => ({ scrap: a.scrap + x.cost.scrap, ether: a.ether + (x.cost.ether || 0) }),
      { scrap: 0, ether: 0 },
    );
    const free = { scrap: q.econ.scrap - held.scrap, ether: q.econ.ether - held.ether };
    const pending = orders.some((x) => x.slot === selection);
    const item = (a, c, label) =>
      btn(
        'order:' + a,
        label + ' · ' + c.scrap + ' S' + (c.ether ? ' / ' + c.ether + ' É' : ''),
        pending || c.scrap > free.scrap || c.ether > free.ether,
      );
    let h =
      note(
        'Saldo livre · ' +
          free.scrap +
          ' sucata · ' +
          free.ether +
          ' Éter. As ordens entram em vigor ao retomar.',
      ) +
      '<div class="projects">' +
      q.map.slots
        .map((s) => {
          const a = q.towerAt(s.id);
          return btn(
            'slot:' + s.id,
            (a ? icon(a.type, a.level, a.spec || '') : '') +
              '<span>P' +
              (s.id + 1) +
              ' · ' +
              (a ? a.def.short : 'Livre') +
              '</span>',
            false,
            selection === s.id ? 'selected' : '',
          );
        })
        .join('') +
      '</div>';
    if (!t)
      h +=
        title('Montar na plataforma ' + (selection + 1)) +
        q.kit.map((id) => item(id, { scrap: S.TOWERS[id].cost }, S.TOWERS[id].short)).join('');
    else {
      const price = S.Upgrades.nextCost(t),
        p = F.path(t);
      h +=
        title(t.def.name + ' · ' + S.LEVEL_NAMES[t.level - 1]) +
        note(
          'Alcance ' +
            Math.round(t.stats.range) +
            ' · dano ' +
            Math.round(t.stats.dmg) +
            ' · ' +
            (1 / t.stats.cd).toFixed(2) +
            '/s · ' +
            (t.work
              ? 'Obra ' + Math.ceil(t.work) + ' s'
              : t.fault
                ? 'Reparo ' + Math.ceil(t.fault) + ' s'
                : t.rest
                  ? 'Resfriando'
                  : 'Operacional'),
        );
      if (t.work || t.fault) h += note('Aguarde a conclusão do serviço.');
      else if (price)
        h +=
          t.level === 2
            ? Object.entries(F.book[t.type].paths)
                .map(([key, p]) => item(key, price, p.name))
                .join('')
            : item('up', price, 'Melhorar → ' + S.LEVEL_NAMES[t.level]);
      if (p) h += note(p.name + ' · ' + p.desc + '. ' + p.iv) + title('V · ' + p.ult) + note(p.skill);
      if (t.level === 5 && p?.active)
        h +=
          btn('manual', t.manual ? 'Modo manual' : 'Modo automático') +
          btn(
            'ability',
            t.cool ? 'Recarga ' + Math.ceil(t.cool) + ' s' : 'Ativar ao retomar',
            !!t.cool || !q.enemiesLeft || pending,
          );
      if (t.type !== 'repair') {
        h +=
          title('Prioridade') +
          '<select id="preference" aria-label="Prioridade">' +
          F.priorities
            .map(
              (p, i) =>
                '<option value="' + i + '" ' + (t.priority === i ? 'selected' : '') + '>' + p + '</option>',
            )
            .join('') +
          '</select>';
        if (q.enemies.length)
          h += note('Escolha uma criatura abaixo para concentrar os ataques.') + targets(true);
      }
      if (!q.enemiesLeft && t.level >= 2) {
        h +=
          title('Módulos · ' + t.modules.length + '/' + (t.level >= 4 ? 2 : 1)) +
          F.modules
            .map((m, i) =>
              btn(
                'mod:' + i,
                m,
                i === 9 && !q.map.training && !S.Save.level(S.ECHO[1].id).done,
                t.modules.includes(i) ? 'selected' : '',
              ),
            )
            .join('') +
          note('Leitura do Eco exige concluir o ramal. Experimental aumenta dano e reduz alcance.');
        if (t.spec)
          h +=
            title('Reconstruir · ' + Math.ceil(t.invested / 4) + ' sucata') +
            Object.entries(F.book[t.type].paths)
              .filter(([k]) => k !== t.spec)
              .map(([k, p]) => btn('change:' + k, p.name, pending || free.scrap < Math.ceil(t.invested / 4)))
              .join('');
      }
    }
    return h;
  }
  function targets(single) {
    return (
      '<div class="targets">' +
      btn('target:none', 'Limpar foco') +
      g()
        .enemies.slice()
        .sort((a, b) => b.progress() - a.progress())
        .map((e) =>
          btn(
            'target:' + e.id,
            e.def.name + ' #' + e.id + ' · ' + Math.ceil(e.hp) + ' PV',
            false,
            (single ? g().towerAt(selection)?.focus : g().focus) === e.id ? 'selected' : '',
          ),
        )
        .join('') +
      '</div>'
    );
  }
  function intel() {
    const q = g(),
      w = q.wave;
    let h =
      title(q.task) +
      note(
        'Reconhecimento ' +
          q.scan +
          ' · ' +
          (q.map.routes ? (q.gate === 'yard' ? 'Pátio' : 'Corredor') : 'Linha principal') +
          ' · ' +
          q.concurrent +
          ' ondas ativas.',
      ) +
      btn(
        'advance',
        q.advance ? 'Intervalos automáticos' : 'Chamada manual',
        false,
        q.advance ? 'selected' : '',
      ) +
      note(
        'Em sequências compatíveis, antecipe para ganhar até 10 de sucata. Estreias, mudanças de objetivo e chefes aguardam sua confirmação.',
      );
    for (let i = w; i < Math.min(w + q.scan, q.map.waves.length); i++) {
      const a = q.map.waves[i].groups.slice().sort((a, b) => (a.at || 0) - (b.at || 0)),
        n = a.reduce((s, x) => s + x.n, 0),
        air = a.some((x) => S.ENEMIES[x.t].flying);
      h +=
        '<article>' +
        title(
          'Onda ' +
            (i + 1) +
            ' · ' +
            n +
            ' contatos · ' +
            (a.some((x) => S.ENEMIES[x.t].boss) ? 'Crítica' : n > 20 ? 'Alta' : 'Regular'),
        ) +
        note(
          'Entradas em ~' +
            Math.ceil(Math.max(...a.map((x) => (x.at || 0) + (x.n - 1) * x.gap))) +
            ' s · ' +
            (air ? 'Solo e ar' : 'Solo'),
        ) +
        a
          .map((x) => {
            const d = S.ENEMIES[x.t],
              known = S.Save.data.seen.enemies[x.t] || q.map.training;
            return note(
              (x.at || 0) +
                's · ' +
                x.n +
                ' × ' +
                (known
                  ? d.name +
                    ' · ' +
                    d.lore +
                    ' ' +
                    Object.entries(d.res || {})
                      .filter(([, v]) => v)
                      .map(
                        ([k, v]) =>
                          (({ bullet: 'Físico', explosive: 'Explosivo', electric: 'Elétrico' })[k] || k) +
                          ' ' +
                          (v < 0 ? '+' : '−') +
                          Math.round(Math.abs(v) * 100) +
                          '%',
                      )
                      .join(' / ')
                  : '? Sinal desconhecido · ' + (d.flying ? 'via aérea' : 'via terrestre')),
            );
          })
          .join('') +
        '<b>Rádio · ' +
        (air
          ? 'Cubra a linha aérea com Tesla ou Metralhadora.'
          : 'Observe o ponto de encontro e a cobertura da curva.') +
        '</b></article>';
    }
    return h + title('Foco coletivo') + targets(false);
  }
  function emergency() {
    const q = g();
    return (
      title('Tripulação · uma ativação por serviço') +
      note('Serviços liberados conforme a campanha avança. Use durante a onda.') +
      F.defaultGear
        .map((n, i) =>
          btn(
            'crew:' + i,
            n + (i >= q.clearance ? ' · bloqueado' : q.crew[i] ? ' · usado' : ''),
            i >= q.clearance || q.crew[i] || !q.enemiesLeft,
          ),
        )
        .join('') +
      title('Última resistência') +
      note(
        'Com 25% de integridade ou menos, consome o primeiro serviço livre. Proteção por 6 s e reforço por 10 s. Não bloqueia chefes.',
      ) +
      btn(
        'stand',
        'Acionar protocolo',
        q.lastStand || q.integrity > q.maxIntegrity * 0.25 || !q.enemiesLeft,
        'gold',
      )
    );
  }
  function panel() {
    const q = g();
    const h =
      ['Previsão', 'Ordens', 'Tripulação']
        .map((s, i) => btn('tab:' + i, s, false, tab === i ? 'selected' : ''))
        .join('') +
      (orders.length ? btn('undo', 'Desfazer · ' + orders.length) : '') +
      (tab === 1 ? actions() : tab === 2 ? emergency() : intel());
    display(q.map.training ? 'Campo de provas' : 'Comando · ' + q.map.name, h);
  }
  function open(i) {
    resume = !S.App.paused;
    if (resume) S.App.paused = true;
    feedback = '';
    selection = g().selectedSlot ?? 0;
    tab = i;
    panel();
  }
  function exit() {
    desk.close();
    if (resume) {
      resume = false;
      S.App.setPaused(false);
    }
  }
  function order(a) {
    const q = g(),
      t = q.towerAt(selection);
    if (orders.some((v) => v.slot === selection)) return;
    orders.push({
      slot: selection,
      a,
      cost: a === 'skill' ? { scrap: 0 } : t ? S.Upgrades.nextCost(t) : { scrap: S.TOWERS[a].cost },
      build: !t,
    });
    feedback = 'Ordem reservada · P' + (selection + 1);
  }
  function flush() {
    const q = g();
    for (const x of orders) {
      const r =
        x.a === 'skill'
          ? { ok: F.trigger(q.towerAt(x.slot)) }
          : x.build
            ? q.build(x.slot, x.a)
            : q.upgrade(x.slot, x.a);
      if (!r.ok) S.UI.toast('P' + (x.slot + 1) + ' · Ordem indisponível', 'warn');
    }
    orders = [];
    S.UI.panelSig = '';
    q.autosave();
  }
  function perform(id) {
    const [a, v] = id.split(':'),
      q = g(),
      t = q?.towerAt(selection);
    feedback = '';
    if (a === 'exit') return exit();
    if (a === 'library') return library();
    if (a === 'info') return detail(v);
    if (a === 'region') {
      region = +v;
      return atlas();
    }
    if (a === 'kit') return kit(S.mapFor(v));
    if (a === 'toggle') {
      const ids = kits[kitMap.id],
        i = ids.indexOf(v);
      if (i >= 0 && ids.length > 1) ids.splice(i, 1);
      else if (i < 0 && ids.length < 6) ids.push(v);
      else feedback = 'Escolha de um a seis projetos.';
      return kit(kitMap);
    }
    if (a === 'start') {
      exit();
      S.App.requestDefense(v);
      return;
    }
    if (a === 'train') {
      exit();
      S.App.levelId = F.training.id;
      S.App.startLevel();
      return;
    }
    if (a === 'tab') tab = +v;
    if (a === 'slot') selection = +v;
    if (a === 'undo') orders.pop();
    if (a === 'order') order(v);
    if (a === 'ability') order('skill');
    if (a === 'manual') t.manual = !t.manual;
    if (a === 'advance') q.advance = !q.advance;
    if (a === 'mod' && !q.equip(t, +v)) feedback = 'Encaixe indisponível. Remova um módulo primeiro.';
    if (a === 'change' && !q.change(t, v)) feedback = 'Reconstrução indisponível.';
    if (a === 'target') {
      const who = tab === 1 ? t : q;
      who.focus = v === 'none' ? null : +v;
      feedback = who.focus ? 'Foco definido · #' + v : 'Foco removido';
    }
    if (a === 'crew' || a === 'stand') {
      if (a === 'stand' ? q.stand() : q.assist(+v)) return exit();
      feedback = 'Sem alvo ou condição válida. Serviço preservado.';
    }
    panel();
  }
  S.Dispatch = {
    init() {
      $('ops').onclick = () => open(g().selectedSlot != null ? 1 : 0);
      $('pause-plan').onclick = () => open(1);
      $('practice').onclick = () => perform('train');
      $('tech').onclick = () => {
        feedback = '';
        library();
      };
      $('loadout').onclick = () => {
        feedback = '';
        kit(S.mapFor(S.App.levelId));
      };
      desk.addEventListener('cancel', (e) => {
        e.preventDefault();
        exit();
      });
      desk.onclick = (e) => {
        const b = e.target.closest('[data-op]');
        if (b) {
          if (['region', 'info', 'library', 'tab', 'slot'].includes(b.dataset.op.split(':')[0]))
            $('desk-scroll').scrollTop = 0;
          perform(b.dataset.op);
        }
      };
      desk.onchange = (e) => {
        if (e.target.id === 'preference') g().towerAt(selection).priority = +e.target.value;
      };
    },
    open,
    flush,
    region(i) {
      feedback = '';
      region = i;
      atlas();
    },
    closeOpen() {
      if (!desk.open) return false;
      exit();
      return true;
    },
    applyKit(q) {
      if (q.modern && kits[q.map.id]?.length) q.kit = kits[q.map.id].slice();
    },
    reset() {
      orders = [];
      resume = false;
      feedback = '';
      if (desk.open) desk.close();
    },
  };
})(window.SB);
