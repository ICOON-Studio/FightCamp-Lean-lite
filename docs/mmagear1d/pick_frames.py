"""MMAGEAR1D: a render dir with some pictures of one run, renumbered (the body feint: pictures 0-5 and 7 of a 13-picture render at
0.08 s steps - the feet pin moves a foot a little each rendered frame, so the lead foot is home at 0.6 s only when the
render passes 0.52 on the way).
    python docs/mmagear1d/pick_frames.py <render_dir> <out_dir> <run> <k,k,...>"""
import json, shutil, sys
from pathlib import Path
src, dst, run, ks = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3], [int(x) for x in sys.argv[4].split(",")]
if dst.exists():
    shutil.rmtree(dst)
dst.mkdir(parents=True)
doc = json.loads((src / "frames.json").read_text())
row = dict(doc["runs"][run])
for i, k in enumerate(ks):
    for suf in ("", "_mask", "_solo_blue", "_solo_red"):
        p = src / ("%s_%d%s.png" % (run, k, suf))
        if p.exists():
            shutil.copyfile(p, dst / ("%s_%d%s.png" % (run, i, suf)))
row["files"] = ["%s_%d.png" % (run, i) for i in range(len(ks))]
row["offs"] = [row["offs"][k] for k in ks]
doc["runs"] = {run: row}
(dst / "frames.json").write_text(json.dumps(doc, indent=1))
print("PICK %s %s -> %s offs %s" % (run, ks, dst, row["offs"]))
