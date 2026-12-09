"""feetfix1_ship.py - FEETFIX1 (S610): MMAGEAR1D's ship (tools/mmagear1_life.py: same rows, counts, times, roots; every frame's body
over the shipped one at IoU >= 0.90 with a shift of at most 2 px) with the LEGS left out of the body compared: this task changes
the legs on purpose (a foot on its ball no steeper than a real one: the ankle comes down, the knee bends more), so the check
of "the render lands where the shipped one did" is read on the head, trunk and arms - the lowest LEGS_SHARE of the man is not
compared (MMAGEAR1D left out the lowest 28 %, the boots).
    python tools/feetfix1_ship.py <T> [--dry] [retimed=..] [eye=..] [only=..]
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import mmagear1_life as ML  # noqa: E402

LEGS_SHARE = 0.45
ML.BOOT_SHARE = LEGS_SHARE
ML.LOG = ML.ROOT / "docs" / "feetfix1" / "life_log.jsonl"

if __name__ == "__main__":
    sys.exit(ML.main())
