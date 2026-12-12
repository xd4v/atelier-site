// The docs collection's loader: every Markdown file under src/content/docs, its reference lines
// filled from the product's snapshot (./reference.ts), rendered as Astro renders Markdown, its
// frontmatter checked against the collection's schema, and the date git last changed it. Our own,
// not Astro's glob loader, so what a page says, its `.md`, llms-full.txt and the search are one
// text: the Markdown as filled. Under `pnpm dev`, a change to a doc or to the snapshot loads again.
import type { Loader, LoaderContext } from "astro/loaders";
import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { lastChanged, shallowBoundary } from "./git";
import { finish } from "./html";
import { expand, type Snapshot } from "./reference";

/** The frontmatter block at a file's top, and the rest. */
export function split(source: string): { frontmatter: string; body: string } {
  const match = /^---\n([\s\S]*?)\n---\n?/.exec(source);
  return match
    ? { frontmatter: match[1] ?? "", body: source.slice(match[0].length) }
    : { frontmatter: "", body: source };
}

export function docsLoader(): Loader {
  return {
    name: "oyez-docs",
    load: async (context: LoaderContext) => {
      const root = fileURLToPath(context.config.root);
      const folder = new URL("src/content/docs/", context.config.root);
      const snapshotFile = new URL("src/content/reference/oyez.json", context.config.root);

      const loadAll = async () => {
        const snapshot = JSON.parse(await readFile(snapshotFile, "utf8")) as Snapshot;
        const oldest = await shallowBoundary(root);
        // No folder is no page yet, not an error.
        const names = await readdir(folder, { recursive: true }).catch(() => [] as string[]);
        const files = names.filter((name: string) => name.endsWith(".md")).sort();
        context.store.clear();
        for (const name of files) {
          const filePath = `src/content/docs/${name}`;
          const source = await readFile(new URL(name, folder), "utf8");
          const { frontmatter, body } = split(source);
          const filled = expand(body, snapshot, filePath);
          const rendered = await context.renderMarkdown(`---\n${frontmatter}\n---\n${filled}`, {
            fileURL: new URL(name, folder),
          });
          const id = name.replace(/\.md$/, "");
          const updated = await lastChanged(root, [filePath], oldest);
          const data = await context.parseData({
            id,
            data: { ...rendered.metadata?.frontmatter, ...(updated ? { updated } : {}) },
            filePath,
          });
          context.store.set({
            id,
            data,
            body: filled,
            rendered: { ...rendered, html: finish(rendered.html) },
            filePath,
            digest: context.generateDigest(source + JSON.stringify(snapshot)),
          });
        }
      };

      await loadAll();
      context.watcher?.add(fileURLToPath(folder));
      context.watcher?.on("all", (_, path) => {
        if (path.startsWith(fileURLToPath(folder)) || path === fileURLToPath(snapshotFile)) {
          void loadAll();
        }
      });
    },
  };
}
