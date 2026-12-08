"""GROUNDFIX7 (S603, ops/research/TASK_GROUNDFIX7.md) step 3 - the MOVES' own keys, for the moves whose ends are authored positions.

Nothing enters the game: this drives GROUNDFIX1/2/5/6's tools (`tools/groundfix1_author.py` writes the authored copies,
`tools/groundfix1_check.gd` measures them pure) and writes `assets/grapplemap/authored/<move id>.json` ONLY for a move whose own
measurement passes the bars (torso <= 3 cm, parked <= 2 cm, pop <= 3 cm). A move that does not pass within the passes allowed is
left exactly as it was (GROUNDFIX5's 989.json / GROUNDFIX2's 1359.json are never written over: a passer is the only thing that
files). Every move is traced and measured WITH the authored positions at its ends laid on (positions first, then the move's own
keys - never interleaved), and its keys are suggested on top of whatever authored keys it already has.

Usage (all paths relative to the worktree root):
  python tools/groundfix7_moves.py sweep <posonly.json> [--passes 3] [--ids a,b] [--limit N]   # the move sweep
  python tools/groundfix7_moves.py sheets [--n 10] [--seed 7] [--head-n 5]                     # the look check: top + side sheets
  python tools/groundfix7_moves.py headneeded [--ids a,b]  # the filed passers with Head keys, re-measured with them stripped
"""
from __future__ import annotations

import glob
import json
import os
import random
import sys
import time

import groundfix1_author as aut
import groundfix6_sweep as g6
import groundfix7_sweep as g7

ROOT = g6.ROOT
GODOT = g6.GODOT
WORK = g7.WORK
AUTH = g6.AUTH
CHECK = g6.CHECK
DOCS = "docs/groundfix7"
work, repo, measure, passes, brief, opts = g7.work, g7.repo, g7.measure, g7.passes, g7.brief, g7.opt
suggest, author, stage, doc_path = g7.suggest, g7.author, g7.stage, g7.doc_path
_DB = []


def db() -> list:
    if not _DB:
        _DB.append(aut.load_db())
    return _DB[0]


def authored(mid: int) -> str:
    p = repo(AUTH, "%d.json" % mid)
    return p if os.path.exists(p) else ""


def first_spec(mid: int, t: dict) -> dict:
    """The move's spec: the authored positions at its ends, on top of any authored keys it already has (GROUNDFIX5's 989.json)."""
    spec = {"id": mid, "note": "GROUNDFIX7: the authored positions at this move's ends + the move's own keys", "keys": [], "insert": []}
    for key, pid in (("start_pos", t.get("from")), ("end_pos", t.get("to"))):
        if pid is None:
            continue
        p = repo(AUTH, "pos_%d.json" % int(pid))
        if os.path.exists(p):
            spec[key] = os.path.relpath(p, ROOT).replace("\\", "/")
    have = authored(mid)
    if have:   # GROUNDFIX5 / GROUNDFIX2 wrote this move's keys: they are the base, and the file is only written over on a pass
        doc = json.load(open(have, encoding="utf-8"))
        spec["keys"] = doc.get("keys", [])
        spec["insert"] = doc.get("insert", [])
        spec["note"] += " (base: %s)" % os.path.basename(have)
    return spec


