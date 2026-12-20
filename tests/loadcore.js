// carrega o núcleo sem DOM para testes headless
const fs = require('fs'), vm = require('vm');
module.exports = function load(root, modern=false) {
  const ctx = { console, Math, Date, JSON, Object, Array, Number, Map, Set, Promise };
  ctx.window = ctx; vm.createContext(ctx);
  for (const f of ['data','map','logistics','save','economy','upgrades','effects','enemies','projectiles','towers','waves','game',...(modern?['forge','industry','defense']:[])])
    vm.runInContext(fs.readFileSync(root + '/js/' + f + '.js', 'utf8'), ctx, { filename: f + '.js' });
  return ctx.SB;
};
