"""liveguard6_film.py - LIVEGUARD6 (S603): liveguard5_film.py (the same compositor, camera, speed and boots-join rule) with ONE
crop for every panel that holds the men whole while they side-step: the round-4 take steps across the line, so from the ring
camera a man comes down the picture by up to ~50 px, and LIVEGUARD4's crop (the first picture's box) cut his boots. The crop
box is the union of every two-man picture of the takes named, as liveguard_film.py pads it (120 / 60 / 50 px).

    python tools/liveguard6_film.py crop <crop_dir_out> <take_dir> [<take_dir> ...]   writes <crop_dir_out>/union_0.png
    python tools/liveguard6_film.py <out.mp4> <secs> <crop_dir> ... (liveguard5_film.py arguments)
"""
import sys
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
import liveguard5_film  # noqa: E402


def crop(out_dir, dirs):
    box = None; size = None
    for d in dirs:
        for p in Path(d).glob("lg_*_[0-9]*.png"):
            if any(s in p.name for s in ("_solo_", "_mask")):
                continue
            im = Image.open(p); size = im.size; b = im.getbbox()
            if b:
                box = b if box is None else (min(box[0], b[0]), min(box[1], b[1]), max(box[2], b[2]), max(box[3], b[3]))
    out = Image.new("RGBA", size, (0, 0, 0, 0))
    out.putpixel((box[0], box[1]), (255, 255, 255, 255)); out.putpixel((box[2] - 1, box[3] - 1), (255, 255, 255, 255))
    Path(out_dir).mkdir(parents=True, exist_ok=True); out.save(Path(out_dir) / "union_0.png")
    print("LG6_CROP union box", box, "of", size)


if __name__ == "__main__":
    if sys.argv[1] == "crop":
        crop(sys.argv[2], sys.argv[3:])
    else:
        liveguard5_film.main()
