#!/bin/sh
set -e
cd "$(dirname "$0")/.."
NAME=$(node -p 'require("./tools/release.config.json").apple.appName')
APP=${1:-dist/apple/$NAME-macOS.xcarchive/Products/Applications/$NAME.app}
OUT=${2:-store/apple/src/mac-window.png}
[ -d "$APP" ] || { echo "No app at $APP. Run tools/apple-archive.sh or pass a built $NAME.app" >&2; exit 1; }
mkdir -p "$(dirname "$OUT")"
pkill -x "$NAME" 2>/dev/null || true
open -n "$APP"
sleep 5
open "$APP"
sleep 2
ID=$(swift - "$NAME" <<'SWIFT'
import CoreGraphics
import Foundation
let name = CommandLine.arguments[1]
let list = CGWindowListCopyWindowInfo([.optionOnScreenOnly], kCGNullWindowID) as! [[String: Any]]
for w in list where (w["kCGWindowOwnerName"] as? String) == name && (w["kCGWindowLayer"] as? Int) == 0 {
    print(w["kCGWindowNumber"] as! Int)
    break
}
SWIFT
)
[ -n "$ID" ] || { echo "$NAME has no window on screen" >&2; exit 1; }
screencapture -x -o -l"$ID" "$OUT"
pkill -x "$NAME" || true
echo "Wrote $OUT"
