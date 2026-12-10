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

/**
 * The quiet line under the hero's button (`docs/positioning.md` §7, the hero), a part each.
 * `install` waits on L0 call 2 too: no cask exists until signing lands, so the line leaves it out
 * until it is set (`brew install --cask atelier`, if the call keeps that name). `price` is L0 call
 * 3's (a promise or a direction, decisions.md §15), so the page marks it pending until made.
 */
export const underDownload: {
  install: string | undefined;
  price: { words: string; pending: string | undefined };
  agents: string;
} = {
  install: undefined,
  price: { words: "free for solo use", pending: "L0 call 3" },
  agents: "Claude Code, Codex, pi and any CLI agent",
};
