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
  price: "free for solo use",
  pending: "L0 call 3",
  agents: "Claude Code, Codex, pi and any CLI agent",
};
