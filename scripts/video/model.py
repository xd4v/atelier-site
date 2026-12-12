#!/usr/bin/env python3
"""The model the take's pi agents talk to: Anthropic's Messages API, streamed, answering from a
script instead of a model (docs/video/script.md). pi is real, its tools run for real in the task's
copy of the repo, and oyez hears it through its own extension; only what the model says, and
when, is written here, on the beats of beats.py.

Which agent asks is in pi's system prompt (its `<cwd>`: the task's copy); where it is in its
script, by how many answers it has had since the person last spoke.

    python3 scripts/video/model.py
"""

import json
import re
import sys
import threading
import time
import uuid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import beats  # noqa: E402
import world  # noqa: E402

T0_FILE = world.TAKE / "t0"
LOG = world.TAKE / "model.log"
log_lock = threading.Lock()


def note(line: str) -> None:
    with log_lock, LOG.open("a") as out:
        out.write(f"{time.strftime('%H:%M:%S')} {line}\n")


def t0() -> float:
    while not T0_FILE.exists():
        time.sleep(0.05)
    return float(T0_FILE.read_text())


# ---- the scripts -------------------------------------------------------------------------------
# A step is one answer: after `think` seconds (or at a beat, from T0), its words, then its tools.


def step(text: str = "", *tools: tuple[str, dict], think: float = 1.2, at: float | None = None, hold: bool = False) -> dict:
    return {"text": text, "tools": list(tools), "think": think, "at": at, "hold": hold}


def bash(command: str) -> tuple[str, dict]:
    return ("bash", {"command": command, "timeout": None})


def read(path: str) -> tuple[str, dict]:
    return ("read", {"path": path, "offset": None, "limit": None})


def edit(path: str, *pairs: tuple[str, str]) -> tuple[str, dict]:
    return ("edit", {"path": path, "edits": [{"oldText": old, "newText": new} for old, new in pairs]})


def write(path: str, content: str) -> tuple[str, dict]:
    return ("write", {"path": path, "content": content})


MIGRATION = """-- users.id becomes a uuid; the integer stays readable as legacy_id until mobile 2.14.
ALTER TABLE "users" ADD COLUMN "uuid" uuid DEFAULT gen_random_uuid() NOT NULL;
ALTER TABLE "sessions" ADD COLUMN "user_uuid" uuid;
ALTER TABLE "memberships" ADD COLUMN "user_uuid" uuid;
ALTER TABLE "invoices" ADD COLUMN "user_uuid" uuid;
--> statement-breakpoint
-- Backfilled 10,000 rows at a time by db/migrate.ts.
UPDATE "sessions" s SET "user_uuid" = u."uuid" FROM "users" u WHERE s."user_id" = u."id";
UPDATE "memberships" m SET "user_uuid" = u."uuid" FROM "users" u WHERE m."user_id" = u."id";
UPDATE "invoices" i SET "user_uuid" = u."uuid" FROM "users" u WHERE i."user_id" = u."id";
--> statement-breakpoint
ALTER TABLE "users" RENAME COLUMN "id" TO "legacy_id";
ALTER TABLE "users" RENAME COLUMN "uuid" TO "id";
"""

UUID_ASKS = """The migration is ready: `db/migrations/0012_users_uuid.sql`.

- `users.id` becomes a UUID; the integer stays readable as `legacy_id` until mobile 2.14
- `sessions`, `memberships` and `invoices` follow it, backfilled 10,000 rows at a time
- 1,204,331 users on dev: about a minute

Run it on the dev database now?"""

FLAKY_SUMMARY = """The test read `cart-total` once, straight after `goto`, while the cart still held its initial `{ total: 0 }`: when `/api/cart` answered after the read, it saw `$0.00` (3 runs in 20 on this Mac).

- `app/checkout/cart.tsx`: the cart sets `data-ready` once it has loaded.
- `tests/checkout.spec.ts`: waits for `data-ready`, then asserts with `toHaveText`, which retries.

50 runs of the spec, 0 failures."""

FLAKY_SAYS = """Fixed. The test read the total before the cart had loaded from `/api/cart`, so a slow answer showed `$0.00`. The cart now sets `data-ready` once loaded, and the test waits for it.

50 runs of the spec, 0 failures. Committed on `task/flaky-checkout` and moved to review."""

