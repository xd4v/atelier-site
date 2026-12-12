#!/usr/bin/env python3
"""The world the loop is recorded in (docs/video/script.md): a home of its own for a second oyez,
the `acme` vault, its `web` repo with a history, pi pointed at the scripted model, and the
stand-in commands. Made fresh for every take, outside this repo, at ~/oyez-video; nothing of
David's is read or written.

    python3 scripts/video/world.py
"""

import json
import os
import shutil
import struct
import subprocess
import time
import zlib
from pathlib import Path

HERE = Path(__file__).resolve().parent
WORLD = Path.home() / "oyez-video"
HOME = WORLD / "home"
VAULT = HOME / "acme"
CODE = HOME / "code" / "web"
REMOTE = WORLD / "remote" / "web.git"
TAKE = WORLD / "take"
SUPPORT = HOME / "Library" / "Application Support" / "oyez"
OYEZ = "/Applications/oyez.app/Contents/MacOS/oyez"
MODEL_PORT = 8765
ADDRESS = "github.com/acme/web"
ME = "xd4v"
NOW = time.time()
MINUTE, HOUR, DAY = 60, 3600, 86400

# The template's line under `## Implementation`, as David's vault writes it.
IMPLEMENTATION_NOTE = (
    "<!-- the agent moves the task as its work goes, without asking: to ongoing when it starts the "
    "work, to review with its summary of the work here (rewritten each time), to done when the person "
    "says it is merged, or straight to done with its summary when there is nothing to merge -->"
)


def write(path: Path, text: str, mode: int | None = None, ago: float | None = None) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text)
    if mode is not None:
        path.chmod(mode)
    if ago is not None:
        os.utime(path, (NOW - ago, NOW - ago))


def git(cwd: Path, *args: str, when: float | None = None, who: tuple[str, str] | None = None) -> str:
    env = {"HOME": str(HOME), "PATH": "/usr/bin:/bin:/opt/homebrew/bin", "GIT_CONFIG_NOSYSTEM": "1"}
    if when is not None:
        stamp = time.strftime("%Y-%m-%dT%H:%M:%S%z", time.localtime(when))
        env |= {"GIT_AUTHOR_DATE": stamp, "GIT_COMMITTER_DATE": stamp}
    if who is not None:
        env |= {"GIT_AUTHOR_NAME": who[0], "GIT_AUTHOR_EMAIL": who[1]}
        env |= {"GIT_COMMITTER_NAME": who[0], "GIT_COMMITTER_EMAIL": who[1]}
    done = subprocess.run(["git", *args], cwd=cwd, env=env, capture_output=True, text=True)
    if done.returncode != 0:
        raise SystemExit(f"git {' '.join(args)} in {cwd}: {done.stderr}")
    return done.stdout


# ---- the repo: acme/web, a TypeScript web app most developers know --------------------------

PACKAGE = """{
  "name": "web",
  "private": true,
  "packageManager": "pnpm@10.18.0",
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "test": "vitest run",
    "e2e": "playwright test",
    "typecheck": "tsc --noEmit",
    "db:generate": "drizzle-kit generate",
    "db:check": "drizzle-kit check",
    "db:migrate": "tsx db/migrate.ts"
  },
  "dependencies": {
    "drizzle-orm": "0.44.5",
    "next": "15.5.2",
    "postgres": "3.4.7",
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "stripe": "18.5.0",
    "zod": "4.1.5"
  },
  "devDependencies": {
    "@playwright/test": "1.55.0",
    "@types/react": "18.3.23",
    "drizzle-kit": "0.31.4",
    "tsx": "4.20.5",
    "typescript": "5.9.2",
    "vitest": "3.2.4"
  }
}
"""

SCHEMA = """import { integer, pgTable, serial, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const sessions = pgTable("sessions", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: integer("user_id")
    .references(() => users.id)
    .notNull(),
  expiresAt: timestamp("expires_at").notNull(),
});

export const memberships = pgTable("memberships", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .references(() => users.id)
    .notNull(),
  projectId: integer("project_id").notNull(),
  role: text("role", { enum: ["owner", "member"] }).notNull(),
});

export const invoices = pgTable("invoices", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .references(() => users.id)
    .notNull(),
  stripeId: text("stripe_id").notNull().unique(),
  amount: integer("amount").notNull(),
  paidAt: timestamp("paid_at"),
});
"""

