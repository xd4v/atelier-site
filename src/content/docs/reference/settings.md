---
title: Settings
description: "oyez's settings, Agents, Boards and Shortcuts, are this Mac's, kept in its settings.json. A board's columns, hooks and layouts are its board.yml."
section: reference
order: 4
---

Settings (⌘,) holds what is this Mac's. What a board does (its columns, hooks and layouts) is its `board.yml`, shared with the vault: see [Boards and columns](/docs/concepts/boards).

## Agents

| Setting                 | Default | What it does                                                                                                                                                                                                           |
| ----------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A row per agent profile |         | Connect or Disconnect it: its hooks and oyez's MCP server. **show details** lists what was written. See [Connecting agents](/docs/agents/connecting).                                                                  |
| Agents open panes       | on      | Agents open a pane beside theirs to run a build, a server or a prompt you type into. Off: `run`, `open_pane` and `wait_for_exit` are not offered, and agents run commands in their own shell, from their next session. |

## Boards

| Setting                                      | Default | What it does                                                                                                                     |
| -------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Confirm before hooks run                     | on      | A move asks before each hook until you trust it. Off: they just run; a failing one still stops the rest and takes the task back. |
| Open the column's layout when a task arrives | on      | A task landing in a column with a layout (`layouts:` in `board.yml`) has its space arranged. Off: its space stays as it is.      |
| Open on what changed since you looked        | on      | The diff opens on what changed since you marked each file viewed. Off: on the whole branch. Its header switches either way.      |
| Fold tests                                   | on      | Test files come folded in the diff.                                                                                              |
| Fold generated files and lockfiles           | on      | Generated files and lockfiles come folded in the diff.                                                                           |

Each switch applies from the next move, or the diff's next reading.

## Shortcuts

Every command with its keys. Click one to change it. See [Keyboard shortcuts](/docs/reference/shortcuts).

## Where are settings kept?

In `~/Library/Application Support/oyez/settings.json`, this Mac's only, never in a vault. It holds the switches above, the keys you chose, the vaults this Mac holds and their order, and one line you write by hand:

```json
{
  "username": "xd4v"
}
```

`username`, your GitHub username, is who a task you start is assigned to. Without it, oyez finds you from git (see [Tasks](/docs/concepts/tasks)). A key oyez does not know, or one it cannot read, keeps its default; the file is read key by key.
