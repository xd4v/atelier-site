---
title: Recipes
description: "Hooks to copy into a board.yml, run the tests on review, push and open a pull request on done, land on main, ask the agent for a quality check."
section: automation
order: 2
---

Each is a column's hooks, under `hooks.on_status` in a board's `board.yml`. They run once per repo of the task, in its copy, on its branch, with `TASK_ID`, `TASK_BRANCH` and `REPO` set. Change the commands to yours. See [Hooks](/docs/automation/hooks).

## How do I run the tests when a task enters review?

```yaml
hooks:
  on_status:
    review:
      - name: test
        cmd: cargo test
```

The checks show `✓ test · 41 passed` (or `× test · 1 failed`) on the card and at the top of the diff. A failure takes the task back where it came from, its output beside the agent.

## How do I open a pull request when a task is done?

One per repo, its body the agent's summary:

```yaml
hooks:
  on_status:
    done:
      - name: push
        cmd: git push -u origin HEAD
      - name: open the pull request
        cmd: gh pr create --title "$TASK_ID" --body "$(oyez task section Implementation)"
```

oyez neither opens, tracks nor waits on pull requests: this is all it takes. `glab` for GitLab, or `--draft` for a draft.

## How do I land a task on main without a pull request?

Fast-forward your checkout's `main` to the task's branch, bringing `main` in and checking again when it moved meanwhile:

```yaml
hooks:
  on_status:
    done:
      - name: land on main
        cmd: |
          main="$(git worktree list | head -1 | cut -d' ' -f1)"
          for i in 1 2 3; do
            git -C "$main" merge --ff-only -q "$TASK_BRANCH" && exit 0
            git merge --no-edit main && cargo test || exit 1
          done
          exit 1
      - name: push
        cmd: git -C "$(git worktree list | head -1 | cut -d' ' -f1)" push
```

Once the branch has landed, oyez frees the task's copy on its own; the branch stays.

## How do I ask the agent to check its own work?

`oyez send` types into the task's agent and sends it, as you would, so a hook can hand it work in its own pane, where you watch it and answer it:

```yaml
hooks:
  on_status:
    review:
      - name: quality check
        cmd: oyez send /quality-check
```

`/quality-check` is a Claude Code command of your own; any text works with any agent. The hook ends at once, and the agent's dot goes lime while it works.

## How do I tell my chat?

```yaml
hooks:
  on_status:
    done:
      - name: tell the channel
        cmd: |
          curl -fsS -X POST "$SLACK_WEBHOOK" -H 'content-type: application/json' \
            -d "{\"text\": \"$TASK_ID is done\"}"
```

The hook runs in your login shell, so `SLACK_WEBHOOK` comes from your shell's own setup, never from the board's file.

## How do I lay out review the same way each time?

Not a hook, a layout, in the same file:

```yaml
layouts:
  review: review
```

A task landing in review shows its file over the agent, and the diff beside them.
