#!/usr/bin/env bash
set -euo pipefail
export STEAMBOUND_CI_EMULATOR=1
if [[ "${SIGNED:-false}" == true ]]; then
  apks=(dist/STEAMBOUND-v*.apk)
  [[ ${#apks[@]} == 1 && -f "${apks[0]}" ]]
  exec bash tools/emulator-smoke-test.sh "${apks[0]}" dist/baseline/STEAMBOUND-v0.7.0.apk
fi
exec bash tools/emulator-smoke-test.sh dist/STEAMBOUND-Android-debug.apk
