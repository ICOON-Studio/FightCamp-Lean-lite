"""check_workflow.py - the operator's six workflow controls (S115, 2026-09-28), checked mechanically.

    python ops/Tools/check_workflow.py             # all roadmap/ledger checks; exit 1 on any defect
    python ops/Tools/check_workflow.py branch <branch|origin/branch|sha> <TASK_file_or_id> [--no-tests]
        # the merge gate (WORKFLOW.md s7): owned files, deleted/gutted tests, parse check, the selected tests.
        # exit 0 MERGEABLE, 1 NOT MERGEABLE, 2 the gate itself crashed (printed as DEFECT - never a pass)

The operator: "Enforce what can be checked mechanically ... automated checks can actually reject some violations."
`agent_comms.py start` prints these defects; `agent_comms.py ship` REFUSES while any remain. Do not weaken a check to
make a session pass - fix the record.
"""
import fnmatch
import contextlib
import io
import os
import json
import re
import subprocess
import sys
import tempfile
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]   # ops/
GIT_ROOT = ROOT.parent                        # the repo (S366: the game is the root)
ROADMAP = ROOT / "AgentComms" / "roadmap.json"
LEDGER = ROOT / "research" / "DECISION_LEDGER.md"
RESEARCH = ROOT / "research"

RESUME_FIELDS = ["last_working_commit", "verified_playable", "incomplete_blocked", "next_action",
                 "next_acceptance", "awaiting_operator"]
DONE_STATES = ("DONE", "MERGED", "LANDED")


def _git(*args):
    return subprocess.run(["git", *args], cwd=GIT_ROOT, capture_output=True, text=True, encoding="utf-8", errors="replace")


## ---- LAYOUT (CHECKWF1, S600): the one place that says where this repo keeps things. ci_arena.py and auto_collect.py import it.
## The gate was written for the old repo (Godot/ prefix, master) and crashed on this one twice (S600, NIGHTRED598).
def detect_game_prefix(root: Path) -> str:
    """"" when project.godot is at the repo root (Lean); "Godot/" only for the old repo's layout."""
    if (root / "project.godot").is_file():
        return ""
    return "Godot/" if (root / "Godot" / "project.godot").is_file() else ""


def detect_base_branch(root: Path) -> str:
    """main; master only when no main exists (local or on origin)."""
    for name in ("main", "master"):
        for ref in (f"refs/remotes/origin/{name}", f"refs/heads/{name}"):
            if subprocess.run(["git", "rev-parse", "--verify", "--quiet", ref], cwd=root, capture_output=True).returncode == 0:
                return name
    return "main"


GAME_PREFIX = detect_game_prefix(GIT_ROOT)
BASE_BRANCH = detect_base_branch(GIT_ROOT)
TESTS_DIR = GAME_PREFIX + "tests"
SCRIPTS_DIR = GAME_PREFIX + "scripts"
GODOT_EXE = os.environ.get("GODOT_EXE") or str(Path(os.environ.get("LOCALAPPDATA", "")) / "Programs" / "Godot"
                                               / "Godot_v4.7.2-stable_win64.exe")
## This repo has no tools/check_scripts.py (the old repo's); ci.yml's parse step is the one in use: Godot --check-only per file.
PARSE_CHECK = "Godot --headless --audio-driver Dummy --path <checkout> --check-only --script res://<file> (via ops/Tools/godot_slot.py)"
PARSE_BAD = re.compile(r"Parse Error|SCRIPT ERROR|Failed to load script")
TEST_RUNNER = 'TESTS="a_test b_test" JOBS=2 sh tools/run_tests.sh'


def game_rel(path: str) -> str:
    """A repo path as the Godot project sees it (res://<this>)."""
    return path[len(GAME_PREFIX):] if GAME_PREFIX and path.startswith(GAME_PREFIX) else path


