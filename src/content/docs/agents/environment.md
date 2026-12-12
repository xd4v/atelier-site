---
title: Environment
description: "Every pane, hook and setup command oyez runs knows its task through environment variables, TASK_ID, TASK_FILE, TASK_BRANCH and the rest."
section: agents
order: 4
---

So a script, a hook or an agent always knows where it is, without being told: `oyez task path` uses `TASK_ID`, and so can you.

## What does every pane get?

| Variable      | What it is                                                           | Example                                        |
| ------------- | -------------------------------------------------------------------- | ---------------------------------------------- |
| `TASK_ID`     | The task's id.                                                       | `fix-auth`                                     |
| `TASK_FILE`   | Its file.                                                            | `~/oyez/boards/web/fix-auth.md`                |
| `TASK_DIR`    | Its folder, where its copies of its repos are.                       | `~/oyez/work/web/fix-auth`                     |
| `TASK_BRANCH` | Its branch, in each repo.                                            | `task/fix-auth`                                |
| `BOARD`       | Its board.                                                           | `web`                                          |
| `OYEZ_PANE`   | The pane (the tab), as `oyez status` and the live MCP tools name it. | `3`                                            |
| `OYEZ_SOCKET` | The socket of the app that owns the pane.                            | `~/Library/Application Support/oyez/oyez.sock` |
| `OYEZ_VAULT`  | The pane's vault.                                                    | `~/oyez`                                       |

And `oyez` on its `PATH`: the one inside the app.

## What does a hook get?

A column's hook runs in your login shell (so your `PATH`), once per repo of the task, in its copy. It gets the task's `TASK_ID`, `TASK_FILE`, `TASK_DIR`, `TASK_BRANCH`, `BOARD` and `OYEZ_VAULT`, the app's `OYEZ_SOCKET` and `oyez` on its `PATH` (so `oyez send` works from a hook), and:

| Variable | What it is                                                    |
| -------- | ------------------------------------------------------------- |
| `REPO`   | The repo's name, as its folder in the task's folder is named. |

A task with no repo runs its hooks once, in its folder, with no `REPO`.

## What does a setup command get?

A `repos.yml` setup command runs in the repo's fresh copy, in your login shell, with:

| Variable        | What it is                                                          |
| --------------- | ------------------------------------------------------------------- |
| `MAIN_CHECKOUT` | This Mac's clone of the repo, the checkout your copy was made from. |
| `REPO`          | The repo's name.                                                    |

## What can I set?

| Variable     | What it does                                                                                                     |
| ------------ | ---------------------------------------------------------------------------------------------------------------- |
| `OYEZ_VAULT` | The vault the app and `oyez` use, instead of the one remembered or `~/oyez`. A leading `~/` is your home folder. |
| `OYEZ_WORK`  | Where task folders go, instead of `work/` in the vault.                                                          |

## Does Codex see them?

Only if its config passes them: Codex starts MCP servers with a filtered environment. Connecting Codex writes `env_vars = ["TASK_ID", "OYEZ_VAULT", "OYEZ_PANE", "OYEZ_SOCKET"]` into its `[mcp_servers.oyez]` table for you.
