"""GROUNDVIEW1 (S601) - the escape tree as data, from GrappleMap's own edges.

Owner: "break down the escapes and moves and make it so there is some sequence of right moves to revers or escape and
others with worst results". Every position gets a standing for the MAN ON THE BOTTOM (0 = submitted .. 9 = he is on top),
read from the map's tags; every recorded move out of a position is then RIGHT (standing up 1+), HALF (same) or WRONG (down).
The tool finds start positions that offer all three at every step for DEPTH steps and writes the best tree as JSON.

    python tools/groundview1_tree.py [--start side_control|mount|back] [--depth 3] [--out docs/groundview1/tree.json]
    python tools/groundview1_tree.py --picked     # the hand-checked tree the page shows (PICK below)

No game file reads this yet: it is the look proof's data (ops/research/TASK_GROUNDVIEW1.md).
"""
import argparse
import collections
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GRAPH = os.path.join(ROOT, "assets", "grapplemap", "graph.json")

# Standing of the bottom man, the first rule that matches wins (tags are GrappleMap's own).
# 0 a finish on him .. 4 pinned .. 5 half guard .. 6 guard .. 7 a scramble / turtle on his terms .. 8 standing .. 9 on top.
SUBS = ("rear_naked_choke", "armbar", "triangle", "kimura", "guillotine", "arm_triangle", "darce", "omoplata",
        "neck_crank", "arm_choke", "monoplata", "kneebar", "heel_hook", "americana", "ezekiel")
RULES = (
    (0, SUBS),
    (1, ("back", "seatbelt", "fetal")),
    (2, ("mount",)),
    (3, ("knee_on_belly", "north_south")),
    (4, ("side_control", "judo_side", "twister_side", "top_on_side")),
    (5, ("turtle", "quarter_guard")),
    (6, ("half_guard", "lockdown", "deep_half")),
    (7, ("full_guard", "closed_guard", "butterfly", "rubber_guard", "bottom_seated", "open_guard")),
    (8, ("standing", "single_leg_takedown", "collar_tie", "staredown")),
)
BOTTOM_ATTACKS = {"full_guard", "closed_guard", "rubber_guard", "half_guard", "butterfly", "triangle", "omoplata",
                  "bottom_seated", "lockdown"}
TOP_PINS = {"mount", "side_control", "back", "seatbelt", "knee_on_belly", "north_south", "judo_side"}
NAMES = {0: "caught in a submission", 1: "back taken", 2: "mounted", 3: "knee on belly", 4: "pinned in side control",
         5: "turtle", 6: "half guard", 7: "guard", 8: "back on his feet"}


def _title(x):
    t = x.get("title") or ""
    if isinstance(t, list):
        t = " ".join(t)
    t = t.replace("\n", " ")
    for cut in (" todo:", " note:", " no clue"):
        if cut in t:
            t = t[: t.index(cut)]
    return t.strip()


def standing(pos):
    """The bottom man's standing in a position, or None when the tags do not say."""
    if pos is None:
        return None
    tags = set(pos.get("tags") or [])
    if tags & set(SUBS) and tags & BOTTOM_ATTACKS and not tags & TOP_PINS:
        return 7  # his own attack from the guard, not a hold on him
    for score, keys in RULES:
        if tags & set(keys):
            return score
    return None


def load():
    with open(GRAPH, encoding="utf-8") as fh:
        g = json.load(fh)
    pos = {p["id"]: p for p in g["positions"]}
    out = collections.defaultdict(list)
    for t in g["transitions"]:
        name = _title(t)
        if t["from"] is None or t["to"] is None or name in ("", "...", "new"):
            continue
        out[t["from"]].append({"id": t["id"], "to": t["to"], "title": name, "frames": t["frames"], "reverse": False})
        if t.get("bidirectional"):
            out[t["to"]].append({"id": t["id"], "to": t["from"], "title": name, "frames": t["frames"], "reverse": True})
    return pos, out


def choices(pid, pos, out):
    """The recorded moves out of a position, sorted into right / half / wrong for the bottom man."""
    here = standing(pos.get(pid))
    kinds = {"right": [], "half": [], "wrong": []}
    if here is None:
        return kinds
    for e in out.get(pid, []):
        there = standing(pos.get(e["to"]))
        if there is None:
            continue
        kind = "right" if there > here else ("wrong" if there < here else "half")
        kinds[kind].append(dict(e, standing=there))
    kinds["right"].sort(key=lambda e: (-e["standing"], -e["frames"]))
    kinds["wrong"].sort(key=lambda e: (e["standing"], -e["frames"]))
    kinds["half"].sort(key=lambda e: -e["frames"])
    return kinds


