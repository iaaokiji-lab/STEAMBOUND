/* Sala do trem e leitura da campanha. As vitórias são a única fonte de reconstrução. */
(function () {
  'use strict';
  const SB = window.SB;
  const $ = id => document.getElementById(id);
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const posts = [
    ['Mantenha a fábrica de pé.', 'Quatro posições fixas', 'Fábrica reativada', 344, 326],
    ['Proteja os mineiros até a partida.', 'Portão manual após a primeira onda', 'Estação em operação', 1634, 298],
    ['Garanta a travessia do trem.', 'Galerias alternadas automaticamente', 'Ponte reconectada', 977, 378],
    ['Mantenha o acesso ao abrigo.', 'Duas cargas para mudar de rota', 'Acesso à mina seguro', 1290, 318]
  ];
  const Command = SB.Command = {
    fromCab: false,
    init() {
      this.screen = $('screen-command');
      this.ctx = $('cab-light').getContext('2d');
      $('btn-command').onclick = () => this.open();
      $('leave-command').onclick = () => SB.App.toMenu();
      $('menu-full').onclick = () => $('set-fullscreen').click();
      document.addEventListener('fullscreenchange', () => {
        $('menu-full').textContent = document.fullscreenElement ? 'Sair da tela cheia' : 'Tela cheia';
      });
      const fitKeyboard = () => {
        const v = window.visualViewport;
        const compact = !$('engineer-form').hidden && !this.screen.hidden &&
          (window.innerHeight < 230 || (v && v.height < window.innerHeight - 65));
        this.screen.classList.toggle('typing', !!compact);
        this.screen.style.setProperty('--visible-h', (v?.height || window.innerHeight) + 'px');
        this.screen.style.setProperty('--visible-y', (v?.offsetTop || 0) + 'px');
      };
      window.visualViewport?.addEventListener('resize', fitKeyboard);
      window.visualViewport?.addEventListener('scroll', fitKeyboard);
      window.addEventListener('resize', fitKeyboard);
      $('command-atlas').onclick = () => {
        // Consultar o Atlas nunca substitui o ponto de retomada.
        this.fromCab = true;
        SB.UI.showBrief(SB.Save.data.run?.mapId);
      };
      for (const [id, destination] of [['cab-shop','workshop'],['cab-diary','codex']]) {
        $(id).onclick = () => { this.fromCab = true; SB.UI.go(destination); };
      }
      $('edit-engineer').onclick = () => {
        const e = SB.Save.data.engineer;
        $('engineer-name').value = e?.name || '';
        $('engineer-gender').value = e?.gender || 'unspecified';
        $('command-home').hidden = true;
        $('engineer-form').hidden = false;
        fitKeyboard();
        $('engineer-name').focus({preventScroll:true});
      };
      $('cancel-engineer').onclick = () => this.open(true);
      $('engineer-form').onsubmit = event => {
        event.preventDefault();
        if (!SB.Save.setEngineer($('engineer-name').value, $('engineer-gender').value)) {
          SB.UI.toast('Digite um nome de até 24 caracteres.');
          return;
        }
        this.open(true);
      };
      this.initZoom();
    },
    status(count) {
      return count === SB.WORLD_ONE.length ? 'Reconquistada' : count ? 'Em recuperação' : 'Disponível';
    },
    open(editing = false) {
      this.fromCab = false;
      SB.Audio.play('click');
      $('command-home').hidden = false;
      $('engineer-form').hidden = true;
      this.screen.classList.remove('typing');
      const e = SB.Save.data.engineer;
      const role = { masculine: 'Eng.', feminine: 'Eng.ª' };
      $('cab-name').textContent = e ? (role[e.gender] || 'Comando') + ' ' + e.name : 'Criar personagem';
      const done = SB.WORLD_ONE.map(m => SB.Save.level(m.id).done);
      const count = done.filter(Boolean).length;
      this.done = done;
      $('cab-progress').textContent = this.status(count) + ' · ' + count + '/' + done.length + ' setores';
      $('cab-track').replaceChildren(...done.map((won, i) => {
        const point = document.createElement('button');
        const map = SB.WORLD_ONE[i];
        point.disabled = !SB.availableSectors().includes(map);
        point.setAttribute('aria-label', map.name + (won ? ' concluída' : ''));
        point.onclick = () => { this.fromCab = true; SB.UI.showBrief(map.id); };
        point.classList.toggle('active', won);
        point.textContent = won ? '✓' : i + 1;
        return point;
      }));
      this.lastDraw = null;
      SB.UI.showScreen('command');
      if (editing) $('edit-engineer').focus({preventScroll:true});
    },
    back() {
      if (!this.screen.hidden) {
        if (!$('engineer-form').hidden) this.open(true);
        else SB.App.toMenu();
        return true;
      }
      if (!this.fromCab || !$('screen-story').hidden) return false;
      if (!$('screen-brief').hidden && SB.UI.atlasWorlds) SB.UI.showBrief(SB.App.levelId);
      else this.open();
      return true;
    },
    // Reutiliza o loop principal. Mesma proporção da pintura, inclusive ao girar.
    draw(ts) {
      if (this.screen.hidden) return false;
      const still = motion.matches || SB.Save.data.settings.quality === 'low';
      if (document.hidden || (this.lastDraw !== null && (still || ts - this.lastDraw < 40))) return true;
      this.lastDraw = ts;
      const c = this.ctx, t = ts / 1000;
      c.clearRect(0,0,768,512);
      c.save();
      c.globalCompositeOperation = 'lighter';
      function glow(x,y,r,color) {
        const g = c.createRadialGradient(x,y,0,x,y,r);
        g.addColorStop(0,color); g.addColorStop(1,'transparent');
        c.fillStyle = g; c.fillRect(x-r,y-r,2*r,2*r);
      }
      glow(235,184,58,'#ffb53a55');
      glow(650,156,40,'#ffa52d55');
      for (const [i,[x,y]] of [[253,270],[370,320],[448,242],[562,310]].entries()) {
        if (this.done[i]) glow(x,y,still ? 24 : 24 + 5*Math.sin(t*2+i),'#64fbebed');
      }
      if (!still) {
        c.fillStyle = '#ffdea0';
        for (let i=0;i<32;i++) {
          const f = (i*.618 + t*.055) % 1;
          c.globalAlpha = Math.sin(f*Math.PI)*.63;
          c.beginPath(); c.arc(105+(i*113)%555+Math.sin(t+i)*6,340-238*f,.55+i%3*.32,0,Math.PI*2); c.fill();
        }
      }
      c.restore();
      return true;
    },
    restore(worlds) {
      const layer = $('restoration');
      if (worlds) return;
      // Apenas coordenadas fixas da arte. Os dados do jogador são sempre texto.
      layer.innerHTML = posts.map(([, , , x, y], i) => {
        if (!SB.Save.level(SB.WORLD_ONE[i].id).done) return '';
        return '<g data-post="'+i+'" transform="translate('+x+' '+y+')">' +
          '<path d="M0 0V-100" stroke="#2b1a10" stroke-width="10"/><path d="M0 0V-100" stroke="#eab958" stroke-width="4"/>' +
          '<path d="M2 -96H75L59 -75L75 -53H2Z" fill="#126158" stroke="#fcda8d" stroke-width="4"/>' +
          '<path d="M22 -77l9 10 18 -20" fill="none" stroke="#fff4cc" stroke-width="7"/>' +
          '<circle r="27" fill="#ffcd4677" class="post-light"/><circle r="10" fill="#fffbd6" stroke="#995217" stroke-width="3"/></g>';
      }).join('');
    },
    orders(map) {
      const i = SB.WORLD_ONE.indexOf(map.scene||map), lv = SB.Save.level(map.id);
      const [objective,rule,repaired] = map.orders || posts[i];
      const reward = stars => SB.Economy.gearsForResult({won:true,stars},lv.done);
      const known = [...new Set(map.waves.flatMap(w => w.groups.map(g => g.t)))]
        .filter(id => SB.Save.data.seen.enemies[id]).map(id => SB.ENEMIES[id].name);
      $('orders').open = false;
      $('orders').querySelector('summary').textContent = 'Plano de defesa · ' + map.waves.length + ' ondas';
      // Tempos aproximados das vitórias simuladas a 1×, sem pausas de construção.
      const duration = map.duration || ['9–10','4–6','5–6','6–7'][i];
      const lines = [objective, rule, 'Combate estimado em 1× · ' + duration + ' min', 'Ameaças vistas · ' + (known.join(', ') || 'Sem registros'),
        'Vitória · ' + reward(1) + ' a ' + reward(3) + ' engrenagens'];
      const a = map.assignment;
      lines.push('Proteja '+a.post+' até o fim da onda '+a.split+'. Se três inimigos terrestres passarem pelo sinal amarelo, você perde o bônus. Depois, '+a.end.toLowerCase()+'.');
      lines.push(lv.postSaved ? 'Bônus do posto já recebido.' : 'Bônus único na vitória · +5 engrenagens com o posto salvo.');
      if (map.cover) lines.push('Caldeira · bloqueia a Metralhadora. O Canhão dispara por cima.');
      if (lv.postSaved) lines.push('Arquivo recuperado · '+map.dispatch);
      if (lv.done) lines.push(repaired + ' · Rejogar preserva a conquista.');
      $('order-lines').replaceChildren(...lines.map(line => {
        const p = document.createElement('p'); p.textContent = line; return p;
      }));
      const c = $('route-plan').getContext('2d');
      c.save(); c.scale(480/SB.WORLD.w,240/SB.WORLD.h);
      c.fillStyle = '#102735'; c.fillRect(0,0,960,480);
      c.strokeStyle = '#244353'; c.lineWidth = 2;
      for (let x=0;x<960;x+=60) for(let y=0;y<480;y+=60) c.strokeRect(x,y,60,60);
      for (const [j,path] of (map.routes ? Object.values(map.routes) : [map.ground]).entries()) {
        c.beginPath(); c.setLineDash(j ? [21,13] : []); c.lineWidth = 10; c.strokeStyle = j ? '#ffa967' : '#88dffa';
        for (const [x,y] of path.pts) c.lineTo(x,y);
        c.stroke();
      }
      c.setLineDash([]); c.fillStyle = '#f7d475';
      for (const slot of map.slots) { c.beginPath(); c.arc(slot.x,slot.y,20,0,Math.PI*2); c.fill(); }
      c.fillStyle='#ffb251'; c.fillRect(a.x-15,a.y-27,30,42);
      if (map.cover) { c.fillStyle='#ee7966'; c.beginPath(); c.arc(map.cover.x,map.cover.y,map.cover.r,0,Math.PI*2); c.fill(); }
      c.fillStyle = '#9fe8ac'; c.fillRect(map.base.x-27,map.base.y-27,54,54);
      c.restore();
    },
    resetZoom() {
      this.zoom = false;
      this.drag = null;
      $('atlas-zoom').setAttribute('aria-pressed','false');
      $('atlas-zoom').setAttribute('aria-label','Ampliar mapa');
      $('atlas-zoom').textContent = '+';
      $('atlas-chart').classList.remove('zoomed');
      for (const svg of document.querySelectorAll('.atlas-scene,.atlas-regional-scene')) svg.style.transform = '';
    },
    initZoom() {
      const chart = $('atlas-chart'), button = $('atlas-zoom');
      let x, y, scene;
      const move = (dx,dy) => {
        const w = scene.clientWidth, h = scene.clientHeight;
        const vb = scene.viewBox.baseVal;
        const k = Math.min(w/vb.width,h/vb.height);
        const limit = (v,max) => Math.sign(v)*Math.min(Math.abs(v),Math.max(0,max));
        x = limit(dx,k*vb.width-w/2);
        y = limit(dy,k*vb.height-h/2);
        scene.style.transform = 'translate('+x+'px,'+y+'px) scale(2)';
      };
      button.onclick = () => {
        if (this.zoom) return this.resetZoom();
        this.zoom = true;
        scene = chart.querySelector(SB.UI.atlasWorlds ? '.atlas-scene' : '.atlas-regional-scene');
        chart.classList.add('zoomed');
        button.textContent = '−';
        button.setAttribute('aria-pressed','true');
        button.setAttribute('aria-label','Reduzir mapa');
        // Keep the northern mine marker inside the initial enlarged frame.
        move(0, SB.UI.atlasWorlds ? 0 : scene.clientHeight * .10);
      };
      window.addEventListener('resize', () => { if (this.zoom) move(x,y); });
      chart.addEventListener('pointerdown', e => {
        if (!this.zoom || !e.isPrimary || e.target.closest('.atlas-nodes')) return;
        this.drag = {id:e.pointerId, x:e.clientX, y:e.clientY, left:x, top:y};
      });
      chart.addEventListener('pointermove', e => {
        const d = this.drag;
        if (!d || d.id !== e.pointerId) return;
        const dx = e.clientX-d.x, dy = e.clientY-d.y;
        if (Math.hypot(dx,dy) < 5 && !chart.hasPointerCapture(d.id)) return;
        chart.setPointerCapture(d.id);
        move(d.left+dx,d.top+dy);
      });
      const end = () => { this.drag = null; };
      chart.addEventListener('pointerup',end);
      chart.addEventListener('pointercancel',end);
      chart.addEventListener('pointerleave',end);
    }
  };
})();
