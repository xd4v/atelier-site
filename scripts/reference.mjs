// The docs' reference snapshot: what the product itself says about its MCP tools, its command and
// its keys, read from the oyez repo and written to src/content/reference/oyez.json, which is
// committed, so a change in the product shows here as a diff. Vercel builds without the oyez repo:
// the build reads the snapshot, never the repo. Run it after the product changes:
//
//   node scripts/reference.mjs [path to the oyez repo, ~/oyez by default]
//
// It builds `oyez` there (cargo, release), then asks it, in a scratch vault with a clean
// environment (no TASK_ID, no OYEZ_PANE: never this Mac's app, never David's vaults):
//
// - `oyez mcp`: its instructions, `tools/list`, and real answers and errors of the file tools;
// - `oyez help`: the command's own usage;
// - crates/app/src/keymap.rs: every default key, by Settings › Shortcuts' rows and groups;
// - crates/mcp/src/live.rs: which tools need the app.
//
// No dependency: Node's own child_process and fs.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync, mkdirSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";

const repo = process.argv[2] ?? join(homedir(), "oyez");
const out = new URL("../src/content/reference/oyez.json", import.meta.url);

const git = (/** @type {string[]} */ ...args) =>
  execFileSync("git", ["-C", repo, ...args], { encoding: "utf8" }).trim();
const branch = git("rev-parse", "--abbrev-ref", "HEAD");
const commit = git("rev-parse", "--short", "HEAD");
if (branch !== "main") console.warn(`reference: ${repo} is on ${branch}, not main`);
if (git("status", "--porcelain", "--", "crates")) {
  console.warn(
    `reference: ${repo} has changes in crates/ not committed; they are read as they are`,
  );
}

console.log(`reference: building oyez at ${commit}`);
execFileSync("cargo", ["build", "--release", "-q", "-p", "oyez-cli"], {
  cwd: repo,
  stdio: "inherit",
});
const oyez = join(repo, "target/release/oyez");

// A scratch home and vault, and nothing of this shell's environment but PATH.
const scratch = mkdtempSync(join(tmpdir(), "oyez-reference-"));
const home = join(scratch, "home");
const vault = join(scratch, "vault");
mkdirSync(home);
mkdirSync(join(vault, "boards"), { recursive: true });
const env = { HOME: home, PATH: "/usr/bin:/bin", OYEZ_VAULT: vault };

// What a reader sees in an answer: the default vault, a fixed date, not the scratch folder's.
const today = new Date().toISOString().slice(0, 10);
/** @param {string} text */
const plain = (text) =>
  text
    .replaceAll(`/private${vault}`, "~/oyez")
    .replaceAll(vault, "~/oyez")
    .replaceAll(today, "2026-12-01");

// The MCP server: initialize, list, then each call in turn, as an agent would.
/** @type {Array<[string, Record<string, unknown>]>} */
const calls = [
  ["create_board", { name: "web" }],
  [
    "create_task",
    { board: "web", title: "Fix token refresh race", spec: "Two tabs refresh at once." },
  ],
  ["list_boards", {}],
  ["list_tasks", { board: "web" }],
  ["get_task", { task: "web/fix-token-refresh" }],
  ["update_task", { task: "fix-token-refresh", status: "ongoing" }],
  ["create_board", { name: "web" }],
  ["create_task", { board: "web" }],
  [
    "create_task",
    { board: "web", title: "Refresh the session token before it expires, not after" },
  ],
  ["get_task", { task: "nope" }],
  ["update_task", { task: "fix-token-refresh", status: "shipping" }],
  ["run", { command: "cargo test" }],
];
const requests = [
  {
    jsonrpc: "2.0",
    id: 0,
    method: "initialize",
    params: {
      protocolVersion: "2025-06-18",
      capabilities: {},
      clientInfo: { name: "docs", version: "0" },
    },
  },
  { jsonrpc: "2.0", id: 1, method: "tools/list" },
  ...calls.map(([name, args], i) => ({
    jsonrpc: "2.0",
    id: i + 2,
    method: "tools/call",
    params: { name, arguments: args },
  })),
];
const replies = new Map(
  execFileSync(oyez, ["mcp"], {
    env,
    input: requests.map((request) => JSON.stringify(request)).join("\n") + "\n",
    encoding: "utf8",
  })
    .trim()
    .split("\n")
    .map((line) => JSON.parse(line))
    .map((reply) => [reply.id, reply.result]),
);

const live = [
  ...readFileSync(join(repo, "crates/mcp/src/live.rs"), "utf8").matchAll(/name: "(\w+)"/g),
].map((match) => match[1]);
/** @type {Array<{name: string, description: string, inputSchema: {properties?: Record<string, {type: string, description: string}>, required?: string[]}}>} */
const listed = replies.get(1).tools;
const tools = listed.map((tool) => ({
  name: tool.name,
  description: tool.description,
  live: live.includes(tool.name),
  params: Object.entries(tool.inputSchema.properties ?? {}).map(([name, schema]) => ({
    name,
    type: schema.type,
    required: (tool.inputSchema.required ?? []).includes(name),
    description: schema.description,
  })),
}));
const examples = calls.map(([tool, args], i) => {
  const result = replies.get(i + 2);
  const text = result.content.map((/** @type {{text: string}} */ part) => part.text).join("\n");
  return { tool, arguments: args, error: result.isError === true, answer: plain(text) };
});

