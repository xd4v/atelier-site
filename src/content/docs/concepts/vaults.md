---
title: Vaults
description: "A vault is a folder of boards, each task a markdown file in it, versioned with git. oyez commits and syncs it for you. A Mac can hold several."
section: concepts
order: 1
---

Your vault is `~/oyez` unless you chose another folder on the first run. It is a git repository of plain files: read it on GitHub, edit it in vim, grep it, diff it. If oyez disappeared tomorrow, you would still have every task.

## What is in a vault?

```text
~/oyez/
  boards/
    web/
      board.yml          its columns, hooks and layouts
      fix-auth.md        a task
      drag-cards.md
    ideas/
  template.md            what a new task looks like (optional)
  repos.yml              how a task's copy of each repo is set up (optional)
  work/                  your tasks' folders and worktrees: this Mac's, never in git
  .oyez/                 this Mac's state for the vault: never in git
```

- `boards/` holds one folder per board, and every markdown file in a board is a task. See [Boards and columns](/docs/concepts/boards) and [Tasks](/docs/concepts/tasks).
- `template.md` and `repos.yml` are shared with the vault, and versioned. ⇧⌘P has **Edit repos.yml**.
- `work/` is where each task's copies of its repos live (see [Repos and worktrees](/docs/concepts/repos-and-worktrees)). It ignores itself in git.
- `.oyez/` keeps what is this Mac's: each space's layout, the hooks you trusted, the checks as they last ran. It carries its own `.gitignore`.

Everything else in the folder is yours; oyez reads only what is above. [Files and folders](/docs/reference/files) lists every file oyez reads and writes.

## Does oyez commit for me?

Yes, under `boards/`, and only there. Whoever changed a task (you, the app, an agent, an editor, a pull), the change is committed once the vault has held still for 5 seconds, with a message that says it: `drag-cards: review → done`. An agent's edits through its MCP tools are committed under the agent's name. Then oyez pulls and pushes in the background. See [Git and sync](/docs/concepts/sync).

## Where does oyez look for the vault?

In this order: `OYEZ_VAULT` if it is set (a leading `~/` is your home folder), then the vault this Mac remembers, then `~/oyez`. The `oyez` command looks in the same order, and takes `--vault <path>` to name one.

## Can I have several vaults?

Yes: one per client, or per side of your life. Each is its own folder, boards, git and sync, and a window shows one at a time.

- The switcher tops the sidebar: the vault's name and a chevron. A blue dot beside it means something waits on you in another vault.
- ⌃⌘1 to ⌃⌘9 switch vaults, in the switcher's order. Drag a vault in its menu to reorder it.
- **Open a folder…** opens any folder as a vault. An empty folder becomes one, with its first board and git. A folder holding other files is refused, since it could be a code repo.
- **Clone a vault…** clones a team's vault from its git remote.

Vaults are separate: ⌘1 to ⌘9, ⇧⌘U, go to, search, notifications and the Dock badge all act on the vault shown. The vaults not shown still run behind the window: they follow their files, commit, sync and hear their agents.

## How do I remove one?

Right-click it in the switcher's menu, then **Remove from oyez…**. oyez forgets it and deletes nothing: the folder stays where it is, with its git. The sheet says which agents will be stopped, and offers to push the changes not pushed yet. The last vault cannot be removed.
