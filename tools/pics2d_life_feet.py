"""pics2d_life_feet.py - THINKLIFE2 (S596): where each boot meets the canvas, for every fight picture the ring draws.

The S596 video critic on the waiting men: "feet bolted ... no contact shadows". The ring (Fight4Ring + Fight4Shadows) draws a
soft shadow under each boot; this finds the boots in each picture's alpha: per column the lowest opaque pixel, columns cut
where that bottom jumps, the low runs kept (a boot's sole; the trunk and the arms end far higher). A boot that rises against
the run's first picture (a heel lift, a foot in the air in a step) keeps its shadow on the canvas where it stood and the
ring makes it smaller and fainter. Boots are matched to the first picture's by order along the ring line.

    python tools/pics2d_life_feet.py [--debug <dir> <glob>]

Reads assets/fight4/{men,women}/*.webp, layers/*.webp, life/*.webp; writes scripts/ui/fight4/Fight4FeetData.gd (GENERATED):
per set, run -> [frame strings], a frame "x,w,g,l;..." in 480 px picture units (unflipped): boot middle x, width, the canvas
y under it, how far it is lifted. Wide pictures (a man on the canvas: _ko, _getup, _knockdown) get none.
"""
import re, sys
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
JUMP = 6        # px: a bottom that jumps more than this starts a new run of columns
LOW = 0.30      # a boot's run ends within this share of the man's height of the lowest pixel
MIN_W = 7
WIDE = re.compile(r"_ko(_r\d)?$|_getup|_knockdown$")


def boots(path: Path) -> list:
    a = np.asarray(Image.open(path).convert("RGBA"))[:, :, 3] > 100
    cols = np.where(a.any(axis=0))[0]
    if cols.size == 0:
        return []
    h = a.shape[0]
    bottom = np.full(a.shape[1], -1)
    for x in cols:
        bottom[x] = h - 1 - int(np.argmax(a[::-1, x]))
    rows = np.where(a.any(axis=1))[0]
    top, low = int(rows[0]), int(rows[-1])
    floor_band = low - LOW * (low - top)
    segs, cur = [], []
    for x in range(a.shape[1]):
        b = bottom[x]
        if b < 0 or (cur and abs(b - bottom[cur[-1]]) > JUMP):
            if cur:
                segs.append(cur)
            cur = [x] if b >= 0 else []
        else:
            cur.append(x)
    if cur:
        segs.append(cur)
    out = []
    for s in segs:
        bs = bottom[s]
        if len(s) < MIN_W or bs.mean() < floor_band:
            continue
        out.append([int((s[0] + s[-1]) / 2), len(s), int(bs.max()), float(bs.mean())])
    return out


def run_rows(files: list, drift: bool = False) -> list:
    """[[x, w, ground, lift], ...] per frame; ground and lift from the run's first picture.
    drift (THINKLIFE3, the side steps): the man moves across the ring line - toward or away from the camera, up or down the
    picture - so each boot finds its canvas line in the first OR the last picture (where he stands before and after the
    step; the frame critic: "the boots float above shadows left on the canvas" in the side steps)"""
    per = [boots(f) for f in files]
    ref = (per[0] if per else []) + (per[-1] if drift and len(per) > 1 else [])
    res = []
    for bt in per:
        fr = []
        for b in bt:
            # the canvas under this boot: the nearest first-picture canvas line at or below its sole (each foot stays at
            # its own depth: a step goes along the ring line, which runs across the picture)
            under = [r for r in ref if r[2] >= b[2] - 2]
            g, lift = b[2], 0
            if under:
                r = min(under, key=lambda r: (r[2] - b[2], abs(r[0] - b[0])))
                g = max(r[2], b[2])
                lift = min(40, max(g - b[2], int(round(0.6 * (r[3] - b[3]))) if abs(r[0] - b[0]) < 25 else 0, 0))
            fr.append([b[0], b[1], g, lift])
        res.append(fr)
    return res


def table(dirs: list) -> dict:
    out = {}
    for d, pre in dirs:
        runs = {}
        for f in d.glob("*.webp"):
            m = re.match(r"(.+)_(\d+)$", f.stem)
            if m:
                runs.setdefault(m.group(1), []).append((int(m.group(2)), f))
        for run, fs in sorted(runs.items()):
            if WIDE.search(run):
                continue
            fs.sort()
            rows = run_rows([f for _, f in fs], "_side" in run)
            out[pre + run] = [";".join("%d,%d,%d,%d" % tuple(b) for b in fr) for fr in rows]
    return out


