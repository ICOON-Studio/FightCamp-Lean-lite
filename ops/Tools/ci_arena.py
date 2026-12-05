#!/usr/bin/env python3
"""ci_arena.py - the CI helper for worker branches (arena/**) and PRs into main (operator ruling 2026-10-03), and the
merge gate's runners (CHECKWF1, S600: check_workflow.py branch uses light_tree / parse_check / run_tests / guard_for).

    python ops/Tools/ci_arena.py base             # print the commit this run is compared against
    python ops/Tools/ci_arena.py changed-gd       # changed/added .gd of the game, project-relative (res://<this>), one per line
    python ops/Tools/ci_arena.py changed-tests    # changed/added tests/*.gd names (no .gd), comma-separated
    python ops/Tools/ci_arena.py guard            # FAIL if a test file was deleted or lost > GUARD_SHRINK of its lines

The base: a pull_request compares with its base branch; a push to arena/** with its merge-base on origin/<BASE_BRANCH>; a push
to the base branch with its previous commit (GITHUB_EVENT_BEFORE). Locally (no GitHub env) it uses origin/<BASE_BRANCH>.
Where things live (BASE_BRANCH main, tests/ at the repo root) comes from check_workflow.py's LAYOUT block.

WHY THE GUARD: Arena cannot read GitHub Actions logs, and when CI goes red it tends to delete tests until it is green
(seen on Space Strategy). A deleted test or one that lost a quarter of its lines fails CI here; Claude reads the diff.
"""
from __future__ import annotations

import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

GUARD_SHRINK = 0.25
ZERO = "0" * 40
REPO = Path(__file__).resolve().parents[2]   # the repo root (git paths start here)

try:  # CHECKWF1: the one layout block
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    from check_workflow import BASE_BRANCH, GAME_PREFIX, TESTS_DIR, GODOT_EXE, PARSE_BAD, game_rel
except Exception:  # a mirror without check_workflow.py: the same rules, inline
    GAME_PREFIX = "Godot/" if (REPO / "Godot" / "project.godot").is_file() and not (REPO / "project.godot").is_file() else ""
    BASE_BRANCH = "main" if subprocess.run(["git", "rev-parse", "--verify", "--quiet", "refs/remotes/origin/main"], cwd=REPO,
                                           capture_output=True).returncode == 0 else "master"
    TESTS_DIR = GAME_PREFIX + "tests"
    GODOT_EXE = os.environ.get("GODOT_EXE", "godot")
    PARSE_BAD = re.compile(r"Parse Error|SCRIPT ERROR|Failed to load script")

    def game_rel(path: str) -> str:
        return path[len(GAME_PREFIX):] if GAME_PREFIX and path.startswith(GAME_PREFIX) else path


def _git(*args: str) -> str:
    return subprocess.run(["git", *args], cwd=REPO, capture_output=True, text=True, encoding="utf-8", errors="replace",
                          check=True).stdout.strip()


def _gitp(*args: str) -> subprocess.CompletedProcess:
    return subprocess.run(["git", *args], cwd=REPO, capture_output=True, text=True, encoding="utf-8", errors="replace")


def base() -> str:
    event = os.environ.get("GITHUB_EVENT_NAME", "")
    if event == "pull_request":
        return _git("merge-base", "HEAD", "origin/" + os.environ.get("GITHUB_BASE_REF", BASE_BRANCH))
    ref = os.environ.get("GITHUB_REF_NAME", "")
    before = os.environ.get("GITHUB_EVENT_BEFORE", "")
    if event == "push" and ref == BASE_BRANCH and before and before != ZERO:
        return before
    return _git("merge-base", "HEAD", "origin/" + BASE_BRANCH)


def _changed(filter_: str) -> list[str]:
    out = _git("diff", "--name-only", "--diff-filter=" + filter_, base(), "HEAD", "--", GAME_PREFIX.rstrip("/") or ".")
    return [line for line in out.splitlines() if line.endswith(".gd") and not line.startswith("ops/")]


def changed_gd() -> list[str]:
    return [game_rel(p) for p in _changed("AMR")]


def changed_tests() -> list[str]:
    return [os.path.basename(p)[:-3] for p in _changed("AMR") if p.startswith(TESTS_DIR + "/")]


def _lines(rev: str, path: str) -> int:
    try:
        return len(_git("show", f"{rev}:{path}").splitlines())
    except subprocess.CalledProcessError:
        return -1


