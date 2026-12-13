/* STEAMBOUND — Service Worker: cache dos arquivos essenciais para uso offline após o primeiro carregamento. */
const CACHE_VERSION = 'steambound-v0.9.12';
const CACHE_PREFIX = 'steambound:' + self.registration.scope + ':';
const CACHE = CACHE_PREFIX + CACHE_VERSION + '-campaign-atlas';
const FILES = [
  'assets/images/command.webp', 'js/command.js', 'css/command.css',
  'assets/audio/sfx/gatling_01.ogg',
  'assets/audio/sfx/gatling_02.ogg',
  'assets/audio/sfx/gatling_03.ogg',
  'assets/audio/sfx/gatling_04.ogg',
  'assets/audio/sfx/cannon_01.ogg',
  'assets/audio/sfx/cannon_02.ogg',
  'assets/audio/sfx/cannon_03.ogg',
  'assets/audio/sfx/cannon_04.ogg',
  'assets/audio/sfx/tesla_01.ogg',
  'assets/audio/sfx/tesla_02.ogg',
  'assets/audio/sfx/tesla_03.ogg',
  'assets/audio/sfx/tesla_04.ogg',
  'assets/audio/sfx/condenser_01.ogg',
  'assets/audio/sfx/condenser_02.ogg',
  'assets/audio/sfx/condenser_03.ogg',
  'assets/audio/sfx/condenser_04.ogg',
  'assets/audio/sfx/beacon_01.ogg',
  'assets/audio/sfx/beacon_02.ogg',
  'assets/audio/sfx/beacon_03.ogg',
  'assets/audio/sfx/beacon_04.ogg',
  'assets/audio/sfx/crawler_move_01.ogg',
  'assets/audio/sfx/crawler_move_02.ogg',
  'assets/audio/sfx/crawler_move_03.ogg',
  'assets/audio/sfx/crawler_move_04.ogg',
  'assets/audio/sfx/crawler_death_01.ogg',
  'assets/audio/sfx/crawler_death_02.ogg',
  'assets/audio/sfx/crawler_death_03.ogg',
  'assets/audio/sfx/crawler_death_04.ogg',
  './', 'index.html', 'manifest.json',
  'assets/images/atlas/regional/regional-bg.webp', 'assets/images/atlas/regional/train-0.webp', 'assets/images/atlas/regional/train-1.webp', 'assets/images/atlas/regional/train-2.webp', 'assets/images/atlas/regional/train-3.webp', 'assets/images/atlas/regional/smoke-0.webp', 'assets/images/atlas/regional/smoke-1.webp', 'assets/images/atlas/regional/smoke-2.webp', 'assets/images/atlas/regional/smoke-3.webp', 'assets/images/atlas/regional/water-0.webp', 'assets/images/atlas/regional/water-1.webp', 'assets/images/atlas/regional/water-2.webp', 'assets/images/atlas/regional/water-3.webp', 'assets/images/atlas/regional/airship.webp', 'assets/images/atlas/regional/balloon.webp', 'assets/images/atlas/regional/signal.webp', 'assets/images/atlas/rustline.svg', 'assets/images/atlas/base.webp', 'assets/images/atlas/terrain.webp', 'assets/images/atlas/structures.webp', 'assets/images/atlas/airship-small.webp', 'assets/images/atlas/airship-large.webp', 'assets/images/atlas/balloon.webp', 'assets/images/atlas/train.webp', 'assets/images/atlas/cloud.webp',
  'css/style.css', 'css/menu.css', 'css/game.css', 'css/mobile.css', 'css/diary.css', 'css/diary-icons.css',
  'js/data.js', 'js/map.js', 'js/save.js', 'js/economy.js', 'js/upgrades.js', 'js/effects.js', 'js/enemies.js',
  'js/projectiles.js', 'js/towers.js', 'js/waves.js', 'js/game.js', 'js/audio.js', 'js/sprites.js', 'js/scene.js',
  'js/renderer.js', 'js/input.js', 'js/diary.js', 'js/ui.js', 'js/native.js', 'js/cloud.js', 'js/cloud-ui.js', 'js/main.js',
  'assets/images/icon-192.png', 'assets/images/icon-512.png', 'assets/images/icon-maskable-512.png', 'assets/images/clean-hud.webp',
  'assets/images/diary/crawler.webp', 'assets/images/diary/armored.webp', 'assets/images/diary/wasp.webp', 'assets/images/diary/boss.webp', 'assets/images/diary/gatling.webp', 'assets/images/diary/cannon.webp', 'assets/images/diary/tesla.webp', 'assets/images/diary/arsenal.webp',
  'assets/images/diary-icons.webp', 'assets/images/diary/work-stock.webp', 'assets/images/diary/work-hull.webp', 'assets/images/diary/work-powder.webp', 'assets/images/diary/work-overview.webp',
  'assets/images/diary/beacon.webp', 'assets/images/diary/condenser.webp', 'assets/images/diary/cover.webp', 'assets/images/diary/entroncamento-mina-04.webp', 'assets/images/diary/estacao-ultimo-turno-02.webp', 'assets/images/diary/ferrugem-alta-01.webp', 'assets/images/diary/ponte-contrapesos-03.webp', 'assets/images/diary/riveter.webp', 'assets/images/diary/sprinter.webp', 'assets/images/diary/world.webp'
];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE).map((key) => caches.delete(key))
  )));
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if (request.headers.has('range') || new URL(request.url).pathname.endsWith('/cinematic-intro.mp4')) return;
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
