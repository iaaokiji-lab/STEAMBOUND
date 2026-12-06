#!/usr/bin/env bash
# Teste de fumaça REAL via adb (emulador ou celular com depuração USB): instala o APK e confere a integração
# com o runtime real do Capacitor lendo o logcat (marcadores "[STEAMBOUND]" gerados por js/native.js).
# Uso: bash tools/emulator-smoke-test.sh dist/STEAMBOUND-Android-debug.apk
set -u
# grep -q encerra a leitura ao encontrar o marcador. O produtor pode receber SIGPIPE.
# Use o status do filtro final nas verificações de presença.
APK="${1:-dist/STEAMBOUND-Android-debug.apk}"
PKG=com.steambound.game; ACT="$PKG/.MainActivity"; OUT="${OUT:-emulator-out}"
mkdir -p "$OUT"; PASS=0; FAIL=0
# Preserve diagnósticos mesmo quando o teste for interrompido.
trap 'adb logcat -d > "$OUT/logcat.txt" 2>/dev/null || true' EXIT
wait_for() {
  local seconds="$1"; shift
  local end=$((SECONDS + seconds))
  until "$@"; do
    if (( SECONDS >= end )); then return 1; fi
    sleep 1
  done
}
native_ready() { logs | grep -q '\[STEAMBOUND\] native-init platform=android app-plugin=ok'; }
boot_ready() { [ "$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = 1 ]; }

check() { if eval "$2"; then echo "PASS $1"; PASS=$((PASS+1)); else echo "FAIL $1"; FAIL=$((FAIL+1)); fi; }
logs()    { adb logcat -d 2>/dev/null; }
shot()    { adb exec-out screencap -p > "$OUT/$1.png" 2>/dev/null || true; }
resumed() { adb shell dumpsys activity activities 2>/dev/null | grep -E "mResumedActivity|topResumedActivity|ResumedActivity" | grep -q "$PKG"; }
key()     { adb shell input keyevent "$1"; sleep "${2:-1.5}"; }
launch()  { adb shell am start -n "$ACT" >/dev/null 2>&1; sleep "${1:-6}"; }
# toca no elemento com o texto dado (a WebView expõe o DOM na árvore de acessibilidade)
tap_text() {
  for i in 1 2 3 4 5 6; do
    rm -f "$OUT/ui.xml"
    adb shell rm -f /sdcard/ui.xml >/dev/null 2>&1
    adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1 && adb pull /sdcard/ui.xml "$OUT/ui.xml" >/dev/null 2>&1 || { sleep 1; continue; }
    xy=$(python3 - "$1" "$OUT/ui.xml" <<'PY'
import re, sys, xml.etree.ElementTree as ET
t = sys.argv[1].lower()
try: root = ET.parse(sys.argv[2]).getroot()
except Exception: sys.exit(1)
for n in root.iter('node'):
    txt = ((n.get('text') or '') + ' ' + (n.get('content-desc') or '')).lower()
    if t in txt and n.get('enabled') != 'false' and n.get('clickable') == 'true':
        m = re.findall(r'\d+', n.get('bounds') or '')
        if len(m) == 4:
            x1, y1, x2, y2 = map(int, m); print((x1 + x2) // 2, (y1 + y2) // 2); sys.exit(0)
sys.exit(1)
PY
) && { adb shell input tap $xy; sleep 1.3; return 0; }
    sleep 1.5
  done
  return 1
}
png_landscape() { python3 - "$1" <<'PY'
import struct, sys
d = open(sys.argv[1], 'rb').read(24); w, h = struct.unpack('>II', d[16:24]); sys.exit(0 if w > h else 1)
PY
}

echo "== Preparando =="; timeout 90 adb wait-for-device || exit 1
wait_for 90 boot_ready || { echo "FAIL Android não terminou de iniciar"; exit 1; }
adb shell input keyevent 82 >/dev/null 2>&1
adb shell settings put global window_animation_scale 0 >/dev/null 2>&1 || true
if adb shell pm path "$PKG" | grep -q '^package:'; then
  if [ "${STEAMBOUND_ALLOW_RESET:-0}" != 1 ]; then
    echo "FAIL Instalação existente preservada. Use um emulador de teste vazio."
    exit 1
  fi
  adb uninstall "$PKG" > "$OUT/uninstall.txt" 2>&1 || { cat "$OUT/uninstall.txt"; exit 1; }
fi
check "APK instala" "adb install -r '$APK' >'$OUT/install.txt' 2>&1"
if [ "$FAIL" -ne 0 ]; then cat "$OUT/install.txt"; exit 1; fi
adb logcat -c; launch 1
check "runtime nativo pronto em até 45s" "wait_for 45 native_ready"
shot 01-menu

echo "== Integração com o Capacitor real =="
check "app abriu e está em primeiro plano" resumed
check "tela em paisagem" "png_landscape '$OUT/01-menu.png'"
check "native.js detectou a plataforma nativa e o plugin App" "logs | grep -q '\[STEAMBOUND\] native-init platform=android app-plugin=ok'"
check "listener backButton registrado" "logs | grep -q '\[STEAMBOUND\] listener backButton=ok'"
check "listener appStateChange registrado" "logs | grep -q '\[STEAMBOUND\] listener appStateChange=ok'"

echo "== Botão Voltar (tecla real do Android) =="
key KEYCODE_BACK; check "Voltar no menu só avisa; app continua aberto" "logs | grep -q '\[STEAMBOUND\] back=warn' && resumed"
sleep 2.3
# Recover the foreground for independent tests if the menu Back assertion failed.
if ! resumed; then launch 3; wait_for 45 native_ready || true; fi
check "tocar em Jogar" "tap_text 'Jogar'"; tap_text 'Pular' >/dev/null; check "iniciar a defesa" "tap_text 'Iniciar Defesa'"
sleep 3; shot 02-batalha
check "partida iniciou" "logs | grep -q '\[STEAMBOUND\] run-start'"
key KEYCODE_BACK; check "Voltar na batalha PAUSA e não fecha" "logs | grep -q '\[STEAMBOUND\] back=pause' && resumed"; shot 03-pausa

echo "== Ciclo de vida (Home e retorno) =="
key KEYCODE_HOME 2; check "app foi para segundo plano" "! resumed"
check "app avisou segundo plano (appStateChange inativo)" "logs | grep -q '\[STEAMBOUND\] app-state active=false'"
launch 4; shot 04-retorno
check "app voltou ao primeiro plano" resumed
check "app avisou retorno (appStateChange ativo)" "logs | grep -q '\[STEAMBOUND\] app-state active=true'"

echo "== Sair pelo menu (duplo Voltar) =="
key KEYCODE_BACK; key KEYCODE_BACK   # pausado -> menu
sleep 2.3; key KEYCODE_BACK 0.5; key KEYCODE_BACK 2.5
check "duplo Voltar no menu fecha o app" "logs | grep -q '\[STEAMBOUND\] back=exit' && ! resumed"

echo "== Erros =="
logs > "$OUT/logcat.txt"
check "sem exceção fatal / erro JS não tratado" "! grep -E 'FATAL EXCEPTION|Uncaught|TypeError|ReferenceError' '$OUT/logcat.txt' | grep -v -i 'chromium.*favicon' | grep -q ."

echo; echo "RESULTADO: $PASS aprovados, $FAIL reprovados  (capturas e logcat em $OUT/)" | tee "$OUT/resultado.txt"
[ "$FAIL" -eq 0 ]
