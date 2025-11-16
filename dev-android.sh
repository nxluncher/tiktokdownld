#!/usr/bin/env bash
set -euo pipefail

APP_NAME="TikTokDownloader"
AVD_NAME="TikTokDownloader_AVD"
SDK_HOME="${ANDROID_HOME:-$HOME/Android/Sdk}"
EMULATOR_BIN="$SDK_HOME/emulator/emulator"

function info(){ echo -e "[INFO] $*"; }
function warn(){ echo -e "[WARN] $*"; }
function err(){ echo -e "[ERROR] $*" >&2; }

if ! command -v adb >/dev/null 2>&1; then
  err "adb not found. Ensure Android SDK platform-tools are installed and ANDROID_HOME exported."
  exit 1
fi

# Start metro if not already
if ! pgrep -f "react-native start" >/dev/null 2>&1; then
  info "Starting Metro bundler in background..."
  (npm run start >/dev/null 2>&1 &) 
  sleep 2
fi

# Check for any connected device/emulator
if adb devices | awk 'NR>1 && $2=="device"' | grep -q device; then
  info "Device/emulator already connected. Skipping launch."
else
  if [ -x "$EMULATOR_BIN" ]; then
    if grep -q kvm /proc/modules 2>/dev/null && [ -e /dev/kvm ]; then
      info "Launching AVD $AVD_NAME with window..."
      "$EMULATOR_BIN" @"$AVD_NAME" >/dev/null 2>&1 &
    else
      warn "KVM acceleration not available. Attempting headless soft-render (may fail)."
      "$EMULATOR_BIN" @"$AVD_NAME" -no-window -gpu swiftshader_indirect >/dev/null 2>&1 & || warn "Emulator launch failed due to missing virtualization. Connect a physical device instead."
    fi
    sleep 5
  else
    warn "Emulator binary not found at $EMULATOR_BIN. Skipping emulator launch."
  fi
fi

# Wait until a device shows up or timeout
ATTEMPTS=20
until adb devices | awk 'NR>1 && $2=="device"' | grep -q device || [ $ATTEMPTS -le 0 ]; do
  sleep 1
  ATTEMPTS=$((ATTEMPTS-1))
  echo -n "."
done
echo ""

if ! adb devices | awk 'NR>1 && $2=="device"' | grep -q device; then
  warn "No device detected. The build will still run; installation will fail."
fi

info "Building and installing $APP_NAME..."
npx react-native run-android || {
  err "react-native run-android failed. If this is a container without KVM, use a physical device or run locally on your machine."
  exit 1
}

info "Done."