MIGRATE = """import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";

const client = postgres(process.env.DATABASE_URL!, { max: 1 });
await migrate(drizzle(client), { migrationsFolder: "db/migrations" });
await client.end();
"""

CART = """"use client";

import { useEffect, useState } from "react";
import { loadCart, type Cart } from "@/lib/cart";
import { formatMoney } from "@/lib/money";

export function CartSummary() {
  const [cart, setCart] = useState<Cart>({ items: [], total: 0 });

  useEffect(() => {
    loadCart().then(setCart);
  }, []);

  return (
    <section data-testid="cart">
      <ul>
        {cart.items.map((item) => (
          <li key={item.sku}>
            {item.name} <span>{formatMoney(item.price)}</span>
          </li>
        ))}
      </ul>
      <p data-testid="cart-total">Total: {formatMoney(cart.total)}</p>
    </section>
  );
}
"""

CHECKOUT_SPEC = """import { expect, test } from "@playwright/test";
import { addToCart, signIn } from "./helpers";

test("checkout shows the cart's total", async ({ page }) => {
  await signIn(page, "ada@acme.dev");
  await addToCart(page, ["pro-monthly", "seat-pack-5"]);
  await page.goto("/checkout");
  const total = await page.getByTestId("cart-total").textContent();
  expect(total).toBe("Total: $42.00");
});

test("checkout asks for a card", async ({ page }) => {
  await signIn(page, "ada@acme.dev");
  await addToCart(page, ["pro-monthly"]);
  await page.goto("/checkout");
  await page.getByRole("button", { name: "Pay $29.00" }).click();
  await expect(page.getByText("Your card number is incomplete.")).toBeVisible();
});
"""

FILES = {
    "package.json": PACKAGE,
    "tsconfig.json": '{\n  "compilerOptions": {\n    "target": "ES2022",\n    "strict": true,\n    "jsx": "preserve",\n    "moduleResolution": "bundler",\n    "paths": { "@/*": ["./*"] }\n  }\n}\n',
    "README.md": "# acme web\n\nThe app and its API: Next.js, Postgres (Drizzle), Stripe.\n\n```sh\npnpm install\ncp .env.example .env\npnpm db:migrate\npnpm dev\n```\n",
    ".env.example": "DATABASE_URL=postgres://acme:acme@localhost:5432/acme_dev\nSTRIPE_SECRET_KEY=sk_test_...\n",
    ".gitignore": "node_modules/\n.next/\n.env\ntest-results/\n",
    "db/schema.ts": SCHEMA,
    "db/migrate.ts": MIGRATE,
    "db/migrations/0011_invoices_paid_at.sql": 'ALTER TABLE "invoices" ADD COLUMN "paid_at" timestamp;\n',
    "lib/db.ts": 'import { drizzle } from "drizzle-orm/postgres-js";\nimport postgres from "postgres";\nimport * as schema from "@/db/schema";\n\nexport const db = drizzle(postgres(process.env.DATABASE_URL!), { schema });\n',
    "lib/money.ts": 'export function formatMoney(cents: number): string {\n  return `$${(cents / 100).toFixed(2)}`;\n}\n',
    "lib/cart.ts": 'export type Cart = { items: { sku: string; name: string; price: number }[]; total: number };\n\nexport async function loadCart(): Promise<Cart> {\n  const response = await fetch("/api/cart", { cache: "no-store" });\n  return response.json();\n}\n',
    "lib/session.ts": 'import { cookies } from "next/headers";\n\nexport async function currentUser() {\n  const id = (await cookies()).get("session")?.value;\n  return id ? findSession(id) : null;\n}\n',
    "app/layout.tsx": 'export default function RootLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <html lang="en">\n      <body>{children}</body>\n    </html>\n  );\n}\n',
    "app/page.tsx": 'export default function Home() {\n  return <h1>Your projects</h1>;\n}\n',
    "app/checkout/page.tsx": 'import { CartSummary } from "./cart";\n\nexport default function Checkout() {\n  return <CartSummary />;\n}\n',
    "app/checkout/cart.tsx": CART,
    "app/settings/page.tsx": 'export default function Settings() {\n  return <h1>Settings</h1>;\n}\n',
    "app/api/login/route.ts": 'import { z } from "zod";\n\nconst Login = z.object({ email: z.email(), password: z.string().min(8) });\n\nexport async function POST(request: Request) {\n  const body = Login.parse(await request.json());\n  return signIn(body.email, body.password);\n}\n',
    "app/api/cart/route.ts": 'import { currentUser } from "@/lib/session";\n\nexport async function GET() {\n  const user = await currentUser();\n  return Response.json(await cartOf(user));\n}\n',
    "tests/checkout.spec.ts": CHECKOUT_SPEC,
    "tests/login.test.ts": 'import { describe, expect, it } from "vitest";\n\ndescribe("POST /api/login", () => {\n  it("refuses a short password", async () => {\n    expect(await login("ada@acme.dev", "short")).toMatchObject({ status: 400 });\n  });\n});\n',
}

