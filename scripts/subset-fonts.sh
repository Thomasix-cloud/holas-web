#!/usr/bin/env bash
# Vytvoří podmnožiny písem do src/assets/fonts. Vyžaduje Python 3; fonttools nainstaluje do dočasného prostředí.
set -euo pipefail

OUT="$(cd "$(dirname "$0")/.." && pwd)/src/assets/fonts"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
cd "$WORK"

python3 -m venv env
./env/bin/pip install --quiet fonttools brotli

SRC="https://github.com/google/fonts/raw/main/ofl"
curl -fsSL -o Inter.ttf "$SRC/inter/Inter%5Bopsz%2Cwght%5D.ttf"
curl -fsSL -o Baskerville.ttf "$SRC/librebaskerville/LibreBaskerville%5Bwght%5D.ttf"

# Základní latinka, Latin-1, Latin Extended-A (čeština), typografická interpunkce, euro, šipky.
UNICODES="U+0020-007E,U+00A0-00FF,U+0100-017F,U+2009,U+200A,U+2010-2015,U+2018-201E,U+2020-2022,U+2026,U+202F,U+2030,U+2032,U+2033,U+2039,U+203A,U+20AC,U+2116,U+2122,U+2190-2193,U+2197,U+2212"

./env/bin/fonttools varLib.instancer Inter.ttf opsz=14 wght=400:700 -o Inter-inst.ttf
./env/bin/pyftsubset Inter-inst.ttf --unicodes="$UNICODES" \
  --layout-features='kern,liga,calt,ccmp,locl,mark,mkmk,tnum,case' \
  --flavor=woff2 --no-hinting --desubroutinize --output-file="$OUT/inter-var.woff2"

./env/bin/pyftsubset Baskerville.ttf --unicodes="$UNICODES" \
  --layout-features='kern,liga,ccmp,locl,mark,mkmk,case' \
  --flavor=woff2 --no-hinting --output-file=serif.woff2

# Libre Baskerville má vyhrazený název; upravená verze musí nést jiný.
./env/bin/python - "$OUT/holas-serif-var.woff2" <<'PY'
import sys
from fontTools.ttLib import TTFont

font = TTFont("serif.woff2")
names = font["name"]
for record in list(names.names):
    if record.nameID in (1, 3, 4, 6, 16, 17, 21, 22, 25):
        text = record.toUnicode().replace("Libre Baskerville", "Holas Serif").replace("LibreBaskerville", "HolasSerif")
        names.setName(text, record.nameID, record.platformID, record.platEncID, record.langID)
font.flavor = "woff2"
font.save(sys.argv[1])
PY

ls -l "$OUT"/*.woff2
