---
title: The dots
nav: The dots, agents' states
description: "One 6 px dot, six meanings, the same on the sidebar, the board, a tab and the status bar. Lime is an agent working; blue is an agent waiting on you."
section: concepts
order: 6
---

An agent waiting on you is doing nothing, and a terminal tab does not tell you. In oyez, the dot does, wherever the task shows.

## What does each dot mean?

| Dot               | State          | Means                                                                                               |
| ----------------- | -------------- | --------------------------------------------------------------------------------------------------- |
| hollow grey ring  | idle           | No agent at work.                                                                                   |
| lime, breathing   | working        | An agent is working.                                                                                |
| blue              | waiting on you | An agent asked a question or a permission, or its turn is over and you have not seen it: your move. |
| violet, breathing | automating     | Its column's hooks are running.                                                                     |
| coral             | check failed   | A hook failed, and took the task back where it came from.                                           |
| dark grey         | done           | In the board's last column. It goes quiet.                                                          |

Lime only where an agent is working, blue only where you can act, coral only for failure, violet only for what your own files run for you. When macOS reduces motion, the dots hold still.

## Where do I see them?

- **A task's card**: its agents' dot, else violet while its hooks run, else coral while a check failed in its column, else quiet. Its meta line says what is going on: `thinking`, `needs permission`, `testing 16s`, `2 agents, 1 needs you`.
- **The sidebar**: one dot per live agent on each board (`web ●●●`), working first.
- **A tab**: its own agent's dot, so an agent in a tab you are not looking at still shows.
- **The status bar**: the vault's agents in one line, `2 agents working · 1 waiting on you`. A click on the blue half goes to the agent waiting longest.

## How do I get to the agent that waits?

⇧⌘U, from anywhere: the task waiting longest opens, its waiting pane focused. Press it again for the next.

## Is a finished turn "waiting on me"?

Yes, like an unread message. An agent that stops working is blue until you have seen it: its pane on screen, the window in front. Seen, it goes quiet. A question or a permission stays blue until you answer it, seen or not.

A dot never moves a card. An agent's turn ending turns its dot blue and nothing else; moving the task on is the agent's call with `update_task`, or yours.

## What tells me when I'm away from the window?

A macOS banner, only for what waits on you: `Claude Code needs permission`, `pi has a question`, `pi finished`. Its one button opens the pane that waits. A task's banner replaces itself rather than stacking, at most one every 10 seconds, and none while you are looking at that task. Working, done and idle never notify.

The Dock icon's badge counts what waits on you in the vault shown.

## How does oyez know what an agent is doing?

The agent says so, from its own hooks, with one command: `oyez status working`, `oyez status waiting`, `oyez status done`. Connecting Claude Code, Codex or pi writes those hooks for you; any other CLI agent can call the same command. `TASK_ID` and `OYEZ_PANE`, set in every pane, tell it which task and which pane. Outside oyez, or with the app closed, it does nothing, at once and silently. See [Connecting agents](/docs/agents/connecting).

An agent lives as long as the command it runs in: when its pane's shell is back at its prompt, its dot goes.
