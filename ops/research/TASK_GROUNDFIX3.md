# GROUNDFIX3 - the ground pose's roll memory: a sweep that ends 13 cm inside the other man (S602; GDScript, one module)

Kind: game code fix (scripts/grapple/GrapplePose.gd) + a test that goes red first. Nothing else in the fight changes.
Model: Ziva (GDScript). Discipline: 3D pose solving for two bodies in contact (BJJ).
Worktree: E:/FightCamp/wt/ZIVA_LEAN, a NEW branch `ziva/groundfix3` off origin/main (`git fetch --no-write-fetch-head origin main`,
`git switch -c ziva/groundfix3 origin/main`).

## Why
His ground asks (5 Dec): a top-down mat camera ("yes it looks fine"), escapes as right / wrong step sequences. GROUNDFIX2
(docs/GROUNDFIX2_RESULT.md - read it whole, merged 22ad9edd8) authored the hard butterfly sweep 1359: the parked limb went 17.9 -> 2.8 cm,
but the torso-in-torso number went 5.5 -> 13.2 cm, all in the last 0.1 s. THE TAIL TEST: the same authored sweep's last keyframes
played alone read 4.0 cm torso; the whole roll read 13.2 cm at the same keyframe. The difference is GrapplePose's memory: `trunk()`
(GrapplePose.gd ~line 218) keeps a trunk turning the long way past 180 deg and unwinds it over UNWIND_S, and `_mem` carries that
through a roll, so where the unwind lands depends on the path, not the pose. GROUNDFIX2's re-projection: without this fix about two
thirds of the 182 moves cannot be cleaned.

## The task
1. RED FIRST: a test (tests/grapple_roll_memory_test.gd) that plays assets/grapplemap/authored/1359.json whole and its last keyframes
   (u 12.75-13) alone through the same GrapplePose path tools/groundfix1_check.gd uses, and fails when the end pose differs by more
   than 1 cm torso-in-torso between the two (main: 13.2 v 4.0 -> red). Print `GF3_TAIL whole <x> alone <y>`.
2. FIX in GrapplePose.gd only: the trunk's turn must come from the pose (the data), with the memory used only to keep a turn
   continuous through the 180 deg flip - e.g. finish the unwind before a move's last keyframe, or reset `_mem`'s trunk on a move's end
   keyframe / a position join, or cap the carried turn. Pick the smallest change that makes the tail test pass; say why.
3. REGRESSION: the moves that are clean today stay clean - tools/groundfix1_check.gd on 989 (authored, 1.2 cm), pos_99 (1.7), and the
   15 GROUNDVIEW1 card moves measured before / after (a table: none may get worse than +0.5 cm); and a full roll (any 360 deg move in
   GROUNDVIEW1's count) must not snap: pop <= 3 cm between frames.

## Contract
OWNS: scripts/grapple/GrapplePose.gd, tests/grapple_roll_memory_test.gd, docs/GROUNDFIX3_RESULT.md
RED_TEST: tests/grapple_roll_memory_test.gd (red on main: whole 13.2 v alone 4.0 cm)
REGRESSION: `TESTS="grapple_roll_memory_test bjj_match_test bjj_mat_test file_limits_test" JOBS=1 sh tools/run_tests.sh`, plus the
before / after table from groundfix1_check.gd
VISUAL: none required (the numbers carry it); if you render, only on the hidden desktop.

## Rules
Nothing opens on the monitors: headless with --audio-driver Dummy, one Godot job at a time; no script over 500 lines (GrapplePose.gd
is 447: stay under). Never edit assets/grapplemap/graph.json. Commit by pathspec on ziva/groundfix3 and push; never merge. Write
docs/GROUNDFIX3_RESULT.md with RESULT lines and end with GROUNDFIX3 DONE or GROUNDFIX3 FAILED: reason.
