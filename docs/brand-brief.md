# Atelier: brand brief

For the studio making Atelier's identity. What we want from you, what Atelier is, how it should
feel, what is already there, and the few things that cannot move. Everything else is yours.

The longer companion is `positioning.md`: the positioning, the voice, and the landing page
section by section with its copy. Read it for depth; this brief stands on its own.

---

## 1. The ask

A brand identity for Atelier, presented as a deck of **several genuinely different directions**,
each argued, from which we pick one to take to final. We trust your judgement on how many
directions, and on everything this brief leaves open: it leaves most things open on purpose.

Each direction shows:

- **The idea**, in one sentence we could repeat to someone else.
- **A mark and a wordmark**, or a reason for having only one.
- **The app icon**, at 1024 px and in a real macOS Dock beside other apps, and at 32 and 16 px,
  where most icons fall apart. The current icon, "Grille" (section 6), is in the deck too, and it
  is the design to beat: a direction that does not beat it should say so.
- **Type** for the brand and the marketing site (the product's own type is fixed, section 7).
- **A palette** built around the product's four meaning colours (section 7), never instead of
  them.
- **Applied:** the landing page's hero, a GitHub README header, a social card, a favicon, and
  the top of a terminal (`atl --help` is text only: what does the brand look like in 80 columns
  of monospace?).
- **Motion**, if the direction has some: Atelier already has one moving thing, a small dot that
  breathes while an agent works (section 5). How does the brand move, if at all?

---

## 2. Atelier in one paragraph

Atelier is a native Mac app for developers who run several AI coding agents at once (Claude
Code, Codex, and others). Every piece of work is a **task**: a markdown file on a board. Opening a
task opens its **space**, with real terminals where the agents work in plain sight, and its own
copy of the code. One small dot, the same on every screen, says whether each agent is **working**
or **waiting on you**. The line at the bottom of the window, `2 agents working · 1 waiting on you`,
is the product in one sentence. You review the work, your own checks run, and the task moves on.
Everything is plain files in git. Atelier has no AI of its own: it is where you and your agents
work together.

## 3. The insight

> **Agents got fast. Your attention didn't.**

A developer running five agents is no longer limited by how fast code gets written. They are
limited by noticing: which agent finished, which one has been asking permission for twelve
minutes in a tab nobody looked at. An agent waiting on you is doing nothing, and nothing tells
you. Atelier makes that impossible to miss.

The landing page's headline today: **Never leave an agent waiting.**

## 4. The arc: anxiety, relief, confidence, pride

The page, and we hope the brand, is one story in four feelings:

1. **Anxiety.** Nine terminal tabs. One of them has been asking for permission since lunch.
2. **Relief.** One dot, everywhere, tells you where you are needed.
3. **Confidence.** You are sure of the work before anyone else sees it.
4. **Pride.** A week of finished work, laid out by day: the done timeline.

The brand lives mostly in the last three. It should feel like a calm, well-run workshop on a
good day, not like a control room in an emergency.

---

## 5. Character

**The name.** An atelier is the workshop where a master works with many hands. The person is the
master who composes and signs off; the agents are the hands. The name carries the theme so the
product's words do not have to: inside the app it is plain boards, tasks and panes.

**Rams, with a pulse.** Less, but better. Swiss grid, hairlines, restraint, real things shown as
they are. Everything we have made so far draws on Dieter Rams and the Braun objects around him.
The pulse is the one living element: a lime dot that breathes while an agent works.

**Candid.** We borrow PostHog's honesty, not its look: say who it is not for, show the real
product, numbers over adjectives, a dry line about the situation now and then (never about the
user, never about the agents).

**Flattering the user's judgement, never the AI.** Possessive and quiet: "your board", "your
agents", "your atelier". The human is the one who decides.

**Who it is for.** Developers who care how their tools feel: they notice a dropped frame, they
have opinions about fonts, they use Ghostty or Zed, they pay for their own agents. They smell
marketing at a distance and leave. The brand has to earn their respect, not their attention.

**What it is not.** Not an AI product in the hype sense. No sparkles, no gradients glowing purple,
no robots, no neural-net imagery, no "copilot", no "agentic", no "supercharge". Not a cloud
service, not a project tracker for managers. If a direction could be mistaken for any other AI
coding tool launched this year, it has missed.

---

## 6. What exists today (the incumbents)

Attached; none of it is sacred except section 7.

- **The wordmark:** the word `atelier`, lowercase, set in JetBrains Mono. No mark in the UI.
- **The app icon, "Grille"** (`atelier-icon-1024.png`, and its vector masters): a matte dark body
  with a 5 × 5 speaker grille; the top-right hole is a lens, lit lime. The lens is the agent at
  work among the quiet holes, and the grille nods to Rams' Braun speakers. It is drawn for
  small sizes: 3 × 3 holes at 32 pt, 2 × 2 at 16 pt. This is the design to beat. What we are not
  sure of: whether it reads as "a speaker" or "an audio app" before it reads as anything about
  work and agents; whether its gloss belongs with the flat, hairline product.
- **The product itself:** dark first (ground `#0E0F13`), one typeface (JetBrains Mono) at two sizes,
  two weights and two tones, hairlines instead of boxes, nothing filled but the dots. Screenshots
  of every screen are attached; `atelier-type-and-colour` is the visual system on one page. Two
  screens matter most for the brand: `atelier-board-calm` (relief) and `atelier-done-timeline`
  (pride). Some mockups still show `3 to review` in the status bar; it is gone, and the line is
  `2 agents working · 1 waiting on you`.
- **A braille wordmark idea** for text-only places (the terminal, the README): `atelier` in braille
  dots, the dot of the `i` lit lime as the icon's lens is. An idea, not a decision.

---

## 7. What cannot move

Few things, each for a reason.

1. **The four meaning colours.** In the product each colour means one thing, and the whole
   product is built on people learning that language at a glance:

   | Colour | Value     | Means, and only means                                   |
   | ------ | --------- | ------------------------------------------------------- |
   | lime   | `#C9FF3B` | an agent is working                                     |
   | blue   | `#7C9CFF` | you can act (an agent waiting on you, a button, a link) |
   | coral  | `#FF7A6B` | failure, danger, something destructive                  |
   | violet | `#AE88BA` | automation: something your own files run for you        |

   The brand may use them, but only with their meaning: lime where something is working, blue
   where someone can act. Never as decoration, never as a brand colour for its own sake. On the
   landing page, the one blue is the download button and the one lime is a breathing dot. A
   brand that splashes lime everywhere teaches the wrong language before anyone installs.

2. **The product's UI typeface** is JetBrains Mono, bundled, and stays so. The brand and the
   marketing site may use any type you believe in.
3. **Dark first.** The product has no light theme and none is planned. The brand may live on
   light grounds elsewhere (print, a social card) if a direction calls for it.
4. **No emoji**, anywhere, ever. Reach for type, a glyph, a dot, a hairline.
5. **Show the real product.** No fake screens, no laptop frames, no stock photography of people
   pointing at monitors.
6. **The name is Atelier**, lowercase in the wordmark, `atl` for the command line. There are
   namesakes close by (a VS Code tool at `atelier.dev`; an open-source "versioned workspaces for
   humans and AI agents" called atelier; a long-running video game series), and the domain is
   not settled. The identity has to make this Atelier unmistakable on sight, and must not lean
   on a particular domain.

---

## 8. Where it has to work

- The macOS Dock, at every size from 16 to 1024 px, among Apple's own icons and other developer
  tools. The icon does not change with agents' state.
- The landing page (dark, built from the product's own screens; `positioning.md` section 7 has
  every section and its copy).
- GitHub: the README header, the organisation avatar, the social preview card.
- Social: X, Bluesky, Hacker News (where there is no image at all: just the name).
- The terminal: `atl --help`, text only, monospace, 80 columns.
- A 30-second product video without voice-over, ending on the done timeline.

## 9. How we will choose

In order:

1. Does it make the dot, the agent working or waiting on you, more felt?
2. Would a developer who hates marketing respect it?
3. Does it hold at 16 px in the Dock?
4. Does it beat Grille?
5. Will it still feel right in five years, when "AI" is no longer the selling point?

## 10. Attached

- `positioning.md`: positioning, voice, word list, the landing page with copy.
- `screenshots/` and `mockups/`: every screen of the product as designed.
- `crates/app/icon/`: Grille, its masters, its small sizes and its grid.
