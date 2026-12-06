# GROUNDFIX4 - fix the ground INSTRUMENT before authoring another key (S602; Ziva; tools + one test)

Kind: measurement-tool fix + re-measure. No game look changes (GrappleDrawn / GrappleLimbs / GrapplePose untouched).
Model: Ziva (GDScript). Discipline: the ground's measuring tools (tools/groundview1_film.gd, tools/groundfix1_check.gd).
Worktree: E:/FightCamp/wt/ZIVA_LEAN, branch `ziva/groundfix4` off `ziva/groundfix3` (it carries the red test).

## METHOD (quote it in the result; from GROUNDFIX3, docs/GROUNDFIX3_RESULT.md)
"Ground truth work measures the DATA, not the drawn pair: GrapplePlayer's carried placement (`_place`) and GrappleLimbs are on
inside the tool's 'pure' arm, they are frame-rate dependent, and they decide the numbers - fix the instrument before authoring
another key." Claude's decision on GROUNDFIX3's open question: the PURE arm measures the data, with BOTH display layers OFF
(`_place_on = false`, `_limbs_on = false`); the GAME arm (`game=1`) keeps them, pinned to the game's step. The game's own look
(the pair drawn 9 cm off at a roll's end, easing over ~3 s) is a separate later question, not this task.

## The task (in order, each step measured)
1. `tools/groundview1_film.gd` and `tools/groundfix1_check.gd`: the pure arm turns both display layers off; every arm pins
   `step_dt` to 1/60 (the game's step; grapple_orbit.gd's game=1 already does). Print the arm and the step on the first line.
2. `tests/grapple_roll_memory_test.gd` (from ziva/groundfix3) goes GREEN on the pure arm: whole == alone within 1 cm; it now also
   asserts the same numbers at --fixed-fps 30 and 120 (the instrument no longer depends on frame rate). Add it to the tests the
   ground work runs (not the nightly list change: say where).
3. RE-MEASURE with the fixed instrument: GROUNDVIEW1's 195 (the count: how many pass now), the 13 card moves, 989 authored, pos_99,
   pos_376, 1359 authored. A before / after table. Say plainly which of GROUNDFIX1/2's claims still hold.
4. RE-PROJECT the 182 from the new numbers (GROUNDFIX2's depth bands), honestly.

## Contract
OWNS: tools/groundview1_film.gd, tools/groundfix1_check.gd, tests/grapple_roll_memory_test.gd, docs/GROUNDFIX4_RESULT.md
RED_TEST: tests/grapple_roll_memory_test.gd (red on main's instrument: 13.2 v 4.0, 9.1 v 3.4 at 60 fps)
REGRESSION: `TESTS="grapple_roll_memory_test bjj_match_test bjj_mat_test file_limits_test" JOBS=1 sh tools/run_tests.sh`
VISUAL: none.

## Rules
Nothing opens on the monitors; headless, --audio-driver Dummy, one Godot job at a time; no script over 500 lines; scripts/grapple
untouched; never edit assets/grapplemap/graph.json. Commit by pathspec on ziva/groundfix4 after each step and push; never merge.
Write docs/GROUNDFIX4_RESULT.md with RESULT lines and end with GROUNDFIX4 DONE or GROUNDFIX4 FAILED: reason.
