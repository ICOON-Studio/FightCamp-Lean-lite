"""pics2d_life_feet.py - THINKLIFE2 (S596): where each boot meets the canvas, for every fight picture the ring draws.

The S596 video critic on the waiting men: "feet bolted ... no contact shadows". The ring (Fight4Ring + Fight4Shadows) draws a
soft shadow under each boot; this finds the boots in each picture's alpha: per column the lowest opaque pixel, columns cut
where that bottom jumps, the low runs kept (a boot's sole; the trunk and the arms end far higher). A boot that rises against
the run's first picture (a heel lift, a foot in the air in a step) keeps its shadow on the canvas where it stood and the
ring makes it smaller and fainter. Boots are matched to the first picture's by order along the ring line.

    python tools/pics2d_life_feet.py [--debug <dir> <glob>]

Reads assets/fight4/{men,women}/*.webp, layers/*.webp, life/*.webp; writes scripts/ui/fight4/Fight4FeetData.gd (GENERATED):
per set, run -> [frame strings], a frame "x,w,g,l;..." in 480 px picture units (unflipped): boot middle x, width, the canvas
y under it, how far it is lifted. GROUND1 (S601): every picture is read at 480 high (the 1024 re-renders had stale rows) and the
wide pictures (a man on the canvas: _ko, _getup, _knockdown) get rows too - the man down lies on his own shadow.
    python tools/pics2d_life_feet.py --js        the web page's twin, proto/twohands/f4_feet_data.js (from proto/twohands/img)
    python tools/pics2d_life_feet.py --measure <before|after> [--old] [--limit N] [--json out]   GROUND1's gap / offset table
"""
import re, sys
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
JUMP = 6        # px: a bottom that jumps more than this starts a new run of columns
LOW = 0.30      # a boot's run ends within this share of the man's height of the lowest pixel
MIN_W = 7
PIC = 480       # GROUND1: the table's units - every picture is read at this height
WIDE = re.compile(r"_ko(_r\d)?$|_getup|_knockdown$")


def boots(path: Path) -> list:
    im = Image.open(path).convert("RGBA")
    if im.size[1] != PIC:   # GROUND1 (S601): the 1024 px (and 2048 x 1024 wide) re-renders are read at 480 high, so every row is
        # in the 480 px units Fight4Shadows / f4_shadows.js scale by (the table had kept the old 480 renders' rows: stale)
        im = im.resize((round(im.size[0] * PIC / im.size[1]), PIC), Image.LANCZOS)
    a = np.asarray(im)[:, :, 3] > 100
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
            fs.sort()
            rows = run_rows([f for _, f in fs], "_side" in run)
            # GROUND1: a row's place is its FRAME NUMBER (a run with a gap - the .exe holds only frame 6 of the short rear
            # uppercut r2 - had its rows shifted onto the wrong frames); a missing frame gets an empty row
            line = [""] * (fs[-1][0] + 1)
            for (k, _), fr in zip(fs, rows):
                line[k] = ";".join("%d,%d,%d,%d" % tuple(b) for b in fr)
            out[pre + run] = line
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


# GROUND1 (S601): the shadow drawn under a boot, in table units - the ONE shape Fight4Shadows.gd and f4_shadows.js draw
# (each keeps a copy of these numbers; tests/fight4_ground_test.gd and proto/twohands/tools/ground1_check.mjs hold them equal).
# A tight contact shadow: a little wider than the boot, centred on the sole line, most of it hidden under the boot.
SH_W = 0.62       # half width = SH_W x the boot's width
SH_H = 0.32       # height = SH_H x the half width (at least SH_MIN units)
SH_MIN = 3.0
SH_UP = 0.5       # share of the height above the sole line (under the boot): centred on it, the darkest line where sole meets canvas
LIFT_U = 28.0     # units at which a lifted boot's shadow is smallest


