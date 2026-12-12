#!/usr/bin/env python3
"""The commands the take's agents and hooks run, standing in for the real ones (no network, no
database, no browser): `pnpm`, `gh`, `psql`, and the two Claude Code agents, which are only ever
seen as dots on the board. Each prints what the real one prints and takes the time the script
gives it (beats.py). World.py puts each on the take's PATH.

    standin.py <name> [args...]
"""

import os
import subprocess
import sys
import time
import uuid
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import beats  # noqa: E402

WORLD = Path(os.environ.get("DEMO_WORLD", Path.home() / "oyez-video"))
T0_FILE = WORLD / "take" / "t0"


def t0() -> float:
    while not T0_FILE.exists():
        time.sleep(0.05)
    return float(T0_FILE.read_text())


def until(beat: float) -> None:
    left = t0() + beat - time.time()
    if left > 0:
        time.sleep(left)


def say(*lines: str, pause: float = 0.0) -> None:
    for line in lines:
        print(line, flush=True)
        if pause:
            time.sleep(pause)


def pnpm_header(script: str, command: str) -> None:
    # pnpm says the folder too; the take's would say where it was staged.
    say(f"\n> web@ {script}", f"> {command}\n")


SPEC = "tests/checkout.spec.ts"
TOTAL = f"[chromium] › {SPEC}:4:5 › checkout shows the cart's total"
CARD = f"[chromium] › {SPEC}:11:5 › checkout asks for a card"


def e2e(repeat: int) -> None:
    pnpm_header("e2e", f"playwright test {SPEC} --repeat-each {repeat}")
    runs = 2 * repeat
    say(f"Running {runs} tests using 4 workers\n")
    if repeat == 20:
        failed = {7, 22, 31}
        for n in range(1, runs + 1):
            name = TOTAL if n % 2 else CARD
            mark = "✘" if n in failed else "✓"
            print(f"  {mark} {n:>3} {name} (repeat{(n - 1) // 2}) ({1.0 + (n % 7) / 10:.1f}s)", flush=True)
            time.sleep(0.03)
        say(
            "",
            f"  1) {TOTAL} (repeat3) ───────────────────────",
            "",
            "    Error: expect(received).toBe(expected) // Object.is equality",
            "",
            '    Expected: "Total: $42.00"',
            '    Received: "Total: $0.00"',
            "",
            '       7 |   await page.goto("/checkout");',
            '       8 |   const total = await page.getByTestId("cart-total").textContent();',
            '    >  9 |   expect(total).toBe("Total: $42.00");',
            "         |                 ^",
            "",
            "  3 failed",
            f"    {TOTAL} (repeat3)",
            f"    {TOTAL} (repeat10)",
            f"    {TOTAL} (repeat15)",
            "  37 passed (31.4s)",
        )
        sys.exit(1)
    # The fix's 50 runs: they end on the script's beat, however early they started.
    end = t0() + beats.FLAKY_RUNS_END
    start = time.time()
    for n in range(1, runs + 1):
        name = TOTAL if n % 2 else CARD
        print(f"  ✓ {n:>3} {name} (repeat{(n - 1) // 2}) ({1.0 + (n % 7) / 10:.1f}s)", flush=True)
        left = (end - time.time()) / max(runs - n, 1)
        time.sleep(max(left, 0.01))
    say("", f"  {runs} passed ({time.time() - start + 30:.1f}s)")


def migrate() -> None:
    pnpm_header("db:migrate", "tsx db/migrate.ts")
    say("▸ 0012_users_uuid.sql", pause=0.3)
    say('  ALTER TABLE "users" ADD COLUMN "uuid" uuid DEFAULT gen_random_uuid() NOT NULL   14ms', pause=0.2)
    say('  ALTER TABLE "sessions" ADD COLUMN "user_uuid" uuid   3ms', pause=0.15)
    say('  ALTER TABLE "memberships" ADD COLUMN "user_uuid" uuid   2ms', pause=0.15)
    say('  ALTER TABLE "invoices" ADD COLUMN "user_uuid" uuid   2ms', pause=0.2)
    total = 1_204_331
    for done in range(10_000, total + 10_000, 10_000):
        say(f"  backfill users.uuid   {min(done, total):>9,} / {total:,}", pause=0.45)
    say("  ✓ 0012_users_uuid.sql   58.2s")


