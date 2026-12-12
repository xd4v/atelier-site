#!/bin/sh
# Subsets the app's JetBrains Mono (oyez repo, crates/app/assets/fonts) to Latin plus the
# glyphs the page draws (key hints, arrows, the check mark), as woff2, into src/assets/fonts.
# Run again when the app's fonts change: scripts/subset-fonts.sh ~/oyez/crates/app/assets/fonts
# The face that shouts, Oyez Display, is built in the oyez repo (brand/oyez/font) and copied as is.
set -eu

src=${1:?usage: scripts/subset-fonts.sh <oyez repo>/crates/app/assets/fonts}
out=$(dirname "$0")/../src/assets/fonts

# Latin as Google Fonts cuts it, then: arrows, ⌘ ⌥ ⌃ ⎋ ⏎ ⌫, ⇧ ⇥ ↵, ▸, ✓ ✗ (the docs' keys and
# menus too).
unicodes="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,\
U+2000-206F,U+20AC,U+2122,U+2190-2199,U+21B5,U+21E5,U+21E7,U+2212,U+2215,U+2303,U+2318,U+2325,\
U+232B,U+238B,U+23CE,U+25B8,U+25CF,U+2713,U+2717,U+FEFF,U+FFFD"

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
