---
title: Reviewing the work
nav: Review
description: "oyez gives you what you need to judge an agent's work before the pull request exists, the task file, a diff of what changed since you looked, and your board's checks."
section: concepts
order: 7
---

There is no review screen and no ritual. Review is made of what every task already has: its file, its diff, its column's hooks, and moving it on, which is your call. GitHub stays where your team reads the pull request; oyez is where you decide the work is ready to go there.

## What does the agent leave for me?

Its summary, under `## Implementation` in the task file, rewritten each time it moves the task to review: what the work is now, not a log of it. Questions for you go under `## Open questions`. The default template asks for both; your `template.md` can ask for more.

## How do I see what changed?

⇧⌘G opens the task's diff as a tab, `diff · task/pane-layout ← main`: a section per changed file, its hunks under git's `@@` line, the whole branch against where it left the default branch, committed or not. It follows the worktree as the agent works.

## What does "since you looked" mean?

Agents work in rounds, so you review rounds. Mark a file `viewed`, and oyez keeps that version of it (with `git stash create`, which changes nothing). When the agent changes it again, it opens showing only the new round, `+7 −1 since you looked`. A file not changed since says `no change since you looked`. The toggle at the diff's top right shows the whole branch instead.

Tests (`tests/`, `*_test.*`, `*.test.*`…) and generated files (lockfiles, `dist/`, `*.min.js`, what `.gitattributes` marks generated) come folded, saying why. Settings › Boards turns either off.

## How do I tell the agent what to change?

Click a line in the diff, shift-click another to select the lines between, and press ⌘L. Write your note and press ↵: oyez types the file and lines, then your note, into the agent's pane and sends it, as you would. Any agent takes it, since oyez only types. Review is talking to the agent, not filing comments.

## What are checks?

Your column's hooks, as they last ran, one line each, at the top of the diff and on the card while it is in that column:

```text
✓ cargo test · 41 passed
× cargo test · 1 failed
  git push · not run
```

They run when the task lands in the column, whoever moved it. A failing one takes the task back where it came from, in coral, its output in a tab beside the agent: ⌘L there sends what failed to the agent, ⌘↵ retries. See [Hooks](/docs/automation/hooks).

## Can a column arrange the space for review?

Yes, with `layouts:` in its `board.yml`, or its menu's **Layout for tasks here ▸**. `review` puts the task file, in its preview, over the agent at the left and the diff at the right, when a task lands there. Nothing closes: what is missing opens, the rest become tabs. Settings › Boards turns it off on this Mac.

## How do I move it on?

Drag it to the next column, or ⌥→. Moving it to done is the push button: the done column's hooks merge, push and open the pull requests, as your `board.yml` says. See [Recipes](/docs/automation/recipes).
