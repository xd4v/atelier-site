---
title: Repos and worktrees
description: "Each task works in its own copy of each repo it touches, a git worktree on the branch task/<id>, set up as your repos.yml says before your shell starts."
section: concepts
order: 4
---

Five tasks in flight are five copies, never one checkout switching branches under an agent's feet. The copies are git worktrees of your own clones, so they share their history and cost little until they build.

## Where does a task's code live?

In its task folder, `~/oyez/work/<board>/<id>/`, made the first time the task opens. One worktree per repo the task names, all on the same branch, `task/<id>`:

```text
~/oyez/work/web/fix-auth/
  api/    worktree of github.com/acme/api, on task/fix-auth
  web/    worktree of github.com/acme/web, on task/fix-auth
```

| The task names              | Its folder holds  | Its panes open in |
| --------------------------- | ----------------- | ----------------- |
| no repo (writing, research) | nothing           | the task folder   |
| one repo                    | one worktree      | that worktree     |
| several repos               | one worktree each | the task folder   |

`OYEZ_WORK` moves every task folder elsewhere. The work folder is this Mac's, never in the vault's git, and it is refused inside another git repository.

## How does a task name its repos?

By address, in its frontmatter: `repos: [github.com/acme/api]`. Never a local path, since paths differ from Mac to Mac. Any remote form is read as its address: `git@github.com:acme/api.git` is `github.com/acme/api`.

The new task sheet's repo picker writes it. An agent's `create_task` takes `repos`, and `oyez task new` takes `--repo` (as often as needed); from a task's pane, a new task works in that task's repos unless it names others.

## How does oyez find my clone of a repo?

It looks in your home folder: a folder directly in it whose git `origin` names the repo is its clone. It reads each folder's git config, never runs git there, and never looks in the folders macOS asks before reading (Documents, Desktop, Downloads). A clone you pick elsewhere, with **A folder on this Mac…**, is remembered for this Mac. A repo with no clone here is offered to be cloned when its task opens.

## What is repos.yml?

How a fresh copy gets ready, per repo, at the vault's root and versioned with it:

```yaml
github.com/acme/web:
  setup:
    - ln -sf "$MAIN_CHECKOUT/.env" .env
    - npm install
```

When opening a task makes its copies, its first shell pane runs `oyez setup` at its first prompt, after your `.zshrc`: each command shown as if you had typed it, its output as it comes, a violet bar beside each line oyez writes. A failure stops that copy's setup; the others go on. Each command asks in the terminal before it first runs (`y yes · a always · n no`).

Then it names, at most five, the small files your checkout has that git ignores and the copy lacks, the ones that look like secrets or settings (`.env`, `config`, `.pem`, `.key`…), and ends with how to link one.

- `oyez link .env` adds `ln -sf "$MAIN_CHECKOUT/.env" .env` to `repos.yml`, trusted, and links it now.
- `oyez setup` runs it all again.
- **Edit repos.yml** in ⇧⌘P opens the file in oyez's own editor.

Setup commands run in the copy through your login shell, with `MAIN_CHECKOUT` (this Mac's clone) and `REPO` (the repo's name). oyez never links or copies a file you have not named.

## What happens to a copy once its task is done?

It goes, once its work has landed, to keep the disk light: a copy of a task in its board's last column is removed when it holds nothing uncommitted and its branch's work is on the default branch (merged, rebased or squashed), as this Mac's clone knows it. oyez checks a minute after launch, then once a day, and the status bar says what it freed: `freed 47 GB from 9 merged tasks' copies`.

Its branch stays. Opening the task again makes the copy again, runs its setup, and an agent resumes in the same folder. A copy with any doubt about it (work not committed, a branch not merged, its space open) is kept.

## Does oyez touch my code's git?

It reads it: each copy's branch, how far ahead and behind, what it changed (`+184 −22` on the card, `task/drag-cards · 2 ahead · 1 behind main` in the status bar). You and your agents commit, push and merge, in the terminal or in a column's hook. oyez writes nothing into your repositories' config.
