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
const ITEMS = ['index.html', 'manifest.json', 'css', 'js', 'assets'];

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
// confere se todo css/js referenciado pelo index.html foi copiado
const html = fs.readFileSync(path.join(out, 'index.html'), 'utf8');
const refs = [...html.matchAll(/(?:src|href)="((?:css|js|assets)\/[^"]+)"/g)].map((m) => m[1]);
const missing = refs.filter((r) => !fs.existsSync(path.join(out, r)));
if (missing.length) { console.error('Referências quebradas no index.html: ' + missing.join(', ')); process.exit(1); }
const menu = ['background','logo','airship-near','airship-mid','airship-far','button-gold','button-dark','button-lit','play','continue','settings','codex','workshop','credits','corner-top','corner-bottom','corner-right'];
for (const name of menu) {
  const file = path.join(out, 'assets', 'menu', name + '.webp');
  if (!fs.existsSync(file) || !fs.statSync(file).size) { console.error('Asset obrigatório ausente: ' + name); process.exit(1); }
}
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
for (const name of menu) {
  const bytes = fs.readFileSync(path.join(out, 'assets/menu', name + '.webp'));
  if (bytes.length < 20 || bytes.toString('ascii', 0, 4) !== 'RIFF' ||
      bytes.toString('ascii', 8, 12) !== 'WEBP' || bytes.readUInt32LE(4) + 8 !== bytes.length) {
    throw new Error('WebP inválido ou truncado: ' + name);
  }
}
for(const name of ['game','hud','victory','defeat']){
  const b=fs.readFileSync(path.join(out,'assets/art',name+'.webp'));
  if(b.length<20||b.toString('ascii',0,4)!=='RIFF'||b.toString('ascii',8,12)!=='WEBP'||b.readUInt32LE(4)+8!==b.length)throw new Error('Arte inválida: '+name);
}
for (const name of fs.readdirSync(path.join(out, 'js')).filter(n => n.endsWith('.js'))) {
  execFileSync(process.execPath, ['--check', path.join(out, 'js', name)], {stdio:'inherit'});
}
console.log('Pré-validação: versões, CSS, WebP e sintaxe JavaScript OK.');
console.log('www/ pronto: ' + refs.length + ' arquivos referenciados, tudo presente.');

 // Candidatos artísticos devem entrar como conjunto; baseline sem folhas mantém fallback.
const sprites = [['gatling',512,1536],['cannon',1024,768],['tesla',1024,768],['enemies',1280,1024]];
const present = sprites.filter(([n])=>fs.existsSync(path.join(out,'assets/sprites',n+'.png')));
if(present.length!==sprites.length) throw new Error('Sprites incompletos: enviar as quatro folhas juntas.');
for(const [name,w,h] of present) {
  const bytes=fs.readFileSync(path.join(out,'assets/sprites',name+'.png'));
  if(bytes.length<33 || bytes.subarray(0,8).toString('hex')!=='89504e470d0a1a0a' ||
     bytes.toString('ascii',12,16)!=='IHDR' || bytes.readUInt32BE(16)!==w ||
     bytes.readUInt32BE(20)!==h || bytes[24]!==8 || bytes[25]!==6) {
    throw new Error('Sprite inválido (PNG RGBA8 e grade normalizada): '+name);
  }
}
console.log(present.length ? '4 folhas normalizadas de sprites presentes (224 células).' : 'Sprites definitivos ausentes: fallback procedural; não é candidato visual completo.');

for (const name of ['skyline','foundry','frame']) {
  const file = fs.readFileSync(path.join(out, 'assets/backgrounds', name + '.webp'));
  if (file.toString('ascii',0,4) !== 'RIFF' || file.toString('ascii',8,12) !== 'WEBP' ||
      file.readUInt32LE(4) + 8 !== file.length) throw new Error('Cenário inválido: ' + name);
}