def one_move(mid: int, t: dict, passes_allowed: int, log: str) -> dict:
    """trace -> suggest -> author -> measure, at most `passes_allowed` times; the repo file is written only on a pass."""
    row_out = {"id": mid, "from": t.get("from"), "to": t.get("to"), "authored_before": bool(authored(mid)),
               "steps": [], "passes": 0, "pass": False}
    spec = first_spec(mid, t)
    keys = work("keys", "move_%d_base.json" % mid)
    json.dump(spec, open(keys, "w", encoding="utf-8"), indent=1)
    cur = work("staged", "move_%d_base.json" % mid)   # the positions at the ends (+ any authored keys already there), no new ones
    author(stage(keys, cur), log)
    for k in range(passes_allowed):
        trace = work("trace", "move_%d_p%d.txt" % (mid, k))
        row = measure(mid, cur, trace, trace=True)
        row_out["steps"].append({"pass": k, "state": os.path.basename(cur) if cur else "map",
                                 "parked": row.get("limb_park_m"), "torso": row.get("torso_in_m"), "pop": row.get("pop_m"),
                                 "at": row.get("limb_park_at"), "pass": passes(row)})
        row_out["passes"] = k + 1
        row_out["final"] = brief(row)
        row_out["length_s"] = row.get("length_s")
        row_out["key_times"] = row.get("key_times")
        row_out["limbs"] = row.get("park_cm_by_limb")
        if passes(row):
            row_out["pass"] = True
            row_out["keys"] = len(json.load(open(keys, encoding="utf-8"))["keys"])
            row_out["head_keys"] = sum(1 for x in json.load(open(keys, encoding="utf-8"))["keys"] if x["joint"] == "Head")
            if cur != authored(mid):   # only a state this sweep authored is filed: the earlier files are left as they were
                print(author(stage(keys, repo(AUTH, "%d.json" % mid)), log), flush=True)
                row_out["file"] = os.path.relpath(repo(AUTH, "%d.json" % mid), ROOT).replace("\\", "/")
            return row_out
        new_keys = work("keys", "move_%d_p%d.json" % (mid, k))
        uend = len(db()[mid]["frames"]) - 1
        said = suggest(trace, keys, new_keys, False, log, uend)
        if not said.startswith("GROUNDFIX2_SUGGEST"):
            row_out["error"] = said or "the suggester said nothing"
            return row_out
        keys = new_keys
        staged = work("staged", "move_%d.json" % mid)
        author(stage(keys, staged), log)
        cur = staged
    return row_out


