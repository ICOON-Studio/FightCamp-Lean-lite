"""LIVEGUARD6 (S603): install LIVEGUARD5's waiting men (round 3, his Q-S294-418 "Yes, put it in") into both homes.
Only NEW rows are written; every other row of every table stays byte for byte.

  python ops/Tools/cascadeur/liveguard6/install.py <render_dir_long>:<run> <render_dir_mid>:<run> [prefix=wait_lg]

  web  (proto/twohands/fight4.html idle()): two-man runs <prefix> (Long) and <prefix>_r2 (Mid) in proto/twohands/img/anim/
       (anim_web.py, 480 px webp + masks) and their rows in img/anim/frames.json.
  .exe (scripts/ui/fight4/Fight4Life.gd base rows): one man a layer (layers_cut.py with his solo pictures) from the Long
       render, each man's 10 s take cut at the frames where he is home in the first picture's pose into rhythm cycles (any
       can follow any, or a move): rows life_lg_<side>, life_lg2_<side>, ... in Fight4LifeData.gd M, frames in
       assets/fight4/men/life/. Women: not rendered (Fight4Life keeps their old rows by its fallback).
The tools run on copies under E:/FightCamp/wt_tmp/LIVEGUARD6 (they write next to themselves), never on proto/twohands/img.
Prints LG6_INSTALL web_runs=.. web_frames=.. life_rows=.. life_frames=.. and the cut of each man.
"""
import json, re, shutil, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "tools"))
from liveguard_join import pose_jump, read, size  # noqa: E402
TW = ROOT / "proto" / "twohands" / "tools"
WEB = ROOT / "proto" / "twohands" / "img" / "anim"
LIFE = ROOT / "assets" / "fight4" / "men" / "life"
DATA = ROOT / "scripts" / "ui" / "fight4" / "Fight4LifeData.gd"
STAGE = Path("E:/FightCamp/wt_tmp/LIVEGUARD6")
CUT_PX = 15.0    # LIVEGUARD3's join bar (480-px page units)
HOME_M = 0.03    # the man's root this near where it began (round 4's 20 s take is home less often: S604)
MIN_S = 0.6      # a rhythm cycle at least this long


def stage_run(src: str, run: str, new: str) -> Path:
    """a copy of the render with the run (files, masks, solo pictures, frames.json row) named new"""
    s, d = Path(src), STAGE / ("src_" + new)
    if d.exists():
        shutil.rmtree(d)
    d.mkdir(parents=True)
    doc = json.loads((s / "frames.json").read_text(encoding="utf-8"))
    row = doc["runs"][run]
    for p in s.glob(run + "_*.png"):
        rest = p.name[len(run):]
        if re.match(r"^_\d+(_mask|_solo_blue|_solo_red)?\.png$", rest):
            shutil.copyfile(p, d / (new + rest))
    row = dict(row); row["files"] = [f.replace(run, new, 1) for f in row["files"]]
    doc["runs"] = {new: row}
    (d / "frames.json").write_text(json.dumps(doc, indent=1), encoding="utf-8")
    return d


def upsert(text, block, rows):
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


def cuts_of(render: Path, run_files: list, side: str, root: list, offs: list) -> list:
    """frames where the man is home (root) in the first picture's pose (his solo pictures): every cycle starts and ends on one,
    so any cycle can follow any other or a move, as Fight4Life's rhythm rows do; each cycle at least MIN_S long"""
    first = read(render / run_files[0].replace(".png", "_solo_%s.png" % side), side)
    ok = [k for k in range(len(run_files)) if abs(float(root[k]) - float(root[0])) <= HOME_M
          and size(pose_jump(first, read(render / run_files[k].replace(".png", "_solo_%s.png" % side), side))) <= CUT_PX]
    cuts = [0]
    for k in ok[1:]:
        if float(offs[k]) - float(offs[cuts[-1]]) >= MIN_S:
            cuts.append(k)
    if cuts[-1] != len(run_files) - 1:
        if float(offs[-1]) - float(offs[cuts[-1]]) < MIN_S and len(cuts) > 1:
            cuts.pop()
        cuts.append(len(run_files) - 1)
    print("LG6_CUT %s home frames %d, cycles at %s (s %s)" % (side, len(ok), cuts, [round(float(offs[k]) - float(offs[0]), 2) for k in cuts]))
    return cuts


