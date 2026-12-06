/* STEAMBOUND — Service Worker: cache dos arquivos essenciais para uso offline após o primeiro carregamento. */
const CACHE = 'steambound-v0.3.3';
const FILES = [
  './', 'index.html', 'manifest.json',
  'css/style.css', 'css/menu.css', 'css/game.css', 'css/mobile.css',
  'js/data.js', 'js/map.js', 'js/save.js', 'js/economy.js', 'js/upgrades.js', 'js/effects.js', 'js/enemies.js',
  'js/projectiles.js', 'js/towers.js', 'js/waves.js', 'js/game.js', 'js/audio.js', 'js/sprites.js', 'js/scene.js',
  'js/art.js', 'js/renderer.js', 'js/input.js', 'js/ui.js', 'js/native.js', 'js/main.js',
  'assets/images/icon-192.png', 'assets/images/icon-512.png', 'assets/images/icon-maskable-512.png'
];
const GAME_ART = ['game','hud','victory','defeat'].map(n=>'assets/art/'+n+'.webp');
const MENU_ART = ['background','logo','airship-near','airship-mid','airship-far','button-gold','button-dark','button-lit','play','continue','settings','codex','workshop','credits','corner-top','corner-bottom','corner-right'].map(name => 'assets/menu/' + name + '.webp');
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.concat(GAME_ART)).then(() => Promise.allSettled(MENU_ART.map(path => c.add(path))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
/* cache primeiro; atualiza em segundo plano quando há rede */
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => {
    const net = fetch(req).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => hit || caches.match('index.html'));
    return hit || net;
  }));
});
