#!/usr/bin/env bash
# Captures real homepage previews into public/projects/ (needs internet; first run downloads Chromium).
set -e
mkdir -p public/projects
npx playwright@1.49.1 install chromium
shot() { npx playwright@1.49.1 screenshot --viewport-size=1440,900 --wait-for-timeout=4000 "$1" "public/projects/$2.png"; }
shot https://aajil.sa buildnw
shot https://mybrokercloud.com mybrokercloud
shot https://quantibly.com quantibly
# convert PNG -> JPG (smaller) if ImageMagick is installed, otherwise rename the paths in src/data.ts to .png
command -v convert >/dev/null && for f in buildnw mybrokercloud quantibly; do convert "public/projects/$f.png" -quality 82 "public/projects/$f.jpg" && rm "public/projects/$f.png"; done
