/* Ponte de compatibilidade explícita para exportações CommonJS das dependências
   corrigidas. Somente Capacitor CLI 6.2.4. Falha se a origem/versão divergir.
   Não altera o código nativo, os templates, a validação de TAR ou o APK. */
const fs = require('node:fs'), path = require('node:path');
const root = path.resolve(__dirname, '..');
const cli = path.join(root, 'node_modules', '@capacitor', 'cli');
const pkg = JSON.parse(fs.readFileSync(path.join(cli, 'package.json'), 'utf8'));
if (pkg.version !== '6.2.4') throw new Error('CLI diferente de 6.2.4: revisar/remover ponte de compatibilidade.');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8'));
const lock=JSON.parse(fs.readFileSync(path.join(root,'package-lock.json'),'utf8'));
for(const [name,version] of Object.entries({...manifest.dependencies,...manifest.devDependencies,...manifest.overrides})) {
  const relative='node_modules/'+name;
  const installed=JSON.parse(fs.readFileSync(path.join(root,relative,'package.json'),'utf8')).version;
  if(installed!==version || lock.packages[relative]?.version!==version) throw new Error('Dependência divergente: '+name+'. Execute npm ci.');
}
const patches = [
  ['dist/util/template.js','tar','extract'],
  ['dist/tasks/migrate.js','rimraf','sync'],
  ['dist/ios/build.js','rimraf','sync'],
  ['dist/cordova.js','plist','parse']
];
for (const [rel,name,method] of patches) {
  const file = path.join(cli, rel), source = fs.readFileSync(file,'utf8');
  const dependency = require(require.resolve(name,{paths:[path.dirname(file)]}));
  if (typeof dependency[method] !== 'function') throw new Error('Exportação incompatível: '+name+'.'+method);
  const before = 'const '+name+'_1 = tslib_1.__importDefault(require("'+name+'"));';
  const after = 'const '+name+'_1 = { default: require("'+name+'") };';
  if (source.includes(after)) continue;
  if (source.split(before).length !== 2) throw new Error('Fonte da CLI mudou: '+rel);
  fs.writeFileSync(file,source.replace(before,after));
}
console.log('Capacitor CLI 6.2.4: exportações compatíveis.');
