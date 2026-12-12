// The reference pages' tables, written from the product's own words: the snapshot
// scripts/reference.mjs takes of the oyez repo (src/content/reference/oyez.json). A doc asks for
// one with a line of its own, `<!-- reference: mcp-tools -->`, which the loader replaces with the
// Markdown made here, so the page, its `.md`, llms-full.txt and the search all read the same words.

export type Snapshot = {
  commit: string;
  mcp: {
    server: string;
    instructions: string;
    tools: {
      name: string;
      description: string;
      live: boolean;
      params: { name: string; type: string; required: boolean; description: string }[];
    }[];
    examples: {
      tool: string;
      arguments: Record<string, unknown>;
      error: boolean;
      answer: string;
    }[];
  };
  cli: { help: string };
  shortcuts: { group: string; label: string; keys: string[]; where: string }[];
  keys: { command: string; keys: string; where: string }[];
};

/** A table cell: its pipes escaped, its lines joined. */
const cell = (text: string) => text.replace(/\|/g, "\\|").replace(/\s*\n\s*/g, " ");

const table = (head: string[], rows: string[][]) =>
  [
    `| ${head.join(" | ")} |`,
    `| ${head.map(() => "---").join(" | ")} |`,
    ...rows.map((row) => `| ${row.map(cell).join(" | ")} |`),
  ].join("\n");

const json = (text: string) => {
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text;
  }
};

const fence = (language: string, text: string) => `\`\`\`${language}\n${text.trimEnd()}\n\`\`\``;

/** Every tool, a row each: the one-table summary. */
function toolsSummary(snapshot: Snapshot) {
  return table(
    ["Tool", "Needs", "What it does"],
    snapshot.mcp.tools.map((tool) => [
      `[\`${tool.name}\`](/docs/reference/mcp-tools#${tool.name})`,
      tool.live ? "the app" : "files",
      tool.description.split(/(?<=\.) /)[0] ?? tool.description,
    ]),
  );
}

/** Every tool in full: what it does, what it takes, a real answer, its errors. */
function toolsFull(snapshot: Snapshot) {
  return snapshot.mcp.tools
    .map((tool) => {
      const parts = [`### ${tool.name}`, tool.description];
      parts.push(
        tool.live
          ? "Needs the app: it acts in the agent's own task space, from its pane, over the app's socket."
          : "Works on files: the app need not be running.",
      );
      parts.push(
        tool.params.length
          ? table(
              ["Parameter", "Type", "Required", "What it is"],
              tool.params.map((param) => [
                `\`${param.name}\``,
                param.type,
                param.required ? "yes" : "no",
                param.description,
              ]),
            )
          : "It takes no parameters.",
      );
      const answers = snapshot.mcp.examples.filter((example) => example.tool === tool.name);
      const answer = answers.find((example) => !example.error);
      if (answer) {
        parts.push(
          `Called with \`${JSON.stringify(answer.arguments)}\`, it answered:`,
          fence("json", json(answer.answer)),
        );
      }
      const errors = answers.filter((example) => example.error);
      if (errors.length) {
        parts.push(
          "When it cannot, it says why, as an error the agent reads:",
          errors.map((error) => `- \`${error.answer}\``).join("\n"),
        );
      }
      return parts.join("\n\n");
    })
    .join("\n\n");
}

function instructions(snapshot: Snapshot) {
  return snapshot.mcp.instructions
    .split("\n")
    .map((line) => `> ${line}`)
    .join("\n");
}

/** `oyez help`, read into a table: each command, then the words beside it. */
function cli(snapshot: Snapshot) {
  const rows: [string, string][] = [];
  const flags: [string, string][] = [];
  for (const line of snapshot.cli.help.split("\n")) {
    const entry = /^ {2}(\S.*?)(?: {2,}(\S.*))?$/.exec(line);
    const more = /^ {20,}(\S.*)$/.exec(line);
    if (more && rows.length) {
      const last = rows[rows.length - 1]!;
      last[1] = `${last[1]} ${more[1]}`.trim();
    } else if (entry) {
      const [, usage, words] = entry;
      (usage!.startsWith("--") ? flags : rows).push([usage!, words ?? ""]);
    }
  }
  return [
    table(
      ["Command", "What it does"],
      rows.map(([usage, words]) => [`\`oyez ${usage}\``, words]),
    ),
    "Every command takes these:",
    table(
      ["Option", "What it is"],
      flags.map(([usage, words]) => [`\`${usage}\``, words]),
    ),
  ].join("\n\n");
}

function cliHelp(snapshot: Snapshot) {
  return fence("text", snapshot.cli.help);
}

function shortcuts(snapshot: Snapshot) {
  const groups = [...new Set(snapshot.shortcuts.map((row) => row.group))];
  return groups
    .map((group) =>
      [
        `### ${group[0]!.toUpperCase()}${group.slice(1)}`,
        table(
          ["What", "Keys", "Where"],
          snapshot.shortcuts
            .filter((row) => row.group === group)
            .map((row) => [row.label, row.keys.join(" or "), row.where]),
        ),
      ].join("\n\n"),
    )
    .join("\n\n");
}

function keys(snapshot: Snapshot) {
  const merged = new Map<string, { command: string; keys: string; where: string[] }>();
  for (const key of snapshot.keys) {
    const at = `${key.command} ${key.keys}`;
    const known = merged.get(at);
    if (known) known.where.push(key.where);
    else merged.set(at, { command: key.command, keys: key.keys, where: [key.where] });
  }
  return table(
    ["What", "Keys", "Where"],
    [...merged.values()].map((key) => [key.command, key.keys, key.where.join(", ")]),
  );
}

const writers: Record<string, (snapshot: Snapshot) => string> = {
  "mcp-summary": toolsSummary,
  "mcp-tools": toolsFull,
  "mcp-instructions": instructions,
  cli,
  "cli-help": cliHelp,
  shortcuts,
  keys,
};

/** `body` with each `<!-- reference: name -->` line replaced by its Markdown. */
export function expand(body: string, snapshot: Snapshot, file: string): string {
  return body.replace(/^<!-- reference: ([\w-]+) -->$/gm, (_, name: string) => {
    const write = writers[name];
    if (!write) throw new Error(`${file}: no reference called ${name}`);
    return write(snapshot);
  });
}
