---
title: Install
description: "oyez is a Mac app with its command, `oyez`, inside. Install it, open it, and point it at a folder: no account, no sign-in."
section: start
order: 2
---

> Not published yet. The download and the Homebrew cask come with the first signed release; this page says how it installs once they do.

## What do I need?

- A Mac.
- `git`, which oyez uses for your vault and your tasks' branches. It runs the `git` on your `PATH`, with your config and your SSH keys.
- zsh or bash as your shell, for oyez to see the commands that run in a pane, how long they take and how they end. Another shell works as a terminal, without that.
- The agents you use, installed as you have them now: Claude Code, Codex, pi or any other CLI agent. oyez brings none.

## How do I install it?

With Homebrew:

```sh
brew install --cask oyez
```

Or download it, open the disk image, and drag oyez to Applications.

## Where is the `oyez` command?

Inside the app: `/Applications/oyez.app/Contents/MacOS/oyez`. Every pane oyez opens has it on its `PATH`, and so does every hook a board runs, so in oyez you type `oyez` and it is there.

To use it in another terminal, link it into a folder on your `PATH`, here Homebrew's:

```sh
ln -s /Applications/oyez.app/Contents/MacOS/oyez /opt/homebrew/bin/oyez
```

`oyez` with no arguments prints its help. Its task and board commands work on the vault's files, so they work with the app closed. See [The command line](/docs/agents/cli).

## What happens the first time I open it?

oyez asks where your **vault** lives: the folder of boards your tasks go in, versioned with git.

- **Start fresh**: choose a folder (`~/oyez` unless you choose another) and Create. oyez makes `boards/` with a first board, `tasks`, and runs `git init`. It only does this in a folder that is missing or empty, so it never takes over a code repo.
- **Or join a team**: paste the git remote of an existing vault, and Clone.

Then the window shows your board. Next: [Your first task](/docs/first-task).

## Does oyez send anything anywhere?

No. No account, no tracking, no telemetry. Your work leaves your Mac only through your own git remote. If oyez crashes, the report stays in its folder on your Mac, and the next launch tells you where.
