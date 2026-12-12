// The comment tool's store, for `pnpm dev` only (a Vite plugin, `apply: "serve"`): the page's
// Feedback part sends each note left on an element here, and this keeps them in
// feedback/comments.json (git ignores it), where the agent reads them. Each note holds its thread:
// the agent answers with POST /__feedback/reply ({ id, text, by: "agent" }), the person answers
// back from the page, and only the person resolves a note (DELETE /__feedback?id=). The built page
// never has it. No dependency: Node's own fs and the dev server's middleware.
//
// It serves the mockups too (docs/mockups), at /mockups/: an index, and each mockup with the
// comment tool put in before </body> (the file on disk stays as drawn), reloaded when its file
// changes. A note on a mockup is kept with the rest, its page `/mockups/<file>`.
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const file = new URL("../feedback/comments.json", import.meta.url);
const mockups = new URL("../docs/mockups/", import.meta.url);

// What a mockup is given: the tool, as Vite serves a module from src/ (its CSS with it).
const tool = '<script type="module" src="/src/components/feedback.ts"></script>';

/** @param {string} text */
const escape = (text) =>
  text.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] ?? c,
  );

/** Every mockup, by its file name and its <title>, with how many notes it has. */
async function index() {
  const names = (await readdir(mockups)).filter((name) => name.endsWith(".html")).sort();
  const comments = await load();
  const rows = await Promise.all(
    names.map(async (name) => {
      const html = await readFile(new URL(name, mockups), "utf8");
      const title = /<title>([^<]*)<\/title>/.exec(html)?.[1] ?? name;
      const notes = comments.filter((note) => note["page"] === `/mockups/${name}`).length;
      return `<li><a href="/mockups/${encodeURIComponent(name)}">${escape(title)}</a><span>${escape(name)}${notes ? ` · ${notes} note${notes === 1 ? "" : "s"}` : ""}</span></li>`;
    }),
  );
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Mockups</title><style>
body{margin:48px;background:#0e0f13;color:#e6e6ea;font:14px/1.6 "JetBrains Mono",monospace}
h1{font-size:14px;font-weight:600}ul{list-style:none;padding:0}li{display:flex;gap:24px;padding:8px 0;border-bottom:1px solid #1d1e24}
a{color:inherit}span{color:#8b8d98}
</style></head><body><h1>Mockups</h1><p>Open one, press C, click an element, say what to change.</p><ul>${rows.join("")}</ul></body></html>`;
}

/** @returns {Promise<Array<Record<string, unknown>>>} */
async function load() {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch {
    return [];
  }
}

/** @param {Array<Record<string, unknown>>} comments */
async function save(comments) {
  await mkdir(new URL(".", file), { recursive: true });
  await writeFile(file, JSON.stringify(comments, null, 2) + "\n");
}

/** @param {import("node:http").IncomingMessage} req */
async function body(req) {
  let text = "";
  for await (const chunk of req) text += chunk;
  return JSON.parse(text || "{}");
}

/** @returns {import("vite").Plugin} */
export function feedback() {
  return {
    name: "oyez-feedback",
    apply: "serve",
    configureServer(server) {
      const folder = fileURLToPath(mockups);
      server.watcher.add(folder);
      server.watcher.on("change", (changed) => {
        if (changed.startsWith(folder) && changed.endsWith(".html")) {
          server.ws.send({ type: "full-reload", path: `/mockups/${changed.slice(folder.length)}` });
        }
      });
      server.middlewares.use("/mockups", async (req, res, next) => {
        const name = decodeURIComponent(new URL(req.url ?? "", "http://x").pathname.slice(1));
        try {
          if (name === "") {
            res.setHeader("content-type", "text/html; charset=utf-8");
            res.end(await index());
          } else if (/^[\w.-]+\.html$/.test(name)) {
            const html = await readFile(new URL(name, mockups), "utf8");
            const end = html.lastIndexOf("</body>");
            res.setHeader("content-type", "text/html; charset=utf-8");
            res.end(end < 0 ? html + tool : html.slice(0, end) + tool + html.slice(end));
          } else {
            next();
          }
        } catch {
          next();
        }
      });
      server.middlewares.use("/__feedback", async (req, res) => {
        const send = (/** @type {unknown} */ value) => {
          res.setHeader("content-type", "application/json");
          res.end(JSON.stringify(value));
        };
        try {
          const comments = await load();
          const path = new URL(req.url ?? "", "http://x").pathname;
          if (req.method === "POST" && path === "/reply") {
            const { id, text, by } = await body(req);
            const note = comments.find((each) => each.id === id);
            if (!note || !text) {
              res.statusCode = 404;
              send({ error: `no note ${id}, or no text` });
              return;
            }
            const replies = Array.isArray(note["replies"]) ? note["replies"] : [];
            replies.push({
              by: by === "agent" ? "agent" : "you",
              at: new Date().toISOString(),
              text,
            });
            note["replies"] = replies;
            await save(comments);
            send(note);
          } else if (req.method === "POST") {
            const { selector, section, text, comment, page } = await body(req);
            const note = {
              id: Date.now().toString(36),
              at: new Date().toISOString(),
              page,
              section,
              selector,
              text,
              comment,
            };
            comments.push(note);
            await save(comments);
            send(note);
          } else if (req.method === "DELETE") {
            const id = new URL(req.url ?? "", "http://x").searchParams.get("id");
            await save(comments.filter((note) => note.id !== id));
            send({ ok: true });
          } else {
            send(comments);
          }
        } catch (error) {
          res.statusCode = 500;
          send({ error: String(error) });
        }
      });
    },
  };
}
