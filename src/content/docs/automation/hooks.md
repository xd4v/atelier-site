---
title: Hooks
description: "A column's hooks are shell commands in its board.yml that run when a task lands in it, the tests, a push, a pull request, one line of YAML each."
section: automation
order: 1
---

The loop is oyez's; the rest is your hooks. Anything you do your own way (opening pull requests, a commit trailer, a message to your chat, a deploy) is one line in `board.yml`, never a feature to wait for.

## How do I write one?

Under `hooks.on_status`, the column's name, then its commands in order:

```yaml
hooks:
  on_status:
    review: ["cargo test"]
    done:
      - git push -u origin HEAD
      - name: open the pull request
        cmd: gh pr create --fill
```

A hook is a command as text, or a `name` and its `cmd`. Its name is how it is said on one line: in the checks, the status bar and an agent's answer. Without one, its command's first line is.

Open a board's file with a column's `···` menu, **Edit board.yml…**, or **Edit board.yml** in ⇧⌘P.

## When does a hook run?

When a task lands in its column, whoever moved it (you, an agent, `oyez`, an editor, a pull), after the move is written: the card is in its new column at once, its dot breathing violet while its hooks run, its card saying which one and for how long (`merge into main 4s`).

- In order, hook by hook. The first that fails stops the rest.
- Once per repo of the task, in its copy (made first if it is not there yet), with `REPO` set; once in the task's folder when it has no repo.
- In your login shell, so with your `PATH`, and with the task's environment (see [Environment](/docs/agents/environment)).
- Each stopped, and failed, after 10 minutes: a hook is a command that finishes. A server belongs in a pane.
- Only the last 40 lines of its output are kept.

A task moved to another board runs no column's hooks: filing a task is not moving its work on.

## Can a hook be several lines?

Yes: a YAML literal block, `|`, run by the shell as one script, so its variables, `cd` and `exit` carry from line to line. A failure is the script's to say (`|| exit 1`).

```yaml
done:
  - name: land on main
    cmd: |
      main="$(git worktree list | head -1 | cut -d' ' -f1)"
      git -C "$main" merge --ff-only -q "$TASK_BRANCH" || exit 1
```

`>` (folded) is refused, never misread.

## Will a hook run without asking me?

Not the first time. Before a hook runs, oyez asks: the move (`Moved to done`), the task, `hook 2 of 3 · from board.yml`, the hook's name and its whole command as code, and what a failure would do (`If it fails, the task goes back to review and the rest don't run.`). **Run** (⌘↵), **Cancel**, or **Don't ask again for this hook**.

Trust is per hook: its board, its column and its command exactly, kept on this Mac. A hook whose command changes, or one a pull brings, asks again. Settings › Boards › Confirm before hooks run, off, lets them all run without asking.

Cancel leaves the task where it moved, the rest not run: `1 of 2 checks ran`. A confirmation for a move an agent made comes up without taking your keyboard, so an Enter meant for a terminal never answers it.

## What happens when one fails?

The task goes back to the column it came from, in coral there, and the rest do not run:

```text
Not moved to done: cargo test failed  back in review · nothing else ran
```

- Its output opens as a tab beside the agent: `exit 101 · 6.2s`. ⌘L there types what failed, that the task went back, and the output into the agent's pane.
- **Retry** (⌘↵) moves it again and runs on from the hook that failed: those before it ran, so a push does not run twice.
- **Move anyway** puts the task where it was moved, the rest not run.

Hooks that ran before the failure are not undone: a push that passed stays pushed. If the task was moved again meanwhile, that later move wins and nothing is put back.

## Can I have hooks for every board?

Yes, this Mac's defaults: `~/Library/Application Support/oyez/hooks.yml`, the same `hooks:` block as a board's, written by hand. A board that says nothing for a column uses them; `[]` under a column says none.

## Does an agent know what its move set off?

Yes. Moving a task with the MCP tool `update_task` or `oyez task move` answers with the new column's hooks, in order, and whether they run now or wait for you: `done's hooks run now, in order: bring main in, check, push; if one fails, the task goes back to review. How they end reaches your next turn.` How they end reaches the agent as its next turn starts. See [MCP server](/docs/agents/mcp).
