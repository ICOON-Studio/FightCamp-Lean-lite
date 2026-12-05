"""ringmove1_measure.py - RINGMOVE1 (S601): the numbers of two men moving between exchanges, from a track that
tools/ringmove1_script.gd (headless) or tools/ringmove1_film.gd (the film run itself) wrote: every DRAWN frame, both men's
root, facing and bones (balls, ankles, hips, head, hands), the take and whether it began on that frame.

Per man, per step (a "step" take from its first frame to the next take's first frame):
  slide   the planted-ball slide: a ball is planted on a frame when it has been within PLANT_M of its own lowest point over the
          run for DOWN_RUN frames in a row (walk_ruler.gd's rule, tightened: the frame a swinging foot touches down is not
          counted); its floor travel between planted frames is summed per take, and the WORSE ball is the take's slide.
          Bar 12 mm a step (the task). Reported: worst, median, share of steps over the bar.
  cross   a frame of the step where the balls cross: the left ball not on his left of the right ball (his own frame).
  turn    his facing change from the step's first frame to its last; over 15 deg = a turn in one step.
Waits: the same planted slide over every stretch with no step (a spin on the spot or a join shows here).
The pair, every frame: root to root distance against the order's band; overlap = hips closer than OVERLAP_M or heads
closer than HEAD_M; facing = his facing more than FACE_DEG off the line to the other man.
Film-ruler numbers: steps a 10 s a man, step length in head widths (hips travel per step / HEAD_W), share of time BOTH men
have both feet still (no step take running and no ball moving over MOVE_MPS).

    python tools/ringmove1_measure.py <track.json> [...]   -> RINGMOVE1_MEASURE lines and a markdown row per track
"""
import json
import math
import sys

PLANT_M = 0.01      # down = within 1 cm of its own lowest point ...
DOWN_RUN = 3        # ... on this many frames in a row (the touchdown frame of a swing is not a slide)
SLIDE_BAR_MM = 12.0
TURN_BAR = 15.0
OVERLAP_M = 0.45
HEAD_M = 0.30
FACE_DEG = 20.0
HEAD_W = 0.155       # our boxer's head width (m), the film's ruler unit
MOVE_MPS = 0.25
BANDS = {"press": (1.15, 2.0), "long": (1.6, 1.9), "circle": (1.6, 1.9), "hold": (1.6, 1.9)}


def flat(a, b):
    return math.hypot(b[0] - a[0], b[2] - a[2])


def lowest(frames, i, k):
    return min(f["men"][i][k][1] for f in frames)