def main():
    (long_dir, long_run), (mid_dir, mid_run) = (a.rsplit(":", 1) for a in sys.argv[1:3])
    pre = next((a[7:] for a in sys.argv[3:] if a.startswith("prefix=")), "wait_lg")
    T = STAGE / "m"; tools, img = T / "tools", T / "img"
    if T.exists():
        shutil.rmtree(T)
    tools.mkdir(parents=True)
    for f in ("anim_web.py", "layers_cut.py"):
        shutil.copyfile(TW / f, tools / f)
    srcs = [stage_run(long_dir, long_run, pre), stage_run(mid_dir, mid_run, pre + "_r2")]
    py = sys.executable
    run = lambda *a: print(subprocess.run([py, *a], check=True, capture_output=True, text=True).stdout.strip().splitlines()[-1])
    run(str(tools / "anim_web.py"), *map(str, srcs))
    run(str(tools / "layers_cut.py"), "only=" + pre, "solo=" + str(srcs[0]))
    A = json.loads((img / "anim" / "frames.json").read_text(encoding="utf-8"))["runs"]
    L = json.loads((img / "layers" / "frames.json").read_text(encoding="utf-8"))["runs"]
    # web: the two-man runs and their rows (the page's own table, merged: only these keys)
    wt_p = WEB / "frames.json"; wt = json.loads(wt_p.read_text(encoding="utf-8")); nweb = 0
    for n in (pre, pre + "_r2"):
        r = A[n]
        for f in r["files"] + r.get("masks", []):
            shutil.copyfile(img / "anim" / f, WEB / f); nweb += 1
        wt["runs"][n] = r
    wt_p.write_text(json.dumps(wt, indent=1), encoding="utf-8")
    # .exe: each man's layer row from the Long render, cut in two
    t = next(LIFE.glob("life_hop_blue_0.webp.import")).read_text(encoding="utf-8")
    tmpl = '[remap]\n\nimporter="texture"\ntype="CompressedTexture2D"\n\n' + t[t.index("[params]"):]   # Godot fills in uid / path
    rows, nlife = {}, 0
    src_files = json.loads((srcs[0] / "frames.json").read_text(encoding="utf-8"))["runs"][pre]["files"]
    for side in ("blue", "red"):
        lr = L["%s_%s" % (pre, side)]
        offs, root, files = lr["offs"], lr["root"], lr["files"]
        cuts = cuts_of(srcs[0], src_files, side, root, offs)
        parts = [("life_lg" + (str(i + 1) if i else ""), cuts[i], cuts[i + 1] + 1) for i in range(len(cuts) - 1)]
        for name, a, b in parts:
            row = "%s_%s" % (name, side)
            t0 = float(offs[a])
            for i, f in enumerate(files[a:b]):
                dst = LIFE / ("%s_%d.webp" % (row, i))
                shutil.copyfile(img / "layers" / f, dst)
                if not dst.with_name(dst.name + ".import").exists():
                    dst.with_name(dst.name + ".import").write_text(tmpl, encoding="utf-8")
                nlife += 1
            rows[row] = '\t"%s": [%s, %s],' % (row, json.dumps([round(float(x) - t0, 3) for x in offs[a:b]]), json.dumps([round(float(x), 4) for x in root[a:b]]))
    txt = DATA.read_text(encoding="utf-8")
    nl = "\r\n" if "\r\n" in txt[:400] else "\n"
    DATA.write_text(upsert(txt.replace("\r\n", "\n"), "M", rows).replace("\n", nl), encoding="utf-8", newline="")
    print("LG6_INSTALL web_runs=2 web_frames=%d life_rows=%d life_frames=%d" % (nweb, len(rows), nlife))


if __name__ == "__main__":
    main()
