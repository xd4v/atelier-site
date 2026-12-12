// A doc's HTML, finished as the site is built (./loader.ts): two passes over what Astro's Markdown
// renders, small enough to read, no plugin and no dependency.
//
// - Each h2 and h3 (its id Astro's, made from its words, so a link holds while the heading reads
//   the same) ends with a link to itself, empty: its `#` is drawn by the docs' CSS, so the
//   heading's text stays its words alone for the table of contents and the search.
// - Each code block, as Prism marked it, sits in a frame with its language and a copy button,
//   drawn here; the button's script is ./copy.ts.

/** The languages a code block names, as its frame says them. */
const languages: Record<string, string> = {
  sh: "shell",
  bash: "shell",
  zsh: "shell",
  shell: "shell",
  yml: "yaml",
  yaml: "yaml",
  toml: "toml",
  json: "json",
  md: "markdown",
  markdown: "markdown",
  text: "text",
  ts: "typescript",
};

export function finish(html: string): string {
  return html
    .replace(
      /<h([23]) id="([^"]+)">([\s\S]*?)<\/h\1>/g,
      (_, level: string, id: string, words: string) =>
        `<h${level} id="${id}">${words}<a class="anchor" href="#${id}" aria-label="Link to this section"></a></h${level}>`,
    )
    .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/g, (pre) => {
      const language = /language-([\w-]+)/.exec(pre)?.[1] ?? "text";
      return `<div class="code"><div class="code-bar"><span>${languages[language] ?? language}</span><button class="copy" type="button">Copy</button></div>${pre}</div>`;
    });
}
