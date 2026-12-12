// A doc's Markdown read as plain words, and cut at its headings: what the search indexes, what the
// FAQ's structured data answers with. A reading of the Markdown the docs write (no HTML, no
// footnotes), not of all Markdown.

/** Markdown as the words a reader sees: marks, links' addresses, fences and tables' rules gone. */
export function plain(markdown: string): string {
  return markdown
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/^```.*$/gm, " ")
    .replace(/^\s*\|?\s*:?-{3,}.*$/gm, " ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*>\s?/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/(\*\*|__)(.+?)\1/g, "$2")
    .replace(/(?<![\w*])[*_]([^*_\n]+)[*_](?![\w*])/g, "$1")
    .replace(/`/g, "")
    .replace(/\s*\|\s*/g, " ")
    .replace(/\\([|*_`])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export type Part = { heading: string; anchor: string; depth: number; markdown: string };

/** A heading as the page rendered it: its level, its id, its words. */
export type Heading = { depth: number; slug: string; text: string };

/**
 * The parts of a doc: what comes before its first heading, then each h2 and h3 with what follows
 * it until the next. Each takes its anchor from the heading the page rendered (`headings`, in
 * order), so a result lands where the page's own link does.
 */
export function parts(markdown: string, headings: Heading[]): Part[] {
  const out: Part[] = [{ heading: "", anchor: "", depth: 1, markdown: "" }];
  const rendered = headings.filter((heading) => heading.depth === 2 || heading.depth === 3);
  let fenced = false;
  for (const line of markdown.split("\n")) {
    if (line.startsWith("```")) fenced = !fenced;
    const heading = fenced ? null : /^(#{2,3})\s+(.*)$/.exec(line);
    if (heading) {
      const said = rendered[out.length - 1];
      out.push({
        heading: said?.text ?? plain(heading[2] ?? ""),
        anchor: said?.slug ?? "",
        depth: heading[1]!.length,
        markdown: "",
      });
    } else {
      out[out.length - 1]!.markdown += `${line}\n`;
    }
  }
  return out;
}
