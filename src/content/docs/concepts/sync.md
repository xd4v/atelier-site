---
title: Git and sync
description: "oyez commits your boards on its own and syncs them through your git remote in the background. It says nothing while all is well. Your code's git stays yours."
section: concepts
order: 8
---

You never commit, push or pull your boards by hand. Working together is what git gives as a by-product: a vault with a shared remote is a team's board.

## What does oyez commit?

What changed under the vault's `boards/`, whoever changed it (you, the app, `oyez`, an agent, an editor, while the app was closed too), and nothing else of the vault. It commits once the vault has held still for 5 seconds, or 60 seconds into a burst of changes, and on quit.

A commit says what changed, a line per file, with a `Task-Id:` trailer per task:

```text
drag-cards: review → done

drag-cards: review → done
Task-Id: drag-cards
```

An agent's edits through its MCP tools are their own commit, authored by its name (`Claude Code`) with your git email. The `oyez` command run in a terminal cannot be told from you, so its edits are yours.

## When does it sync?

At launch, when the window comes to the front (at most once in 30 seconds), every 5 minutes, and after each commit. It fetches, merges (a fast-forward, else a merge commit, never a rebase) and pushes, and never prompts. A vault with no remote is never synced, and says nothing. Quitting commits but does not push; the next launch does. **Sync now** in ⇧⌘P syncs at once.

## What does the status bar say?

Nothing while all is well. Then:

| When                            | It says                                                         |
| ------------------------------- | --------------------------------------------------------------- |
| a push takes more than a second | `pushing 2 changes…`                                            |
| offline                         | `3 changes not pushed · offline`. Work goes on; commits wait.   |
| someone else's changes arrived  | `pulled 2 changes · 1 task assigned to you`                     |
| you both changed the same lines | `drag-cards.md: you and Sam changed the same lines; yours kept` |
| anything else                   | `sync failed:` and git's first line, in coral                   |

## What happens on a clash?

Yours is kept. The merge is done again keeping your side of the lines you both changed, and taking everything else. A task one side deleted as the other changed it is kept, changed. Their version stays in the vault's history (`git log --full-history`). Syncing never stops on a clash.

## What about my code?

Git in your repos happens in the terminal, where you or the agent commit as usual, or in a column's hook. oyez only reads it: a task's branch, how it stands against the default branch, and what it changed. See [Repos and worktrees](/docs/concepts/repos-and-worktrees).
