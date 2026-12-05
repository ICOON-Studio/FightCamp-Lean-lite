"""OVERHAND2 (S597): OVERHAND1's install.py, used as it was for the MEN (the women keep OVERHAND1's runs: their tables are not
in this task's files). Run tools/ground_lock.py on each render dir first (GROUNDLOCK1: the shipped runs are locked).

OVERHAND1 (S597): install the overhand renders into the web and .exe tables (only the overhand rows are touched).

  python ops/Tools/cascadeur/overhand1/install.py m <render_dir> ...   men: proto/twohands/img/anim + img/layers (anim_web.py,
         layers_cut.py, layers_front.py), assets/fight4/men[/layers], Fight4Pics.gd + Fight4LayerData.gd overhand rows
  python ops/Tools/cascadeur/overhand1/install.py w <render_dir> ...   women: the same tools copied under E:/FightCamp/wt_tmp/OVERHAND1/w_stage
         (the women's web tables are not in the repo - WOMENART1/2), assets/fight4/women[/layers], Fight4PicsW.gd + Fight4LayerDataW.gd

Fight4Pics*.gd / Fight4LayerData*.gd are generated tables; this edits only the rows whose name holds "_overhand_" and is one of
the runs rendered (landed / blocked / missed at r3, r2, r1, and the short one) - every other row stays byte for byte.
A layer row / POS / FRONT entry is written for each rendered overhand run (both men: the trade and answer scenes draw from them).
Prints OVERHAND_INSTALL set=<m|w> runs=<n> rows=<n> pos=<n> front=<n> frames=<n> layer_frames=<n>.
"""
import json, re, shutil, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "tools"))
import layerdata_io   # NIGHTRED598: Fight4LayerData*.gd are two files each, read / written as one text
TW = ROOT / "proto" / "twohands" / "tools"
UI = ROOT / "scripts" / "ui" / "fight4"
STAGE = Path("E:/FightCamp/wt_tmp/OVERHAND1/w_stage")
RX = re.compile(r"^(red|blue)_overhand_(landed|blocked|missed)(_r[12])?$|^(red|blue)_overhand_short$")


def num(x, men):
    s = json.dumps(x)
    return re.sub(r"(?<![\d.])(-?\d+)\.0(?=[,\]])", r"\1", s) if men else s


def upsert(text, block, rows):
    """Replace or insert '\t"key": ...' lines inside 'const <block> := {' ... '\n}' (sorted position for a new key)."""
    head = "const %s := {\n" % block
    a = text.index(head) + len(head)
    b = text.index("\n}", a)
    lines = text[a:b].split("\n") if text[a:b] else []
    keys = [re.match(r'^\t"([^"]+)"', l).group(1) for l in lines]
    for k, line in sorted(rows.items()):
        if k in keys:
            lines[keys.index(k)] = line
        else:
            i = next((j for j, kk in enumerate(keys) if kk > k), len(keys))
            lines.insert(i, line); keys.insert(i, k)
    return text[:a] + "\n".join(lines) + text[b:]


def write_import(dst: Path, tmpl: Path):
    if (dst.parent / (dst.name + ".import")).exists():
        return
    t = tmpl.read_text(encoding="utf-8")
    params = t[t.index("[params]"):]
    (dst.parent / (dst.name + ".import")).write_text('[remap]\n\nimporter="texture"\ntype="CompressedTexture2D"\n\n' + params, encoding="utf-8")


def main():
    st, dirs = sys.argv[1], [str(Path(d)) for d in sys.argv[2:]]
    men = st == "m"
    if men:
        tools, img = TW, ROOT / "proto" / "twohands" / "img"
    else:
        tools, img = STAGE / "tools", STAGE / "img"
        tools.mkdir(parents=True, exist_ok=True)
        for f in ("anim_web.py", "layers_cut.py", "layers_front.py"):
            shutil.copyfile(TW / f, tools / f)
    py = sys.executable
    run = lambda *a: print(subprocess.run([py, *a], check=True, capture_output=True, text=True).stdout.strip().splitlines()[-1])
    run(str(tools / "anim_web.py"), *dirs)
    A = json.loads((img / "anim" / "frames.json").read_text(encoding="utf-8"))["runs"]
    names = sorted(k for k in A if RX.match(k) and not A[k].get("same_as") and str(A[k].get("clip", "")).startswith("animo_Overhand"))
    run(str(tools / "layers_cut.py"), "only=" + ",".join(names), "solo=" + ",".join(dirs))
    if men:   # layers_front.py rewrites front.json for every run; keep every other run's letters as they were
        fj = img / "layers" / "front.json"
        old = json.loads(fj.read_text(encoding="utf-8"))
        subprocess.run([py, str(tools / "layers_front.py")], check=True, capture_output=True)
        new = json.loads(fj.read_text(encoding="utf-8"))
        keep = {k: v for k, v in old.items() if k not in names}
        keep.update({k: v for k, v in new.items() if k in names})
        json.dump(keep, open(fj, "w", encoding="utf-8"), indent=0, sort_keys=True)
    else:
        subprocess.run([py, str(tools / "layers_front.py")], check=True, capture_output=True)
    L = json.loads((img / "layers" / "frames.json").read_text(encoding="utf-8"))["runs"]
    F = json.loads((img / "layers" / "front.json").read_text(encoding="utf-8"))
    out = ROOT / "assets" / "fight4" / ("men" if men else "women")
    pics_p, ld_p = UI / ("Fight4Pics.gd" if men else "Fight4PicsW.gd"), UI / ("Fight4LayerData.gd" if men else "Fight4LayerDataW.gd")
    pics, ld = pics_p.read_text(encoding="utf-8"), layerdata_io.read(ld_p)
    prow, lrow, pos, front, nf, nl = {}, {}, {}, {}, 0, 0
    tmpl_a = next(out.glob("*_rear_hook_landed_0.webp.import"))
    tmpl_l = next((out / "layers").glob("*_rear_hook_landed_*_0.webp.import"))
    for n in names:
        r = A[n]
        prow[n] = '\t"%s": ["%s", %d, %s],' % (n, n, int(r["contact"]), num(r["offs"], men))
        for f in r["files"]:
            shutil.copyfile(img / "anim" / f, out / f); write_import(out / f, tmpl_a); nf += 1
        for side in ("blue", "red"):
            k = "%s_%s" % (n, side)
            lr = L[k]
            lrow[k] = '\t"%s": [%d, %s, %s],' % (k, int(lr["contact"]) if lr.get("contact") is not None else -1, num(lr["offs"], men), num(lr["root"], men))
            for f in lr["files"]:
                shutil.copyfile(img / "layers" / f, out / "layers" / f); write_import(out / "layers" / f, tmpl_l); nl += 1
        pos[n] = '\t"%s": [%s, %s],' % (n, num(L[n + "_blue"]["root"], men), num(L[n + "_red"]["root"], men))
        if F.get(n):
            front[n] = '\t"%s": "%s",' % (n, F[n])
    pics = upsert(pics, "RUNS", prow)
    ld = upsert(upsert(upsert(ld, "RUNS", lrow), "POS", pos), "FRONT", front)
    nl_of = lambda p: "\r\n" if b"\r\n" in p.read_bytes()[:400] else "\n"   # keep the checkout's line ends
    pics_p.write_text(pics, encoding="utf-8", newline=nl_of(pics_p))
    layerdata_io.write(ld_p, ld, nl_of(ld_p))
    print("OVERHAND_INSTALL set=%s runs=%d rows=%d pos=%d front=%d frames=%d layer_frames=%d" % (st, len(prow), len(lrow), len(pos), len(front), nf, nl))


main()
