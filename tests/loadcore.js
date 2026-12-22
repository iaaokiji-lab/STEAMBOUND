// carrega o núcleo sem DOM para testes headless
const fs = require('fs'), vm = require('vm');
module.exports = function load(root, modern=false) {
  const ctx = { console, Math, Date, JSON, Object, Array, Number, Map, Set, Promise };
  // Each headless instance has its own browser-like storage. Failure cases use
  // dedicated fixtures in mobile-save.js and save-foundation.js.
  const storage = new Map();
  ctx.localStorage = {
    getItem: k => storage.get(String(k)) ?? null,
    setItem: (k, v) => storage.set(String(k), String(v)),
    removeItem: k => storage.delete(String(k))
  };
  ctx.window = ctx; vm.createContext(ctx);
  for (const f of ['data','map','logistics','save','economy','upgrades','effects','enemies','projectiles','towers','waves','game',...(modern?['forge','industry','defense']:[])])
    vm.runInContext(fs.readFileSync(root + '/js/' + f + '.js', 'utf8'), ctx, { filename: f + '.js' });
  return ctx.SB;
};