def roadmap_defects(plan=None):
    plan = plan if plan is not None else json.loads(ROADMAP.read_text(encoding="utf-8"))
    out = []
    # 1. one agreed definition of the finished game
    rel = plan.get("release", {})
    for key in ("definition", "done_means", "active"):
        if not rel.get(key):
            out.append("release.%s missing (control 1: one agreed definition of the finished game)" % key)
    ## The milestones ARE the ops board's roadmap stages (A-E) - never a second list.
    ms = plan.get("stages", [])
    if rel.get("milestones"):
        out.append("release.milestones exists - a second roadmap; the stages A-E are the milestones (operator 2026-09-28)")
    active = [m for m in ms if str(m.get("state", "")).upper() == "ACTIVE"]
    if len(active) != 1:
        out.append("exactly ONE stage must be ACTIVE, found %d (control 3)" % len(active))
    elif active[0].get("id") != rel.get("active"):
        out.append("release.active=%s but the ACTIVE stage is %s" % (rel.get("active"), active[0].get("id")))
    if len(active) == 1 and not (active[0].get("active_milestone") or {}).get("finish_line"):
        out.append("the ACTIVE stage %s has no active_milestone.finish_line (control 3)" % active[0].get("id"))
    for m in ms:
        if not m.get("done_when"):
            out.append("stage %s has no done_when (control 3)" % m.get("id"))
        # 5. evidence before done: DONE needs player-flow evidence that exists on disk
        if str(m.get("state", "")).upper() == "DONE":
            ev = str(m.get("flow_evidence", "")).strip()
            paths = [t for t in re.findall(r"[\w./\-]+\.(?:mp4|png|jpg|txt|md|json)", ev)]
            if not ev or not paths or not all((ROOT / p).exists() for p in paths):
                out.append("stage %s is DONE without flow_evidence files on disk (control 5: a test or a render "
                           "is not the player flow)" % m.get("id"))
    # 3. every assigned task says how it advances the ACTIVE milestone; the rest is backlog
    act = rel.get("active")
    for t in plan.get("queue", {}).get("tasks", []):
        tid = t.get("id", "?")
        if not t.get("milestone") or not t.get("advances"):
            out.append("queue task %s lacks milestone/advances (control 3)" % tid)
        elif t["milestone"] != act and not str(t.get("state", "")).upper().startswith(DONE_STATES) \
                and str(t.get("advances")) != "done":
            out.append("queue task %s serves %s, not the active %s - move it to queue.backlog (control 3)"
                       % (tid, t["milestone"], act))
    # 4. a precise resume point
    now = plan.get("now", {})
    for f in RESUME_FIELDS:
        if f not in now or (f != "awaiting_operator" and not str(now.get(f, "")).strip()):
            out.append("now.%s missing (control 4: precise resume point)" % f)
    commit = str(now.get("last_working_commit", "")).strip()
    # S295: the game's commits are written "Lean <sha>". S366: ops/ lives inside the Lean repo, so ROOT is that repo.
    repo = ROOT
    if commit.startswith("Lean "):
        commit = commit[len("Lean "):].split()[0].strip()
    if commit and subprocess.run(["git", "cat-file", "-e", commit + "^{commit}"], cwd=repo, capture_output=True).returncode != 0:
        out.append("now.last_working_commit %s is not a commit in %s" % (commit, repo.name))
    return out


def ledger_defects():
    out = []
    if not LEDGER.exists():
        return ["DECISION_LEDGER.md missing (control 2)"]
    rows = [l for l in LEDGER.read_text(encoding="utf-8").splitlines() if re.match(r"^\| D\d+ \|", l)]
    if not rows:
        out.append("no settled-decision rows (| Dn | ...) in DECISION_LEDGER.md (control 2)")
    for l in rows:
        cells = [c.strip() for c in l.strip().strip("|").split("|")]
        if len(cells) < 4 or not all(cells[:4]):
            out.append("settled decision %s lacks decision/reason/reopen-evidence (control 2)" % cells[0])
    return out


class GateDefect(Exception):
    """A condition the gate reports as a DEFECT line (an empty base, an unknown rev) - never a traceback."""


