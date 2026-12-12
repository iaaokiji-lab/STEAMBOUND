#!/usr/bin/env bash
# Em um dispositivo de teste vazio: bash tools/emulator-smoke-test.sh APK [APK-BASE]
set -euo pipefail


APK=${1:-dist/STEAMBOUND-Android-debug.apk}
BASE_APK=${2:-}
DRIVER_APK=${STEAMBOUND_SMOKE_DRIVER:-dist/STEAMBOUND-smoke-driver.apk}
PKG=com.steambound.game
ACT="$PKG/.MainActivity"
DRIVER=com.steambound.smoke
OUT=${OUT:-emulator-out}
mkdir -p "$OUT"

collect_diagnostics() {
  timeout 15 adb logcat -d > "$OUT/logcat.txt" 2>/dev/null || true
  timeout 15 adb shell dumpsys window > "$OUT/window.txt" 2>/dev/null || true
  for name in 01-menu 02-batalha 03-pausa 04-retorno failure-baseline failure-upgrade failure-debug; do
    if timeout 8 adb shell run-as "$DRIVER" test -s "cache/$name.png" >/dev/null 2>&1; then
      timeout 8 adb exec-out run-as "$DRIVER" cat "cache/$name.png" > "$OUT/$name.png" 2>/dev/null \
        || rm -f "$OUT/$name.png"
    fi
  done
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
current_focus() {
  local windows
  windows=$(timeout 15 adb shell dumpsys window) || return 1
  grep -m1 '^[[:space:]]*mCurrentFocus=' <<< "$windows"
}
game_focused() {
  local focus
  focus=$(current_focus) || return 1
  [[ "$focus" == *"$PKG/"* ]]
}
launch() {
  timeout 45 adb shell am start -W -n "$ACT"
  if [[ "${STEAMBOUND_CI_EMULATOR:-0}" == 1 ]]; then
    local focus attempt
    # Apenas o emulador descartável confirmado no início do script.
    # O Quickstep pode exibir ANR sobre o jogo mesmo após am start retornar OK.
    # Não ignorar ANR do jogo, nem dispensar o teste de controles.
    for attempt in {1..20}; do
      focus=$(current_focus) || focus=''
      if [[ "$focus" == *"Application Not Responding: com.android.launcher3}"* ]]; then
        echo "CI: Quickstep ANR confirmado; recuperando apenas o launcher"
        timeout 15 adb shell dumpsys window > "$OUT/quickstep-before-recovery.txt"
        timeout 15 adb exec-out screencap -p > "$OUT/quickstep-before-recovery.png" || true
        timeout 15 adb shell am force-stop --user 0 com.android.launcher3
        timeout 45 adb shell am start -W -n "$ACT"
        wait_for 20 game_focused || fail 'Quickstep recuperado, mas jogo não recebeu foco'
        sleep 2
        game_focused || fail 'Jogo perdeu foco após recuperação do Quickstep'
        return 0
      fi
      if game_focused; then
        sleep 2
        if game_focused; then return 0; fi
      fi
      sleep 1
    done
    fail 'Jogo não recebeu foco estável no emulador'
  fi
}
instrument() {
  local phase=$1 log="$OUT/instrumentation-$1.txt"
  if ! timeout 240 adb shell am instrument -w -r -e phase "$phase" "$DRIVER/.SmokeDriver" | tee "$log"; then
    fail "instrumentação Android interrompida na fase $phase"
  fi
  grep -Fxq 'INSTRUMENTATION_RESULT: steam_result=PASS' <(tr -d '\r' < "$log") \
    || fail "instrumentação Android reprovada na fase $phase"
}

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


if [[ ! -f "$DRIVER_APK" ]]; then
  bash tools/build-smoke-driver.sh
fi
timeout 90 adb install "$DRIVER_APK"

if [[ -n "$BASE_APK" ]]; then
  timeout 90 adb install "$BASE_APK"
  launch
  instrument baseline
  pass 'partida criada e disponível para continuar no APK de referência'
  # Experimento de persistência: dar tempo ao WebView antes do encerramento.
  adb shell input keyevent KEYCODE_HOME
  sleep 10
  adb shell am force-stop "$PKG"
  timeout 90 adb install -r "$APK"
  pass 'APK assinado instalado por cima do APK de referência'
  launch
  instrument upgrade
  pass 'partida do APK de referência retomada depois da atualização'
else
  timeout 90 adb install "$APK"
  launch
  instrument debug
fi
pass 'paisagem, Voltar, Home e retomada da pausa verificados'

# O candidato tem de executar a ponte nativa e consultar a release real.
update_check_ok() {
  local logs
  logs=$(timeout 15 adb logcat -d -s 'SBUpdates:I') || return 1
  grep -Fq 'check-ok available=' <<< "$logs"
}
# Uma consulta de rede pode falhar antes do fim do teste de ciclo de vida,
# que encerra o aplicativo. Uma nova abertura real permite recuperar uma
# indisponibilidade transitória, sem simular resposta ou ignorar a validação.
if ! wait_for 45 update_check_ok; then
  timeout 15 adb logcat -d -s 'SBUpdates:I' > "$OUT/autoupdate-first.txt" 2>/dev/null || true
  echo "AutoUpdate: primeira consulta não confirmada; diagnóstico:"
  cat "$OUT/autoupdate-first.txt"
  # Só repetir se a ponte realmente tentou consultar o servidor; ausência
  # da ponte ou exceção de JS não deve ser mascarada por novas tentativas.
  grep -Eq 'check-failed' "$OUT/autoupdate-first.txt" || fail 'AutoUpdate: ponte sem resultado nativo'
  delay=$(bash tools/autoupdate-retry-delay.sh "$OUT/autoupdate-first.txt") \
    || fail 'AutoUpdate: restrição da API sem retry seguro dentro do orçamento'
  echo "AutoUpdate: nova abertura do candidato após intervalo de ${delay}s (respeitando a cota da API)"
  sleep "$delay"
  timeout 15 adb shell am force-stop "$PKG"
  launch
  if ! wait_for 65 update_check_ok; then
    timeout 15 adb logcat -d -s 'SBUpdates:I' > "$OUT/autoupdate-retry.txt" 2>/dev/null || true
    cat "$OUT/autoupdate-retry.txt"
    fail 'AutoUpdate: consulta real não confirmada após duas tentativas'
  fi
fi
timeout 15 adb logcat -d -s 'SBUpdates:I' > "$OUT/autoupdate-final.txt" 2>/dev/null || true
pass 'AutoUpdate: ponte nativa e consulta de release real confirmadas'

timeout 15 adb logcat -d -s 'AndroidRuntime:E' 'Capacitor/Console:E' > "$OUT/errors.txt"
if grep -Eq 'Process: com\.steambound\.game,|https://localhost/.*(Uncaught|TypeError|ReferenceError)' "$OUT/errors.txt"; then
  fail 'exceção fatal do app ou erro JavaScript não tratado'
fi
pass 'sem exceção fatal do app no logcat'
