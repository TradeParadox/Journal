#!/usr/bin/env bash
# Installs what the studio needs. Safe to run again.
set -e
python3 -c "import playwright,numpy,PIL,cv2,pypdfium2" 2>/dev/null || pip install -q --break-system-packages playwright numpy pillow opencv-python-headless pypdfium2 || pip install -q playwright numpy pillow opencv-python-headless pypdfium2
command -v ffmpeg >/dev/null || pip install -q --break-system-packages imageio-ffmpeg || pip install -q imageio-ffmpeg
python3 - <<'PY' || python3 -m playwright install --with-deps chromium
from playwright.sync_api import sync_playwright
with sync_playwright() as p: p.chromium.launch().close()
PY
echo "Studio ready"
