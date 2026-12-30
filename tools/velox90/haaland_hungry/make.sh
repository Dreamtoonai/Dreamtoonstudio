#!/usr/bin/env bash
# Builds the whole video: out/haaland_hungry.mp4
set -euo pipefail
cd "$(dirname "$0")"
python3 build.py
node render.js
python3 audio.py
ffmpeg -v error -y -framerate 60 -i out/frames/%04d.jpg -i out/audio.wav -af volume=-1.5dB -c:v libx264 -crf 19 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart out/haaland_hungry.mp4
echo "out/haaland_hungry.mp4"
