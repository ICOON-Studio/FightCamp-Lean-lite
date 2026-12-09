"""IDLEFIX1: writes scripts/ui/fight4/Fight4LifeDocks.gd (GENERATED) - the LIVEGUARD6 waiting take as ONE run per man and the
pictures of it where a wait move may cut in (a DOCK).

The take was cut in six pieces (life_lg, life_lg2 .. life_lg6: the last picture of one piece is the first of the next); the
game picked a random piece each cycle and started every move / step / hold from the plain guard picture, so the men jumped
between stances (IDLEFIX1_RESULT.md). Here the pieces are one run (g = 0 .. G-1, each piece after the first without its
repeated first picture), drawn on the take's first root (no re-anchoring per piece). A DOCK is a take picture that, drawn
where the ring draws it, is within DOCK_LEGS (legs: the earth mover's distance of the lower 35 % of the body, picture px)
and DOCK_HEAD (top of the head) of the plain guard picture (life_hop_<side>_0, which every wait move starts and ends on).
    python docs/idlefix1/make_docks.py [--report]
    python docs/idlefix1/make_docks.py --mma   MMAGEAR1D: the same from the MMA kit's pictures (assets/fight4/men_mma/life) ->
                                               Fight4LifeDocksMma.gd (Fight4LifeTake reads it when Fight4Set.mma)
"""
import json, re, sys
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
K = 243.88 / 768.0 * 480.0   # picture px a metre
DOCK_LEGS = 6.0
DOCK_HEAD = 5
SKIP_LEGS, SKIP_HEAD = 12.0, 10   # a row whose last picture is further than this from its first is skipped (twice a dock)
CHAIN = ["lg", "lg2", "lg3", "lg4", "lg5", "lg6"]
MMA = "--mma" in sys.argv
PICS = "assets/fight4/men_mma/life" if MMA else "assets/fight4/men/life"
OUT = "scripts/ui/fight4/Fight4LifeDocksMma.gd" if MMA else "scripts/ui/fight4/Fight4LifeDocks.gd"


def rows_m():
    txt = (ROOT / "scripts/ui/fight4/Fight4LifeData.gd").read_text(encoding="utf-8")
    sec = txt[txt.index("const M := {"):txt.index("const W := {")]
    return {m.group(1): json.loads(m.group(2)) for m in re.finditer(r'"(life_[a-z0-9_]+)": (\[\[.*?\]\])\s*,?\s*$', sec, re.M)}


def pic(key):
    a = np.asarray(Image.open(ROOT / PICS / (key + ".webp")).convert("RGBA"))[:, :, 3] > 100
    ys = np.nonzero(a.any(axis=1))[0]
    top, bot = int(ys[0]), int(ys[-1])
    return top, a[int(bot - 0.35 * (bot - top)):bot + 1, :].sum(axis=0).astype(float)


def placed(prof, shift):
    pad = 200
    out = np.zeros(prof.size + 2 * pad)
    i0 = int(np.floor(shift)); f = shift - i0
    out[pad + i0: pad + i0 + prof.size] += prof * (1 - f)
    out[pad + i0 + 1: pad + i0 + 1 + prof.size] += prof * f
    return out


def emd(p, q):
    return float(np.abs(np.cumsum(p / p.sum() - q / q.sum())).sum())


def main():
    R = rows_m()
    out = {}
    rep = []
    for side in ("blue", "red"):
        chain = ["life_%s_%s" % (c, side) for c in CHAIN]
        r0 = R[chain[0]][1][0]
        g_rows, g_k = [], []
        for ci, row in enumerate(chain):
            for k in range(0 if ci == 0 else 1, len(R[row][0])):
                g_rows.append(ci); g_k.append(k)
        gt, gp = pic("life_hop_%s_0" % side)
        gpl = placed(gp, -R["life_hop_%s" % side][1][0] * K)
        docks, seq = [], ""
        for g in range(len(g_rows)):
            t, p = pic("%s_%d" % (chain[g_rows[g]], g_k[g]))
            legs = emd(placed(p, -R[chain[g_rows[g]]][1][g_k[g]] * K), gpl)   # where he stands in that picture (the move is drawn there too)
            head = abs(t - gt)
            ok = legs <= DOCK_LEGS and head <= DOCK_HEAD
            if ok:
                docks.append(g)
            seq += "#" if ok else "."
        gaps = [b - a for a, b in zip(docks, docks[1:] + [docks[0] + len(g_rows)])]
        rep.append("%s: G=%d docks=%d longest gap %d pictures (%.1f s)\n%s" % (side, len(g_rows), len(docks), max(gaps), max(gaps) / 12.0, seq))
        # rows a take man may cut in with (Fight4Life moves, marks, steps, answers): their last picture must stand as their first
        bad = []
        for row in sorted(R):
            if not row.endswith("_" + side) or any(row.startswith("life_" + c + "_") for c in CHAIN) or not re.match(r"life_(paw|jabfeint|crossfeint|bodyfeint|level|fidget\d|flinch|pull|hopf|hopb|stalk2|stalkb|in\d|out\d)_", row):
                continue
            n = len(R[row][0])
            ta, pa = pic("%s_0" % row)
            tb, pb = pic("%s_%d" % (row, n - 1))
            legs = emd(placed(pa, -R[row][1][0] * K), placed(pb, -R[row][1][n - 1] * K))
            if legs > SKIP_LEGS or abs(ta - tb) > SKIP_HEAD:
                bad.append(row)
                rep.append("  %s does not end as it starts: legs %.1f head %d (picture px)" % (row, legs, abs(ta - tb)))
        out[side] = {"chain": chain, "skip": bad, "docks": docks, "root": [R[chain[g_rows[g]]][1][g_k[g]] - r0 for g in range(len(g_rows))]}
    lines = ["extends RefCounted",
             "## IDLEFIX1 (S608): the LIVEGUARD6 waiting take as ONE run per man (the pieces life_lg .. life_lg6 in order, each",
             "## after the first without its repeated first picture) and its DOCKS - the take pictures (g) where a wait move, a",
             "## step, a mark or a hold may cut in: aligned on where he stands (root, from the take's first), within %.0f px (legs) / %d px (head) of the" % (DOCK_LEGS, DOCK_HEAD),
             "## plain guard picture every move starts and ends on; skip = rows whose last picture does not stand as their first (a",
             "## take man never plays them). GENERATED by docs/idlefix1/make_docks.py - do not edit by hand." + (
                 "\n## MMAGEAR1D (S610): the MMA kit's pictures (assets/fight4/men_mma/life, make_docks.py --mma); Fight4LifeTake reads it when Fight4Set.mma." if MMA else ""),
             "",
             "const M := {"]
    for side in ("blue", "red"):
        lines.append('\t"%s": {"chain": %s, "skip": %s, "docks": %s,\n\t\t"root": %s},' % (side, json.dumps(out[side]["chain"]), json.dumps(out[side]["skip"]), json.dumps(out[side]["docks"]), json.dumps([round(x, 4) for x in out[side]["root"]])))
    lines.append("}")
    (ROOT / OUT).write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(rep))


main()