def shadow(x, w, g, l, old=False):
    """[centre x, top, bottom, half width] of the shadow of one table boot, in table units"""
    lift = min(1.0, max(0.0, l / LIFT_U))
    if old:   # THINKLIFE2's shape (Fight4Shadows.gd before GROUND1, at 700 px a picture): hh >= 8 px, top 0.3 hh over the line
        hw = w * 0.9 * (1 - 0.35 * lift)
        hh = max(8.0 * PIC / 700.0, hw * 0.42)
        return [x, g - hh * 0.3, g + hh * 0.7, hw]
    hw = w * SH_W * (1 - 0.35 * lift)
    hh = max(SH_MIN, hw * SH_H)
    return [x, g - hh * SH_UP, g + hh * (1 - SH_UP), hw]


def kind(run: str) -> str:
    """the picture sets of GROUND1's table"""
    r = run.split("/")[-1]
    if WIDE.search(r):
        return "knockdown"
    if run.startswith("life/") or "_bob" in r:
        return "think loop"
    if re.search(r"step_in|back_off|slip_in|_side", r):
        return "step"
    if "guard" in r or re.search(r"_(lead|rear|both)_(high|low)", r):
        return "guard"
    if run.startswith("layers/"):
        return "one-man layer"
    if "_landed" in r or "_ko" in r:
        return "hit run"
    return "pair run"


# the homes: px a table unit at 1920 x 1080 (the .exe draws a picture 700 px high; the page 410 px x 2.3); 1680 x 945 is x0.875
HOMES = {"exe": 700.0 / PIC, "web": 410.0 / PIC * 2.3}


def parse_gd(paths: list) -> dict:
    out = {}
    for p in paths:
        for m in re.finditer(r'"([^"]+)": \[([^\]]*)\],', p.read_text(encoding="utf-8")):   # GROUND1: two runs a line
            out[m.group(1)] = re.findall(r'"([^"]*)"', m.group(2))
    return out


def parse_js(p: Path) -> dict:
    if not p.exists():
        return {}
    import json
    t = p.read_text(encoding="utf-8")
    return json.loads(t[t.index("export const FEET = ") + 19:t.rindex("}") + 1])