# Who made the repo, and when: a small team over a few weeks.
PEOPLE = {
    "xd4v": ("David Baussart", "david@acme.dev"),
    "mira-o": ("Mira Okafor", "mira@acme.dev"),
    "tomasz-w": ("Tomasz Wilk", "tomasz@acme.dev"),
    "jules-r": ("Jules Roy", "jules@acme.dev"),
}

HISTORY = [
    (30 * DAY, "mira-o", "chore: next 15, drizzle, vitest", ["package.json", "tsconfig.json", "README.md", ".gitignore"]),
    (27 * DAY, "tomasz-w", "feat(db): users, sessions, memberships", ["db/schema.ts", "db/migrate.ts", "lib/db.ts", ".env.example"]),
    (21 * DAY, "xd4v", "feat: sign in", ["lib/session.ts", "app/api/login/route.ts", "tests/login.test.ts", "app/layout.tsx", "app/page.tsx"]),
    (12 * DAY, "jules-r", "feat(billing): checkout and invoices", ["lib/money.ts", "lib/cart.ts", "app/checkout/page.tsx", "app/checkout/cart.tsx", "app/api/cart/route.ts", "tests/checkout.spec.ts"]),
    (3 * DAY, "mira-o", "feat(billing): invoices.paid_at", ["db/migrations/0011_invoices_paid_at.sql"]),
    (1 * DAY, "xd4v", "feat: settings page", ["app/settings/page.tsx"]),
]

EMPTY_STATE = """import Link from "next/link";

// A project with nothing in it yet: what to do first, and the one button that does it.
export function EmptyProject({ name }: { name: string }) {
  return (
    <section className="empty">
      <h2>{name} is empty</h2>
      <p>Import a CSV, connect Stripe, or invite a teammate to start.</p>
      <ul>
        <li>
          <Link href="./import">Import a CSV</Link>
        </li>
        <li>
          <Link href="./integrations/stripe">Connect Stripe</Link>
        </li>
        <li>
          <Link href="./members/invite">Invite a teammate</Link>
        </li>
      </ul>
    </section>
  );
}
"""


def make_repo() -> None:
    REMOTE.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["git", "init", "--bare", "-q", "-b", "main", str(REMOTE)], check=True)
    CODE.mkdir(parents=True)
    git(CODE, "init", "-q", "-b", "main")
    git(CODE, "remote", "add", "origin", f"https://{ADDRESS}.git")
    for ago, who, message, paths in HISTORY:
        for path in paths:
            write(CODE / path, FILES[path])
        git(CODE, "add", *paths)
        git(CODE, "commit", "-q", "-m", message, when=NOW - ago, who=PEOPLE[who])
    git(CODE, "push", "-q", "-u", "origin", "main")
    # The task in review, done two hours ago: its branch, its change.
    git(CODE, "checkout", "-q", "-b", "task/empty-state")
    write(CODE / "app/projects/empty.tsx", EMPTY_STATE)
    page = "import { EmptyProject } from \"./projects/empty\";\n\nexport default function Home() {\n  return <EmptyProject name=\"Untitled\" />;\n}\n"
    write(CODE / "app/page.tsx", page)
    git(CODE, "add", ".")
    git(CODE, "commit", "-q", "-m", "feat: an empty state for new projects", when=NOW - 2 * HOUR, who=PEOPLE["mira-o"])
    git(CODE, "checkout", "-q", "main")


