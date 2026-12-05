"""liveguard2_mix.py - LIVEGUARD2 (S601): the waiting men's HAND EVENTS mixed into their guard loops, and the 20 s film.

The page / .exe only CHOOSES what plays next; nothing is layered on a picture. Per man: his loop plays round; each time it
comes back to its frame 0 a seeded draw may start a hand event (rendered by tools/liveguard2_events.gd to start and end on
that loop's frame 0), else the loop goes round again. The draw (from real film, tools/refhit_hands.py: a hand move about
every 2.3 s a man): the next event is due GAP_S after the last one ended; at a due loop end an event starts; never the
same event twice in a row; never both men the same event at once.
The film (ONE tool, liveguard_film.py's compositor: fixed side camera = the ring camera, each man from his own solo
picture, blue first, flipped as the page shows it): FIRST_S s of LIVEGUARD1's loops alone, then the new mix, the same men,
loops and range. Glove flags per picture come from the render (frames.json runs[run]["off"], read as drawn), so the film
prints the measured share of time a glove is off the guard in each half.
    python tools/liveguard2_mix.py <out.mp4> <crop_dir> <red_loop_dir>:<red_loop_run>:<red_event_dir> \
        <blue_loop_dir>:<blue_loop_run>:<blue_event_dir> [secs=20] [first=10] [seed=7]
Writes <out.mp4> (24 fps), <out>_strip.jpg (a picture every 0.5 s), <out>_plan.txt (what plays when) and prints
LG2_MIX lines.
"""
import json
import random
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw

FPS = 24
BG = (95, 104, 120, 255)
GAP_S = (0.3, 1.3)     # from the end of one event to the next one due. Film (refhit_hands.py): a move starts every 2.3 s a man
# (4.4 a 10 s); an event lasts 0.6-1.0 s and can start only when the loop is back at its frame 0 (up to one loop, 1.0-1.4 s,
# later), so this gap gives a start about every 2.3-2.6 s (the first try, 1.6-3.2 s, measured a start every 3.8 s).
PHASE = {"red": 0.0, "blue": 0.43}   # LIVEGUARD1's film: blue 0.43 of a loop out of phase


def runs_of(d):
    return json.loads((Path(d) / "frames.json").read_text())["runs"]


def span_of(row):
    return float(row.get("loop") or 1.0)


def plan_man(side, loop_row, events, secs, first, rng, busy):
    """[(t0, t1, run_row, kind_name)] for one man; busy = {event: [(t0, t1)]} of the other man"""
    L = span_of(loop_row)
    t = -PHASE[side] * L
    out = []
    due = first + rng.uniform(*GAP_S) * 0.5
    last = None
    while t < secs:
        if t >= first and t >= due and events:
            names = [e for e in events if e != last]
            rng.shuffle(names)
            pick = None
            for e in names:
                d = span_of(events[e])
                if not any(a < t + d and t < b for a, b in busy.get(e, [])):
                    pick = e
                    break
            if pick:
                d = span_of(events[pick])
                out.append((t, t + d, events[pick], pick))
                busy.setdefault(pick, []).append((t, t + d))
                last = pick
                t += d
                due = t + rng.uniform(*GAP_S)
                continue
        out.append((t, t + L, loop_row, "loop"))
        t += L
    return out


def at(plan, t):
    for a, b, row, name in plan:
        if a <= t < b:
            k = int((t - a) / (b - a) * len(row["files"]))
            return row, min(k, len(row["files"]) - 1), name
    a, b, row, name = plan[-1]
    return row, 0, name


