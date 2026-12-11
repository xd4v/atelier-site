# Atelier: the landing page's copy

What the page says, section by section, and the calls it waits on before it ships. Only that.

What Atelier is, who it is for and not, the positioning statement, the pillars, the voice and its
words, the brand and the story's four feelings live in one place, read first: `positioning.md` at
the root of the atelier repo (`github.com/xd4v/atelier`, on `main`; on this Mac,
`~/atelier/positioning.md`). It cites `decisions.md`'s sections as `§` alone, as this file does.
This file follows it: a line it retires (its §11) comes off the page, and nothing here outruns it.
Items marked **confirm** need David's call before the page ships.

**The product is now oyez** (David, 11 December 2026), and its brand is loud outside the product
(`positioning.md` §8, Volume): the page will go loud in `landing-page/site-goes-loud`, after the
studio's design system. Until then this file is the page as built, and says Atelier.

Sections 1 to 6 moved there on 11 December 2026; the numbers below are kept so the references to
§7 to §9 in the page's code still hold. Lines below that it has since retired (the sign-off, five
meanings, checks running first) come off with `landing-page/page-follows-positioning`.

---

## 7. The page, top to bottom

The page should look like the app: dark ground `#0E0F13`, hairlines, the product itself. Its look
is David's mockup, `docs/mockups/atelier-landing.html` (10 December 2026): Archivo for the page's
words, in bone for headlines, and JetBrains Mono for the product's (brand/design-system/05-type.md);
the product drawn in HTML at its own size and scaled to fit, live where it moves. **And it should
obey the app's colour rules:** lime only where an agent is working (the breathing dots in the
hero), blue only where you can act (the download button, the page's only solid blue; inside a
drawing of the app, where the app draws it), coral only for failure. The page itself teaches the
language of the dot before anyone installs.

**The arc: anxiety, relief, confidence, pride.** The page is one story, told in four feelings.
Anxiety: nine tabs, an agent stuck since lunch (the problem). Relief: one dot tells you where
you are needed (the dot, the space). Confidence: you are sure of the work before the PR exists
(the sign-off, plain files). Pride: a week of finished work, laid out by day (what you shipped).
Every section belongs to one of the four; a section that belongs to none is cut.

### 1. Hero

- **Headline:** **Never leave an agent waiting.**
- **Sub:** Atelier is a native Mac workspace for running coding agents in parallel. Every task gets
  its own terminals, branch and markdown file, and **one dot, everywhere, tells you which agent is
  working and which is waiting on you.** (the last clause in the primary tone)
- **Button (the one solid blue):** Download for Mac, and beside it `brew install --cask a5r` with
  a copy button. Under them, quiet: free for solo use · Claude Code, Codex, pi and any CLI agent.
  **confirm** the cask name (L0 calls 1 and 2) and the price line (L0 call 3).
- **Visual:** the board, drawn live: three agents breathe lime; one turns blue, asking permission,
  and a macOS banner slides in (`Claude Code needs permission`); ⇧⌘U is pressed, it works again;
  a task slides into review on its own. The status bar reads `2 agents working · 1 waiting on you`
  while one waits. No laptop frame, no gradient.

Headline alternatives, in order of preference: "Run five agents. Miss none." / "See every agent.
Answer the one that needs you." / "Agents do the work. You sign off."

### 2. The problem

- **Heading:** Agents got fast. Your attention didn't.
- **Label:** the problem · 9 tabs
- **Body:** You started three agents on three tasks. One is done. One has been asking permission
  to run `cargo test` for twelve minutes. You will find out which when you click through every
  tab. **Terminals have no idea what they are for.**
- **Visual:** a terminal window with nine tabs named only for what runs in them (`zsh`, `claude`,
  `node`, `cargo`), one with a blue dot too small to see; the tab in front shows an agent that
  finished a while ago. Restraint: this is the only "before" image.
- **Under it:** You have nine tabs open. One of them has been asking for permission since lunch.

### 3. The dot (Pillar 1)

- **Heading:** One dot. Everywhere.
- **Label:** the dot · 6 px, five meanings
- **Body:** Lime while an agent works. Blue when it is waiting on you. On the sidebar, the board,
  the tab and the status bar, so you always know where you are needed. **⇧⌘U takes you there.**
