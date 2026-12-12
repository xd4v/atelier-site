---
title: Spaces and panes
description: "Opening a task opens its space, terminal panes and tabs, its task file and its diff, laid out as you left them, each with its own dot."
section: concepts
order: 5
---

A space is a task at work: real terminals, in the task's own folder, where agents run and you can step in. Close the app, come back, and the layout, the folders, each agent's session and what each shell showed come back with it.

## How are panes and tabs laid out?

A space starts with a terminal pane. Split it right (⌘D) or down (⇧⌘D); a new pane opens in the folder of the terminal you are in.

Each pane holds tabs, side by side in a strip along its top. ⌘T opens a shell tab, ⌘O a file, ⇧⌘E the task file, ⇧⌘G the diff. ⌘W closes a tab, and its pane with its last. ⇧⌘T reopens the last one you closed: a shell in its folder, an agent by its session.

- ⌥⌘ and an arrow move the focus: left and right through a pane's tabs, then on to the pane beside.
- ⌃⇧H, J, K, L move the nearest divider; ⌃⇧⌘= evens out the splits.
- ⌘R renames a tab. An agent names the panes it opens (`dev server`), so you both say what a pane is for.
- Drag a tab along its strip, onto another pane, or to a side for a pane of its own.

Every tab carries its own dot: an agent in a tab you are not looking at still shows lime or blue on it. See [Keyboard shortcuts](/docs/reference/shortcuts) for the rest.

## How do I start an agent?

Type it in a pane: `claude`, `codex`, `pi`. oyez never starts or prompts one. Several agents can work in one space, each in its tab with its own state, and the tab's header says which (`Claude Opus 5.5 high · thinking`).

## What does a pane show of a running command?

Its command and how long it has run (`cargo test · 2m 14s`), and `quiet 1m` once it has printed nothing for a minute: slow keeps printing, stuck goes quiet. The task's card says the same. This needs oyez's shell integration, which it brings to zsh and bash without touching your rc files.

A command an agent runs with the MCP tool `run` gets a pane of its own beside the agent's, shown once it has run 10 seconds so a quick one never flashes. Ctrl-C stops it. Its header settles to `ok · 2m 10s`, `failed · exit 101` in coral, or `stopped by you`. One that ended well folds away when the agent's turn ends; a failed one stays until you close it.

## What can I ⌘-click?

Hold ⌘ over a terminal, a file or a markdown preview, and what a click would open is underlined in blue: a URL, a path that exists, a task's id.

- A URL opens in your browser, a folder in Finder.
- A file opens in a tab beside the pane, at the line when it says one (`src/main.rs:42:5`). An image shows; markdown and YAML are in colour.
- A task's id (`fix-auth`, `web/fix-auth`, `task/fix-auth`) takes you to its space. ⌘[ brings you back.

## How does the task file pane work?

⇧⌘E shows or hides it. It is plain text with highlighting, and ⌘E switches it to a preview and back. Your edits save on their own and merge with the agent's edits to the same file; only a clash on the same lines asks you, and the side not kept is saved, never lost. Any markdown file you open previews the same way.

## What comes back after a relaunch?

- The window reopens where you were: the board, or the space.
- A space's layout, each pane's folder and each tab's name.
- What each shell showed, its last 10,000 lines, under a quiet `restored · 3h ago`. Only shown: nothing runs again. Kept on this Mac only, never in the vault.
- Each agent, by its own resume command (`claude --resume <session>`), when its space opens, never all at launch. It comes back waiting on you, blue: its interrupted turn does not go on.

Quitting oyez ends every pane's programs, agents included: there is no background process. A pane closing hangs up what runs in it, as closing a Terminal window does.

## What does every pane know?

Its task, through its environment: `TASK_ID`, `TASK_FILE`, `TASK_DIR`, `TASK_BRANCH`, `BOARD`, and `OYEZ_PANE`, `OYEZ_SOCKET`, `OYEZ_VAULT` for the `oyez` command. See [Environment](/docs/agents/environment).

## How do I find something a pane printed?

⌘F in a pane finds a phrase in its screen and its history, ⌘G the next. ⇧⌘F searches the whole vault: task titles, task files, and what every task's terminals showed, closed spaces included.