def cmd_sweep(argv: list) -> int:
    posonly = json.load(open(argv[0], encoding="utf-8"))
    passes_allowed = int(opts(argv, "--passes", "3"))
    only = [int(x) for x in opts(argv, "--ids", "").replace(" ", "").split(",") if x.strip()]
    limit = int(opts(argv, "--limit", "0"))
    g = {int(x["id"]): x for x in g6.graph()["transitions"]}
    ids = sorted(only) if only else sorted(int(k) for k, r in posonly["rows"].items()
                                           if r.get("source") == "authored" and not r.get("pass"))
    if limit:
        ids = ids[:limit]
    out_path = doc_path("moves.json")
    doc = json.load(open(out_path, encoding="utf-8")) if os.path.exists(out_path) else {}
    doc.update({"passes_allowed": passes_allowed, "note": "the moves whose ends are authored positions and which still failed "
                "on the positions alone; each traced and measured with those positions laid on", "ids": ids, "rows": doc.get("rows", {})})
    t_all = time.time()
    for n, mid in enumerate(ids):
        if str(mid) in doc["rows"]:
            continue
        t = g.get(mid, {})
        log = work("log", "move_%d.log" % mid)
        t0 = time.time()
        row = one_move(mid, t, passes_allowed, log)
        row["seconds"] = round(time.time() - t0, 1)
        doc["rows"][str(mid)] = row
        doc["passed"] = sum(1 for r in doc["rows"].values() if r.get("pass"))
        doc["filed"] = sum(1 for r in doc["rows"].values() if r.get("file"))
        doc["machine_minutes"] = round((time.time() - t_all) / 60.0, 1)
        json.dump(doc, open(out_path, "w", encoding="utf-8"), indent=1)
        print("GROUNDFIX7_MOVE %d/%d id=%d passes=%d %s (%s) %.0fs" % (n + 1, len(ids), mid, row["passes"],
              "PASS" if row["pass"] else "fail", row.get("final", ""), row["seconds"]), flush=True)
    secs = sorted(r["seconds"] for r in doc["rows"].values())
    print("GROUNDFIX7_MOVES %d moves, %d pass, %d filed, %.1f min, median %.0fs a move" % (len(ids), doc["passed"],
          doc["filed"], (time.time() - t_all) / 60.0, secs[len(secs) // 2] if secs else 0))
    return 0


def cmd_headneeded(argv: list) -> int:
    """The passers whose authored file carries a Head key, re-measured with those keys stripped: is the turn what carries them?"""
    sw = json.load(open(repo(DOCS, "sweep.json"), encoding="utf-8"))["rows"]
    only = [int(x) for x in opts(argv, "--ids", "").replace(" ", "").split(",") if x.strip()]
    ids = only or sorted(int(k) for k, r in sw.items() if r.get("pass") and any(
        x["joint"] == "Head" for x in json.load(open(repo(AUTH, "pos_%d.json" % int(k)), encoding="utf-8"))["keys"]))
    out = doc_path("head_needed.json")
    doc = json.load(open(out, encoding="utf-8")) if os.path.exists(out) else {"rows": {}}
    for pid in ids:
        if str(pid) in doc["rows"]:
            continue
        src = json.load(open(repo(AUTH, "pos_%d.json" % pid), encoding="utf-8"))
        spec = {"id": pid, "keys": [k for k in src["keys"] if k["joint"] != "Head"], "insert": src.get("insert", []),
                "start_pos": src.get("start_pos", ""), "end_pos": src.get("end_pos", ""), "note": "the control: the Head keys stripped"}
        keys = work("keys", "headneeded_%d.json" % pid)
        json.dump(spec, open(keys, "w", encoding="utf-8"), indent=1)
        staged = work("staged", "headneeded_%d.json" % pid)
        author(stage(keys, staged), work("log", "headneeded_%d.log" % pid))
        with_head = measure(pid, repo(AUTH, "pos_%d.json" % pid), work("log", "headneeded_%d_a.log" % pid))
        without = measure(pid, staged, work("log", "headneeded_%d_b.log" % pid))
        row = {"id": pid, "as_filed": brief(with_head), "head_stripped": brief(without), "filed_pass": passes(with_head),
               "stripped_pass": passes(without), "head_keys": sum(1 for k in src["keys"] if k["joint"] == "Head")}
        doc["rows"][str(pid)] = row
        json.dump(doc, open(out, "w", encoding="utf-8"), indent=1)
        print("GROUNDFIX7_HEADNEEDED pos %d: as filed %s | Head keys stripped %s | %d head keys" % (pid, row["as_filed"],
              row["head_stripped"], row["head_keys"]), flush=True)
    held = [r for r in doc["rows"].values() if r["filed_pass"] and not r["stripped_pass"]]
    print("GROUNDFIX7_HEADNEEDED %d of %d passers with a Head key need it (stripping it fails)" % (len(held), len(doc["rows"])))
    return 0


def cmd_sheets(argv: list) -> int:
    """Contact sheets (top + side) for N random passing MOVES (their middle frame) and N "new head / face" positions."""
    n, seed = int(opts(argv, "--n", "10")), int(opts(argv, "--seed", "7"))
    head_n = int(opts(argv, "--head-n", "5"))
    prev = json.load(open(repo("docs/groundfix6", "sweep.json"), encoding="utf-8"))["rows"]
    sw = json.load(open(repo(DOCS, "sweep.json"), encoding="utf-8"))["rows"]
    mv = json.load(open(repo(DOCS, "moves.json"), encoding="utf-8"))["rows"]
    new_head = sorted(int(k) for k, r in sw.items() if r.get("pass") and not prev.get(k, {}).get("pass")
                      and str(prev.get(k, {}).get("steps", [{}])[-1].get("at", "")).split(" ")[0] in ("head", "face", "neck"))
    picks = sorted(int(k) for k, r in mv.items() if r.get("file"))
    moves = random.Random(seed).sample(picks, min(n, len(picks)))
    heads = new_head[:head_n]
    print("GROUNDFIX7_SHEETS moves %s | new head/face positions %s" % (moves, heads))
    tiles = {"top": [], "side": []}
    for mid in moves:
        d = work("stills", "move_%d" % mid)
        ln = float(mv[str(mid)].get("length_s") or 1.0)
        g7.run([sys.executable, "tools/hidden_desktop.py", "run", "--timeout=600", GODOT, "--path", ROOT, "--windowed",
                "--resolution", "1280x720", "--audio-driver", "Dummy", "--script", CHECK, "--", "id=%d" % mid,
                "authored=" + repo(AUTH, "%d.json" % mid), "stills=%.2f" % max(0.05, ln * 0.5),
                "out=" + d.replace("\\", "/")], work("log", "stills_move_%d.log" % mid))
        for view in ("top", "side"):
            f = sorted(glob.glob(os.path.join(d, "%s_%d_*.jpg" % (view, mid))))
            if f:
                tiles[view].append(("move %d" % mid, f[0], brief(measure_row(mv[str(mid)]))))
        print("GROUNDFIX7_SHEET move %d: %d tiles" % (mid, sum(len(glob.glob(os.path.join(d, v + "*"))) for v in ("top", "side"))), flush=True)
    for pid in heads:
        d = work("stills", "pos_%d" % pid)
        g7.run([sys.executable, "tools/hidden_desktop.py", "run", "--timeout=600", GODOT, "--path", ROOT, "--windowed",
                "--resolution", "1280x720", "--audio-driver", "Dummy", "--script", CHECK, "--", "id=%d" % pid,
                "authored=" + repo(AUTH, "pos_%d.json" % pid), "stills=0.25", "out=" + d.replace("\\", "/")],
               work("log", "stills_pos_%d.log" % pid))
        for view in ("top", "side"):
            f = sorted(glob.glob(os.path.join(d, "%s_%d_*.jpg" % (view, pid))))
            if f:
                tiles[view].append(("pos %d" % pid, f[0], str(sw[str(pid)].get("final", "")).replace("-> PASS", "").strip()))
        print("GROUNDFIX7_SHEET pos %d: %d tiles" % (pid, sum(len(glob.glob(os.path.join(d, v + "*"))) for v in ("top", "side"))), flush=True)
    from PIL import Image, ImageDraw
    tw, th, rows, pad, head = 480, 270, 5, 6, 22
    for view in ("top", "side"):
        cols = max(2, (len(tiles[view]) + rows - 1) // rows)
        sheet = Image.new("RGB", (cols * (tw + pad) + pad, rows * (th + head + pad) + pad), (18, 18, 20))
        dr = ImageDraw.Draw(sheet)
        for i, (label, path, note) in enumerate(tiles[view]):
            im = Image.open(path).convert("RGB").resize((tw, th))
            x, y = pad + (i // rows) * (tw + pad), pad + (i % rows) * (th + head + pad)
            sheet.paste(im, (x, y))
            dr.text((x + 4, y + th + 4), "%s: %s" % (label, note), fill=(230, 230, 230))
        out = doc_path("sheet_%s.jpg" % view)
        sheet.save(out, quality=86)
        print("GROUNDFIX7_SHEET wrote %s (%d tiles: %s)" % (out, len(tiles[view]), ",".join(t[0] for t in tiles[view])))
    return 0


def measure_row(row: dict) -> dict:
    """A moves.json row as the check's own row ({pass, torso_in_m, ...}) so brief() reads it."""
    steps = row.get("steps", [{}])
    last = steps[-1] if steps else {}
    return {"limb_park_m": last.get("parked"), "torso_in_m": last.get("torso"), "pop_m": last.get("pop"),
            "limb_park_at": last.get("at"), "pass": bool(row.get("pass"))}


def main() -> int:
    a = sys.argv[1:]
    cmds = {"sweep": cmd_sweep, "sheets": cmd_sheets, "headneeded": cmd_headneeded}
    if not a or a[0] not in cmds:
        print(__doc__)
        return 2
    return cmds[a[0]](a[1:])


if __name__ == "__main__":
    sys.exit(main())
