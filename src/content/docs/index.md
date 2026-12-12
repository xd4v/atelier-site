---
title: Introduction
description: "oyez is a native Mac workspace for running coding agents. Every task gets its own space, branch and markdown file, and one dot says which agent is waiting on you."
section: start
order: 1
---

You run Claude Code, Codex, pi or any CLI agent in oyez's terminal panes, exactly as you do today. oyez keeps track of which task each terminal is for, and tells you, everywhere, which agent is working and which is waiting on you.

## What is oyez?

A board of tasks and a terminal, in one native Mac app. A **board** is a kanban of **tasks**; each task is a markdown file. Opening a task opens its **space**: terminal panes, its file, and a copy of each repo it touches on its own branch, `task/<id>`. Agents work in those panes, where you can see them and step in.

One 6 px dot, the same on the sidebar, the board, a tab and the status bar, says what each agent is doing: lime while it works, blue while it waits on you. The line at the bottom of the window says it for all of them: `2 agents working · 1 waiting on you`.

## How does the work go?

1. You write a task: a title and what it asks, a markdown file on a board.
2. You open it. Its space gets its own copy of the repo, on `task/<id>`.
3. You type `claude`, `codex` or `pi` in its pane and tell the agent what to do.
4. The agent moves the task as its work goes, through oyez's MCP server: to `ongoing` when it starts, to `review` with its summary written into the task file.
5. You read the diff, send it notes with ⌘L, and move the task on when you decide it is done. Your board's hooks run the tests, push and open the pull request.

## What does it not do?

- It doesn't run agents in the cloud. They run on your Mac, where you can see them.
- It doesn't start or prompt your agents. You do.
- It has no AI of its own. No model, no tokens, no bill from us.
- It doesn't impose a process. Your columns, your hooks, your template.
- It doesn't need an account, and it sends nothing anywhere. Your work leaves your Mac only through your own git remote.

## Where do I start?

- New to oyez: [Install](/docs/install), then [Your first task](/docs/first-task).
- Setting up an agent: [Connecting agents](/docs/agents/connecting).
- An agent reading this: [For agents](/docs/agents/for-agents) has the whole surface on one page, and [llms-full.txt](/llms-full.txt) has every page as one file.
