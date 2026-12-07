const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const listeners = {};
let paused = false;
const audio = {
  state: 'running',
  async suspend() { this.state = 'suspended'; },
  async resume() { this.state = 'running'; }
};
const window = {
  SB: { App: { autoPause() { paused = true; } }, Audio: { ctx: audio } },
  Capacitor: {
    isNativePlatform: () => true,
    getPlatform: () => 'android',
    Plugins: { App: { addListener(name, callback) { listeners[name] = callback; } } }
  }
};

vm.runInNewContext(fs.readFileSync('js/native.js', 'utf8'), {
  window,
  console: { info() {} },
  document: { documentElement: { classList: { add() {} } }, addEventListener() {} }
});
window.SB.Native.init();

listeners.appStateChange({ isActive: true });
assert.equal(paused, false, 'ativação inicial não pausa a partida');
listeners.pause();
assert.equal(paused, true, 'onPause pausa mesmo sem onStop');
paused = false;
listeners.resume();
assert.equal(paused, true, 'onResume recupera uma pausa que a WebView não processou');
listeners.appStateChange({ isActive: false });
assert.equal(audio.state, 'suspended');
listeners.appStateChange({ isActive: true });
assert.equal(audio.state, 'running');
assert.equal(paused, true, 'o retorno do áudio não retoma a partida');
console.log('Pausa nativa, retorno rápido e estado do áudio OK.');