CART_OLD = """  const [cart, setCart] = useState<Cart>({ items: [], total: 0 });

  useEffect(() => {
    loadCart().then(setCart);
  }, []);

  return (
    <section data-testid="cart">"""

CART_NEW = """  const [cart, setCart] = useState<Cart>({ items: [], total: 0 });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    loadCart().then((loaded) => {
      setCart(loaded);
      setReady(true);
    });
  }, []);

  return (
    <section data-testid="cart" data-ready={ready}>"""

SPEC_OLD = """  await page.goto("/checkout");
  const total = await page.getByTestId("cart-total").textContent();
  expect(total).toBe("Total: $42.00");"""

SPEC_NEW = """  await page.goto("/checkout");
  await expect(page.getByTestId("cart")).toHaveAttribute("data-ready", "true");
  await expect(page.getByTestId("cart-total")).toHaveText("Total: $42.00");"""

USERS_OLD = """export const users = pgTable("users", {
  id: serial("id").primaryKey(),"""

USERS_NEW = """export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  // Read by the mobile app until 2.14.
  legacyId: integer("legacy_id").unique(),"""

TASK_FILE = str(world.VAULT / "boards/web/flaky-checkout.md")

SCRIPTS = {
    "uuid-users": {
        "start": [
            step("I'll look at where `users.id` is used first.", bash('grep -rn "users.id\\|user_id" db lib app'), think=1.5),
            step("", read("db/schema.ts")),
            step("Three tables point at it. How many users on dev?", bash('psql "$DATABASE_URL" -c "select count(*) from users"')),
            step("A migration that keeps the old ids readable:", write("db/migrations/0012_users_uuid.sql", MIGRATION), think=2.0),
            step("", edit("db/schema.ts", (USERS_OLD, USERS_NEW)), think=1.4),
            step("", bash("pnpm db:check"), think=1.0),
            step(UUID_ASKS, at=beats.UUID_ASKS),
        ],
        "yes": [
            step("Running it on dev.", bash("pnpm db:migrate"), think=0.6),
            step(hold=True),
        ],
    },
    "flaky-checkout": {
        "start": [
            step("Let me see it fail first.", bash("pnpm e2e tests/checkout.spec.ts --repeat-each 20"), think=1.2),
            step("3 in 20, always the total, always `$0.00`.", read("tests/checkout.spec.ts"), think=1.6),
            step("", read("app/checkout/cart.tsx"), think=1.0),
            step(
                "The total is read once, right after `goto`, while the cart still holds its initial `{ total: 0 }`. "
                "I'll have the cart say when it has loaded, and the test wait for that.",
                edit("app/checkout/cart.tsx", (CART_OLD, CART_NEW)),
                think=2.4,
            ),
            step("", edit("tests/checkout.spec.ts", (SPEC_OLD, SPEC_NEW)), think=1.0),
            step("Now 50 runs.", bash("pnpm e2e tests/checkout.spec.ts --repeat-each 50"), think=1.0),
            step("", bash('git commit -qam "fix(checkout): wait for the cart to load before reading its total" && git log --oneline -1'), think=0.3),
            step("", edit(TASK_FILE, (world.IMPLEMENTATION_NOTE, FLAKY_SUMMARY)), think=0.3),
            step("", bash("oyez task move flaky-checkout review"), at=beats.FLAKY_MOVES),
            step(FLAKY_SAYS, at=beats.FLAKY_SAYS),
        ],
    },
    "react-19": {
        "start": [
            step("", bash("pnpm add react@19.2.1 react-dom@19.2.1 @types/react@19.2.2"), think=1.4),
            step("Installed. Now the build, to see what breaks.", bash("pnpm build"), think=1.2),
            step(hold=True),
        ],
    },
}


# ---- the endpoint ------------------------------------------------------------------------------


def text_of(message: dict) -> str:
    content = message.get("content")
    if isinstance(content, str):
        return content
    return "".join(block.get("text", "") for block in content or [] if block.get("type") == "text")


