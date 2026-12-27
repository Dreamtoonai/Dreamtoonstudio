#!/usr/bin/env bash
# new_video.sh <work-folder> <video_name>: put the studio in work-folder (once) and start a new film from the starter
set -euo pipefail
[ $# = 2 ] || { echo "usage: new_video.sh <work-folder> <video_name>"; exit 1; }
S="$(cd "$(dirname "$0")/.." && pwd)/assets/studio"
[[ "$2" =~ ^[a-zA-Z0-9_-]+$ ]] || { echo "use letters, digits, - and _ in the name"; exit 1; }
mkdir -p "$1"
for d in "$S"/*/; do n=$(basename "$d"); [ -e "$1/$n" ] || cp -r "$d" "$1/$n"; done
[ ! -e "$1/$2" ] || { echo "$1/$2 already exists"; exit 1; }
cp -r "$S/starter" "$1/$2"; chmod +x "$1"/*/make.sh
for t in python3 node ffmpeg; do command -v $t >/dev/null || echo "missing: $t"; done
python3 -c 'import numpy,PIL' 2>/dev/null || echo "missing: python packages numpy and Pillow"
(cd "$1/$2" && node -e "require('playwright')" 2>/dev/null) || echo "missing: playwright (npm i playwright && npx playwright install chromium)"
echo "ready: $1/$2"
