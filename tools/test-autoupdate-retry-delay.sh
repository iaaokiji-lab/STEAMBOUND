#!/usr/bin/env bash
set -euo pipefail
tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT
helper=tools/autoupdate-retry-delay.sh
now=1797047565
printf '%s\n' 'SBUpdates: http-status=403 host=api.github.com remaining=0 reset=1797047882 retry-after=unknown' > "$tmp"
[[ "$(bash "$helper" "$tmp" "$now")" == 327 ]]
[[ "$(bash "$helper" "$tmp" 1797048000)" == 30 ]]
printf '%s\n' 'SBUpdates: http-status=429 host=api.github.com remaining=0 reset=1797047882 retry-after=600' > "$tmp"
[[ "$(bash "$helper" "$tmp" "$now")" == 605 ]]
printf '%s\n' 'SBUpdates: http-status=403 host=api.github.com remaining=0 reset=1797051000 retry-after=unknown' > "$tmp"
if bash "$helper" "$tmp" "$now"; then echo 'Cota longa deveria bloquear retry' >&2; exit 1; fi
printf '%s\n' 'SBUpdates: http-status=403 host=api.github.com remaining=0 reset=unknown retry-after=unknown' > "$tmp"
if bash "$helper" "$tmp" "$now"; then echo 'Reset ausente deveria bloquear retry' >&2; exit 1; fi
printf '%s\n' 'SBUpdates: http-status=403 host=api.github.com remaining=42 reset=1797047882 retry-after=unknown' > "$tmp"
if bash "$helper" "$tmp" "$now"; then echo '403 não classificado deveria bloquear retry' >&2; exit 1; fi
printf '%s\n' 'SBUpdates: check-failed IOException' > "$tmp"
[[ "$(bash "$helper" "$tmp" "$now")" == 30 ]]
printf '%s\n' 'SBUpdates: http-status=429 host=api.github.com remaining=42 reset=unknown retry-after=unknown' > "$tmp"
[[ "$(bash "$helper" "$tmp" "$now")" == 60 ]]
printf '%s\n' 'SBUpdates: http-status=404 host=api.github.com remaining=42 reset=unknown retry-after=unknown' > "$tmp"
if bash "$helper" "$tmp" "$now"; then echo '404 não deveria repetir' >&2; exit 1; fi
printf '%s\n' 'SBUpdates: http-status=503 host=api.github.com remaining=unknown reset=unknown retry-after=120' > "$tmp"
[[ "$(bash "$helper" "$tmp" "$now")" == 125 ]]
echo 'AutoUpdate: backoff e limites verificados'
