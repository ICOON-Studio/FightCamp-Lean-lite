"""liveguard_film.py - LIVEGUARD1 phase A (S600): the before / after film of two men WAITING, made by one tool from the
rendered pictures (the same ring camera, the same crop, the same speed rule, the same compositor for both).

Each man plays his loop on his own clock: picture k of an n-picture loop of L seconds shows at k * L / n (the loop's own
spacing, as the renderer made it), the man's phase offset in loops. Each man is drawn from his OWN solo picture (so the two
men can play different loops), blue first, red over him, the whole frame flipped as the page and the .exe flip it.
    python tools/liveguard_film.py <out.mp4> <secs> <crop_from_dir> <side>:<dir>:<run>:<phase> <side>:<dir>:<run>:<phase>
Writes <out.mp4> (24 fps) and <out>_strip.jpg (a picture every 0.5 s, for opening with the file tool).
"""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

FPS = 24
BG = (95, 104, 120, 255)


def loop_of(d, run):
    row = json.loads((Path(d) / "frames.json").read_text())["runs"][run]
    files = row["files"]
    L = float(row.get("loop") or (float(row["offs"][-1]) - float(row["offs"][0])) * len(files) / max(len(files) - 1, 1))
    return files, L


def main():
    out = Path(sys.argv[1])
    secs = float(sys.argv[2])
    crop_dir = Path(sys.argv[3])
    men = []
    for spec in sys.argv[4:]:
        side, d, run, ph = spec.split(":", 3) if spec.count(":") == 3 else (None, None, None, None)
        if side is None:   # windows paths: side:E:/x/y:run:phase
            p = spec.split(":")
            side, d, run, ph = p[0], p[1] + ":" + p[2], p[3], p[4]
        files, L = loop_of(d, run)
        men.append({"side": side, "dir": Path(d), "files": files, "L": L, "phase": float(ph)})
    # one fixed crop for every film: the men's guard box in crop_dir's first two-man picture, padded
    ref = sorted(crop_dir.glob("*_0.png"))[0]
    im = Image.open(ref)
    b = im.getbbox()
    W, H = im.size
    box = (max(b[0] - 120, 0), max(b[1] - 60, 0), min(b[2] + 120, W), min(b[3] + 50, H))
    tmp = Path(tempfile.mkdtemp(prefix="lgfilm_"))
    strip = []
    n = int(secs * FPS)
    for f in range(n):
        t = f / FPS
        canvas = Image.new("RGBA", (W, H), BG)
        for m in sorted(men, key=lambda m: 0 if m["side"] == "blue" else 1):
            k = int(((t / m["L"] + m["phase"]) % 1.0) * len(m["files"])) % len(m["files"])
            p = m["dir"] / m["files"][k].replace(".png", "_solo_%s.png" % m["side"])
            canvas.alpha_composite(Image.open(p).convert("RGBA"))
        fr = canvas.crop(box).transpose(Image.FLIP_LEFT_RIGHT).convert("RGB")
        fr = fr.resize((fr.size[0] // 2 * 2, fr.size[1] // 2 * 2))
        fr.save(tmp / ("f%05d.png" % f))
        if f % (FPS // 2) == 0 and len(strip) < 12:
            strip.append(fr)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", str(tmp / "f%05d.png"),
                    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", str(out)], check=True)
    w, h = strip[0].size
    sc = 260.0 / h
    S = Image.new("RGB", (int(w * sc) * 6, int(h * sc) * 2), (40, 40, 40))
    for i, fr in enumerate(strip):
        S.paste(fr.resize((int(w * sc), int(h * sc))), ((i % 6) * int(w * sc), (i // 6) * int(h * sc)))
    S.save(str(out).replace(".mp4", "_strip.jpg"), quality=82)
    for p in tmp.glob("*.png"):
        p.unlink()
    tmp.rmdir()
    print("LG_FILM %s %d frames %.1f s" % (out, n, secs))


if __name__ == "__main__":
    main()
