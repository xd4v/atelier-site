// /llms-full.txt: every doc as Markdown, in the sidebar's order, in one file, for a model to read
// whole (src/docs/markdown.ts writes each).
import type { APIRoute } from "astro";
import { asMarkdown } from "../docs/markdown";
import { ordered } from "../docs/pages";

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL("https://oyez.baussart.me");
  const docs = await ordered();
  // Each doc a level down, under the file's own title; a fence's lines (a shell comment) left be.
  const demote = (markdown: string) => {
    let fenced = false;
    return markdown
      .split("\n")
      .map((line) => {
        if (line.startsWith("```")) fenced = !fenced;
        return !fenced && /^#{1,5} /.test(line) ? `#${line}` : line;
      })
      .join("\n");
  };
  const text = docs.map((doc) => demote(asMarkdown(doc, base)));
  return new Response(`# oyez docs\n\n${text.join("\n---\n\n")}`, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
};