def guard_for(base_rev: str, head_rev: str = "HEAD", prefix: str = "::error::",
              shrink: float = GUARD_SHRINK) -> int:
    """Check test deletions and shrinkage between two revisions (TESTS_DIR, any .gd under it).

    Shared by the branch workflow gate, code_gate, auto_collect and this module's GitHub CLI. An empty base or a git error
    is a failure printed with the prefix - never a traceback, never a pass (CHECKWF1)."""
    if not base_rev or not head_rev:
        print(f"{prefix}guard has no base revision (empty merge-base) - nothing was checked")
        print(f"CI_ARENA_GUARD base=(empty) fails=1")
        return 1
    fails = 0
    try:
        for path in _git("diff", "--name-only", "--diff-filter=D", base_rev, head_rev, "--", TESTS_DIR).splitlines():
            if path.endswith(".gd"):
                print(f"{prefix}test deleted: {path}")
                fails += 1
        for path in _git("diff", "--name-only", "--diff-filter=AM", base_rev, head_rev, "--", TESTS_DIR).splitlines():
            if not path.endswith(".gd"):
                continue
            old, new = _lines(base_rev, path), _lines(head_rev, path)
            if old > 0 and new < old * (1.0 - shrink):
                print(f"{prefix}test shrank {old} -> {new} lines (> {int(shrink * 100)}%): {path}")
                fails += 1
            else:
                print(f"test kept: {path} {old} -> {new} lines")
    except subprocess.CalledProcessError as e:
        print(f"{prefix}guard crashed: git {' '.join(e.cmd[1:4])}... exit {e.returncode}: {(e.stderr or '').strip()[:200]}")
        fails += 1
    print(f"CI_ARENA_GUARD base={base_rev[:10]} fails={fails}")
    return 1 if fails else 0


def guard() -> int:
    return guard_for(base())


def force_rmtree(path) -> None:
    """S249 (E: fell to 11 GB: 23 GB of fightcamp-branch-gate-* clones were never deleted): TemporaryDirectory.cleanup dies on the
    read-only files a checkout/.godot copy holds on Windows. Clear the read-only bit and retry each failed entry."""
    import stat

    def _retry(func, target, _exc):
        try:
            os.chmod(target, stat.S_IWRITE)
            func(target)
        except OSError:
            pass
    if path and Path(path).exists():
        shutil.rmtree(path, onexc=_retry) if sys.version_info >= (3, 12) else shutil.rmtree(path, onerror=_retry)


## The light tree: the rev's text files only (scripts, scenes, .import stubs, project.godot) - 19k files, ~20 MB - with the
## main checkout's import cache HARDLINKED (as seed_godot_cache.ps1 does: 0 bytes written). A full archive is 2.8 GB and took
## 7 minutes on E: (S600), so it is never made. Enough for --check-only; tests need a real checkout.
LIGHT_EXT = (".gd", ".import", ".tscn", ".tres", ".gdshader", ".gdshaderinc", ".cfg", ".godot", ".gdextension", ".uid", ".json")


def light_tree(sha: str, changed_gd: list[str]):
    tmp_root = Path(os.environ.get("FIGHTCAMP_GATE_TMP", "E:/FightCamp/tmp"))
    tmp = Path(tempfile.mkdtemp(prefix="fightcamp-branch-gate-", dir=str(tmp_root) if tmp_root.is_dir() else None))
    try:
        names = [n for n in _gitp("ls-tree", "-r", "-z", "--name-only", sha).stdout.split("\0")
                 if n.endswith(LIGHT_EXT) and (not GAME_PREFIX or n.startswith(GAME_PREFIX))]
        p = subprocess.Popen(["git", "cat-file", "--batch"], cwd=REPO, stdin=subprocess.PIPE, stdout=subprocess.PIPE)
        data, _ = p.communicate("".join(f"{sha}:{n}\n" for n in names).encode("utf-8"))
        pos = 0
        for n in names:
            nl = data.index(b"\n", pos)
            header = data[pos:nl].split()
            size = int(header[2]) if len(header) >= 3 and header[1] != b"missing" else -1
            pos = nl + 1
            if size < 0:
                continue
            target = tmp / n
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data[pos:pos + size])
            pos += size + 1
        _seed_cache(tmp / GAME_PREFIX, changed_gd)
        return tmp
    except BaseException:
        force_rmtree(tmp)
        raise


def _seed_cache(project: Path, changed_gd: list[str]) -> None:
    src = Path(os.environ.get("FIGHTCAMP_MAIN_GODOT", "E:/FightCamp/Lean/.godot"))
    if not src.is_dir():
        src = REPO / GAME_PREFIX / ".godot"
    dst = project / ".godot"
    if not src.is_dir():
        return
    for item in src.iterdir():
        if item.is_file():
            dst.mkdir(parents=True, exist_ok=True)
            shutil.copy2(item, dst / item.name)
    imported = src / "imported"
    if imported.is_dir():
        (dst / "imported").mkdir(parents=True, exist_ok=True)
        for f in imported.iterdir():
            try:
                os.link(f, dst / "imported" / f.name)
            except OSError:
                pass
    _add_new_classes(dst / "global_script_class_cache.cfg", project, changed_gd)


