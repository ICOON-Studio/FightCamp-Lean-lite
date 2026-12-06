"""liveguard5_film.py - LIVEGUARD5 (S602): the before | after film's AFTER panel - liveguard4_film.py's tool unchanged (the same
compositor, camera, crop rule, 24 fps, the waiting take with moves in turn, each man on his own clock), with ONE more rule for a
move's start and end: the waiting take now STEPS (the man is carried a step out and back), so a move may start only on a take
picture where his BOOTS are where the move's first picture has them (feet middle and lowest row within JOIN_PX, 480-px page
units, raw - not lined up), and hand back where they are on the take by then. Without it a move made on his spot could start
while he is a step out and jump him home.

    python tools/liveguard5_film.py <out.mp4> <secs> <crop_dir> <take_dir>:<take_run> <moves_dir>[|<blue moves_dir>] <red moves> <blue moves>
        (arguments as liveguard4_film.py)
    python tools/liveguard5_film.py merge <dst_dir> <src_dir> <run,...>   copies runs (pictures + frames.json rows) into dst
"""
import json
import shutil
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import liveguard4_film as lg4  # noqa: E402
from liveguard_join import pose_jump  # noqa: E402


def pose_and_feet(a, b):
    return pose_jump(a, b) + (b["feet_x"] - a["feet_x"], b["bot"] - a["bot"])


def merge(dst, src, names):
    dj = Path(dst) / "frames.json"; sj = Path(src) / "frames.json"
    D = json.loads(dj.read_text()); S = json.loads(sj.read_text())
    for n in names:
        row = S["runs"][n]
        for f in row["files"]:
            for p in Path(src).glob(f.replace(".png", "") + "*.png"):
                if p.name == f or p.name.startswith(f.replace(".png", "_")):
                    shutil.copy2(p, Path(dst) / p.name)
        D["runs"][n] = row
        print("LG5_MERGE %s from %s (%d pictures)" % (n, src, len(row["files"])))
    dj.write_text(json.dumps(D, indent=1))


def main():
    if sys.argv[1] == "merge":
        return merge(sys.argv[2], sys.argv[3], sys.argv[4].split(","))
    lg4.pose_jump = pose_and_feet
    lg4.main()


if __name__ == "__main__":
    main()
