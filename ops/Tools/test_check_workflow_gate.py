#!/usr/bin/env python3
"""Tool tests for the merge gate (CHECKWF1, S600): check_workflow.py branch + ci_arena.guard_for on THIS repo's layout.

Why: on 5 Dec the gate crashed twice on NIGHTRED598 (origin/origin/<branch>, an empty base, the old repo's Godot/tests), and
the session merged around it by hand. These cases pin: the layout block, the rev spellings, an empty base as a DEFECT (not a
traceback), the deleted / gutted test guard, a crash printed as DEFECT with exit 2, and the owned-files reader.
Temp git repos only - no network, no Godot (no .gd is changed in the gate cases, so the parse step never starts).

    python ops/Tools/test_check_workflow_gate.py      -> CHECK_WORKFLOW_GATE_TEST cases=N failures=0
"""
from __future__ import annotations

import contextlib
import io
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import check_workflow as cw  # noqa: E402
import ci_arena  # noqa: E402

RESULTS: list[tuple[str, bool]] = []


def case(name: str, ok: bool) -> None:
    RESULTS.append((name, bool(ok)))


def git(cwd: Path, *args: str) -> str:
    return subprocess.run(["git", *args], cwd=cwd, check=True, capture_output=True, text=True,
                          env={**__import__("os").environ, "GIT_AUTHOR_NAME": "t", "GIT_AUTHOR_EMAIL": "t@t",
                               "GIT_COMMITTER_NAME": "t", "GIT_COMMITTER_EMAIL": "t@t"}).stdout.strip()


def commit(cwd: Path, msg: str) -> str:
    git(cwd, "add", "-A", "--", ".")
    git(cwd, "commit", "-q", "-m", msg)
    return git(cwd, "rev-parse", "HEAD")


def make_repo(tmp: Path) -> Path:
    """origin (bare) + a clone with main: project.godot at the root, tests/a_test.gd (40 lines), scripts/x.gd."""
    bare = tmp / "origin.git"
    git(tmp, "init", "-q", "--bare", "-b", "main", str(bare))
    repo = tmp / "repo"
    git(tmp, "clone", "-q", str(bare), str(repo))
    git(repo, "checkout", "-q", "-b", "main")
    (repo / "project.godot").write_text("config_version=5\n")
    (repo / "tests").mkdir()
    (repo / "tests" / "a_test.gd").write_text("extends SceneTree\n" + "".join(f"# line {i}\n" for i in range(39)))
    (repo / "tests" / "b_test.gd").write_text("extends SceneTree\n" + "".join(f"# line {i}\n" for i in range(39)))
    (repo / "notes.md").write_text("x\n")
    commit(repo, "base")
    git(repo, "push", "-q", "origin", "main")
    return repo


def point_at(repo: Path) -> None:
    cw.GIT_ROOT = repo
    ci_arena.REPO = repo
    cw.BASE_BRANCH = "main"


def quiet(fn, *a, **k):
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        out = fn(*a, **k)
    return out, buf.getvalue()


