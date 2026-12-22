/* STEAMBOUND — aplicação: estado geral, loop principal (um único requestAnimationFrame), eventos e PWA. */
(function () {
  'use strict';
  const SB = window.SB;
  const STEP = SB.CONFIG.fixedStep, MAXSTEPS = SB.CONFIG.maxStepsPerFrame;
  const portraitMQ = window.matchMedia ? window.matchMedia('(orientation: portrait)') : null;

  const App = {
    state: 'menu', paused: false, speedIdx: 0, acc: 0, last: 0, menuT: 0, menuEmit: 0, ft: 0.016, slow: 0,
    game: null, renderer: null, menuFX: null,

    init() {
      const storage = document.getElementById('save-warning');
      SB.Save.onStorageChange = temporary => {
        storage.hidden = !temporary;
        storage.textContent = SB.Save.protection
          ? SB.Save.protection + ' Original preservado · Gerenciar perfis'
          : 'Progresso só nesta sessão · Tentar salvar';
      };
      storage.onclick = () => {
        if (SB.Save.protection) { SB.UI.toast('Original protegido. Exporte uma cópia em Gerenciar perfis ou selecione outro perfil.', 'warn'); return; }
        if (SB.Save.commit()) SB.UI.toast('Progresso salvo no aparelho.', 'good');
        else SB.UI.toast('Sem espaço ou acesso. Exporte o backup em Gerenciar perfis.', 'warn');
      };
      SB.Save.load();
      const canvas = document.getElementById('stage');
      this.game = new SB.Defense();
      this.renderer = new SB.Renderer(canvas);
      this.menuFX = new SB.FX(140);
      SB.Input.init(canvas, this.renderer, (x, y) => this.tapWorld(x, y));
      SB.UI.init(); SB.Dispatch.init();
      this.applySettings();
      this.game.on((n, d) => this.onEvent(n, d));
      window.addEventListener('resize', () => this.renderer.resize());
      window.addEventListener('orientationchange', () => setTimeout(() => this.renderer.resize(), 150));
      document.addEventListener('visibilitychange', () => { if (document.hidden) this.autoPause(); });
      window.addEventListener('blur', () => this.autoPause());
      document.addEventListener('pointerdown', () => SB.Audio.unlock(), { passive: true });
      document.addEventListener('keydown', (e) => this.onKey(e));
      SB.UI.showMenu();
      SB.Native.init();
      this.registerSW();
      requestAnimationFrame((t) => { this.last = t; this.frame(t); });
    },

    /* ---------- configurações ---------- */
    applySettings() {
      const s = SB.Save.data.settings;
      SB.Audio.volume = s.volume; SB.Audio.muted = s.muted; SB.Audio.apply();
      this.applyQuality();
    },
    applyQuality() {
      const low = SB.Save.data.settings.quality === 'low';
      document.documentElement.classList.toggle('menu-low', low);
      this.renderer.low = low;
      this.game.fx.density = low ? 0.4 : 1; this.menuFX.density = low ? 0.4 : 1;
    },

    /* ---------- fluxo de menus ---------- */
    play() {
      if (SB.Save.data.seen.intro) SB.UI.showBrief();
      else SB.UI.startStory(() => SB.UI.showBrief());
    },
    requestDefense(id = this.levelId) {
      const start = () => { this.levelId = id; this.startLevel(); };
      if (SB.Save.hasRun()) {
        SB.UI.confirm('Substituir partida?', 'Iniciar esta defesa substitui a partida salva. Para retomá-la, volte ao menu e toque em Continuar.', 'Substituir', start);
      } else if (!SB.Save.data.seen.intro) SB.UI.startStory(start);
      else start();
    },
    continueRun() {
      const snap = SB.Save.data.run;
      if (!snap) { SB.UI.showMenu(); return; }
      this.startRun(snap);
      SB.UI.toast('Partida retomada — onda ' + (snap.nextWave + 1), 'good');
    },
    startLevel() { this.startRun(null); },
    startRun(snapshot) {
      SB.Dispatch.reset(); SB.Command.fromCab = false;
      this.game.newRun({ workshop: SB.Save.data.workshop, snapshot, mapId: this.levelId });
      this.levelId = this.game.map.id;
      if(!snapshot)SB.Dispatch.applyKit(this.game);
      this.state = 'playing'; this.paused = false; this.speedIdx = 0; this.acc = 0;
      console.info('[STEAMBOUND] run-start wave=' + this.game.waves.next);
      this.applyQuality();
      SB.UI.setPausedView(false);
      SB.UI.enterGame(this.game);
      this.game.autosave();
    },
    toMenu() {
      SB.Dispatch.reset();SB.Audio.stopSamples();
      const g = this.game;
      if (this.state === 'playing' && g && !g.ended && g.canSnapshot()) SB.Save.setRun(g.serialize());
      this.state = 'menu'; this.paused = false;
      SB.UI.closeModal(false);
      SB.UI.showMenu();
    },
    requestQuit() {
      const g = this.game;
      if (!g.map.training && !g.ended && !g.canSnapshot()) {
        SB.UI.confirm('Sair da partida?', 'A onda em andamento será perdida. Você voltará ao último ponto salvo.', 'Sair', () => this.toMenu());
      } else this.toMenu();
    },
    setPaused(p) {
      if (this.state !== 'playing' || this.game.ended) return;
      if(!p&&this.paused&&this.game.modern)SB.Dispatch.flush();
      this.paused = p; SB.UI.setPausedView(p);
      if (p) SB.Audio.stopSamples();
      SB.Audio.play('click');
    },
    autoPause() { SB.UI.pauseStory?.(); if (this.state === 'playing' && !this.paused && !this.game.ended) this.setPaused(true); },
    startWave() { if (this.state === 'playing' && !this.paused) this.game.startWave(); },
    cycleSpeed() { this.speedIdx = (this.speedIdx + 1) % SB.CONFIG.speeds.length; SB.Audio.play('click'); },
    speedLabel() { return SB.CONFIG.speeds[this.speedIdx] + 'x'; },
    onKey(e) {
      if (document.querySelector('dialog[open]')) return;
      if (e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
      if (!document.getElementById('modal').hidden) {
        if (e.key === 'Escape') { e.preventDefault(); SB.UI.closeModal(false); }
        return;
      }
      if (!document.getElementById('screen-story').hidden && e.key === 'Escape') { e.preventDefault(); SB.UI.storyDone(); return; }
      if (e.key === 'Escape' && this.state === 'menu' && SB.Command.back()) { e.preventDefault(); return; }
      if (this.state !== 'playing' || this.game.ended || portraitMQ?.matches) return;
      if (this.paused && !['p','P','Escape'].includes(e.key)) return;
      if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') this.setPaused(!this.paused);
      else if (e.key === 'n' || e.key === 'N') this.startWave();
      else if(e.key==='0')this.speedIdx=3;
      else if (e.key >= '1' && e.key <= '3') this.speedIdx = Number(e.key) - 1;
    },

    /* ---------- toque no campo ---------- */
    tapWorld(x, y) {
      const g = this.game;
      if (this.state !== 'playing' || this.paused || g.ended) return;
      let slot = null, bd = 1e9;
      for (const s of g.map.slots) {
        if (Math.abs(x - s.x) > 38 || y < s.y - 72 || y > s.y + 20) continue;
        const d = Math.hypot(x - s.x, (y - (s.y - 22)) * 0.7);
        if (d < bd) { bd = d; slot = s; }
      }
      if (slot) { SB.UI.tapSlot(slot.id); return; }
      const e = g.enemyNear(x, y, 14);
      if (e) { SB.UI.armed = null; g.selectEnemy(e); return; }
      SB.UI.armed = null; g.deselect();
    },

    /* ---------- eventos do jogo ---------- */
    onEvent(name, d) {
      const A = SB.Audio, UI = SB.UI;
      switch (name) {
        case 'radio': UI.toast(d,'good'); break;
        case 'critical': A.play('bell'); UI.toast('Rádio · Última resistência disponível','warn'); break;
        case 'reaction': {
          if(!this.game.map.training){
            const r=SB.Save.data.reactions??=[];if(r[d])break;r[d]=true;SB.Save.commit();
          }
          UI.toast('Diário · '+SB.Forge.reactions[d],'good');break;
        }
        case 'shot': A.play(d.tower?.type || d.type); break;
        case 'boom': A.play('boom'); break;
        case 'kill': A.play(d.type === 'crawler' ? 'crawler_death' : 'die'); break;
        case 'build': A.play('build'); break;
        case 'upgrade': A.play('upgrade'); break;
        case 'sell': A.play('sell'); UI.toast('Torre vendida: +' + d.value + ' sucata'); break;
        case 'wave': A.play('wave'); UI.toast(this.game.map.echo && d === this.game.map.waves.length-1 ? (this.game.map.echo === 1 ? 'O último malote está à vista!' : 'O sino tocou. Proteja a linha!') : 'Onda ' + (d + 1) + ' iniciada'); break;
        case 'waveclear':
          A.play('clear');
          UI.toast('Onda ' + (d.index + 1) + ' concluída: +' + d.scrap + ' sucata' + (d.ether ? ', +' + d.ether + ' Éter' : ''), 'good'); break;
        case 'posthit':
          if(!d) UI.toast('Posto perdido. A defesa continua!', 'warn');
          break;
        case 'handover': {
          const a = this.game.map.assignment;
          UI.toast('Rádio · '+(d ? a.success : a.loss)+' '+a.end+'.', d ? 'good' : 'warn');
          break;
        }
        case 'basehit': A.play('basehit'); UI.toast('A base foi atingida!', 'warn'); break;
        case 'bell': A.play('bell'); break;
        case 'stomp': A.play('stomp'); break;
        case 'spawn':
          if(!this.game.map.training)SB.Save.markEnemySeen(d.type);
          if (d.def.boss) { UI.announceBoss(d); A.play(d.signalT ? 'bell' : 'stomp'); }
          break;
        case 'autosave': if (this.state === 'playing') SB.Save.setRun(d); break;
        case 'end': {
          const gears = this.game.map.training?0:SB.Save.recordResult(this.game.map.id, d);
          this.paused = false;
          A.stopSamples();
          A.play(d.won ? 'win' : 'lose');
          UI.showResult(d, gears);
          break;
        }
      }
    },

    /* ---------- loop principal ---------- */
    frame(ts) {
      requestAnimationFrame((t) => this.frame(t));
      const dt = Math.min(0.1, Math.max(0, (ts - this.last) / 1000));
      this.last = ts;
      if (this.state === 'playing') {
        const g = this.game, blocked = portraitMQ && portraitMQ.matches;
        if (!this.paused && !blocked) {
          this.acc += dt * SB.CONFIG.speeds[this.speedIdx];
          let n = 0;
          while (this.acc >= STEP && n < MAXSTEPS) { g.update(STEP); this.acc -= STEP; n++; }
          if (n >= MAXSTEPS) this.acc = 0;
          // Passos contínuos desativados até aprovação de novos sons isolados.
          this.watchPerformance(dt);
        }
        this.renderer.drawGame(g, SB.UI);
        SB.UI.update(g);
      } else {
        if (SB.Command.draw(ts)) return;
        this.menuT += dt; this.menuEmit -= dt;
        if (!this.renderer.valley.naturalWidth && this.menuEmit <= 0) {
          this.menuEmit = 0.45;
          for (const c of SB.MAP.scenery.chimneys) this.menuFX.smoke(c.x, c.y, 6);
          for (const v of SB.MAP.vents) this.menuFX.steam(v.x, v.y, 0, -26);
        }
        this.menuFX.update(dt);
        this.renderer.drawMenu(this.menuT, this.menuFX);
      }
    },
    /** adaptação automática se o aparelho não acompanhar: 1º reduz efeitos; 2º reduz a resolução interna do canvas */
    watchPerformance(dt) {
      this.ft = this.ft * 0.96 + dt * 0.04;
      if (this.ft <= 0.036) { this.slow = Math.max(0, this.slow - dt); return; }
      this.slow += dt;
      if (this.slow <= 5) return;
      this.slow = 0; this.ft = 0.02;
      if (SB.Save.data.settings.quality === 'high') {
        SB.Save.setSetting('quality', 'low'); this.applyQuality();
        SB.UI.toast('Efeitos reduzidos para manter a fluidez');
      } else {
        const steps = [2, 1.5, 1.25, 1], cur = steps.indexOf(this.renderer.maxDpr);
        if (cur < steps.length - 1) { this.renderer.setMaxDpr(steps[cur + 1]); SB.UI.toast('Resolução reduzida para manter a fluidez'); }
      }
    },
    registerSW() {
      if (SB.Native && SB.Native.isNative) return; // no APK os arquivos já são locais: sem Service Worker
      const ok = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
      if ('serviceWorker' in navigator && ok) navigator.serviceWorker.register('service-worker.js').catch(() => { /* offline opcional */ });
    }
  };
  SB.App = App;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => App.init());
  else App.init();
})();

