#!/usr/bin/env bash
# Em um dispositivo de teste vazio: bash tools/emulator-smoke-test.sh APK [APK-BASE]
set -euo pipefail

APK=${1:-dist/STEAMBOUND-Android-debug.apk}
BASE_APK=${2:-}
PKG=com.steambound.game
ACT="$PKG/.MainActivity"
OUT=${OUT:-emulator-out}
mkdir -p "$OUT"
collect_diagnostics() {
  local status=$?
  timeout 15 adb logcat -d > "$OUT/logcat.txt" 2>/dev/null || true
  timeout 15 adb shell dumpsys window > "$OUT/window.txt" 2>/dev/null || true
  if (( status != 0 )); then
    timeout 15 adb exec-out screencap -p > "$OUT/failure.png" 2>/dev/null || true
  fi
}
trap collect_diagnostics EXIT

fail() { echo "FAIL $*" | tee -a "$OUT/resultado.txt"; exit 1; }
pass() { echo "PASS $*" | tee -a "$OUT/resultado.txt"; }
wait_for() {
  local seconds=$1 end
  shift
  end=$((SECONDS + seconds))
  until "$@"; do
    if (( SECONDS >= end )); then return 1; fi
    sleep 1
  done
}
boot_ready() { [[ "$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" == 1 ]]; }
focused() { timeout 10 adb shell dumpsys window | awk -v pkg="$PKG/" '/mCurrentFocus=/ && index($0, pkg) {found=1} END {exit !found}'; }
background() { ! focused; }
stopped() {
  local activities
  activities=$(timeout 10 adb shell dumpsys activity activities) || return 1
  [[ "$activities" != *"$ACT"* && "$activities" != *"$PKG/$PKG.MainActivity"* ]]
}
launch() { adb shell am start -W -n "$ACT"; }
key() { adb shell input keyevent "$1"; }
shot() { adb exec-out screencap -p > "$OUT/$1.png"; }

