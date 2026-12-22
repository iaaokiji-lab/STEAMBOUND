#!/usr/bin/env bash
# Calcula espera limitada a partir do diagnóstico real da API, sem nova consulta.
set -euo pipefail
log=${1:?log obrigatório}
now=${2:-$(date +%s)}
[[ "$now" =~ ^[0-9]{10}$ ]] || { echo 'Relógio inválido' >&2; exit 1; }
line=$(grep -E 'SBUpdates: http-status=[0-9]{3} host=api\.github\.com ' "$log" | tail -n1 || true)
delay=30
if [[ -n "$line" ]]; then
  # Erros de cliente permanentes não justificam repetir a consulta.
  if [[ "$line" =~ http-status=4[0-9]{2}\  && "$line" != *'http-status=403 '* && "$line" != *'http-status=429 '* && "$line" != *'http-status=408 '* ]]; then
    echo 'HTTP de cliente sem retry seguro' >&2
    exit 1
  fi
  if [[ "$line" == *'http-status=429 '* && ! "$line" =~ retry-after=[0-9]{1,5}([[:space:]]|$) ]]; then delay=60; fi
  if [[ "$line" =~ retry-after=([0-9]{1,5})([[:space:]]|$) ]]; then
    seconds=$((10#${BASH_REMATCH[1]} + 5))
    (( seconds <= delay )) || delay=$seconds
  fi
  if [[ "$line" == *' remaining=0 '* ]]; then
    if [[ ! "$line" =~ reset=([0-9]{10})([[:space:]]|$) ]]; then
      echo 'Cota esgotada sem horário de renovação válido' >&2
      exit 1
    fi
    reset=${BASH_REMATCH[1]}
    seconds=$((10#$reset - 10#$now + 10))
    (( seconds <= delay )) || delay=$seconds
  elif [[ "$line" == *'http-status=403 '* && ! "$line" =~ retry-after=[0-9]{1,5}([[:space:]]|$) ]]; then
    echo 'HTTP 403 sem evidência de limite renovável' >&2
    exit 1
  fi
fi
if (( delay > 900 )); then
  echo "Renovação exige ${delay}s; excede orçamento de 900s. Não repetir antes do reset." >&2
  exit 1
fi
printf '%s\n' "$delay"
