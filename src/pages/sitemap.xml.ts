// /sitemap.xml: the landing page and every doc, each with when git last changed it.
import type { APIRoute } from "astro";
import { fileURLToPath } from "node:url";
import { lastChanged, shallowBoundary } from "../docs/git";
import { href, ordered } from "../docs/pages";

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL("https://oyez.baussart.me");
  const root = fileURLToPath(new URL("../..", import.meta.url));
  const oldest = await shallowBoundary(root);
  const landing = await lastChanged(root, ["src/pages/index.astro", "src/sections"], oldest);
  const pages = [
    { url: base.href, lastmod: landing },
    ...(await ordered()).map((doc) => ({
      url: new URL(href(doc), base).href,
      lastmod: doc.data.updated,
    })),
  ];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.map(
      (page) =>
        `  <url><loc>${page.url}</loc>${page.lastmod ? `<lastmod>${page.lastmod.slice(0, 10)}</lastmod>` : ""}</url>`,
    ),
    "</urlset>",
    "",
  ];
  return new Response(xml.join("\n"), {
    headers: { "content-type": "application/xml; charset=utf-8" },
  });
};
