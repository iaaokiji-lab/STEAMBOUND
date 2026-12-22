#!/usr/bin/env bash
# O resultado deve pertencer à versão exata do candidato, não ao APK-base.
set -euo pipefail
log=${1:?log}
code=${2:?versionCode}
mode=${3:?ok ou failed}
[[ "$code" =~ ^[0-9]+$ ]] || exit 2
case "$mode" in
  ok) grep -Eq "SBUpdates: check-ok available=(true|false) installed=$code[[:space:]]*$" "$log" ;;
  failed) grep -Eq "SBUpdates: check-failed installed=$code reason=[[:alnum:]_]+[[:space:]]*$" "$log" ;;
  *) exit 2 ;;
esac
