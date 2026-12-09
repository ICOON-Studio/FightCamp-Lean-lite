"""feetfix1_mainarm.py - FEETFIX1 (S610): the CONTROL ARM of the red test - origin/main's waiting-take tools copied under
tools/feetfix1_main/ (the chain pics2d_life -> liveguard_loops -> liveguard3_takes -> liveguard4_wait -> liveguard5_wait ->
liveguard6_wait rewired to each other, + the main rig and a probe on top), so tools/feetfix1_probe.gd's reading can be taken on
main's take from this branch. Not committed: build, probe, delete.
    python tools/feetfix1_mainarm.py [ref=origin/main]
    <godot> --headless --path . --script res://tools/feetfix1_main/probe.gd -- <out> <docs/liveguard6/chain.md args> [range=2]
"""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ref = next((a[4:] for a in sys.argv if a.startswith("ref=")), "origin/main")
out = ROOT / "tools" / "feetfix1_main"
out.mkdir(exist_ok=True)
show = lambda p: subprocess.run(["git", "show", "%s:%s" % (ref, p)], cwd=ROOT, capture_output=True, text=True, check=True).stdout
(out / "pics2d_life_rig.gd").write_text(show("tools/pics2d_life_rig.gd"), encoding="utf-8")
(out / "pics2d_life.gd").write_text(show("tools/pics2d_life.gd").replace('preload("res://tools/pics2d_life_rig.gd")', 'preload("res://tools/feetfix1_main/pics2d_life_rig.gd")'), encoding="utf-8")
for f in ("liveguard_loops", "liveguard3_takes", "liveguard4_wait", "liveguard5_wait", "liveguard6_wait"):
    s = re.sub(r'^extends "res://tools/(pics2d_life|liveguard_loops|liveguard3_takes|liveguard4_wait|liveguard5_wait)\.gd"',
               lambda m: 'extends "res://tools/feetfix1_main/%s.gd"' % m.group(1), show("tools/%s.gd" % f), flags=re.M)
    (out / (f + ".gd")).write_text(s, encoding="utf-8")
(out / "probe.gd").write_text((ROOT / "tools" / "feetfix1_probe.gd").read_text(encoding="utf-8").replace(
    'extends "res://tools/liveguard6_wait.gd"', 'extends "res://tools/feetfix1_main/liveguard6_wait.gd"'), encoding="utf-8")
print("FEETFIX1_MAINARM", ref, "->", out)