def main():
    out = Path(sys.argv[1])
    crop_dir = Path(sys.argv[2])
    opts = dict(a.split("=", 1) for a in sys.argv[5:] if "=" in a)
    secs = float(opts.get("secs", 20))
    first = float(opts.get("first", 10))
    rng = random.Random(int(opts.get("seed", 7)))
    men = {}
    for side, spec in (("red", sys.argv[3]), ("blue", sys.argv[4])):
        p = spec.split(":")
        if len(p) > 3:   # windows drive letters
            p = [p[0] + ":" + p[1], p[2], p[3] + ":" + p[4]]
        ld, lr, ed = p
        loop_row = dict(runs_of(ld)[lr]); loop_row["dir"] = ld
        evs = {}
        for name, row in runs_of(ed).items():
            if row.get("kind") == "hand_event" and row.get("body_gate", "PASS") == "PASS" and not row.get("rejected"):
                r = dict(row); r["dir"] = ed
                evs[row.get("event_key", name)] = r
        men[side] = (loop_row, evs)
    busy = {}
    plans = {}
    for side in ("red", "blue"):
        # events are named per man by their take window (ev_<key>_<from>): the same key = the same event
        evs = {k.split("_")[1] if k.startswith("ev_") else k: v for k, v in men[side][1].items()}
        plans[side] = plan_man(side, men[side][0], evs, secs, first, rng, busy)
    ref = sorted(crop_dir.glob("*_0.png"))[0]
    im = Image.open(ref)
    b = im.getbbox()
    W, H = im.size
    box = (max(b[0] - 120, 0), max(b[1] - 60, 0), min(b[2] + 120, W), min(b[3] + 50, H))
    tmp = Path(tempfile.mkdtemp(prefix="lg2film_"))
    strip = []
    n = int(secs * FPS)
    tally = {s: {"before": [0, 0], "mix": [0, 0]} for s in plans}
    for f in range(n):
        t = f / FPS
        canvas = Image.new("RGBA", (W, H), BG)
        for side in ("blue", "red"):
            row, k, name = at(plans[side], t)
            p = Path(row["dir"]) / row["files"][k].replace(".png", "_solo_%s.png" % side)
            canvas.alpha_composite(Image.open(p).convert("RGBA"))
            flags = (row.get("off") or {}).get(side) or []
            half = "before" if t < first else "mix"
            tally[side][half][1] += 1
            if k < len(flags) and (flags[k][0] or flags[k][1]):
                tally[side][half][0] += 1
        fr = canvas.crop(box).transpose(Image.FLIP_LEFT_RIGHT).convert("RGB")
        fr = fr.resize((fr.size[0] // 2 * 2, fr.size[1] // 2 * 2))
        d = ImageDraw.Draw(fr)
        d.text((8, 6), "%.1f s  %s" % (t, "LIVEGUARD1 loops" if t < first else "LIVEGUARD2 mix: loops + hand events"), fill=(255, 255, 255))
        fr.save(tmp / ("f%05d.png" % f))
        if f % (FPS // 2) == 0:
            strip.append(fr)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", str(tmp / "f%05d.png"),
                    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", str(out)], check=True)
    w, h = strip[0].size
    sc = 200.0 / h
    cols = 8
    S = Image.new("RGB", (int(w * sc) * cols, int(h * sc) * ((len(strip) + cols - 1) // cols)), (40, 40, 40))
    for i, fr in enumerate(strip):
        S.paste(fr.resize((int(w * sc), int(h * sc))), ((i % cols) * int(w * sc), (i // cols) * int(h * sc)))
    q = 82
    sp = Path(str(out).replace(".mp4", "_strip.jpg"))
    while True:
        S.save(sp, quality=q)
        if sp.stat().st_size < 300_000 or q <= 40:
            break
        q -= 8
    for p in tmp.glob("*.png"):
        p.unlink()
    tmp.rmdir()
    lines = []
    for side, plan in plans.items():
        evs = [(a, name) for a, b, row, name in plan if name != "loop" and a < secs]
        gaps = [evs[i + 1][0] - evs[i][0] for i in range(len(evs) - 1)]
        lines.append("LG2_MIX %s: %d events in the %.0f s mix (%s), a start every %.1f s; repeats twice in a row: %d" % (
            side, len(evs), secs - first, ", ".join("%.1f %s" % e for e in evs), sum(gaps) / len(gaps) if gaps else 0,
            sum(1 for i in range(len(evs) - 1) if evs[i][1] == evs[i + 1][1])))
        for half in ("before", "mix"):
            o, m = tally[side][half]
            lines.append("LG2_MIX %s %s: a glove off the guard %.0f%% of the time (%d of %d film frames)" % (side, half, 100.0 * o / max(m, 1), o, m))
    same = 0
    for a, b, row, name in plans["red"]:
        if name != "loop":
            same += sum(1 for c, d, r2, n2 in plans["blue"] if n2 == name and c < b and a < d)
    lines.append("LG2_MIX both men the same event at once: %d" % same)
    Path(str(out).replace(".mp4", "_plan.txt")).write_text("\n".join(lines + ["%s %.2f-%.2f %s" % (s, a, b, n) for s, pl in plans.items() for a, b, r, n in pl]))
    print("\n".join(lines))
    print("LG2_FILM %s %d frames %.1f s" % (out, n, secs))


if __name__ == "__main__":
    main()
