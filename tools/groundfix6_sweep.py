"""GROUNDFIX6 (S602, ops/research/TASK_GROUNDFIX6.md) - the pair's separation taught to the suggester, and the POSITIONS of
the failing moves cleaned AUTOMATICALLY, machine only.

Nothing enters the game: this drives the tools GROUNDFIX1/2/5 built (`tools/groundfix1_author.py` writes the authored copies,
`tools/groundfix1_check.gd` measures them pure) and writes `assets/grapplemap/authored/pos_<id>.json` ONLY for a position
whose own measurement passes the bars (torso <= 3 cm, parked <= 2 cm, pop <= 3 cm). A position that does not pass within the
passes allowed is left exactly as it was (the map's own recording, or GROUNDFIX5's earlier file). One Godot job at a time,
through `ops/Tools/godot_slot.py`; every run headless with `--audio-driver Dummy`; the scratch (traces, keys, staged copies,
logs, stills) lives under WORK, never in the repo.

Usage (all paths relative to the worktree root):
  python tools/groundfix6_sweep.py ids195 <out.txt>            # GROUNDVIEW1's 195 ids (the rule its step 5 names)
  python tools/groundfix6_sweep.py count <ids.txt> <log.txt>   # the pure count of those ids, its output captured
  python tools/groundfix6_sweep.py fails <log.txt> <out.json>  # the failing moves + every POSITION their ends sit on
  python tools/groundfix6_sweep.py sweep <fails.json> [--passes 3] [--ids 99,376] [--limit N]
  python tools/groundfix6_sweep.py posonly <fails.json>        # step 3: the moves re-measured on their positions alone
  python tools/groundfix6_sweep.py owner-check <trace> [base.json]   # the unit check of the owner rule (pos_99's p4 trace)
  python tools/groundfix6_sweep.py pos99                       # the end-to-end unit check: one automated pass from p4
  python tools/groundfix6_sweep.py sheets [--n 10] [--seed 7]  # N random passers: top + side stills, contact sheets
"""
from __future__ import annotations

import glob
import json
import os
import random
import re
import subprocess
import sys
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GODOT = os.environ.get("GODOT_EXE", os.path.expandvars(r"%LOCALAPPDATA%\Programs\Godot\Godot_v4.7.2-stable_win64.exe"))
WORK = os.environ.get("GROUNDFIX6_WORK", "E:/FightCamp/tmp/groundfix6")
AUTH = "assets/grapplemap/authored"
CHECK = "res://tools/groundfix1_check.gd"
AUTHOR = "tools/groundfix1_author.py"
BAR_TORSO, BAR_PARK, BAR_POP = 0.03, 0.02, 0.03
CONTACT_M = 0.007
# GROUNDVIEW1's own rule (its step 5): these tags, or a title carrying escape / sweep
TAGS195 = ["single_leg_takedown", "double_leg_takedown", "sprawl", "throw", "trip", "stand_up", "bridge"]
DOCS = "docs/groundfix6"


def work(*p: str) -> str:
    d = os.path.join(WORK, *p[:-1]) if len(p) > 1 else WORK
    os.makedirs(d, exist_ok=True)
    return os.path.join(WORK, *p)


def repo(*p: str) -> str:
    return os.path.join(ROOT, *p)


def meta() -> list:
    """GrappleMap.txt's own titles and tags, in file order (GrappleMapDB.parse's rules; entry i = graph id i)."""
    out, desc = [], []
    for line in open(repo("assets/grapplemap/GrappleMap.txt"), encoding="utf-8"):
        line = line.rstrip("\r")
        if line.startswith(" "):
            if desc:
                out.append(_seq(desc))
                desc = []
        elif line:
            desc.append(line)
    if desc:
        out.append(_seq(desc))
    return out


def _seq(desc: list) -> dict:
    title, tags = [], []
    for d in desc:
        if d.startswith("tags:"):
            tags += d[5:].split()
        elif d.startswith("properties:") or d.startswith("ref:") or "://" in d:
            continue
        else:
            title.append(d.replace("\\n", " "))
    return {"title": " ".join(title).strip(), "tags": tags}


