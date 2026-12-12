---
title: Troubleshooting
description: "When a dot does not move, a tool says no, a hook does not run or the status bar says something is off, what it means and what to do."
section: help
order: 2
---

oyez says what is wrong where you look: in the status bar, on the card, in the pane, or in the tool's answer. These are the messages, and what to do about them.

## The status bar says `no agents connected · connect`

No agent's profile on this Mac has oyez's hooks yet. Click **connect**, or open Settings › Agents, and connect yours. See [Connecting agents](/docs/agents/connecting).

## An agent's dot never changes

- **It was started outside oyez.** Its hooks report only from a pane of oyez, where `TASK_ID` and `OYEZ_PANE` say which task and pane. Elsewhere `oyez status` does nothing, on purpose: the hooks are global.
- **Its profile is not connected.** Each profile is its own row in Settings › Agents (`~/.claude`, `~/.claude-work`…). Connect the one the agent runs in.
- **Its hooks are out of date.** A row that says so: connect it again.
- **Codex has not trusted them yet.** Codex asks once, the next time it starts.

## A tool says `the live tools work from an oyez pane`

`run`, `wait_for_exit`, `read_pane`, `open_pane`, `close_pane`, `open_space` and `open_file` act in the agent's own task space. Start the agent in a task's pane in oyez, with the app running. The file tools work from anywhere.

## The agent has no `run` tool

Settings › Agents › Agents open panes is off: agents run commands in their own shell. Turned back on, it applies from the agent's next session.

## Codex does not see its task

Codex starts MCP servers with a filtered environment. Its `[mcp_servers.oyez]` table must pass `env_vars = ["TASK_ID", "OYEZ_VAULT", "OYEZ_PANE", "OYEZ_SOCKET"]`, as connecting writes it. Connect Codex again if the table was edited.

## `oyez status` says `the vault at … is not open in this oyez`

The pane's vault is not one this oyez has open. Open it in the app (the switcher's **Open a folder…**), or check `OYEZ_VAULT`.

## A move says `no assignee set`

oyez does not know your GitHub username, so a task you start is not assigned to you. Add it to `~/Library/Application Support/oyez/settings.json`:

```json
{ "username": "your-github-username" }
```

## A hook did not run

- **It is waiting for you.** A hook asks before it runs until you trust it. Its confirmation comes up in the vault it belongs to, when that vault is shown.
- **The task went to another board.** That runs no column's hooks.
- **The column has none.** A board that says nothing for a column uses `hooks.yml` in oyez's folder; `[]` says none.
- **`board.yml` cannot be read.** The status bar says which line, and why.

## The task went back to review, in coral

One of the new column's hooks failed, so the task went back where it came from. The card says which (`× cargo test failed`). Its output is in a tab beside the agent: ⌘L sends it to the agent, ⌘↵ retries from the hook that failed, **move anyway** puts the task where you moved it.

## The status bar says `cannot read boards/…`

A file or folder there is not readable now. Its cards stay as they were last read, and oyez reads it again when it next changes, or soon on its own when the system ran short of open files.

## The status bar says `sync failed`

Git's own first line follows it. The vault's commits wait locally; work goes on. `3 changes not pushed · offline` is only the network, and clears on its own. **Sync now** in ⇧⌘P tries at once.

## A pane does not show its command or its time

oyez's shell integration is for zsh and bash. Another shell works as a terminal, without command tracking. If the status bar says `shell integration off`, it says why.

## Banners never come

oyez posts banners only for what waits on you, only from the vault shown, and none while you look at the task. Check that macOS lets oyez notify, in System Settings › Notifications.

## The status bar says `oyez hit a bug last time`

oyez panicked, and left a report: **show report** opens it in Finder. It stays on your Mac; nothing is sent. Attach it when you report the bug.
