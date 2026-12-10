#!/bin/sh
# Subsets the app's JetBrains Mono (atelier repo, crates/app/assets/fonts) to Latin plus the
# glyphs the page draws (key hints, arrows, the check mark), as woff2, into src/assets/fonts.
# Run again when the app's fonts change: scripts/subset-fonts.sh ~/atelier/crates/app/assets/fonts
set -eu

src=${1:?usage: scripts/subset-fonts.sh <atelier repo>/crates/app/assets/fonts}
out=$(dirname "$0")/../src/assets/fonts

# Latin as Google Fonts cuts it, then: arrows, ⌘ ⌥ ⌃ ⎋ ⏎, ⇧ ⇥ ↵, ✓ ✗.
unicodes="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,\
U+2000-206F,U+20AC,U+2122,U+2190-2199,U+21B5,U+21E5,U+21E7,U+2212,U+2215,U+2303,U+2318,U+2325,\
U+238B,U+23CE,U+25CF,U+2713,U+2717,U+FEFF,U+FFFD"

for weight in Regular SemiBold; do
  uvx --from 'fonttools[woff]' pyftsubset "$src/JetBrainsMono-$weight.ttf" \
    --unicodes="$unicodes" \
    --no-hinting \
    --flavor=woff2 \
    --output-file="$out/JetBrainsMono-$weight.woff2"
done
cp "$src/OFL.txt" "$out/OFL.txt"
