# atelier-site

The landing page for Atelier: one static page, Astro and plain CSS, no client JavaScript.

```sh
nvm use        # Node from .nvmrc
pnpm install   # pnpm from package.json's packageManager (corepack enable pnpm)
pnpm dev       # http://localhost:4321
pnpm check     # types, formatting, build: what CI runs
```

What the page says is [`docs/positioning.md`](docs/positioning.md); how to work here is
[`CLAUDE.md`](CLAUDE.md). The fonts are JetBrains Mono (SIL Open Font License,
`src/assets/fonts/OFL.txt`), subset from the app's own files by `scripts/subset-fonts.sh`.
