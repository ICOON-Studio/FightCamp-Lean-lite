"""feetfix1_visuals.py - FEETFIX1 (S610): the visual gate's pictures and films.

    python tools/feetfix1_visuals.py <vis_dir> <real.mp4> [real_t0=12]
<vis_dir>/pf/after_long, after_mid: docs/mmagear1d/web_wait.py film frames of this branch's page (760x620, the same tool and crop
as MMAGEAR1D's before / after still); <vis_dir>/exe.avi + exe/*.png: tools/feetfix1_exe_film.gd (Long 10 s, then Mid 10 s).
Writes docs/feetfix1/:
  feet_before_after.png  the feet close-up: BEFORE = today's MMA waiting men (the AFTER column of docs/mmagear1d/before_after_page.jpg,
                         main), AFTER = this branch, same tool, same frame (20), same crop; Long and Mid
  wait_page.mp4          the page waiting 10 s at Long then 10 s at Mid | the real reference (Calzaghe v Lacy, 20 s from real_t0)
  wait_exe.mp4           the .exe waiting (Long, Mid) | the same real 20 s
  exe_still.jpg          two .exe stills (Long, Mid) in the MMA kit
"""
import glob
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "docs" / "feetfix1"
W, H = 760, 620
BAND = (0, 300, 760, 610)   # the legs and feet of both men in a 760x620 page tile


def close_up(vis: Path) -> None:
    before = Image.open(ROOT / "docs" / "mmagear1d" / "before_after_page.jpg").convert("RGB")
    bw, bh = BAND[2] - BAND[0], BAND[3] - BAND[1]
    S = Image.new("RGB", (2 * bw, 2 * bh + 60), (15, 15, 15))
    d = ImageDraw.Draw(S)
    for j, rng in enumerate(("long", "mid")):
        b = before.crop((W, j * H, 2 * W, (j + 1) * H)).crop(BAND)
        fs = sorted(glob.glob(str(vis / "pf" / ("after_" + rng) / "f*.png")))
        a = Image.open(fs[min(20, len(fs) - 1)]).convert("RGB").crop(BAND)
        y = 30 + j * (bh + 30)
        S.paste(b, (0, y))
        S.paste(a, (bw, y))
        d.text((6, y - 22), "BEFORE (main, MMA kit) - page waiting at " + rng.upper(), fill=(255, 150, 150))
        d.text((bw + 6, y - 22), "AFTER (feetfix1) - same tool, frame, crop", fill=(150, 255, 150))
    S = S.resize((S.width * 3 // 2, S.height * 3 // 2), Image.LANCZOS)
    S.save(OUT / "feet_before_after.png")


def ff(*args) -> None:
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *args], check=True)


def label(tmp: Path, name: str, text: str) -> str:
    """a title PNG for ffmpeg's overlay (its drawtext has no font config here: the first film run crashed on it)"""
    im = Image.new("RGBA", (560, 26), (0, 0, 0, 170))
    ImageDraw.Draw(im).text((8, 7), text, fill=(255, 255, 255, 255))
    p = tmp / (name + ".png")
    im.save(p)
    return str(p)


def films(vis: Path, real: str, t0: float) -> None:
    tmp = vis / "tmp"
    tmp.mkdir(exist_ok=True)
    n = 0
    for rng in ("long", "mid"):
        for f in sorted(glob.glob(str(vis / "pf" / ("after_" + rng) / "f*.png"))):
            im = Image.open(f).convert("RGB")
            ImageDraw.Draw(im).text((10, 8), "OURS - page, MMA kit, waiting at " + rng.upper(), fill=(255, 255, 255))
            im.save(tmp / ("p%04d.png" % n))
            n += 1
    page = tmp / "page.mp4"
    ff("-framerate", "%.3f" % (n / 20.0), "-i", str(tmp / "p%04d.png"), "-r", "30", "-vf", "scale=-2:620", "-pix_fmt", "yuv420p", str(page))
    realc = tmp / "real.mp4"
    ff("-ss", str(t0), "-t", "20", "-i", real, "-i", label(tmp, "real", "REAL - Calzaghe v Lacy, 2006 (reference for measuring only)"),
       "-filter_complex", "[0:v]scale=-2:620[v];[v][1:v]overlay=8:8", "-r", "30", "-an", "-pix_fmt", "yuv420p", str(realc))
    ff("-i", str(page), "-i", str(realc), "-filter_complex", "[0:v][1:v]hstack=inputs=2", "-t", "20", "-c:v", "libx264", "-crf", "26",
       "-pix_fmt", "yuv420p", str(OUT / "wait_page.mp4"))
    exe = tmp / "exe.mp4"
    ff("-i", str(vis / "exe.avi"), "-i", label(tmp, "exe", "OURS - .exe, MMA kit, waiting at Long 10 s then Mid 10 s"),
       "-filter_complex", "[0:v]crop=1320:820:300:0,scale=-2:620[v];[v][1:v]overlay=8:8", "-t", "20", "-r", "30", "-pix_fmt", "yuv420p", str(exe))
    ff("-i", str(exe), "-i", str(realc), "-filter_complex", "[0:v][1:v]hstack=inputs=2", "-t", "20", "-c:v", "libx264", "-crf", "26",
       "-pix_fmt", "yuv420p", str(OUT / "wait_exe.mp4"))
    shots = [Image.open(vis / "exe" / s).convert("RGB").crop((300, 0, 1620, 820)) for s in ("exe_long_1.png", "exe_mid_2.png")]
    S = Image.new("RGB", (shots[0].width * 2, shots[0].height))
    for i, s in enumerate(shots):
        S.paste(s, (i * s.width, 0))
    S.resize((S.width // 2, S.height // 2), Image.LANCZOS).save(OUT / "exe_still.jpg", quality=88)


if __name__ == "__main__":
    vis = Path(sys.argv[1])
    t0 = float(next((a[8:] for a in sys.argv if a.startswith("real_t0=")), "12"))
    OUT.mkdir(parents=True, exist_ok=True)
    close_up(vis)
    films(vis, sys.argv[2], t0)
    print("FEETFIX1_VISUALS", OUT)
