"""S625: every picture of a film where a man's hips go further than 10 cm on the floor (exemotion1_read.py only looks where two clips join, so it
never saw both men jump 20 to 63 cm at a kick's end). Usage: python tools/body_jumps.py <x.json.rows.csv> [cm=10]"""
import csv
import math
import sys

rows = list(csv.reader(open(sys.argv[1])))
lim = float(sys.argv[2]) if len(sys.argv) > 2 else 10.0
h = rows[0]
at = {k: h.index(k) for k in ("ground", "clip0", "clip1", "Hips0x", "Hips0z", "Hips1x", "Hips1z")}
out, was = [], None
for x in rows[1:]:
    if len(x) < len(h):
        continue
    if was and int(x[0]) - int(was[0]) == 1:
        for m in "01":
            d = 100 * math.hypot(*(float(x[at["Hips%s%s" % (m, a)]]) - float(was[at["Hips%s%s" % (m, a)]]) for a in "xz"))
            if d > lim:
                out.append((d, int(x[0]), "AB"[int(m)], was[at["clip" + m]], x[at["clip" + m]], x[at["ground"]]))
    was = x
standing = [o for o in out if o[5] == "0"]
print("BODY JUMPS over %.0f cm in one picture: %d standing (worst %.0f), %d on the ground" % (lim, len(standing), max([o[0] for o in standing], default=0), len(out) - len(standing)))
for o in sorted(standing, reverse=True)[:12]:
    print("  %3.0f cm  picture %d  man %s  %s -> %s" % o[:5])