def resolve_rev(arg: str) -> tuple[str, str, list[str]]:
    """'nightred598', 'origin/nightred598' or a sha -> (branch name, commit sha, notes). The old gate prefixed origin/ twice."""
    name = arg[len("origin/"):] if arg.startswith("origin/") else arg
    if arg.startswith("origin/"):
        cands = [f"refs/remotes/origin/{name}", f"refs/heads/{name}"]
    else:
        cands = [f"refs/heads/{name}", f"refs/remotes/origin/{name}", arg]
    found = {}
    for ref in cands:
        sha = _git("rev-parse", "--verify", "--quiet", ref + "^{commit}").stdout.strip()
        if sha:
            found.setdefault(ref, sha)
    if not found:
        raise GateDefect(f"'{arg}' is no branch, origin branch or commit here (git fetch --no-write-fetch-head origin first?)")
    ref, sha = next(iter(found.items()))
    notes = []
    other = {r: s for r, s in found.items() if s != sha and r != arg}
    for r, s in other.items():
        notes.append(f"NOTE: {r} is {s[:9]}, not {sha[:9]} ({ref}) - the gate checks {ref}")
    return name, sha, notes


def gate_base(sha: str) -> tuple[str, list[str]]:
    """git merge-base origin/<BASE_BRANCH> <sha>. A branch already merged is compared with its fork point (the merge commit's
    first parent), so its files can still be checked. An empty base is a GateDefect."""
    ref = f"origin/{BASE_BRANCH}"
    if not _git("rev-parse", "--verify", "--quiet", ref).stdout.strip():
        ref = BASE_BRANCH
    base = _git("merge-base", ref, sha).stdout.strip()
    if not base:
        raise GateDefect(f"no merge-base between {ref} and {sha[:9]} (empty base: unrelated history or a missing fetch)")
    notes = []
    if base == sha:
        merges = _git("log", "--first-parent", "--merges", "--ancestry-path", "--format=%H", f"{sha}..{ref}").stdout.split()
        fork = _git("merge-base", merges[-1] + "^1", sha).stdout.strip() if merges else ""
        if fork and fork != sha:
            notes.append(f"NOTE: already merged into {BASE_BRANCH} by {merges[-1][:9]} - compared with its fork point {fork[:9]}")
            base = fork
        else:
            notes.append(f"NOTE: {sha[:9]} is already on {ref} with no merge commit - nothing left to compare")
    return base, notes


_PATHISH = re.compile(r"(?<![\w/])((?:[\w.*-]+/)+[\w.*-]*|[\w*-]+\.(?:gd|md|json|py|res|tscn|tres))")


def _owned_patterns(task_path: Path):
    """Owned paths from BOTH spellings: the '## Owned files' / '## OWNED FILES' section (bullets, backticks or a comma list) and
    the '## Contract' block's OWNS (brief_contract.py). None when the brief has neither."""
    text = task_path.read_text(encoding="utf-8", errors="replace")
    pats: list[str] = []

    denied: set[str] = set()

    def add(tok: str) -> None:
        tok = tok.strip().strip("`'\".,;:()").replace("\\", "/")
        if tok.rstrip("/*") in denied or tok.startswith(("origin/", "refs/")):
            return
        if tok.startswith(("res://", "Lean/")) or re.match(r"^[A-Za-z]:/", tok):
            tok = _contract_norm(tok)
        if not tok or ("/" not in tok and not re.search(r"\.(gd|md|json|py|res|tscn|tres)$", tok)) or "://" in tok:
            return
        tok = tok + "*" if tok.endswith("/") else tok
        if tok not in pats:
            pats.append(tok)
    ## S132: the heading may carry a note ("## Owned files (edit ONLY these; ...)"); CHECKWF1: any case (## OWNED FILES).
    m = re.search(r"^## Owned(?: files)?\b[^\n]*\n(.*?)(?=^## |\Z)", text, re.S | re.M | re.I)
    section = m is not None
    if m:
        owned_text = re.split(r"read-only", m.group(1), flags=re.I)[0]   # after "Read-only": files it may NOT touch
        ## CHECKWF1: "NOT scripts/fight3d" / "never X" / "no X" names a path the task may NOT touch (WALK6's brief)
        denied.update(t.strip(".,;:`").rstrip("/*") for t in re.findall(r"\b(?:not|never|no)\s+`?([\w./*-]+/[\w./*-]*)", owned_text, re.I))
        for tok in re.findall(r"`([^`]+)`", owned_text):
            add(tok)
        for tok in _PATHISH.findall(re.sub(r"`[^`]*`", " ", owned_text)):
            add(tok)
    contract = None
    try:
        import brief_contract
        contract = brief_contract.parse(text)
    except Exception:
        contract = None
    for o in (contract or {}).get("owns") or []:
        add(o.get("path", "") if isinstance(o, dict) else str(o))
    if not section and not (contract or {}).get("owns"):
        return None
    return pats


