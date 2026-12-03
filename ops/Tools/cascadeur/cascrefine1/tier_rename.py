"""CASCREFINE1: a render of landed runs (tools/pics2d_anim_react.gd, out_dir/<run>_<k>.png + masks + solo + frames.json)
renamed to a reaction TIER, so the light runs it was rendered from stay as they are:
  python ops/Tools/cascadeur/cascrefine1/tier_rename.py <render_dir> <tier>      (tier = heavy | crit)
<colour>_<fam>_landed[_r<n>] -> <colour>_<fam>_landed_<tier>[_r<n>] (Fight4RingRuns.run_for reads the range last).
Prints TIER_RENAME runs=<n> files=<n>."""
import json, re, sys
from pathlib import Path

d, tier = Path(sys.argv[1]), sys.argv[2]
fj = d / "frames.json"
F = json.loads(fj.read_text(encoding="utf-8"))
rx = re.compile(r"^(.+_landed)(_r\d)?$")
new, nfiles = {}, 0
for run, row in F["runs"].items():
    m = rx.match(run)
    if not m or run.endswith(("_heavy", "_crit")) or ("_heavy_" in run or "_crit_" in run):
        new[run] = row
        continue
    nr = "%s_%s%s" % (m.group(1), tier, m.group(2) or "")
    for p in sorted(d.glob(run + "_*")):
        rest = p.name[len(run):]
        if re.match(r"^_\d+(_mask|_solo_red|_solo_blue)?\.png$", rest):
            p.rename(d / (nr + rest)); nfiles += 1
    row = dict(row)
    row["files"] = [nr + f[len(run):] for f in row.get("files", [])]
    new[nr] = row
F["runs"] = new
fj.write_text(json.dumps(F), encoding="utf-8")
print("TIER_RENAME runs=%d files=%d" % (sum(1 for k in new if k.endswith(tier) or ("_%s_" % tier) in k), nfiles))