def build(pid, depth, pos, out, seen=()):
    """A node: the position and one card per kind; only the RIGHT card goes a step deeper."""
    node = {"position": pid, "title": _title(pos[pid]), "standing": standing(pos[pid]),
            "reads": NAMES.get(standing(pos[pid]), "on top"), "cards": []}
    if depth == 0:
        return node
    kinds = choices(pid, pos, out)
    for kind in ("right", "half", "wrong"):
        pick = next((e for e in kinds[kind] if e["to"] not in seen and e["to"] != pid), None)
        if pick is None:
            continue
        card = {"kind": kind, "move": pick["id"], "reverse": pick["reverse"], "title": pick["title"],
                "to": pick["to"], "to_title": _title(pos[pick["to"]]), "to_standing": pick["standing"],
                "to_reads": NAMES.get(pick["standing"], "on top")}
        if kind == "right":
            card["next"] = build(pick["to"], depth - 1, pos, out, seen + (pid,))
        node["cards"].append(card)
    return node


def family_tree(level, depth, pos, out, used=()):
    """The same tree on FAMILIES: every position of one standing is one place; a card is the longest recording
    (most keyframes = the most complete take) from any position of the place to a better / same / worse place."""
    node = {"standing": level, "reads": NAMES.get(level, "on top"), "cards": [],
            "positions": sum(1 for p in pos.values() if standing(p) == level)}
    if depth == 0 or level >= 8:
        return node
    best = {}
    for pid, p in pos.items():
        if standing(p) != level:
            continue
        kinds = choices(pid, pos, out)
        for kind in kinds:
            for e in kinds[kind]:
                if e["id"] in used:
                    continue
                key = (kind, e["standing"])
                if key not in best or e["frames"] > best[key][1]["frames"]:
                    best[key] = (pid, e)
    for kind, pick_level in (("right", max), ("half", max), ("wrong", min)):
        levels = [k[1] for k in best if k[0] == kind]
        if not levels:
            continue
        # the right card is ONE step better where a recording exists (a sequence, not a jump); wrong = the worst
        target = min(levels) if kind == "right" else pick_level(levels)
        pid, e = best[(kind, target)]
        card = {"kind": kind, "move": e["id"], "reverse": e["reverse"], "title": e["title"], "frames": e["frames"],
                "from": pid, "from_title": _title(pos[pid]), "to": e["to"], "to_title": _title(pos[e["to"]]),
                "to_standing": target, "to_reads": NAMES.get(target, "on top")}
        if kind == "right":
            card["next"] = family_tree(target, depth - 1, pos, out, used + (e["id"],))
        node["cards"].append(card)
    return node


def complete(node):
    """How many steps down the right path offer all three kinds."""
    n = 0
    while node and len(node.get("cards", [])) == 3:
        n += 1
        node = next(c for c in node["cards"] if c["kind"] == "right").get("next")
    return n


def right_path_len(node):
    n = 0
    while node:
        right = next((c for c in node.get("cards", []) if c["kind"] == "right"), None)
        if right is None:
            break
        n += 1
        node = right.get("next")
    return n