def _contract_norm(path: str) -> str:
    try:
        import brief_contract
        return brief_contract._norm(path)
    except Exception:
        return path


ALLOWED_ALWAYS_PREFIX = ("ops/research/", "ops/AgentComms/mail/", "ops/AgentComms/messages/")
ALLOWED_ALWAYS_SUFFIX = (".import", ".uid")


def _is_owned(f: str, pats: list[str]) -> bool:
    name = f.split("/")[-1]
    for p in pats:
        stem = p.rstrip("*")
        if (fnmatch.fnmatch(f, p) or fnmatch.fnmatch(f, GAME_PREFIX + p) or fnmatch.fnmatch(name, p)
                or (p.endswith("*") and (f.startswith(stem) or f.startswith(GAME_PREFIX + stem))) or f == stem):
            return True
    return False


def _task_path(task: str):
    if Path(task).exists():
        return Path(task)
    return next(iter(sorted(RESEARCH.glob("TASK_%s.md" % task))), None) or next(iter(sorted(RESEARCH.glob("TASK_%s*.md" % task))), None)


def ownership_defects(label: str, task: str, files: list[str]) -> list[str]:
    tp = _task_path(task)
    if tp is None:
        return ["task file for %s not found in %s" % (task, RESEARCH)]
    pats = _owned_patterns(tp)
    if pats is None:
        return ["%s has no '## Owned files' section and no '## Contract' OWNS - the branch cannot be checked (control 6)" % tp.name]
    if not pats:
        return ["%s names no owned path the gate can read - the branch cannot be checked (control 6)" % tp.name]
    out = []
    for f in files:
        if f.startswith(ALLOWED_ALWAYS_PREFIX) or f.endswith(ALLOWED_ALWAYS_SUFFIX):
            continue
        if not _is_owned(f, pats):
            out.append("%s changes %s, outside %s's owned files" % (label, f, tp.stem))
    if out:
        out.append("%s owned files as the gate read them: %s" % (tp.name, pats))
    return out


def branch_defects(branch: str, task: str):
    """Kept for callers: the ownership part of the gate alone."""
    name, sha, _ = resolve_rev(branch)
    base, _ = gate_base(sha)
    return ownership_defects(name, task, _branch_files(base, sha))


def _branch_status(base: str, sha: str) -> dict[str, str]:
    out = {}
    for line in _git("diff", "--name-status", "--no-renames", base, sha).stdout.splitlines():
        parts = line.split("\t")
        if len(parts) >= 2:
            out[parts[-1]] = parts[0][:1]
    return out


def _branch_files(base: str, branch: str):
    return [f for f in _git("diff", "--name-only", base, branch).stdout.splitlines() if f]


def _ci_arena():
    """ci_arena.py holds the gate's tree, parse and test runners and the test guard (it imports this file's layout)."""
    if str(ROOT / "Tools") not in sys.path:
        sys.path.insert(0, str(ROOT / "Tools"))
    import ci_arena
    return ci_arena


