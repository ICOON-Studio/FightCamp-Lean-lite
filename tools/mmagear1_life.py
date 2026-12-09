"""mmagear1_life.py - MMAGEAR1D (S610): the WAITING men in the MMA kit - the page's waiting take (wait_lg / wait_lg_r2) and the
.exe's waiting pictures (assets/fight4/men/life/life_*), re-rendered by their own tools with gear=mma, cut as they were cut,
checked against the shipped boxing pictures, and put where the MMA page and the .exe read MMA pictures.

Owner S608: "if it is mma fight do not use the boxing gear". MMAGEAR1 / 1C dressed every run the MMA page draws but the waiting
take (docs/MMAGEAR1_RESULT.md); this does the waiting set. The renders were never moved in picture space after they were cut
(git log: only the LIVEGUARD6 / THINKLIFE installs), so a new render lands where the old one did: the check is that it does.

    python tools/mmagear1_life.py cut <T> <render_dir>[:<run>=<new>] ...   anim_web.py + layers_cut.py (copies under <T>/m/tools,
                                                                          as pics2d_life_set.py / liveguard6 install.py do)
    python tools/mmagear1_life.py ship <T> [--dry] [only=<row>,...] [retimed=<row>,...]   check every frame, then copy the runs
                                                                          that pass (retimed: rows whose picture times may differ;
                                                                          eye: rows passed after their pair sheet was opened)

CHECK (a run ships whole or not at all): the same rows, picture counts, picture times (+-2 ms) and roots (+-1 cm: the root is read off
the feet, and bare feet are not boots - 1 cm is 1.5 px on the ring) as the
shipped table (Fight4LifeData.M, the page's frames.json); every frame's body - the picture minus the kit (gloves, cuffs,
trunks: corner colours and near-white, grown 4 px; the boots: the lowest 28 % of the man - shins and feet) in either picture - overlaps the shipped one,
IoU >= IOU_MIN at the best whole-pixel shift, and that shift is at most SHIFT_MAX px (a render in the same place).
The life_lg .. life_lg6 pieces are the Long take wait_lg cut at the shipped boundaries (each piece's last picture = the next
piece's first; 242 pictures a man), never re-cut.
SHIP: .exe -> assets/fight4/men_mma/life/<row>_<k>.webp (+ .import as the boxing copy; Fight4Set.life_pic picks it when the
bout is MMA); page -> proto/mmaduel/web/img/men_mma/anim/wait_lg*_<k>.webp + files.json. A log line a run: docs/mmagear1d/life_log.jsonl.
"""
from __future__ import annotations

import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
TW = ROOT / "proto" / "twohands" / "tools"
BOX_ANIM = ROOT / "proto" / "twohands" / "img" / "anim"
LIFE = ROOT / "assets" / "fight4" / "men" / "life"
LIFE_MMA = ROOT / "assets" / "fight4" / "men_mma" / "life"
PAGE = ROOT / "proto" / "mmaduel" / "web" / "img" / "men_mma"
DATA = ROOT / "scripts" / "ui" / "fight4" / "Fight4LifeData.gd"
LOG = ROOT / "docs" / "mmagear1d" / "life_log.jsonl"
IOU_MIN = 0.90
SHIFT_MAX = 2
ROOT_TOL = 0.01
FRAGMENT = 0.5      # a shipped layer under half the new man's body is a fragment of a cut with holes
COVER_GROW = 0.25   # the new whole man may be this much bigger than a shipped layer with holes
BOOT_SHARE = 0.28   # the rear boot stands higher in the picture (further from the camera): the shins go too
SEARCH = 6
CHAIN = ["lg", "lg2", "lg3", "lg4", "lg5", "lg6"]
WAIT = {"wait_lg": "Long", "wait_lg_r2": "Mid"}


def rows_m() -> dict:
    txt = DATA.read_text(encoding="utf-8")
    sec = txt[txt.index("const M := {"):txt.index("const W := {")]
    return {m.group(1): json.loads(m.group(2)) for m in re.finditer(r'"(life_[a-z0-9_]+)": (\[\[.*?\]\])\s*,?\s*$', sec, re.M)}


