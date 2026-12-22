/* STEAMBOUND — integração com o aplicativo Android (Capacitor). No navegador/PWA este módulo não faz nada.
   Responsável por: botão Voltar do Android, pausa ao ir para segundo plano, áudio em segundo plano e diagnóstico.
   Todas as decisões importantes são registradas com o prefixo "[STEAMBOUND]" (aparecem no logcat como Capacitor/Console). */
(function () {
  'use strict';
  const SB = window.SB;
  const C = window.Capacitor;
  const isNative = !!(C && ((C.isNativePlatform && C.isNativePlatform()) || (C.getPlatform && C.getPlatform() !== 'web')));
  const log = (m) => { try { console.info('[STEAMBOUND] ' + m); } catch (e) { /* ignora */ } };

  /** Plugin App do Capacitor: usa o proxy já existente ou registra o plugin nativo "App" pelo nome */
  function findAppPlugin() {
    if (C.Plugins && C.Plugins.App && C.Plugins.App.addListener) return { api: C.Plugins.App, how: 'Plugins.App' };
    if (C.registerPlugin) {
      try { const p = C.registerPlugin('App'); if (p && p.addListener) return { api: p, how: 'registerPlugin' }; } catch (e) { log('registerPlugin falhou: ' + e); }
    }
    return null;
  }

  const Native = {
    isNative, lastBack: 0, exitWindowMs: 2000, plugin: null, guard: false,
    status: { platform: 'web', plugin: 'n/a', back: 'n/a', state: 'n/a' },

    init() {
      if (!isNative) return;
      const st = this.status;
      st.platform = (C.getPlatform && C.getPlatform()) || 'native';
      document.documentElement.classList.add('native');
      document.addEventListener('contextmenu', (e) => e.preventDefault());
      this.checkUpdates(false);
      const found = findAppPlugin();
      if (!found) {
        st.plugin = 'ausente'; st.back = 'proteção por histórico'; this.installHistoryGuard();
        log('native-init platform=' + st.platform + ' app-plugin=missing (usando proteção por histórico)');
        return;
      }
      this.plugin = found.api; st.plugin = 'ok (' + found.how + ')';
      this.listen('backButton', () => this.handleBack(), 'back');
      this.listen('appStateChange', (s) => this.onAppState(!!(s && s.isActive)), 'state');
      // Uma volta rápida pode chegar sem onStop. A partida deve voltar pausada.
      this.listen('pause', () => this.pauseGame(), 'pause');
      this.listen('resume', () => this.pauseGame(), 'resume');
      log('native-init platform=' + st.platform + ' app-plugin=ok via=' + found.how);
    },

    /** registra um evento do plugin; se falhar, o botão Voltar cai para a proteção por histórico */
    listen(name, fn, key) {
      const ok = () => { this.status[key] = 'ok'; log('listener ' + name + '=ok'); };
      const fail = (e) => {
        this.status[key] = 'erro'; log('listener ' + name + '=erro ' + e);
        if (key === 'back') { this.status.back = 'proteção por histórico'; this.installHistoryGuard(); }
      };
      try {
        const r = this.plugin.addListener(name, fn);
        if (r && typeof r.then === 'function') r.then(ok, fail); else ok();
      } catch (e) { fail(e); }
    },

    /** Reserva: sem o plugin, o Capacitor volta no histórico da WebView; empilhamos um estado para interceptar o Voltar e não fechar o app */
    installHistoryGuard() {
      if (this.guard) return;
      this.guard = true;
      try { history.pushState({ sb: 1 }, ''); } catch (e) { return; }
      window.addEventListener('popstate', () => {
        const r = this.handleBack();
        if (r !== 'exit') { try { history.pushState({ sb: 1 }, ''); } catch (e) { /* ignora */ } }
      });
    },

    pauseGame() {
      this.lastBack = 0;
      if (SB.App) SB.App.autoPause();
    },

    /** app foi para segundo plano (false) ou voltou (true) */
    onAppState(active) {
      const A = SB.Audio;
      log('app-state active=' + active);
      if (!active) {
        this.pauseGame();
        if (A && A.ctx && A.ctx.state === 'running') A.ctx.suspend().catch((err) => log('audio suspend falhou: ' + err));
      } else if (A && A.ctx && A.ctx.state === 'suspended') A.ctx.resume().catch((err) => log('audio resume falhou: ' + err));
    },

    /** Voltar nunca fecha o app no meio de uma partida; no menu principal exige duplo toque */
    handleBack() {
      const r = this.decideBack();
      log('back=' + r);
      return r;
    },
    decideBack() {
      const App = SB.App, UI = SB.UI, el = (id) => document.getElementById(id);
      if(SB.Dispatch?.closeOpen())return 'panel';
      if (el('diary-catalog')?.open) { el('diary-catalog').close(); return 'diary-index'; }
      if (el('plate')?.open) { el('plate').close(); return 'plate'; }
      if (!el('modal').hidden) { UI.closeModal(false); return 'modal'; }
      if (App.state === 'playing') {
        const g = App.game;
        if (g.ended) { App.toMenu(); return 'result-menu'; }

        if (App.paused) { App.requestQuit(); return 'quit'; }
        if (UI.armed || g.selectedSlot != null || g.selectedEnemy != null) { UI.armed = null; g.deselect(); return 'deselect'; }
        App.setPaused(true); return 'pause';
      }
      if (SB.Command?.back()) return 'command';
      if (!el('screen-brief').hidden && UI.atlasWorlds) { UI.showBrief(App.levelId); return 'atlas-region'; }
      if (!el('screen-menu').hidden) {
        const now = Date.now();
        if (now - this.lastBack < this.exitWindowMs) { this.exit(); return 'exit'; }
        this.lastBack = now; UI.toast('Pressione voltar novamente para sair'); return 'warn';
      }
      App.toMenu(); return 'menu';
    },
    exit() {
      if (this.plugin && this.plugin.exitApp) this.plugin.exitApp();
    },
    updateChecking: false,
    updateApi() {
      const injected = C.Plugins && C.Plugins.SteamBoundUpdates;
      if (injected && typeof injected.check === 'function' && typeof injected.openRelease === 'function') return injected;
      if (typeof C.registerPlugin === 'function') return C.registerPlugin('SteamBoundUpdates');
      throw new Error('Plugin nativo de atualização indisponível');
    },
    async openUpdates() {
      if (!isNative) { window.open('https://github.com/iaaokiji-lab/STEAMBOUND/releases/latest', '_blank', 'noopener,noreferrer'); return; }
      await this.checkUpdates(true);
    },
    async checkUpdates(manual) {
      if (this.updateChecking) return;
      this.updateChecking = true;
      try {
        const api = this.updateApi();
        if (manual) SB.UI.toast('Verificando atualizações…');
        const result = await api.check();
        if (!result || typeof result.available !== 'boolean' ||
            (result.available && (typeof result.version !== 'string' ||
              !/^(0|[1-9]\d{0,5})\.(0|[1-9]\d?)\.(0|[1-9]\d?)$/.test(result.version) ||
              !Number.isSafeInteger(result.size) || result.size < 1 || result.size > 1073741824)))
          throw new Error('Resposta inválida do atualizador');
        if (!result.available) { if (manual) SB.UI.toast('Você já está na versão mais recente.', 'good'); return; }
        if (document.hidden || !document.getElementById('modal').hidden || SB.App.state !== 'menu' ||
            (!manual && document.getElementById('screen-menu').hidden)) return;
        SB.UI.confirm('Atualização disponível', 'STEAMBOUND '+result.version+' · '+Math.ceil(result.size/1048576)+' MB. Abra a publicação oficial para baixar a atualização. Não desinstale o jogo.', 'Abrir GitHub', async () => {
          try {
            if (document.hidden || SB.App.state !== 'menu') return;
            await api.openRelease({version:result.version});
          } catch(e) { SB.UI.toast(e.message || 'Não foi possível abrir a publicação.', 'warn'); }
        });
      } catch(e) {
        const reason = e && e.message ? e.message : 'Falha desconhecida';
        log('update-check-error: ' + reason);
        if (manual) SB.UI.toast('Falha na consulta: ' + reason, 'warn');
      }
      finally { this.updateChecking = false; }
    },
    /** texto para a tela de Configurações (diagnóstico) */
    describe() {
      const s = this.status;
      return 'Android · plugin App: ' + s.plugin + ' · Voltar: ' + s.back + ' · Ciclo de vida: ' + s.state;
    }
  };
  SB.Native = Native;
})();
