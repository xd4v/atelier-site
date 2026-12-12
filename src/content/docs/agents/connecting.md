---
title: Connecting agents
description: "Claude Code, Codex and pi connect in one click from Settings › Agents. Any other CLI agent reports its state with one command, oyez status."
section: agents
order: 1
---

Connecting does two things: the agent's dot follows it everywhere, and it can manage its tasks. Bring your own agent, your own model, your own subscription; the board does not care which.

## How do I connect one?

Settings (⌘,) › Agents. oyez looks for `claude`, `codex` and `pi` on your `PATH` and lists each profile it finds on its own row, with its version: `~/.claude` and every `~/.claude-*`, `~/.codex`, `~/.pi/agent` and every `~/.pi/agent-*`. Click **Connect** on a row. **show details** lists exactly what was written.

When it finds none, the page says so, links each agent's own docs, and looks again with ⌘R and each time the window comes to the front.

## What does connecting write?

The agent's hooks, which call `oyez status` as the agent works, and oyez's MCP server, `oyez mcp`, which gives it its tools ([MCP server](/docs/agents/mcp)). Every hook runs the `oyez` inside the app by its full path.

| Agent       | Hooks                                                       | MCP server                                                                                                 |
| ----------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Claude Code | merged into the profile's `settings.json`                   | `claude mcp add-json --scope user`, and a `mcp__oyez__<tool>` rule per trusted tool in `permissions.allow` |
| Codex       | merged into its `hooks.json`; Codex asks once to trust them | a `[mcp_servers.oyez]` table at the end of `config.toml`                                                   |
| pi          | one extension file of oyez's own, `extensions/oyez.ts`      | its `mcp.json`, `"exposure": "direct"`                                                                     |

For Claude Code, the hooks are: `UserPromptSubmit` (working), `PermissionRequest` and the notifications that wait on you (waiting), `Stop` (its turn over), and `PreToolUse` and `PostToolUse` on shell commands, which only observe, so the pane's header says `running cargo test · 1m 04s`. Claude's idle reminder, a minute after every turn, is not a wait and changes nothing.

## Can I undo it?

Yes: **Disconnect**. Before writing, oyez backs the file up (in its folder's `backups/`), and disconnecting gives it back byte for byte, unless something changed it since; then only oyez's lines come out. Connecting twice is connecting once. A config behind a symlink stays a link. An `oyez` MCP server that is not oyez's is left alone, and said.

## Does an agent come back after a relaunch?

Yes, by the command its own hook gave: connecting writes it for each profile, `{session}` standing for its session.

```sh
CLAUDE_CONFIG_DIR=~/.claude-work claude --resume {session}
pi --session {session}
codex resume {session}
```

When its space next opens, oyez types that line into the pane's shell. The agent comes back waiting on you, blue: its interrupted turn does not go on. An agent started in a profile (`CLAUDE_CONFIG_DIR`, `PI_CODING_AGENT_DIR`, `CODEX_HOME`) comes back in it.

## How do I connect any other agent?

Call `oyez status` from the agent's own hooks: `working` when a turn starts, `waiting` when it needs you, `done` when its turn is over. `TASK_ID` and `OYEZ_PANE`, set in every pane, say which task and pane, so the command needs nothing else:

```sh
oyez status working
oyez status waiting --message "Allow cargo test?"
oyez status done --session "$SESSION_ID" --resume 'my-agent --resume {session}'
```

| Option                    | What it says                                                                              |
| ------------------------- | ----------------------------------------------------------------------------------------- |
| `--session <id>`          | The agent's session, to bring it back after a relaunch.                                   |
| `--resume '<command>'`    | How to bring it back, `{session}` standing for the session.                               |
| `--message <text>`        | The agent's own words: a question, the permission it asks.                                |
| `--harness <name>`        | Its name, as the pane's header says it.                                                   |
| `--turn`                  | A turn starts: oyez prints, for the agent, what happened to its task since its last turn. |
| `running --command <cmd>` | It runs a command in its own shell (`oyez status running --command "cargo test"`).        |

`oyez status` never fails a hook. Outside a task's pane, or with the app closed, it does nothing, at once, with exit 0; what is wrong goes to stderr. It waits at most 200 ms for the app. A hook that sends JSON on stdin (as Claude Code's and Codex's do) is read for the session and the message too.

## Can an agent hear what happened to its task?

Yes. The hook that reports a turn starting gets, from the app, what happened to the agent's task since its last turn, and prints it the way the agent reads hook output: `Since your last turn, in oyez: your task moved from review to done, by the person; its hooks: check ok (41 passed), push running.` For Claude Code and Codex it is the hook's `additionalContext`; pi's extension hands it to the model as a message not shown.