find_accessible() {
  local label=$1
  timeout 10 adb shell rm -f /sdcard/steambound-test.xml || return 1
  timeout 15 adb shell uiautomator dump /sdcard/steambound-test.xml >/dev/null 2>&1 || return 1
  timeout 10 adb pull /sdcard/steambound-test.xml "$OUT/ui.xml" >/dev/null 2>&1 || return 1
  python3 - "$OUT/ui.xml" "$PKG" "$label" <<'PY'
import re
import sys
import xml.etree.ElementTree as ET

filename, package, label = sys.argv[1:]
needle = label.casefold()
for node in ET.parse(filename).iter("node"):
    if node.get("package") != package:
        continue
    names = [node.get("text", "").strip().casefold(), node.get("content-desc", "").strip().casefold()]
    matches = node.get("resource-id") == label[1:] if label.startswith("#") else needle in names
    if not matches or node.get("enabled") != "true":
        continue
    bounds = re.findall(r"\d+", node.get("bounds", ""))
    if len(bounds) == 4:
        left, top, right, bottom = map(int, bounds)
        if right > left and bottom > top:
            print((left + right) // 2, (top + bottom) // 2)
            sys.exit(0)
sys.exit(1)
PY
}
find_control() {
  local selector=$1 label=$2
  focused || return 1
  if find_accessible "$selector"; then return 0; fi
  command -v tesseract >/dev/null || return 1
  timeout 10 adb exec-out screencap -p > "$OUT/current.png" || return 1
  if screen_text "$OUT/current.png" 11 "$label" || screen_text "$OUT/current.png" 3 "$label"; then return 0; fi
  command -v convert >/dev/null || return 1
  timeout 10 convert "$OUT/current.png" -colorspace Gray -threshold 52% -negate -type Grayscale -depth 8 "$OUT/contrast.png" || return 1
  screen_text "$OUT/contrast.png" 11 "$label"
}
screen_text() {
  timeout 10 tesseract "$1" stdout -l eng --psm "$2" tsv 2>/dev/null > "$OUT/ocr.tsv" || return 1
  python3 tools/find-screen-text.py "$OUT/ocr.tsv" "$3"
}
tap() {
  local xy x y
  xy=$(wait_for 50 find_control "$1" "$2") || fail "controle ausente: $2"
  read -r x y <<< "$xy"
  adb shell input tap "$x" "$y"
}
see() { wait_for 50 find_control "$1" "$2" >/dev/null || fail "tela esperada: $2"; }

: > "$OUT/resultado.txt"
timeout 90 adb wait-for-device
wait_for 90 boot_ready || fail 'Android não terminou de iniciar'
adb shell input keyevent 82
if [[ "${STEAMBOUND_CI_EMULATOR:-0}" == 1 ]]; then
  # O aviso do System UI é uma janela separada e captura Voltar e os toques.
  adb shell getprop ro.kernel.qemu | tr -d '\r' | grep -Fx 1 >/dev/null || fail 'esperado emulador descartável'
  adb shell settings put secure immersive_mode_confirmations confirmed
fi
if adb shell pm path "$PKG" | grep '^package:' >/dev/null; then
  fail 'instalação existente preservada. Use um dispositivo de teste vazio'
fi

if [[ -n "$BASE_APK" ]]; then
  adb install "$BASE_APK"
  launch
  wait_for 25 focused || fail 'versão inicial sem foco'
  tap '#btn-play' 'Jogar'
  tap '#story-skip' 'Pular'
  tap '#brief-start' 'Iniciar Defesa'
  see '#btn-wave' 'Iniciar Onda'
  key KEYCODE_BACK
  see '#pause-resume' 'Continuar'
  tap '#pause-menu' 'Voltar ao menu'
  see '#btn-continue' 'Continuar'
  adb shell am force-stop "$PKG"
  adb install -r "$APK"
  pass 'APK assinado instalado por cima do APK de referência'
else
  adb install "$APK"
  pass 'APK instalado'
fi

adb logcat -c
launch
wait_for 25 focused || fail 'jogo sem foco após abrir'
see '#btn-play' 'Jogar'
shot 01-menu
python3 - "$OUT/01-menu.png" <<'PY'
import struct
import sys

with open(sys.argv[1], 'rb') as screenshot:
    width, height = struct.unpack('>II', screenshot.read(24)[16:24])
if width <= height:
    raise SystemExit("FAIL jogo não abriu em paisagem")
PY
pass 'menu acessível em paisagem'

if [[ -z "$BASE_APK" ]]; then
  timeout 10 adb logcat -d -s 'Capacitor/Console:I' > "$OUT/capacitor.txt"
  grep -Fq 'listener backButton=ok' "$OUT/capacitor.txt" || fail 'listener Voltar indisponível'
  grep -Fq 'listener appStateChange=ok' "$OUT/capacitor.txt" || fail 'listener de ciclo de vida indisponível'
  pass 'listeners nativos de Voltar e ciclo de vida registrados'
fi

if [[ -n "$BASE_APK" ]]; then
  tap '#btn-continue' 'Continuar'
  pass 'atualização preservou a partida salva'
else
  tap '#btn-play' 'Jogar'
  tap '#story-skip' 'Pular'
  tap '#brief-start' 'Iniciar Defesa'
fi
see '#btn-wave' 'Iniciar Onda'
shot 02-batalha
key KEYCODE_BACK
see '#pause-resume' 'Continuar'
shot 03-pausa
pass 'Voltar na batalha pausa'
tap '#pause-resume' 'Continuar'
see '#btn-wave' 'Iniciar Onda'
key KEYCODE_HOME
wait_for 20 background || fail 'Home não colocou o app em segundo plano'
sleep 2
launch
wait_for 25 focused || fail 'app sem foco após retorno'
see '#pause-resume' 'Continuar'
shot 04-retorno
pass 'Home pausa a partida e a pausa permanece após retornar'

tap '#pause-menu' 'Voltar ao menu'
see '#btn-play' 'Jogar'
key KEYCODE_BACK
sleep 0.5
focused || fail 'primeiro Voltar fechou o menu'
sleep 2.2
# Executar ambas as teclas no mesmo shell evita a latência de duas sessões ADB.
adb shell 'input keyevent KEYCODE_BACK; input keyevent KEYCODE_BACK'
wait_for 20 stopped || fail 'duplo Voltar não encerrou a Activity'
pass 'um Voltar mantém o menu e dois encerram a Activity'
adb logcat -d -s 'AndroidRuntime:E' 'Capacitor/Console:E' > "$OUT/errors.txt"
if grep -Eq 'Process: com\.steambound\.game,|https://localhost/.*(Uncaught|TypeError|ReferenceError)' "$OUT/errors.txt"; then
  fail 'exceção fatal do app ou erro JavaScript não tratado'
fi
pass 'sem exceção fatal do app no logcat'