def graph() -> dict:
    return json.load(open(repo("assets/grapplemap/graph.json"), encoding="utf-8"))


def ids195(m: list) -> list:
    ids = []
    for t in graph()["transitions"]:
        s = m[int(t["id"])]
        title = s["title"].lower()
        if any(x in s["tags"] for x in TAGS195) or "escape" in title or "sweep" in title:
            ids.append(int(t["id"]))
    return ids


def run(cmd: list, log: str) -> tuple:
    """One Godot job (or one windowed render) through ops/Tools/godot_slot.py; its output is kept in `log`."""
    full = [sys.executable, "ops/Tools/godot_slot.py", "run", "--who", "groundfix6", "--"] + cmd
    p = subprocess.run(full, cwd=ROOT, capture_output=True, text=True, errors="replace")
    text = p.stdout + p.stderr
    open(log, "w", encoding="utf-8").write(text)
    return p.returncode, text


def godot(script: str, args: list, log: str) -> tuple:
    return run([GODOT, "--headless", "--path", ROOT, "--audio-driver", "Dummy", "--script", script, "--"] + args, log)


def row_of(text: str) -> dict:
    """The check's own GF_JSON row ({} when the run produced none: a crash is not a pass)."""
    for line in text.splitlines():
        if line.startswith("GF_JSON "):
            try:
                return json.loads(line[8:])
            except ValueError:
                return {}
    return {}


def passes(row: dict) -> bool:
    return (bool(row) and float(row.get("torso_in_m", 9)) <= BAR_TORSO
            and float(row.get("limb_park_m", 9)) <= BAR_PARK and float(row.get("pop_m", 9)) <= BAR_POP)


def brief(row: dict) -> str:
    if not row:
        return "NO ROW (the run produced none)"
    return "torso %.1f cm, parked %.1f cm (%s), pop %.1f cm -> %s" % (float(row.get("torso_in_m", 0)) * 100,
        float(row.get("limb_park_m", 0)) * 100, row.get("limb_park_at", ""), float(row.get("pop_m", 0)) * 100,
        "PASS" if passes(row) else "FAIL")


def measure(pid: int, authored: str, log: str, trace: bool = False) -> dict:
    args = ["id=%d" % pid]
    if authored:
        args.append("authored=" + authored)
    if trace:
        args.append("trace=1")
    args.append("nofilm=1")
    rc, text = godot(CHECK, args, log)
    row = row_of(text)
    row["rc"] = rc
    row["log"] = log
    return row


def authored_path(pid: int) -> str:
    """The repo's authored copy, as an absolute path (the check reads one as happily as a res:// one)."""
    p = repo(AUTH, "pos_%d.json" % pid)
    return p if os.path.exists(p) else ""


def suggest(trace: str, base: str, out: str, position: bool, log: str, uend: int = 0) -> str:
    cmd = [sys.executable, AUTHOR, "--suggest", trace]
    if base:
        cmd += ["--base", base]
    cmd += ["--out", out]
    if position:
        cmd += ["--pos", "1"]
    if uend:
        cmd += ["--uend", str(uend)]   # GROUNDFIX7: a move's last ORIGINAL keyframe index (the authored copy's count runs higher)
    p = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, errors="replace")
    open(log, "a", encoding="utf-8").write(p.stdout + p.stderr)
    return p.stdout.strip()


def author(spec_path: str, log: str) -> str:
    p = subprocess.run([sys.executable, AUTHOR, spec_path], cwd=ROOT, capture_output=True, text=True, errors="replace")
    open(log, "a", encoding="utf-8").write(p.stdout + p.stderr)
    return p.stdout.strip()


def stage(spec_path: str, out_path: str) -> str:
    """The keys file with its own `out` (the author writes where the spec says: the sweep stages, then files a passer)."""
    spec = json.load(open(spec_path, encoding="utf-8"))
    spec["out"] = out_path
    json.dump(spec, open(spec_path, "w", encoding="utf-8"), indent=1)
    return spec_path


