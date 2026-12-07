// O jogo clássico deve conseguir desenhar todos os combatentes sem carregar bitmaps.
const assert = require('node:assert/strict');
const path = require('node:path');
const SB = require('./loadcore')(path.resolve(__dirname, '..'));
global.window = { SB };
require('../js/sprites');
let shapes = 0;
const gradient = { addColorStop() {} };
const ctx = new Proxy({
  fill() { shapes++; }, fillRect() { shapes++; },
  createLinearGradient() { return gradient; }, createRadialGradient() { return gradient; },
  drawImage() { throw new Error('Bitmap inesperado no combatente procedural'); }
}, { get: (obj, key) => key in obj ? obj[key] : () => {} });
const game = new SB.Game();
for (const type of SB.TOWER_ORDER) {
  const tower = new SB.Tower(game, game.map.slots[0], type, 1, null, 0);
  const before = shapes;
  SB.Sprites.drawTower(ctx, tower, 0.25);
  assert(shapes > before, type);
}
for (const type of Object.keys(SB.ENEMIES)) {
  const enemy = new SB.Enemy(game, 1, type, 0);
  const before = shapes;
  SB.Sprites.drawEnemy(ctx, enemy, 1);
  assert(shapes > before, type);
}
console.log('Três torres e quatro inimigos desenhados em Canvas 2D.');