def build() -> None:
    pnpm_header("build", "next build")
    say("   ▲ Next.js 15.5.2", "", "   Creating an optimized production build ...", pause=0.8)
    time.sleep(40)
    say(" ✓ Compiled successfully in 41s", "   Linting and checking validity of types ...", pause=1.0)
    time.sleep(60)


def pnpm(args: list[str]) -> None:
    if args[:2] == ["e2e", SPEC]:
        e2e(int(args[args.index("--repeat-each") + 1]))
    elif args == ["db:check"]:
        pnpm_header("db:check", "drizzle-kit check")
        time.sleep(0.6)
        say("Reading config file 'drizzle.config.ts'", "Everything's fine")
        say("✓ 0012_users_uuid.sql: 9 statements, reversible")
    elif args == ["db:migrate"]:
        migrate()
    elif args[:1] == ["add"]:
        time.sleep(0.8)
        say("Packages: +4 -4", "++++----", "Progress: resolved 412, reused 408, downloaded 4, added 4, done", pause=0.4)
        say("", "dependencies:", "- react 18.3.1", "+ react 19.2.1", "- react-dom 18.3.1", "+ react-dom 19.2.1", "")
        say("devDependencies:", "- @types/react 18.3.23", "+ @types/react 19.2.2", "", "Done in 3.1s")
    elif args == ["build"]:
        build()
    elif args == ["test"]:
        pnpm_header("test", "vitest run")
        say(" RUN  v3.2.4", "", pause=0.4)
        for name, count in [("tests/login.test.ts", 6), ("lib/money.test.ts", 4), ("lib/cart.test.ts", 9)]:
            say(f" ✓ {name} ({count} tests) {count * 7}ms", pause=0.25)
        say(" ✓ 11 more files (22 tests)", "", " Test Files  14 passed (14)", "      Tests  41 passed (41)", "   Duration  1.62s")
    elif args == ["typecheck"]:
        pnpm_header("typecheck", "tsc --noEmit")
        time.sleep(30)


def gh(args: list[str]) -> None:
    if args[:2] == ["pr", "create"]:
        time.sleep(0.7)
        branch = subprocess.run(["git", "branch", "--show-current"], capture_output=True, text=True).stdout.strip()
        say(f"\nCreating pull request for {branch} into main in acme/web\n", pause=0.4)
        say("https://github.com/acme/web/pull/418")


def psql(args: list[str]) -> None:
    time.sleep(0.3)
    say("  count  ", "---------", " 1204331", "(1 row)", "")


# The two Claude Code agents: never opened on camera, they only need to work as the board shows
# it, through the same `oyez status` its hooks call.
CLAUDE = {
    "rate-limit-login": [
        ("running", "pnpm vitest run tests/login.test.ts", 46),
        ("thinking", None, 9),
        ("running", "pnpm typecheck", 30),
    ],
    "dark-settings": [
        ("thinking", None, 24),
        ("running", "pnpm next lint app/settings", 20),
        ("thinking", None, 30),
    ],
}


def claude(args: list[str]) -> None:
    task = args[0]
    session = str(uuid.uuid4())

    def status(*words: str) -> None:
        subprocess.run(["oyez", "status", *words, "--harness", "claude", "--session", session], check=False)

    print("╭───────────────────────────────────────╮")
    print("│ ✻ Claude Code                          │")
    print("╰───────────────────────────────────────╯\n")
    status("working", "--turn")
    for doing, command, seconds in CLAUDE[task] * 4:
        if doing == "running":
            print(f"⏺ Bash({command})", flush=True)
            status("running", "--command", command)
            time.sleep(seconds)
            status("working", "--ended", command, "--exit", "0", "--duration-ms", str(seconds * 1000))
        else:
            status("working")
            time.sleep(seconds)


def main() -> None:
    name, args = sys.argv[1], sys.argv[2:]
    {"pnpm": pnpm, "gh": gh, "psql": psql, "claude-standin": claude}[name](args)


if __name__ == "__main__":
    main()