def base_keys_of(pid: int) -> str:
    """The keys of the authored copy already there (GROUNDFIX5's file), as this run's base - or "" for the map's own."""
    p = authored_path(pid)
    if not p:
        return ""
    doc = json.load(open(p, encoding="utf-8"))
    out = work("keys", "pos_%d_base.json" % pid)
    json.dump({"id": pid, "keys": doc.get("keys", []), "insert": doc.get("insert", []), "note": "base: " + os.path.basename(p)},
              open(out, "w", encoding="utf-8"), indent=1)
    return out


def one_position(pid: int, passes_allowed: int, log: str) -> dict:
    """trace -> suggest -> author -> measure, at most `passes_allowed` times; the repo file is written only on a pass."""
    row_out = {"id": pid, "authored_before": bool(authored_path(pid)), "steps": [], "passes": 0, "pass": False}
    cur = authored_path(pid)
    keys = base_keys_of(pid)
    if not keys:   # the map's own: the suggester keeps the base spec's fields, so a starter carries the id the author reads
        keys = work("keys", "pos_%d_base.json" % pid)
        json.dump({"id": pid, "keys": [], "insert": [], "note": "the map's own recording (no authored copy yet)"},
                  open(keys, "w", encoding="utf-8"), indent=1)
    for k in range(passes_allowed):
        trace = work("trace", "pos_%d_p%d.txt" % (pid, k))
        row = measure(pid, cur, trace, trace=True)
        row_out["steps"].append({"pass": k, "state": os.path.basename(cur) if cur else "map",
                                 "parked": row.get("limb_park_m"), "torso": row.get("torso_in_m"), "pop": row.get("pop_m"),
                                 "at": row.get("limb_park_at"), "pass": passes(row)})
        row_out["passes"] = k + 1
        row_out["final"] = brief(row)
        if passes(row):
            row_out["pass"] = True
            if k > 0:   # only a state this sweep authored is filed: GROUNDFIX5's own files are left as they were
                print(author(stage(keys, repo(AUTH, "pos_%d.json" % pid)), log), flush=True)
            return row_out
        new_keys = work("keys", "pos_%d_p%d.json" % (pid, k))
        said = suggest(trace, keys, new_keys, True, log)
        if not said.startswith("GROUNDFIX2_SUGGEST"):
            row_out["error"] = said or "the suggester said nothing"
            return row_out
        keys = new_keys
        staged = work("staged", "pos_%d.json" % pid)
        author(stage(keys, staged), log)
        cur = staged
    return row_out


def fam(m: list, ids: list) -> dict:
    out = {}
    for i in ids:
        s = m[i]
        for x in TAGS195:
            if x in s["tags"]:
                out[x] = out.get(x, 0) + 1
        for x in ("escape", "sweep"):
            if x in s["title"].lower():
                out[x] = out.get(x, 0) + 1
    return out


def opt(argv: list, name: str, dflt: str) -> str:
    for i, a in enumerate(argv):
        if a == name and i + 1 < len(argv):
            return argv[i + 1]
        if a.startswith(name + "="):
            return a.split("=", 1)[1]
    return dflt


def cmd_ids195(argv: list) -> int:
    m = meta()
    ids = ids195(m)
    open(argv[0], "w", encoding="utf-8").write(",".join(str(i) for i in ids))
    print("GROUNDFIX6_IDS195 %d ids -> %s (families: %s)" % (len(ids), argv[0], fam(m, ids)))
    return 0


def cmd_count(argv: list) -> int:
    ids_file, log = argv[0], argv[1]
    rc, text = run([GODOT, "--headless", "--path", ROOT, "--audio-driver", "Dummy", "--script",
                    "res://tools/groundview1_film.gd", "--", "nofilm=1", "count=@" + os.path.abspath(ids_file)], log)
    rows = [l for l in text.splitlines() if l.startswith("GV_COUNT_JSON ")]
    tail = [l for l in text.splitlines() if l.startswith("GV_COUNT ")]
    print("GROUNDFIX6_COUNT rc %d, %d rows, %s" % (rc, len(rows), tail))
    return 0 if rows else 1


