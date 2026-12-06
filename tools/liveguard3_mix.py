"""liveguard3_mix.py - LIVEGUARD3 (S602): LIVEGUARD2's hand events played on LIVEGUARD3's long take (the page only CHOOSES
what plays next; nothing is layered on a picture), and the film made by the same compositor as liveguard_film.py /
liveguard2_mix.py (the ring camera, the same crop, flipped as the page shows it, 24 fps).

Per man: his long take (tools/liveguard3_takes.gd) plays round. LIVEGUARD2's draw rule is kept (the next event is due
GAP_S after the last one ended, never the same event twice in a row, never both men the same event at once). An event
starts only on a take picture whose pose is within JOIN_PX of the event's first picture (liveguard_join.py's pose jump,
480-px page units), and the take comes back after it on the picture nearest to where the take would have been by then whose
pose (the take never stops its clock: it comes back on the picture it would be on by then) is within JOIN_PX of the
event's last picture. The events of BOTH of LIVEGUARD2's sets (made on the
bounce loop and on the sway loop) are offered: the joins decide.

    python tools/liveguard3_mix.py <out.mp4> <crop_dir> <take_dir>:<take_run> <event_dir>[,<event_dir>] [secs=20] [seed=7]
Prints LG3_MIX lines (events, starts a 10 s, worst join px, glove-off share of the event pictures by LIVEGUARD2's bone flags).
"""
import json
import random
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
from liveguard_join import pose_jump, read, size  # noqa: E402

FPS = 24
BG = (95, 104, 120, 255)
GAP_S = (0.5, 1.5)    # LIVEGUARD2's (0.3, 1.3) waited for the loop's frame 0 too; here any matching picture can start one
JOIN_PX = 15.0
PHASE = {"red": 0.0, "blue": 0.5}


def runs_of(d):
    return json.loads((Path(d) / "frames.json").read_text())["runs"]


def solo(d, f, side):
    return read(Path(d) / f.replace(".png", "_solo_%s.png" % side), side)


def plan_man(side, take, T, events, secs, rng, busy):
    """[(t0, t1, row, k0, name, join_in, join_out)]: row plays from its picture k0 over t0..t1"""
    L, n = float(take["loop"]), len(take["files"])
    kat = lambda t: int(((t / L + PHASE[side]) % 1.0) * n) % n
    out, t, due, last, seg0 = [], 0.0, rng.uniform(*GAP_S), None, 0.0
    step = 1.0 / 12
    while t < secs:
        if t >= due:
            k = kat(t)
            names = [e for e in events if e.split("_")[1] != last]
            rng.shuffle(names)
            for e in names:
                ev = events[e]; d = float(ev["loop"])
                if any(a < t + d and t < b for a, b in busy.get(e.split("_")[1], [])):
                    continue
                jin = size(pose_jump(T[k], ev["R"][0]))
                if jin > JOIN_PX:
                    continue
                jout = size(pose_jump(ev["R"][-1], T[kat(t + d)]))
                if jout > JOIN_PX:
                    continue
                if t > seg0:
                    out.append((seg0, t, take, None, "take", 0, 0))
                out.append((t, t + d, ev, 0, e, jin, jout))
                busy.setdefault(e.split("_")[1], []).append((t, t + d))
                last = e.split("_")[1]
                t = t + d; seg0 = t; due = t + rng.uniform(*GAP_S)
                break
            else:
                t += step
                continue
            continue
        t += step
    out.append((seg0, secs, take, None, "take", 0, 0))
    return out



def main():
    out, crop_dir = Path(sys.argv[1]), Path(sys.argv[2])
    td, tr = sys.argv[3].rsplit(":", 1)
    opts = dict(a.split("=", 1) for a in sys.argv[5:] if "=" in a)
    secs, rng = float(opts.get("secs", 20)), random.Random(int(opts.get("seed", 7)))
    take = dict(runs_of(td)[tr]); take["dir"] = td
    plans, busy = {}, {}
    for side in ("red", "blue"):
        T = [solo(td, f, side) for f in take["files"]]
        evs = {}
        for ed in sys.argv[4].split(","):
            for name, row in runs_of(ed).items():
                if row.get("kind") == "hand_event" and row.get("body_gate", "PASS") == "PASS" and not row.get("rejected"):
                    r = dict(row); r["dir"] = ed
                    r["R"] = [solo(ed, r["files"][0], side), solo(ed, r["files"][-1], side)]
                    evs[name] = r
        plans[side] = plan_man(side, take, T, evs, secs, rng, busy)
    ref = sorted(crop_dir.glob("*_0.png"))[0]
    im = Image.open(ref); b = im.getbbox(); W, H = im.size
    box = (max(b[0] - 120, 0), max(b[1] - 60, 0), min(b[2] + 120, W), min(b[3] + 50, H))
    tmp = Path(tempfile.mkdtemp(prefix="lg3mix_"))
    tally = {s: [0, 0] for s in plans}
    for f in range(int(secs * FPS)):
        t = f / FPS
        canvas = Image.new("RGBA", (W, H), BG)
        for side in ("blue", "red"):
            a, b2, row, k0, name, _, _ = next(p for p in plans[side] if p[0] <= t < p[1] or p is plans[side][-1])
            if name == "take":
                L = float(row["loop"]); n = len(row["files"])
                k = int(((t / L + PHASE[side]) % 1.0) * n) % n
            else:
                k = min(int((t - a) / (b2 - a) * len(row["files"])), len(row["files"]) - 1)
                flags = (row.get("off") or {}).get(side) or []
                tally[side][0] += 1 if k < len(flags) and (flags[k][0] or flags[k][1]) else 0
            tally[side][1] += 1
            canvas.alpha_composite(Image.open(Path(row["dir"]) / row["files"][k].replace(".png", "_solo_%s.png" % side)).convert("RGBA"))
        fr = canvas.crop(box).transpose(Image.FLIP_LEFT_RIGHT).convert("RGB")
        fr.resize((fr.size[0] // 2 * 2, fr.size[1] // 2 * 2)).save(tmp / ("f%05d.png" % f))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", str(tmp / "f%05d.png"),
                    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", str(out)], check=True)
    for p in tmp.glob("*.png"):
        p.unlink()
    tmp.rmdir()
    lines = []
    for side, plan in plans.items():
        ev = [p for p in plan if p[4] != "take"]
        lines.append("LG3_MIX %s: %d events in %.0f s (%s), %.1f starts a 10 s; worst join in %.1f px, out %.1f px; same event twice in a row %d" % (
            side, len(ev), secs, ", ".join("%.1f %s" % (p[0], p[4].split("_")[1]) for p in ev), 10.0 * len(ev) / secs,
            max([p[5] for p in ev] or [0]), max([p[6] for p in ev] or [0]),
            sum(1 for i in range(len(ev) - 1) if ev[i][4].split("_")[1] == ev[i + 1][4].split("_")[1])))
        lines.append("LG3_MIX %s: glove off by the event pictures' bone flags %.0f%% of the film (take pictures counted as on)" % (side, 100.0 * tally[side][0] / max(tally[side][1], 1)))
    Path(str(out).replace(".mp4", "_plan.txt")).write_text("\n".join(lines + ["%s %.2f-%.2f %s in %.1f out %.1f" % (s, p[0], p[1], p[4], p[5], p[6]) for s, pl in plans.items() for p in pl]))
    print("\n".join(lines))


if __name__ == "__main__":
    main()
