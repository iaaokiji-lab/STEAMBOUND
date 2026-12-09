/* Aplica as configurações do STEAMBOUND ao projeto Android gerado por `npx cap add android`.
   Idempotente: pode ser executado várias vezes. Usa apenas Node (sem dependências). */
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'capacitor.config.json'), 'utf8'));
const androidDir = process.env.ANDROID_DIR ? path.resolve(process.env.ANDROID_DIR) : path.join(root, 'android');
const main = path.join(androidDir, 'app', 'src', 'main');
const log = (m) => console.log('[patch-android] ' + m);
const die = (m) => { console.error('[patch-android] ERRO: ' + m); process.exit(1); };
if (!fs.existsSync(main)) die('projeto Android não encontrado em ' + androidDir + ' (rode `npx cap add android` antes).');

/* 1) AndroidManifest: orientação paisagem (sensor, aceita os dois lados) */
const manifestPath = path.join(main, 'AndroidManifest.xml');
let manifest = fs.readFileSync(manifestPath, 'utf8');
manifest = manifest.replace(/<activity\b[^>]*>/, (tag) => {
  tag = tag.replace(/\s+android:screenOrientation="[^"]*"/, '');
  return tag.replace(/<activity\b/, '<activity\n            android:screenOrientation="sensorLandscape"');
});
if (!/android:screenOrientation="sensorLandscape"/.test(manifest)) die('não consegui aplicar a orientação no AndroidManifest.xml');
if (!manifest.includes('android.permission.REQUEST_INSTALL_PACKAGES')) {
  manifest = manifest.replace('</manifest>', '    <uses-permission android:name="android.permission.REQUEST_INSTALL_PACKAGES" />\n</manifest>');
}
if (!manifest.includes('.MainActivity$UpdateProvider')) {
  manifest = manifest.replace('</application>', '    <provider android:name=".MainActivity$UpdateProvider" android:authorities="${applicationId}.updates" android:exported="false" android:grantUriPermissions="true">\n        <meta-data android:name="android.support.FILE_PROVIDER_PATHS" android:resource="@xml/sb_update_paths" />\n    </provider>\n</application>');
}
fs.writeFileSync(manifestPath, manifest);
const updateXml = path.join(main, 'res', 'xml');
fs.mkdirSync(updateXml, {recursive:true});
fs.writeFileSync(path.join(updateXml, 'sb_update_paths.xml'), '<paths xmlns:android="http://schemas.android.com/apk/res/android"><cache-path name="updates" path="sb-updates/" /></paths>\n');
log('orientação paisagem configurada');

/* 1b) Versão do app (versionName = package.json; versionCode cresce a cada versão, exigido pelo Android para atualizar por cima) */
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
if (!/^(0|[1-9]\d*)\.(0|[1-9]\d?)\.(0|[1-9]\d?)$/.test(pkg.version)) die('use uma versão X.Y.Z sem zeros à esquerda, com Y e Z de 0 a 99');
const [maj, min, pat] = pkg.version.split('.').map(Number);
const code = maj * 10000 + min * 100 + pat;
if (code < 1 || code > 2100000000) die('versionCode fora do intervalo Android: ' + code);
const gradlePath = path.join(androidDir, 'app', 'build.gradle');
if (fs.existsSync(gradlePath)) {
  let gr = fs.readFileSync(gradlePath, 'utf8');
  if (!/versionCode\s+\d+/.test(gr) || !/versionName\s+"[^"]*"/.test(gr)) {
    die('não consegui localizar versionCode e versionName em app/build.gradle');
  }
  gr = gr.replace(/versionCode\s+\d+/, 'versionCode ' + code).replace(/versionName\s+"[^"]*"/, 'versionName "' + pkg.version + '"');
  fs.writeFileSync(gradlePath, gr);
  log('versão ' + pkg.version + ' (versionCode ' + code + ')');
} else die('app/build.gradle não encontrado');

/* 2) Temas: tela cheia e área de entalhe (notch) */
const stylesPath = path.join(main, 'res', 'values', 'styles.xml');
if (fs.existsSync(stylesPath)) {
  let st = fs.readFileSync(stylesPath, 'utf8');
  const items = '        <item name="android:windowLayoutInDisplayCutoutMode">shortEdges</item>\n        <item name="android:windowFullscreen">true</item>\n';
  st = st.replace(/(<style\s+name="AppTheme\.NoActionBar(?:Launch)?"[^>]*>\n)((?:(?!<\/style>)[\s\S])*?<\/style>)/g, (all, open, rest) =>
    rest.includes('windowLayoutInDisplayCutoutMode') ? all : open + items + rest);
  fs.writeFileSync(stylesPath, st);
  log('tema em tela cheia + área de entalhe');
} else log('aviso: styles.xml não encontrado, ajuste de tema ignorado');

/* 3) MainActivity: modo imersivo, tela sempre ligada */
let pkgDir = path.join(main, 'java', ...cfg.appId.split('.'));
const found = (function find(dir) {
  if (!fs.existsSync(dir)) return null;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { const r = find(p); if (r) return r; } else if (e.name === 'MainActivity.java') return p;
  }
  return null;
})(path.join(main, 'java'));
const activityPath = found || path.join(pkgDir, 'MainActivity.java');
fs.mkdirSync(path.dirname(activityPath), { recursive: true });
fs.writeFileSync(activityPath, fs.readFileSync(path.join(root, 'android-overrides', 'MainActivity.java.tpl'), 'utf8').replace('__APP_ID__', cfg.appId));
log('MainActivity: ' + path.relative(androidDir, activityPath));

/* 4) Ícones do app (launcher adaptativo + legados) */
function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d); else fs.copyFileSync(s, d);
  }
}
copyDir(path.join(root, 'android-overrides', 'res'), path.join(main, 'res'));
log('ícones e cores copiados');
log('concluído.');