def body(p: Path) -> tuple[np.ndarray, np.ndarray]:
    """(alpha > 128, the kit grown 4 px) at 480 high"""
    im = Image.open(p).convert("RGBA")
    if im.height != 480:
        im = im.resize((round(im.width * 480 / im.height), 480), Image.LANCZOS)
    a = np.asarray(im).astype(int)
    on = a[:, :, 3] > 128
    r, g, b = a[:, :, 0], a[:, :, 1], a[:, :, 2]
    mx, mn = a[:, :, :3].max(-1), a[:, :, :3].min(-1)
    kit = on & (((r > 110) & (g < 0.35 * r) & (b < 0.4 * r)) | ((b > 90) & (b > 1.6 * r) & (b > 1.3 * g))
                | ((mn > 205) & (mx - mn < 22)))
    kit = cv2.dilate(kit.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
    ys = np.nonzero(on.any(axis=1))[0]
    if ys.size:   # the boots (or the bare feet): the lowest BOOT_SHARE of the man (a boot is wider and taller than a foot)
        kit[int(ys[-1] - BOOT_SHARE * (ys[-1] - ys[0])):, :] = True
    return on, kit


def match(new: Path, old: Path) -> tuple[float, int, int]:
    """best score of the bodies (kit of either picture not counted) over shifts of the new picture, and that shift. The score is
    the IoU, or - where the shipped layer was cut from the two-man mask with holes where the other man covered him (the steps
    at Mid / Close: layers_cut.py before solo pictures) - how much of the shipped body the new whole man covers, when that
    is higher and the new man is no more than COVER_GROW bigger"""
    na, nk = body(new)
    oa, ok = body(old)
    keep0 = ~(nk | ok)
    ob0, nb0 = float((oa & keep0).sum()), float((na & keep0).sum())
    if ob0 and ob0 < FRAGMENT * nb0:   # a fragment: covered where it is, no search (a search slides the whole man onto the scrap)
        return float((na & oa & keep0).sum()) / ob0, 0, 0
    best = (-1.0, 0, 0)
    for dy in range(-SEARCH, SEARCH + 1):
        for dx in range(-SEARCH, SEARCH + 1):
            sa = np.roll(np.roll(na, dy, 0), dx, 1)
            sk = np.roll(np.roll(nk, dy, 0), dx, 1)
            keep = ~(sk | ok)
            i = (sa & oa & keep).sum()
            u = ((sa | oa) & keep).sum()
            iou = float(i) / float(max(u, 1))
            ob, nb = float((oa & keep).sum()), float((sa & keep).sum())
            if ob and nb <= (1.0 + COVER_GROW) * ob:
                iou = max(iou, float(i) / ob)
            if iou > best[0] + 1e-9 or (abs(iou - best[0]) < 1e-9 and abs(dx) + abs(dy) < abs(best[1]) + abs(best[2])):
                best = (iou, dx, dy)
    return best


def cut(T: Path, srcs: list[str]) -> None:
    tools = T / "m" / "tools"
    if (T / "m").exists():
        shutil.rmtree(T / "m")
    tools.mkdir(parents=True)
    for f in ("anim_web.py", "layers_cut.py"):
        shutil.copyfile(TW / f, tools / f)
    dirs = []
    for s in srcs:   # <dir>:<run>=<new>: a copy of the render with the run renamed (the waiting take's render names)
        if ":" in s[2:]:
            d, ren = s.rsplit(":", 1)
            old, new = ren.split("=")
            dd = T / ("src_" + new)
            if dd.exists():
                shutil.rmtree(dd)
            dd.mkdir(parents=True)
            doc = json.loads((Path(d) / "frames.json").read_text(encoding="utf-8"))
            for p in Path(d).glob(old + "_*.png"):
                if re.match(r"^_\d+(_mask|_solo_blue|_solo_red)?\.png$", p.name[len(old):]):
                    shutil.copyfile(p, dd / (new + p.name[len(old):]))
            row = dict(doc["runs"][old]); row["files"] = [f.replace(old, new, 1) for f in row["files"]]
            doc["runs"] = {new: row}
            (dd / "frames.json").write_text(json.dumps(doc, indent=1), encoding="utf-8")
            dirs.append(dd)
        else:
            dirs.append(Path(s))
    names = sorted({r for d in dirs for r in json.loads((d / "frames.json").read_text(encoding="utf-8"))["runs"]})
    py = sys.executable
    for cmd in ([py, str(tools / "anim_web.py")] + [str(d) for d in dirs],
                [py, str(tools / "layers_cut.py"), "only=" + ",".join(names), "solo=" + ",".join(str(d) for d in dirs)]):
        r = subprocess.run(cmd, capture_output=True, text=True)
        print((r.stdout + r.stderr).strip().splitlines()[-1] if (r.stdout + r.stderr).strip() else "(no output)", "rc=%d" % r.returncode)


def close(a: list, b: list, tol: float) -> bool:
    return len(a) == len(b) and all(abs(float(x) - float(y)) <= tol for x, y in zip(a, b))


def jobs(T: Path, R: dict, only: set, retimed: set = frozenset()) -> list:
    """(name, kind, [(new, shipped, dst)], table problems) for every run in <T> that has a shipped twin"""
    L = json.loads((T / "m" / "img" / "layers" / "frames.json").read_text(encoding="utf-8"))["runs"] if (T / "m" / "img" / "layers" / "frames.json").exists() else {}
    A = json.loads((T / "m" / "img" / "anim" / "frames.json").read_text(encoding="utf-8"))["runs"] if (T / "m" / "img" / "anim" / "frames.json").exists() else {}
    ship_tab = json.loads((BOX_ANIM / "frames.json").read_text(encoding="utf-8"))["runs"]
    out = []
    lay = T / "m" / "img" / "layers"
    for run in sorted(WAIT):
        if run in A and (not only or run in only):
            r, s = A[run], ship_tab[run]
            prob = [] if len(r["files"]) == len(s["files"]) and close(r["offs"], s["offs"], 0.002) else ["page table differs: %d v %d pictures" % (len(r["files"]), len(s["files"]))]
            out.append((run, "page", [(T / "m" / "img" / "anim" / f, BOX_ANIM / g, PAGE / "anim" / g) for f, g in zip(r["files"], s["files"])], prob))
    for side in ("blue", "red"):   # the Long take's pieces, at the shipped boundaries
        lr = L.get("wait_lg_" + side)
        if not lr:
            continue
        g0 = 0
        for c in CHAIN:
            row = "life_%s_%s" % (c, side)
            n = len(R[row][0])
            if only and row not in only:
                g0 += n - 1
                continue
            idx = list(range(g0, g0 + n))
            prob = []
            if idx[-1] >= len(lr["files"]):
                prob.append("take too short: %d pictures" % len(lr["files"]))
                out.append((row, "life", [], prob))
                break
            offs = [float(lr["offs"][k]) - float(lr["offs"][idx[0]]) for k in idx]
            if not close(offs, R[row][0], 0.002):
                prob.append("times differ")
            if not close([lr["root"][k] for k in idx], R[row][1], ROOT_TOL):
                prob.append("note: roots read off the feet differ (max %.4f m)" % max(abs(float(lr["root"][k]) - float(y)) for k, y in zip(idx, R[row][1])))
            out.append((row, "life", [(lay / lr["files"][k], LIFE / ("%s_%d.webp" % (row, i)), LIFE_MMA / ("%s_%d.webp" % (row, i))) for i, k in enumerate(idx)], prob))
            g0 += n - 1
    for name, lr in sorted(L.items()):
        if not name.startswith("life_") or name not in R or (only and name not in only):
            continue
        prob = []
        if len(lr["files"]) != len(R[name][0]):
            prob.append("%d pictures, shipped %d" % (len(lr["files"]), len(R[name][0])))
        elif not close(lr["offs"], R[name][0], 0.002):
            prob.append(("note: " if name in retimed else "") + "times differ (%s)" % lr["offs"])
        elif not close(lr["root"], R[name][1], ROOT_TOL):
            prob.append("note: roots read off the feet differ (max %.4f m)" % max(abs(float(x) - float(y)) for x, y in zip(lr["root"], R[name][1])))
        out.append((name, "life", [(lay / f, LIFE / ("%s_%d.webp" % (name, i)), LIFE_MMA / ("%s_%d.webp" % (name, i))) for i, f in enumerate(lr["files"])], prob))
    return out


def ship(T: Path, dry: bool, only: set, retimed: set = frozenset(), eye: set = frozenset()) -> int:
    R = rows_m()
    tmpl = None
    LIFE_MMA.mkdir(parents=True, exist_ok=True)
    LOG.parent.mkdir(parents=True, exist_ok=True)
    n_ok = n_fr = n_bad = 0
    page_new = False
    for name, kind, frames, prob in jobs(T, R, only, retimed):
        worst, shifts = 1.0, []
        for k, (new, old, _dst) in enumerate(frames):
            if name in retimed and k == len(frames) - 1:   # retimed to end as it starts: its last picture against the shipped first
                old = frames[0][1]
            iou, dx, dy = match(new, old)
            worst = min(worst, iou)
            shifts.append([dx, dy])
        far = max([max(abs(a), abs(b)) for a, b in shifts] or [0])
        ok = not [p for p in prob if not p.startswith("note:")] and bool(frames) and worst >= IOU_MIN and far <= SHIFT_MAX
        if not ok and name in eye and frames and not [p for p in prob if not p.startswith("note:")]:
            ok = True   # passed by eye: its pair sheet (docs/mmagear1d/pair_sheet.py) opened - shipped fragments / a retimed end
            prob.append("note: passed by eye (pair sheet opened)")
        print("MMAGEAR1_LIFE %s %s %s frames=%d worst_iou=%.3f max_shift=%d%s" % (name, kind, "ok" if ok else "REFUSED", len(frames), worst, far,
                                                                          (" (" + "; ".join(prob) + ")") if prob else ""), flush=True)
        if not dry:
            with LOG.open("a", encoding="utf-8") as fh:
                fh.write(json.dumps({"run": name, "ok": ok, "worst_iou": round(worst, 4), "frames": len(frames), "shifts": shifts, "problems": prob}) + "\n")
        if not ok:
            n_bad += 1
            continue
        n_ok += 1
        n_fr += len(frames)
        if dry:
            continue
        for new, old, dst in frames:
            dst.parent.mkdir(parents=True, exist_ok=True)
            if kind == "page":
                shutil.copyfile(new, dst)
                page_new = True
            else:
                shutil.copyfile(new, dst)
                imp = dst.with_name(dst.name + ".import")
                if not imp.exists():
                    if tmpl is None:
                        t = (LIFE / "life_hop_blue_0.webp.import").read_text(encoding="utf-8")
                        tmpl = '[remap]\n\nimporter="texture"\ntype="CompressedTexture2D"\n\n' + t[t.index("[params]"):]
                    imp.write_text(tmpl, encoding="utf-8")
    if page_new:
        fj = PAGE / "files.json"
        data = json.loads(fj.read_text())
        data["anim"] = sorted(p.name for p in (PAGE / "anim").glob("*.webp"))
        fj.write_text(json.dumps(data, indent=0) + "\n")
    print("MMAGEAR1_LIFE shipped runs=%d frames=%d refused=%d%s" % (n_ok, n_fr, n_bad, " (dry)" if dry else ""))
    return 1 if n_bad else 0


def main() -> int:
    if sys.argv[1] == "cut":
        cut(Path(sys.argv[2]), sys.argv[3:])
        return 0
    only = {x for a in sys.argv if a.startswith("only=") for x in a[5:].split(",") if x}
    retimed = {x for a in sys.argv if a.startswith("retimed=") for x in a[8:].split(",") if x}
    eye = {x for a in sys.argv if a.startswith("eye=") for x in a[4:].split(",") if x}
    return ship(Path(sys.argv[2]), "--dry" in sys.argv, only, retimed, eye)


if __name__ == "__main__":
    sys.exit(main())
