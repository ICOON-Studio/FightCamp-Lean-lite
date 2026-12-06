"""liveguard4_table.py - LIVEGUARD4 (S602): the targets table (real v ours) and the LG4 RED lines.

A window measure's band is p10-p90 of the real film's 2 s windows and a film is RED when either man's median is outside it
(LIVEGUARD3's rule); an event measure's band is the middle half (p25-p75) of the real coded events and a film is RED when the
median of its events is outside it. The same reader on both. The control arm: the real film's two halves (realA, realB) must read inside it.

    python tools/liveguard4_table.py <out.md> real=<windows.json> [moving=<windows.json>] realev=<events.json>
        <name>=<windows.json|events.json> ...   (a name ending in "ev" is an events file)
"""
import json
import sys

import numpy as np

WIN = [("wait", "lean_med", "trunk lean forward, waiting (deg, median of 2 s windows)"),
       ("move", "lean_med", "trunk lean forward, moving (deg)"),
       ("all", "lean_rng", "trunk lean range in 2 s (deg; LIVEGUARD3's measure, every window)"),
       ("move", "bob", "hip bounce in 2 s while moving (cm)"),
       ("move", "gap", "bounce rhythm while moving: hip low to hip low (s)")]
EV = [("slip", "rear", "drop_cm", "slip / roll: rear glove drop (cm)"), ("slip", "rear", "down_s", "slip / roll: rear glove down > 5 cm (s)"),
      ("slip", "lead", "drop_cm", "slip / roll: lead glove drop (cm)"), ("slip", "lead", "down_s", "slip / roll: lead glove down (s)"),
      ("feint", "rear", "drop_cm", "feint: rear glove drop (cm)"), ("feint", "rear", "down_s", "feint: rear glove down (s)"),
      ("feint", "lead", "drop_cm", "feint: lead glove drop (cm)")]


def wvals(d, kind, key, man=None):
    ws = [w for k in (("wait", "move") if kind == "all" else (kind,)) for w in d["win"][k] if man is None or w["man"] == man]
    if key == "gap":
        return [g for w in ws for g in w["gaps"]]
    return [w[key] for w in ws]


def evkind(e):
    k = e["kind"]
    return "slip" if ("slip" in k or "roll" in k) else ("feint" if "feint" in k else k)


def main():
    out = sys.argv[1]
    args = [a.split("=", 1) for a in sys.argv[2:]]
    D = {k: json.load(open(v)) for k, v in args}
    real, realev = D["real"], D["realev"]
    lines = ["| measure | real band (windows p10-p90, events p25-p75) | " + " | ".join(k for k, _ in args if k not in ("real", "realev")) + " |",
             "|" + "---|" * (2 + len([a for a in args if a[0] not in ("real", "realev")]))]
    reds = []
    for kind, key, label in WIN:
        src = D.get("moving", real) if kind == "move" else real
        v = wvals(src, kind, key)
        if len(v) < 4:
            continue
        lo, hi = np.percentile(v, 10), np.percentile(v, 90)
        cells = []
        for name, _ in args:
            if name in ("real", "realev") or name.endswith("ev"):
                if name.endswith("ev") and name != "realev":
                    cells.append("")
                continue
            if (kind == "wait" and name.startswith("move")) or (kind == "move" and name.startswith("wait")):
                cells.append(""); continue
            d = D[name]; meds = []
            for m in (0, 1):
                x = wvals(d, kind, key, m)
                if x:
                    meds.append(float(np.median(x)))
            if not meds:
                cells.append("-"); continue
            out_ = [x for x in meds if x < lo or x > hi]
            cells.append(("**%s**" if out_ else "%s") % " / ".join("%.1f" % x for x in meds))
            if out_ and name != "moving":
                reds.append("LG4 RED %s (%s) ours %.1f real %.1f-%.1f  [%s]" % (key, kind, out_[0], lo, hi, name))
        lines.append("| %s | %.1f-%.1f | %s |" % (label, lo, hi, " | ".join(cells)))
    for kind, hand, key, label in EV:
        v = [e["hands"][hand][key] for e in realev if "skip" not in e and evkind(e) == kind]
        if len(v) < 4:
            continue
        lo, hi = np.percentile(v, 25), np.percentile(v, 75)
        cells = []
        for name, _ in args:
            if name in ("real", "realev", "moving") or not name.endswith("ev"):
                if name not in ("real", "realev", "moving"):
                    cells.append("")
                continue
            vals = [e["hands"][hand][key] for e in D[name] if "skip" not in e and evkind(e) == kind]
            if not vals:
                cells.append("-"); continue
            med = float(np.median(vals))
            out_ = med < lo or med > hi
            cells.append(("**%.1f**" if out_ else "%.1f") % med + " (n=%d)" % len(vals))
            if out_:
                reds.append("LG4 RED %s %s %s ours %.1f real %.1f-%.1f  [%s]" % (kind, hand, key, med, lo, hi, name))
        lines.append("| %s | %.1f-%.1f | %s |" % (label, lo, hi, " | ".join(cells)))
    open(out, "w").write("\n".join(lines) + "\n\n" + "\n".join(reds) + "\n")
    print("\n".join(lines)); print("\n".join(reds) if reds else "LG4 no RED line")


if __name__ == "__main__":
    main()