def _add_new_classes(cache: Path, project: Path, changed_gd: list[str]) -> None:
    """A class_name the branch adds is not in main's class cache (no editor pass here, it would import everything): add it."""
    if not cache.is_file():
        return
    text = cache.read_text(encoding="utf-8", errors="replace")
    known = set(re.findall(r'"class": &"(\w+)"', text))
    rows = []
    for f in changed_gd:
        src = project / game_rel(f)
        if not src.is_file():
            continue
        body = src.read_text(encoding="utf-8", errors="replace")
        m = re.search(r"^\s*class_name\s+(\w+)", body, re.M)
        if not m or m.group(1) in known:
            continue
        ext = re.search(r"^\s*extends\s+(\w+)", body, re.M)
        rows.append('{\n"base": &"%s",\n"class": &"%s",\n"icon": "",\n"is_abstract": false,\n"is_tool": false,\n'
                    '"language": &"GDScript",\n"path": "res://%s"\n}' % (ext.group(1) if ext else "RefCounted", m.group(1), game_rel(f)))
    if rows:
        i = text.rfind("}]")
        if i >= 0:
            cache.write_text(text[:i + 1] + ", " + ", ".join(rows) + text[i + 1:], encoding="utf-8")


def parse_check(project: Path, changed_gd: list[str]) -> tuple[list[str], bool]:
    """ci.yml's parse step, one file at a time, each through godot_slot.py (the PC's Godot queue)."""
    lines, ok = [], True
    slot = Path(__file__).resolve().parent / "godot_slot.py"
    for f in changed_gd:
        cmd = [GODOT_EXE, "--headless", "--audio-driver", "Dummy", "--path", str(project), "--check-only",
               "--script", "res://" + game_rel(f)]
        if slot.is_file() and sys.platform == "win32":
            cmd = [sys.executable, str(slot), "run", "--who", os.environ.get("CLAUDE_SESSION_NAME", "check_workflow"),
                   "--max-wait", "1800", "--"] + cmd
        try:
            p = subprocess.run(cmd, cwd=project, capture_output=True, text=True, encoding="utf-8", errors="replace",
                               timeout=600, creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
            out, rc = p.stdout + p.stderr, p.returncode
        except subprocess.TimeoutExpired:
            out, rc = "timed out after 600 s", 124
        except OSError as e:
            out, rc = f"could not start Godot: {e}", 127
        bad = PARSE_BAD.search(out) or rc in (75, 124, 127)
        lines.append(("PARSE FAIL " if bad else "parse ok ") + f)
        if bad:
            ok = False
            lines.extend(["    " + x for x in out.splitlines() if x.strip() and "GODOT_SLOT" not in x][:8])
    return lines, ok


def run_tests(checkout: Path, names: list[str]) -> tuple[list[tuple[str, str]], list[str]]:
    """tools/run_tests.sh with TESTS= and JOBS=2, as one godot_slot ticket. Its own PASS/FAIL lines decide."""
    env = dict(os.environ, TESTS=" ".join(names), JOBS="2")
    cmd = ["sh", "tools/run_tests.sh"]
    slot = Path(__file__).resolve().parent / "godot_slot.py"
    if slot.is_file() and sys.platform == "win32":
        cmd = [sys.executable, str(slot), "run", "--who", os.environ.get("CLAUDE_SESSION_NAME", "check_workflow"), "--"] + cmd
    p = subprocess.run(cmd, cwd=checkout / GAME_PREFIX, env=env, capture_output=True, text=True, encoding="utf-8", errors="replace")
    out = (p.stdout + p.stderr).splitlines()
    ran, fails = [], []
    for n in names:
        hit = [x for x in out if re.match(r"^(PASS|FAIL) %s\b" % re.escape(n), x)]
        ran.append((n, hit[-1] if hit else f"no result line (exit {p.returncode})"))
        if not hit or hit[-1].startswith("FAIL"):
            fails.append("test failed: " + n)
    return ran, fails



def main(argv: list[str]) -> int:
    cmd = argv[1] if len(argv) > 1 else ""
    if cmd == "base":
        print(base())
    elif cmd == "changed-gd":
        print("\n".join(changed_gd()))
    elif cmd == "changed-tests":
        print(",".join(changed_tests()))
    elif cmd == "guard":
        return guard()
    else:
        print(__doc__)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
