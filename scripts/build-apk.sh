#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

export JAVA_HOME="${JAVA_HOME:-/usr/lib/jvm/java-21-openjdk}"
export ANDROID_HOME="${ANDROID_HOME:-/opt/android-sdk}"
export ANDROID_SDK_ROOT="$ANDROID_HOME"
export JAVA_TOOL_OPTIONS="${JAVA_TOOL_OPTIONS:-} -Djava.net.preferIPv4Stack=true"

echo "▶ Збірка веб-версії (static export)…"
npm run build

echo "▶ Синхронізація Capacitor…"
npx cap sync android

echo "▶ Збірка APK…"
cd android
./gradlew assembleDebug --no-daemon

APK="$ROOT/app-debug.apk"
cp app/build/outputs/apk/debug/app-debug.apk "$APK"
echo "✅ Готово: $APK"
