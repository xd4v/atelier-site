# The take's beats, in seconds from T0, the first frame the loop keeps (docs/video/script.md).
# The one source of the take's timing: the scripted model, the stand-in commands, the keys pressed
# and the captions all read it, so a beat moved here moves everywhere.

# Move users to UUID keys: its pi's question streams, and its turn ends, at about 5.0.
UUID_ASKS = 4.6
# ⇧⌘U: its space opens on the waiting pane.
OPEN_UUID = 6.5
# `yes` typed, then sent.
TYPE_YES = 7.7
ANSWER = 8.5
# ⌘[: back on the board.
BACK_FROM_UUID = 10.0
# Fix the flaky checkout test: its 50 runs end, it commits, writes its summary, moves its task to
# review, then says so and its turn ends, at about 11.5.
FLAKY_RUNS_END = 9.4
FLAKY_MOVES = 10.9
FLAKY_SAYS = 11.2
# ⇧⌘U: its space opens on what it finished.
OPEN_FLAKY = 13.5
# ⌘[: back on the board; the pointer, never seen, rests on its card; ⌥→ moves it to done.
BACK_FROM_FLAKY = 19.0
POINT = 19.3
MOVE_TO_DONE = 20.0
# The loop's end.
END = 30.0

# What each caption says, from when to when: the keys, then what they do.
CAPTIONS = [
    (OPEN_UUID, TYPE_YES - 0.1, "⇧⌘U", "jump to the agent waiting on you"),
    (TYPE_YES, BACK_FROM_UUID - 0.1, "↵", "answer it"),
    (BACK_FROM_UUID, BACK_FROM_UUID + 1.6, "⌘[", "back to the board"),
    (OPEN_FLAKY, OPEN_FLAKY + 3.0, "⇧⌘U", "see what it finished"),
    (BACK_FROM_FLAKY, MOVE_TO_DONE - 0.1, "⌘[", "back to the board"),
    (MOVE_TO_DONE, MOVE_TO_DONE + 3.0, "⌥→", "move it to done: its checks run"),
]