def debug(out_dir: Path, pattern: str) -> None:
    from PIL import ImageDraw
    out_dir.mkdir(parents=True, exist_ok=True)
    groups = {}
    for f in sorted(ROOT.glob(pattern)):
        m = re.match(r"(.+)_(\d+)$", f.stem)
        groups.setdefault(m.group(1), []).append((int(m.group(2)), f))
    for run, fs in groups.items():
        fs.sort()
        rows = run_rows([f for _, f in fs], "_side" in run)
        sheet = Image.new("RGBA", (240 * len(fs), 240), (90, 90, 90, 255))
        for k, ((_, f), fr) in enumerate(zip(fs, rows)):
            im = Image.open(f).convert("RGBA")
            lay = Image.new("RGBA", im.size, (0, 0, 0, 0))
            dr = ImageDraw.Draw(lay)
            for x, w, g, l in fr:
                s = max(0.45, 1 - l / 30)
                ww, hh = w * 0.75 * s, max(4, w * 0.2 * s)
                dr.ellipse([x - ww, g - hh * 0.6, x + ww, g + hh * 0.9], fill=(0, 0, 0, int(140 * s)))
            bg = Image.new("RGBA", im.size, (150, 150, 150, 255))
            bg.alpha_composite(lay)
            bg.alpha_composite(im)
            sheet.alpha_composite(bg.crop((120, 120, 480, 480)).resize((240, 240)), (240 * k, 0))
        sheet.convert("RGB").save(out_dir / (run + ".jpg"), quality=85)


def main() -> None:
    if len(sys.argv) > 3 and sys.argv[1] == "--debug":
        debug(Path(sys.argv[2]), sys.argv[3])
        return
    lines = ["extends RefCounted",
             "## THINKLIFE2 (S596): each boot's canvas point per picture (tools/pics2d_life_feet.py). GENERATED - do not edit.",
             '## set -> "<dir>/<run>" -> one string a frame, "x,w,g,l;..." in 480 px picture units (unflipped).', ""]
    # NIGHTRED598: each set's table is its own file (Fight4FeetDataM.gd / W.gd, the 500-line rule); Fight4FeetData.gd
    # preloads them and keeps rows().
    out = ROOT / "scripts" / "ui" / "fight4"
    for key, name, who in [("men", "M", "the men"), ("women", "W", "the women")]:
        base = ROOT / "assets" / "fight4" / key
        t = table([(base, ""), (base / "layers", "layers/"), (base / "life", "life/")])
        part = ["extends RefCounted",
                "## THINKLIFE2 (S596): Fight4FeetData.%s (%s) - each boot's canvas point per picture (tools/pics2d_life_feet.py). GENERATED - do not edit." % (name, who),
                "## Split from Fight4FeetData.gd for the 500-line rule (NIGHTRED598); read through Fight4FeetData.rows().", "",
                "const %s := {" % name]
        for run in sorted(t):
            part.append('\t"%s": %s,' % (run, "[" + ", ".join('"%s"' % s for s in t[run]) + "]"))
        part += ["}", ""]
        (out / ("Fight4FeetData%s.gd" % name)).write_text("\n".join(part), encoding="utf-8")
        print("LIFE_FEET %s runs=%d frames=%d" % (key, len(t), sum(len(v) for v in t.values())))
    lines += ['const _MEN := preload("res://scripts/ui/fight4/Fight4FeetDataM.gd")     # NIGHTRED598: the men\'s and the women\'s tables',
              'const _WOMEN := preload("res://scripts/ui/fight4/Fight4FeetDataW.gd")   # are two files (500-line rule)',
              "const M: Dictionary = _MEN.M", "const W: Dictionary = _WOMEN.W"]
    lines += ["", "", "static func rows(women: bool) -> Dictionary:", "\treturn W if women else M", ""]
    (out / "Fight4FeetData.gd").write_text("\n".join(lines), encoding="utf-8")


if __name__ == "__main__":
    main()
