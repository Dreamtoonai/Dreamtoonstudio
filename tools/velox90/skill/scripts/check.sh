#!/usr/bin/env bash
# check.sh <video.mp4>: technical checks, and contact sheets of every half second next to the video
set -euo pipefail
F="$1"; D="$(dirname "$F")"; rm -f "$D"/sheet_*.jpg
ffprobe -v error -count_packets -show_entries stream=codec_name,width,height,r_frame_rate,duration,nb_read_packets -of default=nw=1 "$F"
echo "--- black, frozen or silent stretches (none listed = none found)"
ffmpeg -hide_banner -nostats -i "$F" -vf "blackdetect=d=0.05,freezedetect=n=0.0003:d=0.4" -af "silencedetect=n=-50dB:d=0.4,volumedetect" -f null - 2>&1 | grep -E "black_start|freeze_(start|end)|silence_(start|end)|max_volume" || true
ffmpeg -v error -y -i "$F" -vf "fps=2,scale=270:-1,tile=6x3:padding=4" "$D/sheet_%02d.jpg"
ls "$D"/sheet_*.jpg
