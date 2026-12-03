#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

export JAVA_HOME="${JAVA_HOME:-/usr/lib/jvm/java-21-openjdk}"
export ANDROID_HOME="${ANDROID_HOME:-/opt/android-sdk}"
export ANDROID_SDK_ROOT="$ANDROID_HOME"
export JAVA_TOOL_OPTIONS="${JAVA_TOOL_OPTIONS:-} -Djava.net.preferIPv4Stack=true"

BUILD_TOOLS="$ANDROID_HOME/build-tools/35.0.0"
ZIPALIGN="${ZIPALIGN:-/opt/android-tools/zipalign}"
APKSIGNER="${APKSIGNER:-$BUILD_TOOLS/apksigner}"
KEYSTORE="${SMAK_KEYSTORE:-/root/smak-tyzhden-release/smak-upload.jks}"
KEYPASS_FILE="${SMAK_KEYPASS_FILE:-/root/smak-tyzhden-release/password.txt}"

if [ ! -f "$KEYSTORE" ] || [ ! -f "$KEYPASS_FILE" ]; then
  echo "❌ Немає ключа підпису: $KEYSTORE / $KEYPASS_FILE" >&2
  exit 1
fi

VERSION="$(node -p "require('./package.json').version")"

echo "▶ Збірка веб-версії (static export)…"
npm run build

echo "▶ Синхронізація Capacitor…"
npx cap sync android

echo "▶ Збірка release APK…"
(cd android && ./gradlew assembleRelease --no-daemon)

UNSIGNED="$ROOT/android/app/build/outputs/apk/release/app-release-unsigned.apk"
ALIGNED="$ROOT/app-aligned.apk"
APK="$ROOT/smak-tyzhden-$VERSION.apk"

echo "▶ Вирівнювання та підпис…"
"$ZIPALIGN" -f 4 "$UNSIGNED" "$ALIGNED"
PASS="$(tr -d "\r\n" < "$KEYPASS_FILE")"
"$APKSIGNER" sign --ks "$KEYSTORE" --ks-pass "pass:$PASS" --key-pass "pass:$PASS" --v1-signing-enabled true --v2-signing-enabled true --out "$APK" "$ALIGNED"
"$APKSIGNER" verify --print-certs "$APK"
rm -f "$ALIGNED"

echo "✅ Готово: $APK"
