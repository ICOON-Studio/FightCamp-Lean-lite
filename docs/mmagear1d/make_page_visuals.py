"""MMAGEAR1D: the page's before / after still and the waiting film from docs/mmagear1d/web_wait.py film frames (headless Edge,
the ring region 760x620, one png a 0.1 s and a bit).
    python docs/mmagear1d/make_page_visuals.py <pf_dir> <before_after.jpg> <wait_page.mp4>
<pf_dir>/before_long, before_mid (main, served from the main checkout), after_long, after_mid (this branch)."""
import subprocess, sys, tempfile
from pathlib import Path
from PIL import Image, ImageDraw
pf, still, film = Path(sys.argv[1]), sys.argv[2], sys.argv[3]
W, H = 760, 620
S = Image.new("RGB", (2 * W, 2 * H), (20, 20, 20))
d = ImageDraw.Draw(S)
for j, rng in enumerate(("long", "mid")):
    for i, side in enumerate(("before", "after")):
        fs = sorted((pf / ("%s_%s" % (side, rng))).glob("f*.png"))
        im = Image.open(fs[min(20, len(fs) - 1)]).convert("RGB")
        S.paste(im, (i * W, j * H))
        d.rectangle((i * W, j * H, i * W + 520, j * H + 30), fill=(0, 0, 0))
        d.text((i * W + 10, j * H + 8), "%s - page, waiting at %s (%s)" % (side.upper(), rng.upper(), "boxing kit, main" if side == "before" else "MMA kit, mmagear1d"), fill=(255, 255, 255))
S.save(still, quality=88)
tmp = Path(tempfile.mkdtemp(prefix="mmagear1d_page_"))
n = 0
for rng in ("long", "mid"):
    for f in sorted((pf / ("after_" + rng)).glob("f*.png")):
        im = Image.open(f).convert("RGB")
        ImageDraw.Draw(im).text((10, 8), "MMA kit - page, waiting at " + rng.upper(), fill=(255, 255, 255))
        im.save(tmp / ("f%04d.png" % n))
        n += 1
fps = "%.3f" % (n / 20.0)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", fps, "-i", str(tmp / "f%04d.png"), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "26", film], check=True)
print("PAGE_VISUALS still %s film %s frames=%d (Long 10 s then Mid 10 s)" % (still, film, n))
