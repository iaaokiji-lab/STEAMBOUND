#!/usr/bin/env bash
set -euo pipefail
root=$(cd "$(dirname "$0")/.." && pwd)
sdk=${ANDROID_HOME:-${ANDROID_SDK_ROOT:?Defina ANDROID_HOME com o SDK do Android}}
build_tools="$sdk/build-tools/34.0.0"
platform="$sdk/platforms/android-34/android.jar"
src="$root/tools/android-smoke"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir -p "$work/classes" "$work/dex" "$root/dist"

"$build_tools/aapt2" link -I "$platform" --manifest "$src/AndroidManifest.xml" -o "$work/unsigned.apk"
javac --release 8 -classpath "$platform" -d "$work/classes" "$src/SmokeDriver.java"
"$build_tools/d8" --min-api 26 --lib "$platform" --output "$work/dex" "$work/classes/com/steambound/smoke/SmokeDriver.class"
(cd "$work/dex" && zip -q "$work/unsigned.apk" classes.dex)
"$build_tools/zipalign" -f 4 "$work/unsigned.apk" "$work/aligned.apk"
keytool -genkeypair -keystore "$work/smoke.p12" -storepass smoke-test -keypass smoke-test \
  -alias smoke -keyalg RSA -keysize 2048 -validity 2 -dname 'CN=STEAMBOUND Smoke Driver' >/dev/null 2>&1
"$build_tools/apksigner" sign --ks "$work/smoke.p12" --ks-pass pass:smoke-test \
  --out "$root/dist/STEAMBOUND-smoke-driver.apk" "$work/aligned.apk"
"$build_tools/apksigner" verify "$root/dist/STEAMBOUND-smoke-driver.apk"
