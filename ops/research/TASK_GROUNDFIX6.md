# GROUNDFIX6 - teach the suggester the separation, then clean the POSITIONS automatically (S602; Ziva)

Kind: authoring-tool change + an automated sweep on the data. Nothing enters the game (no script in scripts/ reads authored/).
Model: Ziva (Python tool + GDScript check). Discipline: two bodies in contact (BJJ), tooling.
Worktree: E:/FightCamp/wt/ZIVA_LEAN, branch `ziva/groundfix6` off origin/main (GROUNDFIX5 merged).

## Why
docs/GROUNDFIX5_RESULT.md (read it whole): on the data the lever is SEPARATING THE PAIR along the deepest limb-in-trunk normal
(pos_99 5.4 -> 1.0 in one pass), with the owner rule (the limb's owner moves along +n, the trunk's owner along -n; backwards closes
the pair by the full offset). The suggester only keys the limb and stalls (7.4 -> 5.4 in four passes). Every move is bounded by its
two end POSITIONS (989 stops at 3.9 because its last keyframe is position 62 at 4.5), and channel offsets are 0 at a move's ends.
By hand the library is 60+ h; automated ~1.8 h of machine.

## The task
1. `tools/groundfix1_author.py --suggest`: for a limb-in-trunk violation, propose the pair separation (half the depth on each man,
   owner rule), keeping the existing limb keys; in position mode one key. Unit-check the owner rule on pos_99's trace (it must
   reproduce GROUNDFIX5's kept 1.0 cm result from the p4 state in ONE automated pass).
2. An automated sweep tool (tools/groundfix6_sweep.py): for every POSITION the 186 failing moves start or end on, trace -> suggest
   -> author -> measure, at most 3 passes each, write assets/grapplemap/authored/pos_<id>.json only where it passes. Machine only.
3. A count: positions passing before / after; then GROUNDVIEW1's 195 re-counted with every authored position applied at the moves'
   ends (start_pos / end_pos) and no move keys - how many moves pass on their positions alone.
4. Contact sheets (top + side) for 10 positions picked at random from the passers, opened by you: contact kept, nobody through the
   mat, no limb stretched.

## Contract
OWNS: tools/groundfix1_author.py, tools/groundfix6_sweep.py, assets/grapplemap/authored/pos_*.json, docs/groundfix6/**, docs/GROUNDFIX6_RESULT.md
RED_TEST: `python tools/groundfix1_author.py --suggest docs/groundfix5/trace_pos99_p4.txt ...` proposes no separation on main (stalls at 5.4).
REGRESSION: `TESTS="grapple_roll_memory_test bjj_match_test bjj_mat_test file_limits_test" JOBS=1 sh tools/run_tests.sh`; pos_99 and 989 authored stay as GROUNDFIX5 left them or better.
VISUAL: the 10 contact sheets, opened by you.

## Rules
Nothing opens on the monitors; one Godot job at a time through ops/Tools/godot_slot.py; watchdog before the sweep (RED = stop);
no script over 500 lines; scripts/grapple and graph.json untouched. Commit by pathspec after each step and push; never merge.
docs/GROUNDFIX6_RESULT.md with RESULT lines, ending GROUNDFIX6 DONE or GROUNDFIX6 FAILED: reason.