def checkout_of(sha: str):
    """A checkout whose HEAD is exactly this commit (the agent's own seeded worktree, or this one), else None."""
    path = None
    for row in _git("worktree", "list", "--porcelain").stdout.splitlines():
        if row.startswith("worktree "):
            path = Path(row[9:])
        elif row.startswith("HEAD ") and row[5:].strip() == sha and path and (path / GAME_PREFIX / "project.godot").is_file():
            return path
    return None


def _test_names(files: list[str], sha: str):
    tests = set()
    tdir = TESTS_DIR + "/"
    for path in files:
        if path.startswith(tdir) and path.endswith(".gd"):
            tests.add(Path(path).stem)
        if not path.endswith(".gd") or path.startswith(tdir):
            continue
        name = Path(path).name
        # Search test sources for path references and their class_name token.
        source = _git("show", f"{sha}:{path}").stdout
        cls = re.search(r"^\s*class_name\s+(\w+)", source, re.M)
        pattern = re.escape(name) + ("|" + re.escape(cls.group(1)) if cls else "")
        r = _git("grep", "-l", "-E", pattern, sha, "--", TESTS_DIR)
        tests.update(Path(p.split(":", 1)[-1].replace("\\", "/")).stem for p in r.stdout.splitlines())
    tests = {n for n in tests if n.endswith("_test") and subprocess.run(
        ["git", "cat-file", "-e", f"{sha}:{TESTS_DIR}/{n}.gd"], cwd=GIT_ROOT, capture_output=True).returncode == 0}
    return sorted(tests)


def _loosened_lines(base: str, branch: str, files: list[str]):
    out = []
    num = re.compile(r"(?<![\w.])(?:\d+(?:\.\d+)?|\.\d+)(?![\w.])")
    for path in files:
        if not path.startswith(TESTS_DIR + "/") or not path.endswith(".gd"):
            continue
        diff = _git("diff", "--unified=0", base, branch, "--", path).stdout
        removed, added = [], []
        def report_hunk():
            for before, after in zip(removed, added):
                risky = r"_check\s*\(|\bconst\b|\b(?:FLOOR|BAND|MIN|MAX|THRESHOLD)\w*\b"
                if not re.search(risky, before) or not re.search(risky, after):
                    continue
                ov, nv = num.findall(before), num.findall(after)
                if ov != nv:
                    out.append(f"LOOSENED? {path}: {', '.join(ov) or '(none)'} -> {', '.join(nv) or '(none)'} | {before.strip()} => {after.strip()}")
            removed.clear()
            added.clear()
        for line in diff.splitlines():
            if line.startswith("@@"):
                report_hunk()
            elif line.startswith("-") and not line.startswith("---"):
                removed.append(line[1:])
            elif line.startswith("+") and not line.startswith("+++"):
                added.append(line[1:])
        report_hunk()
    return out


