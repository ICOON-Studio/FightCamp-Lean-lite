"""IDLEFIX1: a film of the game's waiting men from a probe timeline (docs/idlefix1/life_probe.gd), drawn as Fight4Ring draws them
(Fight4Ring._life_draw: each man's layer picture 700 px square, flipped, at x = 960 - 350 - (spot + dx - root0) * PXM, top 6, the
red man over the blue; the ring picture behind). No boot shadows (Fight4Shadows) - the same for before and after. Made offline
because the hidden desktop was busy with MMAGEAR1's windowed renders (two windowed renders never at once).
    python docs/idlefix1/film_game.py <probe.txt> <out.mp4> <strip.jpg> <label> [d=2] [seconds=10]
"""
import json, re, subprocess, sys, tempfile
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[2]
MEN = 700.0
PXM = 243.88 / 768.0 * MEN
SPOTS = {3: (0.7905, -0.4199), 2: (0.4658, -0.4133)}   # Fight4LayerData blue_guard_bob[_r2]_blue / _red root[0] (Lay.spots)
CROP = (300, 0, 1620, 720)


def rows():
    txt = (ROOT / "scripts/ui/fight4/Fight4LifeData.gd").read_text(encoding="utf-8")
    sec = txt[txt.index("const M := {"):txt.index("const W := {")]
    return {m.group(1): json.loads(m.group(2)) for m in re.finditer(r'"(life_[a-z0-9_]+)": (\[\[.*?\]\])\s*,?\s*$', sec, re.M)}


def main():
    log, out, strip, label = sys.argv[1:5]
    d = int(sys.argv[5]) if len(sys.argv) > 5 else 2
    secs = float(sys.argv[6]) if len(sys.argv) > 6 else 10.0
    R = rows()
    sp = SPOTS[d if d in SPOTS else 2]
    bg = Image.open(ROOT / "assets/fight4/ring_bg.webp").convert("RGB").resize((1920, 1080))
    frames = {}
    for line in Path(log).read_text(encoding="utf-8", errors="replace").splitlines():
        p = line.split()
        if len(p) == 6 and p[0] == "LIFE" and float(p[1]) < secs - 1e-6:
            frames.setdefault(round(float(p[1]) * 30), {})[int(p[2])] = (p[3], int(p[4]), float(p[5]))
    cache = {}
    tmp = Path(tempfile.mkdtemp(prefix="idlefix1_film_"))
    shots = []
    n = 0
    for fi in sorted(frames):
        im = bg.copy()
        for i in (0, 1):
            row, k, dx = frames[fi][i]
            key = "%s_%d" % (row, k)
            if key not in cache:
                cache[key] = Image.open(ROOT / "assets/fight4/men/life" / (key + ".webp")).convert("RGBA").resize((int(MEN), int(MEN))).transpose(Image.FLIP_LEFT_RIGHT)
            x = 960 - MEN / 2 - (sp[i] + dx - R[row][1][0]) * PXM
            im.paste(cache[key], (int(round(x)), 6), cache[key])
        c = im.crop(CROP)
        ImageDraw.Draw(c).text((12, 10), label, fill=(255, 255, 255))
        c.save(tmp / ("f%04d.png" % n))
        shots.append(c)
        n += 1
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", "30", "-i", str(tmp / "f%04d.png"), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "26", out], check=True)
    pick = [shots[int(j * (len(shots) - 1) / 11)] for j in range(12)]
    w, h = 330, 180
    S = Image.new("RGB", (w * 6, h * 2))
    for j, s in enumerate(pick):
        S.paste(s.resize((w, h)), ((j % 6) * w, (j // 6) * h))
    S.save(strip, quality=88)
    print("FILM %s frames=%d -> %s, %s" % (label, n, out, strip))


main()
