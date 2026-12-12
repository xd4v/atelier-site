// The docs: one collection, a page a Markdown file under src/content/docs (./docs/loader.ts).
// Every page has a title and a description, checked here as the site builds: they are its
// <title>, its meta description, its line in llms.txt and its Open Graph card.
import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { docsLoader } from "./docs/loader";
import { sectionIds } from "./docs/sections";

const docs = defineCollection({
  loader: docsLoader(),
  schema: z.object({
    /** The page's name: its h1, the sidebar's line, its <title> before `· oyez docs`. */
    title: z.string().min(2).max(60),
    /** Its answer in a sentence or two: the meta description, and llms.txt's line. */
    description: z.string().min(50).max(170),
    section: z.enum(sectionIds),
    /** Where in its section, smaller first. */
    order: z.number(),
    /** A shorter name for the sidebar, when the title is long. */
    nav: z.string().optional(),
    /** The FAQ: its h2s are questions, each answered by what follows (FAQPage, for search). */
    faq: z.boolean().default(false),
    /** When git last changed the file: the loader's, never written by hand. */
    updated: z.string().optional(),
  }),
});

export const collections = { docs };
