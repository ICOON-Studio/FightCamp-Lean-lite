"""OVERHAND2 (S597): the film and the sheet - OVERHAND1 (before) and OVERHAND2 (after) beside the rear hook and the cross,
on the ring camera (render: pics2d_anim f_oh / f_oh2 / f_base, layers=0 range=3, one frame every 1/30 s around the contact).
  python ops/Tools/cascadeur/overhand2/film.py <f_oh1 dir> <f_oh2 dir> <f_base dir> <out dir> [<numbers.txt>]
Writes <out>/overhand2_film.mp4 (real speed, then half speed; the four side by side) and <out>/overhand2_sheet.png (the
rows of OVERHAND1's sheet: guard / load / over the top / contact / recover; the after row added, the reads under it)."""
import json, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

o1, o2, base, out = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3]), Path(sys.argv[4])
nums = Path(sys.argv[5]).read_text(encoding="utf-8").strip().splitlines() if len(sys.argv) > 5 else []
out.mkdir(parents=True, exist_ok=True)
def font(px):
    try: return ImageFont.truetype("segoeuib.ttf", px)
    except OSError: return ImageFont.load_default()
runs = []
for d, name, label in ((o1, "red_overhand_landed", "OVERHAND before"), (o2, "red_overhand_landed", "OVERHAND now"),
                       (base, "red_rear_hook_landed", "rear hook"), (base, "red_cross_landed", "cross")):
    r = json.load(open(d / "frames.json"))["runs"][name]
    runs.append((label, [d / f for f in r["files"]], [round(o, 3) for o in r["offs"]], r["contact"]))
# each run cropped to the union of ITS frames' men (the renders are framed apart: the same men, the same size on the sheet),
# boxes of one shape (the widest aspect), so every tile is the same size
boxes = {}
for _, fs, _, _ in runs:
    bb = None
    for f in fs:
        b = Image.open(f).getchannel("A").getbbox()
        if b: bb = b if bb is None else (min(bb[0], b[0]), min(bb[1], b[1]), max(bb[2], b[2]), max(bb[3], b[3]))
    boxes[fs[0].parent] = bb
asp = max((b[2] - b[0]) / (b[3] - b[1]) for b in boxes.values())
for k, b in boxes.items():
    h = (b[3] - b[1]) * 1.08; w = h * asp; cx, cy = (b[0] + b[2]) / 2, (b[1] + b[3]) / 2
    boxes[k] = (int(cx - w / 2), int(cy - h / 2), int(cx + w / 2), int(cy + h / 2))
th = 520; tw = int(th * asp) // 2 * 2
def tile(f, txt, hot=False):
    im = Image.open(f).convert("RGBA").crop(boxes[Path(f).parent]).resize((tw, th), Image.LANCZOS)
    bg = Image.new("RGBA", (tw, th), (226, 222, 214, 255) if not hot else (250, 226, 190, 255)); bg.alpha_composite(im)
    t = bg.convert("RGB"); ImageDraw.Draw(t).text((10, 8), txt, fill=(20, 20, 20), font=font(22)); return t
grid = sorted(set(o for _, _, offs, _ in runs for o in offs))
fdir = Path("E:/FightCamp/wt_tmp/OVERHAND2/film_frames"); fdir.mkdir(parents=True, exist_ok=True)   # work frames stay out of the repo
for p in fdir.glob("f*.png"): p.unlink()
for i, t in enumerate(grid):
    S = Image.new("RGB", (tw * 4, th + 40), (30, 30, 34))
    for j, (lab, fs, offs, c) in enumerate(runs):
        k = min(range(len(offs)), key=lambda q: abs(offs[q] - t))
        S.paste(tile(fs[k], lab, abs(offs[k]) < 1e-6), (j * tw, 40))
    ImageDraw.Draw(S).text((10, 8), "%+.3f s from the contact  (red throws; the ring camera)" % t, fill=(240, 230, 200), font=font(24))
    S.save(fdir / ("f%03d.png" % i))
mp4 = out / "overhand2_film.mp4"
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", "30", "-i", str(fdir / "f%03d.png"), "-filter_complex",
                "[0]split[a][b];[b]setpts=2*PTS[s];[a][s]concat=n=2:v=1,scale=trunc(iw/2)*2:trunc(ih/2)*2[v]", "-map", "[v]", "-pix_fmt", "yuv420p", "-c:v", "libx264", "-crf", "20", str(mp4)], check=True)
keys = [("guard", -0.467), ("load", -0.2), ("over the top", -0.1), ("coming down", -0.033), ("contact", 0.0), ("recover", 0.5)]
cols, sw, sh = len(keys), tw // 2, th // 2
S = Image.new("RGB", (sw * cols + 230, sh * 4 + 60 + 26 * len(nums) + 20), (250, 248, 244))
D = ImageDraw.Draw(S)
D.text((10, 10), "OVERHAND2 - the glove goes up and back over his head, comes OVER and DOWN onto the top of the head (red throws; the ring camera)", fill=(20, 20, 20), font=font(22))
for j, (lab, fs, offs, c) in enumerate(runs):
    D.text((10, 60 + j * sh + sh // 2 - 12), lab, fill=(150, 30, 30) if j == 1 else (40, 40, 40), font=font(22))
    D.text((10, 60 + j * sh + sh // 2 + 16), ["OVERHAND1", "OVERHAND2", "the game's", "the game's"][j], fill=(110, 110, 110), font=font(16))
    for i, (kn, t) in enumerate(keys):
        k = min(range(len(offs)), key=lambda q: abs(offs[q] - t))
        im = tile(fs[k], "%s %+.2fs" % (kn, offs[k]), kn == "contact").resize((sw, sh), Image.LANCZOS)
        S.paste(im, (230 + i * sw, 50 + j * sh))
for i, l in enumerate(nums):
    D.text((10, 60 + 4 * sh + i * 26), l, fill=(20, 20, 20), font=font(17))
S.save(out / "overhand2_sheet.png"); print("FILM", mp4, "SHEET", out / "overhand2_sheet.png", S.size, "frames", len(grid))
