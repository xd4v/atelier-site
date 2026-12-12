---
title: FAQ
description: "The questions people and agents ask about oyez, answered plainly, which agents work, where your data is, what it does not do."
section: help
order: 1
faq: true
---

## How is oyez different from tmux or a terminal with tabs?

A tab doesn't know what it is for. In oyez every terminal belongs to a task, every task is a file on a board with its own branch, and every task knows whether its agent is working or waiting on you. One dot says it everywhere, and ⇧⌘U takes you to the agent that waits.

## Which agents work with oyez?

Claude Code, Codex and pi connect in one click from Settings › Agents. Any other CLI agent works in a pane as it does anywhere, and reports its state with one command from its own hooks, `oyez status working | waiting | done`. Any agent that speaks MCP can use oyez's tools.

## Does oyez start or prompt my agents?

No. You type `claude`, `codex` or `pi` in a pane, with the model and the words you choose. oyez never starts an agent, never chooses one, and never types into one of its own accord. The one thing it tells an agent unasked is what happened to its own task since its last turn.

## Does oyez run agents in the cloud?

No. They run on your Mac, in terminal panes where you can see them and step in. Nothing runs unseen and comes back as a finished diff.

## Does oyez have AI of its own?

No. No model, no tokens, no bill from us. It works with the agents you already pay for.

## Where is my data?

In plain files on your disk: each task a markdown file in your vault, versioned with git and synced through your own git remote. No account, no database, no tracking, no telemetry. Even a crash report stays on your Mac.

## Can I edit tasks outside oyez?

Yes. A task is a markdown file: edit it in vim, in an editor, with a script, on GitHub. oyez follows the file, commits the change, and moves the card if its `status:` changed. Everything works as well from the `oyez` command.

## Can my team share a board?

Yes, through git: a vault with a shared remote is a shared board. oyez commits and syncs it in the background, and a task assigned to you after a pull says so. When you both changed the same lines, yours is kept and theirs stays in git's history.

## Does oyez replace GitHub pull requests?

No. Pull requests stay where your team reads them: a column's hook opens them when a task lands in done. oyez is where you are sure of the work before the pull request exists.

## Can one task work in several repos?

Yes. A task names its repos, and opening it makes a copy of each, side by side in its folder, all on the branch `task/<id>`. Most work across repos is one change, and the agent sees both sides at once.

## How do I give an agent access to oyez's tools?

Connect it in Settings › Agents: oyez adds its MCP server, `oyez mcp`, to the agent's config. Any other MCP client takes the command `oyez` with the argument `mcp`. See [MCP server](/docs/agents/mcp).

## Can an agent create and move its own tasks?

Yes, with the MCP tools `create_task` and `update_task`, or the `oyez` command. The default template asks the agent to keep its task's status true: `ongoing` when it starts, `review` with its summary. Moving a task runs its new column's hooks, and the move's answer tells the agent which.

## What happens to my agents when I quit oyez?

They stop, with their panes: there is no background process. When you open a task again, each agent comes back by its own resume command, waiting on you, and each shell comes back with what it showed.

## Does oyez run on Linux or Windows?

Mac first. Linux later, from the same code. Not Windows.
