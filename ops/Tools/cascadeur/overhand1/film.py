"""OVERHAND1 (S597): the film and the sheet of the overhand take beside the rear hook and the cross (render: pics2d_anim
f_oh / f_base, layers=0 range=3, one frame every 1/30 s around the contact).
  python ops/Tools/cascadeur/overhand1/film.py <f_oh dir> <f_base dir> <out dir>
Writes <out>/overhand1_film.mp4 (real speed, then half speed; the three side by side) and <out>/overhand1_sheet.png."""
import json, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

oh, base, out = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
out.mkdir(parents=True, exist_ok=True)
def font(px):
    try: return ImageFont.truetype("segoeuib.ttf", px)
    except OSError: return ImageFont.load_default()
runs = []
for d, name, label in ((oh, "red_overhand_landed", "OVERHAND (new, Cascadeur)"), (base, "red_rear_hook_landed", "rear hook (Animo)"), (base, "red_cross_landed", "cross (Animo)")):
    r = json.load(open(d / "frames.json"))["runs"][name]
    runs.append((label, [d / f for f in r["files"]], [round(o, 3) for o in r["offs"]], r["contact"]))
for lab, fs, offs, c in runs: print(lab, len(fs), "contact", c, offs[0], offs[-1])
# one crop for all: the union of every frame's men
bb = None
for _, fs, _, _ in runs:
    for f in fs:
        b = Image.open(f).getchannel("A").getbbox()
        if b: bb = b if bb is None else (min(bb[0], b[0]), min(bb[1], b[1]), max(bb[2], b[2]), max(bb[3], b[3]))
pad = 20; bb = (max(bb[0] - pad, 0), max(bb[1] - pad, 0), bb[2] + pad, bb[3] + pad)
W, H = bb[2] - bb[0], bb[3] - bb[1]
sc = min(1.0, 600 / H); tw, th = int(W * sc) // 2 * 2, int(H * sc) // 2 * 2
def tile(f, txt, hot=False):
    im = Image.open(f).convert("RGBA").crop(bb).resize((tw, th), Image.LANCZOS)
    bg = Image.new("RGBA", (tw, th), (226, 222, 214, 255) if not hot else (250, 226, 190, 255)); bg.alpha_composite(im)
    t = bg.convert("RGB"); ImageDraw.Draw(t).text((10, 8), txt, fill=(20, 20, 20), font=font(22)); return t
# film: frame k of each run by time from the contact (all three share the offsets grid where they have it)
grid = sorted(set(o for _, _, offs, _ in runs for o in offs))
fdir = Path("E:/FightCamp/wt_tmp/OVERHAND1/film_frames"); fdir.mkdir(parents=True, exist_ok=True)   # work frames stay out of the repo
for i, t in enumerate(grid):
    S = Image.new("RGB", (tw * 3, th + 40), (30, 30, 34))
    for j, (lab, fs, offs, c) in enumerate(runs):
        k = min(range(len(offs)), key=lambda q: abs(offs[q] - t))
        S.paste(tile(fs[k], lab, abs(offs[k]) < 1e-6), (j * tw, 40))
    ImageDraw.Draw(S).text((10, 8), "%+.3f s from the contact" % t, fill=(240, 230, 200), font=font(24))
    S.save(fdir / ("f%03d.png" % i))
mp4 = out / "overhand1_film.mp4"
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", "30", "-i", str(fdir / "f%03d.png"), "-filter_complex",
                "[0]split[a][b];[b]setpts=2*PTS[s];[a][s]concat=n=2:v=1[v]", "-map", "[v]", "-pix_fmt", "yuv420p", "-c:v", "libx264", "-crf", "20", str(mp4)], check=True)
# sheet: guard / load / lean / contact / recover
keys = [("guard", -0.467), ("load", -0.233), ("over the top", -0.133), ("contact", 0.0), ("recover", 0.5)]
cols, sw = len(keys), tw // 2 * 1
sh = th // 2
nums = ["OUR OVERHAND (readback of the Cascadeur take, ops/Tools/cascadeur/overhand1/analyse.py)          REFERENCE: a coach's overhand (YouTube short, frames only, 3/4 front)",
        "trunk lean at contact: 32.6 deg (guard 7.5)    brief 25-35                                              ~35-40 deg (head well past the lead knee)",
        "rear elbow above shoulder: 20 cm on the load, 27 cm at the top    brief 15-25                         elbow at / a little above the shoulder on the load",
        "glove behind the head line on the load: 24 cm; 16 cm out to the side                                   glove beside / behind the ear, out to the side",
        "forearm down at contact: 24 deg    brief 20-40                                                               ~20-30 deg, fist turned over",
        "load 0.20 s, arc to contact 0.23 s, back to guard 0.47 s    brief 0.15-0.2 / 0.18-0.25 / 0.35-0.5         load+arc ~0.3 s, back to guard ~0.5 s (10 fps read)",
        "head at contact: 40 cm forward, 15 cm down, 11 cm to the lead side; lead glove at the chin every frame; rear heel lifts 4.5 cm"]
S = Image.new("RGB", (sw * cols + 180, sh * 3 + 60 + 26 * len(nums) + 20), (250, 248, 244))
D = ImageDraw.Draw(S)
D.text((10, 10), "OVERHAND1 - lean in, the glove from out and above behind, landing over the top (red throws; side view of the ring camera)", fill=(20, 20, 20), font=font(22))
for j, (lab, fs, offs, c) in enumerate(runs):
    D.text((10, 60 + j * sh + sh // 2 - 12), lab.split(" (")[0], fill=(150, 30, 30) if j == 0 else (40, 40, 40), font=font(20))
    for i, (kn, t) in enumerate(keys):
        k = min(range(len(offs)), key=lambda q: abs(offs[q] - t))
        im = tile(fs[k], "%s %+.2fs" % (kn, offs[k]), kn == "contact").resize((sw, sh), Image.LANCZOS)
        S.paste(im, (180 + i * sw, 50 + j * sh))
for i, l in enumerate(nums):
    D.text((10, 60 + 3 * sh + i * 26), l, fill=(20, 20, 20), font=font(17))
S.save(out / "overhand1_sheet.png"); print("FILM", mp4, "SHEET", out / "overhand1_sheet.png", S.size, "frames", len(grid))
