"""mmagear1_batch.py - MMAGEAR1 stage 2 (S608): the render queue for the page's men in the MMA kit, then the align gate.

Each job is one picture tool call (the run's own tool, the args it was made with) + gear=mma px=1024 layers=1, into
<work>/<job>/; then tools/mmagear1_align.py lays each man on the shipped frame and ships the runs that match into <out>.
One windowed render at a time on the PC: a job waits while any other windowed Godot runs (another worker's render), and
goes through ops/Tools/godot_slot.py and the hidden desktop (nothing on the owner's screens). A job already rendered
(its done.txt) is skipped, so the queue can be run again after a stop.

    python tools/mmagear1_batch.py <jobs.json> <work_dir> <out_dir>

jobs.json: [{"id": "react_r3", "tool": "pics2d_anim_react.gd", "args": ["range=3", "speed=2.0", "only=a,b"]}, ...]
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GODOT = os.path.expandvars(r"%LOCALAPPDATA%\Programs\Godot\Godot_v4.7.2-stable_win64.exe")
SLOT = r"E:\FightCamp\Lean\ops\Tools\godot_slot.py"
WATCHDOG = r"E:\FightCamp\Lean\ops\Tools\pc_watchdog.ps1"
BASE = ["art=toon", "set=m", "south=blue", "layers=1", "px=1024", "gear=mma"]


def other_windowed() -> bool:
    ps = ("Get-CimInstance Win32_Process -Filter \"Name like 'Godot%'\" | Where-Object { $_.CommandLine -match '--windowed' } "
          "| Measure-Object | Select-Object -ExpandProperty Count")
    out = subprocess.run(["powershell", "-NoProfile", "-Command", ps], capture_output=True, text=True).stdout.strip()
    return out not in ("", "0")


def red() -> bool:
    r = subprocess.run(["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", WATCHDOG, "-Once"],
                       capture_output=True, text=True)
    return r.returncode != 0 and " RED " in r.stdout


def main() -> int:
    jobs = json.loads(Path(sys.argv[1]).read_text())
    work, out = Path(sys.argv[2]), Path(sys.argv[3])
    for job in jobs:
        d = work / job["id"]
        if (d / "done.txt").exists():
            print("MMAGEAR1_BATCH skip", job["id"], flush=True)
            continue
        d.mkdir(parents=True, exist_ok=True)
        while other_windowed() or red():
            time.sleep(20)
        t0 = time.time()
        cmd = [sys.executable, SLOT, "run", "--who", "mmagear1", "--", sys.executable, str(ROOT / "tools" / "hidden_desktop.py"),
               "run", "--timeout=5400", GODOT, "--path", str(ROOT), "--windowed", "--resolution", "1920x1080",
               "--audio-driver", "Dummy", "--fixed-fps", "60", "--script", "res://tools/" + job["tool"], "--", str(d)] + BASE + job["args"]
        with open(d / "render.log", "w") as log:
            rc = subprocess.run(cmd, cwd=ROOT, stdout=log, stderr=subprocess.STDOUT).returncode
        print("MMAGEAR1_BATCH rendered %s rc=%d %.0fs" % (job["id"], rc, time.time() - t0), flush=True)
        al = subprocess.run([sys.executable, str(ROOT / "tools" / "mmagear1_align.py"), str(d), str(out)], cwd=ROOT,
                            capture_output=True, text=True)
        (d / "align.log").write_text(al.stdout + al.stderr)
        for line in al.stdout.splitlines():
            if "REFUSED" in line or "DONE" in line:
                print("  " + line, flush=True)
        shipped = {ln.split()[1] for ln in al.stdout.splitlines() if ln.startswith("MMAGEAR1_ALIGN ") and " ok " in ln}
        for f in d.glob("*.png"):   # E: is low: a shipped run's renders go (its picture is in <out>); a refused one stays to look at
            if f.name.rsplit("_", 2 if f.name.endswith("_mask.png") else 1)[0] in shipped:
                f.unlink()
        (d / "done.txt").write_text("rc=%d\n" % rc)
    print("MMAGEAR1_BATCH_ALL_DONE", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
