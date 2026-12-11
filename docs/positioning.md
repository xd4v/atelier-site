# oyez: the landing page's copy

What the page says, section by section, and the calls it waits on before it ships. Only that.

What oyez is, who it is for and not, the positioning statement, the pillars, the voice and its
words, the brand and the story's four feelings live in one place, read first: `positioning.md` at
the root of the atelier repo (`github.com/xd4v/atelier`, on `main`; on this Mac,
`~/atelier/positioning.md`). It cites `decisions.md`'s sections as `§` alone, as this file does.
This file follows it: a line it retires (its §11) comes off the page, and nothing here outruns it.
Items marked **confirm** need David's call before the page ships.

**The product is oyez** (David, 11 December 2026), and the page says it at full volume
(`positioning.md` §8, Volume; `landing-page/site-goes-loud`): the same claims in the same order, in
the brand's type. It was built from the design system's extract (`brand/oyez`) before the studio's
(`brand/studio-brief.md`, Part B), so the studio's changes land as a token pass.

Sections 1 to 6 moved there on 11 December 2026; the numbers below are kept so the references to
§7 to §9 in the page's code still hold.

---

## 7. The page, top to bottom

The page is the loudest surface the brand has: a loud brand around a quiet tool (`positioning.md`
§8). Night ground, bone type; each section opened by a 2 px bone rule and a short label in mono
capitals; every headline in Archivo at its blackest, in capitals, ending with a full stop; every
other word in JetBrains Mono. The box in the nav and the wordmark across the foot. Under each
headline, the product as it is, silent: drawn in HTML at its own size and scaled to fit, its own
mono, hairlines and dots, live where it moves. The page itself cuts, it does not animate. **And it
obeys the app's colour rules:** lime only where an agent is working (the breathing dots in the
hero), blue only where you can act (the download button, the page's only solid blue; inside a
drawing of the app, where the app draws it), coral only for failure. The page itself teaches the
language of the dot before anyone installs.

