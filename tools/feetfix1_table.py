"""feetfix1_table.py - FEETFIX1 (S610): the waiting men's feet against the bar, from the FEETFIX_PIC lines of
tools/feetfix1_probe.gd / feetfix1_probe_life.gd (each picture read off the render's own skeleton).

    python tools/feetfix1_table.py <log> [<log> ...] [--label <name>] [--worst <csv out>] [--map wait]

Bar (TASK_FEETFIX1, K46 + the reference film named in docs/FEETFIX1_RESULT.md): a PLANTED foot (contact <= 1.5 cm) pointed
<= 15 deg past standing flat, an AIRBORNE one <= 30 deg, the toe tip never more than DROP_BAR cm below the ball, and the sole
(heel -> toe tip) off level no more than the real film's (planted SOLE_PLANT_BAR, airborne SOLE_AIR_BAR).
Prints one line a run and man, then FEETFIX1_TABLE <label> pictures=.. planted_max=.. airborne_max=.. drop_max=.. over=..
(RED / PASS) and the worst 20 pictures (by how far over the bar).
"""
from __future__ import annotations

import re
import sys
from collections import defaultdict

PLANT_BAR = 15.0
AIR_BAR = 30.0
DROP_BAR = 1.5   # cm: a 5 cm toe 17 deg below the ball's level (the guard's own toe curl reads ~1.3)
SOLE_PLANT_BAR = 28.4   # deg: the real film's planted feet, p95 (tools/feetfix1_real.py, Calzaghe v Lacy: p50 9.5, p95 28.4)
SOLE_AIR_BAR = 30.0     # deg: the real airborne p95 read 24.9 on 86 feet - the brief's airborne 30 is kept as the looser of the two
LINE = re.compile(r"FEETFIX_PIC (\S+) (red|blue) L (.*?) R (.*)$")


def rows(paths):
    for p in paths:
        for ln in open(p, encoding="utf-8", errors="replace"):
            m = LINE.search(ln)
            if not m:
                continue
            pic, man = m.group(1), m.group(2)
            for s, txt in (("L", m.group(3)), ("R", m.group(4))):
                v = txt.split()
                pf, ball, tip, drop, contact = (float(x) for x in v[:5])
                planted = v[5] == "1"
                sole = float(v[6]) if len(v) > 6 else float("nan")
                heel = float(v[7]) if len(v) > 7 else float("nan")
                toe = float(v[8]) if len(v) > 8 else float("nan")
                yield pic, man, s, pf, ball, tip, drop, contact, planted, sole, heel, toe


def over(pf, drop, planted, sole=float("nan")):
    s = 0.0 if sole != sole else sole - (SOLE_PLANT_BAR if planted else SOLE_AIR_BAR)
    return max(pf - (PLANT_BAR if planted else AIR_BAR), drop - DROP_BAR, s, 0.0)


def ov(x):
    return over(x[3], x[6], x[8], x[9])


def main() -> int:
    args = sys.argv[1:]
    label = args[args.index("--label") + 1] if "--label" in args else "run"
    worst_out = args[args.index("--worst") + 1] if "--worst" in args else None
    logs = [a for i, a in enumerate(args) if not a.startswith("--") and (i == 0 or args[i - 1] not in ("--label", "--worst"))]
    per = defaultdict(list)
    allr = []
    for r in rows(logs):
        run = re.sub(r"_\d+$", "", r[0])
        if run.startswith("life_") and not run.endswith("_" + r[1]) and (run.endswith("_red") or run.endswith("_blue")):
            continue   # a life row is one man's layer: the other man in that render is not shipped
        per[(run, r[1])].append(r)
        allr.append(r)
    print("| run | man | pictures | planted feet | planted pf max | planted sole max | airborne feet | airborne pf max | airborne sole max | toe drop max cm | over the bar |")
    print("|---|---|---|---|---|---|---|---|---|---|---|")
    for (run, man), rr in sorted(per.items()):
        pl = [x for x in rr if x[8]]
        ai = [x for x in rr if not x[8]]
        n_ov = sum(1 for x in rr if ov(x) > 0)
        print("| %s | %s | %d | %d | %.1f | %.1f | %d | %.1f | %.1f | %.2f | %d |" % (run, man, len(rr) // 2, len(pl), max([x[3] for x in pl] or [0]),
              max([x[9] for x in pl] or [0]), len(ai), max([x[3] for x in ai] or [0]), max([x[9] for x in ai] or [0]), max(x[6] for x in rr), n_ov))
    pl = [x for x in allr if x[8]]
    ai = [x for x in allr if not x[8]]
    n_over = sum(1 for x in allr if ov(x) > 0)
    srt = sorted(allr, key=lambda x: -ov(x))
    p95 = lambda v: sorted(v)[int(0.95 * (len(v) - 1))] if v else 0.0
    print("FEETFIX1_TABLE %s pictures=%d feet=%d planted=%d planted_pf_max=%.1f planted_pf_p95=%.1f planted_sole_p95=%.1f planted_sole_max=%.1f airborne=%d airborne_pf_max=%.1f airborne_sole_max=%.1f drop_max=%.2f below_canvas_max=%.2f over=%d %s" % (
        label, len({(x[0], x[1]) for x in allr}), len(allr), len(pl), max([x[3] for x in pl] or [0]), p95([x[3] for x in pl]),
        p95([x[9] for x in pl]), max([x[9] for x in pl] or [0]), len(ai), max([x[3] for x in ai] or [0]), max([x[9] for x in ai] or [0]),
        max([x[6] for x in allr] or [0]), -min([x[7] for x in allr] or [0]), n_over, "RED" if n_over else "PASS"))
    print("worst 20 (picture man foot: pf deg, sole deg, contact cm, toe drop cm, planted, over):")
    for x in srt[:20]:
        print("  %s %s %s: pf %.1f sole %.1f contact %.2f drop %.2f %s over %.1f" % (x[0], x[1], x[2], x[3], x[9], x[7], x[6], "planted" if x[8] else "air", ov(x)))
    if worst_out:
        with open(worst_out, "w", encoding="utf-8") as fh:
            fh.write("picture,man,foot,pf,sole,contact,drop,planted,over\n")
            for x in srt[:20]:
                fh.write("%s,%s,%s,%.1f,%.1f,%.2f,%.2f,%d,%.1f\n" % (x[0], x[1], x[2], x[3], x[9], x[7], x[6], 1 if x[8] else 0, ov(x)))
    return 1 if n_over else 0


if __name__ == "__main__":
    sys.exit(main())
