"""liveguard4_film.py - LIVEGUARD4 (S602): the waiting take with MOVES in turn (a step in and back out, a feint, a slip, a
roll), each man on his own clock, made by liveguard_film.py's compositor (each man from his own solo picture on the same ring
camera, blue first, red over him, the frame flipped as the page flips it, the same fixed crop, 24 fps). The page only chooses
what plays next; nothing is layered on a picture.

A move starts on the first take picture at or after its wanted time whose pose is within JOIN_PX of the move's first picture
(liveguard_join.py's pose jump, 480-px page units - LIVEGUARD3's rule), and the take comes back where its clock is by then, also
within JOIN_PX of the move's last picture (else the start is pushed on). A chain "a+b" plays a then b back to back.

    python tools/liveguard4_film.py <out.mp4> <secs> <crop_dir> <take_dir>:<take_run>|none <moves_dir>[|<blue moves_dir>] <red moves> <blue moves>
        (none: no waiting take, the moves back to back at their wanted times - the "while moving" read)
        moves: <want_s>@<run>[+<run>...],...   e.g. 2@red_step_in_r1+red_back_off_r2,6@red_feint_r2
Writes <out.mp4>, <out>_strip.jpg (a picture every 0.5 s) and <out>_plan.txt (LG4_FILM lines: each move, its start, joins).
"""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
from liveguard_join import pose_jump, read, size  # noqa: E402

FPS = 24
BG = (95, 104, 120, 255)
JOIN_PX = 15.0
PHASE = {"red": 0.0, "blue": 0.5}


def runs_of(d):
    return json.loads((Path(d) / "frames.json").read_text())["runs"]


def solo_path(d, f, side):
    return Path(d) / f.replace(".png", "_solo_%s.png" % side)


def plan_man(side, take, md, wants, secs):
    if take is None:   # no waiting take: the moves back to back at their wanted times (the "while moving" read)
        R = runs_of(md); segs = []
        for want, chain in wants:
            t0 = want
            for c in chain.split("+"):
                p = R[c]; d = float(p["offs"][-1]) + (float(p["offs"][-1]) - float(p["offs"][-2]))
                segs.append((t0, t0 + d, p)); t0 += d
        return segs, ["LG4_FILM %s %d moves back to back, no take" % (side, len(wants))]
    L, n = float(take["loop"]), len(take["files"])
    kat = lambda t: int(((t / L + PHASE[side]) % 1.0) * n) % n
    T = {}
    tk = lambda k: T.setdefault(k, read(solo_path(take["dir"], take["files"][k], side), side))
    R = runs_of(md)
    segs, lines, t_free = [], [], 0.0
    for want, chain in wants:
        parts = [R[c] for c in chain.split("+")]
        for c in chain.split("+"):
            R[c]["name"] = c
        dur = sum(float(p["offs"][-1]) + (float(p["offs"][-1]) - float(p["offs"][-2])) for p in parts)
        first = read(solo_path(md, parts[0]["files"][0], side), side)
        last = read(solo_path(md, parts[-1]["files"][-1], side), side)
        t = max(want, t_free)
        best = None
        while t + dur < secs:
            jin = size(pose_jump(tk(kat(t)), first)); jout = size(pose_jump(last, tk(kat(t + dur))))
            if jin <= JOIN_PX and jout <= JOIN_PX:
                best = (t, jin, jout); break
            t += 1.0 / FPS
        if best is None:
            lines.append("LG4_FILM %s %s: no start within %.1f px after %.1f s - left out" % (side, chain, JOIN_PX, want)); continue
        t0 = best[0]
        for p in parts:
            d = float(p["offs"][-1]) + (float(p["offs"][-1]) - float(p["offs"][-2]))
            segs.append((t0, t0 + d, p)); t0 += d
        t_free = t0 + 0.5
        lines.append("LG4_FILM %s %s at %.2f s (wanted %.1f) join in %.1f px out %.1f px" % (side, chain, best[0], want, best[1], best[2]))
    return segs, lines


def pick(side, t, take, segs):
    for a, b, p in segs:
        if a <= t < b:
            offs = [float(x) for x in p["offs"]]
            k = max(i for i, o in enumerate(offs) if o <= t - a + 1e-6)
            return solo_path(md_dir[0], p["files"][k], side)
    if take is None:
        a, b, p = max((s for s in segs if s[0] <= t), key=lambda s: s[0], default=segs[0])
        return solo_path(md_dir[0], p["files"][-1 if t >= a else 0], side)
    L, n = float(take["loop"]), len(take["files"])
    return solo_path(take["dir"], take["files"][int(((t / L + PHASE[side]) % 1.0) * n) % n], side)


md_dir = [None]


def main():
    out, secs, crop_dir = Path(sys.argv[1]), float(sys.argv[2]), Path(sys.argv[3])
    mds = sys.argv[5].split("|")   # one moves dir, or <red dir>|<blue dir>
    md_side = {"red": mds[0], "blue": mds[-1]}
    take = None
    if sys.argv[4] != "none":
        td, tr = sys.argv[4].rsplit(":", 1)
        take = dict(runs_of(td)[tr]); take["dir"] = td
    plans, lines = {}, []
    for side, spec in (("red", sys.argv[6]), ("blue", sys.argv[7])):
        wants = [(float(w.split("@")[0]), w.split("@")[1]) for w in spec.split(",") if w]
        plans[side], ln = plan_man(side, take, md_side[side], wants, secs); lines += ln
    ref = sorted(crop_dir.glob("*_0.png"))[0]
    im = Image.open(ref); b = im.getbbox(); W, H = im.size
    box = (max(b[0] - 120, 0), max(b[1] - 60, 0), min(b[2] + 120, W), min(b[3] + 50, H))
    tmp = Path(tempfile.mkdtemp(prefix="lg4film_")); strip = []
    for f in range(int(secs * FPS)):
        t = f / FPS
        canvas = Image.new("RGBA", (W, H), BG)
        for side in ("blue", "red"):
            md_dir[0] = md_side[side]
            canvas.alpha_composite(Image.open(pick(side, t, take, plans[side])).convert("RGBA"))
        fr = canvas.crop(box).transpose(Image.FLIP_LEFT_RIGHT).convert("RGB")
        fr = fr.resize((fr.size[0] // 2 * 2, fr.size[1] // 2 * 2)); fr.save(tmp / ("f%05d.png" % f))
        if f % (FPS // 2) == 0 and len(strip) < 12:
            strip.append(fr)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", str(tmp / "f%05d.png"),
                    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", str(out)], check=True)
    w, h = strip[0].size; sc = 260.0 / h
    S = Image.new("RGB", (int(w * sc) * 6, int(h * sc) * 2), (40, 40, 40))
    for i, fr in enumerate(strip):
        S.paste(fr.resize((int(w * sc), int(h * sc))), ((i % 6) * int(w * sc), (i // 6) * int(h * sc)))
    S.save(str(out).replace(".mp4", "_strip.jpg"), quality=82)
    for p in tmp.glob("*.png"):
        p.unlink()
    tmp.rmdir()
    Path(str(out).replace(".mp4", "_plan.txt")).write_text("\n".join(lines) + "\n")
    print("\n".join(lines)); print("LG4_FILM %s %.1f s" % (out, secs))


if __name__ == "__main__":
    main()
