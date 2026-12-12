// The search's index, made as the site is built: each part of each doc (its opening, then each
// h2 and h3) with its page, its section, its heading, its address at the heading's anchor and its
// words. Served from the site itself, so the policy stays 'self' (src/docs/search.ts fetches it).
import type { APIRoute } from "astro";
import { render } from "astro:content";
import type { Record } from "../../docs/match";
import { href, ordered } from "../../docs/pages";
import { sectionTitle } from "../../docs/sections";
import { parts, plain } from "../../docs/text";

export const GET: APIRoute = async () => {
  const records: Record[] = [];
  for (const doc of await ordered()) {
    const { headings } = await render(doc);
    for (const part of parts(doc.body ?? "", headings)) {
      const text = plain(part.heading ? part.markdown : `${doc.data.description} ${part.markdown}`);
      records.push({
        page: doc.data.title,
        section: sectionTitle(doc.data.section),
        heading: part.heading,
        url: part.anchor ? `${href(doc)}#${part.anchor}` : href(doc),
        text,
      });
    }
  }
  return new Response(JSON.stringify(records), {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
};
