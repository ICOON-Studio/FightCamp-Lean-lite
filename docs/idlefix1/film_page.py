"""IDLEFIX1: the page's before / after film from docs/idlefix1/web_probe.py --film frames (headless Edge, the ring region,
one png every ~0.13 s over 10 s): an mp4 each, the two stacked (before on top), and a strip of 12 frames each.
    python docs/idlefix1/film_page.py <before_dir> <after_dir> <out.mp4> <strip_before.jpg> <strip_after.jpg>
"""
import subprocess, sys, tempfile
from pathlib import Path
from PIL import Image, ImageDraw


def label_dir(src, label):
    out = Path(tempfile.mkdtemp(prefix="idlefix1_page_"))
    fs = sorted(Path(src).glob("f*.png"))
    for i, f in enumerate(fs):
        im = Image.open(f).convert("RGB")
        ImageDraw.Draw(im).text((10, 8), label, fill=(255, 255, 255))
        im.save(out / ("f%04d.png" % i))
    return out, len(fs)


def strip(d, n, path):
    fs = sorted(Path(d).glob("f*.png"))
    pick = [fs[int(j * (len(fs) - 1) / 11)] for j in range(12)]
    w, h = 304, 248
    S = Image.new("RGB", (w * 6, h * 2))
    for j, f in enumerate(pick):
        S.paste(Image.open(f).convert("RGB").resize((w, h)), ((j % 6) * w, (j // 6) * h))
    S.save(path, quality=88)


def main():
    b, a, out, sb, sa = sys.argv[1:6]
    db, nb = label_dir(b, "BEFORE (main) - page, waiting")
    da, na = label_dir(a, "AFTER (idlefix1) - page, waiting")
    fps = "%.3f" % (min(nb, na) / 10.0)
    tmp = Path(tempfile.mkdtemp(prefix="idlefix1_pagemp4_"))
    for d, name in ((db, "b.mp4"), (da, "a.mp4")):
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", fps, "-i", str(d / "f%04d.png"), "-frames:v", str(min(nb, na)),
                        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "26", str(tmp / name)], check=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(tmp / "b.mp4"), "-i", str(tmp / "a.mp4"), "-filter_complex", "vstack",
                    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "27", out], check=True)
    strip(db, nb, sb)
    strip(da, na, sa)
    print("PAGE FILM frames before %d after %d at %s fps -> %s" % (nb, na, fps, out))


main()
