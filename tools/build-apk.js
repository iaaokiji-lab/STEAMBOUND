/* Gera dist/STEAMBOUND-Android-debug.apk de ponta a ponta.
   Requisitos: Node 18+, JDK 17 e Android SDK (ANDROID_HOME) — o Android Studio instala o SDK. Uso: npm run apk */
const fs = require('fs'), path = require('path'), cp = require('child_process'), crypto = require('crypto');
const root = path.resolve(__dirname, '..');
const win = process.platform === 'win32';
const release = process.argv.includes('--release');
const variant = release ? 'release' : 'debug';
const step = (n, m) => console.log('\n=== [' + n + '] ' + m);
const die = (m) => { console.error('\nERRO: ' + m); process.exit(1); };
function run(cmd, args, cwd) {
  const r = cp.spawnSync(cmd, args, { cwd: cwd || root, stdio: 'inherit', shell: win });
  if (r.status !== 0) die('comando falhou: ' + cmd + ' ' + args.join(' '));
}

step('1/7', 'Verificando ferramentas');
const java = cp.spawnSync('java', ['-version'], { encoding: 'utf8', shell: win });
if (java.status !== 0) die('Java (JDK 17) não encontrado. Instale o JDK 17 ou use o Android Studio.');
const jv = /version "(\d+)/.exec((java.stderr || '') + (java.stdout || ''));
if (jv && Number(jv[1]) < 17) die('JDK ' + jv[1] + ' encontrado; o Capacitor 6 exige JDK 17 ou superior.');
if (!process.env.ANDROID_HOME && !process.env.ANDROID_SDK_ROOT) {
  console.warn('AVISO: ANDROID_HOME não definido. Se o Gradle reclamar do SDK, defina-o (ex.: ~/Android/Sdk) ou crie android/local.properties com sdk.dir=...');
}

step('2/7', 'Instalando dependências (npm)');
if (!fs.existsSync(path.join(root, 'node_modules', '@capacitor', 'cli'))) run('npm', ['ci']);

step('3/7', 'Copiando o jogo para www/');
run('node', ['tools/prepare-www.js']);

step('4/7', 'Criando o projeto Android (se ainda não existir)');
if (!fs.existsSync(path.join(root, 'android'))) run('npx', ['cap', 'add', 'android']);

step('5/7', 'Aplicando configurações do STEAMBOUND');
run('node', ['tools/patch-android.js']);

step('6/7', 'Sincronizando www/ com o Android');
run('npx', ['cap', 'sync', 'android']);
run('node', ['tools/patch-android.js']); // o sync pode regravar arquivos; reaplica (idempotente)

step('7/7', 'Compilando o APK ' + variant + ' (Gradle)');
const androidDir = path.join(root, 'android');
run(win ? 'gradlew.bat' : './gradlew', [release ? 'assembleRelease' : 'assembleDebug'], androidDir);

const apk = path.join(androidDir, 'app', 'build', 'outputs', 'apk', variant, release ? 'app-release-unsigned.apk' : 'app-debug.apk');
if (!fs.existsSync(apk)) die('o Gradle terminou, mas o APK não foi encontrado em ' + apk);
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
const dest = path.join(root, 'dist', release ? 'STEAMBOUND-Android-unsigned.apk' : 'STEAMBOUND-Android-debug.apk');
fs.copyFileSync(apk, dest);
const size = (fs.statSync(dest).size / 1048576).toFixed(2);
const sha = crypto.createHash('sha256').update(fs.readFileSync(dest)).digest('hex');
console.log('\nAPK GERADO: ' + dest + '\n  tamanho: ' + size + ' MB\n  sha256:  ' + sha);
