#!/usr/bin/env bash
# Assembles the skill folder from this repository: pack.sh <output-folder>
set -euo pipefail
cd "$(dirname "$0")"; O="$1/football-cartoon-shorts"; rm -rf "$O"; mkdir -p "$O/assets/studio"
cp -r SKILL.md references scripts "$O/"
for d in starter top5_strikers ball_came_back one_match lift_2026 toon_airport; do (cd .. && tar -c --exclude=out "$d") | tar -x -C "$O/assets/studio"; done
