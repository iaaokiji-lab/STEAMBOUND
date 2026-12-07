/* STEAMBOUND — Service Worker: cache dos arquivos essenciais para uso offline após o primeiro carregamento. */
const CACHE_VERSION = 'steambound-v0.4.0';
const CACHE_PREFIX = 'steambound:' + self.registration.scope + ':';
const CACHE = CACHE_PREFIX + CACHE_VERSION + '-1';
const FILES = [
  './', 'index.html', 'manifest.json',
  'css/style.css', 'css/menu.css', 'css/game.css', 'css/mobile.css',
  'js/data.js', 'js/map.js', 'js/save.js', 'js/economy.js', 'js/upgrades.js', 'js/effects.js', 'js/enemies.js',
  'js/projectiles.js', 'js/towers.js', 'js/waves.js', 'js/game.js', 'js/audio.js', 'js/sprites.js', 'js/scene.js',
  'js/art.js', 'js/renderer.js', 'js/input.js', 'js/ui.js', 'js/native.js', 'js/main.js',
  'assets/images/icon-192.png', 'assets/images/icon-512.png', 'assets/images/icon-maskable-512.png'
];
const GAME_ART = ['game','hud','victory','defeat'].map(n=>'assets/art/'+n+'.webp');
const BATTLE_ART = [
  ...['gatling','cannon','tesla','enemies'].map(name => 'assets/sprites/' + name + '.png'),
  ...['skyline','foundry','frame'].map(name => 'assets/backgrounds/' + name + '.webp')
];
const MENU_ART = ['background','logo','airship-near','airship-mid','airship-far','button-gold','button-dark','button-lit','play','continue','settings','codex','workshop','credits','corner-top','corner-bottom','corner-right'].map(name => 'assets/menu/' + name + '.webp');
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll([...FILES, ...GAME_ART, ...MENU_ART, ...BATTLE_ART])));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE).map((key) => caches.delete(key))
  )));
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      return await fetch(request);
    } catch (error) {
      if (request.mode === 'navigate') {
        const page = await cache.match('index.html');
        if (page) return page;
      }
      throw error;
    }
  })());
});
