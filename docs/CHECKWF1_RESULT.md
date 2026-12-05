# CHECKWF1 - the branch check works on this repo again (S600)

Worker CHECKWF1, branch `checkwf1` (off origin/main 6ce8d2413), not merged. Files: ops/Tools/check_workflow.py (471 lines),
ops/Tools/ci_arena.py (278), ops/Tools/auto_collect.py, ops/Tools/test_check_workflow_gate.py (new, the tool tests),
this file.

## RED on main (both crash today)
`python ops/Tools/check_workflow.py branch nightred598 NIGHTRED598 --no-tests`:
```
  File "ops\Tools\ci_arena.py", line 67, in guard_for
    for path in _git("diff", "--name-only", "--diff-filter=D", base_rev, head_rev, "--", "Godot/tests").splitlines():
subprocess.CalledProcessError: Command '['git', 'diff', '--name-only', '--diff-filter=D', '', 'nightred598', '--', 'Godot/tests']' returned non-zero exit status 128.
```
`python ops/Tools/check_workflow.py branch origin/nightred598 NIGHTRED598 --no-tests`:
```
  File "ops\Tools\check_workflow.py", line 210, in _fill_gate_clone
    archive = subprocess.run(cmd, cwd=ROOT, capture_output=True, check=True).stdout
subprocess.CalledProcessError: Command '['git', 'archive', 'origin/origin/nightred598']' returned non-zero exit status 128.
```
(`--no-tests` already existed on the command line.)

## What changed
- LAYOUT block at the top of check_workflow.py: `GAME_PREFIX` ("" here; "Godot/" only when only Godot/project.godot exists),
  `BASE_BRANCH` (main; master only when no main), `TESTS_DIR`, `SCRIPTS_DIR`, `GODOT_EXE`, `PARSE_CHECK`, `TEST_RUNNER`,
  `game_rel()`. ci_arena.py and auto_collect.py import it (ci_arena keeps an inline fallback for a mirror without the file).
  Every `Godot/` literal and `master` goes through it. git runs from the repo root (it ran from ops/).
