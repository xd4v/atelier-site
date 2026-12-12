# oyez-site

The landing page for oyez: one static page, Astro and plain CSS, a few small scripts where the
page moves, and Vercel Web Analytics on production.

```sh
nvm use        # Node from .nvmrc
pnpm install   # pnpm from package.json's packageManager (corepack enable pnpm)
pnpm dev       # http://localhost:4321
pnpm check     # types, formatting, build: what CI runs
```

Hosted on Vercel, from `main` only: `main` is production, task branches do not deploy
(`scripts/preview.sh` serves a branch's build locally). The response headers are in
`vercel.json`; the Content-Security-Policy is a `<meta>` Astro writes into each page
(`security.csp` in `astro.config.mjs`).

What the page says is [`docs/positioning.md`](docs/positioning.md), under the oyez repo's
`positioning.md`; how to work here is [`CLAUDE.md`](CLAUDE.md). The fonts are JetBrains Mono (SIL Open Font License,
`src/assets/fonts/OFL.txt`), subset from the app's own files by `scripts/subset-fonts.sh`, and Oyez
Display (SIL Open Font License, `src/assets/fonts/OFL-OyezDisplay.txt`), built in the oyez repo's
`brand/oyez/font`.
