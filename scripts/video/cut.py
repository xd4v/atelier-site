#!/usr/bin/env python3
"""The take made into the loop (docs/video/script.md): its 30 seconds from T0, at 1920 wide, the
captions in a band under the window, then the page's files: AV1 first, H.264 for the browsers
without it, and the first frame as the poster.

    python3 scripts/video/cut.py [take folder]   # ~/oyez-video/take by default
"""

import json
import re
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import beats  # noqa: E402
import world  # noqa: E402

HERE = Path(__file__).resolve().parent
SITE = HERE.parent.parent
FONT = Path.home() / "oyez/crates/app/assets/fonts/JetBrainsMono-Regular.ttf"
# The window recorded at 2x (2560 by 1600), shown at 1920: 1.5 video pixels to a point.
WIDTH, HEIGHT, SCALE = 1920, 1200, 1.5
BAND = 96
FPS = 30
NIGHT = "0x0e0f13"
# Where macOS draws its recording dot in the 2560 by 1600 take, and the title bar under it.
DOT = (2535, 10, 16, 14)
TITLE_BAR = "0x0a0c10"
OUT = SITE / "src/assets/video"


def run(*command: str) -> None:
    print("$", " ".join(command[:6]), "...", flush=True)
    subprocess.run(command, check=True)


def main() -> None:
    take = Path(sys.argv[1]) if len(sys.argv) > 1 else world.TAKE
    t0 = float((take / "t0").read_text())
    first = float(re.search(r"first frame ([\d.]+)", (take / "take.log").read_text()).group(1))
    start = t0 - first
    if start < 0:
        raise SystemExit(f"the recording started {-start:.2f}s after T0")

    # The captions, drawn once.
    captions = take / "captions"
    spec = {
        "width": WIDTH, "height": BAND, "scale": SCALE, "font": str(FONT),
        "captions": [{"keys": keys, "words": words, "file": f"{n}.png"} for n, (_, _, keys, words) in enumerate(beats.CAPTIONS)],
    }
    (take / "captions.json").write_text(json.dumps(spec))
    run("swift", str(HERE / "captions.swift"), str(take / "captions.json"), str(captions))

    # The picture: from T0, 30 seconds, a constant 30 frames a second, at 1920, the band under it
    # and each caption over the band for its time. Colours stay sRGB's, said as BT.709.
    inputs = ["-ss", f"{start:.3f}", "-t", f"{beats.END:.3f}", "-i", str(take / "take.mov")]
    # macOS's screen recording dot, over the title bar's right end, painted out in the title bar's
    # own colour.
    dot = f"drawbox=x={DOT[0]}:y={DOT[1]}:w={DOT[2]}:h={DOT[3]}:color={TITLE_BAR}:t=fill"
    graph = [
        f"[0:v]scale=in_color_matrix=bt709:in_range=tv,format=rgb24,{dot},fps={FPS},"
        f"scale={WIDTH}:{HEIGHT}:flags=lanczos,pad={WIDTH}:{HEIGHT + BAND}:0:0:color={NIGHT}[v0]",
    ]
    for n, (begin, end, _, _) in enumerate(beats.CAPTIONS):
        inputs += ["-i", str(captions / f"{n}.png")]
        graph.append(f"[v{n}][{n + 1}:v]overlay=0:{HEIGHT}:enable='between(t,{begin:.2f},{end:.2f})'[v{n + 1}]")
    last = f"[v{len(beats.CAPTIONS)}]"
    graph.append(f"{last}scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[out]")
    master = take / "loop-master.mp4"
    tags = ["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"]
    run(
        "ffmpeg", "-y", "-loglevel", "error", *inputs, "-filter_complex", ";".join(graph), "-map", "[out]",
        "-c:v", "libx264", "-preset", "slow", "-crf", "8", *tags, str(master),
    )

    OUT.mkdir(parents=True, exist_ok=True)
    # AV1: a keyframe at the start only matters for the loop; text and flat grounds compress well.
    run(
        "ffmpeg", "-y", "-loglevel", "error", "-i", str(master), "-an", "-c:v", "libsvtav1", "-preset", "3",
        "-crf", "36", "-g", "300", "-svtav1-params", "tune=0:enable-overlays=1:scd=1", *tags,
        "-movflags", "+faststart", str(OUT / "loop.av1.mp4"),
    )
    run(
        "ffmpeg", "-y", "-loglevel", "error", "-i", str(master), "-an", "-c:v", "libx264", "-preset", "veryslow",
        "-crf", "27", "-tune", "animation", "-profile:v", "high", "-g", "300", *tags,
        "-movflags", "+faststart", str(OUT / "loop.h264.mp4"),
    )
    # The poster: the first frame, as a PNG Astro turns into AVIF and WebP.
    run("ffmpeg", "-y", "-loglevel", "error", "-i", str(master), "-frames:v", "1", str(OUT / "loop-poster.png"))
    for name in ("loop.av1.mp4", "loop.h264.mp4", "loop-poster.png"):
        print(f"{name}: {(OUT / name).stat().st_size / 1e6:.2f} MB")


if __name__ == "__main__":
    main()
