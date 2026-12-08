// Validates the approved Clean HUD atlas and references without changing gameplay.
const assert = require('node:assert/strict'), fs = require('node:fs');
const path = 'assets/images/clean-hud.webp';
const b = fs.readFileSync(path);
assert.equal(b.toString('ascii',0,4),'RIFF');
assert.equal(b.toString('ascii',8,12),'WEBP');
assert.equal(b.readUInt32LE(4)+8,b.length);
assert.equal(b.toString('ascii',12,16),'VP8 ');
assert.equal(b.readUInt16LE(26)&0x3fff,1024);
assert.equal(b.readUInt16LE(28)&0x3fff,512);
const css = fs.readFileSync('css/style.css','utf8');
const ui = fs.readFileSync('js/ui.js','utf8');
const html = fs.readFileSync('index.html','utf8');
const ids = ["integrity","scrap","ether","wave","remaining","gear","star","pause","speed","gate","damage","rapid","range","splash","chain","pierce","burn","slow","upgrade","sell","gatling","cannon","tesla","stock","hull","powder","spec-pierce","spec-turbo","spec-wide","spec-fire","spec-chain","spec-static"];
for(const id of ids) assert.ok(css.includes('.sb-i-'+id+' {'),id);
for(const id of ['btn-speed-label','gate-switch-label']) assert.ok(html.includes('id="'+id+'"') && ui.includes("'"+id+"'"),id);
assert.ok(ui.includes("ico('scrap') + ' ' + cost.scrap"));
assert.ok(fs.readFileSync('service-worker.js','utf8').includes(path));
assert.deepEqual(fs.readFileSync('www/'+path),b);
console.log('Clean HUD: 32 icon cells, 1024×512, offline cache and Android staging checked.');

const vectorPath='assets/images/clean-hud-2.svg';
const vector=fs.readFileSync(vectorPath,'utf8');
assert.ok(vector.includes('width="1024" height="768"'));
for(const id of ["integrity","scrap","ether","wave","remaining","gear","star","pause","speed","gate","damage","rapid","range","splash","chain","pierce","burn","slow","upgrade","sell","gatling","cannon","tesla","stock","hull","powder","spec-pierce","spec-turbo","spec-wide","spec-fire","spec-chain","spec-static","condenser","beacon","spec-ballast","spec-piston","spec-lens","spec-shutter","book","next","prev","wrench","world","settings","profile","lock","play","info"]) { assert.ok(vector.includes('id="'+id+'"'),id); assert.ok(css.includes('.sb-i-'+id+' {'),id); }
assert.ok(css.includes("url('../assets/images/clean-hud-2.svg')"));
assert.ok(fs.readFileSync('service-worker.js','utf8').includes(vectorPath));
assert.equal(fs.readFileSync('www/'+vectorPath,'utf8'),vector);
assert.ok(html.includes('id="station-progress"'));
console.log('Clean HUD 2.0: 48 transparent vector cells, five tower families, offline and Android staging.');