# ---- S601 the hand-checked tree (--picked): every card a real recording, the RIGHT path joined position to position ----
# Read by hand from the cards' titles and frames (the family tree above sorts by tags and cannot tell who moves, and
# scores a sweep's landing as if the bottom man were still under). A card of two recordings plays them back to back.
PICK = [
    {"at": 99, "reads": "pinned in side control", "top": {"move": [2084], "title": "steps over to mount", "beats": 3,
                                                        "window": [1, 2], "feint": False, "lands": "mounted"},
     "cards": [
         {"kind": "right", "moves": [989], "who": "bottom", "says": "frame, hip out", "attrs": ["flexibility", "technique"]},
         {"kind": "half", "moves": [1197], "who": "bottom", "says": "frame with both arms", "attrs": ["strength"]},
         {"kind": "wrong", "moves": [866, 860], "who": "bottom, then top", "says": "turns away - he takes the back",
          "attrs": ["fight_iq"], "door": "rear naked choke"}]},
    {"at": 62, "reads": "recovering guard", "top": {"move": [816], "title": "x-pass", "beats": 2, "window": [1, 2],
                                                  "feint": True, "lands": "knee on belly"},
     "cards": [
         {"kind": "right", "moves": [990], "who": "bottom", "says": "knee in, close the guard", "attrs": ["flexibility", "technique"]},
         {"kind": "half", "moves": [1717], "who": "top", "says": "he pins knee and hip: half guard", "attrs": ["strength"]},
         {"kind": "wrong", "moves": [1401, 816], "who": "top", "says": "stays flat - he stands and x-passes",
          "attrs": ["cardio"], "door": "knee on belly, then the arm"}]},
    {"at": 265, "reads": "closed guard", "top": {"move": [718], "title": "stands to break the guard", "beats": 1,
                                                "window": [1], "feint": False, "lands": "guard broken"},
     "cards": [
         {"kind": "right", "moves": [695, 736], "who": "bottom", "says": "hip bump sweep - he is on top",
          "attrs": ["strength", "explosiveness"], "reversal": True},
         {"kind": "half", "moves": [1539], "who": "bottom", "says": "fakes the pendulum, pins a shoulder", "attrs": ["technique"]},
         {"kind": "wrong", "moves": [718, 1191], "who": "top", "says": "lets him posture - guard broken",
          "attrs": ["strength"], "door": "the pass"}]},
]
# FIRST NUMBERS (a look proof, to be probed): each card's three likeliest results, better / same / worse, in points.
BASE = {"right": (55, 30, 15), "half": (15, 70, 15), "wrong": (5, 25, 70)}
ATTR_PTS = 0.30         # points of "better" per attribute point over 50 (0-100 scale), taken from "worse"
READ_PTS = 8            # the defender's read: + better per beat the top man's attack takes over 1, inside the window
FEINT_BASE, FEINT_IQ, FEINT_BEAT = 30, 0.6, 12   # % to tell a feint: base + per fight-IQ point over 50 + per beat over 1
PAYS = {1: "loses a little ground", 2: "a position", 3: "a submission door"}   # what his attack wins when it lands
TIRED_PTS = 15          # a man with his stamina gone loses this much "better" on every card
# Three bottom men side by side (NoGi stats 0-100; technique / fight_iq from the fighter sheet's 1-10 x 10).
MEN = {
    "strong": {"strength": 78, "flexibility": 45, "technique": 55, "explosiveness": 68, "cardio": 60, "fight_iq": 50,
               "stamina_left": 1.0, "weight_gap_kg": 0},
    "flexible": {"strength": 48, "flexibility": 82, "technique": 65, "explosiveness": 55, "cardio": 60, "fight_iq": 55,
                 "stamina_left": 1.0, "weight_gap_kg": 0},
    "tired": {"strength": 60, "flexibility": 60, "technique": 60, "explosiveness": 55, "cardio": 40, "fight_iq": 50,
              "stamina_left": 0.2, "weight_gap_kg": 0},
}


def odds(card, man, top):
    better, same, worse = BASE[card["kind"]]
    pts = sum(man[a] - 50 for a in card["attrs"]) / len(card["attrs"]) * ATTR_PTS
    if "strength" in card["attrs"]:
        pts -= man["weight_gap_kg"] * 0.8   # strength v his weight: each kg he has on you
    if card["kind"] != "wrong" and top["beats"] > 1:
        pts += READ_PTS * (top["beats"] - 1)
    if man["stamina_left"] < 0.4:
        pts -= TIRED_PTS
    better = max(3.0, min(90.0, better + pts))
    worse = max(3.0, worse - pts)
    tot = better + same + worse
    return [round(100 * better / tot), round(100 * same / tot), 100 - round(100 * better / tot) - round(100 * same / tot)]


