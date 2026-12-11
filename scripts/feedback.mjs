// The comment tool's store, for `pnpm dev` only (a Vite plugin, `apply: "serve"`): the page's
// Feedback part sends each note left on an element here, and this keeps them in
// feedback/comments.json (git ignores it), where the agent reads them. Each note holds its thread:
// the agent answers with POST /__feedback/reply ({ id, text, by: "agent" }), the person answers
// back from the page, and only the person resolves a note (DELETE /__feedback?id=). The built page
// never has it. No dependency: Node's own fs and the dev server's middleware.
import { mkdir, readFile, writeFile } from "node:fs/promises";

const file = new URL("../feedback/comments.json", import.meta.url);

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
    name: "atelier-feedback",
    apply: "serve",
    configureServer(server) {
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