# ---- the vault: acme, its boards and tasks -------------------------------------------------------

BOARD_YML = """columns: [todo, ongoing, review, done]
hooks:
  on_status:
    # Landing in done: the tests, then the branch pushed and its pull request opened.
    done:
    - name: test
      cmd: pnpm test
    - name: push
      cmd: git push -u origin HEAD
    - name: open PR
      cmd: gh pr create --fill
"""

# (id, title, status, assignee, how long ago it last changed, its spec)
WEB = [
    ("invite-links", "Invite teammates by link", "todo", None, 20 * HOUR, "A link an owner can copy from Members, valid 7 days, one use."),
    ("stripe-retries", "Retry Stripe webhooks on 5xx", "todo", None, 1 * DAY + 3 * HOUR, "Our handler answers 500 on a cold start and Stripe gives up after 3 days."),
    ("csv-export", "CSV export for invoices", "todo", None, 2 * DAY, "Finance wants a month of invoices as CSV from Billing."),
    ("docs-search", "Search in the docs sidebar", "todo", None, 3 * DAY, "Filter the sidebar as you type; ⌘K focuses it."),
    ("rate-limit-login", "Rate-limit /api/login", "ongoing", ME, 41 * MINUTE, "Five attempts a minute per IP and per email; the sixth gets a 429 with Retry-After."),
    ("flaky-checkout", "Fix the flaky checkout test", "ongoing", ME, 44 * MINUTE, "`tests/checkout.spec.ts` fails about one run in five on CI. Find out why and fix it."),
    ("react-19", "Upgrade to React 19", "ongoing", ME, 47 * MINUTE, "Next 15 is ready for it. Upgrade, fix what breaks, keep the build green."),
    ("uuid-users", "Move users to UUID keys", "ongoing", ME, 52 * MINUTE, "Move users to UUID primary keys. Keep the old integer ids readable for a release so the mobile app doesn't break."),
    ("dark-settings", "Dark mode on the settings page", "ongoing", ME, 58 * MINUTE, "Settings is the last page without the dark theme."),
    ("empty-state", "Empty state for new projects", "review", "mira-o", 2 * HOUR, "A new project shows a blank table. Say what to do first."),
    ("samesite-cookies", "Session cookies to SameSite=Lax", "done", "tomasz-w", 5 * HOUR, ""),
    ("drop-v1-routes", "Drop the old /v1 routes", "done", ME, 9 * HOUR, ""),
    ("sentry-sourcemaps", "Upload Sentry source maps", "done", "jules-r", 1 * DAY + 2 * HOUR, ""),
    ("audit-log-pages", "Paginate the audit log", "done", "mira-o", 1 * DAY + 6 * HOUR, ""),
    ("cold-starts", "Faster cold starts on /api", "done", ME, 2 * DAY, ""),
    ("avatar-uploads", "Avatar uploads to S3", "done", "tomasz-w", 2 * DAY + 5 * HOUR, ""),
    ("fix-404", "A 404 page that helps", "done", "jules-r", 3 * DAY, ""),
    ("invoice-emails", "Invoice emails in the user's language", "done", "mira-o", 3 * DAY + 4 * HOUR, ""),
    ("seat-billing", "Bill per seat", "done", ME, 4 * DAY, ""),
    ("og-images", "OG images for shared projects", "done", "jules-r", 5 * DAY, ""),
    ("db-pool", "Pool database connections", "done", "tomasz-w", 5 * DAY + 2 * HOUR, ""),
    ("csp-headers", "Strict CSP headers", "done", ME, 6 * DAY, ""),
    ("onboarding-tour", "Onboarding tour, three steps", "done", "mira-o", 6 * DAY + 5 * HOUR, ""),
    ("pnpm-10", "Move to pnpm 10", "done", "tomasz-w", 7 * DAY, ""),
]

API = [
    ("graphql-n-plus-1", "N+1 in projects.members", "todo", None, 6 * HOUR, ""),
    ("webhook-signing", "Sign outgoing webhooks", "ongoing", "tomasz-w", 3 * HOUR, ""),
    ("api-keys-rotate", "Rotate API keys without downtime", "review", "tomasz-w", 1 * DAY, ""),
    ("openapi-spec", "Publish the OpenAPI spec", "done", "jules-r", 2 * DAY, ""),
]

