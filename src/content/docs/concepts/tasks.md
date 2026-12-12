---
title: Tasks
description: "A task is one markdown file on a board, a few lines of frontmatter, its title, its spec, the agent's summary and its open questions. Its file name is its id."
section: concepts
order: 3
---

Everything about a task lives in its file, versioned with the vault and readable anywhere markdown is. oyez writes nothing into its body: no work log, no commands. The task file is the record.

## What does a task file look like?

`boards/web/fix-auth.md`:

```markdown
---
status: ongoing
assignee: xd4v
tags: [auth, backend]
repos: [github.com/acme/api, github.com/acme/web]
created: 2026-12-01
---

# Fix token refresh race

## Spec

Two tabs refresh the token at once and one of them logs out.

## Implementation

The agent's summary of the work, rewritten each time it moves the task to review.

## Open questions

From the agent to you.
```

- **The id is the file's name**, `fix-auth`. It names everything outside the file: the branch `task/fix-auth`, the task's folder, `TASK_ID`, and every `oyez` and MCP call. It is fixed once the task is made; a file renamed by hand is a different task.
- **The title is the first `# heading`.** Renaming a task (a click on its title in the title bar) edits that line; the id does not move.
- **The sections are your template's.** A new task has `## Spec`, `## Implementation` and `## Open questions` unless your vault's `template.md` says otherwise.

## Which frontmatter keys does oyez read?

| Key        | What it is                                                                     |
| ---------- | ------------------------------------------------------------------------------ |
| `status`   | The column it sits in.                                                         |
| `assignee` | Who it is for, a GitHub username: its avatar on the card.                      |
| `tags`     | Words of yours.                                                                |
| `repos`    | The repos it works in, by address (`github.com/org/name`), never a local path. |
| `created`  | The day it was made.                                                           |

Any other key is kept as written. oyez reads frontmatter with its own small reader, a subset of YAML: `key: value` (plain, `"double"` or `'single'` quoted), lists as `[a, b]` or one `- item` a line, and `#` comments. Anything else (nested maps, anchors, multi-line strings) is left as it is, key by key: never misread, never an error. A status change rewrites the value on its `status:` line and keeps its comment.

## How is a task's id made?

From its first title, as a URL would: accents dropped, lower case, filler words out (`a`, `the`, `for`, `of`, `to`…), the first three words kept. If it is taken, the title's next word is added, then `-2`, `-3`. "Undo for task moves" gives `undo-task-moves`. You can change it in the new task sheet, before Create.

Ids are unique across the whole vault, not per board, so `TASK_ID` names one task. Wherever a task is named (`oyez`, the MCP tools, ⌘P), `board/id` and its branch, `task/<id>`, name it too.

## What does a new task look like?

Your vault's `template.md`, beside `boards/`, when it has one: `{title}` and `{spec}` are filled in, its own frontmatter kept (default tags, say), its status and date set. Without one, the default above, whose `## Implementation` holds a comment for the agent:

```markdown
<!-- the agent moves the task as its work goes, without asking: to ongoing when it starts the work, to review with its summary of the work here (rewritten each time), to done when the person says it is merged, or straight to done with its summary when there is nothing to merge -->
```

That comment is all an agent is told about how you work. It is yours to change in your template: oyez types nothing into an agent of its own accord.

## Who is a task assigned to?

Starting a task assigns it to you: a task moved to `ongoing` (or `in-progress`) with no `assignee:` gets yours in the same write, whoever moved it, you or an agent. An assignee already there is kept.

You are a GitHub username, the first oyez finds of:

1. `"username"` in this Mac's `~/Library/Application Support/oyez/settings.json`, which always wins;
2. `git config user.name` in the task's repo, when it is a username;
3. the username your git host greets you by over SSH.

With none of these, the task moves without an assignee, and the status bar says how to set one.

## How do I delete a task?

Select it and press ⌘⌫, or right-click it, **Delete task**. Its file goes to the macOS Trash (Finder's Put Back brings it back), with its folder and the copies of its repos, and its local branch `task/<id>` is deleted. A branch you pushed, and its pull request, stay where they are. With agents running in it, oyez names them and asks first.
