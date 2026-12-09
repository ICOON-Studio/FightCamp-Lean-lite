"""feetfix1_render.py - FEETFIX1 (S610): the waiting set re-rendered in the MMA kit with the feet fixed, by each run's OWN tool and
arguments (as MMAGEAR1D's tools/mmagear1_life.py expects), one windowed render at a time on the hidden desktop, through
ops/Tools/godot_slot.py, waiting while the watchdog reads RED or another windowed Godot runs (tools/mmagear1_batch.py's rule).

    python tools/feetfix1_render.py <work_dir> <job> [<job> ...]
jobs: paw (one still to check the gloves) | life (every life_* move) | bodyfeint (13 pictures at 0.08 s, picked after) |
      long (the LIVEGUARD6 take at Long -> wait_lg and the .exe pieces) | mid (the take at Mid, range=2 -> wait_lg_r2)
A job already rendered (its done.txt) is skipped.
"""
from __future__ import annotations

import subprocess
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mmagear1_batch import GODOT, SLOT, other_windowed, red  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
BASE = ["art=toon", "set=m", "south=blue", "layers=1", "solo=1", "px=1024", "gear=mma"]


def chain_args(mid: bool) -> list[str]:
    lines = [ln.strip() for ln in (ROOT / "docs" / "liveguard6" / "chain.md").read_text(encoding="utf-8").splitlines()]
    args = " ".join(ln for ln in lines if ln.startswith(("takes=", "hop=", "art="))).split()
    return [a for a in args if mid or a != "range=2"] + ["gear=mma"]


JOBS = {
    "paw": ("pics2d_life.gd", BASE + ["only=life_paw"]),
    "life": ("pics2d_life.gd", BASE),
    # MMAGEAR1D's body feint: the shipped times to 0.52, then on at 0.08 s (the feet pin moves a foot each rendered picture, so the
    # lead foot is home at 0.6 only on this path); pictures 0-5 and 7 are kept (docs/mmagear1d/pick_frames.py)
    "bodyfeint": ("pics2d_life.gd", BASE + ["only=life_bodyfeint", "times_bodyfeint=0,0.08,0.16,0.24,0.32,0.42,0.52,0.6,0.68,0.76,0.84,0.92,1.0"]),
    "long": ("liveguard6_wait.gd", None),
    "mid": ("liveguard6_wait.gd", None),
}


def main() -> int:
    work = Path(sys.argv[1])
    for job in sys.argv[2:]:
        d = work / job
        if (d / "done.txt").exists():
            print("FEETFIX1_RENDER skip", job, flush=True)
            continue
        d.mkdir(parents=True, exist_ok=True)
        tool, args = JOBS[job]
        if args is None:
            args = chain_args(job == "mid")
        while other_windowed() or red():
            time.sleep(20)
        t0 = time.time()
        cmd = [sys.executable, SLOT, "run", "--who", "feetfix1", "--", sys.executable, str(ROOT / "tools" / "hidden_desktop.py"),
               "run", "--timeout=7000", GODOT, "--path", str(ROOT), "--windowed", "--resolution", "1920x1080",
               "--audio-driver", "Dummy", "--fixed-fps", "60", "--script", "res://tools/" + tool, "--", str(d)] + args
        with open(d / "render.log", "w") as log:
            rc = subprocess.run(cmd, cwd=ROOT, stdout=log, stderr=subprocess.STDOUT).returncode
        print("FEETFIX1_RENDER %s rc=%d %.0fs pictures=%d" % (job, rc, time.time() - t0, len(list(d.glob("*.png")))), flush=True)
        (d / "done.txt").write_text("rc=%d\n" % rc)
    return 0


if __name__ == "__main__":
    sys.exit(main())
