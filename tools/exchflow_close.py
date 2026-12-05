"""exchflow_close.py - EXCHFLOW2 (S596): new runs into the fight4 screen's picture tables, nothing else touched.

EXCHFLOW1 s2 (b): a missed jab / body jab at Close borrowed the Mid picture (~45-67 px at each end). The Close runs are
rendered as every other range was (tools/pics2d_anim.gd range=1 ... layers=1 solo=1; then anim_web.py and layers_cut.py,
the men's under proto/twohands/img, the women's copies under the WOMENART1 work folder). This adds ONLY the named runs:
- Fight4Pics.gd / Fight4PicsW.gd RUNS: the run (its own frames), contact, times;
- Fight4LayerData.gd / W: RUNS (the two one-man rows), POS (the pair's two root tracks), FRONT (who is in front, the
  layers_front.py rule on these runs only - a full layers_front run rewrites letters of runs changed since);
- copies the frames into assets/fight4/<set>/ and layers/; for the men the front letters go into img/layers/front.json too.
The tables' other rows stay byte for byte (the generators would undo EXCHFLOW1's hand fixes to the women's roots).

    python tools/exchflow_close.py men|women <img_dir> <run> [<run> ...] [<new>=<old> ...] [--write]
<new>=<old>: the run <new> plays the frames of <old>, already in the table (Fight4Pics "same_as"; no layer rows of its own).
"""
import json
import re
import shutil
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(Path(__file__).resolve().parent))
import layerdata_io   # NIGHTRED598: Fight4LayerData*.gd are two files each, read / written as one text
UI = ROOT / "scripts" / "ui" / "fight4"
PICS = {"men": UI / "Fight4Pics.gd", "women": UI / "Fight4PicsW.gd"}
LD = {"men": UI / "Fight4LayerData.gd", "women": UI / "Fight4LayerDataW.gd"}
OUT = {"men": ROOT / "assets" / "fight4" / "men", "women": ROOT / "assets" / "fight4" / "women"}
MIN, CLEAR = 60, 0.6


def num(x):
    s = ("%.4f" % float(x)).rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


def arr(xs):
    return "[" + ", ".join(num(v) for v in xs) + "]"


def rgba(p):
    return np.array(Image.open(p).convert("RGBA")).astype(np.int16)


def front(img, rb, rr):
    s = ""
    for fb, fr in zip(rb["files"], rr["files"]):
        two = img / "anim" / fb.replace("_blue_", "_")
        if not two.exists():
            s += "."
            continue
        b, r = rgba(img / "layers" / fb), rgba(img / "layers" / fr)
        ov = (b[:, :, 3] > 200) & (r[:, :, 3] > 200)
        n = int(ov.sum())
        if n < MIN:
            s += "."
            continue
        t = np.array(Image.open(two).convert("RGB").resize((b.shape[1], b.shape[0]), Image.LANCZOS)).astype(np.int16)
        db, dr = np.abs(t - b[:, :, :3]).sum(2)[ov], np.abs(t - r[:, :, :3]).sum(2)[ov]
        nb, nr = int((db < dr).sum()), int((dr < db).sum())
        s += "b" if nb >= CLEAR * n else "r" if nr >= CLEAR * n else "."
    return s


def put_row(text, block, key, line):
    """the row in its sorted place inside const <block> := {...}; replaces a row of the same key"""
    head = "const %s := {\n" % block
    a = text.index(head) + len(head)
    b = text.index("\n}", a)
    rows = text[a:b].split("\n") if text[a:b] else []
    rows = [r for r in rows if not r.startswith('\t"%s": ' % key)]
    rows.append(line)
    rows.sort(key=lambda r: re.match(r'\t"([^"]+)"', r).group(1) if re.match(r'\t"([^"]+)"', r) else r)
    return text[:a] + "\n".join(rows) + text[b:]


def main():
    s, img = sys.argv[1], Path(sys.argv[2])
    runs = [r for r in sys.argv[3:] if not r.startswith("--") and "=" not in r]
    alias = [r.split("=") for r in sys.argv[3:] if "=" in r and not r.startswith("--")]
    write = "--write" in sys.argv
    A = json.loads((img / "anim" / "frames.json").read_text(encoding="utf-8"))["runs"]
    L = json.loads((img / "layers" / "frames.json").read_text(encoding="utf-8"))["runs"]
    pics, ld = PICS[s].read_text(encoding="utf-8"), layerdata_io.read(LD[s])   # NIGHTRED598: the table is two files
    fronts = {}
    for run in runs:
        a, rb, rr = A[run], L[run + "_blue"], L[run + "_red"]
        pics = put_row(pics, "RUNS", run, '\t"%s": ["%s", %d, %s],' % (run, run, int(a["contact"]), arr(a["offs"])))
        for side, r in (("blue", rb), ("red", rr)):
            c = int(r["contact"]) if r.get("contact") is not None else -1
            ld = put_row(ld, "RUNS", run + "_" + side, '\t"%s_%s": [%d, %s, %s],' % (run, side, c, arr(r["offs"]), arr(r["root"])))
        ld = put_row(ld, "POS", run, '\t"%s": [%s, %s],' % (run, arr(rb["root"]), arr(rr["root"])))
        f = front(img, rb, rr)
        if f.strip("."):
            ld = put_row(ld, "FRONT", run, '\t"%s": "%s",' % (run, f))
            fronts[run] = f
        print("CLOSE_RUN %s %s contact=%s frames=%d front=%s" % (s, run, a["contact"], len(a["files"]), f))
        if write:
            (OUT[s] / "layers").mkdir(parents=True, exist_ok=True)
            for x in a["files"]:
                shutil.copyfile(img / "anim" / x, OUT[s] / x)
            for x in rb["files"] + rr["files"]:
                shutil.copyfile(img / "layers" / x, OUT[s] / "layers" / x)
    for new, old in alias:
        m = re.search(r'^\t"%s": \["([a-z0-9_]+)", (-?\d+), (\[[^\]]*\])\],$' % old, pics, re.M)
        if m is None:
            print("CLOSE_ALIAS %s: no row %s" % (new, old))
            continue
        pics = put_row(pics, "RUNS", new, '\t"%s": ["%s", %s, %s],' % (new, m.group(1), m.group(2), m.group(3)))
        print("CLOSE_ALIAS %s %s plays %s" % (s, new, m.group(1)))
    if write:
        PICS[s].write_text(pics, encoding="utf-8", newline="\n")
        layerdata_io.write(LD[s], ld)
        fj = img / "layers" / "front.json"
        if fronts and fj.exists():
            F = json.loads(fj.read_text(encoding="utf-8"))
            F.update(fronts)
            json.dump(F, open(fj, "w", encoding="utf-8"), indent=0, sort_keys=True)
    print("CLOSE_RUNS set=%s runs=%d written=%s" % (s, len(runs), write))


main()
