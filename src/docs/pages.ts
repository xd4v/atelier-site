// The docs as the site reads them: in the sidebar's order, each with its address.
import { getCollection, type CollectionEntry } from "astro:content";
import { sections, sectionTitle, type SectionId } from "./sections";

export type Doc = CollectionEntry<"docs">;

/** Its address: /docs for the first page, else /docs/<its path>, never with a trailing slash. */
export const href = (doc: Doc): string => (doc.id === "index" ? "/docs" : `/docs/${doc.id}`);

/** Its Markdown's address: the same, plus `.md`. */
export const markdownHref = (doc: Doc): string => `${href(doc)}.md`;

/** Every page, section by section in the sidebar's order, then by its `order`. */
export async function ordered(): Promise<Doc[]> {
  const rank = (id: SectionId) => sections.findIndex((section) => section.id === id);
  return (await getCollection("docs")).sort(
    (a, b) =>
      rank(a.data.section) - rank(b.data.section) ||
      a.data.order - b.data.order ||
      a.id.localeCompare(b.id),
  );
}

/** The sidebar: each section with its pages. A section with none is left out. */
export function grouped(docs: Doc[]): { id: SectionId; title: string; docs: Doc[] }[] {
  return sections
    .map((section) => ({
      id: section.id,
      title: sectionTitle(section.id),
      docs: docs.filter((doc) => doc.data.section === section.id),
    }))
    .filter((section) => section.docs.length);
}

/** The full name of a page, for a tab and a search result: `MCP server · oyez docs`. */
export const fullTitle = (doc: Doc): string =>
  doc.id === "index" ? "oyez docs" : `${doc.data.title} · oyez docs`;
