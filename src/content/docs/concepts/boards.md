---
title: Boards and columns
description: "A board is a folder in your vault's boards/, shown as a kanban. Its columns are what its board.yml says, todo, ongoing, review and done by default."
section: concepts
order: 2
---

A board is a project, not a repo: its tasks can work in any repos, or in none. Every markdown file in the board's folder is a task, and sits in the column its `status:` names.

## What does board.yml hold?

Three things, all optional. A board with no `board.yml` has the columns `todo`, `ongoing`, `review`, `done`, and no hooks.

```yaml
columns: [todo, ongoing, review, done]

hooks:
  on_status:
    review: ["cargo test"]
    done:
      - name: push
        cmd: git push -u origin HEAD

layouts:
  review: review
```

- `columns`: the columns, in order. A task's `status:` names one.
- `hooks.on_status`: what runs when a task lands in a column. See [Hooks](/docs/automation/hooks).
- `layouts`: how a task's space is arranged when it lands in a column: `review` (the task file over the agent at the left, the diff at the right), `agent-task` (the agent at the left, the task file at the right) or `none`. None unless it says.

A key oyez does not know is ignored, so a newer file still loads. A file that cannot be read falls back to the default columns, and the status bar says why. A column's menu has **Edit board.yml…**, which opens it in oyez's own editor; the board follows it as you save.

## What if a task's status names no column?

It sits in `no status`, shown first on its board while it holds a task. A task never disappears for what its file says. Move it out with ⌥→ or a drag.

## How do I move a task?

Any of these, and each only rewrites the `status:` line of its file:

- drag its card to another column;
- select it and press ⌥← or ⌥→;
- right-click it, **Move to ▸**;
- edit the `status:` line yourself, in oyez or any editor;
- let its agent do it, with the MCP tool `update_task`, or `oyez task move <task> <column>`.

The card moves in the frame you let go. Then the column's hooks run, however it moved.

## How do I select and open tasks from the keyboard?

On a board: the arrows select a task (⌘ and an arrow go all the way to the top or bottom of the column, the first or last column), ↵ opens it, ⌘⌫ deletes it, ⌥← and ⌥→ move it, Escape lets it go. See [Keyboard shortcuts](/docs/reference/shortcuts).

## What does a column's menu do?

Its `···` opens: **Rename**, **Edit board.yml…** (with the column's hook count), **Layout for tasks here ▸**, and **Delete column**.

- Renaming rewrites the `status:` line of each task in the column, and the column's name in `board.yml` (its hooks and layout keep it). It never leaves a column half renamed.
- Deleting is for an empty column, and never the last, where tasks are done. Its hooks go with it; git keeps them.

## How do I move a task to another board?

Drag its card onto the board in the sidebar. Its file moves, keeping its column when the new board has one of that name, else landing in its first. Its space, its agents and its copies of its repos go with it. No column's hooks run: filing a task is not moving its work on. `oyez task move <task> --board <board>` and `update_task`'s `board` do the same.

## How do I make, rename or delete a board?

- **New board** (⇧⌘B, or the title bar's `+`): its name (lowercase letters, digits and hyphens: its folder) and its columns, in order. `oyez board new <name> --columns a,b,c` does the same.
- Click the board's name in the title bar to rename it. Its folder, its tasks' copies and the hooks you trusted on it follow.
- Right-click the board for **Delete board…**: its folder goes to the Trash, and its tasks' spaces, folders and branches with it. It asks first when the board has tasks.

## What is the done timeline?

The board's last column, a day at a time: when each task got there, what its code changed (`+210 −34`) and who did it. **Done timeline** in ⇧⌘P opens it; the range is the last 28 days until you choose another.