DOCS = [
    ("quickstart-video", "Record the quickstart", "todo", None, 1 * DAY, ""),
    ("api-reference", "API reference from the spec", "ongoing", "jules-r", 4 * HOUR, ""),
    ("changelog-dec", "December changelog", "done", "mira-o", 3 * DAY, ""),
]

REPO_OF = {"web": ADDRESS, "api": "github.com/acme/api", "docs": "github.com/acme/docs"}


def task_file(board: str, task: tuple) -> str:
    id_, title, status, assignee, ago, spec = task
    created = time.strftime("%Y-%m-%d", time.localtime(NOW - ago - 2 * DAY))
    lines = ["---", f"status: {status}", f"created: {created}", f"repos: [{REPO_OF[board]}]"]
    if assignee:
        lines.append(f"assignee: {assignee}")
    lines += ["---", "", f"# {title}", "", "## Spec", spec, "", "## Implementation", IMPLEMENTATION_NOTE, "", "## Open questions"]
    return "\n".join(lines) + "\n"


def make_vault() -> None:
    write(VAULT / ".gitignore", ".oyez/\nwork/\n")
    write(VAULT / "repos.yml", f"{ADDRESS}:\n")
    git(VAULT, "init", "-q", "-b", "main")
    write(VAULT / "boards/web/board.yml", BOARD_YML, ago=10 * DAY)
    for board, tasks in (("web", WEB), ("api", API), ("docs", DOCS)):
        for task in tasks:
            write(VAULT / "boards" / board / f"{task[0]}.md", task_file(board, task), ago=task[4])
    # The window opens on web, as the app saves where a window was (else it shows the first board).
    write(VAULT / ".oyez/windows.json", json.dumps({"schema": 1, "windows": [{"board": "web"}]}) + "\n")
    git(VAULT, "add", ".")
    git(VAULT, "commit", "-q", "-m", "acme: the boards", when=NOW - 10 * DAY, who=PEOPLE[ME])
    # Each file keeps the time it last changed: the card's age, and the column's order.
    for board, tasks in (("web", WEB), ("api", API), ("docs", DOCS)):
        for task in tasks:
            path = VAULT / "boards" / board / f"{task[0]}.md"
            os.utime(path, (NOW - task[4], NOW - task[4]))


# ---- the home: zsh, git, pi, oyez's own folder ---------------------------------------------------


def node_bin() -> str:
    found = shutil.which("node")
    if not found:
        raise SystemExit("node is not on PATH")
    return str(Path(found).parent)


def identicon(handle: str) -> bytes:
    """A GitHub-style picture for a made-up handle: a 5 by 5 pattern, mirrored, on light grey."""
    seed = zlib.crc32(handle.encode())
    hue = [(0x4C, 0xA1, 0x9E), (0xC0, 0x6C, 0x84), (0x6C, 0x8E, 0xC0), (0xB8, 0x9B, 0x48)][seed % 4]
    cells = [(seed >> i) & 1 for i in range(15)]
    size, pad = 64, 4
    cell = (size - 2 * pad) // 5
    rows = []
    for y in range(size):
        row = bytearray([0])
        for x in range(size):
            cx, cy = (x - pad) // cell, (y - pad) // cell
            inside = 0 <= cx < 5 and 0 <= cy < 5 and x >= pad and y >= pad
            column = cx if cx < 3 else 4 - cx
            on = inside and cells[cy * 3 + column] if inside else False
            row += bytes(hue if on else (0xF0, 0xF0, 0xF0))
        rows.append(bytes(row))
    raw = b"".join(rows)

    def chunk(kind: bytes, data: bytes) -> bytes:
        return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))

    header = struct.pack(">IIBBBBB", size, size, 8, 2, 0, 0, 0)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", header) + chunk(b"IDAT", zlib.compress(raw)) + chunk(b"IEND", b"")


PI_EXTENSION = (Path.home() / ".pi/agent-personal/extensions/oyez.ts")


