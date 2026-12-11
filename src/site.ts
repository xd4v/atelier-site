// What the page links to that is not settled in its copy: one place to change it.

/**
 * The download button's words and target, as the mockup draws them (atelier-landing, David, 10
 * December 2026). Pending L0 call 2 (David's): a DMG to early users, a waitlist or the Homebrew
 * cask, until signing lands (M6.1). Until then it leads nowhere and says so (`data-pending`): set
 * `href` when the call is made.
 */
export const download: { label: string; href: string | undefined; pending: string | undefined } = {
  label: "Download for Mac",
  href: undefined,
  pending: "L0 call 2",
};

/**
 * The install command beside the button. The cask is named in the mockup (`a5r`); the name is L0
 * call 1's and the cask L0 call 2's, and none is published yet, so the page marks it pending.
 */
export const install: { command: string; pending: string | undefined } = {
  command: "brew install --cask a5r",
  pending: "L0 calls 1 and 2",
};

/**
 * The fine line under the button (`docs/positioning.md` §7, the hero). `price` is L0 call 3's (a
 * promise or a direction, decisions.md §15), so the page marks it pending until made.
 */
export const fine: { price: string; pending: string | undefined; agents: string } = {
  price: "free for individuals",
  pending: "L0 call 3",
  agents: "Claude Code, Codex, pi and any CLI agent",
};

/**
 * The command agents report through, as the mockup names it (`a5r status`). The app's is `atl`
 * today (decisions.md §2, §7); `a5r` is L0 call 1's (the name), so the page marks it pending.
 */
export const cli: { name: string; pending: string | undefined } = {
  name: "a5r",
  pending: "L0 call 1",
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
 * The footer's links elsewhere, as the mockup lists them. None exists yet (the repo is L0 call 4's,
 * the changelog L9's, the handle L0 call 1's): each leads nowhere until its `href` is set.
 */
export const elsewhere: { label: string; href: string | undefined; pending: string | undefined }[] =
  [
    { label: "GitHub", href: undefined, pending: "L0 call 4" },
    { label: "Changelog", href: undefined, pending: "L9" },
    { label: "@a5r", href: undefined, pending: "L0 call 1" },
  ];