def cmd_fails(argv: list) -> int:
    log, out = argv[0], argv[1]
    rows = {}
    for line in open(log, encoding="utf-8"):
        if line.startswith("GV_COUNT_JSON "):
            try:
                r = json.loads(line[14:])
                rows[int(r["id"])] = r
            except ValueError:
                continue
    g = {int(t["id"]): t for t in graph()["transitions"]}
    failing = sorted(i for i, r in rows.items() if not bool(r["pass"]))
    pos = set()
    for i in failing:
        t = g.get(i, {})
        for k in ("from", "to"):
            if t.get(k) is not None:
                pos.add(int(t[k]))
    doc = {"measured": len(rows), "failing": len(failing), "ids": failing, "positions": sorted(pos),
           "rows": {str(i): {"parked": r["limb_park_m"], "torso": r["torso_in_m"], "pop": r["pop_m"],
                             "at": r["limb_park_at"], "title": r["title"], "tags": r.get("tags", []), "pass": bool(r["pass"])}
                    for i, r in sorted(rows.items())}}
    json.dump(doc, open(out, "w", encoding="utf-8"), indent=1)
    print("GROUNDFIX6_FAILS %d of %d fail, on %d positions" % (len(failing), len(rows), len(pos)))
    return 0


def cmd_sweep(argv: list) -> int:
    fails = json.load(open(argv[0], encoding="utf-8"))
    passes_allowed = int(opt(argv, "--passes", "3"))
    only = [int(x) for x in opt(argv, "--ids", "").replace(" ", "").split(",") if x.strip()]
    limit = int(opt(argv, "--limit", "0"))
    pids = sorted(only or fails["positions"])
    if limit:
        pids = pids[:limit]
    out_path = repo(DOCS, "sweep.json")
    doc = json.load(open(out_path, encoding="utf-8")) if os.path.exists(out_path) else {}
    doc.update({"passes_allowed": passes_allowed, "positions": pids, "rows": doc.get("rows", {})})
    t_all = time.time()
    for n, pid in enumerate(pids):
        if str(pid) in doc["rows"]:
            continue
        log = work("log", "sweep_pos_%d.log" % pid)
        t0 = time.time()
        row = one_position(pid, passes_allowed, log)
        row["seconds"] = round(time.time() - t0, 1)
        doc["rows"][str(pid)] = row
        doc["before_pass"] = sum(1 for r in doc["rows"].values() if r.get("steps") and r["steps"][0]["pass"])
        doc["after_pass"] = sum(1 for r in doc["rows"].values() if r.get("pass"))
        doc["machine_minutes"] = round((time.time() - t_all) / 60.0, 1)
        json.dump(doc, open(out_path, "w", encoding="utf-8"), indent=1)
        print("GROUNDFIX6_POS %d/%d id=%d passes=%d %s (%s) %.0fs" % (n + 1, len(pids), pid, row["passes"],
              "PASS" if row["pass"] else "fail", row.get("final", ""), row["seconds"]), flush=True)
    print("GROUNDFIX6_SWEEP positions %d, passing before %d, after %d, %.1f min"
          % (len(pids), doc.get("before_pass", 0), doc.get("after_pass", 0), (time.time() - t_all) / 60.0))
    return 0


