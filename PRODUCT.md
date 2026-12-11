# Product

<!-- impeccable:product-schema 1 -->

Drawn from the oyez repo's `positioning.md` (`~/oyez`, `github.com/xd4v/oyez`, 11 December 2026), which wins where
they differ, and `decisions.md` for what the product does. This file is the Impeccable skill's
summary of them for reviewing the landing page; when `positioning.md` changes, this follows.

## Platform

web

## Users

Developers who run several CLI coding agents at once and lose track of them:

- Use Claude Code, Codex or pi in the terminal every day, and pay for it themselves.
- Run two or more agents at once on separate tasks, and have felt the tab hunt: which terminal is
  waiting, which one finished, which belonged to which task.
- Live in a terminal on a Mac; use git without thinking about it.
- Care how tools feel (Ghostty, Zed, Linear), notice a dropped frame, and leave at the first
  marketing adjective.
- Work alone or in a small team sharing a repo.

Not for, and the page says so: people who want agents running unseen in the cloud, anyone who
wants the tool to start or prompt their agents, teams after a tracker with sprints and reports,
Windows users (Linux later).

The page's visitor arrives from a launch post, Hacker News or a colleague's screenshot, already
running agents, and decides in a minute whether this is for them.

## Product Purpose

oyez is a native Mac workspace for running coding agents. Every task gets its own space
(terminals, a git worktree per repo, its markdown file), and one dot, on every surface, says
whether a task's agent is working (lime) or waiting on you (blue). The insight: agents got fast,
your attention didn't; an agent waiting on you does nothing, and nothing tells you.

The landing page exists to get the right developers to download it. Success: a visitor who runs
agents sees their own problem in the first screen, believes the product is real and fast, and
downloads.

## Positioning

Unlike a terminal with tabs, it knows what each terminal is for; unlike background and cloud
agents, the work happens where you can see it and step in; unlike a task tracker, the board is
alive with what the agents are doing now. The board and how you work are plain files in your git:
no account, no database, no lock-in. Category: a workspace for running coding agents (not "agent
orchestration", not "AI IDE").

## Operating Context

- Agents run in real terminal panes; you type `claude`, `codex` or `pi` as today. oyez never
  starts or prompts an agent.
- A board is a folder; a task is a markdown file. Status changes rewrite one line and commit.
- `board.yml` runs your hooks when a task lands in a column (tests, push, `gh pr create`); the task
  moves at once, its checks run after, and one that fails takes it back.
- The agent keeps its task's status true (review with its summary, done when you say).
- `2 agents working · 1 waiting on you` in the status bar; ⇧⌘U jumps to the one waiting longest.

## Capabilities and Constraints

- Free for individuals, every feature, no account, no card. Nothing is said about paid plans.
- No AI of its own, no cloud runs, no tracking or telemetry; no plugins, git panel or browser.
- Native: Rust, GPUI, `alacritty_terminal`. Performance numbers are said only once measured on the
  release build on a stated Mac (pending).
- Undecided, marked pending on the page: the domain (`oyez.sh`, to buy), the Homebrew cask and
  download path (signing lands in M6.1), each measured number, open source or not, the GitHub and
  social links.
- The page (this repo): static Astro, no UI or CSS framework, the Content-Security-Policy self
  only, fonts self-hosted, no third-party scripts, client JavaScript only where the product moves.
  Every claim must be true of `decisions.md`.

## Brand Commitments

- **The name is `oyez`**, lowercase as a word, even starting a sentence; `OYEZ.` with its full stop
  only as the wordmark. Said oh-YAY. Never Oyez, never "the oyez app".
- **A loud brand, a quiet tool** (`positioning.md` §8, Volume): the site is the loudest surface; the
  product drawn on it stays as it is, silent. The identity is "the box" (`brand/oyez/`): the
  wordmark knocked out of a bone slab. A studio is finishing it (`brand/studio-brief.md`).
- **Colour meanings are fixed:** lime only for an agent working, blue only where you can act (the
  one solid blue is the download button), coral only for failure, violet only for automation.
- **Voice:** Rams, with a pulse. Concrete over clever, numbers over adjectives, short sentences,
  dry humour about the situation (never at the person, never at the agents, one line a section at
  most), says what it does not do, flatters the person's judgement, never the AI. Plain at the
  top, technical as it goes. Big capitals state a point of view, never an order.
- **Never:** emoji, em dashes, exclamation marks; workflow, swarm, fleet, copilot, agentic,
  orchestrate, supercharge, seamless, AI-powered, blazing, magical; town criers, gavels or
  anything themed on the name; sparkles, robots, glowing gradients, laptop frames, stock people.
  The lines `positioning.md` §11 retires ("sign off", "your atelier", Cell's braille mark).

## Evidence on Hand

- The product drawn in HTML from the app's real screens and tokens (`crates/app/src/theme.rs`):
  the board, a task's space, the checks after a move, plain files, the done timeline.
- The brand's boards and masters: `brand/oyez/` in the oyez repo.
- None yet, and not to be invented: screenshots and the 30-second film (L7), users, customers,
  testimonials, download counts, press, measured numbers.

## Product Principles

1. The page tells the truth about the app: every claim is in `decisions.md`, said as
   `positioning.md` says it.
2. Show the real product, as it is; the product is the proof, not adjectives.
3. Shout about the situation, never at the person.
4. Earn the respect of developers who hate marketing: candid about what it does not do.
5. Fast itself: a page selling a fast native app weighs little and never shifts.

## Accessibility & Inclusion

Text contrast at 4.5:1 or more on night; under reduced motion the breathing dots hold still and
the board stops at its waiting moment. No further product-specific requirement established.
