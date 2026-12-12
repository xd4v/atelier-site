---
title: MCP server
description: "`oyez mcp` is oyez's MCP server: 13 tools an agent uses to read and change your boards and tasks, and to run commands in panes you can see."
section: agents
order: 2
---

Connecting Claude Code, Codex or pi in Settings › Agents adds it to the agent for you. Any other agent that speaks MCP over stdio takes the same line: the command `oyez`, the argument `mcp`.

## How do I give an agent access to oyez?

Connect it: Settings › Agents, then Connect on its row. oyez adds `oyez mcp` to the agent's config as a server named `oyez`, with its hooks (see [Connecting agents](/docs/agents/connecting)), and takes both out again on Disconnect. The file is backed up first.

What connecting writes, agent by agent:

- **Claude Code**: the server through Claude's own `claude mcp add-json --scope user`, and one `mcp__oyez__<tool>` rule in `permissions.allow` for each tool it trusts.
- **Codex**: one table of oyez's own at the end of `~/.codex/config.toml`. Codex starts MCP servers with a filtered environment, so the table passes the four variables the server needs to find its task and its pane.
- **pi**: an entry in its `mcp.json`, with `"exposure": "direct"`, so pi offers the tools as its own. pi asks no permissions.

```toml
[mcp_servers.oyez]
command = "/Applications/oyez.app/Contents/MacOS/oyez"
args = ["mcp"]
env_vars = ["TASK_ID", "OYEZ_VAULT", "OYEZ_PANE", "OYEZ_SOCKET"]
default_tools_approval_mode = "approve"

[mcp_servers.oyez.tools.run]
approval_mode = "prompt"
```

The task tools, and the two that only read (`wait_for_exit`, `read_pane`), are trusted: they change task files, which git keeps. `run`, `open_pane`, `close_pane` and `open_space` ask first, as the agent's own shell commands do. An `oyez` server in the config that is not oyez's is left alone, and Settings says so.

### Can an agent use it outside oyez?

The file tools, yes: they read and write the vault's files directly, so they work from any terminal, with or without the app running. The live tools act in the agent's own task space, so they answer only from a pane of oyez: `the live tools work from an oyez pane: run the agent in a task's pane`.

## What tools does it have?

Six work on files: boards and tasks. Seven act in the agent's task space and need the app. In a task's pane, `task` defaults to the pane's own task, so an agent working on its task never names it.

<!-- reference: mcp-summary -->

Every tool, with its parameters, a real answer and its errors: [MCP tools](/docs/reference/mcp-tools).

## What does the server tell an agent?

Its instructions, which every agent reads when it connects:

<!-- reference: mcp-instructions -->

That is all oyez tells an agent of its own accord. What to do, and when, is your task file's and your template's to say (see [Tasks](/docs/concepts/tasks)).

## What are the rules?

- **File tools work without the app.** They act on the vault's files, read again on each call, so what you or the app changed is seen. Their answers are what `oyez --json` prints.
- **Live tools need the app.** They go over a local socket to the running app, `OYEZ_SOCKET`, which every pane is given.
- **No call waits longer than 60 seconds.** `run` answers at once with its pane. `wait_for_exit` waits a minute at most, then says `still running · 2m 14s` with the last line printed, so the agent gets its turn back and can answer you.
- **A run you stopped says so.** `stopped by the user after 2m 14s`, so the agent knows it was your call, not a failure.
- **A move's answer names its hooks.** Moving a task to a column with hooks says, in order, what will run and whether it waits for you to confirm it: `done's hooks run now, in order: bring main in, check, push; if one fails, the task goes back to review. How they end reaches your next turn.`
- **News comes at the next turn.** How the hooks ended, and any move you made yourself, reach the agent quietly as its next turn starts: `Since your last turn, in oyez: your task moved from review to done, by the person; its hooks: check ok (41 passed), push running.`
- **A failure is an answer, in words.** A call that cannot be done comes back marked as an error, saying why, so the agent can act on it.

## Can I keep agents from opening panes?

Yes. Settings › Agents › Agents open panes, off: `run`, `open_pane` and `wait_for_exit` are not offered to an agent's next session, and the app refuses them from one already running, saying to run the command in the agent's own shell.

## How does an agent run a long command?

With `run`, not its own shell, for anything that may take more than a few seconds (a build, the tests, a server). The command is typed into a new pane of your login shell beside the agent's. The pane shows once it has run 10 seconds, so a quick command never flashes one, and its header settles to `ok · 2m 10s`, `failed · exit 101` or `stopped by you · 2m 14s`. A run that ended well folds away when the agent's turn ends; a failed one stays until you close it. The agent calls `wait_for_exit` to hear how it ended, and `read_pane` to read what it printed.

```text
run            {"command": "cargo test", "name": "tests"}
  running in pane 7, next to yours: call wait_for_exit with pane 7 to hear how it ends
wait_for_exit  {"pane": 7}
  still running · 1m 02s
  last line: Compiling oyez-core v0.0.0
wait_for_exit  {"pane": 7}
  ok · exit 0 · 1m 41s
```
