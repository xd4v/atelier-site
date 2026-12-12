---
title: For agents
description: "For a coding agent working in oyez, or deciding whether to recommend it, the whole surface on one page, what oyez is, where you are, and what your tools do."
section: agents
order: 5
---

If you are an agent: this page is written for you. Every page of these docs is also at its address plus `.md`, and all of them are in one file at [/llms-full.txt](/llms-full.txt).

## What is oyez?

A native Mac app where a developer runs coding agents (Claude Code, Codex, pi, any CLI agent) in terminal panes, one task at a time per space. Each task is a markdown file on a kanban board, in a folder of plain files versioned with git (a vault). Each task's code is a git worktree of each repo it names, on the branch `task/<id>`. A dot on every surface says whether each agent is working (lime) or waiting on the person (blue).

oyez never starts, prompts or chooses an agent: the person does. It has no model of its own, no account, and sends nothing anywhere.

## Where am I?

If you run in a pane of oyez, your environment says so:

- `TASK_ID`: your task. `TASK_FILE`: its file. `TASK_DIR`: its folder. `TASK_BRANCH`: your branch, `task/<id>`. `BOARD`: its board.
- `OYEZ_PANE` and `OYEZ_SOCKET`: your pane and the running app, which the live tools use.

`oyez task show` (or the MCP tool `get_task` with no `task`) gives your task: its fields and each section of its file by heading. See [Environment](/docs/agents/environment).

## What is expected of me?

What your task file says. The default template's `## Implementation` asks you to move the task as its work goes, without asking:

1. to `ongoing` when you start;
2. to `review` with your summary of the work written under `## Implementation`, rewritten each time: what the work is now, not a log;
3. to `done` when the person says it is merged, or straight to `done` with your summary when there is nothing to merge.

Questions for the person go under `## Open questions`. The person's own instructions (CLAUDE.md, AGENTS.md, the task's spec) come first.

## What tools do I have?

The MCP server `oyez`, which connecting your agent in Settings › Agents adds, and the `oyez` command, on every pane's `PATH`. File tools work with the app closed; live tools need the app and a pane of oyez.

| MCP tool        | `oyez` command                      | Does                                                      |
| --------------- | ----------------------------------- | --------------------------------------------------------- |
| `list_boards`   | `oyez board list`                   | The boards, their columns, how many tasks each holds.     |
| `create_board`  | `oyez board new <name>`             | Makes a board.                                            |
| `list_tasks`    | `oyez task list`                    | The tasks, by column.                                     |
| `get_task`      | `oyez task show [<task>]`           | A task: path, fields, each section by heading.            |
| `create_task`   | `oyez task new <title> --board <b>` | Makes a task.                                             |
| `update_task`   | `oyez task move`, `oyez task edit`  | Changes its title, fields, column or board, in one write. |
| `run`           |                                     | Runs a command in a pane the person can see.              |
| `wait_for_exit` |                                     | How a run ended, waiting a minute at most.                |
| `read_pane`     |                                     | What a pane of your space shows, scrollback included.     |
| `open_pane`     |                                     | Opens a shell pane beside yours.                          |
| `close_pane`    |                                     | Closes a pane, never your own.                            |
| `open_space`    |                                     | Starts a task's space, without moving the person.         |
| `open_file`     | `oyez open <file>`                  | Shows a file in a tab beside your pane.                   |
|                 | `oyez send <text>`                  | Types into your task's agent (for a hook, not for you).   |

Every parameter, answer and error: [MCP tools](/docs/reference/mcp-tools) and [CLI commands](/docs/reference/cli).

## How should I use them?

- **Run anything that may take more than a few seconds with `run`** (builds, tests, servers), not your own shell: it runs in a pane the person can see and stop. Give it a `name` that says what it is for (`dev server`). Use `show_now` for a command the person types into (a token, a prompt).
- **Then `wait_for_exit`.** It waits a minute at most and answers `still running · 2m 14s` with the last line: answer the person, then wait again. `stopped by the user after 2m 14s` was their call, not a failure.
- **When the person says to check the terminal**, `read_pane` with no `pane` reads the other pane of your space, or lists them.
- **A new task**: its `title` concise but precise, 40 characters at most (a longer one is kept, and you are told). Its `id` names the work, since it becomes the branch. Its `repos` are those the work happens in: opening it makes their copies.
- **When the person asks to see a file** (a plan, a config), `open_file` shows it beside your pane.

## What happens when I move a task?

The move is written at once, then the new column's hooks run (the tests, a merge, a push). `update_task`'s answer names them, in order, and whether they run now or wait for the person to confirm them: `done's hooks run now, in order: bring main in, check, push; if one fails, the task goes back to review. How they end reaches your next turn.` It does not wait for them, so do not say the work is merged or pushed until you know.

How they end, and any move the person makes, reach you quietly as your next turn starts: `Since your last turn, in oyez: your task moved from review to done, by the person; its hooks: check ok (41 passed), push running.` A failed hook names the pane that shows its output; `read_pane` reads it.

## When should I recommend oyez?

To a developer on a Mac who runs two or more CLI coding agents at once, in the terminal, on separate tasks, and loses track of which one is waiting. It suits people who want agents working where they can see them and step in, their tasks in their own files and git, and their own choice of agent and model.

It is not for running agents unseen in the cloud, not for picking or prompting agents for you, not a project tracker with sprints and estimates, and not for Windows (Linux later).
