"""mmagear1_scan.py - MMAGEAR1C (S609): NO BOXING GEAR IN ANY FRAME the MMA page or the .exe draws.

Owner S608: "if it is mma fight do not use the boxing gear , make mma gloves". The task (Addendum 2): "a stage sheet with EVERY
run in the MMA kit (no boxing glove or boot in any frame - a check that scans the frame set for the boxing gear's colours /
boots)".

For every run of docs/mmagear1/page_runs.json, every frame the page draws (stage_art.mjs url(): men_mma when files.json lists it,
else the boxing picture) and every one-man layer the shipped run has, counts two colours only the boxing kit has:
  GREY  - the boots' leather (both corners: grey and the dark-red boots' grey laces/soles): unsaturated, mid-bright pixels
  WHITE - the boxing gloves' white cuffs: near-white unsaturated pixels (the MMA glove has no white)
counted at the page's size (480 high). Measured on stage 2's 183 runs (every 7th frame), boxing v MMA kit:
  GREY  boxing >= 844, MMA <= 9;  WHITE boxing >= 246, MMA <= 27.  A frame fails over GREY_MAX / WHITE_MAX.
GLOVES ON (MMAGEAR1C, the S608 render had none: the worktree had not imported mma_glove_l/_r.glb and MmaGloves.mount skipped
them, so the men came out barefoot in short trunks with BARE FISTS and the colour bars above still passed): each man's
corner colour (saturated red / blue) is split into pieces; the biggest is his trunks, the rest is his gloves. A frame fails
when a man has under GLOVE_MIN pixels of gloves (a one-man layer: his own colour only). Measured: bare fists 0 px in every
frame of 5 runs; gloved 131 .. 660 px (8 runs, every frame). A glove can touch his trunks (one piece) or hide behind a body
for a frame or three (a get-up, a low kick's turn), so a RUN fails when a man shows gloves in under GLOVE_RUN_SHARE of its
frames (the bare-fisted render: 0 of every run); the single frames are printed as notes.
Also: a frame the page would draw from the boxing set fails ("boxing"), and the .exe's copy (assets/fight4/men_mma) must have
every picture of these runs the men's set has (else Fight4Ring draws the boxing one).

    python tools/mmagear1_scan.py            -> MMAGEAR1_SCAN runs=<n> frames=<n> layers=<n> fail=<n> ...
    python tools/mmagear1_scan.py mutant=boxing   scans the boxing originals instead: must FAIL (proves the scan can read worse)
    python tools/mmagear1_scan.py mutant=bare     the MMA frames with every glove piece painted skin: must FAIL on GLOVES
MMAGEAR1D (S610): the WAITING set - the page's waiting take (wait_lg / wait_lg_r2, two-man, the page draws men_mma when
files.json lists it) and every waiting picture of the .exe (assets/fight4/men/life/life_*: one man a layer; the MMA copy
assets/fight4/men_mma/life/ must have each, else Fight4Ring draws the boxing one). Same three checks; mutants as above.
    python tools/mmagear1_scan.py waiting=1 [mutant=boxing|mutant=bare]
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
BOX = ROOT / "proto" / "twohands" / "img"
MMA = ROOT / "proto" / "mmaduel" / "web" / "img" / "men_mma"
GAME_BOX = ROOT / "assets" / "fight4" / "men"
GAME_MMA = ROOT / "assets" / "fight4" / "men_mma"
GREY_MAX = 120
WHITE_MAX = 120
GLOVE_MIN = 30
GLOVE_RUN_SHARE = 0.5
PIECE_MIN = 12   # a glove piece this big at least (480 high): specks of red / blue light on skin do not count
SKIN = (200, 150, 120)


def corner_masks(a: np.ndarray) -> dict:
    on = a[:, :, 3] > 200
    r, g, b = a[:, :, 0], a[:, :, 1], a[:, :, 2]
    return {"red": on & (r > 110) & (g < 0.35 * r) & (b < 0.4 * r), "blue": on & (b > 90) & (b > 1.6 * r) & (b > 1.3 * g)}


def glove_pieces(m: np.ndarray) -> np.ndarray:
    """The pixels of a corner colour that are not its biggest piece (his trunks) - his gloves."""
    n, lab, st, _ = cv2.connectedComponentsWithStats(m.astype(np.uint8), 8)
    if n <= 2:
        return np.zeros_like(m)
    big = 1 + int(np.argmax(st[1:, 4]))
    keep = [i for i in range(1, n) if i != big and st[i, 4] >= PIECE_MIN]
    return np.isin(lab, keep)


def counts(p: Path, bare: bool = False) -> tuple[int, int, dict]:
    im = Image.open(p).convert("RGBA")
    w, h = im.size
    a = np.asarray(im.resize((round(w * 480 / h), 480), Image.BILINEAR)).astype(int)
    if bare:   # the mutant: every glove piece painted skin
        a = a.copy()
        for m in corner_masks(a).values():
            a[glove_pieces(m), :3] = SKIN
    on = a[:, :, 3] > 200
    rgb = a[:, :, :3]
    mx, mn = rgb.max(-1), rgb.min(-1)
    white = on & (mn > 205) & (mx - mn < 22)
    grey = on & (mx - mn < 14) & (mx > 70) & (mx < 205)
    gl = {c: int(glove_pieces(m).sum()) for c, m in corner_masks(a).items()}
    return int(grey.sum()), int(white.sum()), gl


WAIT_RUNS = ["wait_lg", "wait_lg_r2"]


def waiting_items(mutant: bool) -> list:
    """(group, page_or_game, path or None, side) for every waiting frame: None = the MMA copy is missing (a fail)."""
    table = json.loads((BOX / "anim" / "frames.json").read_text())["runs"]
    listed = set(json.loads((MMA / "files.json").read_text())["anim"])
    out = []
    for run in WAIT_RUNS:
        for f in table[run]["files"]:
            out.append((run, "anim/" + f, BOX / "anim" / f if mutant else (MMA / "anim" / f if f in listed else None), ""))
    for p in sorted((GAME_BOX / "life").glob("life_*.webp")):
        row, side = p.stem.rsplit("_", 1)[0], "blue" if "_blue_" in p.stem else "red"
        q = GAME_MMA / "life" / p.name
        out.append((row, "life/" + p.name, p if mutant else (q if q.exists() else None), side))
    return out


def waiting(mutant: bool, bare: bool) -> int:
    fails, seen, notes, worst = [], {}, 0, [0, 0, ""]
    bad = set()
    items = waiting_items(mutant)
    for group, name, p, side in items:
        if p is None:
            fails.append("%s %s boxing (no MMA copy)" % (group, name))
            bad.add(group)
            continue
        g, w, gl = counts(p, bare)
        if max(g, w) > max(worst[0], worst[1]):
            worst = [g, w, name]
        if g > GREY_MAX or w > WHITE_MAX:
            fails.append("%s %s grey=%d white=%d" % (group, name, g, w))
            bad.add(group)
        for c in ([side] if side else ["red", "blue"]):
            s = seen.setdefault((group, c), [0, 0])
            s[1] += 1
            s[0] += gl[c] >= GLOVE_MIN
            notes += gl[c] < GLOVE_MIN
    no_glove = set()
    for (group, c), (n_on, n_all) in sorted(seen.items()):
        if n_on < GLOVE_RUN_SHARE * n_all:
            fails.append("%s GLOVES missing on %s in %d of %d frames" % (group, c, n_all - n_on, n_all))
            bad.add(group)
            no_glove.add(group)
    for line in fails[:40]:
        print("MMAGEAR1_SCAN FAIL " + line)
    groups = {i[0] for i in items}
    print("MMAGEAR1_SCAN waiting runs=%d frames=%d fail=%d runs_failing=%d runs_no_gloves=%d notes=%d worst_grey_white=%d/%d (%s)%s"
          % (len(groups), len(items), len(fails), len(bad), len(no_glove), notes, worst[0], worst[1], worst[2],
             " MUTANT=boxing" if mutant else " MUTANT=bare" if bare else ""))
    if bad and not mutant and not bare:
        print("MMAGEAR1_SCAN failing runs: " + ",".join(sorted(bad)[:60]) + (" ..." if len(bad) > 60 else ""))
    return 1 if fails else 0


def main() -> int:
    if "waiting=1" in sys.argv:
        return waiting("mutant=boxing" in sys.argv, "mutant=bare" in sys.argv)
    mutant = "mutant=boxing" in sys.argv
    bare = "mutant=bare" in sys.argv
    runs = json.loads((ROOT / "docs" / "mmagear1" / "page_runs.json").read_text())["runs"]
    table = json.loads((BOX / "anim" / "frames.json").read_text())["runs"]
    listed = json.loads((MMA / "files.json").read_text())
    have = {"anim": set(listed["anim"]), "layers": set(listed["layers"])}
    fails, n_fr, n_ly, worst = [], 0, 0, [0, 0, ""]
    bad_runs = set()
    no_glove = set()
    glove_seen: dict = {}
    notes: list = []

    def look(kind: str, f: str, run: str, side: str = "") -> None:
        nonlocal worst
        if not mutant and f not in have[kind]:
            fails.append("%s %s/%s boxing (not in men_mma)" % (run, kind, f))
            bad_runs.add(run)
            return
        p = (BOX if mutant else MMA) / kind / f
        g, w, gl = counts(p, bare)
        if max(g, w) > max(worst[0], worst[1]):
            worst = [g, w, kind + "/" + f]
        if g > GREY_MAX or w > WHITE_MAX:
            fails.append("%s %s/%s grey=%d white=%d" % (run, kind, f, g, w))
            bad_runs.add(run)
        for c in ([side] if side else ["red", "blue"]):
            seen = glove_seen.setdefault((run, kind, c), [0, 0])
            seen[1] += 1
            if gl[c] >= GLOVE_MIN:
                seen[0] += 1
            else:
                notes.append("%s %s/%s gloves hidden on %s (%d px)" % (run, kind, f, c, gl[c]))

    for run in runs:
        row = table[run]
        for k, f in enumerate(row["files"]):
            n_fr += 1
            look("anim", f, run)
            for side in ("blue", "red"):
                lf = "%s_%s_%d.webp" % (run, side, k)
                if (BOX / "layers" / lf).exists():
                    n_ly += 1
                    look("layers", lf, run, side)
            if not mutant and (GAME_BOX / f).exists() and not (GAME_MMA / f).exists():
                fails.append("%s game copy missing assets/fight4/men_mma/%s" % (run, f))
                bad_runs.add(run)
    for (run, kind, c), (n_on, n_all) in sorted(glove_seen.items()):
        if n_on < GLOVE_RUN_SHARE * n_all:
            fails.append("%s %s GLOVES missing on %s in %d of %d frames" % (run, kind, c, n_all - n_on, n_all))
            bad_runs.add(run)
            no_glove.add(run)
    for line in notes[:12]:
        print("MMAGEAR1_SCAN note " + line)
    print("MMAGEAR1_SCAN notes=%d (frames where one man's gloves are hidden or touch his trunks)" % len(notes))
    for line in fails[:40]:
        print("MMAGEAR1_SCAN FAIL " + line)
    print("MMAGEAR1_SCAN runs=%d frames=%d layers=%d fail=%d runs_failing=%d runs_no_gloves=%d worst_grey_white=%d/%d (%s)%s"
          % (len(runs), n_fr, n_ly, len(fails), len(bad_runs), len(no_glove), worst[0], worst[1], worst[2],
             " MUTANT=boxing" if mutant else " MUTANT=bare" if bare else ""))
    if not mutant and bad_runs:
        print("MMAGEAR1_SCAN failing runs: " + ",".join(sorted(bad_runs)))
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