- **Visual:** the five states (`atelier-task-states`), each its dot drawn large and a line:
  idle (Nothing running. Waiting for you to start it.), working (An agent is on it. It breathes so
  you can leave it alone.), waiting on you (A permission, a question, a finished turn. The only
  one that asks for you.), check failed (Your board's check stopped the move. It shows you why.),
  done (Signed off. It goes quiet.). Under them, the four places it shows, each drawn at the app's
  size: the sidebar, the board (`drag-cards · needs permission`), a tab, even in the background,
  and the status bar, on every screen (`2 working · 1 waiting on you`).
- **Under it:** Away from the window, a macOS banner only when something waits on you. Never for
  working. The Dock badge counts what waits.

### 4. The space (Pillar 2)

- **Heading:** Every task gets its own desk.
- **Label:** the space · task/drag-cards
- **Body:** Open a task and its space opens: terminals in its own worktree, its markdown file
  beside them, the worktree set up as your repo needs. Type `claude`, `codex` or `pi` as you
  always do. **Close the app and everything comes back, agents included.**
- **Visual:** a task's space, drawn: an agent working and one asking permission to run
  `cargo test` at the left, the task file and a source file at the right, the status bar under
  them (`1 agent working · 1 waiting on you`).
- **Under it**, three notes:
  - **Long commands get their own pane.** A command that runs past 10 seconds pops out with a
    timer, and reads `quiet 1m` when it stops printing. Slow keeps printing. Stuck goes quiet.
  - **A worktree per task.** Each repo a task touches gets `task/<id>`, set up by your
    `repos.yml` before your shell starts: dependencies installed, `.env` linked.
  - **Nothing is lost.** Layout, folders, each agent's session and what each shell showed come
    back. `⇧⌘F` searches what any task's terminals printed, closed ones included.

### 5. The sign-off (Pillar 3)

- **Heading:** Be sure before the PR.
- **Label:** the sign-off · review → done
- **Body:** Your agent moves its task to review on its own and writes what it did in the task
  file. When it is right, the task moves on, and **your board's checks run first**: tests, push,
  the pull request. A failing check stops the move and shows you why.

  The diff shows what changed since you last looked, so each round reads on its own. Select
  lines, press `⌘L`, and your note goes to the agent. No ritual to learn: your board says what
  moving on means.

- **Visual:** the checks lead (Pillar 3's **confirm**), drawn: `on move to done · from board.yml`,
  `cargo test` failed (`exit 101 · 6.2s`), `git push` and `gh pr create` not run, the test's
  output, then `Not moved to done: cargo test failed · still in review · send to Claude Code ⌘L`;
  under it, one round later, `✓ cargo test · 41 passed  ✓ git push  ✓ gh pr create`.
  `atelier-review` (the diff) takes the lead once it is where David reviews.
- **Under it:** GitHub stays where your team reviews. Atelier is where you decide the work is
  ready to go there.

### 6. Plain files (Foundation A)

- **Heading:** Your board is a folder. Your workflow is a file.
- **Label:** plain files · ~/vault/atelier
- **Body:** Every task is a markdown file in git. Atelier changes a status by rewriting one line,
  commits on its own and syncs in the background. Read your tasks on GitHub, edit them in vim.
  **Nothing lives in our database, because there isn't one.**
- **Visual:** three files in the page's type: the task file `drag-cards.md`; the one-line
  `git diff` (`-status: review` `+status: done`, committed by Atelier, 17:52); the `board.yml`
  that ran on that move (`done:` `cargo test`, `git push -u origin HEAD`, `gh pr create --fill`;
  every command asks before it first runs).
- **Under it:** Beside the board: `template.md`, what a new task looks like and what it asks of
  its agent, and `repos.yml`, how a fresh worktree gets ready. If Atelier disappeared tomorrow,
  you would still have every task.

### 7. Your agents (Foundation B)

- **Heading:** Bring your own agent.
- **Label:** your agents · no model of its own
- **Body:** Claude Code, Codex and pi connect in one click. Any other CLI agent reports with one
  line. **Your agents, your subscriptions, your choice.** Switch tomorrow; the board does not
  care.
- **Visual:** the agent names in type, no logos (**confirm** logo use, L0 call 6), each `one
click · Settings › Agents`, and `any CLI agent`, `one line, below`; then the lines
  `a5r status working | waiting | done`, each beside what it lights (lime on every surface; blue,
  a banner, the Dock badge; quiet). **confirm** the command's name: the app's is `atl` (L0 call 1).

### 8. Speed (Foundation C)

- **Heading:** Native, and measured.
- **Label:** speed · rust · gpui · alacritty_terminal
- **Body:** Written in Rust and drawn on the GPU with GPUI, the framework behind Zed. Terminals run
  on `alacritty_terminal`. Three numbers, not adjectives.
- **Visual:** three numbers, set large: `1 ms` a frame, scrolling a board of 1,000 tasks · `3 ms`
  a keystroke, searching 10,000 task files · `2 ms` to open an 8 MB file. Under them: Measured on
  the release build, on [Mac model]. **confirm** each (L0 call 8).

### 9. What Atelier is not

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

- **Heading:** Free for one person.
- **Label:** pricing · no account
- **Body:** Atelier is free for solo use, with your own git remote for sync. Teams will pay for a
  hosted relay later. **We will tell you before it exists, not after.** (§15)
- **Visual:** two plans. solo, Free: every feature in the app, sync through your own git remote,
  any number of boards and agents. teams, Later (a dashed frame): a hosted relay for shared
  boards, announced here first, solo stays free. **confirm**: the direction in §15 is not yet a
  promise; agree the exact words (L0 call 3).

### 11. FAQ

- **Heading:** Questions people ask.
- **Label:** faq · 8

Short answers, the questions people will actually ask:

- **How is this different from tmux or a terminal with tabs?** A tab doesn't know what it's for.
  In Atelier every terminal belongs to a task, and every task knows whether its agent needs you.
- **How is it different from background or cloud agents?** Those hand you a result. Atelier
  keeps the work in front of you, so you can steer it mid-run.
- **Which agents work?** Claude Code, Codex and pi connect in one click. Any CLI agent with hooks
  reports with `a5r status`.
- **Does it touch my agent's config?** Only when you click Connect. It backs the file up first, and
  Disconnect gives it back exactly as it was, unless something else changed it since; then only
  Atelier's hooks come out.
- **Do I have to change how my team reviews?** No. Pull requests stay where your team reads
  them; a column's hook opens them. Atelier is where you are sure of the work before the PR
  exists.
- **Where is my data?** In a folder of markdown files on your disk, in your git.
- **Linux? Windows?** Mac first. Linux later, from the same code. **confirm** whether to say
  anything about Windows.
- **Why a5r?** The app is Atelier. a5r is how you type it: an a, five letters, an r. It's the
  address, the command and the cask: `a5r.sh`, `a5r status`, `brew install --cask a5r`. Say it
  however you like; we say atelier. **confirm** with the name (L0 call 1).
- **Is it open source?** Not on the page until L0 call 4 answers it.

### 12. What you shipped (pride)

- **Heading:** Look what you shipped.
- **Label:** done · last 7 days · 11 tasks
- **Body:** Every task you signed off, a day at a time: when it landed, what it changed, who did
  it. **Not a report for anyone else. Yours.**
- **Visual:** the done timeline (`atelier-done-timeline`), a real week of it: `today · sun 6 dec`,
  the quiet dots down the day's rail, `+210 −34`, the avatars. Nothing on it moves or glows: the
  work is finished, and the page goes quiet with it.
- Not a pillar: it is not part of the loop, it is what the loop gives you. It sits last, just
  before the close, as the story's last feeling.

### 13. Close

- **Line:** Your agents work. You sign off.
- **Button:** Download for Mac, and the install command beside it, as in the hero (the page's only
  other blue).
- **Footer, quiet:** the lockup and its tagline, your atelier; `a5r, as in atelier` in braille; the
  page's sections; GitHub, Changelog, @a5r (pending L0 calls 1 and 4, L9); a5r.sh, Made in
  Saint-Ouen, © 2026.

---

## 8. Around the page

- **Title tag:** Atelier: a native Mac workspace for running coding agents
- **Meta description:** Run Claude Code, Codex and pi side by side. Every task gets its own
  space, and one dot tells you which agent is waiting on you.
- **Show HN title:** Show HN: Atelier, a native Mac workspace for running coding agents in
  parallel
- **The short post** (launch, social): "I kept losing agents in terminal tabs. One would sit for
  twenty minutes waiting for a permission I never saw. So I built Atelier: every task gets its
  own space, and one dot tells you, everywhere, which agent needs you. Native, Rust, plain
  markdown files in git. Free for solo use."
- **The 30-second video** (the hero's loop, if motion is used): the board, three tasks, two dots
  breathing lime. One turns blue; a banner slides in. ⇧⌘U: the space opens on the waiting pane.
  Enter to allow; the dot goes lime. The agent finishes and its card slides into review on its
  own. Cut to the space: the diff since you looked, two lines selected, ⌘L, a note typed into
  the agent's pane. Its next round; the card is dragged to done, the checks pass one line at a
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
   the category (`atelier.so`, `atelier.dev`, `bipa-app/atelier`) and its taken domains. Until the
   site's revamp (`landing-page/site-goes-loud`), the page still says Atelier and `a5r`.
2. Price words: "free for solo use" as a promise or a direction.
3. Download path: the Homebrew cask name, and early access until M6.1 (signing) lands.
4. Each performance number, measured on the release build on a stated Mac.
5. Whether to name competitors anywhere, and each claim about them checked.
6. Agent logos (trademark use) or names in type only. Recommendation: type only.
7. Open source or not, for the FAQ.
8. The in-app diff in real use (Pillar 3): once it is where David reviews before a PR, it leads
   the sign-off section and the video; until then, the checks do.
