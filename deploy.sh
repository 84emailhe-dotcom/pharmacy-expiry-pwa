#!/bin/sh
# pharmacy-expiry-pwa(작업본) → 이 저장소(GitHub Pages 배포본) 동기화
#
#   ./deploy.sh "커밋 메시지"
#
# 원본: ../pharmacy-expiry-pwa
# 제외: supabase_schema.sql (약국 PIN이 들어 있어 공개 저장소에 올리지 않는다), README.md(이 저장소용으로 따로 씀)
set -e
cd "$(dirname "$0")"
SRC=../pharmacy-expiry-pwa
MSG=${1:-"PWA update $(date '+%Y-%m-%d %H:%M')"}

for f in index.html manifest.json sw.js config.js; do
  cp "$SRC/$f" .
done
rm -rf icons && cp -r "$SRC/icons" .
touch .nojekyll

git add -A
if git diff --cached --quiet; then
  echo "바뀐 파일이 없습니다."
  exit 0
fi
git commit -m "$MSG"
git push origin main
echo "푸시 완료 — 1~2분 뒤 https://84emailhe-dotcom.github.io/pharmacy-expiry-pwa/ 에 반영됩니다."
