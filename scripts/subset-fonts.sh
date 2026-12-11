#!/bin/sh
# Subsets the app's JetBrains Mono (atelier repo, crates/app/assets/fonts) to Latin plus the
# glyphs the page draws (key hints, arrows, the check mark), as woff2, into src/assets/fonts.
# Run again when the app's fonts change: scripts/subset-fonts.sh ~/atelier/crates/app/assets/fonts
# With a second argument, the variable Archivo from google/fonts (ofl/archivo/Archivo[wdth,wght].ttf,
# its OFL.txt beside it), the face that shouts (atelier repo, positioning.md §8, Type), is cut to
# its blackest: width 100, weight 900, and only what a headline in capitals draws (no lowercase:
# CSS's `uppercase` maps it before the font is asked).
set -eu

src=${1:?usage: scripts/subset-fonts.sh <atelier repo>/crates/app/assets/fonts [<Archivo[wdth,wght].ttf>]}
archivo=${2:-}
out=$(dirname "$0")/../src/assets/fonts

# Latin as Google Fonts cuts it, then: arrows, ⌘ ⌥ ⌃ ⎋ ⏎, ⇧ ⇥ ↵, ✓ ✗.
unicodes="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,\
U+2000-206F,U+20AC,U+2122,U+2190-2199,U+21B5,U+21E5,U+21E7,U+2212,U+2215,U+2303,U+2318,U+2325,\
U+238B,U+23CE,U+25CF,U+2713,U+2717,U+FEFF,U+FFFD"

# Without `calt`, JetBrains Mono's coding ligatures: the product's words as the mockup and a terminal
# draw them, `->` and `==` two characters each. A `font` shorthand resets CSS's own switch for
# them, so it is cut from the file.
for weight in Regular SemiBold; do
  uvx --from 'fonttools[woff]' pyftsubset "$src/JetBrainsMono-$weight.ttf" \
    --unicodes="$unicodes" \
    --layout-features-=calt \
    --no-hinting \
    --flavor=woff2 \
    --output-file="$out/JetBrainsMono-$weight.woff2"
done
cp "$src/OFL.txt" "$out/OFL.txt"

if [ -n "$archivo" ]; then
  tmp=$(mktemp -d)
  uvx --from fonttools fonttools varLib.instancer "$archivo" wdth=100 wght=900 \
    --output "$tmp/Archivo.ttf"
  # Basic Latin without its lowercase, Latin-1's capitals and signs, then quotes and dashes.
  uvx --from 'fonttools[woff]' pyftsubset "$tmp/Archivo.ttf" \
    --unicodes="U+0020-0060,U+007B-007E,U+00A0-00BF,U+00C0-00DE,U+2010-2027,U+20AC,U+2212" \
    --layout-features='kern' \
    --no-hinting \
    --flavor=woff2 \
    --output-file="$out/Archivo-Black.woff2"
  cp "$(dirname "$archivo")/OFL.txt" "$out/OFL-Archivo.txt"
  rm -r "$tmp"
fi
