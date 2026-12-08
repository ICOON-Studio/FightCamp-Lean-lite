"""GROUNDFIX7 (S603, ops/research/TASK_GROUNDFIX7.md) - the head / face lever unit-checked, the last POSITIONS swept with it.

Nothing enters the game: this drives the tools GROUNDFIX1/2/5/6 built (`tools/groundfix1_author.py` writes the authored copies,
`tools/groundfix1_check.gd` measures them pure) and writes `assets/grapplemap/authored/pos_<id>.json` ONLY for a position whose
own measurement passes the bars (torso <= 3 cm, parked <= 2 cm, pop <= 3 cm). A position that does not pass within the passes
allowed is left exactly as it was. One Godot job at a time, through `ops/Tools/godot_slot.py`; every run headless with
`--audio-driver Dummy`; the scratch (traces, keys, staged copies, logs, stills) lives under WORK, never in the repo.
GROUNDFIX6's own machinery is imported as a module (its work() root is moved to this round's scratch).

Usage (all paths relative to the worktree root):
  python tools/groundfix7_sweep.py head-unit <id> [<id> ...]     # step 1: the lever on N head/face positions, and the control
                                                                 # (the same suggestion with the Head keys stripped)
  python tools/groundfix7_sweep.py positions <fails.json> [--passes 5] [--ids a,b] [--limit N]   # step 2: the re-sweep
  python tools/groundfix7_sweep.py posonly <fails.json>          # the failing moves on their FINAL positions, no move keys
  python tools/groundfix7_sweep.py final195 [--posonly <json>] [--count <json>]   # step 4: the 195 in their final state
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
import time

import groundfix6_sweep as g6

ROOT = g6.ROOT
GODOT = g6.GODOT
WORK = os.environ.get("GROUNDFIX7_WORK", "E:/FightCamp/tmp/groundfix7")
AUTH = g6.AUTH
CHECK = g6.CHECK
DOCS = "docs/groundfix7"
g6.WORK = WORK           # this round's scratch (its traces / keys / staged copies / logs)
os.makedirs(WORK, exist_ok=True)


def run(cmd: list, log: str) -> tuple:
    """One Godot job (or one windowed render) through ops/Tools/godot_slot.py, as GROUNDFIX6's - under this round's ticket."""
    p = subprocess.run([sys.executable, "ops/Tools/godot_slot.py", "run", "--who", "groundfix7", "--"] + cmd,
                       cwd=ROOT, capture_output=True, text=True, errors="replace")
    text = p.stdout + p.stderr
    open(log, "w", encoding="utf-8").write(text)
    return p.returncode, text


g6.run = run             # g6.godot() calls the module global: every job is queued under groundfix7
work, repo, measure = g6.work, g6.repo, g6.measure
suggest, author, stage, passes, brief, row_of = g6.suggest, g6.author, g6.stage, g6.passes, g6.brief, g6.row_of
authored_path, base_keys_of, opt = g6.authored_path, g6.base_keys_of, g6.opt


def doc_path(name: str) -> str:
    p = repo(DOCS, name)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    return p


def starter(pid: int) -> str:
    """The base keys for a position: the authored copy already there, or an empty spec carrying the id the author reads."""
    keys = base_keys_of(pid)
    if keys:
        return keys
    keys = work("keys", "pos_%d_base.json" % pid)
    json.dump({"id": pid, "keys": [], "insert": [], "note": "the map's own recording (no authored copy yet)"},
              open(keys, "w", encoding="utf-8"), indent=1)
    return keys


def strip_head(keys_path: str, spec_out: str, staged_out: str) -> str:
    """The control: the same suggestion with its Head keys taken out (what the pair's separation alone does)."""
    spec = json.load(open(keys_path, encoding="utf-8"))
    spec["keys"] = [k for k in spec["keys"] if k["joint"] != "Head"]
    spec["out"] = staged_out
    json.dump(spec, open(spec_out, "w", encoding="utf-8"), indent=1)
    author(spec_out, work("log", "control_author.log"))
    return staged_out


def cmd_head_unit(argv: list) -> int:
    """Step 1's unit check: N head/face positions, one automated pass each, and the same pass with the Head keys removed."""
    ids = [int(x) for x in argv if not x.startswith("-")]
    rows = []
    t_all = time.time()
    for pid in ids:
        log = work("log", "unit_pos_%d.log" % pid)
        cur = authored_path(pid)
        trace = work("trace", "unit_pos_%d_p0.txt" % pid)
        t0 = time.time()
        before = measure(pid, cur, trace, trace=True)
        keys = starter(pid)
        new_keys = work("keys", "unit_pos_%d_p1.json" % pid)
        said = suggest(trace, keys, new_keys, True, log)
        spec = json.load(open(new_keys, encoding="utf-8"))
        heads = [k for k in spec["keys"] if k["joint"] == "Head"]
        staged = work("staged", "unit_pos_%d.json" % pid)
        author(stage(new_keys, staged), log)
        after = measure(pid, staged, work("log", "unit_pos_%d_after.log" % pid))
        nheads = sum(1 for k in json.load(open(staged, encoding="utf-8"))["keys"] if k["joint"] == "Head")
        ctl = strip_head(new_keys, work("keys", "unit_pos_%d_control.json" % pid),
                         work("staged", "unit_pos_%d_control.json" % pid))
        con = measure(pid, ctl, work("log", "unit_pos_%d_control.log" % pid))
        row = {"id": pid, "state_before": os.path.basename(cur) if cur else "map", "keys": len(json.load(open(staged, encoding="utf-8"))["keys"]),
               "head_keys": nheads, "before": brief(before), "after": brief(after), "control": brief(con),
               "before_at": before.get("limb_park_at"), "after_at": after.get("limb_park_at"),
               "before_limbs": before.get("park_cm_by_limb"), "after_limbs": after.get("park_cm_by_limb"),
               "control_at": con.get("limb_park_at"), "control_limbs": con.get("park_cm_by_limb"),
               "before_pass": passes(before), "after_pass": passes(after), "control_pass": passes(con),
               "seconds": round(time.time() - t0, 1), "said": said.splitlines()[0] if said else ""}
        rows.append(row)
        print("GROUNDFIX7_UNIT pos %d: before %s | after %s | control (no head keys) %s | %d keys, %d head, %.0fs"
              % (pid, row["before"], row["after"], row["control"], row["keys"], nheads, row["seconds"]), flush=True)
    doc = {"units": rows, "machine_minutes": round((time.time() - t_all) / 60.0, 1)}
    json.dump(doc, open(doc_path("head_unit.json"), "w", encoding="utf-8"), indent=1)
    helped = sum(1 for r in rows if r["after_pass"] and not r["before_pass"])
    print("GROUNDFIX7_HEAD_UNIT %d positions: %d pass after the lever (%d did not before); the control (no Head key) "
          "%d pass; %.1f min" % (len(rows), helped, sum(1 for r in rows if not r["before_pass"]),
          sum(1 for r in rows if r["control_pass"]), doc["machine_minutes"]))
    return 0


def cmd_positions(argv: list) -> int:
    """Step 2: the failing positions re-swept with the head / face lever in, up to --passes passes each."""
    fails = json.load(open(argv[0], encoding="utf-8"))
    passes_allowed = int(opt(argv, "--passes", "5"))
    only = [int(x) for x in opt(argv, "--ids", "").replace(" ", "").split(",") if x.strip()]
    limit = int(opt(argv, "--limit", "0"))
    pids = sorted(only or fails["positions"])
    if limit:
        pids = pids[:limit]
    out_path = doc_path("sweep.json")
    doc = json.load(open(out_path, encoding="utf-8")) if os.path.exists(out_path) else {}
    doc.update({"passes_allowed": passes_allowed, "round": "GROUNDFIX7", "positions": pids, "rows": doc.get("rows", {})})
    t_all = time.time()
    for n, pid in enumerate(pids):
        if str(pid) in doc["rows"]:
            continue
        log = work("log", "sweep_pos_%d.log" % pid)
        t0 = time.time()
        row = g6.one_position(pid, passes_allowed, log)
        row["seconds"] = round(time.time() - t0, 1)
        doc["rows"][str(pid)] = row
        doc["before_pass"] = sum(1 for r in doc["rows"].values() if r.get("steps") and r["steps"][0]["pass"])
        doc["after_pass"] = sum(1 for r in doc["rows"].values() if r.get("pass"))
        doc["machine_minutes"] = round((time.time() - t_all) / 60.0, 1)
        json.dump(doc, open(out_path, "w", encoding="utf-8"), indent=1)
        print("GROUNDFIX7_POS %d/%d id=%d passes=%d %s (%s) %.0fs" % (n + 1, len(pids), pid, row["passes"],
              "PASS" if row["pass"] else "fail", row.get("final", ""), row["seconds"]), flush=True)
    print("GROUNDFIX7_SWEEP positions %d, passing before %d, after %d, %.1f min" % (len(pids), doc.get("before_pass", 0),
          doc.get("after_pass", 0), (time.time() - t_all) / 60.0))
    return 0


def cmd_posonly(argv: list) -> int:
    """The failing moves re-measured with their FINAL authored positions at the ends and no move keys (GROUNDFIX6's step 3)."""
    fails = json.load(open(argv[0], encoding="utf-8"))
    g = {int(t["id"]): t for t in g6.graph()["transitions"]}
    out_path = doc_path("posonly.json")
    doc = json.load(open(out_path, encoding="utf-8")) if os.path.exists(out_path) else {"rows": {}}
    t_all = time.time()
    for n, mid in enumerate(fails["ids"]):
        if str(mid) in doc["rows"]:
            continue
        t = g.get(mid, {})
        sp, ep = int(t.get("from") or -1), int(t.get("to") or -1)
        sa, ea = (authored_path(sp) if sp >= 0 else ""), (authored_path(ep) if ep >= 0 else "")
        row = {"id": mid, "from": sp, "to": ep, "start_pos": bool(sa), "end_pos": bool(ea)}
        if not sa and not ea:   # no authored end: the copy would be the map's own recording, which the count already measured
            row.update({"pass": bool(fails["rows"][str(mid)]["pass"]), "source": "count",
                        "parked": fails["rows"][str(mid)]["parked"], "torso": fails["rows"][str(mid)]["torso"]})
            doc["rows"][str(mid)] = row
            continue
        spec = {"id": mid, "note": "GROUNDFIX7: the positions at this move's ends, no move keys", "keys": [], "insert": []}
        if sa:
            spec["start_pos"] = os.path.relpath(sa, ROOT).replace("\\", "/")
        if ea:
            spec["end_pos"] = os.path.relpath(ea, ROOT).replace("\\", "/")
        keys = work("posonly", "%d.json" % mid)
        json.dump(spec, open(keys, "w", encoding="utf-8"), indent=1)
        staged = work("posonly", "%d_authored.json" % mid)
        author(stage(keys, staged), work("log", "posonly_%d.log" % mid))
        r = measure(mid, staged, work("log", "posonly_%d_measure.log" % mid))
        row.update({"pass": passes(r), "source": "authored", "parked": r.get("limb_park_m"), "torso": r.get("torso_in_m"),
                    "pop": r.get("pop_m"), "at": r.get("limb_park_at"), "length_s": r.get("length_s"),
                    "limbs": r.get("park_cm_by_limb")})
        doc["rows"][str(mid)] = row
        json.dump(doc, open(out_path, "w", encoding="utf-8"), indent=1)
        print("GROUNDFIX7_POSONLY %d/%d id=%d %s" % (n + 1, len(fails["ids"]), mid, brief(r)), flush=True)
    au = [r for r in doc["rows"].values() if r.get("source") == "authored"]
    co = [r for r in doc["rows"].values() if r.get("source") == "count"]
    ok, okc = sum(1 for r in au if r["pass"]), sum(1 for r in co if r["pass"])
    doc["summary"] = {"moves": len(doc["rows"]), "on_an_authored_copy": len(au), "pass_on_positions_alone": ok,
                      "no_authored_end": len(co), "pass_among_those": okc, "machine_minutes": round((time.time() - t_all) / 60.0, 1)}
    json.dump(doc, open(out_path, "w", encoding="utf-8"), indent=1)
    print("GROUNDFIX7_POSONLY %d of %d moves pass on their positions alone: %d of the %d whose ends are authored positions, "
          "%d of the %d whose ends are not" % (ok + okc, len(doc["rows"]), ok, len(au), okc, len(co)))
    return 0


def cmd_final195(argv: list) -> int:
    """Step 4: every one of the 195 in its FINAL state - its authored move file where one was filed (this round or earlier), else
    its authored positions at the ends (re-measured after the positions were final), else the count's own number - and what
    still blocks the rest."""
    fails = json.load(open(opt(argv, "--fails", "docs/groundfix6/fails.json"), encoding="utf-8"))
    posonly = json.load(open(opt(argv, "--posonly", repo(DOCS, "posonly.json")), encoding="utf-8"))
    mp = opt(argv, "--moves", repo(DOCS, "moves.json"))
    moves = json.load(open(mp, encoding="utf-8")) if os.path.exists(mp) else {"rows": {}}
    out_path = doc_path("final195.json")
    doc = json.load(open(out_path, encoding="utf-8")) if os.path.exists(out_path) else {"rows": {}}
    rows = doc.get("rows", {})
    t_all = time.time()
    for key in sorted(fails["rows"], key=int):   # all 195, the 9 the count passed included
        mid = int(key)
        if key in rows:
            continue
        mv, po = moves["rows"].get(key, {}), posonly["rows"].get(key, {})
        on_disk = repo(AUTH, "%d.json" % mid)
        if mv.get("file") or os.path.exists(on_disk):   # the move's own keys: measure the file as it stands
            r = measure(mid, on_disk, work("log", "final_%d.log" % mid))
            src = "move keys" if mv.get("file") else "move keys (filed earlier)"
        elif po.get("source") == "authored":
            src = "positions at the ends"
            r = {"limb_park_m": po.get("parked"), "torso_in_m": po.get("torso"), "pop_m": po.get("pop"),
                 "limb_park_at": po.get("at"), "park_cm_by_limb": po.get("limbs", {})}
        else:
            src = "the map's own"
            r = {"limb_park_m": fails["rows"][key].get("parked"), "torso_in_m": fails["rows"][key].get("torso"),
                 "pop_m": fails["rows"][key].get("pop"), "limb_park_at": fails["rows"][key].get("at"), "park_cm_by_limb": {}}
        ok = passes(r)
        at = str(r.get("limb_park_at") or "")
        kind = at.split(" ")[0] if at else "?"
        rows[key] = {"id": mid, "source": src, "pass": ok, "parked": r.get("limb_park_m"), "torso": r.get("torso_in_m"),
                     "pop": r.get("pop_m"), "at": at, "parked_by": kind,
                     "worst": ("torso" if float(r.get("torso_in_m") or 0) > g6.BAR_TORSO else "parked") if not ok else "",
                     "head": kind in ("head", "face", "neck"), "title": fails["rows"][key].get("title", ""),
                     "limbs": r.get("park_cm_by_limb", {})}
        doc["rows"] = rows
        json.dump(doc, open(out_path, "w", encoding="utf-8"), indent=1)
    ok = sum(1 for r in rows.values() if r["pass"])
    by, srcs = {}, {}
    for r in rows.values():
        k = r["source"] + (" PASS" if r["pass"] else " fail")
        srcs[k] = srcs.get(k, 0) + 1
        if not r["pass"]:
            b = r["worst"] + " / " + r["parked_by"]
            by[b] = by.get(b, 0) + 1
    doc = {"rows": rows, "pass": ok, "of": len(rows), "blocked_by": by, "by_source": srcs,
           "machine_minutes": round((time.time() - t_all) / 60.0, 1)}
    json.dump(doc, open(out_path, "w", encoding="utf-8"), indent=1)
    print("GROUNDFIX7_FINAL195 %d of %d pass; by source %s; what blocks the rest %s; %.1f min"
          % (ok, len(rows), srcs, by, doc["machine_minutes"]))
    return 0


def main() -> int:
    a = sys.argv[1:]
    cmds = {"head-unit": cmd_head_unit, "positions": cmd_positions, "posonly": cmd_posonly, "final195": cmd_final195}
    if not a or a[0] not in cmds:
        print(__doc__)
        return 2
    return cmds[a[0]](a[1:])


if __name__ == "__main__":
    sys.exit(main())
