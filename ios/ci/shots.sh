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
xcrun simctl launch "$DEV" $ID; sleep 75   # first start: indexing
# a leading 0; keeps iOS from reading the script as a property list
Y='0;(y=>{const r=document.querySelector("#yRange");r.value=[1850,1851].concat([...Array(36).keys()].map(i=>i+1854)).indexOf(y);r.dispatchEvent(new Event("input",{bubbles:true}))})'
PROBE='JSON.stringify({w:innerWidth,h:innerHeight,top:getComputedStyle(document.querySelector("#top")).paddingTop,gl:Scene.ok,anim:document.documentElement.className,ls:Object.keys(localStorage),secure:isSecureContext})'
shot 1-years 22 -js "$PROBE"
shot 2-year-1888 26 -js "$Y(1888)"
shot 3-line 28 -js "$Y(1882);setTimeout(()=>document.querySelector('#him').click(),5000)"
shot 4-letter 14 -go l-BVN-1881-124
shot 5-places 14 -go places
shot 6-people 14 -go people
shot 7-letters 14 -go letters
shot gleanings 14 -go gleanings
shot year-1889 26 -js "$Y(1889)"
shot beyond 34 -js "$Y(1889);[4,5,6,7].forEach(s=>setTimeout(()=>document.querySelector('#yNext').click(),s*1000))"
shot settings 22 -js "document.querySelector('#bSettings').click()"
shot share 24 -go l-BVN-1881-124 -js "0;[...document.querySelectorAll('.rbar button')].find(b=>b.textContent==='Share').click()"
shot keep 22 -go l-BVN-1881-124 -js "0;[...document.querySelectorAll('.rbar button')].find(b=>b.textContent==='Bookmark').click()"
shot kept 16 -js "JSON.stringify(localStorage)"
shot restored 18 -go l-BVN-1881-124
shot link 18 -link "nietzscheletters://letter/BVN-1888-1040"
shot widgets 10 -widgets
xcrun simctl ui "$DEV" appearance dark
shot dark-letter 14 -go l-BVN-1881-124
shot dark-widgets 10 -widgets
# the reader's items must survive the web view losing its storage
D=$(xcrun simctl get_app_container "$DEV" $ID data); find "$D" -name saved.json -exec cat {} \; > build/shots/saved.txt
xcrun simctl terminate "$DEV" $ID; rm -rf "$D/Library/WebKit"
shot storage-lost 18 -go l-BVN-1881-124
xcrun simctl spawn "$DEV" log show --last 60m --style compact --predicate 'process == "Letters" AND (eventMessage CONTAINS "letters test" OR eventMessage CONTAINS "letters search")' 2>/dev/null | cut -c1-500 | head -80 > build/shots/log.txt
xcrun simctl spawn "$DEV" log show --last 60m --style compact --predicate 'subsystem == "com.apple.corespotlight" AND process == "Letters"' 2>/dev/null | cut -c1-300 | head -30 >> build/shots/log.txt
ls ~/Library/Logs/DiagnosticReports 2>/dev/null | grep -i letters >> build/shots/log.txt
cat build/shots/log.txt; exit 0
