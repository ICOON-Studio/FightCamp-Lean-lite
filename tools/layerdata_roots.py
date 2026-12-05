"""layerdata_roots.py - FILMANIM1 (S596): bring the root tracks (the man's spot per frame) of Fight4LayerData.gd up to date
with proto/twohands/img/layers/frames.json after layer rows were re-rendered with the same frame count and times.

FILMANIM1 re-rendered the 46 landed runs (the hit man now plays a real reaction and gives ground, up to 0.18 m on a body
shot). Their pictures keep their names, counts, times and frame-0 spot, so the trade / answer scenes draw them right; only
the spot a scene hands to the NEXT scene (Fight4Layers.last_pos, the last root) is stale until this runs. Fight4LayerData.gd
is GENERATED and owned by the fight4 screen's seat: this tool prints the change (dry run) and writes it only with --write.

    python tools/layerdata_roots.py [only=<run prefix>,...] [--write] [--gd scripts/ui/fight4/Fight4LayerData.gd]

Refuses a row whose frame count, times or contact differ (that needs the full table regenerated, not this).
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
import layerdata_io   # NIGHTRED598: Fight4LayerData*.gd are two files each, read / written as one text
TABLE = ROOT / "proto" / "twohands" / "img" / "layers" / "frames.json"


def num(x: float) -> str:
    s = ("%.4f" % x).rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


def main() -> int:
    gd = ROOT / "scripts" / "ui" / "fight4" / "Fight4LayerData.gd"
    only: list[str] = []
    write = "--write" in sys.argv
    for i, a in enumerate(sys.argv[1:], 1):
        if a.startswith("only="):
            only = [p for p in a[5:].split(",") if p]
        if a == "--gd" and i + 1 < len(sys.argv):
            gd = ROOT / sys.argv[i + 1]
    runs = json.loads(TABLE.read_text(encoding="utf-8"))["runs"]
    text = layerdata_io.read(gd)   # NIGHTRED598: the table is two files (tools/layerdata_io.py)
    pat = re.compile(r'^(\s*"(?P<n>[^"]+)": \[)(?P<c>-?\d+), \[(?P<o>[^\]]*)\], \[(?P<r>[^\]]*)\]\](,?)$', re.M)
    changed, refused = 0, []

    def sub(m: re.Match) -> str:
        nonlocal changed
        n = m.group("n")
        if only and not any(n.startswith(p) for p in only):
            return m.group(0)
        row = runs.get(n)
        if row is None:
            return m.group(0)
        offs = [float(v) for v in m.group("o").split(",")]
        if int(m.group("c")) != int(row["contact"]) or len(offs) != len(row["offs"]) or any(abs(a - b) > 1e-3 for a, b in zip(offs, row["offs"])):
            refused.append(n)
            return m.group(0)
        new = ", ".join(num(float(v)) for v in row["root"])
        if new.replace(" ", "") == m.group("r").replace(" ", ""):
            return m.group(0)
        changed += 1
        return "%s%s, [%s], [%s]]%s" % (m.group(1), m.group("c"), m.group("o"), new, m.group(6))

    out = pat.sub(sub, text)
    print("LAYERDATA_ROOTS changed=%d refused=%d%s" % (changed, len(refused), "" if write else " (dry run: --write to apply)"))
    if refused:
        print("refused (counts/times differ):", " ".join(refused[:30]))
    if write and changed:
        layerdata_io.write(gd, out)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
