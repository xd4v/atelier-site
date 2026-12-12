# oyez-site: project rules

The site of oyez, a fast, native Mac workspace for developers running coding agents: the landing
page, and the docs under `/docs`. Static pages, built with Astro.

**Read first:** `positioning.md` at the root of the oyez repo (`github.com/xd4v/oyez`, on
`main`; on this Mac, `~/oyez/positioning.md`). It is the one place for what oyez is, who it is
for, the pillars, the voice and its words, the brand, and the lines the product left behind
(its Retired section). This repo's [`docs/positioning.md`](docs/positioning.md) is only the
page's own copy, section by section, and follows it. The product's spec is the oyez repo's
`decisions.md` (what `§` numbers in the docs refer to); its `brand/oyez/` is the brand's design
system, and its `crates/app/src/theme.rs` is where every colour and size in a drawing of the app
comes from.

## The page tells the truth about the app

Every claim on the page is true of the app as `decisions.md` on the oyez repo's `main` says,
and said as its `positioning.md` says it. Check a claim there before writing it; never write a
line its Retired section lists. When a line is no longer true, change `docs/positioning.md` and
the page in the same commit. What the product says changes in the oyez repo's
`positioning.md` first (a decision there changes it in the same commit); then a task on the
`landing-page` board brings the page along. Items marked **confirm** in the doc are
David's calls (`landing-page` board, L0); until made, the page marks them pending.

## The docs

The docs (`/docs`, `src/content/docs/`, one Markdown file a page) are held to the same truth, the
product's every surface an agent or a developer can use: a product change that changes what a
page says changes the page, in a task on the `landing-page` board, as the landing page does.

- **Reference pages come from the product, never retyped.** `node scripts/reference.mjs` builds
  `oyez` in the oyez repo (`~/oyez`, on `main`) and asks it, in a scratch vault with a clean
  environment: the MCP server's instructions, `tools/list` and real answers and errors, `oyez
