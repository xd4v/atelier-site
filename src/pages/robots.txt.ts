// /robots.txt: every crawler may read the site, the answer engines' by name (David, 12 December
// 2026: the docs are written for them too), and all are pointed at the sitemap. /frame is a page
// for review only.
import type { APIRoute } from "astro";

const answerEngines = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Meta-ExternalAgent",
  "Amazonbot",
  "DuckAssistBot",
  "MistralAI-User",
  "cohere-ai",
];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL("https://oyez.baussart.me");
  const rules = ["Allow: /", "Disallow: /frame"];
  const text = [
    "User-agent: *",
    ...rules,
    "",
    "# Answer engines, by name: welcome.",
    ...answerEngines.map((agent) => `User-agent: ${agent}`),
    ...rules,
    "",
    `Sitemap: ${new URL("/sitemap.xml", base).href}`,
    "",
  ];
  return new Response(text.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
};
