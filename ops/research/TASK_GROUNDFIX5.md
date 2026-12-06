# GROUNDFIX5 - time ONE authoring pass on the DATA: the shrimp escape 989 to the bar (S602; Ziva)

Kind: authoring trial + measurement on the fixed instrument. Nothing enters the game.
Model: Ziva (GDScript + the Python authoring tool). Discipline: two bodies in contact (BJJ).
Worktree: E:/FightCamp/wt/ZIVA_LEAN, branch `ziva/groundfix5` off origin/main (b62cd81a5 or later).

## Why
docs/GROUNDFIX4_RESULT.md (read it whole): with the instrument fixed, 989 authored reads 6.3 cm parked on the data (bar 2.0), pos_99
7.4; GROUNDFIX1's one pass moved the data 10.8 -> 6.3. GROUNDFIX2's clock and yield table are void. Before any hours are promised for
the 186 failing moves, measure what it really costs to bring ONE move to the bar on the data.

## The task
1. pos_99 first (989 starts on it): author it to <= 2.0 cm parked on the pure arm, contact kept. Count passes and wall-clock minutes.
2. 989 on the new pos_99: author to <= 2.0 cm parked, torso <= 3, pop <= 3, joins <= 1 cm; it still reads as a shrimp escape.
   Five passes at most each; if not met, STOP and say what blocks.
3. The clock table (minutes per pass, passes per piece) and the re-projection for the 186 by GROUNDFIX4's depth bands, from this
   clock only.

## Contract
OWNS: assets/grapplemap/authored/989.json, assets/grapplemap/authored/pos_99.json, docs/groundfix5/**, docs/GROUNDFIX5_RESULT.md
RED_TEST: tools/groundfix1_check.gd id=989 authored on the pure arm reads 6.3 cm parked on main (over the 2.0 bar).
REGRESSION: `TESTS="grapple_roll_memory_test bjj_match_test bjj_mat_test file_limits_test" JOBS=1 sh tools/run_tests.sh`
VISUAL: top and side stills of 989 before / after on the hidden desktop, opened by you (contact kept, nobody inside the other).

## Rules
Nothing opens on the monitors; one Godot job at a time; no script over 500 lines; scripts/grapple untouched; graph.json never edited.
Commit by pathspec on ziva/groundfix5 after each step and push; never merge. docs/GROUNDFIX5_RESULT.md with RESULT lines, ending
GROUNDFIX5 DONE or GROUNDFIX5 FAILED: reason.