def measure(sets: list, which: str, old: bool, limit: int = 0) -> list:
    """sets: [(label, dirs [(dir, prefix)], table, home)]; the gap between each boot's sole (read fresh from the picture) and its
    shadow (from the table the home draws) and the shadow centre's offset from the boot centre, in screen px at both sizes.
    gap = 0 when the sole line lies inside the shadow; else how far the shadow is below (or above) it."""
    rows = []
    for label, dirs, tab, home in sets:
        stats = {}
        for d, pre in dirs:
            runs = {}
            for f in d.glob("*.webp"):
                m = re.match(r"(.+)_(\d+)$", f.stem)
                if m:
                    runs.setdefault(m.group(1), []).append((int(m.group(2)), f))
            for run, fs in sorted(runs.items()):
                key, k = pre + run, kind(pre + run)
                st = stats.setdefault(k, {"frames": 0, "nrow": 0, "boots": 0, "lifted": 0, "none": 0, "gaps": [], "offs": []})
                fs.sort()
                fs = fs[:: max(1, len(fs) // limit)] if limit else fs
                t = tab.get(key)
                for n, f in fs:
                    st["frames"] += 1
                    fr = [[int(v) for v in b.split(",")] for b in t[n].split(";") if b] if t and n < len(t) else None
                    if fr is None:
                        st["nrow"] += 1
                    for b in boots(f):
                        st["boots"] += 1
                        near = [r for r in (fr or []) if abs(r[0] - b[0]) < 40]
                        if not near:
                            st["none"] += 1
                            continue
                        r = min(near, key=lambda r: abs(r[0] - b[0]))
                        if r[3] > 0:
                            st["lifted"] += 1
                            continue
                        cx, top, bot, hw = shadow(*r, old=old)
                        sole = b[2]
                        gap = top - sole if top > sole else sole - bot if bot < sole else 0.0
                        st["gaps"].append(gap * HOMES[home])
                        st["offs"].append(abs(cx - b[0]) * HOMES[home])
        for k, st in sorted(stats.items()):
            g, o = sorted(st["gaps"]), sorted(st["offs"])
            q = lambda a, p: a[min(len(a) - 1, int(p * len(a)))] if a else None
            rows.append({"home": label, "set": k, "frames": st["frames"], "boots": st["boots"], "planted": len(g), "lifted": st["lifted"],
                         "no_shadow": st["none"], "frames_no_row": st["nrow"],
                         "gap_max": [q(g, 1.0), q(g, 1.0) and q(g, 1.0) * 0.875], "gap_p95": q(g, 0.95),
                         "off_max": [q(o, 1.0), q(o, 1.0) and q(o, 1.0) * 0.875], "when": which})
    return rows


def web_table() -> dict:
    base = ROOT / "proto" / "twohands" / "img"
    return table([(base / "anim", ""), (base / "layers", "layers/")])


def write_js(t: dict) -> None:
    import json
    p = ROOT / "proto" / "twohands" / "f4_feet_data.js"
    p.write_text("/* GROUND1 (S601): the JS twin of scripts/ui/fight4/Fight4FeetData.gd for the web page (f4_shadows.js) - each boot's canvas\n"
                 "   point per picture, made by tools/pics2d_life_feet.py --js from proto/twohands/img/{anim,layers}. GENERATED - do not edit.\n"
                 "   run (layers: \"layers/<run>\") -> one string a frame, \"x,w,g,l;...\" in 480 px picture units (unflipped), as the .gd. */\n"
                 "export const FEET = " + json.dumps(t, separators=(",", ":"), sort_keys=True) + ";\n", encoding="utf-8")
    print("LIFE_FEET web runs=%d frames=%d -> %s" % (len(t), sum(len(v) for v in t.values()), p.relative_to(ROOT)))


def main() -> None:
    if len(sys.argv) > 3 and sys.argv[1] == "--debug":
        debug(Path(sys.argv[2]), sys.argv[3])
        return
    if len(sys.argv) > 1 and sys.argv[1] == "--js":
        write_js(web_table())
        return
    if len(sys.argv) > 1 and sys.argv[1] == "--measure":   # --measure <before|after> [--old] [--limit N] [--json out]
        import json
        a = sys.argv[2:]
        old, lim = "--old" in a, int(a[a.index("--limit") + 1]) if "--limit" in a else 0
        f4 = ROOT / "scripts" / "ui" / "fight4"
        men, web = ROOT / "assets" / "fight4" / "men", ROOT / "proto" / "twohands" / "img"
        sets = [("exe", [(men, ""), (men / "layers", "layers/"), (men / "life", "life/")], parse_gd([f4 / "Fight4FeetDataM.gd"]), "exe"),
                ("web", [(web / "anim", ""), (web / "layers", "layers/")], parse_js(ROOT / "proto" / "twohands" / "f4_feet_data.js"), "web")]
        rows = measure(sets, a[0] if a else "now", old, lim)
        for r in rows:
            gm, om = r["gap_max"], r["off_max"]
            f = lambda v: "-" if v is None else "%.1f" % v
            print("GROUND_TABLE %-4s %-14s frames=%5d boots=%5d planted=%5d lifted=%4d no_shadow=%5d | gap max %s / %s px (p95 %s) | offset max %s / %s px"
                  % (r["home"], r["set"], r["frames"], r["boots"], r["planted"], r["lifted"], r["no_shadow"], f(gm[0]), f(gm[1]), f(r["gap_p95"]), f(om[0]), f(om[1])))
        if "--json" in a:
            Path(a[a.index("--json") + 1]).write_text(json.dumps(rows, indent=1), encoding="utf-8")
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
        ks = sorted(t)   # GROUND1: two runs a line - the knockdowns' rows took one table past the 500-line rule
        for i in range(0, len(ks), 2):
            part.append("\t" + " ".join('"%s": %s,' % (run, "[" + ", ".join('"%s"' % s for s in t[run]) + "]") for run in ks[i:i + 2]))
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
