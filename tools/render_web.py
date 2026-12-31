# Builds the web background assets used by the site from hanriver.py
# Run: python tools/render_web.py

import subprocess
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import hanriver as h
from imageio_ffmpeg import get_ffmpeg_exe

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"

SIZE = (1260, 720)
FPS = 24
SECONDS = h.SECONDS
CRF = "32"
POSTER_AT = 4.0


def frame(t):
    return h.paint(h.graded(t), SIZE)


def main():
    PUBLIC.mkdir(exist_ok=True)
    poster = PUBLIC / "hanriver-poster.jpg"
    frame(POSTER_AT).save(poster, quality=84)
    print("poster:", poster)

    out = PUBLIC / "hanriver.mp4"
    count = SECONDS * FPS
    cmd = [
        get_ffmpeg_exe(),
        "-y",
        "-v",
        "error",
        "-f",
        "rawvideo",
        "-pix_fmt",
        "rgb24",
        "-s",
        f"{SIZE[0]}x{SIZE[1]}",
        "-r",
        str(FPS),
        "-i",
        "pipe:0",
        "-an",
        "-c:v",
        "libx264",
        "-preset",
        "medium",
        "-crf",
        CRF,
        "-pix_fmt",
        "yuv420p",
        "-profile:v",
        "high",
        "-level",
        "4.0",
        "-movflags",
        "+faststart",
        str(out),
    ]
    started = time.time()
    with subprocess.Popen(cmd, stdin=subprocess.PIPE) as video:
        for n in range(count):
            video.stdin.write(frame(n / FPS).tobytes())
            if n % 24 == 0:
                print(f"frame {n}/{count}  ({time.time() - started:.0f}s)", flush=True)
    if video.returncode:
        raise SystemExit("FFmpeg failed")
    print("video:", out, f"{out.stat().st_size / 1024 / 1024:.1f} MB")


if __name__ == "__main__":
    main()
