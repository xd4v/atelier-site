# atelier-site: project rules

The landing page for Atelier, a fast, native Mac workspace for developers running coding agents.
One static page, built with Astro. The page's spec is [`docs/positioning.md`](docs/positioning.md)
(what it says, in what order, in what voice) and [`docs/brand-brief.md`](docs/brand-brief.md).
The product's spec lives in the atelier repo (`github.com/xd4v/atelier`): its `decisions.md` is
what `§` numbers in the docs refer to, and its `crates/app/src/theme.rs` is where every colour,
size and spacing on this page comes from.

## The page tells the truth about the app

Every claim on the page is true of the app as `decisions.md` on the atelier repo's `main` says.
Check a claim there before writing it; when a line is no longer true, change
`docs/positioning.md` and the page in the same commit. Items marked **confirm** in the doc are
David's calls (`landing-page` board, L0); until made, the page marks them pending.

## Voice and words (`docs/positioning.md` §6)

Rams with a pulse: concrete over clever, numbers over adjectives, short sentences. Humour is dry,
aimed at the situation, one line per section at most. Say what it does not do. Possessive, not
grand: "your board", "your agents". Sentence case for headings; `atelier` and `atl` lowercase
where the product is.

| Use                             | Never                                           |
| ------------------------------- | ----------------------------------------------- |
| task, board, space, pane, agent | workflow, swarm, fleet, teammate, copilot       |
| working, waiting on you, done   | autonomous, agentic, orchestrate                |
| sign off, move it on            | ship 10x faster, supercharge, unleash, seamless |
| plain files, your git           | AI-powered, next-generation, revolutionary      |
| native, fast, measured numbers  | blazing, lightning, magical                     |

## Design: the page looks like the app

Dark ground `#0E0F13`, JetBrains Mono, hairlines, real screenshots. Every value comes from the
tokens (`src/styles/tokens.css`, from L3 on), each named after the app's theme constant it copies;
never hardcode a value in a component. The page obeys the app's colour rules, and teaches them:

- **Lime** only on a working dot (an agent working).
- **Blue** only on the download button: the one solid blue, used once in the hero and once at
  the close, nowhere else.
- **Coral** only for failure.

## Weight and speed

The site sells a fast native app; it must be fast itself.

- **Zero client JavaScript by default.** A component that needs any says why in a comment, and
  the commit says it too.
- **No UI framework, no CSS framework.** Astro components and plain CSS with custom properties.
- **Fonts are self-hosted** (`src/assets/fonts`, subset by `scripts/subset-fonts.sh` from the
  app's own files), never from a font CDN. No third-party scripts. The one measure is Vercel
  Web Analytics (David, 10 December 2026): cookieless, served from the site's own domain, on
  production only, its script the page's only client JavaScript. Nothing else counts visitors.
- **The Content-Security-Policy stays self only.** Astro writes it into each page
  (`security.csp` in `astro.config.mjs`), hashing every inline style and script; the other
  headers are in `vercel.json`. Never add `'unsafe-inline'` or another origin to it.
- **Keep dependencies to a bare minimum.** Take one only for what is genuinely out of reach, and
  say why in the commit that adds it.

## Checks

`pnpm check` runs `astro check` (types, `astro/tsconfigs/strictest`), `prettier --check` and
`astro build`. CI runs it on every push and pull request. Run it before every commit.

## Review and hosting

A task's work is looked at on this Mac, not on Vercel: when the task moves to review, the
board's hook runs `scripts/preview.sh`, which builds the task's copy, serves it in the background
and opens it in David's browser; done stops it. Run it yourself to see the page as built
(`sh scripts/preview.sh`, it prints the URL); `pnpm dev` while working.

Vercel builds `main` only, and `main` is production (`task/*` branches do not deploy:
`vercel.json`). Every build costs build minutes, so push a task's branch when it moves to review,
not after each commit.

## Hard rules

- **No emoji**, anywhere: copy, code, comments, commits, docs. Reach for type, a glyph, a dot,
  a hairline.
- **No em dashes (U+2014)**, anywhere, including chat. Use commas, colons, parentheses, or two
  sentences.
- **No exclamation marks** in the page's copy.
- **Prettier owns formatting**, Markdown included. Run `pnpm format` before every commit; never
  hand-format against it.
- **Never wait silently for more than 60 seconds.** Builds and CI runs that take longer are
  checked in short polls, saying what is running and what was last seen.
- **Do not launch the app.** Screenshots and the video are David's to take; the agent stages
  them and processes the files.
- **Outward-facing steps are David's:** creating repos, connecting Vercel, buying the domain,
  posting the launch. The agent prepares them and says exactly what to click.

## Commits

- Conventional Commits prefixes (`feat:`, `fix:`, `chore:`, `docs:`, `test:`, `refactor:`).
- Never any Claude or Anthropic attribution, in the body, a trailer or a footer.
- A file appears in only one commit of a batch; a commit may hold several files. Each commit
  should build.
- Several sessions may share a working tree: stage by explicit path, never `git add -A` or a
  directory. Run `git status --short` first and account for every path.