def cmd_posonly(argv: list) -> int:
    """Step 3: every failing move re-measured with the authored POSITIONS applied at its ends and NO move keys."""
    fails = json.load(open(argv[0], encoding="utf-8"))
    g = {int(t["id"]): t for t in graph()["transitions"]}
    out_path = repo(DOCS, "posonly.json")
    doc = json.load(open(out_path, encoding="utf-8")) if os.path.exists(out_path) else {"rows": {}}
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
        spec = {"id": mid, "note": "GROUNDFIX6 step 3: the positions at this move's ends, no move keys", "keys": [], "insert": []}
        if sa:
            spec["start_pos"] = os.path.relpath(sa, ROOT).replace("\\", "/")
        if ea:
            spec["end_pos"] = os.path.relpath(ea, ROOT).replace("\\", "/")
        keys = work("posonly", "%d.json" % mid)
        json.dump(spec, open(keys, "w", encoding="utf-8"), indent=1)
        staged = work("posonly", "%d_authored.json" % mid)
        author(stage(keys, staged), work("log", "posonly_%d.log" % mid))
        r = measure(mid, staged, work("log", "posonly_%d_measure.log" % mid))
        row.update({"pass": passes(r), "source": "authored", "parked": r.get("limb_park_m"),
                    "torso": r.get("torso_in_m"), "pop": r.get("pop_m"), "at": r.get("limb_park_at")})
        doc["rows"][str(mid)] = row
        json.dump(doc, open(out_path, "w", encoding="utf-8"), indent=1)
        print("GROUNDFIX6_POSONLY %d/%d id=%d %s" % (n + 1, len(fails["ids"]), mid, brief(r)), flush=True)
    au = [r for r in doc["rows"].values() if r.get("source") == "authored"]
    co = [r for r in doc["rows"].values() if r.get("source") == "count"]
    ok, okc = sum(1 for r in au if r["pass"]), sum(1 for r in co if r["pass"])
    doc["summary"] = {"moves": len(doc["rows"]), "on_an_authored_copy": len(au), "pass_on_positions_alone": ok,
                      "no_authored_end": len(co), "pass_among_those": okc}
    json.dump(doc, open(out_path, "w", encoding="utf-8"), indent=1)
    print("GROUNDFIX6_POSONLY %d of %d moves pass on their positions alone: %d of the %d whose ends are authored "
          "positions, %d of the %d whose ends are not (the count's own number)"
          % (ok + okc, len(doc["rows"]), ok, len(au), okc, len(co)))
    return 0


TRACE_PAT = re.compile(r"GF_TRACE (\d+) ([\d.]+) u([\d.]+) man(\d) (\S+) in (\S+) ([\d.]+)cm along([\d.-]+) "
                       r"n\(([-\d.]+),([-\d.]+),([-\d.]+)\)")


def cmd_owner_check(argv: list) -> int:
    """The unit check: the owner rule on a trace, against the deepest limb-in-trunk violation in that same trace."""
    trace = argv[0] if argv else repo("docs/groundfix5/trace_pos99_p4.txt")
    base = argv[1] if len(argv) > 1 else ""
    out, log = work("owner_check_keys.json"), work("log", "owner_check.log")
    print(suggest(trace, base, out, True, log))
    body = [k for k in json.load(open(out, encoding="utf-8"))["keys"] if k["joint"] == "Body"]
    deep, man, n = 0.0, -1, [0.0, 0.0, 0.0]
    for line in open(trace, encoding="utf-8", errors="replace"):
        m = TRACE_PAT.search(line)
        if m and not m.group(5).startswith("TORSO:") and float(m.group(7)) / 100.0 > deep:
            deep, man = float(m.group(7)) / 100.0, int(m.group(4))
            n = [float(m.group(9)), float(m.group(10)), float(m.group(11))]
    half = max(deep - CONTACT_M, 0.0) * 0.5
    ok = [len(body) == 2]
    for k in body:
        off = [float(x) for x in k["off"]]
        sgn = 1.0 if int(k["man"]) == man else (-1.0 if int(k["man"]) == 1 - man else 0.0)
        want = [x * half * sgn for x in n]
        err = max(abs(a - b) for a, b in zip(off, want)) if sgn else 9.9
        who = {1.0: "the limb's owner, +n", -1.0: "the trunk's owner, -n"}.get(sgn, "neither man's")
        line_ok = bool(sgn) and err < 5e-5
        ok.append(line_ok)
        print("GROUNDFIX6_OWNER %s man%d (%s) off %s want %s (|off| %.2f cm, half %.2f cm, deepest %.2f cm) %s"
              % (["FAIL", "PASS"][line_ok], int(k["man"]), who, [round(x, 4) for x in off], [round(x, 4) for x in want],
                 (sum(x * x for x in off) ** 0.5) * 100, half * 100, deep * 100, "" if line_ok else "err %.1e" % err))
    good = all(ok)
    print("GROUNDFIX6_OWNER_CHECK %s: %d Body keys, the limb's owner +n, the trunk's owner -n, %.2f cm each, the deepest "
          "violation %.1f cm (man%d)" % (["FAIL", "PASS"][good], len(body), half * 100, deep * 100, man))
    return 0 if good else 1


