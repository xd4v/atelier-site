// What the page links to that is not settled in its copy: one place to change it.

/**
 * The download button's words and target, as the boards draw them (oyez repo, brand/oyez,
 * creative-work, B2-Applied). Pending L0 call 2 (David's): a DMG to early users, a waitlist or the Homebrew
 * cask, until signing lands (M6.1). Until then it leads nowhere and says so (`data-pending`): set
 * `href` when the call is made.
 */
export const download: { label: string; href: string | undefined; pending: string | undefined } = {
  label: "Download for Mac",
  href: undefined,
  pending: "L0 call 2",
};

/**
 * The install command beside the button (oyez repo, brand/studio-brief.md, Part B). The cask is
 * named for the app (positioning.md §8, the name); the domain it goes with is L0 call 1's and the
 * cask L0 call 2's, and none is published yet, so the page marks it pending.
 */
export const install: { command: string; pending: string | undefined } = {
  command: "brew install --cask oyez",
  pending: "L0 calls 1 and 2",
};

/**
 * The fine line beside the install command (`docs/positioning.md` §7, the hero). `price` is L0 call 3's (a
 * promise or a direction, decisions.md §15), so the page marks it pending until made.
 */
export const fine: { price: string; pending: string | undefined; agents: string } = {
  price: "free for individuals",
  pending: "L0 call 3",
  agents: "Claude Code, Codex, pi and any CLI agent",
};

/**
 * The command agents report through (oyez repo, positioning.md §4, Foundation B; decisions.md §2:
 * the app and the command are both `oyez`).
 */
export const cli: { name: string; pending: string | undefined } = {
  name: "oyez",
  pending: undefined,
};

/**
 * The speed section's three numbers and the Mac they were measured on. L0 call 8 (David's): each
 * measured on the release build, on a stated Mac, or left out; until then the page marks them
 * pending, and `on` is the mockup's placeholder.
 */
export const measured: { on: string; pending: string | undefined } = {
  on: "[Mac model]",
  pending: "L0 call 8",
};

/** The pricing section's words (decisions.md §15 is a direction, not a promise): L0 call 3's. */
export const pricing: { pending: string | undefined } = {
  pending: "L0 call 3",
};

/**
 * The footer's links elsewhere. None exists yet (the repo is L0 call 4's, the changelog L9's, the
 * handle L0 call 1's): each leads nowhere until its `href` is set.
 */
export const elsewhere: { label: string; href: string | undefined; pending: string | undefined }[] =
  [
    { label: "GitHub", href: undefined, pending: "L0 call 4" },
    { label: "Changelog", href: undefined, pending: "L9" },
    { label: "@oyez", href: undefined, pending: "L0 call 1" },
  ];

/**
 * Where a doc is written (this repo, public): its "Edit on GitHub" link is this, then the file's
 * path (src/content/docs/agents/mcp.md).
 */
export const docsSource = "https://github.com/xd4v/oyez-site/edit/main/";
