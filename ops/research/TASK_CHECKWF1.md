# CHECKWF1 - the branch check works on THIS repo again (S600)

Kind: tool repair (python, ops/Tools). No game file, no Godot run unless the gate itself starts one test.
Model: claude-opus-5-5.
Discipline: workflow tooling.

## Why
ops/WORKFLOW.md s7: an agent branch is merged "by DIFF after `python ops/Tools/check_workflow.py branch <branch> <task>` passes".
On 5 Dec (S600) that command crashed on NIGHTRED598 with a traceback, twice:
- `git archive origin/origin/nightred598` (given `origin/nightred598` it prefixes `origin/` again);
- `git diff --name-only --diff-filter=D '' nightred598 -- Godot/tests` (an EMPTY base, and the old repo's path).
The tool was written for the old repo: `merge-base master`, a `Godot/` prefix on every path (`Godot/tests`, `Godot/scripts`,
`Godot/tools/check_scripts.py`, `Godot/tools/run_tests.py`). This repo's game is the ROOT (`tests/`, `scripts/`, `tools/`),
its branch is `main`, its runner is `sh tools/run_tests.sh` with `TESTS="a_test b_test" JOBS=2`. The same old paths sit in
ops/Tools/ci_arena.py (`guard_for`, changed-gd, changed-tests, `origin/master`) and ops/Tools/auto_collect.py leans on both.
Claude merged NIGHTRED598 after doing the gate by hand (no deleted test, colours compared by value, 16 tests on main).

## Do
1. RED first: `python ops/Tools/check_workflow.py branch nightred598 NIGHTRED598 --no-tests` and the same with
   `origin/nightred598` - both crash today (keep the tracebacks in the result). If there is no `--no-tests` flag on the command
   line, add it (branch_gate already takes `no_tests`).
2. One place for the layout: a small block at the top of check_workflow.py (and imported by ci_arena.py) - BASE_BRANCH (main,
   falling back to master only if main does not exist), GAME_PREFIX ("" here; "Godot/" only if `Godot/project.godot` exists),
   TESTS_DIR, the parse check (find what this repo has: `tools/check_scripts.py`, or a headless `--check-only` per file through
   ops/Tools/godot_slot.py - read tools/ and say which), the test runner line. Every `Godot/` literal and `master` goes through it.
3. Accept `nightred598`, `origin/nightred598` and a full sha as the branch; the base is `git merge-base origin/<BASE_BRANCH> <rev>`;
   an empty base is a printed DEFECT, never a crash.
4. The gate's parts on this repo: owned files v the task's `## OWNED FILES` / `## Contract` OWNS (both spellings), the deleted /
   gutted test guard (ci_arena.guard_for on `tests/`), the parse check of changed .gd, the selected tests (only with tests on).
   Any internal error prints `DEFECT: gate crashed: <one line>` and exits 2 - a crash must never read as a pass.
5. Prove it on real branches (all pushed): nightred598 (merged: expect a verdict; files outside its OWNS are listed - say what
   it lists and whether the list is right), walk6 (not merged), and two MUTANTS made in a scratch worktree under
   E:/FightCamp/wt_tmp/checkwf1 (never pushed): one deletes a test file, one empties a test to 3 lines - both must print DEFECT.
6. ops/Tools/auto_collect.py: make its eligibility read the same layout block; `python ops/Tools/auto_collect.py --help` and a
   dry run on a closed PR number must not crash (unattended merging stays OFF - change nothing about that).
7. Unit tests where the repo keeps tool tests (find them: ops/Tools/tests or ops/Tools/*_test.py; follow what is there) for the
   layout block, the rev normalising and the guard on a mutant.

## Feedback loops
None: no game value changes. One loop in the tool itself: a gate that fails closed on its own crash blocks every merge -> the
session bypasses it by hand -> the gate rots again: so a crash prints the one-line cause and the exact command to re-run.

## OWNED FILES
ops/Tools/check_workflow.py, ops/Tools/ci_arena.py, ops/Tools/auto_collect.py, their tests, docs/CHECKWF1_RESULT.md. Work in the
EXISTING seeded worktree E:/FightCamp/wt/nightred598 (its branch is merged; E: has 22 GB free, so no new worktree): make branch
checkwf1 off origin/main there. Commit by pathspec, push branch checkwf1, do NOT merge to main.
Never a bare stash / reset --hard / checkout . / clean; `git fetch` takes `--no-write-fetch-head`.

## Test command
python ops/Tools/check_workflow.py branch nightred598 NIGHTRED598 --no-tests

## Contract
- OWNS: ops/Tools/check_workflow.py, ops/Tools/ci_arena.py, ops/Tools/auto_collect.py, docs/CHECKWF1_RESULT.md
- RED_TEST: python ops/Tools/check_workflow.py branch nightred598 NIGHTRED598 --no-tests (a traceback on main today)
- REGRESSION: python ops/Tools/check_workflow.py (the roadmap / ledger checks print the same defects as before the change)
- VISUAL: none

## Prior research
Run `python ops/Tools/prior_research.py check_workflow branch gate ci_arena guard` and name what it adds. Read
ops/research/RULES_HISTORY.md for why the gate exists (agents deleting tests to go green; files outside the task's ownership).

## What would a human do?
A developer whose merge gate crashes does not merge around it twice: he points it at the repository it now lives in, and makes
its own failure loud.

## Prefab check
`git merge-base`, `git diff --name-status`, the existing guard_for logic (keep its shrink rule), tools/run_tests.sh's TESTS=.

## Acceptance
The two RED tracebacks; the verdict lines for nightred598, origin/nightred598, walk6 and both mutants; the regression line; the
tool tests' pass line; pushed. `RESULT:` lines. Print CHECKWF1 DONE or CHECKWF1 FAILED: <reason>.