def branch_gate(branch: str, task: str, no_tests: bool = False):
    """The merge gate. Returns the failure list (empty = MERGEABLE); prints the summary. GateDefect -> a DEFECT failure."""
    notes: list[str] = []
    try:
        name, sha, n1 = resolve_rev(branch)
        base, n2 = gate_base(sha)
        notes += n1 + n2
    except GateDefect as e:
        print("BRANCH GATE SUMMARY")
        print("DEFECT: " + str(e))
        print("Verdict: NOT MERGEABLE")
        return [str(e)]
    status = _branch_status(base, sha)
    files = sorted(status)
    present = [f for f in files if status[f] != "D"]
    ownership = ownership_defects(name, task, files)
    outside = [re.search(r" changes (.*?), outside ", x).group(1) for x in ownership if re.search(r" changes (.*?), outside ", x)]
    owned_files = [f for f in files if f not in outside]
    changed_gd = [f for f in present if f.endswith(".gd") and (not GAME_PREFIX or f.startswith(GAME_PREFIX))]
    failures: list[str] = []
    parse_lines, parse_where = ["no changed .gd files"], "-"
    tests_ran: list[tuple[str, str]] = []
    gt = _ci_arena()
    checkout = checkout_of(sha)
    light = None
    try:
        if changed_gd:
            project = checkout / GAME_PREFIX if checkout else None
            if project is None:
                light = gt.light_tree(sha, changed_gd)
                project = light / GAME_PREFIX
            parse_where = str(checkout) if checkout else "light tree of " + sha[:9]
            parse_lines, ok = gt.parse_check(project, changed_gd)
            if not ok:
                failures.append("parse gate failed")
        if no_tests:
            tests_ran.append(("--no-tests", "skipped"))
        else:
            names = _test_names(files, sha)
            if not names:
                tests_ran.append(("(none selected)", "no test touches the changed files"))
            elif len(names) > 25:
                failures.append(f"{len(names)} tests selected - too broad for the gate: pick them and run {TEST_RUNNER}")
            elif checkout is None:
                failures.append(f"tests need a checkout of {sha[:9]}: git worktree add --detach E:/FightCamp/wt/gate-{sha[:7]} "
                                f"{sha}, seed it (ops/Tools/seed_godot_cache.ps1), re-run the gate")
            else:
                ran, fails = gt.run_tests(checkout, names)
                tests_ran += ran
                failures += fails
    finally:
        if light:
            gt.force_rmtree(light)   # S249: the gate's temporary tree goes on every exit
    guard_io = io.StringIO()
    with contextlib.redirect_stdout(guard_io):
        guard_result = gt.guard_for(base, sha, prefix="DEFECT:", shrink=0.30)
    guard_output = guard_io.getvalue().splitlines()
    if guard_result:
        failures.extend(x.removeprefix("DEFECT:") for x in guard_output if x.startswith("DEFECT:"))
    loosened = _loosened_lines(base, sha, files)
    failures.extend(ownership)
    print("BRANCH GATE SUMMARY")
    print(f"Branch: {name} {sha[:9]}  base: {base[:9]} ({BASE_BRANCH})  layout: game at '{GAME_PREFIX or './'}', tests in {TESTS_DIR}/")
    for n in notes:
        print(n)
    print("Files changed (owned): " + (", ".join(owned_files) or "none"))
    print("Files changed (outside): " + (", ".join(outside) or "none"))
    print("Parse: " + ("FAIL" if "parse gate failed" in failures else "PASS") + f" ({len(changed_gd)} .gd, in {parse_where})"
          if changed_gd else "Parse: none (no changed .gd)")
    for line in parse_lines if "parse gate failed" in failures else parse_lines[:0]:
        print("  " + line)
    for tname, result in tests_ran:
        print(f"Test {tname}: {result}")
    for line in loosened:
        print(line)
    for line in guard_output:
        if not line.startswith("test kept:"):
            print(line)
    for f in failures:
        if f.startswith(("tests need", "test failed")) or "too broad" in f:
            print("DEFECT: " + f)
    print("Verdict: " + ("NOT MERGEABLE" if failures else "MERGEABLE"))
    return failures


def main(argv):
    if argv[:1] == ["branch"]:
        args = [a for a in argv[1:] if not a.startswith("--")]
        if len(args) != 2:
            print("usage: python ops/Tools/check_workflow.py branch <branch|origin/branch|sha> <TASK_id_or_file> [--no-tests]")
            return 2
        no_tests = "--no-tests" in argv
        try:
            bad = branch_gate(args[0], args[1], no_tests)
        except Exception as e:  # CHECKWF1: a crash must never read as a pass, and it says how to re-run
            cause = (str(e).splitlines() or [""])[0][:300]
            print(f"DEFECT: gate crashed: {type(e).__name__}: {cause}")
            print("Re-run: python ops/Tools/check_workflow.py " + " ".join(argv))
            print("Verdict: NOT MERGEABLE (the gate did not finish)")
            return 2
    else:
        bad = roadmap_defects() + ledger_defects()
    for b in bad:
        print("WORKFLOW DEFECT: " + b)
    print("CHECK_WORKFLOW defects=%d" % len(bad))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
