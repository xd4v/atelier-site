# Atelier: positioning and the landing page

What the landing page says, in what order, in what voice, and what it must never claim. Built on
April Dunford's frame (alternatives, what only we have, the value, who it is for, the category),
written so a designer and a copywriter can build the page from it without another meeting.

Every claim here is true of the product as specified in `decisions.md`; the section each comes
from is named, so nothing on the page outruns the app. Items marked **confirm** need David's call
before the page ships.

---

## 1. The one thing

> **Agents got fast. Your attention didn't.**

A developer running three or five coding agents is no longer limited by how fast code gets
written. They are limited by noticing: which agent finished, which one is stuck on a permission
prompt in a tab they have not looked at for ten minutes, which terminal belonged to which task.
An agent waiting on you is doing nothing, and nothing tells you.

Atelier makes that state impossible to miss. One dot, on every surface, says whether a task's
agent is **working** (lime) or **waiting on you** (blue). The line at the bottom of the window,
`2 agents working · 1 waiting on you`, is the product in one sentence.

Everything on the page serves that loop: **an agent works visibly in a task's pane, its dot tells
you everywhere whether it is working or waiting on you, and you sign off.**

---

## 2. The positioning statement

For **developers who run several CLI coding agents at once** (Claude Code, Codex, pi) and lose
track of them across terminal tabs, **Atelier** is a **native Mac workspace for agent work** that
gives every task its own space, terminals, branch and markdown file, and tells you at a glance,
everywhere, which agent is waiting on you. Unlike a terminal with tabs, it knows what each
terminal is _for_; unlike background and cloud agents, the work happens where you can see it and
step in; unlike a task tracker, the board is alive with what the agents are doing right now.

**Category:** _a workspace for running coding agents._ Not "agent orchestration" (it orchestrates
nothing: it never starts or prompts an agent, and what it asks of one is your template's to say, §3), not "AI IDE" (it has no AI and no
editor ambitions), not "terminal" (it is one, but that sells it short).

---

## 3. Who it is for, and who it is not for

**For** (the first thousand users):

- Already uses Claude Code, Codex or pi in the terminal every day, and pays for it themselves.
- Runs two or more agents at once, on separate tasks, and has felt the tab hunt.
- Lives in a terminal, on a Mac, uses git without thinking about it.
- Cares how tools feel: notices a dropped frame, has opinions about fonts, uses Ghostty or Zed.
- Solo, or a small team that shares a repo.

**Not for** (say so on the page; it builds trust with the people it is for):

- Anyone who wants agents to run unseen in the cloud and hand back a pull request.
- Anyone who wants Atelier to pick, start or prompt their agents for them.
- Teams looking for a project tracker with sprints, estimates and reports.
- Windows users, for now. Linux later (§13).

---

## 4. What they use today, and why it falls short

| Today                                                    | What it gets right                    | Where it breaks                                                                                                 |
| -------------------------------------------------------- | ------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Terminal tabs and splits (iTerm, Ghostty, tmux)          | Fast, familiar, the agent is visible  | A tab has no purpose, no status and no memory. Finding the agent that waits means clicking through all of them. |
| Agent-aware terminals (cmux)                             | Notifications when an agent needs you | Still tabs: the work has no shape beyond the window.                                                            |
| Background and cloud agents                              | Many runs at once, nothing to watch   | You cannot see the work or steer it mid-run; you meet it as a finished diff.                                    |
| A task tracker beside the terminal (Linear, a TODO file) | The work has a shape                  | Dead: it does not know an agent is working, waiting or done. Two places to keep in sync.                        |
| Kanban tools for agents                                  | Tasks with agents attached            | Usually web-based or background-first; tasks live in their database, not your files.                            |

**confirm** before naming any product on the public page: check each claim against its current
version. The recommendation is to name none above the fold and answer comparisons in the FAQ.

---

## 5. What only Atelier has (the attributes) and what each is worth (the value)

Each pillar is one sentence a user would remember (CLAUDE.md, "one sentence per concept"), then
the proof.

### Pillar 1. Know which agent needs you, without looking for it.