def cmd_pos99(argv: list) -> int:
    """The end-to-end unit check: from GROUNDFIX5's stalled p4 keys, ONE automated pass must reach the bar."""
    log = work("log", "pos99.log")
    spec = json.load(open(repo("docs/groundfix5/keys_pos99_p4.json"), encoding="utf-8"))
    base = work("pos99_base.json")
    spec["out"] = base
    json.dump(spec, open(base, "w", encoding="utf-8"), indent=1)
    keys = work("pos99_keys.json")
    print(suggest(repo("docs/groundfix5/trace_pos99_p4.txt"), base, keys, True, log))
    staged = work("pos99_staged.json")
    print(author(stage(keys, staged), log))
    r = measure(99, staged, log)
    print("GROUNDFIX6_POS99 one automated pass from the p4 state -> " + brief(r))
    ok = passes(r)
    print("GROUNDFIX6_POS99_CHECK %s (bars: parked 2.0 cm, torso 3.0 cm, pop 3.0 cm)" % ["FAIL", "PASS"][ok])
    return 0 if ok else 1


def cmd_sheets(argv: list) -> int:
    """Contact sheets (top + side) for N passers picked at random: the look check the task asks for."""
    n, seed = int(opt(argv, "--n", "10")), int(opt(argv, "--seed", "7"))
    doc = json.load(open(repo(DOCS, "sweep.json"), encoding="utf-8"))
    passers = sorted(int(k) for k, v in doc["rows"].items() if v.get("pass"))
    pick = random.Random(seed).sample(passers, min(n, len(passers)))
    tiles = {"top": [], "side": []}
    for pid in pick:
        d = work("stills", "pos_%d" % pid)
        run([sys.executable, "tools/hidden_desktop.py", "run", "--timeout=300", GODOT, "--path", ROOT, "--windowed",
             "--resolution", "1280x720", "--audio-driver", "Dummy", "--script", CHECK, "--", "id=%d" % pid,
             "authored=" + authored_path(pid), "stills=0.25", "out=" + d.replace("\\", "/")],
            work("log", "stills_%d.log" % pid))
        for view in ("top", "side"):
            f = sorted(glob.glob(os.path.join(d, "%s_%d_*.jpg" % (view, pid))))
            if f:
                tiles[view].append((pid, f[0]))
        print("GROUNDFIX6_SHEET pos %d: %d tiles" % (pid, sum(len(glob.glob(os.path.join(d, v + "*"))) for v in ("top", "side"))),
              flush=True)
    from PIL import Image, ImageDraw
    tw, th, rows, pad, head = 480, 270, 5, 6, 22
    for view in ("top", "side"):
        cols = max(2, (len(tiles[view]) + rows - 1) // rows)
        sheet = Image.new("RGB", (cols * (tw + pad) + pad, rows * (th + head + pad) + pad), (18, 18, 20))
        dr = ImageDraw.Draw(sheet)
        for i, (pid, path) in enumerate(tiles[view]):
            im = Image.open(path).convert("RGB").resize((tw, th))
            x, y = pad + (i // rows) * (tw + pad), pad + (i % rows) * (th + head + pad)
            sheet.paste(im, (x, y))
            r = doc["rows"][str(pid)]
            dr.text((x + 4, y + th + 4), "pos %d: %s" % (pid, r.get("final", "").replace("-> PASS", "").strip()),
                    fill=(230, 230, 230))
        out = repo(DOCS, "sheet_%s.jpg" % view)
        os.makedirs(os.path.dirname(out), exist_ok=True)
        sheet.save(out, quality=86)
        print("GROUNDFIX6_SHEET wrote %s (%d tiles: %s)" % (out, len(tiles[view]), ",".join(str(p) for p, _ in tiles[view])))
    return 0


def main() -> int:
    a = sys.argv[1:]
    cmds = {"ids195": cmd_ids195, "count": cmd_count, "fails": cmd_fails, "sweep": cmd_sweep, "posonly": cmd_posonly,
            "owner-check": cmd_owner_check, "pos99": cmd_pos99, "sheets": cmd_sheets}
    if not a or a[0] not in cmds:
        print(__doc__)
        return 2
    os.makedirs(WORK, exist_ok=True)
    return cmds[a[0]](a[1:])


if __name__ == "__main__":
    sys.exit(main())