**The arc: anxiety, relief, confidence, pride.** The page is one story, told in four feelings.
Anxiety: nine tabs, an agent stuck since lunch (the problem). Relief: one dot tells you where
you are needed (the problem's answer, the space). Confidence: you are sure of the work before the
PR exists (the checks, plain files). Pride: a week of finished work, laid out by day (what you
shipped). Every section belongs to one of the four; a section that belongs to none is cut. Each
act opens with its own label (`1 / anxiety` to `4 / pride`) and its title a step louder than a
section's (`positioning.md` §9).

### 1. Hero

- **Headline:** **Never leave an agent waiting.**
- **Sub:** oyez is a native Mac workspace for running coding agents in parallel. Every task gets
  its own terminals, branch and markdown file, and **one dot, everywhere, tells you which agent is
  working and which is waiting on you.** (the last clause in the primary tone)
- **Button (the one solid blue):** Download for Mac, in the nav, beside a text link (How it works)
  and across from the box, as the brand draws a hero. Beside the sub, `brew install --cask oyez`
  with a copy button; under it, quiet: `MACOS · FREE FOR INDIVIDUALS`, then Claude Code, Codex, pi
  and any CLI agent. **confirm** the cask (L0 calls 1 and 2) and the price line (L0 call 3).
- **Visual:** the board, drawn live: three agents breathe lime; one turns blue, asking permission,
  and a macOS banner slides in (`Claude Code needs permission`); ⇧⌘U is pressed, it works again;
  a task slides into review on its own. The status bar reads `2 agents working · 1 waiting on you`
  while one waits. No laptop frame, no gradient.

Headline alternatives, in order of preference: "Run five agents. Miss none." / "See every agent.
Answer the one that needs you."

### 2. The problem

Anxiety, then the turn to relief, in one section (David, 11 December 2026: "working in a
typical terminal with tabs is a pain; we built a board with lights"; it absorbed the dot's own
section). Plain words at the top of the page; keys and how it works come further down.

- **Heading:** Which tab was it?
- **Label:** 1 / anxiety · the problem · 9 tabs; its answer, 2 / relief · the dot · 1 board
- **Body:** Working with tabs in a terminal is taxing. You can run several agents in parallel, but
  nothing tells you which one needs you, so they sit idle more than they should. **Terminals have
  no idea what they are for.**
- **Visual:** a terminal window with nine tabs named only for what runs in them (`zsh`, `claude`,
  `node`, `cargo`), none saying which one waits; the tab in front shows an agent that finished a
  while ago. Restraint: this is the only "before" image.
- **Under it:** You have nine tabs open. One of them has been asking for permission since lunch.
- **Then the answer**, the picture first: the same agents on a board, drawn at the terminal's
  size, each with its light (one working, lime; one waiting on you, blue; one finished, in
  review), the status bar under it. Its caption: The same agents. The one waiting on you is blue.
- **Its heading:** Every agent. One glance.
- **Its body:** Every task is a card, and every agent on it has a light: lime while it works, blue
  when it needs you, on the board and in the sidebar. **You see where you are needed at a
  glance.**

### 3. The dot (Pillar 1)

Merged into 2 (David, 11 December 2026): a section of the dot's five states read as a brief, not
a page. Its point, where you are needed at a glance, is the problem's answer.

### 4. The space (Pillar 2)

- **Heading:** Every task gets its own desk.
- **Label:** the space · task/drag-cards
- **Body:** Open a task and its space opens: terminals in its own worktree, its markdown file
  beside them, the worktree set up as your repo needs. Type `claude`, `codex` or `pi` as you
  always do. **Close the app and everything comes back, agents included.**
- **Visual:** a task's space, drawn: an agent working and one asking permission to run
  `cargo test` at the left, the task file and a source file at the right, the status bar under
  them (`1 agent working · 1 waiting on you`).
- **Under it**, four notes, set as columns under a bone rule, each title in display capitals:
  - **Long commands get their own pane.** A command that runs past 10 seconds pops out with a
    timer, and reads `quiet 1m` when it stops printing. Slow keeps printing. Stuck goes quiet.
  - **Every task gets its own branch.** Technically, its own _worktree_: a copy of each repo it
    touches, ready before your shell starts.
  - **Nothing is lost.** Layout, folders, each agent's session and what each shell showed come
    back. `⇧⌘F` searches what any task's terminals printed, closed ones included.
  - **⌘-click everything.** A file path, a URL, a task's id: whatever a pane prints takes you
    there in one click.

### 5. The checks (Pillar 3)

- **Heading:** Push without the flinch.
- **Label:** 3 / confidence · review → done
- **Body:** Your agent moves its task to review on its own and writes what it did in the task
  file. When it is right, move it on: **the task moves at once, and your board's checks run after
  it**: tests, push, the pull request. One that fails takes the task back, and shows you why.

  The diff shows what changed since you last looked, so each round reads on its own. Select
  lines, press `⌘L`, and your note goes to the agent. No ritual to learn: your board says what
  moving on means.

- **Visual:** the checks lead (Pillar 3's **confirm**), drawn: `on move to done · from board.yml`,
  `cargo test` failed (`6.2s`), `git push` and `gh pr create` not run, the test's output, then
  `Not moved to done: step failed · back in review · send to Claude Code ⌘L`;
  under it, one round later, `✓ cargo test · 41 passed  ✓ git push  ✓ gh pr create`.
  `atelier-review` (the diff) takes the lead once it is where David reviews.
- **Under it:** GitHub stays where your team reviews. oyez is where you decide the work is
  ready to go there.

### 6. Plain files (Foundation A)

- **Heading:** Your board is a folder. Your workflow is a file.
- **Label:** plain files · ~/vault
- **Body:** Every task is a markdown file in git. oyez changes a status by rewriting one line,
  commits on its own and syncs in the background. Read your tasks on GitHub, edit them in vim.
  **Nothing lives in our database, because there isn't one.**
- **Visual:** three files in the page's type: a payments task most developers have lived,
  `stripe-retries.md` (retry a failed Stripe webhook three times; keyed on the event id, so a
  payment is never charged twice); the one-line `git diff` (`-status: review` `+status: done`,
  committed by oyez, 17:52); the `board.yml` in the app's format, its hooks named (`hooks:`
  `on_status:` `done:` `pnpm test`, `git push -u origin HEAD`, `gh pr create --fill`; hooks ran
  on status change; every hook asks before it first runs).
- **Under it:** Beside the board: `template.md`, what a new task looks like and what it asks of
  its agent, and `repos.yml`, how a fresh worktree gets ready. If oyez disappeared tomorrow,
  you would still have every task.

### 7. Your agents (Foundation B)

- **Heading:** Bring your own agent.
- **Label:** your agents · no model of its own
- **Body:** Claude Code, Codex and pi connect in one click. Any other CLI agent reports with one
  line. **Your agents, your subscriptions, your choice.** Switch tomorrow; the board does not
  care.
- **Visual:** the agent names in display capitals across the width, no logos (**confirm** logo
  use, L0 call 6), each `one click · Settings › Agents`, and `any CLI agent`, `one line, below`;
  then the lines `oyez status working | waiting | done`, each beside what it lights (lime on every
  surface; blue, a banner, the Dock badge; quiet). The app's command is `atl` until the rename
  lands in its code (`docs/plans/rename-to-oyez.md` in the atelier repo): pending until then.

### 8. Speed (Foundation C)

- **Heading:** Native, and measured.
- **Label:** speed · rust · gpui · alacritty_terminal
- **Body:** Written in Rust and drawn on the GPU with GPUI, the framework behind Zed. Terminals run
  on `alacritty_terminal`. Three numbers, not adjectives.
- **Visual:** three numbers, set large: `1 ms` a frame, scrolling a board of 1,000 tasks · `3 ms`
  a keystroke, searching 10,000 task files · `2 ms` to open an 8 MB file. Under them: Measured on
  the release build, on [Mac model]. **confirm** each (L0 call 8).

### 9. What oyez is not

- **Heading:** What it doesn't do.
- **Label:** on purpose · 6
- **Body**, a plain list, each line then, quieter, why:
  - It doesn't run agents in the cloud. They run on your Mac, where you can see them.
  - It doesn't start or prompt your agents. You do.
  - It has no AI of its own. No model, no tokens, no bill from us.
  - It doesn't impose a process. Your columns, your hooks, your template.
  - No plugins, no git panel, no browser. A column hook is one line of YAML, and it can run
    anything.
  - It doesn't need an account. Open it and point it at a folder.

### 10. Pricing

- **Heading:** Free for individuals.
- **Label:** pricing · no account
- **Body:** oyez is free for individuals: every feature, with your own git remote for sync.
  **No account, no credit card.**
- **Visual:** one plan, set as a price tag, no card: individuals, `FREE.` in display capitals, every feature in the app, sync through your own git
  remote, any number of boards and agents. Nothing about teams (David, 11 December 2026: nothing
  is said until there is something to say; a paid plan may come with a feature that needs one).
  **confirm** the exact words (L0 call 3).

### 11. FAQ

- **Heading:** Questions people ask.
- **Label:** faq · 6

Short answers, the questions people will actually ask (David, 11 December 2026: the config and
cloud-agent questions are cut; how Connect handles an agent's config belongs to docs, later):

- **How is this different from tmux or a terminal with tabs?** A tab doesn't know what it's for.
  In oyez every terminal belongs to a task, and every task knows whether its agent needs you.
- **Which agents work?** You bring your own agent. Any CLI agent with hooks works; Claude Code,
  Codex and pi connect in one click.
- **Do I have to change how my team reviews?** No. Pull requests stay where your team reads
  them; a column's hook opens them. oyez is where you are sure of the work before the PR
  exists.
- **Where is my data?** In markdown files on your disk, synced through your own git remote. No
  tracking, no telemetry: oyez sends nothing anywhere else.
- **Linux? Windows?** Mac first. Linux later.
- **How do you say oyez?** Oh-YAY. It's the app, the command and the cask: `oyez status`,
  `brew install --cask oyez`. A draft on the page (it replaces "Why a5r?"): **confirm** the
  question, and the cask with the domain (L0 call 1).
- **Is it open source?** Not on the page until L0 call 4 answers it.

### 12. What you shipped (pride)

- **Heading:** Look at what you shipped.
- **Label:** 4 / pride · done · last 7 days · 11 tasks
- **Body:** Every task you finished, a day at a time: when it landed, what it changed, who did
  it. **Not a report for anyone else. Yours.**
- **Visual:** the done timeline (`atelier-done-timeline`), a real week of it: `today · sun 6 dec`,
  the quiet dots down the day's rail, `+210 −34`, the avatars. Nothing on it moves or glows: the
  title is loud, and the work, finished, stays quiet under it.
- Not a pillar: it is not part of the loop, it is what the loop gives you. It sits last, just
  before the close, as the story's last feeling.

### 13. Close

- **Line:** Your agents work. You decide. (David, 11 December 2026; "You sign off" was the
  first brief's Sign off button)
- **Button:** Download for Mac, large, and the install command beside it (the page's only other
  blue).
- **Footer:** the wordmark, `OYEZ.`, across the whole width; under a bone rule, the page's
  sections; GitHub, Changelog, @oyez (pending L0 calls 1 and 4, L9); oyez.sh (pending L0 call 1),
  Made in Saint-Ouen, © 2026. No tagline.

---

## 8. Around the page

- **Title tag:** oyez, a native Mac workspace for running coding agents (`positioning.md` §3, in
  one line)
- **Meta description:** Run Claude Code, Codex and pi side by side. Every task gets its own
  space, and one dot tells you which agent is waiting on you.
- **Favicon:** the bone `O.`, the app icon drawn for 16 px (`brand/oyez`, B2-Applied).
- **Show HN title:** Show HN: oyez, a native Mac workspace for running coding agents in parallel
- **The short post** (launch, social): "I kept losing agents in terminal tabs. One would sit for
  twenty minutes waiting for a permission I never saw. So I built oyez: every task gets its own
  space, and one dot tells you, everywhere, which agent needs you. Native, Rust, plain markdown
  files in git. Free for individuals."
- **The 30-second video** (the hero's loop, if motion is used): the board, three tasks, two dots
  breathing lime. One turns blue; a banner slides in. ⇧⌘U: the space opens on the waiting pane.
  Enter to allow; the dot goes lime. The agent finishes and its card slides into review on its
  own. Cut to the space: the diff since you looked, two lines selected, ⌘L, a note typed into
  the agent's pane. Its next round; the card moves to done, then its checks pass one line at a
  time (`✓ cargo test · 41 passed  ✓ git push  ✓ gh pr create`), the task goes quiet. End on
  the done timeline: the task lands at the top of today, its dot quiet among the week's work.
  No voice-over, no music bed; the app's own sounds, which is to say none.

---

## 9. Before it ships: confirm

1. ~~The name and the domain~~ **Answered (David, 11 December 2026): the name is oyez**, written
   `oyez` as a word and OYEZ at full volume (the atelier repo's `positioning.md` §7 rule 9 and §8).
   The domain is `oyez.sh`, free when checked on 11 December and **to buy** (David; about USD 31
   the first year at Porkbun, 47 after, if it is not premium-priced). The trademark search
   (classes 9 and 42) is a lawyer's, before the launch. Atelier was dropped for its namesakes in
   the category (`atelier.so`, `atelier.dev`, `bipa-app/atelier`) and its taken domains. The page
   says oyez (`landing-page/site-goes-loud`); the address and the cask wait on the domain.
2. Price words: "free for individuals" as a promise or a direction.
3. Download path: the Homebrew cask name, and early access until M6.1 (signing) lands.
4. Each performance number, measured on the release build on a stated Mac.
5. Whether to name competitors anywhere, and each claim about them checked.
6. Agent logos (trademark use) or names in type only. Recommendation: type only.
7. Open source or not, for the FAQ.
8. The in-app diff in real use (Pillar 3): once it is where David reviews before a PR, it leads
   Pillar 3's section and the video; until then, the checks do.
