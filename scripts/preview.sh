#!/bin/sh
# Builds this copy, then serves it in the background with `astro dev`, the way a task's work is
# looked at before it lands: under dev, so the comment tool is there (David, 11 December 2026: "I
# always want it"); the build first, so a page that does not build fails here. `scripts/preview.sh`
# prints the URL, `scripts/preview.sh <app>` also opens it in that Mac app ("Brave Browser"),
# `scripts/preview.sh stop` stops the server. The landing-page board's hooks run it: review starts
# it, done stops it. Each copy has its own server, on the first port from 4321 that nothing listens
# on; starting again rebuilds, and the running server reloads what changed.
set -e

# A hook's shell reads no ~/.zshrc, so Node and pnpm may not be on PATH: take them from nvm, at
# the version .nvmrc pins.
if ! command -v pnpm >/dev/null; then
  NVM_DIR=${NVM_DIR:-$HOME/.nvm}
  export NVM_DIR
  . "$NVM_DIR/nvm.sh"
  nvm use --silent
fi
set -u

if [ "${1:-}" = stop ]; then
  pnpm exec astro dev stop
  exit
fi

pnpm build >&2

state=.astro/dev.json
if ! { [ -f "$state" ] && kill -0 "$(node -p "require('./$state').pid")" 2>/dev/null; }; then
  # Astro's own choice checks IPv6 only, and would share a port another server holds on IPv4.
  port=4321
  while lsof -iTCP:"$port" -sTCP:LISTEN >/dev/null 2>&1; do
    port=$((port + 1))
  done
  pnpm exec astro dev --background --port "$port" >&2
fi
url=$(node -p "require('./$state').url")
echo "$url"
if [ -n "${1:-}" ]; then
  open -a "$1" "$url"
fi
