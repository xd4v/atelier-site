# The loop: its script

A 30-second loop of the real app, for the page (`landing-page/video-host-landing`). Recorded by
the agent in a second oyez with a home of its own (`HOME` and `OYEZ_VAULT` set for it), on a dummy
vault, so nothing of David's shows. The agents are the CLI made to look at work: each pane replays
a real session at a set pace and reports its state with `oyez status working | waiting | done`,
as any CLI agent does (the oyez repo's `decisions.md` §6, Settings › Agents). Every screen is the
app as it draws itself; only the timing is staged.

## The vault

`acme`, one product most developers know: a TypeScript web app (Next.js, Postgres, Stripe), one
real repo, `github.com/acme/web` (local only, never pushed). Its board, `web`:

| Column  | Tasks                                                                                                                                                                                          |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| todo    | Invite teammates by link · Retry Stripe webhooks on 5xx · CSV export for invoices · Search in the docs sidebar                                                                                 |
| ongoing | Rate-limit /api/login · Fix the flaky checkout test · Upgrade to React 19 · Move users to UUID keys · Dark mode on the settings page                                                           |
| review  | Empty state for new projects                                                                                                                                                                   |
| done    | a week of work: Session cookies to SameSite=Lax · Drop the old /v1 routes · Sentry source maps · Paginate the audit log · Faster cold starts on /api · Avatar uploads to S3 · Fix the 404 page |

The five in ongoing each have an agent: three pi, two Claude Code (any CLI agent, said without a
word). The two tasks the take opens are pi's, so pi is the agent seen in a pane. The sessions they
replay are recorded with `pi-personal` and `claude-personal`, David's personal profiles, never
the work ones. Two more boards in the sidebar, `api` and `docs`, quiet.

## The take

The window is 1280 × 800 points on a Retina screen, recorded at 2x. Shortcuts show as captions
at the bottom, as Gifox shows them: the keys in one chip, as the site's `Keys` draws them, and
what they do in a few words, in JetBrains Mono, bone on night. They are added after, at the
script's times, so they are sharp and exactly on the beat.

| Time         | On screen                                                                                                                                                                                                                        | Caption                                |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| 0.0 to 5.0   | The board `web`. Five lime dots breathing in ongoing, their meta lines ticking (`rate-limit · testing 12s`, `react-19 · running`, `uuid-users · thinking`). The sidebar's `web ●●●●●`. Status bar: `● 5 agents working`.         |                                        |
| 5.0          | Move users to UUID keys turns blue: its pi asks before the migration, its turn over. Status bar: `● 4 agents working · ● 1 waiting on you`. The macOS banner slides in, in pi's words: `run the migration on the dev database?`  |                                        |
| 6.5          | Its space opens on the waiting pane: pi's question, the plan above it (`1.2M rows, batched, 4 min`).                                                                                                                             | `⇧⌘U` jump to the agent waiting on you |
| 8.5          | `yes` typed and sent. The dot goes lime, `pnpm db:migrate`'s output streams.                                                                                                                                                     | `↵` answer                             |
| 10.0         | Back on the board: five lime.                                                                                                                                                                                                    | `⌘[` back to the board                 |
| 11.5         | Fix the flaky checkout test turns blue, `done`. A beat later its agent moves it: the card slides into review on its own.                                                                                                         |                                        |
| 13.5         | Its space opens in review's layout: the agent's last words in its pane (`the test raced the cart's hydration · 50 runs, 0 failures`), and beside it the task file, its `## Implementation` written by the agent. The dot quiets. | `⇧⌘U` see what it finished             |
| 19.0         | Back on the board, the card selected.                                                                                                                                                                                            | `⌘[` back to the board                 |
| 20.0         | It moves to done; its dot breathes violet as the column's hooks run: `pnpm test`, `git push`, `gh pr create` (stand-ins on the take's PATH, nothing leaves the Mac).                                                             | `⌥→` move it to done: its checks run   |
| 25.0         | The checks pass; the task goes quiet at the top of done.                                                                                                                                                                         |                                        |
| 25.0 to 30.0 | The board: four lime, the week's work under them. Then a cut back to the start.                                                                                                                                                  |                                        |

Left out: the diff and ⌘L (`docs/positioning.md` §9, item 8: the diff leads the video once it is
where David reviews; until then, the checks do).

## The files

Recorded at 60 fps, kept at 30 (the dot breathes slowly; a slide reads the same). Two encodes of
the same cut, 1920 × 1200, captions burnt in, no sound track:

- AV1 in MP4, the first source: about 1.5 MB.
- H.264 in MP4, for the browsers without AV1: about 3 MB.
- A poster, the first frame as AVIF, so the page reads complete before the video, and in its
  place when the reader asks for reduced motion.

On the page: `autoplay muted loop playsinline`, served from the site itself (the CSP stays self
only).