help`, and the keymap (`crates/app/src/keymap.rs`). It writes `src/content/reference/oyez.json`,
  committed, so a change in the product shows here as a diff. Vercel builds without the oyez repo:
  the build reads the snapshot, never the repo. A doc asks for a table with a line of its own
  (`<!-- reference: mcp-tools -->`, `src/docs/reference.ts`). Run it again when the product's
  tools, commands or keys change.
- **Every page has a title and a description** (checked as the site builds, `src/content.config.ts`):
  the description is the page's answer in a sentence or two, shown under its title, and its
  meta description, card and line in `llms.txt`. The body goes on from it.
- **Answer first, questions as headings** ("How do I give an agent access to oyez?"), facts said
  plainly (names, commands, numbers), so a model quoting one paragraph quotes something true.
- **A title is set in Oyez Display capitals, without the landing page's full stop** (David, 12
  December 2026), so it never holds the name: `oyez` is lowercase wherever it is a word. Questions
  (h2) are in the face's sentence case and may.
- **What a page says is also text:** each page is at its address plus `.md`, all of them in
  `/llms-full.txt`, each with its line in `/llms.txt`; the sitemap, `robots.txt` (the answer
  engines welcome by name) and the search's index are made from the same Markdown.
- The look is `docs/mockups/docs-b-masthead.html`, the direction David picked (12 December 2026):
  the calm side of the brand, made to be read long.

## Voice and words

The oyez repo's `positioning.md` §7 (the rules, the words to use and never, the lines we use)
and §11 (the lines retired). Not copied here, so it cannot go stale: read it there.

## Design: a loud brand, a quiet tool

The page is the brand at full volume around the product, silent (the oyez repo's
`positioning.md` §8, Volume). The look is the brand's design system, `brand/oyez/` in the oyez
repo: its `volume.md` ("Building the website (loud)"), its boards and the HTML they were made from
(`creative-work/`, read for exact values, never run). Where they differ, `positioning.md` and
`brand/oyez/boards/README.md` win. The studio's system (`brand/studio-brief.md`, Part B) refines it
when it lands. David's mockup, [`docs/mockups/oyez-landing.html`](docs/mockups/oyez-landing.html),
is the look it replaced; its drawings of the product still hold.

- **Two faces.** Oyez Display (`--font-display`: the brand's own, Archivo made monoline with the
  wordmark's O Y E Z and round dots, built in the oyez repo's `brand/oyez/font`), in capitals,
  tracking -4.5%, for anything said out loud: a headline, a column's title, a number. JetBrains Mono
  for every other word, the body included. Headlines end with a full stop, and an apostrophe in
  one, or in a statement, is the typographer's (’, the face's round full stop with a tail), never
  the straight one (David, 12 December 2026). Its one exception,
  sparing (David, 11 December 2026: "just one maybe two use, to make it pop"): a statement in
  sentence case under a section's words (`.statement`), two on the page at most, in Oyez Display's
  lowercase (David, 12 December 2026: Archivo's made monoline, o and c the ring), at -2%.
- **The name** is `oyez`, lowercase, wherever it is a word, at the start of a sentence too.
  `OYEZ.` only as the box and the wordmark (`Mark.astro`), drawn from the masters' outlines,
  never typed.
- **Night ground, bone type.** Each section opens with a bone rule, then its title, one size for
  every section; no label over it (David, 11 December 2026: "Drop the section names"). The title
  and its words on the left, the product on the right from the top, where it fits; under them
  where it needs the width. Square corners outside.
- **One filled shape** outside: the box and the one blue button. Nothing else is filled, but
  for the close's bone band (David, 12 December 2026), the page's one bright moment.
- **Cheekier than the rules say** (David, 12 December 2026: "the street version of PostHog"):
  the lines kept on the page go a step past `positioning.md` §7 rule 4 (one dry line a section,
  never at the agents); the oyez repo's `positioning.md` follows (`oyez/voice-goes-street`).
- **It cuts, it does not animate.** The page has no motion of its own; what moves is the product,
  in its drawings and the hero's loop (a working dot breathing, the app recorded as it runs).
- **The product is drawn as it is, silent:** in HTML at its own size, scaled to fit (`Drawn`), in
  its own mono, hairlines, dots and radii, no capitals, no logo inside a drawing of the app.

Every colour, family and type size comes from the tokens (`src/styles/tokens.css`): the brand's,
named as `brand/oyez/tokens.css` names them, and the product's, each named after the app's theme
constant it copies. The page obeys the app's colour rules, and teaches them:

- **Lime** only on a working dot (an agent working).
- **Blue** only on the download button: the one solid blue, used once in the hero (its nav) and
  once at the close. Inside a drawing of the app, blue is where the app draws it.
- **Coral** only for failure.

## Weight and speed

The site sells a fast native app; it must be fast itself.

- **Client JavaScript only where the product moves** (the hero's loop), for the copy buttons,
  and for the docs' search (⌘K, `src/docs/search.ts`, on the docs' pages only: a fuzzy search
  needs the words typed, and there is no server; its index is the site's own
  `/docs/search.json`). A component that needs any says why in a comment, and the commit says it
  too. The page reads complete without it (the docs' search link goes to the list of every page),
  and it never shifts the layout: what scripts change is drawn first on the server, and moves are
  transforms.
- **No UI framework, no CSS framework.** Astro components and plain CSS with custom properties.
- **Fonts are self-hosted** (`src/assets/fonts`: Oyez Display copied as the oyez repo builds it,
  and JetBrains Mono subset by `scripts/subset-fonts.sh` from the app's own files), never from a
  font CDN. No
  third-party scripts. The one measure is Vercel Web Analytics (David, 10 December 2026): cookieless, served from the site's own domain, on
  production only. Nothing else counts visitors.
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

## Comments on the page

Under `pnpm dev`, David leaves notes on the page's elements (C, then a click: `Feedback.astro`).
The mockups take notes too: `pnpm dev` serves `docs/mockups/` at `/mockups/` (an index, then each
mockup with the tool put in, reloaded as its file changes; the file on disk stays as drawn). Open
a mockup for him there, not from Finder. The notes are in `feedback/comments.json`, each with its
page (`/` or `/mockups/<file>`), its section, a CSS path, the element's words and its thread. When he says he has commented: read the file, act on each note, then answer each on
its thread, what changed or what you need from him:

```sh
curl -s -X POST localhost:<port>/__feedback/reply -H 'content-type: application/json' \
  -d '{"id":"<note id>","by":"agent","text":"<answer>"}'
```

Never resolve a note: resolving is his, from the page. A proposal drawn for him to judge in place
carries `class="draft" data-draft="<what it is>"` (red, from the Layout) until he keeps it.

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
- **The agent records the app for the page** (David, 12 December 2026: "I don't want to do it,
  you can do it"): screenshots and the video are the agent's to stage, take and process, in a
  second oyez with a home of its own and the dummy vault (`docs/video/`), never David's vaults
  or windows. Launching the app is for that alone.
- **Outward-facing steps are David's:** creating repos, connecting Vercel, buying the domain,
  posting the launch. The agent prepares them and says exactly what to click.

## Commits

- Conventional Commits prefixes (`feat:`, `fix:`, `chore:`, `docs:`, `test:`, `refactor:`).
- Never any Claude or Anthropic attribution, in the body, a trailer or a footer.
- A file appears in only one commit of a batch; a commit may hold several files. Each commit
  should build.
- Several sessions may share a working tree: stage by explicit path, never `git add -A` or a
  directory. Run `git status --short` first and account for every path.
