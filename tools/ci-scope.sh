#!/usr/bin/env bash
# Apenas Markdown documental explícito pode omitir os gates caros.
# Ausência de diff confiável, tags e despacho manual sempre exigem todos os gates.
set -euo pipefail
base=${1:-}
head=${2:-}
event=${3:-}
ref=${4:-}
subject=${5:-}
full() { echo full; exit 0; }
[[ "$event" == pull_request || "$event" == push ]] || full
[[ "$ref" != refs/tags/* && "$subject" != 'release: v'* ]] || full
[[ "$base" =~ ^[0-9a-f]{40}$ && "$head" =~ ^[0-9a-f]{40}$ ]] || full
git cat-file -e "$base^{commit}" 2>/dev/null || full
git cat-file -e "$head^{commit}" 2>/dev/null || full
tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT
git diff --no-renames --name-only -z "$base" "$head" > "$tmp" || full
[[ -s "$tmp" ]] || full
while IFS= read -r -d '' path; do
  case "$path" in
    docs/*.md|README.md|README-ANDROID.md) ;;
    *) full ;;
  esac
done < "$tmp"
git diff --check "$base" "$head" >&2
echo docs
