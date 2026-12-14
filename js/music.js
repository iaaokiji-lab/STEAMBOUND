/* STEAMBOUND OST: independent music transport; existing SFX unchanged. */
(function () {
  'use strict';
  const SB = window.SB, A = SB.Audio, UI = SB.UI;
  // OST 01 acompanha as ondas comuns até a disponibilidade da OST 08.
  const tracks = {menu:'01-last-engine.mp3', story:'02-great-silence.mp3', workshop:'03-engineers-workshop.mp3', diary:'04-engineers-journal.mp3', battle:'01-last-engine.mp3', boss:'09-the-crusher.mp3'};
  const source = file => 'assets/audio/music/' + file;
  const player = new Audio(); player.preload = 'metadata';
  let screen = 'menu', unlocked = false, nativeActive = true, track = '', serial = 0, failed = '', observed = null;
  function apply() {
    player.volume = Math.max(0, Math.min(1, Number(A.volume) || 0)) * 0.55;
    player.muted = !!A.muted;
    const video = UI.storyVideo;
    if (video) { video.volume = Math.max(0, Math.min(1, Number(A.volume) || 0)); video.muted = !!A.muted || (track === 'story' && !player.paused && failed !== 'story'); }
  }
  function pause() { serial++; player.pause(); apply(); }
  function select(key) {
    if (key === track) return;
    pause(); track = key; failed = '';
    if (key) { player.src = source(tracks[key]); player.loop = key !== 'story' || !UI.storyVideo; }
    else { player.removeAttribute('src'); player.load(); }
  }
  function align(video) {
    if (video && Number.isFinite(video.currentTime) && Math.abs(player.currentTime - video.currentTime) > 0.35) {
      try { player.currentTime = video.currentTime; } catch (_) {}
    }
  }
  function desired() {
    if (screen === null || screen === 'pause') {
      const g = UI.game;
      if (!g || g.ended) return '';
      if(g.modern&&g.integrity<=g.maxIntegrity*.25)return 'boss';
      return g.enemies.some(e => (e.type === 'boss' || e.type === 'signalman') && e.alive !== false) ? 'boss' : 'battle';
    }
    return screen === 'story' ? 'story' : screen === 'workshop' ? 'workshop' : screen === 'codex' ? 'diary' : ['menu','command','brief','settings','profiles','credits'].includes(screen) ? 'menu' : '';
  }
  function sync() {
    const key = desired();
    select(key); apply();
    const video = screen === 'story' ? UI.storyVideo : null;
    player.loop = key !== 'story' || !video;
    if (!key || screen === 'pause' || !unlocked || !nativeActive || document.hidden || A.muted || SB.Save?.data.settings.music === false || (video && (video.paused || video.ended || video.seeking))) { pause(); return; }
    if (failed === key) return;
    align(video);
    if (!player.paused) return;
    const request = ++serial;
    try {
      Promise.resolve(player.play()).then(() => {
        if (request !== serial) return;
        align(video); apply();
      }).catch(() => { if (request === serial) { player.pause(); apply(); } });
    } catch (_) { player.pause(); apply(); }
  }
  player.addEventListener('error', () => { failed = track; pause(); });
  player.addEventListener('ended', () => { if (UI.storyVideo) apply(); });
  player.addEventListener('loadedmetadata', () => { if (screen === 'story') align(UI.storyVideo); });
  player.addEventListener('playing', apply);
  function observeVideo() {
    const v = UI.storyVideo;
    if (!v || v === observed) return;
    observed = v;
    for (const e of ['play','pause','playing','waiting','seeking','seeked','timeupdate','ended']) {
      v.addEventListener(e, () => { if (UI.storyVideo !== v || screen !== 'story') return; if (e === 'waiting') pause(); else sync(); });
    }
  }
  const unlock = A.unlock;
  A.unlock = function (...args) { const r = unlock.apply(this,args); unlocked = true; sync(); return r; };
  const originalApply = A.apply;
  A.apply = function (...args) { const r = originalApply.apply(this,args); sync(); return r; };
  const show = UI.showScreen;
  UI.showScreen = function (name,...args) { const r = show.call(this,name,...args); screen = name; sync(); return r; };
  const update = UI.update;
  UI.update = function (...args) {
    const r = update.apply(this,args);
    if (screen === null && desired() !== track) sync();
    return r;
  };
  const start = UI.startStory;
  UI.startStory = function (...args) { const r = start.apply(this,args); observeVideo(); sync(); return r; };
  const stop = UI.stopStoryVideo;
  UI.stopStoryVideo = function (...args) { const r = stop.apply(this,args); observed = null; queueMicrotask(sync); return r; };
  if (SB.Native && SB.Native.onAppState) {
    const state = SB.Native.onAppState;
    SB.Native.onAppState = function (active,...args) { nativeActive = !!active; const r = state.call(this,active,...args); sync(); return r; };
  }
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pagehide', () => { nativeActive = false; pause(); });
  window.addEventListener('pageshow', () => { nativeActive = true; sync(); });
  SB.Music = {sync, pause, get current() { return track; }, get playing() { return !player.paused; }};
  document.addEventListener('keydown', () => { unlocked = true; sync(); });
})();
