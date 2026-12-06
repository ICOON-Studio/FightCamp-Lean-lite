# TASK PRACTICE1B - the practice room: keep the planted feet, give the head its life back (S606)

Kind: animation fix (GDScript, scripts/freeplay). Model: Opus 5.5, high. Discipline: Godot character motion / foot locking.
Seat: console worker (PC) - read `ops/research/WORKER_S566.md` first, but work in the WORKTREE E:/FightCamp/wt/practice1 on
branch `practice1` (not main). Estimate 2-4 h. Godot only through `python E:/FightCamp/Lean/ops/Tools/godot_slot.py run --who
PRACTICE1B -- <godot command>` (headless, `--audio-driver Dummy`; windowed only on the hidden desktop via tools/hidden_desktop.py).

## Why
PRACTICE1 (docs/PRACTICE1_RESULT.md on this branch, read it) holds the feet (slide p95 8.4 / 3.0 mm, both bodies) by placing
the body from its planted ball each drawn frame. Claude's merge check (S606, check_workflow.py branch practice1) found two tests
that PASS on main now FAIL on the branch, through FreeKeys / FreeBoxer which the walk tools share:
- tests/walk_stop_test.gd: `FAIL bounce: 60 frames in a row with the head under 2 mm a frame` and `FAIL stop fp_forward /
  fp_back / fp_left: 42 frames in a row with the head under 2 mm a frame` - the man goes dead still: the placement eats the
  hips' / head's own sway and settle.
- tests/walk_chain_foot_test.gd: `WALKCHAIN wait_feet_mm 6.47 FAIL` (the waiting feet move more than its bar).
Also: scripts/ui/TitleScreen.gd was changed outside the owned files (FREE PLAY opens the room) - keep that one line; Claude
accepts it.

## Do
1. Reproduce both reds on the branch (the commands below), then confirm both pass on main (E:/FightCamp/Lean, read-only).
2. Fix in scripts/freeplay so the planted ball pins only the FLOOR travel (x/z of the root) and leaves the pose's vertical and
   upper-body motion (hips bob, head sway, the settle after a stop) untouched; the wait keeps its feet under walk_chain's bar.
   No pose layer in scripts/fight3d, no edit to the walk tests or their bars.
3. All of these PASS: practice1_test (its slide bars unchanged: <= 12 mm a step on both bodies), walk_stop_test,
   walk_chain_foot_test, walk_knee_test, freeplay_test, fight4_replay3d_test.
4. Re-film with scripts/freeplay/PracticeFilm.gd (side + follow) on the hidden desktop, make the contact sheets
   (docs/practice1/), OPEN them with your file tool: both men head to feet, the head moves when he steps and stops.
5. Update docs/PRACTICE1_RESULT.md (a "PRACTICE1B" section: before / after numbers), commit by explicit paths on `practice1`,
   push, last line `PRACTICE1B DONE`.

## Test commands (each through godot_slot, from the worktree root)
`<godot> --headless --audio-driver Dummy --path . --script res://tests/<name>.gd` for each name in step 3; a parse check first
(`--check-only` on each edited script). RESULT lines: `RESULT: tests/<name>.gd -> <its pass line>`.

## Feedback loops
None: a per-frame placement fix; nothing feeds back across frames except the planted-ball state, whose cap is the planted
rule itself (within 1 cm of its lowest for 3 frames).

## VISUAL GATE
Red first: walk_stop_test is red on the branch (the shipped candidate). Close on the game's own stills/films: PracticeFilm side
+ follow contact sheets, both men head to feet, opened by the worker and by Claude; the owner's eye closes it.

## Contract
- OWNS: scripts/freeplay/**, tests/practice1_test.gd, docs/PRACTICE1_RESULT.md, docs/practice1/**
- RED_TEST: tests/walk_stop_test.gd (red on branch practice1, green on main)
- REGRESSION: tests/walk_chain_foot_test.gd, tests/walk_knee_test.gd, tests/freeplay_test.gd, tests/practice1_test.gd
- VISUAL: docs/practice1/sheet_*.jpg

## Prior research
PRACTICE1_RESULT, RINGMOVE1 (the 12 mm step bar), WALK2B / walk_ruler (tools/walk_ruler.gd), feedback "motion not from stills"
(S600). `python E:/FightCamp/Lean/ops/Tools/prior_research.py foot lock planted head bob`.

## What would a human do?
An animator pins the feet with a two-bone IK / root offset on the horizontal plane only and leaves the body's own bob and
settle alone - foot locking must never freeze the upper body.

## Prefab check
Godot's SkeletonModifier3D / TwoBoneIK3D (MIT, built in) if a root-offset fix is not enough.