_The dot._ One 6 px dot, five meanings, the same on the sidebar, the board, a tab and the status
bar: idle, working (lime, breathing), waiting on you (blue), check failed (coral), done (§7).

- `2 agents working · 1 waiting on you` at the bottom of every screen; a click goes to the one
  waiting longest.
- ⇧⌘U jumps to the next agent waiting on you, its pane focused, from anywhere.
- Away from the window, a macOS banner only when something waits on you: a permission, a
  question, a finished turn. Never for working. The Dock badge counts what waits.
- A waiting agent in a background tab still shows blue on its tab.

**Worth:** no agent sits idle because you did not notice. The page should make this feel like
relief, not a feature list.

### Pillar 2. Every task gets its own space, and agents work in it where you can see them.

_The task is the unit of work, not the tab_ (§1). Opening a task opens its space: terminal panes,
its markdown file, a worktree on `task/<id>` for each repo it touches (§5), set up as your
`repos.yml` says before your shell starts: dependencies installed, `.env` linked, and the ignored
files the copy still lacks named (§5).

- Agents run in real terminal panes. You type `claude`, `codex` or `pi` and use them exactly as
  you do today. Atelier never starts or prompts one (§3).
- A long command an agent runs pops into its own pane after 10 seconds, with a timer, and goes
  `quiet 1m` when it stops printing: slow keeps printing, stuck goes quiet (§6).
- Close the app, come back: the layout, the folders, each agent's session and what each shell
  showed return, the agent waiting on you (§6). ⇧⌘F finds what any task's terminals printed,
  closed spaces included.

**Worth:** five tasks in flight feel like five desks, not one desk with fifty tabs. Context lives
in the task, not in your head.

### Pillar 3. Be sure of the work before the PR exists.

_Building blocks, not a process_ (§9). Atelier imposes no review ritual. It puts what you need
to judge the work in the task's space, and your board decides what moving on means.

- The agent keeps its task's status true: `ongoing` when it starts, `review` with its summary
  written into the task file's `## Implementation`, `done` when you say so. You never drag a card
  to keep the board honest. The default template asks this, and the template is yours (§3, §10).
- A diff pane that shows only what changed **since you looked**: mark a file viewed, and the
  agent's next round shows alone. Agents work in rounds, so you review rounds, not the whole
  branch again (§9).
- Select lines and press ⌘L: your note goes to the agent's pane with the file and lines. Review
  is talking to the agent, not filing comments.
- Your board's own checks (`cargo test`, `git push`, `gh pr create`) run when the task moves, one
  line each: `✓ cargo test · 41 passed`. A failure stops the move and opens the output beside
  the agent, one ⌘L from being sent to it (§9, §11).

**Worth:** the pull request your team reads is one you already trust. GitHub stays where your
team reviews; Atelier is where you decide the work is ready to go there.

**confirm** (dogfooding): David still reviews in GitHub's PR diff, which reads clearer to him
today. Until the in-app diff is where he reviews, the page leads this pillar with the agent
keeping the board true and the checks stopping a bad move, and presents the diff as the pass
before the PR, never as a replacement for GitHub's. If GitHub's still reads clearer after real
use, that is a fix for the diff, not for the copy.

### Foundation A. Your board, and the way you work, are files in git.

A board is a folder; a task is a `.md` file with a few lines of frontmatter (§3, §4). Atelier
changes a status by rewriting one line. It commits and syncs on its own, and says nothing while
all is well (§12).

How your team works lives beside the tasks, in three more files, each opened from ⇧⌘P:

- `board.yml`: what runs when a task lands in a column, one line of YAML each (tests, push,
  `gh pr create`, a deploy, a message to your chat), and how its space is laid out (§9, §11).
- `template.md`: what a new task looks like, and what it asks of its agent (§3).
- `repos.yml`: how a task's fresh worktree gets ready before your shell starts (§5).

Every hook and setup command asks before it first runs, until you trust it; one that changes, or
arrives with a pull, asks again (§9, §5). The loop is Atelier's; the rest is your hooks (§11).

