/* Copia somente os arquivos do jogo para www/ (pasta lida pelo Capacitor). Não altera o código do jogo. */
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..'), out = path.join(root, 'www');
const { execFileSync } = require('child_process');
const pkg = require('../package.json');
const lock = require('../package-lock.json');
const data = fs.readFileSync(path.join(root, 'js/data.js'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'service-worker.js'), 'utf8');
if (!/^\d+\.\d{1,2}\.\d{1,2}$/.test(pkg.version) || lock.version !== pkg.version ||
    lock.packages[''].version !== pkg.version || !data.includes("SB.VERSION = '" + pkg.version + "'") ||
    !sw.includes("const CACHE_VERSION = 'steambound-v" + pkg.version + "'")) {
  throw new Error('Versões divergentes: package.json, lockfile, js/data.js ou cache.');
}
// Never produce the OST candidate APK with missing or truncated assets.
const musicFiles = ["01-last-engine.mp3","02-great-silence.mp3","03-engineers-workshop.mp3","04-engineers-journal.mp3","08-devourers-march.mp3","09-the-crusher.mp3"];
const approvedMusic = {"01-last-engine.mp3":"bb7e448798b885fbc61be0db22e67b972ca89cbd51c06270d4980d7175bd2dea","02-great-silence.mp3":"89135f54d661df542d3b80d2bbee2e7273986b5fdcb188741cb7e64d90f3e378","03-engineers-workshop.mp3":"03914536313476df266d4588c728dbbcddb4f67b73736e13b095de6ac3900d82","04-engineers-journal.mp3":"c2842877440c9ba510258d5276e42fac1053f772658399a66e8a6be76f2e3643","09-the-crusher.mp3":"a9d675232ab06f8a420ee4583a2058c6e8c08f874bc5d697d77b2bccd15c1f8b"};
for (const name of musicFiles) {
  const file = path.join(root, 'assets/audio/music', name);
  if (!fs.existsSync(file) || fs.statSync(file).size < 100000) throw new Error('OST ausente ou incompleta: ' + name);
  const bytes = fs.readFileSync(file);
  if (bytes.subarray(0,3).toString() !== 'ID3' && !(bytes[0] === 255 && (bytes[1] & 224) === 224)) throw new Error('OST não é MP3: ' + name);
  if (approvedMusic[name] && require('crypto').createHash('sha256').update(bytes).digest('hex') !== approvedMusic[name]) throw new Error('OST diferente da amostra preparada: ' + name);
}
const ITEMS = ['index.html', 'manifest.json', 'css', 'js', 'assets/images', 'assets/audio'];
// Bloqueia candidatos Android sem a cinemática original aprovada.
const intro = path.join(root, 'assets/images/cinematic-intro.mp4');
if (!fs.existsSync(intro) || fs.statSync(intro).size !== 18722389 ||
    require('crypto').createHash('sha256').update(fs.readFileSync(intro)).digest('hex') !==
      '47c5ad8a1a8e2b158d21791a5b25a6513803f7c56d2c3d916bdaacfccb0a981c') {
  throw new Error('Cinemática ausente ou diferente da V2 aprovada: assets/images/cinematic-intro.mp4');
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const it of ITEMS) {
  const src = path.join(root, it);
  if (!fs.existsSync(src)) { console.error('Arquivo/pasta ausente: ' + it); process.exit(1); }
  fs.cpSync(src, path.join(out, it), {
    recursive: true,
    filter: (file) => !['.gitkeep', '.DS_Store', 'Thumbs.db'].includes(path.basename(file))
  });
}
for (const name of ["assets/audio/sfx/gatling_01.ogg","assets/audio/sfx/gatling_02.ogg","assets/audio/sfx/gatling_03.ogg","assets/audio/sfx/gatling_04.ogg","assets/audio/sfx/cannon_01.ogg","assets/audio/sfx/cannon_02.ogg","assets/audio/sfx/cannon_03.ogg","assets/audio/sfx/cannon_04.ogg","assets/audio/sfx/tesla_01.ogg","assets/audio/sfx/tesla_02.ogg","assets/audio/sfx/tesla_03.ogg","assets/audio/sfx/tesla_04.ogg","assets/audio/sfx/condenser_01.ogg","assets/audio/sfx/condenser_02.ogg","assets/audio/sfx/condenser_03.ogg","assets/audio/sfx/condenser_04.ogg","assets/audio/sfx/beacon_01.ogg","assets/audio/sfx/beacon_02.ogg","assets/audio/sfx/beacon_03.ogg","assets/audio/sfx/beacon_04.ogg","assets/audio/sfx/crawler_move_01.ogg","assets/audio/sfx/crawler_move_02.ogg","assets/audio/sfx/crawler_move_03.ogg","assets/audio/sfx/crawler_move_04.ogg","assets/audio/sfx/crawler_death_01.ogg","assets/audio/sfx/crawler_death_02.ogg","assets/audio/sfx/crawler_death_03.ogg","assets/audio/sfx/crawler_death_04.ogg"]) {
  const file = path.join(out, name);
  if (!fs.existsSync(file) || fs.statSync(file).size < 1000 || fs.readFileSync(file).subarray(0,4).toString() !== 'OggS') throw new Error('SFX inválido: ' + name);
}
// confere se todo css/js referenciado pelo index.html foi copiado
const html = fs.readFileSync(path.join(out, 'index.html'), 'utf8');
const refs = [...html.matchAll(/(?:src|href)="((?:css|js|assets)\/[^"]+)"/g)].map((m) => m[1]);
const missing = refs.filter((r) => !fs.existsSync(path.join(out, r)));
if (missing.length) { console.error('Referências quebradas no index.html: ' + missing.join(', ')); process.exit(1); }
// Verifique referências de CSS, inclusive imagens que não aparecem no HTML.
for (const name of fs.readdirSync(path.join(out, 'css')).filter(n => n.endsWith('.css'))) {
  const css = fs.readFileSync(path.join(out, 'css', name), 'utf8');
  for (const m of css.matchAll(/url\(\s*(['"]?)([^)'"]+)\1\s*\)/g)) {
    const ref = m[2].trim();
    if (/^(?:data:|https?:|\/\/|#)/i.test(ref)) continue;
    const file = path.resolve(out, 'css', ref.split(/[?#]/)[0]);
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) throw new Error('CSS ' + name + ': arquivo ausente ' + ref);
  }
}
for (const name of fs.readdirSync(path.join(out, 'js')).filter(n => n.endsWith('.js'))) {
  execFileSync(process.execPath, ['--check', path.join(out, 'js', name)], {stdio:'inherit'});
}
console.log('Pré-validação: versões, CSS e sintaxe JavaScript OK.');
console.log('www/ pronto: ' + refs.length + ' arquivos referenciados, tudo presente.');

