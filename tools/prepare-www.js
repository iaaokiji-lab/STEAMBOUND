/* Copia somente os arquivos do jogo para www/ (pasta lida pelo Capacitor). Não altera o código do jogo. */
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..'), out = path.join(root, 'www');
const ITEMS = ['index.html', 'manifest.json', 'css', 'js', 'assets'];

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const it of ITEMS) {
  const src = path.join(root, it);
  if (!fs.existsSync(src)) { console.error('Arquivo/pasta ausente: ' + it); process.exit(1); }
  fs.cpSync(src, path.join(out, it), { recursive: true });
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
console.log('www/ pronto: ' + refs.length + ' arquivos referenciados, tudo presente.');
