---
title: Your first task
description: "Connect an agent, write a task, open its space, start the agent in a pane, and move the task on when you decide it is done. About five minutes."
section: start
order: 3
---

This walks one task from a title to done: what you do, and what oyez and the agent do along the way.

## 1. Connect your agent

Open Settings (⌘,), then Agents. oyez lists the agents it finds on your `PATH` (Claude Code, Codex, pi), one row per profile. Click Connect on yours.

Connecting adds oyez's hooks to the agent's config, so its dot follows it, and oyez's MCP server, so it can read and move its tasks. The file is backed up first, and Disconnect takes it all out again. Until an agent is connected, the status bar says `no agents connected · connect`. More: [Connecting agents](/docs/agents/connecting).

## 2. Write a task

Press ⌘N. The new task sheet asks for:

- a **title**: what it is, in a few words. It becomes the file's `# heading`, and suggests the task's id (`Undo for task moves` gives `undo-task-moves`).
- its **column**: the board's first by default.
- its **repo**: the code it works in, if any. oyez offers the repos your other tasks name and the clones it finds in your home folder, or a folder on this Mac, or an address (`github.com/acme/web`).
- its **branch**: `task/<id>`, following the title until you change it.
- its **spec**: what it asks, in markdown. It goes under `## Spec` in the file.

Create puts it on the board. **Create and open** (⌘↵) opens it straight away.

## 3. Open it

Click it, or select it with the arrows and press ↵. Its **space** opens: a terminal pane, and its task file beside it.

If the task names a repo, oyez makes it its own copy first: a git worktree of your clone, on the branch `task/<id>`, in the task's folder (`~/oyez/work/<board>/<id>/`). The pane opens there, and its first prompt runs `oyez setup`, which sets the copy up as your `repos.yml` says (installs, a linked `.env`) and names the ignored files your checkout has and the copy lacks. See [Repos and worktrees](/docs/concepts/repos-and-worktrees).

## 4. Start the agent

Type it in the pane, as you always do:

```sh
claude
```

oyez never starts or prompts an agent: you choose which, with which model and which words. To hand it the task file, give it the path, which every pane can ask for:

```sh
claude "$(oyez task path)"
```

## 5. Do something else

While the agent works, its dot is lime and breathes. When it stops (a question, a permission, its turn over), the dot turns blue: it waits on you. It is blue everywhere at once: the task's card, the board's row in the sidebar, the pane's tab, and the status bar's `1 waiting on you`.

- ⇧⌘U, from anywhere, opens the task waiting longest, its pane focused.
- Away from the window, a macOS banner says so, and the Dock icon counts what waits.

## 6. Review the work

The task's file asks its agent to keep its status true: `ongoing` when it starts, then `review` with a summary of the work written under `## Implementation`. You never drag a card to keep the board honest.

When it lands in review:

- ⇧⌘G opens the diff of its branch, as a pane. Mark a file viewed, and the agent's next round shows alone.
- Select lines in the diff and press ⌘L: your note is typed into the agent's pane with the file and the lines.

See [Reviewing the work](/docs/concepts/review).

## 7. Move it on

Drag the card to done, or select it and press ⌥→. The card moves at once. If the column has hooks (run the tests, push, open the pull request), they run after it, one line each, the dot breathing violet. The first time, each hook asks before it runs. One that fails takes the task back where it came from, in coral, its output beside the agent.

What runs is yours to say, in the board's `board.yml`: [Hooks](/docs/automation/hooks).