const help = execFileSync(oyez, ["help"], { env, encoding: "utf8" });

// The keymap: every default binding, then Settings › Shortcuts' rows, in its groups.
const keymap = readFileSync(join(repo, "crates/app/src/keymap.rs"), "utf8");
const bindings = [...keymap.matchAll(/bind\(Command::(\w+), "([^"]+)", Scope::(\w+)\)/g)].map(
  (match) => ({
    command: match[1],
    keys: match[2],
    scope: match[3],
  }),
);
const rows = [...keymap.matchAll(/row\((\w+), "((?:[^"\\]|\\.)*)", &\[([\w, ]+)\]\)/g)].map(
  (match) => ({
    group: match[1].toLowerCase(),
    label: match[2].replace(/\\u\{2019\}/g, "’"),
    commands: match[3].split(",").map((command) => command.trim()),
  }),
);
if (!bindings.length || !rows.length)
  throw new Error("reference: keymap.rs read nothing; has it changed shape?");

// GPUI's notation (`alt-shift-cmd-left`) as a Mac menu says it (⌥⇧⌘←), modifiers in Apple's order.
const glyphs = /** @type {Record<string, string>} */ ({
  up: "↑",
  down: "↓",
  left: "←",
  right: "→",
  enter: "↵",
  backspace: "⌫",
  escape: "esc",
  tab: "⇥",
  "{": "⇧[",
  "}": "⇧]",
});
/** @param {string} keys */
const said = (keys) => {
  const parts = keys.split(/-(?=.)/);
  const key = parts.pop() ?? "";
  const held = new Set(parts);
  let words = ["ctrl", "alt", "shift", "cmd"]
    .filter((modifier) => held.has(modifier))
    .map((modifier) => ({ ctrl: "⌃", alt: "⌥", shift: "⇧", cmd: "⌘" })[modifier])
    .join("");
  let end = glyphs[key] ?? (key.length === 1 ? key.toUpperCase() : key);
  // ⇧ said by the key itself (`{` is ⇧[) goes with the other modifiers, in their order.
  if (end.startsWith("⇧") && end.length > 1) {
    words = words.replace("⌘", "⇧⌘").replace("⇧⇧", "⇧");
    if (!words.includes("⇧")) words += "⇧";
    end = end.slice(1);
  }
  return words + end;
};

const where = /** @type {Record<string, string>} */ ({
  App: "anywhere",
  Board: "on a board",
  Space: "in a space",
  Terminal: "in a terminal",
  Form: "in a sheet",
  Dialog: "in a dialog",
  Palette: "in go to, commands and search",
  Diff: "in the diff",
  Check: "in a hook's output",
  Markdown: "in a markdown file",
  Settings: "in Settings",
  Text: "in text you type",
});
/** @param {string} command */
const keysOf = (command) => bindings.filter((binding) => binding.command === command);
const shortcuts = rows.map((row) => {
  if (row.commands.length > 1) {
    const first = keysOf(row.commands[0] ?? "")[0];
    const last = keysOf(row.commands.at(-1) ?? "")[0];
    return {
      group: row.group,
      label: row.label,
      keys: [`${said(first?.keys ?? "")} to ${said(last?.keys ?? "")}`],
      where: where[first?.scope ?? "App"],
    };
  }
  const bound = keysOf(row.commands[0] ?? "");
  return {
    group: row.group,
    label: row.label,
    keys: [...new Set(bound.map((binding) => said(binding.keys)))],
    where: [...new Set(bound.map((binding) => where[binding.scope]))].join(", "),
  };
});
// The keys no row of Settings › Shortcuts names: a board's selection, a sheet's, the palettes'.
const named = new Set(rows.flatMap((row) => row.commands));
const other = bindings
  .filter((binding) => !named.has(binding.command))
  .map((binding) => ({
    command: binding.command
      .replace(/(?<=[a-z])(?=[A-Z0-9])/g, " ")
      .replace(/ (\w)/g, (_, c) => ` ${c.toLowerCase()}`),
    keys: said(binding.keys),
    where: where[binding.scope],
  }));

const snapshot = {
  "//": "Written by scripts/reference.mjs from the oyez repo; never edited by hand.",
  commit,
  mcp: {
    server: replies.get(0).serverInfo.name,
    instructions: replies.get(0).instructions,
    tools,
    examples,
  },
  cli: { help: plain(help) },
  shortcuts,
  keys: other,
};
mkdirSync(new URL(".", out), { recursive: true });
writeFileSync(out, JSON.stringify(snapshot, null, 2) + "\n");
rmSync(scratch, { recursive: true, force: true });
console.log(
  `reference: ${tools.length} tools, ${shortcuts.length} shortcuts, ${other.length} other keys, from ${commit}`,
);
