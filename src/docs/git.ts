// When git last changed a file: a doc's "Updated", the sitemap's lastmod. Read as the site is
// built, from this repo's history.
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);

/**
 * The oldest commit a shallow clone has (a build server's): a file last changed before it would
 * read as changed then, so its date is not said. None in a whole clone.
 */
export async function shallowBoundary(root: string): Promise<string | undefined> {
  try {
    const { stdout } = await run("git", ["rev-parse", "--is-shallow-repository"], { cwd: root });
    if (stdout.trim() !== "true") return undefined;
    const { stdout: oldest } = await run("git", ["rev-list", "--max-parents=0", "HEAD"], {
      cwd: root,
    });
    return oldest.trim().split("\n")[0];
  } catch {
    return undefined;
  }
}

/** When git last changed any of `paths`, as an ISO date; none when git cannot say. */
export async function lastChanged(
  root: string,
  paths: string[],
  oldest?: string,
): Promise<string | undefined> {
  try {
    const { stdout } = await run("git", ["log", "-1", "--format=%H %cI", "--", ...paths], {
      cwd: root,
    });
    const [hash, date] = stdout.trim().split(" ");
    if (!hash || !date || hash === oldest) return undefined;
    return date;
  } catch {
    return undefined;
  }
}
