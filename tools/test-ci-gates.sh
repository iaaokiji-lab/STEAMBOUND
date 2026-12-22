#!/usr/bin/env bash
set -euo pipefail
root=$(cd "$(dirname "$0")/.." && pwd)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
log="$tmp/log"
cat > "$log" <<'EOF'
12-22 12:00:00.000 I/SBUpdates: check-ok available=false installed=800
12-22 12:00:01.000 I/SBUpdates: check-ok available=true installed=9340
12-22 12:00:02.000 W/SBUpdates: check-failed installed=934 reason=IOException
EOF
check() { bash "$root/tools/autoupdate-check-result.sh" "$log" "$1" "$2"; }
check 800 ok
check 9340 ok
if check 934 ok; then exit 1; fi
check 934 failed
if check 800 failed; then exit 1; fi
echo 'I/SBUpdates: check-ok available=false installed=934' >> "$log"
check 934 ok
cd "$tmp"
git init -q
git config user.email test@example.invalid
git config user.name Test
mkdir docs
echo one > docs/test.md
git add .
git commit -qm base
base=$(git rev-parse HEAD)
echo two >> docs/test.md
git commit -qam docs
head=$(git rev-parse HEAD)
scope() { bash "$root/tools/ci-scope.sh" "$@"; }
[[ "$(scope "$base" "$head" pull_request refs/pull/1/merge '')" == docs ]]
[[ "$(scope "$base" "$head" push refs/heads/main 'release: v0.9.34')" == full ]]
[[ "$(scope "$base" "$head" push refs/tags/v0.9.34 '')" == full ]]
[[ "$(scope "$base" "$head" workflow_dispatch refs/heads/main '')" == full ]]
[[ "$(scope missing "$head" push refs/heads/main '')" == full ]]
[[ "$(scope "$head" "$head" push refs/heads/main '')" == full ]]
echo code > app.js
git add app.js
git commit -qm mixed
[[ "$(scope "$base" "$(git rev-parse HEAD)" push refs/heads/main '')" == full ]]
echo 'CI gates: isolamento do candidato e classificação documental aprovados.'
