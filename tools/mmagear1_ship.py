"""mmagear1_ship.py - MMAGEAR1C (S609): put the aligned MMA-kit runs where the page and the .exe read them.

    python tools/mmagear1_ship.py <align_out_dir>

<align_out_dir> is tools/mmagear1_align.py's <out_dir> (anim/<run>_<k>.webp, layers/<run>_<side>_<k>.webp; its *_mask.png stay
there: the page never loads them). Copies every picture into proto/mmaduel/web/img/men_mma/{anim,layers} (the page:
stage_art.mjs url()) and assets/fight4/men_mma/ (+ layers/) (the .exe: Fight4Set.MMA_DIR / MMA_LD_DIR), then rewrites
men_mma/files.json from what is on disk. Run Godot --import after it so the game's copies get their .import files.
"""
from __future__ import annotations

import json
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / "proto" / "mmaduel" / "web" / "img" / "men_mma"
GAME = ROOT / "assets" / "fight4" / "men_mma"


def main() -> int:
    src = Path(sys.argv[1])
    n = {"anim": 0, "layers": 0}
    for kind, game_dir in (("anim", GAME), ("layers", GAME / "layers")):
        game_dir.mkdir(parents=True, exist_ok=True)
        (PAGE / kind).mkdir(parents=True, exist_ok=True)
        for f in sorted((src / kind).glob("*.webp")):
            shutil.copyfile(f, PAGE / kind / f.name)
            shutil.copyfile(f, game_dir / f.name)
            n[kind] += 1
    fj = PAGE / "files.json"
    data = json.loads(fj.read_text())
    for kind in ("anim", "layers"):
        data[kind] = sorted(p.name for p in (PAGE / kind).glob("*.webp"))
    fj.write_text(json.dumps(data, indent=0) + "\n")
    print("MMAGEAR1_SHIP anim=%d layers=%d -> files.json anim=%d layers=%d" % (n["anim"], n["layers"], len(data["anim"]), len(data["layers"])))
    return 0


if __name__ == "__main__":
    sys.exit(main())
