# The loop: its script

A 30-second loop of the real app, on the page after the board's lights (`src/sections/Loop.astro`,
`landing-page/video-host-landing`). Recorded by the agent in a second oyez with a home of its own,
on a made-up vault, so nothing of David's shows. Every screen is the app as it draws itself, in
real time; what is staged is the project and what the agents say.

## The vault

`acme`, one product most developers know: a TypeScript web app (Next.js, Postgres, Stripe), one
real repo, `github.com/acme/web` (local only: its pushes go to a bare repo beside it). Its board,
`web`:

| Column  | Tasks                                                                                                                                                                    |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| todo    | Invite teammates by link · Retry Stripe webhooks on 5xx · CSV export for invoices · Search in the docs sidebar                                                           |
| ongoing | Rate-limit /api/login · Fix the flaky checkout test · Upgrade to React 19 · Move users to UUID keys · Dark mode on the settings page                                     |
| review  | Empty state for new projects                                                                                                                                             |
| done    | a week of work: Session cookies to SameSite=Lax · Drop the old /v1 routes · Upload Sentry source maps · Paginate the audit log · Faster cold starts on /api · and 9 more |

Two more boards in the sidebar, `api` and `docs`, quiet. David's tasks are assigned to `xd4v`, with
his avatar as his oyez keeps it; the team's faces are made up.

The five in ongoing each have an agent: three pi, two Claude Code. **The pi agents are real pi**
(1.8), its own TUI and tools on the task's copy of the repo, and oyez hears them through its own
pi extension, as Settings › Agents writes it; only the model is scripted
(`scripts/video/model.py`, Anthropic's Messages API on this Mac, no tokens spent). The two Claude
Code agents are never opened on camera: stand-ins that report through `oyez status`, as Claude
Code's hooks do. `pnpm`, `psql` and `gh` are stand-ins too (`scripts/video/standin.py`). The two
tasks the take opens are pi's.

## The take

The window is 1280 × 800 points at the screen's top right, recorded at 2x (2560 × 1600, 60 fps,
ProRes), without the pointer. Each beat is in `scripts/video/beats.py`, the one source for the
model, the stand-ins, the keys and the captions.

| Time         | On screen                                                                                                                                                                         | Caption                                |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| 0.0 to 5.0   | The board `web`. Five lime dots in ongoing, their meta lines ticking (`testing 19s`, `running 16s`, `thinking 22s`). The sidebar's `web ●●●●●`. Status bar: `● 5 agents working`. |                                        |
| 5.0          | Move users to UUID keys turns blue, `done`: its pi asks before running the migration, its turn over. Status bar: `● 4 agents working · ● 1 waiting on you`.                       |                                        |
| 6.5          | Its space opens on the waiting pane: pi's plan and its question, the task file beside it.                                                                                         | `⇧⌘U` jump to the agent waiting on you |
| 7.7 to 8.5   | `yes` typed, then sent. The dot goes lime, `pnpm db:migrate` streams.                                                                                                             | `↵` answer it                          |
| 10.0         | Back on the board: five lime.                                                                                                                                                     | `⌘[` back to the board                 |
| 10.9 to 11.5 | Fix the flaky checkout test, its 50 runs passed and committed, moves its own task to review (`oyez task move`), then says so: blue, `done`.                                       |                                        |
| 13.5         | Its space opens: pi's summary in its pane, and beside it the task file, its `## Implementation` written by pi. The dot quiets.                                                    | `⇧⌘U` see what it finished             |
| 19.0         | Back on the board, the card under the pointer (never seen).                                                                                                                       | `⌘[` back to the board                 |
| 20.0         | It moves to done; its dot breathes violet while the column's hooks run, `test · 1 of 3`, then `push`, `open PR`.                                                                  | `⌥→` move it to done: its checks run   |
| 25.0 to 30.0 | `done's hooks ran`; the task quiet at the top of done, four lime above. Then a cut back to the start.                                                                             |                                        |

Left out: the diff and ⌘L (`docs/positioning.md` §9, item 8: the diff leads the video once it is
where David reviews; until then, the checks do), and the macOS banner (oyez banners what waits on
you while you are away from the window; on camera, the window is in front).

## Making it again

```sh
python3 scripts/video/take.py --rehearse   # the agents alone, no recording, no keys
python3 scripts/video/take.py              # a take: about 75 seconds, hands off the Mac
python3 scripts/video/cut.py               # the take into src/assets/video
```

`take.py` makes the world afresh at `~/oyez-video` (`world.py`), starts the model and a second oyez
with the world's `HOME` and `ZDOTDIR`, opens the five tasks' spaces through its socket, and lets
the agents settle for 40 seconds. Then `OyezTake.app` (`scripts/video/take/`, built to
`~/Applications`) places the window, records it and presses the keys; before each key it checks
the demo is the focused app, and stops the take if not, so a key never lands anywhere else. It
needs macOS's Accessibility and Screen Recording, granted to it alone; a new build of it asks
again.

## The files

`cut.py` takes 30 seconds from T0, at 30 fps and 1920 wide, paints out macOS's recording dot,
lays a 96 px band of the page's night under the window and the captions in it (drawn by
`captions.swift` in JetBrains Mono, keys in a chip as the site's `Keys` draws one), and encodes,
with no sound track:

- AV1 in MP4, the first source: 0.79 MB.
- H.264 in MP4, for the browsers without AV1: 0.63 MB.
- The poster, the first frame, which Astro makes AVIF (41 KB): the section reads complete before
  the video and without it, and a reader who asked for reduced motion gets it with the controls.

On the page it is fetched and plays only while on screen (`Loop.astro`'s script), served from the
site itself under a hashed name, cached for a year (the CSP stays self only).
