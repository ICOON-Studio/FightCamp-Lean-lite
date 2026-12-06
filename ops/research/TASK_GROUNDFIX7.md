# GROUNDFIX7 - the head / face lever, the last positions, then the MOVES' own keys (S603; Ziva)

Kind: authoring-tool change + an automated sweep on the data. Nothing enters the game (no script in scripts/ reads authored/).
Model: Ziva (Python tool + GDScript check). Discipline: two bodies in contact (BJJ), tooling.
Worktree: E:/FightCamp/wt/ZIVA_LEAN. First `git fetch origin && git switch -c ziva/groundfix7 origin/main` (GROUNDFIX6 is merged
on main: 6e943f161). Leave the worktree's local project.godot change alone (never commit it).

## Why
docs/GROUNDFIX6_RESULT.md (read it whole). The separation lever works: 21 -> 109 of 203 positions pass, machine only, 1.4 h.
What blocks the rest (its own words): of the 94 positions still failing, **27 report HEAD or FACE inside the other man - a part the
suggester never keys** - 14 are also over the torso bar, the rest are deep multi-part stacks (10-16 cm) where one separation plus
the limb keys is not enough. And **positions alone pass only 18 of 195 moves**: two thirds of the library needs the moves' own keys.

## The task
1. THE HEAD / FACE LEVER (`tools/groundfix1_author.py --suggest`): a head-or-face-in-the-other-man trace line gets the pair
   separation with the same owner rule (the head's owner along +n, the other man along -n, half the depth each, contact kept),
   plus a small neck turn away from the other man only if the separation alone leaves it inside. Never a face key on its own
   ("eyes decide" stays for the LOOK; this is only for interpenetration). Unit-check it on 3 of the 27 head/face positions.
2. THE LAST POSITIONS: re-run `tools/groundfix6_sweep.py` on the 94 failures with the new lever and up to 5 passes (was 3).
   Write a position file only where it passes. Count before / after.
3. THE MOVES: a move sweep (tools/groundfix7_moves.py) for the moves whose two ends are authored and still fail: trace each move
   on the pure arm at its own keyframes -> suggest (limb keys + the separation per blocked u) -> author -> measure, at most 3
   passes, write `assets/grapplemap/authored/<move id>.json` only where the move passes. Clock it (median per move).
4. The 195 re-counted (positions + move keys). Report: how many pass, the clock, what blocks the rest (by kind).
5. Contact sheets (top + side) for 10 random passing MOVES (their middle frame) and 5 of the new head/face positions, opened by
   you: contact kept, nobody through the mat, no limb stretched, no head through a body.

## Feedback loops
A position fix changes the ends every move through it starts or stops on: re-measure a move only after its end positions are
final (positions first, then moves - never interleaved). A move key never rewrites a position file. Cap: 5 passes a position,
3 passes a move. One-rep trial before the full sweep: one position (head/face) and one move, end to end, timed.

## Contract
OWNS: tools/groundfix1_author.py, tools/groundfix6_sweep.py, tools/groundfix7_moves.py, assets/grapplemap/authored/*.json,
docs/groundfix7/**, docs/GROUNDFIX7_RESULT.md
RED_TEST: `tools/groundfix1_check.gd` on 3 head/face positions from docs/groundfix6/fails.json reads FAIL on main (the suggester
proposes no head / face key: `python tools/groundfix1_author.py --suggest <their trace>` shows none).
REGRESSION: `TESTS="grapple_roll_memory_test bjj_match_test bjj_mat_test file_limits_test" JOBS=1 sh tools/run_tests.sh`
VISUAL: the contact sheets above, opened by you.

Keep: pos_99, pos_376 and move 989 measure as GROUNDFIX5 / GROUNDFIX2 left them or better.

## Prior research
docs/GROUNDFIX6_RESULT.md, docs/GROUNDFIX5_RESULT.md, docs/GROUNDFIX4_RESULT.md (the instrument), ops/research/TASK_GROUNDFIX6.md.
## What would a human do?
An animator fixes the poses at the ends first, then walks each move frame by frame, pushing the two bodies apart where they meet.
## Prefab check
GrappleMap's own positions are the source; no prefab cleans two-body interpenetration for our rig. The tools above are ours.

## Rules
Nothing opens on the monitors; one Godot job at a time through ops/Tools/godot_slot.py; the watchdog before each sweep
(`powershell -File ops/Tools/pc_watchdog.ps1 -Once`, RED = stop and wait); no script over 500 lines; scripts/grapple and
graph.json untouched. Commit by pathspec after each step and push the branch; never merge.
docs/GROUNDFIX7_RESULT.md with RESULT lines, ending GROUNDFIX7 DONE or GROUNDFIX7 FAILED: reason.
