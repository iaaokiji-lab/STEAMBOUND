/* STEAMBOUND — interface: telas, HUD, painel de torres, oficina, coleção e configurações. */
(function () {
  'use strict';
  const SB = window.SB;
  const $ = (id) => document.getElementById(id);
  const HUD_ICONS = new Set(["integrity","scrap","ether","wave","remaining","gear","star","pause","speed","gate","damage","rapid","range","splash","chain","pierce","burn","slow","upgrade","sell","gatling","cannon","tesla","stock","hull","powder","spec-pierce","spec-turbo","spec-wide","spec-fire","spec-chain","spec-static"]);
  const ico = (n, cls) => HUD_ICONS.has(n)
    ? '<span class="ico sb-icon sb-i-' + n + ' ' + (cls || '') + '" aria-hidden="true"></span>'
    : '<svg class="ico ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>';
  const WORKSHOP_ICONS = { scrap: 'stock', integrity: 'hull', damage: 'powder' };
  const SPEC_ICONS = { ballast:'slow', piston:'rapid', lens:'damage', shutter:'rapid' };
  const SCREENS = ['menu', 'command', 'story', 'brief', 'workshop', 'codex', 'settings', 'profiles', 'credits', 'pause', 'result'];
  const fmt = (n) => (Math.round(n * 10) / 10).toString();

  const UI = {
    game: null, armed: null, cards: {}, cache: {}, panelSig: '', storyIdx: 0, modalCb: null,

    init() {
      $('version').textContent = 'v' + SB.VERSION + ' · protótipo';
      $('credits-ver').textContent = SB.VERSION;
      document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => this.go(b.dataset.go)));
      $('btn-play').addEventListener('click', () => { SB.Audio.play('click'); SB.App.play(); });
      $('btn-continue').addEventListener('click', () => { SB.Audio.play('click'); SB.App.continueRun(); });
      $('story-next').addEventListener('click', () => this.storyNext());
      $('story-skip').addEventListener('click', () => this.storyDone());
      $('atlas-echo').onclick = () => {
        SB.Audio.play('click');
        const target = this.atlasEcho ? SB.WORLD_ONE.at(-1) : SB.availableEcho().at(-1);
        if (target) this.showBrief(target.id);
      };
      $('atlas-toggle').onclick = () => { SB.Audio.play('click'); this.renderAtlas(SB.App.levelId, !this.atlasWorlds); };
      const syncAtlasMotion = () => document.documentElement.classList.toggle('atlas-motion-paused', document.hidden);
      document.addEventListener('visibilitychange', syncAtlasMotion);
      syncAtlasMotion();
      $('result-next').onclick = () => { const next = SB.nextSector(this.game.map); SB.App.toMenu(); if (next?.region){this.showBrief();this.renderAtlas(SB.App.levelId,true);SB.Dispatch.region(next.region);}else if (next) this.showBrief(next.id); };
      $('gate-switch').onclick = () => { if (!SB.App.paused && this.game.switchGate()) SB.Audio.play('click'); };
      $('brief-start').addEventListener('click', () => { SB.Audio.play('click'); if (this.atlasWorlds) this.showBrief(SB.App.levelId); else SB.App.requestDefense(); });
      $('codex-story').addEventListener('click', () => this.startStory(() => this.go('codex')));
      $('prologue').onclick = () => {
        const name = SB.Save.data.engineer?.name || 'Engenheiro';
        this.confirm('Prólogo · A Convocação',
          '“'+name+', está ouvindo? Siga a linha azul da planta. Monte uma torre nas plataformas com +. Defenda a oficina na primeira onda e cubra o embarque na segunda. Se o trem sair, o posto é seu.”',
          'Aceitar convocação', () => SB.App.requestDefense(SB.PROLOGUE.id));
        $('call-art').src = $('yard-art').src;
        $('call-art').hidden = false;
      };
      $('field-plan').onclick = () => this.setPlan(!this.plan);
      $('field-zoom').onclick = () => {
        const r = SB.App.renderer;
        const slot = this.game.map.slots.find(s=>s.id===this.game.selectedSlot);
        r.camera(r.zoom > 1 ? 1 : 1.45,slot);
      };
      $('btn-wave').addEventListener('click', () => { this.closeManifest(); SB.App.startWave(); });
      $('wave-intel').onclick = () => {
        if (!$('wave-manifest').hidden) this.closeManifest();
        else { $('wave-manifest').hidden = false; $('wave-intel').setAttribute('aria-expanded','true'); this.manifestSig=''; this.updateManifest(this.game); }
      };
      $('manifest-close').onclick=()=>this.closeManifest();
      $('build-cancel').onclick=()=>{this.armed=null;this.game.deselect();this.update(this.game,true);};
      $('tower-scroll').onclick=()=>{
        const bar=$('tower-bar');
        bar.scrollBy({left:bar.scrollLeft+bar.clientWidth>=bar.scrollWidth-2 ? -bar.scrollWidth : Math.max(60,bar.clientWidth*.8),behavior:'auto'});
      };
      $('tower-bar').addEventListener('scroll',()=>this.syncTray(),{passive:true});
      if (window.ResizeObserver) new ResizeObserver(()=>this.syncTray()).observe($('tower-tray'));
      $('btn-speed').addEventListener('click', () => SB.App.cycleSpeed());
      $('btn-pause').addEventListener('click', () => SB.App.setPaused(true));
      $('pause-resume').addEventListener('click', () => SB.App.setPaused(false));
      $('pause-restart').addEventListener('click', () => this.confirm('Reiniciar fase?', 'O progresso desta partida será perdido.', 'Reiniciar', () => SB.App.startLevel(false)));
      $('pause-menu').addEventListener('click', () => SB.App.requestQuit());
      $('result-again').addEventListener('click', () => SB.App.startLevel(false));
      $('result-menu').addEventListener('click', () => SB.App.toMenu());
      $('modal-cancel').addEventListener('click', () => this.closeModal(false));
      $('modal-ok').addEventListener('click', () => this.closeModal(true));
      $('tower-panel').addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (b) this.panelAct(b.dataset.act); });
      $('ws-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-ws]');if(b)this.workshopTab(b.dataset.ws);});
      for(const id of ['ws-production','ws-cargo'])$(id).addEventListener('click',e=>{
        const b=e.target.closest('[data-logistics]');if(!b)return;
        const action=b.dataset.logistics,key=action==='cancel'?Number(b.dataset.key):b.dataset.key;
        if(SB.Save.logisticsAction(action,key)){SB.Audio.play('upgrade');this.renderWorkshop();}
        else {SB.Audio.play('error');this.toast('Operação indisponível','warn');}
      });
      $('set-updates').addEventListener('click', () => SB.Native.openUpdates());
      SB.Command.init();
      this.initSettings();
      this.initProfiles();
      SB.CloudUI.init();
    },

    /* ---------- telas ---------- */
    showScreen(name) {
      if (name !== 'codex' && !$('screen-codex').hidden) SB.Diary.close();
      if (name !== 'story' && this.storyVideo) { this.stopStoryVideo(); this.storyDone_ = null; }
      if (name !== 'profiles' && !$('screen-profiles').hidden) SB.CloudUI.leave();
      for (const s of SCREENS) $('screen-' + s).hidden = s !== name;
      if (name === 'workshop') { this.workshopTab('shop'); $('screen-workshop').querySelector('.scroll').scrollTop = 0; }
      $('hud').inert = name !== null;
      if (name) this.closeManifest();
      if (name === 'brief') this.syncRegionalRail();
      else { this.stopRegionalRail(); SB.Command.resetZoom(); }
    },
    showHud(on) { const changed = $('hud').hidden === on; $('hud').hidden = !on;
      if (changed) SB.App.renderer.resize(); if (!on) { $('tower-panel').hidden = true; $('hud-hint').hidden = true; } },
    go(name) {
      SB.Audio.play('click');
      if (name === 'menu') { if (!SB.Command.back()) SB.App.toMenu(); return; }
      if (name === 'workshop') this.renderWorkshop();
      if (name === 'codex') this.renderCodex();
      if (name === 'profiles') this.renderProfiles();
      if (name === 'settings') this.renderSettings();
      this.showScreen(name);
    },
    showMenu() {
      SB.Command.fromCab = false;
      $('toast').replaceChildren();
      this.showHud(false); this.showScreen('menu');
      $('btn-continue').hidden = !SB.Save.hasRun();
    },
    toast(msg, kind) {
      const box = $('toast');
      while (box.children.length >= 3) box.removeChild(box.firstChild);
      const d = document.createElement('div'); d.className = 'toast ' + (kind || ''); d.textContent = msg;
      box.appendChild(d); setTimeout(() => { if (d.parentNode) d.parentNode.removeChild(d); }, 2700);
    },
    confirm(title, text, okLabel, cb) {
      $('modal-title').textContent = title; $('modal-text').textContent = text; $('modal-ok').textContent = okLabel || 'Confirmar';
      this.modalCb = cb;
      this.modalFocus = document.activeElement;
      for (const name of SCREENS) $('screen-' + name).inert = true;
      $('modal').hidden = false;
      $('modal-cancel').focus();
    },
    closeModal(ok) {
      if ($('modal').hidden) return;
      $('call-art').hidden = true;
      $('modal').hidden = true;
      for (const name of SCREENS) $('screen-' + name).inert = false;
      const cb = this.modalCb; this.modalCb = null;
      this.modalFocus?.focus(); this.modalFocus = null;
      if (ok && cb) cb();
    },

    /* ---------- história e briefing ---------- */
    startStory(done) {
      this.stopStoryVideo();
      this.storyIdx = 0; this.storyDone_ = done; this.renderStory(); this.showScreen('story');
      const screen = $('screen-story'), card = screen.querySelector('.story-card');
      const video = document.createElement('video');
      video.id = 'story-video'; video.playsInline = true; video.preload = 'auto';
      video.setAttribute('aria-label', 'O Grande Silêncio — cinemática de abertura');
      const settings = SB.Save.data.settings;
      video.volume = Math.max(0, Math.min(1, Number(settings.volume) || 0));
      video.muted = !!settings.muted;
      this.storyVideo = video;
      screen.classList.add('cinematic');
      card.insertBefore(video, $('story-text'));
      $('story-next').textContent = 'Pausar';
      const fallback = () => {
        if (this.storyVideo !== video) return;
        this.stopStoryVideo(); this.renderStory();
      };
      video.onerror = fallback;
      video.onloadeddata = () => { clearTimeout(this.storyTimer); };
      video.onended = () => { if (this.storyVideo === video) this.storyDone(); };
      video.onpause = () => { if (this.storyVideo === video) $('story-next').textContent = 'Retomar'; };
      video.onplay = () => { if (this.storyVideo === video) $('story-next').textContent = 'Pausar'; };
      video.onclick = () => this.storyNext();
      this.storyTimer = setTimeout(fallback, 12000);
      video.src = 'assets/images/cinematic-intro.mp4';
      this.playStoryVideo();
    },
    playStoryVideo() {
      const video = this.storyVideo;
      if (!video) return;
      const result = video.play();
      if (result && result.catch) result.catch(() => {
        if (this.storyVideo === video) $('story-next').textContent = 'Retomar';
      });
    },
    pauseStory() { if (this.storyVideo) this.storyVideo.pause(); },
    stopStoryVideo() {
      clearTimeout(this.storyTimer);
      const video = this.storyVideo; this.storyVideo = null;
      if (video) {
        video.onerror = video.onloadeddata = video.onended = video.onpause = video.onplay = video.onclick = null;
        video.pause(); video.removeAttribute('src'); video.load(); video.remove();
      }
      $('screen-story').classList.remove('cinematic');
    },
    renderStory() {
      $('story-text').textContent = SB.STORY[this.storyIdx];
      $('story-text').style.animation = 'none'; void $('story-text').offsetWidth; $('story-text').style.animation = '';
      $('story-dots').innerHTML = SB.STORY.map((_, i) => '<i class="' + (i === this.storyIdx ? 'on' : '') + '"></i>').join('');
      $('story-next').textContent = this.storyIdx === SB.STORY.length - 1 ? 'Começar' : 'Continuar';
    },
    storyNext() {
      if (this.storyVideo) {
        if (this.storyVideo.paused) this.playStoryVideo(); else this.pauseStory();
        return;
      }
      SB.Audio.play('click'); if (++this.storyIdx >= SB.STORY.length) this.storyDone(); else this.renderStory();
    },
    storyDone() {
      const cb = this.storyDone_; if (!cb) return;
      this.storyDone_ = null; this.stopStoryVideo(); SB.Save.markIntroSeen(); cb();
    },
    starsHtml(n) { let s = ''; for (let i = 0; i < 3; i++) s += ico('star', i < n ? 'on' : ''); return s; },
    // O centro das rodas é o ponto de apoio em uma única geometria SVG.
    // Trilhos desenhados por <use> e movimento consultam o mesmo path.
    stopRegionalRail() {
      if (this.railFrame != null) cancelAnimationFrame(this.railFrame);
      this.railFrame = null;
    },
    syncRegionalRail() {
      if (this.atlasWorlds || this.atlasEcho || $('screen-brief').hidden) { this.stopRegionalRail(); return; }
      if (this.railFrame != null) return; // seleção de fase não recria o relógio
      const path = $('regional-rail-route');
      const train = document.querySelector('.regional-train');
      if (!path || !train) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
      const length = path.getTotalLength();
      const span = length - 130;
      if (!(span > 0)) return;
      // Fase de percurso persistente durante a sessão, inclusive entre telas.
      if (!Number.isFinite(this.railTravel)) this.railTravel = 0;
      let last = null;
      const frames = document.querySelectorAll('[data-atlas-frame]');
      const place = () => {
        const travel = this.railTravel % (2 * span);
        const reverse = travel > span;
        const distance = 65 + (reverse ? 2 * span - travel : travel);
        const p = path.getPointAtLength(distance);
        const a = path.getPointAtLength(Math.max(0,distance-2));
        const b = path.getPointAtLength(Math.min(length,distance+2));
        const angle = Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
        // Espelha somente o eixo longitudinal: rodas permanecem abaixo da cabine.
        train.setAttribute('transform', 'translate('+p.x+' '+p.y+') rotate('+angle+') scale('+(reverse?-1:1)+' 1)');
        train.dataset.distance = String(distance);
        // Um relógio de sessão para todos os quadros; seleção não troca a fase.
        const clock = this.regionalArtClock || 0;
        const indices = {train: Math.floor(clock / 150)%4, water:Math.floor(clock/200)%4};
        const smokePhase = (clock/450)%4;
        for (const image of frames) {
          const frame = Number(image.dataset.frame);
          const opacity = image.dataset.atlasFrame === 'smoke' ? String(Math.max(0,1-Math.min(Math.abs(frame-smokePhase),4-Math.abs(frame-smokePhase))).toFixed(3)) : (frame === indices[image.dataset.atlasFrame] ? '1' : '0');
          if (image.getAttribute('opacity') !== opacity) image.setAttribute('opacity',opacity);
        }
      };
      place();
      const tick = now => {
        if (this.atlasWorlds || this.atlasEcho || $('screen-brief').hidden) { this.railFrame = null; return; }
        if (!document.hidden && !document.documentElement.classList.contains('atlas-motion-paused') &&
            !reduced.matches && last !== null) {
          this.regionalArtClock = (this.regionalArtClock || 0) + Math.min(now-last,50);
          this.railTravel = (this.railTravel + Math.min(now-last,50)*.055) % (2 * span);
          place();
        }
        last = now;
        this.railFrame = requestAnimationFrame(tick);
      };
      this.railFrame = requestAnimationFrame(tick);
    },

    // O atlas é apenas uma visão do progresso real; não cria nem altera saves.
    renderAtlas(selected, worlds = false) {
      if (!worlds && this.atlasWorlds) { this.atlasWorlds = false; return this.showBrief(selected); }
      this.atlasWorlds = worlds;
      const chart = $('atlas-chart');
      const branch = SB.availableEcho();
      const echo = !worlds && branch.some(m => m.id === selected);
      if (worlds !== chart.classList.contains('worlds') || this.atlasEcho !== echo) SB.Command.resetZoom();
      this.atlasEcho = echo;
      chart.classList.toggle('echo', echo);
      chart.classList.toggle('signal', echo && selected === SB.ECHO[1].id);
      $('atlas-zoom').hidden = echo;
      $('atlas-echo').hidden = worlds || !branch.length;
      $('atlas-echo').textContent = echo ? 'Linha principal' : 'Ramal do Eco';
      $('atlas-legend').hidden = !worlds && !!branch.length;
      chart.classList.toggle('worlds', worlds);
      this.syncRegionalRail();

      $('atlas-title').textContent = worlds ? 'Vhaldria' : echo ? 'Ramal do Eco' : 'Mundo 1 · Linha de Ferrugem';
      $('atlas-toggle').textContent = worlds ? 'Ver fases' : 'Ver mundos';
      $('atlas-toggle').setAttribute('aria-pressed', String(worlds));
      const sectors = echo ? SB.ECHO : SB.WORLD_ONE;
      const available = echo ? branch : SB.availableSectors();
      const completed = sectors.filter(m => SB.Save.level(m.id).done).length;
      const stars = sectors.reduce((sum, m) => sum + (SB.Save.level(m.id).stars || 0), 0);
      $('brief-start').textContent = worlds ? 'Abrir mundo' : 'Iniciar Defesa';
      $('prologue').hidden = worlds || selected !== SB.MAP.id;
      $('brief-progress').hidden = worlds;
      $('orders').hidden = worlds;
      SB.Command.restore(worlds);
      $('loadout').hidden=worlds;
      if (!worlds) SB.Command.orders(SB.Forge.map(selected,true));
      if (worlds) {
        $('brief-sector').textContent = 'Mapa geral';
        $('brief-name').textContent = 'Vhaldria';
        $('brief-sub').textContent = SB.Command.status(completed);
        $('brief-text').textContent = 'Linha de Ferrugem · ' + completed + '/' + SB.WORLD_ONE.length + ' setores. ' +
          (completed ? 'As bandeiras indicam os postos recuperados. ' : 'A Resistência aguarda suas ordens. ') +
          'Abra o mundo para escolher uma defesa. Complete os quatro setores para seguir à Bacia das Caldeiras.';
        $('brief-scroll').scrollTop = 0;
      }
      $('atlas-progress').textContent = completed + '/' + sectors.length + ' setores · ' + stars + '/' + (3 * sectors.length) + ' estrelas';
      $('atlas-legend').textContent = worlds ? 'Novas regiões · conclua a anterior' : '★ Concluída · ● Disponível · 🔒 Bloqueada';
      const icons = ['<path d="M5 27V14L13 18V11L21 16V8H27V27Z M24 8V3H29V27" />','<path d="M5 26V12L16 4 27 12V26 M10 26V16H22V26 M16 8V12 M3 28H29" />','<path d="M3 24H29 M6 24V7H10V24 M22 24V7H26V24 M6 10L16 19 26 10 M3 28H29" />','<path d="M4 27V20L16 5 28 20V27 M11 27V18H21V27 M4 27H28 M16 5V2" />'];
      const regions = [
        {name:'Linha de Ferrugem', info:completed + '/' + SB.WORLD_ONE.length + ' fases', open:true, done:completed === SB.WORLD_ONE.length},
        {name:'Bacia das Caldeiras', info:'Em planejamento'},
        {name:'Serra dos Cabos', info:'Em planejamento'},
        {name:'Distrito do Coração', info:'Em planejamento'}
      ];
      for(let i=1;i<4;i++){
        const maps=SB.Forge.extras.filter(m=>m.region===i);
        const count=maps.filter(m=>SB.Save.level(m.id).done).length;
        regions[i]={name:SB.Forge.regions[i],info:count+'/4 setores',open:SB.Forge.unlocked(maps[0]),done:count===4};
      }
      const nodes = worlds ? regions : sectors.map((sector, i) => {
        const lv = SB.Save.level(sector.id);
        return {name:sector.name, id:sector.id, open:available.includes(sector), done:lv.done, stars:lv.stars || 0, info:SB.Forge.map(sector.id,true).waves.length + ' ondas', number:(echo ? 'E' : '1-') + (i+1)};
      });
      // As quatro marcas da ilustração são atalhos de toque; os botões DOM
      // continuam como controles acessíveis com nomes, estrelas e estados reais.
      chart.querySelectorAll('[data-region-pin]').forEach((pin, i) => {
        const n = !worlds && !echo && nodes[i];
        pin.dataset.state = n && n.done ? 'done' : n && n.open ? 'open' : 'locked';
        pin.classList.toggle('selected', Boolean(n && n.id === selected));
        pin.onclick = n && n.open ? () => { SB.Audio.play('click'); this.showBrief(n.id); } : null;
      });
      chart.querySelectorAll('[data-world-pin]').forEach((pin, i) => {
        const n = worlds && nodes[i];
        pin.dataset.state = n && n.done ? 'done' : n && n.open ? 'open' : 'locked';
        pin.onclick = n && n.open ? () => { SB.Audio.play('click'); if(i) SB.Dispatch.region(i);else this.renderAtlas(selected,false); } : null;
      });
      $('atlas-nodes').replaceChildren(...nodes.map((n, i) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'atlas-node' + (n.done ? ' done' : '') + (n.open ? ' open' : ' locked') + (!worlds && n.id === selected ? ' selected' : '');
        button.dataset.atlasIndex = String(i);
        if (!worlds) button.dataset.sector = n.id;
        button.disabled = !n.open;
        const status = worlds ? (n.open ? (i?n.info:SB.Command.status(completed)) : 'Bloqueada') : (n.done ? 'Concluída' : n.open ? 'Disponível' : 'Bloqueada');
        button.setAttribute('aria-label', n.name + ' · ' + status + ' · ' + n.info + (!worlds && n.done ? ' · ' + n.stars + ' estrelas' : ''));
        if (!worlds && n.id === selected) button.setAttribute('aria-current','true');
        const medallion = document.createElement('span');
        medallion.className = 'atlas-medallion';
        medallion.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true">' + icons[i] + '</svg>';
        const label = document.createElement('span');
        label.className = 'atlas-node-label';
        label.textContent = (worlds ? 'M' + (i+1) + ' · ' : n.number + ' · ') + n.name;
        const detail = document.createElement('small');
        detail.textContent = !n.open ? (worlds ? n.info : '🔒 Bloqueada') : (worlds ? status : n.done ? '★'.repeat(n.stars) + '☆'.repeat(3 - n.stars) : n.info);
        button.append(medallion,label,detail);
        if (n.open) button.onclick = () => { SB.Audio.play('click'); if(worlds&&i)SB.Dispatch.region(i);else if (worlds) this.renderAtlas(selected,false); else this.showBrief(n.id); };
        return button;
      }));
    },
    showBrief(id) {
      const available = SB.availableSectors();
      const map = SB.availableEcho().find(m => m.id === id) || available.find(m => m.id === id) || available[available.length - 1];
      SB.App.levelId = map.id;
      this.atlasWorlds = false;
      $('brief-sector').textContent = map.echo ? 'Ramal opcional · ' + map.echo + ' de 2' : 'Setor ' + (SB.WORLD_ONE.indexOf(map) + 1) + ' de ' + SB.WORLD_ONE.length;
      $('brief-text').textContent = SB.Forge.map(map.id,true).brief;
      $('brief-scroll').scrollTop = 0;
      const lv = SB.Save.level(map.id);
      $('brief-name').textContent = map.name; $('brief-sub').textContent = map.subtitle;
      $('brief-stars').innerHTML = this.starsHtml(lv.stars);
      $('brief-stars').setAttribute('aria-label', (lv.stars || 0) + ' de 3 estrelas');
      $('brief-best').textContent = lv.done ? 'Melhor resultado: ' + lv.stars + ' estrela(s), integridade ' + lv.bestIntegrity + '.' : (lv.bestWave ? 'Maior onda alcançada: ' + lv.bestWave + '.' : 'Fase ainda não concluída.');
      this.renderAtlas(map.id);
      this.showScreen('brief');
    },

    /* ---------- oficina ---------- */
    towerIconBadge(type) {
      const cv = document.createElement('canvas');
      cv.width = cv.height = 64;
      cv.className = 'tower-badge';
      cv.setAttribute('aria-hidden', 'true');
      SB.Sprites.towerIcon(cv.getContext('2d'),type,64);
      return cv;
    },
    workshopTab(tab) {
      $('ws-shop').hidden=tab!=='shop';$('ws-cargo').hidden=tab!=='cargo';$('ws-production').hidden=tab!=='production';
      for(const b of $('ws-tabs').querySelectorAll('[data-ws]'))b.setAttribute('aria-pressed',String(b.dataset.ws===tab));
      $('screen-workshop').querySelector('.scroll').scrollTop=0;
    },
    drawCargoTrain(canvas,wagons) {
      const c=canvas.getContext('2d'),S=SB.Sprites;
      c.clearRect(0,0,480,66);
      const start=(480-(86+wagons*94))/2;
      const metal=c.createLinearGradient(0,10,0,57);
      metal.addColorStop(0,'#dec18e');metal.addColorStop(.18,'#af7947');metal.addColorStop(.5,'#4c3020');metal.addColorStop(1,'#1f272a');
      const body=(x,y,w,h)=>S.fillRR(c,x,y,w,h,3,metal,'#1c140e');
      const wheel=(x)=>{S.circ(c,x,49,9,'#201712');S.circ(c,x,49,7,'#96663a');S.circ(c,x,49,3,'#242c2d');};
      c.fillStyle='#a98150';c.fillRect(14,59,452,2);
      for(let x=14;x<466;x+=17){c.fillStyle='#514135';c.fillRect(x,61,10,3);}
      body(start,24,79,21);body(start+49,9,26,32);body(start+5,11,7,15);
      c.fillStyle='#ead78d';c.fillRect(start+55,15,12,11);
      body(start+14,19,30,23);body(start,41,82,5);
      for(const dx of [14,39,65])wheel(start+dx);
      for(let i=0;i<wagons;i++){
        const x=start+86+i*94;
        c.fillStyle='#a87d4d';c.fillRect(x-5,39,12,4);
        body(x+3,22,84,24);
        for(let j=0;j<3;j++){
          body(x+7+j*25,18,22,25);
          c.fillStyle='#634528';c.fillRect(x+13+j*25,18,3,25);
          S.rivet(c,x+11+j*25,23,1);
        }
        body(x,41,89,5);wheel(x+19);wheel(x+69);
      }
    },
    renderLogistics() {
      const L=SB.Logistics,d=SB.Save.data,l=d.logistics,cap=L.capacity(l),used=L.occupied(l),reserved=L.reserved(l);
      const btn=(action,key,label,disabled=false)=>'<button class="btn small" data-logistics="'+action+'" data-key="'+key+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
      const card=(title,body,action='')=>'<article class="log-card"><h4>'+title+'</h4>'+body+action+'</article>';
      const deficit=cost=>Object.entries(cost).filter(([k,n])=>l.stock[k]<n).map(([k,n])=>(n-l.stock[k])+' '+L.catalog[k].name).join(' · ');
      const material=Object.entries(L.catalog).map(([k,r])=>'<div class="log-material">'+ico(r.icon)+'<div><strong>'+r.name+'</strong><small>'+r.tier+'</small></div><b>'+l.stock[k]+'</b></div>').join('');
      const header='<div class="log-head"><div><h3>O Último Motor</h3><span>Armazém · '+(l.expansion===0?'1 vagão':(l.expansion+1)+' vagões')+' de carga</span></div><strong>'+used+' / '+cap+'</strong></div><div class="log-meter"><i style="width:'+Math.min(100,100*used/cap)+'%"></i></div><p class="log-note">'+reserved+' unidades reservadas para projetos · '+Math.max(0,cap-used)+' livres</p>';
      const exp=L.expansionCost(l),pending=Object.values(l.delivery).reduce((a,b)=>a+b,0);
      $('ws-cargo').innerHTML=header+'<canvas id="cargo-train" width="480" height="66" role="img" aria-label="Locomotiva e '+(l.expansion+1)+' vagões de carga"></canvas>'+'<div class="log-materials">'+material+'</div><div class="log-grid">'+
        card('Entregas em espera','<p>'+(pending?L.describe(Object.fromEntries(Object.entries(l.delivery).filter(([,n])=>n>0))):'Nenhuma carga aguardando coleta.')+'</p>',
          btn('collect','','Recolher carga',!pending||used>=cap))+
        card('Ampliar vagão',exp?'<p>+16 espaços · '+exp.gears+' Engrenagens + '+L.describe(exp.materials)+'</p><small>Saldo após expansão: '+(d.gears>=exp.gears?d.gears-exp.gears:'insuficiente')+'</small>':'<p>Capacidade máxima neste piloto.</p>',
          btn('expand','','Ampliar Armazém',!exp||d.gears<exp.gears||!L.canPay(l,exp.materials)))+'</div>'+
        '<h3 class="section">Histórico de operações</h3><ol class="log-history" id="log-history"></ol>';
      this.drawCargoTrain($('cargo-train'),l.expansion+1);
      const hist=$('log-history');for(const msg of l.history.length?l.history:['Nenhuma operação registrada.']){const li=document.createElement('li');li.textContent=msg;hist.append(li);}
      const recipes=Object.entries(L.recipes).map(([id,r])=>card(r.name,'<p>'+L.describe(r.cost)+'</p><small>'+ (r.steps?'Projeto · '+r.steps+' vitórias em missões':'Fabricação imediata')+' · produz 1 '+L.catalog[r.output].name+'</small>'+(deficit(r.cost)?'<p class="log-missing">Faltam '+deficit(r.cost)+'</p>':''),
        btn('make',id,r.steps?'Reservar projeto':'Fabricar',!L.canPay(l,r.cost)||(r.steps?l.queue.length>=2:used-Object.values(r.cost).reduce((a,b)=>a+b,0)+1>cap)))).join('');
      const queue=l.queue.map((j,i)=>card(L.catalog[L.recipes[j.id].output].name,'<p>'+ (i===0?'Em produção':'Em espera')+' · '+j.progress+' / '+L.recipes[j.id].steps+' vitórias</p><div class="log-meter"><i style="width:'+100*j.progress/L.recipes[j.id].steps+'%"></i></div><small>Reservado: '+L.describe(L.recipes[j.id].cost)+'</small>',btn('cancel',i,'Cancelar e devolver'))).join('');
      $('ws-production').innerHTML='<h3 class="section">Fabricação industrial</h3><div class="log-materials">'+material+'</div><div class="log-grid">'+recipes+'</div><h3 class="section">Fila de projetos · '+l.queue.length+'/2</h3><div class="log-grid">'+(queue||'<p class="log-note">Nenhum projeto reservado. A produção avança ao vencer missões da campanha.</p>')+'</div>';
    },
    renderWorkshop() {
      const d = SB.Save.data;
      this.renderLogistics();
      $('ws-gears').innerHTML = ico('gear', 'ico-scrap') + ' ' + d.gears + ' Engrenagens';
      const box = $('ws-upgrades'); box.innerHTML = '';
      for (const up of SB.WORKSHOP) {
        const lvl = d.workshop[up.id], maxed = lvl >= up.max, cost = maxed ? 0 : up.costs[lvl];
        const el = document.createElement('div'); el.className = 'entry';
        let pips = ''; for (let i = 0; i < up.max; i++) pips += '<i class="' + (i < lvl ? 'on' : '') + '"></i>';
        el.innerHTML = ico(WORKSHOP_ICONS[up.id], 'workshop-badge') + '<div class="entry-body"><h4>' + up.name + '</h4><p>' + up.desc + '</p><div class="pips">' + pips + '</div>' +
          '<p class="muted">Atual: ' + (lvl ? up.fmt(lvl) : 'nenhum bônus') + (maxed?'':' · Próximo: '+up.fmt(lvl+1)) + '</p>'+(!maxed?'<p class="'+(d.gears<cost?'log-missing':'muted')+'">'+(d.gears<cost?'Faltam '+(cost-d.gears)+' Engrenagens':'Saldo após compra: '+(d.gears-cost))+'</p>':'')+'</div>';
        const btn = document.createElement('button'); btn.className = 'btn small' + (maxed ? ' dark' : '');
        btn.innerHTML = maxed ? 'Nível máximo' : ico('upgrade') + ' Melhorar ' + ico('gear') + ' ' + cost;
        btn.disabled = maxed;
        btn.addEventListener('click', () => {
          if (SB.Save.buyUpgrade(up.id)) { SB.Audio.play('upgrade'); this.renderWorkshop(); }
          else { SB.Audio.play('error'); this.toast('Engrenagens insuficientes', 'warn'); }
        });
        el.querySelector('.entry-body').appendChild(btn); box.appendChild(el);
      }
      const tb = $('ws-towers'); tb.innerHTML = '';
      for (const id of SB.Forge.ids) {
        const def = SB.TOWERS[id], el = document.createElement('div'); el.className = 'entry';
        el.appendChild(this.towerIconBadge(id));
        const L = def.levels;
        const rows = L.map((l, i) => SB.LEVEL_NAMES[i] + ': dano ' + l.dmg + ' · alc. ' + l.range + ' · ' + (1 / l.cd).toFixed(1) + '/s').join('<br>');
        const specs = Object.values(SB.Forge.book[id].paths).map(s => s.name).join(' / ');
        const body = document.createElement('div'); body.className = 'entry-body';
        body.innerHTML = '<h4>' + def.name + '</h4><p>' + def.desc + '</p><p class="muted small">Custo: ' + def.cost + ' sucata · ' + def.damageLabel + '<br>' + rows + '<br>Nível III · ' + specs + '</p>';
        el.appendChild(body); tb.appendChild(el);
      }
    },

    /* ---------- coleção ---------- */
    renderCodex() { SB.Diary.open(); },

    /* ---------- configurações ---------- */
    renderProfiles(message = '') {
      SB.CloudUI.render();
      const { entries, active } = SB.Save.profiles;
      const list = $('profile-list');
      list.replaceChildren(new Option('Visitante', ''), ...entries.map(p => new Option(p.name, p.id)));
      list.value = active;
      $('profile-name').value = ''; $('profile-backup').value = '';
      $('profile-message').textContent = SB.Save.protection || message;
      $('profile-hint').textContent = (entries.length || SB.Save.protection) ? 'Novos perfis começam uma campanha do zero.' :
        'Seu primeiro perfil recebe uma cópia do progresso atual do visitante.';
    },
    selectCode(box, value) {
      box.value = value;
      // A seleção de saída não precisa abrir o teclado virtual.
      box.readOnly = true;
      box.onblur = () => { box.readOnly = false; };
      box.focus({ preventScroll:true });
      box.select();
      box.scrollIntoView({block:'center'});
    },
    initProfiles() {
      const screen = $('screen-profiles');
      const viewport = window.visualViewport;
      const fit = () => {
        const h = viewport?.height || innerHeight;
        screen.style.setProperty('--profiles-height', h + 'px');
        screen.style.setProperty('--profiles-top', (viewport?.offsetTop || 0) + 'px');
        screen.classList.toggle('compact', h < 250);
        const field = document.activeElement;
        if (screen.contains(field) && field.matches('input,textarea')) {
          requestAnimationFrame(() => field.scrollIntoView({block:'center'}));
        }
      };
      viewport?.addEventListener('resize', fit);
      window.addEventListener('resize', fit);
      screen.addEventListener('focusin', fit);
      fit();
      const act = (fn) => {
        try { fn(); } catch (e) {
          $('profile-message').textContent = e.name === 'Error' ? e.message : 'O aparelho não conseguiu salvar. Verifique o espaço disponível.';
        }
      };
      const changed = (msg) => { SB.App.applySettings(); this.renderProfiles(msg); };
      $('profile-create').onclick = () => act(() => {
        SB.Save.createProfile($('profile-name').value); changed('Perfil criado e selecionado.');
      });
      $('profile-list').onchange = () => act(() => {
        SB.Save.selectProfile($('profile-list').value); changed('Perfil selecionado.');
      });
      $('profile-export').onclick = () => act(() => {
        const box = $('profile-backup');
        this.selectCode(box, SB.Save.exportProgress());
        $('profile-message').textContent = SB.Save.protection
          ? 'Cópia original protegida para recuperação em versão compatível. Guarde fora do aparelho.'
          : 'Copie o código selecionado e guarde-o para restaurar esta campanha.';
      });
      $('profile-import').onclick = () => act(() => {
        const data = SB.Save.readBackup($('profile-backup').value);
        SB.Save.createProfile($('profile-name').value, data); changed('Campanha restaurada em um novo perfil.');
      });
    },
    initSettings() {
      const vol = $('set-volume');
      vol.addEventListener('input', () => { SB.Audio.setVolume(vol.value / 100); $('set-volume-val').textContent = vol.value + '%'; });
      vol.addEventListener('change', () => { SB.Save.setSetting('volume', vol.value / 100); SB.Audio.play('click'); });
      $('set-music').onclick = () => {
        SB.Save.setSetting('music', !SB.Save.data.settings.music);
        SB.Music.sync();
        this.renderSettings();
      };
      $('set-mute').addEventListener('click', () => { const m = !SB.Save.data.settings.muted; SB.Save.setSetting('muted', m); SB.Audio.setMuted(m); this.renderSettings(); });
      $('set-quality').addEventListener('click', () => { const q = SB.Save.data.settings.quality === 'high' ? 'low' : 'high'; SB.Save.setSetting('quality', q); SB.App.applyQuality(); this.renderSettings(); });
      $('set-fullscreen').addEventListener('click', () => {
        const el = document.documentElement;
        if (!document.fullscreenElement && el.requestFullscreen) el.requestFullscreen().catch(() => this.toast('Tela cheia indisponível', 'warn'));
        else if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen();
        else this.toast('Tela cheia não suportada neste navegador', 'warn');
      });
      $('set-reset').addEventListener('click', () => this.confirm('Apagar progresso?', 'Estrelas, engrenagens, melhorias da oficina e a partida salva serão apagadas.', 'Apagar', () => {
        if (SB.Save.resetAll() === false) { this.toast(SB.Save.protection, 'warn'); return; }
        SB.App.applySettings(); this.renderSettings(); this.toast('Progresso apagado');
      }));
    },
    renderSettings() {
      const s = SB.Save.data.settings;
      $('set-volume').value = Math.round(s.volume * 100); $('set-volume-val').textContent = Math.round(s.volume * 100) + '%';
      $('set-music').textContent = s.music ? 'Ligada' : 'Desligada';
      $('set-music').setAttribute('aria-pressed',String(s.music));
      $('set-mute').textContent = s.muted ? 'Som desligado' : 'Som ligado';
      $('set-quality').textContent = s.quality === 'high' ? 'Completos' : 'Reduzidos';
      if (SB.Native && SB.Native.isNative) { $('native-status').hidden = false; $('native-status-text').textContent = SB.Native.describe(); }
    },

    /* ---------- partida ---------- */
    setPlan(active) {
      this.plan = active;
      $('field-plan').setAttribute('aria-pressed',String(active));
    },
    enterGame(game) {
      SB.App.renderer.camera(1);
      this.setPlan(game.wave===0);
      $('toast').replaceChildren();
      this.game = game; this.armed = null; this.cache = {}; this.panelSig = '';
      this.closeManifest();
      $('boss-strip').hidden = true;
      $('hud').removeAttribute('data-panel');
      this.availableTowers = game.modern?game.kit:SB.towersFor(game.map);
      $('ops').hidden=$('pause-plan').hidden=!game.modern;
      document.body.dataset.zone=game.map.region||0;
      const bar = $('tower-bar'); bar.innerHTML = ''; this.cards = {};
      for (const id of this.availableTowers) {
        const def = SB.TOWERS[id], b = document.createElement('button'); b.className = 'tcard';
        b.setAttribute('aria-label', def.name + ', ' + def.cost + ' sucata');
        b.appendChild(this.towerIconBadge(id));
        const t = document.createElement('div');
        t.innerHTML = '<span class="nm">' + def.short + '</span><span class="ct">' + ico('scrap') + def.cost + '</span>';
        b.appendChild(t); b.addEventListener('click', () => this.cardTap(id));
        bar.appendChild(b); this.cards[id] = b;
      }
      $('tower-panel').hidden = true;
      this.showScreen(null); this.showHud(true); bar.scrollLeft=0; this.syncTray(); this.update(game, true);
    },
    syncTray() {
      const bar=$('tower-bar'), nav=$('tower-scroll'), tray=$('tower-tray');
      if (!tray.clientWidth) return;
      const overflow=bar.scrollWidth>tray.clientWidth+2;
      nav.hidden=!overflow;
      const end=bar.scrollLeft+bar.clientWidth>=bar.scrollWidth-2;
      nav.textContent=end?'‹':'›';
      nav.setAttribute('aria-label',end?'Voltar às primeiras torres':'Ver mais torres');
    },
    closeManifest() {
      $('wave-manifest').hidden=true;
      $('wave-intel').setAttribute('aria-expanded','false');
      this.manifestSig='';
    },
    updateManifest(g) {
      if (!g || $('wave-manifest').hidden) return;
      const w=g.waves, wave=g.map.waves[w.next];
      const status=g.canStartWave()?'Pronta para iniciar':wave?'Aguarde a liberação da onda':'Todas as ondas enviadas';
      const sig=w.next+'|'+g.enemiesLeft+'|'+status;
      if(this.manifestSig===sig)return;
      const changed=this.manifestSig.split('|')[0]!==String(w.next);
      this.manifestSig=sig;
      $('manifest-title').textContent=wave?'Próxima onda · '+(w.next+1)+'/'+w.total:'Última onda em campo';
      const count=wave?wave.groups.reduce((n,g)=>n+g.n,0):0;
      $('manifest-summary').textContent=status+' · '+(wave?count+' previstos · ':'')+g.enemiesLeft+' restantes em combate';
      if(changed) {
        const list=$('manifest-groups');list.replaceChildren();
        const counts=new Map();
        for(const group of wave?.groups||[])if(group.n>0)counts.set(group.t,(counts.get(group.t)||0)+group.n);
        for(const [type,n] of counts) {
          const def=SB.ENEMIES[type],li=document.createElement('li'),cv=document.createElement('canvas');
          cv.width=cv.height=48;cv.setAttribute('aria-hidden','true');SB.Sprites.enemyIcon(cv.getContext('2d'),type,48);
          const text=document.createElement('span');text.textContent=def.name;
          const small=document.createElement('small');small.textContent=def.boss?'Chefe':def.flying?'Aéreo':'Terrestre';text.appendChild(small);
          const b=document.createElement('b');b.textContent=n+'×';li.append(cv,text,b);list.appendChild(li);
        }
      }
    },
    cardTap(type) {
      const g = this.game; if (!g || SB.App.paused || g.ended) return;
      this.closeManifest();
      const sid = g.selectedSlot;
      if (sid != null && !g.towerAt(sid)) {
        const r = g.build(sid, type);
        if (r.ok) { this.armed = null; g.deselect(); } else this.buildFail(r.reason, type);
        return;
      }
      SB.Audio.play('click');
      this.armed = this.armed === type ? null : type;
      if (this.armed) g.deselect();
    },
    buildFail(reason, type) {
      SB.Audio.play('error');
      if (reason === 'scrap') this.toast('Faltam '+Math.max(0,SB.TOWERS[type].cost-this.game.econ.scrap)+' de sucata', 'warn');
      else this.toast('Ponto indisponível para montagem', 'warn');
      const c = this.cards[type]; if (c) { c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake'); }
    },
    tapSlot(id) {
      this.closeManifest();
      const g = this.game, t = g.towerAt(id);
      if (t) { this.armed = null; if (g.selectedSlot === id) g.deselect(); else g.selectSlot(id); SB.Audio.play('click'); return; }
      if (this.armed) {
        const r = g.build(id, this.armed);
        if (r.ok) { this.armed = null; g.deselect(); } else this.buildFail(r.reason, this.armed);
        return;
      }
      SB.Audio.play('click');
      if (g.selectedSlot === id) g.deselect(); else g.selectSlot(id);
    },
    panelAct(act) {
      const g = this.game; if (!g || SB.App.paused) return;
      const sid = g.selectedSlot; if (sid == null) return;
      if (act === 'close') { g.deselect(); return; }
      if(act==='manage'){SB.Dispatch.open(1);return;}
      if (act === 'sell') { if(!g.sell(sid).ok){this.toast('Aguarde o fim da montagem','warn');return;} g.deselect(); return; }
      const spec = act.indexOf('spec:') === 0 ? act.slice(5) : undefined;
      const r = g.upgrade(sid, spec);
      if (!r.ok) {
        SB.Audio.play('error');
        this.toast(r.reason === 'ether' ? 'Éter insuficiente' : r.reason === 'scrap' ? 'Sucata insuficiente' : 'Melhoria indisponível', 'warn');
      }
    },
    announceBoss(enemy) {
      $('toast').replaceChildren();
      const strip = $('boss-strip');
      SB.Sprites.enemyIcon(strip.querySelector('canvas').getContext('2d'), enemy.type, 96);
      $('boss-name').textContent = this.game.map.stopBoss&&!this.game.map.region ? 'Triturador avariado' : enemy.def.name;
      strip.hidden = false;
    },
    updateBoss(game) {
      const strip = $('boss-strip');
      if (strip.hidden) return;
      const boss = game.enemies.find(e => e.alive && e.def.boss);
      if (!boss || game.ended) { strip.hidden = true; return; }
      const hp = Math.ceil(100*boss.hp/boss.maxHp);
      const seconds = Math.ceil(boss.signalT || boss.stompT);
      if (this.cache.bossHP !== hp) {
        this.cache.bossHP = hp;
        $('boss-life').style.width = hp+'%';
        $('boss-percent').textContent = hp+'%';
      }
      if (this.cache.stomp !== seconds) {
        this.cache.stomp = seconds;
        $('boss-impact').textContent = (boss.signalT ? 'Sino em ' : 'Pisada em ')+seconds+' s';
        strip.classList.toggle('danger', seconds <= 2);
      }
    },
    statValues(t,s) {
      const rows = [['Dano', fmt(s.dmg)], ['Alcance', Math.round(s.range)], ['Cadência', (1 / s.cd).toFixed(1) + '/s'], ['Tipo', t.def.damageLabel]];
      if (s.splash) rows.push(['Explosão', Math.round(s.splash) + ' px']);
      if (s.chain) rows.push(['Cadeia', '+' + s.chain + ' alvos']);
      if (s.pierce > 1) rows.push(['Perfura', s.pierce + ' alvos']);
      if (s.burn) rows.push(['Queimadura', s.burn.dps + '/s']);
      if (s.slow) rows.push(['Lentidão', Math.round((1 - s.slow.mul) * 100) + '%']);
      return rows;
    },
    statLines(t) {
      const next = t.level===1 || t.level===3
        ? this.statValues(t,SB.Upgrades.computeStats(t.type,t.level+1,t.spec,this.game.dmgBonus)) : [];
      const projected = new Map(next);
      return this.statValues(t,t.stats).map(([label,value]) => {
        const after=projected.get(label);
        const delta=after!=null && value!==after ? '<em> → '+after+'</em>' : '';
        return '<div><span>'+label+'</span><b>'+value+delta+'</b></div>';
      }).join('');
    },
    costHtml(cost, econ) {
      let h = '<span class="tp-cost"><span class="' + (econ.scrap >= cost.scrap ? '' : 'no') + '">' + ico('scrap') + ' ' + cost.scrap + '</span>';
      if (cost.ether) h += '<span class="' + (econ.ether >= cost.ether ? '' : 'no') + '">' + ico('ether') + ' ' + cost.ether + '</span>';
      return h + '</span>';
    },
    specGain(t,s) {
      const stats = SB.Upgrades.computeStats(t.type,3,s.id,this.game.dmgBonus);
      const pct = n => Math.round(n*100)+'%';
      if (s.mods.pierce) return stats.pierce+' alvos · ignora '+pct(stats.armorPen)+' da defesa';
      if (s.mods.burn) return stats.burn.dps+' dano/s por '+stats.burn.dur+' s';
      if (s.mods.slow) return 'Lentidão de '+pct(1-stats.slow.mul)+' por '+stats.slow.dur+' s';
      if (s.mods.chainAdd) return '+'+stats.chain+' alvos · salto de '+Math.round(stats.chainRange)+' px';
      if (s.mods.splashMul) return fmt(stats.dmg)+' dano · raio de '+Math.round(stats.splash)+' px';
      if (s.mods.cdMul) return 'Cadência de '+fmt(1/stats.cd)+'/s';
      return fmt(stats.dmg)+' de dano por ataque';
    },
    towerState(t) {
      if(t.work>0) return (t.pending?'Melhoria':'Montagem')+' · '+Math.ceil(t.work)+'s';
      if(t.fault>0) return 'Falha · '+Math.ceil(t.fault)+'s';
      if(t.stun>0) return 'Paralisada · '+Math.ceil(t.stun)+'s';
      if(t.rest>0) return 'Resfriando · '+Math.ceil(t.rest)+'s';
      return '';
    },
    renderPanel(t) {
      const g = this.game, p = $('tower-panel'), def = t.def, econ = g.econ;
      let h = '<div class="tp-head"><canvas width="80" height="80"></canvas><div><h3>' + def.name + '</h3><div class="tp-lvl">NÍVEL ' + SB.LEVEL_NAMES[t.level - 1] + '</div><div class="tp-state" hidden></div></div><button class="tp-x" data-act="close" aria-label="Fechar">×</button></div>';
      h += '<div class="tp-stats">' + this.statLines(t) + '</div>';
      const sp = t.spec ? (g.modern?SB.Forge.path(t):def.specs[t.spec]) : null;
      if (sp) h += '<div class="tp-spec">' + sp.name + '</div>';
      else if (t.level===2) h += '<div class="tp-spec">Escolha a especialização do nível III</div>';
      if (t.level === 2) {
        const cost = SB.Upgrades.nextCost(t);
        h += '<div class="tp-specs">';
        const list = g.modern ? Object.entries(SB.Forge.book[t.type].paths).map(([id,p])=>({id,...p})) : SB.Upgrades.specList(t.type).filter(s=>!s.ult);
        for (const s of list) {
          h += '<button class="btn tp-btn ' + (econ.can(cost) ? '' : 'poor') + '" data-act="spec:' + s.id + '"><span class="sb-action-label">' + ico(HUD_ICONS.has('spec-' + s.id) ? 'spec-' + s.id : (SPEC_ICONS[s.id] || 'upgrade')) + s.name + '</span>' + this.costHtml(cost, econ) + '<small>' + (g.modern?s.desc:this.specGain(t,s)) + '</small></button>';
        }
        h += '</div>';
      } else if (t.level < (g.modern?5:4)) {
        const cost = SB.Upgrades.nextCost(t);
        h += '<button class="btn tp-btn ' + (econ.can(cost) ? '' : 'poor') + '" data-act="up"><span class="sb-action-label">' + ico('upgrade') + (t.level===4?'Suprema → V':'Melhorar → '+SB.LEVEL_NAMES[t.level]) + '</span>' + this.costHtml(cost, econ) + '</button>';
      } else h += '<div class="tp-spec">'+(sp?.ult||'Evolução suprema alcançada')+'</div>';
      if(g.modern) h+='<button class="btn dark tp-btn" data-act="manage">Ordens · Módulos</button>';
      const refund=SB.Economy.refund(t,g.modern,g.wave);
      h += '<button class="btn dark tp-btn tp-sell" data-act="sell"><span class="sb-action-label">' + ico('sell') + 'Vender</span><span class="tp-cost">' + ico('scrap') + ' +' + refund.scrap+(refund.ether?' / +'+refund.ether+' É':'') + '</span></button>';
      const same = !p.hidden && p.dataset.slot === String(t.slot.id) && p.dataset.level === String(t.level);
      const scroll = same ? p.scrollTop : 0;
      p.dataset.slot = t.slot.id; p.dataset.level = t.level;
      p.innerHTML = h; p.className = SB.App.renderer.toScreen(t.x,t.y).x < window.innerWidth/2 ? 'right' : 'left'; p.hidden = false;
      $('hud').dataset.panel = p.className;
      p.scrollTop = scroll;
      SB.Sprites.towerIcon(p.querySelector('canvas').getContext('2d'), t.type, 80, t.level,t.spec);
    },
    /** atualiza HUD e painéis (chamado a cada quadro, só mexe no DOM quando algo muda) */
    update(game, force) {
      const c = this.cache, e = game.econ;
      this.updateBoss(game);
      if (c.health !== game.integrity || force) {
        c.health = game.integrity;
        const meter = $('hud-int').parentElement;
        meter.style.setProperty('--fill',100*game.integrity/game.maxIntegrity+'%');
        meter.classList.toggle('critical',game.integrity<=5);
      }
      let complete = 0;
      for (const done of game.waves.cleared) if (done) complete++;
      if (force || c.complete !== complete) {
        c.complete = complete;
        $('hud-wave').parentElement.style.setProperty('--fill',100*complete/game.waves.total+'%');
      }
      const set = (key, id, val) => { if (force || c[key] !== val) { c[key] = val; $(id).textContent = val; return true; } return false; };
      if (set('int', 'hud-int', game.integrity + '/' + game.maxIntegrity) && !force) { const el = $('hud-int').parentNode; el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }
      set('scrap', 'hud-scrap', e.scrap); set('ether', 'hud-ether', e.ether);
      set('wave', 'hud-wave', game.waves.next + '/' + game.waves.total); set('left', 'hud-left', game.enemiesLeft);
      const w = game.waves, wb = $('btn-wave');
      $('station-controls').hidden = !game.map.routes;
      if (game.map.routes) {
        const gate = $('gate-switch');
        gate.disabled = game.map.automatic || game.switchesLeft === 0 || SB.App.paused || !game.canStartWave() || w.next === 0;
        set('gate', 'gate-switch-label', (game.gate === 'yard' ? 'Pátio' : 'Corredor') + (game.map.automatic ? ' · automático' : game.map.switches ? ' · cargas ' + game.switchesLeft : ' ⇄'));
        const cleared = complete;
        const wave = game.map.waves[w.next];
        const preview = wave && game.canStartWave() ? ' · ' + wave.groups.map(g => g.n + '× ' + SB.ENEMIES[g.t].name).join(' + ') : '';
        set('pressure', 'station-report', (game.map.objective || 'Pressão') + ' ' + Math.round(100 * cleared / w.total) + '%' + preview);
      }
      let label = 'Onda ' + (w.next + 1), dis = false;
      if (w.allStarted) { label = 'Última onda'; dis = true; }
      else if (!game.canStartWave()) { label = 'Onda ' + w.next + '…'; dis = true; }
      else if (game.state === 'ready') label = 'Iniciar onda 1';
      else label = (game.enemiesLeft ? 'Antecipar ' : 'Próxima onda ') + (w.next + 1);
      if(game.modern&&game.interval&&game.clock>0&&!dis)label=(game.enemiesLeft?'Antecipar ':'Onda '+(w.next+1)+' ')+(game.advance?Math.ceil(game.clock)+'s ':'')+'+'+game.reward;
      if(game.modern){
        $('ops').classList.toggle('alarm',game.integrity<=game.maxIntegrity*.25);
        if(game.selectedEnemy&&game.selectedEnemy!==c.focus){game.focus=game.selectedEnemy;this.toast('Foco coletivo · '+game.enemyById(game.focus)?.def.name);}
        c.focus=game.selectedEnemy;
      }
      const waveDisabled=dis||SB.App.paused;
      if (c.wbtn !== label + waveDisabled) { c.wbtn = label + waveDisabled; wb.textContent = label; wb.disabled = waveDisabled; }
      this.updateManifest(game);
      const sp = SB.App.speedLabel(); set('speed', 'btn-speed-label', sp);
      for (const id of this.availableTowers) {
        const card = this.cards[id], poor = e.scrap < SB.TOWERS[id].cost;
        card.classList.toggle('poor', poor);
        const pressed=String(this.armed===id);
        if(card.getAttribute('aria-pressed')!==pressed)card.setAttribute('aria-pressed',pressed);
        card.classList.toggle('armed', this.armed === id);
        card.classList.toggle('pulse', game.selectedSlot != null && !game.towerAt(game.selectedSlot) && !poor);
      }
      if (c.started !== game.wave) {
        if (game.wave) this.setPlan(false);
        c.started = game.wave;
      }
      let msg = null;
      const empty=game.selectedSlot!=null&&!game.towerAt(game.selectedSlot);
      const selected=this.armed?SB.TOWERS[this.armed]:null;
      const buildSig=[this.armed,empty,selected?e.scrap:0].join('|');
      if(c.buildSig!==buildSig){
        c.buildSig=buildSig;
        $('build-status').hidden=!selected&&!empty;
        if(selected){
          const missing=Math.max(0,selected.cost-e.scrap);
          $('build-name').textContent=selected.name+' · '+selected.cost+' sucata';
          $('build-detail').textContent=missing?'Faltam '+missing+' de sucata':(selected.air&&selected.ground?'Terrestres e aéreos':selected.air?'Apenas aéreos':selected.ground?'Apenas terrestres':'Suporte de manutenção')+' · toque em +';
          $('build-status').classList.toggle('short',missing>0);
        }else if(empty){
          $('build-name').textContent='Ponto de montagem selecionado';
          $('build-detail').textContent='Escolha uma torre abaixo';
          $('build-status').classList.remove('short');
        }
      }
      if (selected || empty) msg = null;
      else if (!game.ended && $('boss-strip').hidden && game.selectedSlot==null) {
        if (game.map.prologue && !game.wave && !game.towers.length) msg = 'Rádio · Toque em + e escolha uma torre';
        else if (game.map.prologue && !game.wave) msg = 'Proteja a oficina · 3 passagens custam o bônus';
        else if (this.plan && game.map.cover) msg = game.task+'  ·  Caldeira bloqueia a Metralhadora';
        else if (!game.map.region && game.map.stopBoss && !game.postActive && game.wave===7 && !game.enemiesLeft)
          msg = game.postHP ? 'Elevador salvo · Triturador com 1.250 de vida' : 'Elevador parado · Triturador com 1.450 de vida';
        else msg = game.task;
      }
      if (c.hint !== msg) { c.hint = msg; const hh = $('hud-hint'); hh.hidden = !msg; if (msg) hh.textContent = msg; }
      const t = game.selectedSlot != null ? game.towerAt(game.selectedSlot) : null;
      if (!t) { if (c.panel) { c.panel = false; $('hud').removeAttribute('data-panel'); $('tower-panel').hidden = true; } this.panelSig = ''; }
      else {
        const nc = SB.Upgrades.nextCost(t);
        const sig = [t.type, t.slot.id, t.level, t.spec,t.invested,t.etherPaid,!!game.wave, nc ? e.scrap >= nc.scrap : 0, nc ? e.ether >= nc.ether : 0].join('|');
        if (sig !== this.panelSig) { this.panelSig = sig; c.panel = true; this.renderPanel(t); }
        const state=this.towerState(t), indicator=$('tower-panel').querySelector('.tp-state');
        if(indicator && indicator.textContent!==state){indicator.textContent=state;indicator.hidden=!state;}
      }
    },
    setPausedView(p) { this.showScreen(p ? 'pause' : null); $('btn-pause').innerHTML = ico(p ? 'play' : 'pause'); this.cache.wbtn = null; },
    showResult(res, gears) {
      $('toast').innerHTML = '';
      const win = res.won, card = $('result-card');
      const sector = SB.WORLD_ONE.indexOf(this.game.map.scene||this.game.map);
      $('result-view').src = $(this.game.map.prologue ? 'yard-art' : this.game.map.echo ? this.game.map.art+'-art' : ['yard-art','station-art','bridge-art','junction-art'][sector]).src;
      $('result-sector').textContent = (this.game.map.training?'Treino':this.game.map.region?this.game.map.subtitle:this.game.map.prologue ? 'Prólogo' : this.game.map.echo ? 'E'+this.game.map.echo : '1–'+(sector+1))+'  ·  '+this.game.map.name;
      $('result-stars').hidden = !win;
      $('result-stars').setAttribute('aria-label',res.stars+' de 3 estrelas');
      $('boss-strip').hidden = true;
      card.className = 'card result-card ' + (win ? 'win' : 'lose');
      $('result-title').textContent = win ? 'Vitória!' : 'Derrota';
      $('result-sub').textContent = win ? (res.bossKilled ? 'O Setor Industrial 01 está seguro. O Triturador caiu.' : 'O Triturador atingiu a base, mas Ferrugem Alta resistiu.') : 'A base caiu diante dos Devoradores.';
      if (!win) {
        const hints = [
          'Combine a Metralhadora com a Tesla para atingir as Vespas.',
          'Confira a próxima onda e escolha o portão antes de iniciar.',
          'As rotas se alternam. Posicione o Condensador onde elas se cruzam.',
          'Guarde uma troca de portão para a onda dos Rebitadores.'
        ];
        $('result-sub').textContent = sector===0 && res.wave===10
          ? 'O Triturador causa 10 de dano à base. Espalhe suas torres para evitar que a pisada paralise todas de uma vez.'
          : 'A base caiu. '+(hints[sector] || (this.game.map.echo === 1 ? 'Use a Tesla para apagar as Lanternas e a Metralhadora para derrubá-las.' : 'Desvie a última onda para o corredor. O Sinaleiro precisa cair antes de chegar à base.'));
      }
      const next = SB.nextSector(this.game.map);
      $('result-next').hidden = !win || !next;
      if (next) $('result-next').textContent = 'Avançar · ' + next.name;
      if (win && this.game.map.victory) $('result-sub').textContent = this.game.map.victory;
      if (win && sector === 3&&!this.game.map.region) $('result-title').textContent = 'Mundo 1 concluído';
      if(win&&!next)$('result-title').textContent=this.game.map.training?'Treino concluído':this.game.map.region?'Vhaldria · Vitória':'Ramal concluído';
      if (win && this.game.map === SB.STATION) $('result-sub').textContent = 'Os mineiros chegam a Ferrugem Alta. No livro de circulação, uma composição recebeu ordem de entrar na mina onze minutos após a parada geral. O operador reconhece a assinatura. “É minha letra. Só me deixa tirar o pessoal do trem primeiro.”';
      if (win) {
        const outcome = res.postReward ? 'Posto salvo · +5 engrenagens' :
          res.postSaved ? 'Posto salvo · bônus já recebido' : 'Posto perdido · sem bônus';
        $('result-sub').textContent = outcome+' — '+$('result-sub').textContent+
          (res.postSaved ? ' '+this.game.map.dispatch : '');
      } else if (res.lastBreach) {
        const hit = res.lastBreach, enemy = SB.ENEMIES[hit.type];
        const tip = enemy.flying ? 'Cubra a linha aérea com a Tesla. O portão só desvia a coluna terrestre.' :
          enemy.boss ? (this.game.map.stopBoss ? 'Preserve o elevador e reserve uma troca para o corredor final.' :
            hit.type==='signalman' ? 'Use o corredor mais longo na última onda do Sinaleiro.' :
            'Espalhe as torres para evitar que a pisada paralise todas de uma vez.') :
          hit.type==='armored' ? 'Use o Canhão contra as placas dos Blindados.' :
          'Cubra as curvas com duas torres e melhore a primeira antes de antecipar ondas.';
        $('result-sub').textContent = 'Onda '+hit.wave+' · '+enemy.name+' causou a perda final de integridade (−'+hit.damage+'). Rádio — '+tip;
      }
      $('result-stars').innerHTML = win ? this.starsHtml(res.stars) : '';
      const rows = win
        ? [['Integridade restante', res.integrity + '/' + res.maxIntegrity], ['Sucata obtida', res.scrap], ['Éter obtido', res.ether], ['Devoradores abatidos', res.kills], ['Engrenagens ganhas', '+' + gears]]
        : [['Ondas alcançadas', res.wave + '/' + this.game.waves.total], ['Sucata obtida', res.scrap], ['Devoradores abatidos', res.kills], ['Engrenagens ganhas', '+' + gears]];
      if(this.game.map.training){
        $('result-sub').textContent='Treino livre · O progresso da campanha foi preservado.';
        $('result-stars').hidden=true;
        rows.pop();
      }
      const resultIcons = { 'Integridade restante': 'integrity', 'Sucata obtida': 'scrap', 'Éter obtido': 'ether', 'Devoradores abatidos': 'remaining', 'Engrenagens ganhas': 'gear', 'Ondas alcançadas': 'wave' };
      if(res.logistics) {
        const l=res.logistics;
        $('result-sub').textContent='Carga recuperada · '+SB.Logistics.describe(l.recovered)+(l.completed?' · Projeto concluído: '+l.completed:'')+(l.pending?' · '+l.pending+' unidades aguardam coleta':'')+'. '+$('result-sub').textContent;
      }
      $('result-report-title').textContent=win?'Relatório de vitória':'Relatório da defesa';
      $('result-list').innerHTML = rows.map((r) => '<li><span class="sb-stat-label">' + ico(resultIcons[r[0]]) + r[0] + '</span><b>' + r[1] + '</b></li>').join('');
      $('result-again').textContent = win ? 'Jogar Novamente' : 'Tentar Novamente';
      $('result-report').style.setProperty('--progress',Math.min(100,100*res.wave/this.game.waves.total)+'%');
      this.showScreen('result');
      card.scrollTop = 0;
      $('result-sub').scrollTop = 0;
    }
  };
  SB.UI = UI;
})();

