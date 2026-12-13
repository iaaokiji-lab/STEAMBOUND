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
// Arte aprovada deve existir localmente, ser WebP e caber no orçamento móvel.
const atlasFiles = ["base","terrain","structures","airship-small","airship-large","balloon","train","cloud"].map(n => path.join(out, 'assets/images/atlas', n + '.webp'));
let atlasBytes = 0;
for (const file of atlasFiles) {
  if (!fs.existsSync(file)) throw new Error('Camada Atlas ausente: ' + file);
  const b = fs.readFileSync(file);
  if (b.length < 1000 || b.subarray(0,4).toString() !== 'RIFF' || b.subarray(8,12).toString() !== 'WEBP') throw new Error('Camada Atlas inválida: ' + file);
  atlasBytes += b.length;
}
if (atlasBytes > 1200000) throw new Error('Atlas excede orçamento de 1,2 MB');
// confere se todo css/js referenciado pelo index.html foi copiado
// Verifica todos os binários regionais contra o manifesto recebido.
const regionalDir = path.join(out,'assets/images/atlas/regional');
const regionalManifest = JSON.parse(fs.readFileSync(path.join(regionalDir,'manifest.json'),'utf8'));
const expectedRegional = ['regional-bg','airship','balloon','signal',...['train','smoke','water'].flatMap(n=>[0,1,2,3].map(i=>n+'-'+i))].map(n=>n+'.webp');
if(Object.keys(regionalManifest).length!==16) throw Error('Manifesto regional incompleto');
for(const name of expectedRegional){ const b=fs.readFileSync(path.join(regionalDir,name)); if(b.subarray(0,4).toString()!=='RIFF'||b.subarray(8,12).toString()!=='WEBP'||require('crypto').createHash('sha256').update(b).digest('hex')!==regionalManifest[name]) throw Error('Asset regional inválido: '+name); }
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