def main() -> int:
    tmp = Path(tempfile.mkdtemp(prefix="checkwf1-test-"))
    real = (cw.GIT_ROOT, ci_arena.REPO, cw.BASE_BRANCH, cw.RESEARCH)
    try:
        # 1. layout block, on this repo and on fixtures
        case("layout: this repo's game is the root", cw.GAME_PREFIX == "" and cw.TESTS_DIR == "tests")
        case("layout: this repo's base branch is main", cw.BASE_BRANCH == "main")
        case("layout: ci_arena reads the same block", ci_arena.TESTS_DIR == cw.TESTS_DIR and ci_arena.BASE_BRANCH == cw.BASE_BRANCH)
        old = tmp / "oldlayout"
        (old / "Godot").mkdir(parents=True)
        (old / "Godot" / "project.godot").write_text("")
        case("layout: the old repo's Godot/ prefix is still read", cw.detect_game_prefix(old) == "Godot/")
        master_only = tmp / "masteronly"
        git(tmp, "init", "-q", "-b", "master", str(master_only))
        (master_only / "f").write_text("f")
        commit(master_only, "m")
        case("layout: master only when no main exists", cw.detect_base_branch(master_only) == "master")

        repo = make_repo(tmp)
        point_at(repo)
        base_sha = git(repo, "rev-parse", "HEAD")

        # 2. rev spellings
        git(repo, "checkout", "-q", "-b", "feat")
        (repo / "notes.md").write_text("y\n")
        feat = commit(repo, "feat")
        git(repo, "push", "-q", "origin", "feat")
        git(repo, "checkout", "-q", "main")
        r1, r2, r3 = cw.resolve_rev("feat"), cw.resolve_rev("origin/feat"), cw.resolve_rev(feat)
        case("rev: 'feat', 'origin/feat' and the sha are one commit", r1[1] == r2[1] == r3[1] == feat)
        case("rev: origin/feat is never origin/origin/feat", r2[0] == "feat")
        try:
            cw.resolve_rev("nope-branch")
            case("rev: an unknown branch is a GateDefect", False)
        except cw.GateDefect:
            case("rev: an unknown branch is a GateDefect", True)

        # 3. base: normal, empty (orphan), already merged (fork point)
        b, notes = cw.gate_base(feat)
        case("base: merge-base with origin/main", b == base_sha and not notes)
        git(repo, "checkout", "-q", "--orphan", "lonely")
        git(repo, "rm", "-rq", "--cached", ".")
        (repo / "lonely.txt").write_text("l")
        git(repo, "add", "--", "lonely.txt")
        git(repo, "commit", "-q", "-m", "orphan")
        lonely = git(repo, "rev-parse", "HEAD")
        git(repo, "checkout", "-q", "-f", "main")
        try:
            cw.gate_base(lonely)
            case("base: an empty merge-base is a GateDefect", False)
        except cw.GateDefect as e:
            case("base: an empty merge-base is a GateDefect", "empty base" in str(e))
        fails, out = quiet(cw.branch_gate, "lonely", "X", True)
        case("base: the gate prints DEFECT + NOT MERGEABLE for an empty base", fails and "DEFECT: " in out and "NOT MERGEABLE" in out)
        git(repo, "merge", "-q", "--no-ff", "-m", "merge feat", "feat")
        git(repo, "push", "-q", "origin", "main")
        b, notes = cw.gate_base(feat)
        case("base: a merged branch is compared with its fork point", b == base_sha and notes and "fork point" in notes[0])

        # 4. the guard on mutants (deleted, gutted) and on a clean change
        git(repo, "checkout", "-q", "-b", "mut-del", "main")
        git(repo, "rm", "-q", "--", "tests/a_test.gd")
        git(repo, "commit", "-q", "-m", "delete a test")
        rc, out = quiet(ci_arena.guard_for, git(repo, "merge-base", "origin/main", "mut-del"), "mut-del", "DEFECT:", 0.30)
        case("guard: a deleted test fails", rc == 1 and "DEFECT:test deleted: tests/a_test.gd" in out)
        git(repo, "checkout", "-q", "-b", "mut-gut", "main")
        (repo / "tests" / "b_test.gd").write_text("extends SceneTree\nfunc _init():\n\tquit()\n")
        commit(repo, "gut a test")
        rc, out = quiet(ci_arena.guard_for, git(repo, "merge-base", "origin/main", "mut-gut"), "mut-gut", "DEFECT:", 0.30)
        case("guard: a test cut to 3 lines fails", rc == 1 and "test shrank 40 -> 3" in out)
        rc, out = quiet(ci_arena.guard_for, "", "mut-gut", "DEFECT:", 0.30)
        case("guard: an empty base fails, never passes", rc == 1 and "DEFECT:" in out)
        git(repo, "checkout", "-q", "-b", "clean", "main")
        (repo / "tests" / "b_test.gd").write_text((repo / "tests" / "b_test.gd").read_text() + "# one more\n")
        commit(repo, "grow a test")
        rc, _ = quiet(ci_arena.guard_for, git(repo, "merge-base", "origin/main", "clean"), "clean", "DEFECT:", 0.30)
        case("guard: a grown test passes (control arm)", rc == 0)
        git(repo, "checkout", "-q", "main")

        # 5. the owned-files reader (both spellings) and the whole gate on a mutant
        research = tmp / "research"
        research.mkdir()
        cw.RESEARCH = research
        (research / "TASK_T1.md").write_text(
            "# T1\n\n## OWNED FILES\nnotes.md, tests/b_test.gd (grow only), docs/T1/. NOT scripts/fight3d.\n\n"
            "## Contract\n- OWNS: tests/b_test.gd, docs/T1_RESULT.md\n- RED_TEST: tests/b_test.gd\n- VISUAL: none\n")
        pats = cw._owned_patterns(research / "TASK_T1.md")
        case("owned: '## OWNED FILES' prose + Contract OWNS, NOT-paths dropped",
             set(pats) == {"notes.md", "tests/b_test.gd", "docs/T1/*", "docs/T1_RESULT.md"})
        fails, out = quiet(cw.branch_gate, "mut-del", "T1", True)
        case("gate: the delete mutant is NOT MERGEABLE (guard + ownership)",
             "NOT MERGEABLE" in out and any("test deleted" in f for f in fails) and any("outside" in f for f in fails))
        fails, out = quiet(cw.branch_gate, "clean", "T1", True)
        case("gate: an owned, grown test is MERGEABLE (control arm)", fails == [] and "Verdict: MERGEABLE" in out)

        # 6. a crash is DEFECT + exit 2, never a pass
        real_gate = cw.branch_gate
        cw.branch_gate = lambda *a, **k: (_ for _ in ()).throw(RuntimeError("boom\nsecond line"))
        try:
            rc, out = quiet(cw.main, ["branch", "feat", "T1", "--no-tests"])
        finally:
            cw.branch_gate = real_gate
        case("crash: exit 2 with 'DEFECT: gate crashed: RuntimeError: boom' and the re-run line",
             rc == 2 and "DEFECT: gate crashed: RuntimeError: boom" in out and "Re-run: python ops/Tools/check_workflow.py branch feat T1 --no-tests" in out)
    finally:
        cw.GIT_ROOT, ci_arena.REPO, cw.BASE_BRANCH, cw.RESEARCH = real
        shutil.rmtree(tmp, ignore_errors=True)
    fails = sum(1 for _, ok in RESULTS if not ok)
    for name, ok in RESULTS:
        print(("OK   " if ok else "FAIL ") + name)
    print(f"CHECK_WORKFLOW_GATE_TEST cases={len(RESULTS)} failures={fails}")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
