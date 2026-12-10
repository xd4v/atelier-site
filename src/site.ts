// What the page links to that is not settled in its copy: one place to change it.

/**
 * The download button's words and target. Pending L0 call 2 (David's): a DMG to early users, a
 * waitlist or the Homebrew cask, until signing lands (M6.1). Until then the button says "Get early
 * access" (`docs/positioning.md` §7, the hero) and leads nowhere: set `href` when the call is made.
 */
export const download: { label: string; href: string | undefined } = {
  label: "Get early access",
  href: undefined,
};
