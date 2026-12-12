// The docs' sections, in the sidebar's order. A page says which it is in (its frontmatter's
// `section`) and where in it (`order`); the build refuses one naming a section not here.
export const sections = [
  { id: "start", title: "Getting started" },
  { id: "concepts", title: "Concepts" },
  { id: "agents", title: "Agents" },
  { id: "automation", title: "Automation" },
  { id: "reference", title: "Reference" },
  { id: "help", title: "Help" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export const sectionIds = sections.map((section) => section.id) as [SectionId, ...SectionId[]];

export const sectionTitle = (id: SectionId): string =>
  sections.find((section) => section.id === id)?.title ?? id;