def picked():
    g = json.load(open(GRAPH, encoding="utf-8"))
    tr = {t["id"]: t for t in g["transitions"]}
    pos = {p["id"]: p for p in g["positions"]}
    steps = []
    for node in PICK:
        top = dict(node["top"])
        top["read_bonus"] = READ_PTS * (top["beats"] - 1)
        top["pays"] = PAYS[top["beats"]]
        top["recording"] = [{"id": m, "title": _title(tr[m])} for m in top["move"]]
        top["tell_feint"] = {k: round(FEINT_BASE + FEINT_IQ * (v["fight_iq"] - 50) + FEINT_BEAT * (top["beats"] - 1))
                             for k, v in MEN.items()}
        cards = []
        for c in node["cards"]:
            first, last = tr[c["moves"][0]], tr[c["moves"][-1]]
            for a, b in zip(c["moves"], c["moves"][1:]):
                assert tr[a]["to"] == tr[b]["from"], ("not joined", a, b)
            assert first["from"] == node["at"], ("card does not start here", c["moves"], node["at"])
            land = last["to"]
            cards.append(dict(c, titles=[_title(tr[m]) for m in c["moves"]], start=node["at"], land=land,
                              land_title=_title(pos[land]) if land is not None else "",
                              land_standing=standing(pos.get(land)), film="card_" + "_".join(map(str, c["moves"])),
                              odds={k: odds(c, v, top) for k, v in MEN.items()}))
        steps.append({"at": node["at"], "title": _title(pos[node["at"]]), "reads": node["reads"], "top": top,
                      "cards": cards})
    for a, b in zip(steps, steps[1:]):   # the RIGHT card lands where the next step starts: no hidden link
        right = next(c for c in a["cards"] if c["kind"] == "right")
        assert right["land"] == b["at"], ("right path broken", right["moves"], b["at"])
    return {"_doc": "GROUNDVIEW1 escape tree, hand-checked (S601): moves = GrappleMap transition ids, played in order; "
                    "odds = [better, same, worse] % per bottom man - FIRST NUMBERS, to be probed",
            "rules": {"base": BASE, "attr_pts": ATTR_PTS, "read_pts_per_beat": READ_PTS, "feint": [FEINT_BASE, FEINT_IQ, FEINT_BEAT],
                      "pays": PAYS, "tired_pts": TIRED_PTS, "half_cap": 2,
                      "escape": "two RIGHT results in a row", "reversal": "three", "wrong": "opens his submission door: the tree ends"},
            "men": MEN, "steps": steps}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--start", default="side_control")
    ap.add_argument("--depth", type=int, default=3)
    ap.add_argument("--out", default=os.path.join(ROOT, "docs", "groundview1", "tree.json"))
    ap.add_argument("--families", action="store_true", help="one place per standing, not per GrappleMap position")
    ap.add_argument("--picked", action="store_true", help="the hand-checked tree (PICK) with its odds -> docs/groundview1/tree.json")
    a = ap.parse_args()
    if a.picked:
        tree = picked()
        with open(a.out, "w", encoding="utf-8") as fh:
            json.dump(tree, fh, indent=1)
        for s in tree["steps"]:
            print("[%s] %d '%s' - top: %s (%d beats%s)" % (s["reads"], s["at"], s["title"], s["top"]["title"], s["top"]["beats"],
                                                       ", feint" if s["top"]["feint"] else ""))
            for c in s["cards"]:
                print("  %-5s %s %s -> %s  %s" % (c["kind"].upper(), "+".join(map(str, c["moves"])), " / ".join(c["titles"]),
                                                 c["land_title"], c["odds"]))
        print("GROUNDVIEW1_TREE picked wrote", a.out)
        return 0
    pos, out = load()
    scored = sum(1 for p in pos.values() if standing(p) is not None)
    if a.families:
        level = {"side_control": 4, "mount": 2, "back": 1, "turtle": 5, "half_guard": 6}.get(a.start, 4)
        tree = family_tree(level, a.depth, pos, out)
        os.makedirs(os.path.dirname(a.out), exist_ok=True)
        with open(a.out, "w", encoding="utf-8") as fh:
            json.dump({"_doc": "GROUNDVIEW1 escape tree on position families; move = GrappleMap transition id",
                       "start": a.start, "depth": a.depth, "tree": tree}, fh, indent=1)

        def fshow(node, ind=""):
            print("%s[%s] (%d positions)" % (ind, node["reads"], node["positions"]))
            for c in node.get("cards", []):
                print("%s  %-5s move %d '%s' (%d keys) -> %s" % (ind, c["kind"].upper(), c["move"], c["title"][:40],
                                                                c["frames"], c["to_reads"]))
                if "next" in c:
                    fshow(c["next"], ind + "      ")
        fshow(tree)
        print("GROUNDVIEW1_TREE families steps_with_all_three=%d wrote %s" % (complete(tree), a.out))
        return 0
    starts = [p["id"] for p in pos.values() if a.start in (p.get("tags") or [])]
    trees = [build(s, a.depth, pos, out) for s in starts]
    trees.sort(key=lambda t: (-complete(t), -right_path_len(t), -len(t["cards"])))
    print("GROUNDVIEW1_TREE positions=%d scored=%d starts(%s)=%d" % (len(pos), scored, a.start, len(starts)))
    for t in trees[:5]:
        print("  start %d '%s': steps with all three kinds %d, right path %d" % (
            t["position"], t["title"], complete(t), right_path_len(t)))
    if not trees:
        print("GROUNDVIEW1_TREE FAILED: no start position tagged", a.start)
        return 1
    best = trees[0]
    os.makedirs(os.path.dirname(a.out), exist_ok=True)
    with open(a.out, "w", encoding="utf-8") as fh:
        json.dump({"_doc": "GROUNDVIEW1 escape tree; every card is a GrappleMap recording (move = transition id)",
                   "start_tag": a.start, "depth": a.depth, "tree": best}, fh, indent=1)

    def show(node, ind=""):
        print("%s[%s] %s" % (ind, node["reads"], node["title"]))
        for c in node.get("cards", []):
            print("%s  %-5s move %d '%s' -> %s (%s)" % (ind, c["kind"].upper(), c["move"], c["title"], c["to_reads"],
                                                     c["to_title"]))
            if "next" in c:
                show(c["next"], ind + "      ")
    show(best)
    print("GROUNDVIEW1_TREE wrote", a.out)
    return 0


if __name__ == "__main__":
    sys.exit(main())