**Worth:** no lock-in, no account, no database. Read it on GitHub, edit it in vim, grep it, diff
it. If Atelier disappeared tomorrow you would still have every task. And Atelier bends to the
way your team already works, not the other way round.

### Foundation B. Works with the agents you already pay for.

Claude Code, Codex and pi connect in one click from Settings › Agents (their hooks, merged into
their config, backed up first, and taken out again on Disconnect). Any other CLI agent reports with one line,
`atl status working | waiting | done`. Agents also get Atelier's MCP tools and the `atl` CLI to
manage tasks and run commands in visible panes (§10).

**Worth:** bring your own agent, your own model, your own subscription. Switch agents tomorrow;
the board does not care.

### Foundation C. Fast, because it is native.

Rust, drawn on the GPU with GPUI (Zed's UI framework), terminals on `alacritty_terminal` (§13).
Measured, not claimed:

- a 1,000-task board scrolls at about 1 ms a frame (§6 Board);
- searching 10,000 task files: 124 ms to open, under 3 ms a keystroke (§6 Search);
- an 8 MB file opens in about 2 ms (§6 Space).

**Worth:** it never makes you wait, so it never gets called slow. **confirm** each number on the
release build before it goes on the page.

---

## 6. The voice

**Rams with a pulse.** The product is a craft studio: less, but better (§2). The page borrows
PostHog's candour (say who it is not for, show the real product, explain how we make money, have
a sense of humour about the problem) and keeps Atelier's restraint (no exclamation marks, no
hype, no mascots).

### Rules

1. **Concrete over clever.** Name the thing: `waiting on you`, ⇧⌘U, `cargo test · 41 passed`.
   The product's own words are the best copy we have.
2. **Numbers over adjectives.** "1 ms a frame", not "blazing fast".
3. **Short sentences. Then a shorter one.**
4. **Humour is dry and aimed at the situation**, never at the user, never at agents. One line
   per section at most. ("You have nine terminal tabs open. One of them has been asking for
   permission since lunch.")
5. **Say what it does not do.** It is the fastest way to be believed.
6. **Possessive, not grand:** "your board", "your agents", "your atelier" (§2). The user is the
   one who signs off; the copy flatters their judgement, never the AI.
7. **Lowercase where the product is lowercase:** `atelier` the logotype, `atl` the CLI. Sentence
   case for headings.
8. **No emoji, no em dashes, no exclamation marks.** (Project rule, and good taste.)

### Words

| Use                             | Never                                           |
| ------------------------------- | ----------------------------------------------- |
| task, board, space, pane, agent | workflow, swarm, fleet, teammate, copilot       |
| working, waiting on you, done   | autonomous, agentic, orchestrate                |
| sign off, move it on            | ship 10x faster, supercharge, unleash, seamless |
| plain files, your git           | AI-powered, next-generation, revolutionary      |
| native, fast, measured numbers  | blazing, lightning, magical                     |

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

1. The name and the domain. Checked 9 December 2026: `atelier.sh`, `atelier.dev`, `atelier.app`,
   `getatelier.com` and `useatelier.com` are all registered, `atelier.dev` to a VS Code tool "where
   your thinking is grounded in your codebase"; `bipa-app/atelier` (crates `atelier-sdk`,
   `atelier-ws`) is "versioned workspaces for humans and AI agents", pre-alpha, with MCP and an
   `atelier` CLI. The `atelier` crate, npm package and GitHub user are taken; the `atelier` cask
   and the `atelier-sh` GitHub name are free. The trademark search (classes 9 and 42) is a
   lawyer's, before the brand work starts.
2. Price words: "free for solo use" as a promise or a direction.
3. Download path: the Homebrew cask name, and early access until M6.1 (signing) lands.
4. Each performance number, measured on the release build on a stated Mac.
5. Whether to name competitors anywhere, and each claim about them checked.
6. Agent logos (trademark use) or names in type only. Recommendation: type only.
7. Open source or not, for the FAQ.
8. The in-app diff in real use (Pillar 3): once it is where David reviews before a PR, it leads
   the sign-off section and the video; until then, the checks do.
