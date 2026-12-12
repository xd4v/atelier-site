// The site's cards, for a link shared (Open Graph, X): public/og/oyez.png for the landing page and
// public/og/docs.png for the docs, 1200 by 630. Each is the brand's social card (oyez repo,
// positioning.md §8: bone grounds for the card, the bright card in a dark feed): the box, night on
// bone, then the words in Oyez Display capitals and a line of mono. Drawn as HTML with the site's
// own fonts and shot by headless Chrome, as the oyez repo's `cargo xtask shot` does. Run it again
// when the words change: node scripts/og.mjs
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const root = fileURLToPath(new URL("..", import.meta.url));
const fonts = join(root, "src/assets/fonts");
const out = join(root, "public/og");

// The box's outline, as Mark.astro draws it (the working masters, brand/oyez/assets/Logos).
const mark = readFileSync(join(root, "src/components/Mark.astro"), "utf8");
const letters = /<g class="letters">([\s\S]*?)<\/g>/.exec(mark)?.[1];
if (!letters) throw new Error("og: Mark.astro's letters not found");

const cards = [
  {
    file: "oyez.png",
    words: ["Never leave", "an agent", "waiting."],
    line: "a native Mac workspace for running coding agents",
  },
  {
    file: "docs.png",
    words: ["Docs"],
    line: "boards, tasks, agents, the MCP server and the oyez command",
  },
];

const page = (/** @type {{words: string[], line: string}} */ card) => `<!doctype html>
<html><head><meta charset="utf-8"><style>
@font-face { font-family: "Oyez Display"; src: url("file://${fonts}/OyezDisplay.woff2"); font-weight: 900; }
@font-face { font-family: "JetBrains Mono"; src: url("file://${fonts}/JetBrainsMono-Regular.woff2"); }
html, body { margin: 0; width: 1200px; height: 630px; background: #ece8df; color: #0e0f13; }
body { box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-between; padding: 64px 72px; }
svg { width: 220px; height: auto; display: block; }
.slab { fill: #0e0f13; }
.letters { fill: #ece8df; }
.ring { fill: none; stroke: #ece8df; }
h1 { margin: 0; font: 900 ${card.words.length > 1 ? 112 : 220}px/0.86 "Oyez Display"; letter-spacing: -0.045em; text-transform: uppercase; font-feature-settings: "case"; }
p { margin: 24px 0 0; font: 26px "JetBrains Mono"; color: #5b574f; }
</style></head><body>
<svg viewBox="-34 -36 522 172"><rect x="-34" y="-36" width="522" height="172" class="slab"/><g class="letters">${letters}</g></svg>
<div><h1>${card.words.join("<br>")}</h1><p>${card.line}</p></div>
</body></html>`;

mkdirSync(out, { recursive: true });
const scratch = mkdtempSync(join(tmpdir(), "oyez-og-"));
for (const card of cards) {
  const html = join(scratch, card.file.replace(".png", ".html"));
  writeFileSync(html, page(card));
  execFileSync(
    chrome,
    [
      "--headless=new",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--window-size=1200,630",
      `--screenshot=${join(out, card.file)}`,
      `file://${html}`,
    ],
    { stdio: "ignore" },
  );
  console.log(`og: public/og/${card.file}`);
}
rmSync(scratch, { recursive: true, force: true });
