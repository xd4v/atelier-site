// A doc as Markdown, for whoever reads it as text (an agent, an answer engine): its title, its
// description as its opening, then its body, reference tables filled, links made whole so they
// hold outside the site. Served at its address plus `.md`, and joined in llms-full.txt.
import { href, type Doc } from "./pages";

export function asMarkdown(doc: Doc, site: URL): string {
  const body = (doc.body ?? "")
    .replace(/<!--[\s\S]*?-->\n?/g, "")
    .replace(/\]\(\//g, `](${site.origin}/`)
    .trim();
  return `# ${doc.data.title}\n\n${doc.data.description}\n\nSource: ${new URL(href(doc), site).href}\n\n${body}\n`;
}
