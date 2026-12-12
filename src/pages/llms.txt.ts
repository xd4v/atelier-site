// /llms.txt (llmstxt.org): what oyez is in a few lines, then every doc with its one line and the
// address of its Markdown, for a model to read before it answers about oyez.
import type { APIRoute } from "astro";
import { grouped, markdownHref, ordered } from "../docs/pages";

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL("https://oyez.baussart.me");
  const docs = await ordered();
  const lines = [
    "# oyez",
    "",
    "> oyez is a native Mac workspace for running coding agents (Claude Code, Codex, pi and any CLI agent). Every task is a markdown file on a board, opens in its own space of terminal panes on its own git branch, and one dot says whether its agent is working or waiting on you.",
    "",
    "oyez runs agents where you can see them: you start them in its terminal panes, it never starts or prompts one. Boards are folders, tasks are markdown files, all of it plain files in a git repository you own (a vault). Agents read and change tasks, and run commands in panes you can watch, through oyez's MCP server (`oyez mcp`) and its command line (`oyez`). It has no AI of its own, no account and no telemetry.",
    "",
    ...grouped(docs).flatMap((section) => [
      `## ${section.title}`,
      "",
      ...section.docs.map(
        (doc) =>
          `- [${doc.data.title}](${new URL(markdownHref(doc), base).href}): ${doc.data.description}`,
      ),
      "",
    ]),
    "## Optional",
    "",
    `- [Every doc in one file](${new URL("/llms-full.txt", base).href}): all of the above, as one Markdown file.`,
    `- [oyez](${base.href}): the landing page.`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
};