def measure(path):
    doc = json.load(open(path, encoding="utf-8"))
    fr = doc["frames"]
    order = doc["order"]
    fps = doc.get("fps", 30)
    out = {"order": order, "frames": len(fr), "secs": len(fr) / fps, "men": []}
    for i in range(2):
        low = {k: lowest(fr, i, k) for k in ("lb", "rb")}
        starts = [j for j, f in enumerate(fr) if f["men"][i]["start"]] + [len(fr)]
        steps, waits = [], []
        for a, b in zip(starts, starts[1:]):
            m0 = fr[a]["men"][i]
            seg = {"t": fr[a]["t"], "kind": m0["kind"], "clip": m0["clip"], "a": a, "b": b}
            trav = {}
            for k in ("lb", "rb"):
                s = 0.0
                for j in range(a + 1, b):
                    if all(j - r >= 0 and fr[j - r]["men"][i][k][1] - low[k] < PLANT_M for r in range(DOWN_RUN)):
                        s += flat(fr[j - 1]["men"][i][k], fr[j]["men"][i][k])
                trav[k] = s * 1000.0
            seg["slide_mm"] = max(trav.values())
            seg["both_mm"] = trav
            cross = 0
            for j in range(a, b):
                m = fr[j]["men"][i]
                yaw = m["yaw"]
                lft = (math.cos(yaw), -math.sin(yaw))
                d = (m["lb"][0] - m["rb"][0], m["lb"][2] - m["rb"][2])
                if d[0] * lft[0] + d[1] * lft[1] < 0.0:
                    cross += 1
            seg["cross"] = cross
            y0, y1 = fr[a]["men"][i]["yaw"], fr[b - 1]["men"][i]["yaw"]
            seg["turn"] = abs(math.degrees(math.atan2(math.sin(y1 - y0), math.cos(y1 - y0))))
            seg["hips_m"] = flat(fr[a]["men"][i]["hips"], fr[b - 1]["men"][i]["hips"])
            (steps if m0["kind"] == "step" else waits).append(seg)
        worst = max(steps, key=lambda s: s["slide_mm"]) if steps else None
        out["men"].append({
            "steps": len(steps),
            "steps_10s": len(steps) / out["secs"] * 10.0,
            "slide_worst_mm": worst["slide_mm"] if worst else 0.0, "slide_worst_t": worst["t"] if worst else 0.0,
            "slide_over": sum(1 for s in steps if s["slide_mm"] > SLIDE_BAR_MM) / max(1, len(steps)),
            "slide_median_mm": sorted(s["slide_mm"] for s in steps)[len(steps) // 2] if steps else 0.0,
            "cross_steps": sum(1 for s in steps if s["cross"] > 0),
            "turn_over": sum(1 for s in steps if s["turn"] > TURN_BAR), "turn_max": max([s["turn"] for s in steps] or [0.0]),
            "step_hw": (sum(s["hips_m"] for s in steps) / max(1, len(steps))) / HEAD_W,
            "wait_slide_worst_mm": max([w["slide_mm"] for w in waits] or [0.0]),
            "wait_slide_worst_t": max(waits, key=lambda w: w["slide_mm"])["t"] if waits else 0.0,
            "wait_turn_max": max([w["turn"] for w in waits] or [0.0]),
            "bad": [(round(s["t"], 2), s["clip"], round(s["slide_mm"], 1), s["cross"], round(s["turn"], 1)) for s in steps
                    if s["slide_mm"] > SLIDE_BAR_MM or s["cross"] or s["turn"] > TURN_BAR] +
                   [(round(w["t"], 2), w["clip"], round(w["slide_mm"], 1), w["cross"], round(w["turn"], 1)) for w in waits
                    if w["slide_mm"] > SLIDE_BAR_MM or w["cross"] or w["turn"] > TURN_BAR],
        })
    lo, hi = BANDS.get(order, (1.6, 1.9))
    dist, inband, overlap, offface, still = [], 0, [], [0, 0], 0
    for j, f in enumerate(fr):
        a, b = f["men"]
        d = flat(a["root"], b["root"])
        dist.append(d)
        inband += lo <= d <= hi
        if flat(a["hips"], b["hips"]) < OVERLAP_M or flat(a["head"], b["head"]) < HEAD_M:
            overlap.append(f["t"])
        for i, (m, o) in enumerate(((a, b), (b, a))):
            want = math.atan2(o["root"][0] - m["root"][0], o["root"][2] - m["root"][2])
            if abs(math.degrees(math.atan2(math.sin(want - m["yaw"]), math.cos(want - m["yaw"])))) > FACE_DEG:
                offface[i] += 1
        if j > 0:
            moving = False
            for i in range(2):
                m, p = f["men"][i], fr[j - 1]["men"][i]
                if m["kind"] == "step" or flat(m["lb"], p["lb"]) * fps > MOVE_MPS or flat(m["rb"], p["rb"]) * fps > MOVE_MPS:
                    moving = True
            still += not moving
    out.update({"dist_min": min(dist), "dist_max": max(dist), "dist_mean": sum(dist) / len(dist),
                "in_band": inband / len(fr), "band": [lo, hi], "overlap_frames": len(overlap),
                "overlap_first_t": overlap[0] if overlap else None,
                "off_face": [o / len(fr) for o in offface], "both_still": still / max(1, len(fr) - 1),
                "events": doc.get("events", [])})
    return out


def sheet(frames_dir, out, t0, t1, every, cols=5, tile_w=384, fps=30, crop=None):
    """a contact sheet: one tile every `every` frames from t0 to t1 s, the film time in the tile's top-left corner;
    crop (x, y, w, h) = a part of each picture (the feet, for the dense strips)"""
    from PIL import Image, ImageDraw
    import os
    tiles = []
    for k in range(int(round(t0 * fps)), int(round(t1 * fps)) + 1, every):
        p = os.path.join(frames_dir, "f_%04d.jpg" % k)
        if not os.path.exists(p):
            break
        im = Image.open(p).convert("RGB")
        if crop:
            im = im.crop((crop[0], crop[1], crop[0] + crop[2], crop[1] + crop[3]))
        im = im.resize((tile_w, int(im.height * tile_w / im.width)), Image.LANCZOS)
        d = ImageDraw.Draw(im)
        d.rectangle((0, 0, 58, 14), fill=(0, 0, 0))
        d.text((3, 2), "%.2f" % (k / fps), fill=(255, 230, 0))
        tiles.append(im)
    if not tiles:
        print("SHEET %s: no frames" % out)
        return
    th = tiles[0].height
    rows = (len(tiles) + cols - 1) // cols
    big = Image.new("RGB", (cols * tile_w, rows * th), (0, 0, 0))
    for i, im in enumerate(tiles):
        big.paste(im, ((i % cols) * tile_w, (i // cols) * th))
    q = 85
    while True:
        big.save(out, quality=q)
        if os.path.getsize(out) < 300_000 or q <= 40:
            break
        q -= 10
    print("SHEET %s tiles=%d %d KB" % (out, len(tiles), os.path.getsize(out) // 1024))


def main():
    if len(sys.argv) > 1 and sys.argv[1] == "sheet":
        a = sys.argv[2:]
        sheet(a[0], a[1], float(a[2]), float(a[3]), int(a[4]), int(a[5]) if len(a) > 5 else 5, int(a[6]) if len(a) > 6 else 384, 30,
              [int(v) for v in a[7].split(",")] if len(a) > 7 else None)
        return
    for p in sys.argv[1:]:
        r = measure(p)
        print("RINGMOVE1_MEASURE order=%s secs=%.1f dist %.2f..%.2f mean %.2f in_band(%.2f-%.2f)=%.0f%% overlap_frames=%d off_face A=%.0f%% B=%.0f%% both_still=%.0f%%" % (
            r["order"], r["secs"], r["dist_min"], r["dist_max"], r["dist_mean"], r["band"][0], r["band"][1], 100 * r["in_band"],
            r["overlap_frames"], 100 * r["off_face"][0], 100 * r["off_face"][1], 100 * r["both_still"]))
        for i, m in enumerate(r["men"]):
            print("  %s steps=%d (%.1f a 10 s) slide worst=%.1fmm at %.2fs median=%.1f over12=%.0f%% crossed=%d turn>15=%d (max %.1f) step=%.2f hw | waits: slide worst %.1fmm at %.2fs turn max %.1f" % (
                "AB"[i], m["steps"], m["steps_10s"], m["slide_worst_mm"], m["slide_worst_t"], m["slide_median_mm"], 100 * m["slide_over"],
                m["cross_steps"], m["turn_over"], m["turn_max"], m["step_hw"], m["wait_slide_worst_mm"], m["wait_slide_worst_t"], m["wait_turn_max"]))
            for b in m["bad"][:12]:
                print("    BAD t=%.2f %s slide=%.1fmm crossed_frames=%d turn=%.1f" % b)
        if r["events"]:
            print("  events:", r["events"])


if __name__ == "__main__":
    main()
