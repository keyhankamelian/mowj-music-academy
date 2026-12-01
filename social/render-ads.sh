#!/bin/bash
# Render ads to export/ (4:5 feed) and export/stories/ (9:16).
# Usage: ./render-ads.sh name.html[?f=studio:suffix] ...
#   e.g. ./render-ads.sh 20-ad-gift-music.html "18-ad-starter-package.html?f=studio:-instudio"
cd "$(dirname "$0")"
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
mkdir -p export/stories
for arg in "$@"; do
  spec="${arg%%:*}"
  suffix=""
  case "$arg" in *:*) suffix="${arg##*:}" ;; esac
  file="${spec%%\?*}"
  name="${file%.html}$suffix"
  url="file://$PWD/$spec"
  "$CH" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --window-size=1080,1350 --virtual-time-budget=4000 \
    --screenshot="$PWD/export/$name.png" "$url" 2>/dev/null
  "$CH" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --window-size=1080,1920 --virtual-time-budget=4000 \
    --screenshot="$PWD/export/stories/$name-story.png" "$url#story" 2>/dev/null
  echo "$name"
done
