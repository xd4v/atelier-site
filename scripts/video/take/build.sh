#!/bin/sh
# Builds OyezTake.app (main.swift) into ~/Applications, signed ad hoc. macOS keys its Screen
# Recording and Accessibility grants to the build: a new build asks again, so this only builds
# when main.swift changed.
set -eu
here=$(cd "$(dirname "$0")" && pwd)
app="$HOME/Applications/OyezTake.app"
stamp="$app/Contents/Resources/source.sha"
sum=$(shasum -a 256 "$here/main.swift" | cut -d' ' -f1)
if [ -f "$stamp" ] && [ "$(cat "$stamp")" = "$sum" ]; then
  echo "$app is current"
  exit 0
fi
mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources"
swiftc -O -swift-version 5 "$here/main.swift" -o "$app/Contents/MacOS/OyezTake"
cat >"$app/Contents/Info.plist" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleIdentifier</key><string>sh.oyez.take</string>
  <key>CFBundleName</key><string>OyezTake</string>
  <key>CFBundleExecutable</key><string>OyezTake</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>CFBundleShortVersionString</key><string>1.0</string>
  <key>LSUIElement</key><true/>
  <key>NSScreenCaptureUsageDescription</key><string>Records the oyez window for the landing page's video.</string>
</dict>
</plist>
EOF
echo "$sum" >"$stamp"
codesign --force --sign - --identifier sh.oyez.take "$app"
echo "built $app"
