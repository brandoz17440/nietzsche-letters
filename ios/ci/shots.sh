#!/bin/bash
# Start the app on a simulated iPhone, once for each page, and photograph it.
set -u
cd "$(dirname "$0")/.."; mkdir -p build/shots; ID=io.github.brandoz17440.nietzscheletters
xcrun simctl list devices available | grep iPhone
DEV=$(xcrun simctl list devices available | grep -E "iPhone 17 Pro Max|iPhone 16 Pro Max" | head -1 | grep -oE "[0-9A-F-]{36}")
xcrun simctl boot "$DEV"; xcrun simctl bootstatus "$DEV" -b
xcrun simctl status_bar "$DEV" override --time 9:41 --batteryState charged --batteryLevel 100 --cellularBars 4 --wifiBars 3
xcrun simctl install "$DEV" build/dd/Build/Products/Debug-iphonesimulator/Letters.app || exit 1
shot() { # name, seconds to wait, arguments for the app
  local n=$1 s=$2; shift 2
  xcrun simctl terminate "$DEV" $ID 2>/dev/null; xcrun simctl launch "$DEV" $ID "$@" || exit 1
  sleep "$s"; xcrun simctl io "$DEV" screenshot --type=png "build/shots/$n.png"
}
xcrun simctl launch "$DEV" $ID; sleep 45   # first start: indexing
shot years 25
shot y1889 20 -go y-1889
shot letter 14 -go l-BVN-1881-124
shot letters 14 -go letters
shot places 14 -go places
shot people 14 -go people
shot gleanings 14 -go gleanings
xcrun simctl openurl "$DEV" "nietzscheletters://letter/BVN-1888-1040"; sleep 8; xcrun simctl io "$DEV" screenshot build/shots/link.png
shot widgets 10 -widgets
xcrun simctl ui "$DEV" appearance dark
shot letter-dark 14 -go l-BVN-1881-124
shot widgets-dark 10 -widgets
xcrun simctl spawn "$DEV" log show --last 15m --style compact --predicate 'process == "Letters"' 2>/dev/null | grep -iE "indexed|crash|fatal|exception|webgl|terminat" | head -40 > build/shots/log.txt
ls ~/Library/Logs/DiagnosticReports 2>/dev/null | grep -i letters >> build/shots/log.txt
cat build/shots/log.txt; exit 0