- Rev: `nightred598`, `origin/nightred598` and a full sha resolve to one commit (`resolve_rev`); local v origin
  disagreeing is printed as a NOTE. Base = `git merge-base origin/main <sha>`; a branch already merged is compared with its
  fork point (the merge commit's first parent) so its files can still be checked; an empty base is a printed DEFECT.
- Owned files: `## Owned files` / `## OWNED FILES` (any case; bullets, backticks or a comma list) PLUS the `## Contract`
  OWNS (brief_contract.py). "NOT x/y", "never x/y", "no x/y" in the section are dropped (WALK6's brief said "NOT
  scripts/fight3d" and the reader had taken it as owned). The owned list prints once, not on every line.
- Parse check: this repo has no tools/check_scripts.py (the old repo's). The gate uses ci.yml's own step - Godot
  `--headless --audio-driver Dummy --check-only --script res://<file>` per changed .gd, each through ops/Tools/godot_slot.py,
  failing on "Parse Error|SCRIPT ERROR|Failed to load script" or a slot give-up / timeout. It runs in the branch's own
  checkout when one has HEAD == the commit (an agent's seeded worktree), else in a LIGHT TREE: the commit's text files only
  (.gd .tscn .tres .import .uid .cfg .json project.godot, ~19k files ~20 MB via one `git cat-file --batch`) with main's
  .godot/imported HARDLINKED (0 bytes, as seed_godot_cache.ps1) and any new class_name added to the copied class cache.
  The old full `git archive` is gone: measured here at 2.8 GB / 7 minutes on E:. The tree is deleted on every exit.
- Tests (only without --no-tests): `TESTS="..." JOBS=2 sh tools/run_tests.sh` in the branch's checkout as one godot_slot
  ticket; its own PASS/FAIL lines decide. No checkout of the commit, or more than 25 selected tests, is a DEFECT with the
  command to run (never a silent skip, which the old "TOO BROAD - Claude picks" was).
- Guard (ci_arena.guard_for, shrink rule kept): tests/ instead of Godot/tests; an empty base or a git error prints a DEFECT
  and fails - it never raises and never passes.
- Any crash: `DEFECT: gate crashed: <Type>: <one line>`, the exact re-run command, exit 2 (0 MERGEABLE, 1 NOT MERGEABLE).
- auto_collect.py: ALLOWED / the new-test rule / origin/<base> / the push read the layout block; `--help` prints and exits 0.
  Unattended merging untouched (still off).

## Verdicts on real branches (all --no-tests)
- `nightred598`: NOTE already merged into main by fc35df7e9 - compared with its fork point 8e96079f9. Parse PASS (50 .gd, in
  the light tree), CI_ARENA_GUARD fails=0, **Verdict: NOT MERGEABLE** - 20 files outside its OWNS:
  ops/Tools/cascadeur/overhand1/install.py, ops/Tools/cascadeur/overhand2/install.py, scripts/rules/fight4/F4Clinch.gd,
  F4Core.gd, F4Pure.gd, F4Rules.gd, scripts/ui/Main.gd, tests/corner_bar_test.gd, grey_reason_test.gd, ko_continues_test.gd,
  no_pronoun_test.gd, one_look_test.gd, side_panel_test.gd, sound_bank_test.gd, tools/exchflow_close.py, exchflow_fix.py,
  layerdata_io.py, layerdata_roots.py, pics2d_life_feet.py, pics2d_women_set.py.
  Is the list right? Yes, against what is machine-readable: every one is in NIGHTRED598's own commit 5703a94f4 (checked with
  git log per file), none is in its Contract OWNS or the `## OWNED FILES` paths. Part of it is covered by the brief's PROSE
  ("the scripts the pronoun and file-limit tests name" - the tools/*.py, ops/Tools/cascadeur/*, F4*.gd and Main.gd edits are
  probably those) and the seven tests are its REGRESSION list, which the worker edited; a gate cannot read "the scripts the
  tests name". So the verdict is correct for the brief as written; Claude's by-hand merge stands as Claude's call.
- `origin/nightred598`: the same commit 3ec299585, the same lines, the same verdict (no origin/origin/).
- `3ec299585938b3d0de7dbabbb671519a62319abd` (full sha): the same verdict.
- `walk6` (not merged): base 522377b6d, Parse PASS (8 .gd, light tree), guard fails=0, **Verdict: NOT MERGEABLE** - 37 files
  outside: walk6 is stacked on walk5, which is not on main, so walk5's files (docs/walk5/*, ops/Tools/cascadeur/walk5/*,
  tools/walk5_*.gd, tests/walk_stop_test.gd, the st_*_e.res takes) come with it. Right: they would land unchecked with it.
- MUTANT delete (scratch worktree E:/FightCamp/wt_tmp/checkwf1, never pushed, deleted tests/palette_guard_test.gd):
  `DEFECT:test deleted: tests/palette_guard_test.gd`, CI_ARENA_GUARD fails=1, **Verdict: NOT MERGEABLE**.
- MUTANT gut (tests/sound_bank_test.gd to 3 lines): `DEFECT:test shrank 397 -> 3 lines (> 30%): tests/sound_bank_test.gd`,
  Parse PASS (1 .gd), CI_ARENA_GUARD fails=1, **Verdict: NOT MERGEABLE**.
- The scratch worktree is removed (`git worktree remove`), both mutant branches deleted, no fightcamp-branch-gate-* left.

## RESULT lines
RESULT: python ops/Tools/check_workflow.py branch nightred598 NIGHTRED598 --no-tests -> Verdict: NOT MERGEABLE (20 files outside OWNS; Parse PASS 50 .gd; CI_ARENA_GUARD fails=0) - no traceback
RESULT: python ops/Tools/check_workflow.py branch origin/nightred598 NIGHTRED598 --no-tests -> same commit 3ec299585, same verdict - no traceback
RESULT: python ops/Tools/check_workflow.py branch walk6 WALK6 --no-tests -> Verdict: NOT MERGEABLE (walk5's unmerged files outside OWNS; Parse PASS 8 .gd; guard fails=0)
RESULT: mutant delete -> DEFECT:test deleted: tests/palette_guard_test.gd / Verdict: NOT MERGEABLE
RESULT: mutant gut -> DEFECT:test shrank 397 -> 3 lines (> 30%): tests/sound_bank_test.gd / Verdict: NOT MERGEABLE
RESULT: python ops/Tools/check_workflow.py -> CHECK_WORKFLOW defects=0 (the same as before the change)
RESULT: python ops/Tools/test_check_workflow_gate.py -> CHECK_WORKFLOW_GATE_TEST cases=20 failures=0
RESULT: python ops/Tools/auto_collect.py --help -> doc, exit 0; python ops/Tools/auto_collect.py 481 --any-state -> NOT ELIGIBLE (8 reasons), no crash; selftest -> AUTO_COLLECT_SELFTEST cases=10 failures=0
RESULT: code_gate.py / collect_ready.py still import ci_arena; ci_arena.py base / changed-tests / guard run (fails=0)

## Prior research
`prior_research.py check_workflow branch gate ci_arena guard`: WORKFLOW_FULL_S597.md and RULES_HISTORY.md (the six controls of
S115 - the gate exists because agents deleted tests to go green and touched files outside their task), S216 / S264 digests
(the gate's last clean runs were on the old repo's cursor/ and qwen/ branches, MIXAMO1A "Parse PASS, CI_ARENA_GUARD fails=0,
MERGEABLE"). Nothing there contradicts the change; the shrink rule (30% in the gate, 25% in CI) is kept as it was.

## Notes for Claude
- The tool tests sit beside test_agent_comms_evidence.py (ops/Tools/test_*.py, a standalone script that builds temp git repos).
  They go red on main (the old check_workflow has no resolve_rev / gate_base / GateDefect).
- `check_workflow.py branch` without --no-tests on a branch that has no checkout prints the worktree command and fails: the
  tests need a full checkout and the gate will not make a 2.8 GB one by itself.
- Not changed: rule_guard still treats `check_workflow.py branch` as a heavy job (it is: it may start Godot).

CHECKWF1 DONE
