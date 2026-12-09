/* Teste da política offline e isolamento de cache do PWA. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

async function test() {
  const scope = 'https://example.test/game/';
  const listeners = {};
  const deleted = [];
  const saved = new Set();
  const cache = {
    addAll(paths) {
      for (const path of paths) {
        assert.ok(fs.existsSync(path), path);
        saved.add(new URL(path, scope).href);
      }
    },
    match(request) {
      return saved.has(new URL(request.url || request, scope).href) ? 'cache' : undefined;
    }
  };
  vm.runInNewContext(fs.readFileSync('service-worker.js', 'utf8'), {
    URL,
    self: { registration: { scope }, addEventListener: (event, fn) => { listeners[event] = fn; } },
    caches: {
      open: async () => cache,
      keys: async () => ['other-app', 'steambound:https://example.test/other/:v1', 'steambound:' + scope + ':v1'],
      delete: async (key) => deleted.push(key)
    },
    fetch: async () => { throw new Error('offline'); }
  });

  function lifetime(name) {
    let result;
    listeners[name]({ waitUntil: (promise) => { result = promise; } });
    return result;
  }
  function request(url, mode = 'cors', headers = new Headers()) {
    let result;
    listeners.fetch({ request: { url, method: 'GET', mode, headers }, respondWith: (promise) => { result = promise; } });
    return result;
  }

  await lifetime('install');
  await lifetime('activate');
  assert.deepEqual(deleted, ['steambound:' + scope + ':v1']);
  assert.equal(await request(scope + 'js/main.js'), 'cache');
  assert.equal(await request(scope + 'assets/audio/sfx/gatling_01.ogg'), 'cache');
  assert.equal(await request(scope + 'assets/images/clean-hud.webp'), 'cache');
  assert.equal(await request(scope + '?launch=pwa', 'navigate'), 'cache');
  await assert.rejects(request(scope + 'missing.js'), /offline/);
  assert.equal(request('https://example.test/other/data.json'), undefined);
  assert.equal(request(scope + 'assets/images/cinematic-intro.mp4'), undefined);
  assert.equal(request(scope + 'index.html', 'cors', new Headers({Range: 'bytes=0-100'})), undefined);
  console.log('Cache PWA isolado, navegação offline e falha de asset verificados.');
}

test().catch((error) => { console.error(error); process.exitCode = 1; });