def make_home() -> None:
    bin_ = HOME / "bin"
    path = f"{bin_}:{node_bin()}:/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin"
    # A pane's shell starts through `login`, which sets HOME back to David's: the app hands its
    # panes this folder as ZDOTDIR (take.py), and here HOME comes back to the world's.
    zshenv = f'export HOME="{HOME}"\nexport PATH="{path}"\nexport DEMO_WORLD="{WORLD}"\nexport ANTHROPIC_API_KEY=demo\n'
    write(HOME / ".zshenv", zshenv)
    # A plain prompt, then the pane's agent, if the take gave it one.
    zshrc = """PROMPT='%F{8}%~%f %# '
setopt no_beep
if [[ -n $TASK_ID && -f $DEMO_WORLD/take/agents/$TASK_ID ]]; then
  source $DEMO_WORLD/take/agents/$TASK_ID
fi
"""
    write(HOME / ".zshrc", zshrc)
    name, email = PEOPLE[ME]
    gitconfig = f"""[user]
\tname = {name}
\temail = {email}
[init]
\tdefaultBranch = main
[url "{REMOTE}"]
\tinsteadOf = https://{ADDRESS}.git
[advice]
\tdetachedHead = false
"""
    write(HOME / ".gitconfig", gitconfig)

    # pi: the scripted model in Anthropic's place, oyez's extension as Settings › Agents writes it.
    agent = HOME / ".pi/agent"
    write(agent / "settings.json", json.dumps({
        "defaultProvider": "anthropic",
        "defaultModel": "claude-opus-5-5",
        "defaultThinkingLevel": "medium",
        "theme": "dark",
        "lastChangelogVersion": "1.8.0",
    }, indent=2) + "\n")
    write(agent / "models.json", json.dumps({
        "providers": {"anthropic": {"baseUrl": f"http://127.0.0.1:{MODEL_PORT}", "apiKey": "demo"}},
    }, indent=2) + "\n")
    extension = PI_EXTENSION.read_text()
    extension = extension.replace(
        extension.split("const RESUME = ", 1)[1].split("\n", 1)[0], '"pi --session {session}";'
    )
    write(agent / "extensions/oyez.ts", extension)
    trusted = {str(VAULT / "work/web" / t[0] / "web"): True for t in WEB}
    write(agent / "trust.json", json.dumps(trusted, indent=2) + "\n")

    # oyez's own folder: the vault, how a move goes, the repo's checkout, the team's faces.
    write(SUPPORT / "settings.json", json.dumps({
        "schema": 2,
        "vaults": [{"name": "acme", "path": str(VAULT)}],
        "current": str(VAULT),
        "boards": {"confirm_hooks": False, "open_layout": True, "since_you_looked": True, "fold_tests": True, "fold_generated": True},
        "agents": {"open_panes": True},
        "keys": {},
        "username": ME,
    }) + "\n")
    write(SUPPORT / "repos.json", json.dumps({"schema": 1, "repos": {ADDRESS: str(CODE)}}) + "\n")
    # David's own picture, as his oyez keeps it (fetched again only when a week old); the team's
    # made up.
    (SUPPORT / "avatars").mkdir(parents=True, exist_ok=True)
    for handle in PEOPLE:
        mine = Path.home() / "Library/Application Support/oyez/avatars" / handle
        (SUPPORT / "avatars" / handle).write_bytes(mine.read_bytes() if handle == ME and mine.exists() else identicon(handle))

    # The stand-ins: pnpm, gh and psql as the take needs them, and pi where the panes find it.
    for name in ("pnpm", "gh", "psql", "claude-standin"):
        target = bin_ / name
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(f'#!/bin/sh\nexec python3 "{HERE / "standin.py"}" {name} "$@"\n')
        target.chmod(0o755)
    pi = Path(shutil.which("pi") or Path.home() / ".local/bin/pi").resolve()
    (bin_ / "pi").symlink_to(pi)
    (bin_ / "oyez").symlink_to(OYEZ)


def main() -> None:
    if WORLD.exists():
        shutil.rmtree(WORLD)
    (TAKE / "agents").mkdir(parents=True)
    make_home()
    make_repo()
    make_vault()
    print(f"world made at {WORLD}")


if __name__ == "__main__":
    main()
