// Every doc as Markdown, at its address plus `.md` (/docs/agents/mcp.md, /docs.md for the first):
// for an agent or an answer engine, which reads text better than a page (src/docs/markdown.ts).
import type { APIRoute, GetStaticPaths } from "astro";
import { asMarkdown } from "../docs/markdown";
import { href, ordered, type Doc } from "../docs/pages";

export const getStaticPaths = (async () =>
  (await ordered()).map((doc) => ({
    params: { doc: href(doc).slice(1) },
    props: { doc },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ doc: Doc }> = ({ props, site }) =>
  new Response(asMarkdown(props.doc, site ?? new URL("https://oyez.baussart.me")), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
