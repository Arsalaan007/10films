#!/usr/bin/env bash
# Encodes source films into fast-loading web MP4s at 480p and 720p, plus a poster.
#
# 1. Download each film from Vimeo (Download button on the video page) and save it as
#    raw-videos/<vimeoID>.mp4  — e.g. raw-videos/1210167021.mp4  (IDs are in src/data/films.ts)
# 2. Run:  bash scripts/encode-videos.sh
# 3. Rebuild. Any film with files in public/videos is served from your own host;
#    the rest keep playing from Vimeo.
#
# Needs ffmpeg (brew install ffmpeg / apt install ffmpeg).
set -euo pipefail
IN="${1:-raw-videos}"
OUT="public/videos"
mkdir -p "$OUT"

for f in "$IN"/*.mp4 "$IN"/*.mov; do
  [ -e "$f" ] || continue
  id="$(basename "${f%.*}")"
  echo "▶ $id"
  # -movflags +faststart puts the index at the front so playback starts before the file finishes downloading.
  # CRF 28/26 keeps files small; -preset slow trades encode time for smaller files (faster page loads).
  [ -e "$OUT/$id-480.mp4" ] || ffmpeg -loglevel error -y -i "$f" \
    -vf "scale=-2:480:flags=lanczos,fps=25" -c:v libx264 -profile:v high -preset slow -crf 28 \
    -pix_fmt yuv420p -c:a aac -b:a 96k -ac 2 -movflags +faststart "$OUT/$id-480.mp4"
  [ -e "$OUT/$id-720.mp4" ] || ffmpeg -loglevel error -y -i "$f" \
    -vf "scale=-2:720:flags=lanczos" -c:v libx264 -profile:v high -preset slow -crf 26 \
    -pix_fmt yuv420p -c:a aac -b:a 128k -ac 2 -movflags +faststart "$OUT/$id-720.mp4"
  [ -e "$OUT/$id.jpg" ] || ffmpeg -loglevel error -y -ss 2 -i "$f" -frames:v 1 \
    -vf "scale=960:-2" -q:v 4 "$OUT/$id.jpg"
done
echo "Done → $OUT"
ls -lh "$OUT" | tail -n +2