def where(request: dict) -> tuple[str | None, str, int]:
    """Which task's agent asks, which of its turns, and how many answers it has had in it."""
    system = "".join(block.get("text", "") for block in request.get("system") or [] if isinstance(block, dict))
    found = re.search(r"/work/web/([a-z0-9-]+)", system)
    task = found.group(1) if found else None
    messages = [m for m in request.get("messages", []) if m.get("role") in ("user", "assistant")]
    turn, since = "start", 0
    for message in messages:
        if message["role"] == "user" and text_of(message).strip().lower() == "yes":
            turn, since = "yes", 0
        elif message["role"] == "assistant":
            since += 1
    return task, turn, since


class Model(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, *args) -> None:
        pass

    def do_POST(self) -> None:
        request = json.loads(self.rfile.read(int(self.headers.get("content-length", 0))))
        task, turn, since = where(request)
        steps = SCRIPTS.get(task or "", {}).get(turn, [])
        answer = steps[since] if since < len(steps) else step("Done.")
        note(f"{task} {turn} #{since}: {answer['text'][:40]!r} {[t[0] for t in answer['tools']]}")
        if answer["hold"]:
            time.sleep(900)
            return
        if answer["at"] is not None:
            left = t0() + answer["at"] - time.time()
            time.sleep(max(left, 0))
        else:
            time.sleep(answer["think"])
        self.stream(answer, len(json.dumps(request)) // 4)

    def event(self, kind: str, data: dict) -> None:
        self.wfile.write(f"event: {kind}\ndata: {json.dumps(data)}\n\n".encode())
        self.wfile.flush()

    def stream(self, answer: dict, tokens_in: int) -> None:
        self.send_response(200)
        self.send_header("content-type", "text/event-stream")
        self.send_header("cache-control", "no-cache")
        self.send_header("connection", "close")
        self.end_headers()
        usage = {"input_tokens": 9, "output_tokens": 1, "cache_read_input_tokens": tokens_in, "cache_creation_input_tokens": 0}
        message = {
            "id": f"msg_{uuid.uuid4().hex[:24]}", "type": "message", "role": "assistant", "model": "claude-opus-5-5",
            "content": [], "stop_reason": None, "stop_sequence": None, "usage": usage,
        }
        self.event("message_start", {"type": "message_start", "message": message})
        index, out = 0, 0
        if answer["text"]:
            self.event("content_block_start", {"type": "content_block_start", "index": index, "content_block": {"type": "text", "text": ""}})
            words = re.findall(r"\S+\s*", answer["text"])
            for at in range(0, len(words), 3):
                chunk = "".join(words[at:at + 3])
                self.event("content_block_delta", {"type": "content_block_delta", "index": index, "delta": {"type": "text_delta", "text": chunk}})
                time.sleep(0.035)
            self.event("content_block_stop", {"type": "content_block_stop", "index": index})
            out += len(answer["text"]) // 4
            index += 1
        for name, arguments in answer["tools"]:
            block = {"type": "tool_use", "id": f"toolu_{uuid.uuid4().hex[:24]}", "name": name, "input": {}}
            self.event("content_block_start", {"type": "content_block_start", "index": index, "content_block": block})
            raw = json.dumps(arguments)
            for at in range(0, len(raw), 160):
                self.event("content_block_delta", {"type": "content_block_delta", "index": index, "delta": {"type": "input_json_delta", "partial_json": raw[at:at + 160]}})
                time.sleep(0.01)
            self.event("content_block_stop", {"type": "content_block_stop", "index": index})
            out += len(raw) // 4
            index += 1
        stop = "tool_use" if answer["tools"] else "end_turn"
        self.event("message_delta", {"type": "message_delta", "delta": {"stop_reason": stop, "stop_sequence": None}, "usage": {"output_tokens": out + 12}})
        self.event("message_stop", {"type": "message_stop"})
        self.close_connection = True


def main() -> None:
    world.TAKE.mkdir(parents=True, exist_ok=True)
    server = ThreadingHTTPServer(("127.0.0.1", world.MODEL_PORT), Model)
    server.daemon_threads = True
    note(f"listening on {world.MODEL_PORT}")
    server.serve_forever()


if __name__ == "__main__":
    main()
