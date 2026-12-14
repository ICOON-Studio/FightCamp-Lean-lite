# TASK FREEBOXSPLIT1 - CLAUDE CONSOLE WORKER (or Cursor after its quota returns on 16 Dec) - split FreeBoxer.gd under 500 lines

Status: OPEN (nightly review, 14 Dec 2026). Discipline: boxing (PRACTICE). Model: sonnet.
Source: ops/AgentComms/nightly/reviews.md, 13 and 14 Dec. `file_limits_test` is red: scripts/freeplay/FreeBoxer.gd is 623 lines by the
test's count (limit 500). It grew in PRACTICE2 (372755025, 3daaa067b, a64454c00) and PRACTICE3 (869451b1f). PRACTICE3 shipped without the split.

## Contract
OWNS: scripts/freeplay/FreeBoxer.gd, new scripts/freeplay/FreeContact.gd, new scripts/freeplay/FreeCircle.gd
RED_TEST: tests/file_limits_test.gd -> FILE_LIMITS failures=0
REGRESSION: practice1_test, practice2_test, practice3_walk_test, walk_knee_test, walk_stop_test, freeplay_test, freeplay_frame_order_test, free_hand_test, free_hand_hold_test
VISUAL: no (a pure move of code: the same motion, frame for frame)

## Prior research
Run `python ops/Tools/prior_research.py practice walk footwork` first. CLAUDE.md item 5: no script over 500 lines.

## What would a human do?
Nothing changes for the player. PRACTICE must walk, punch, circle and land exactly as in v0.626.0.

## Prefab check
None needed.

## Feedback loops
None: no rule, number or timing changes.

## How it works today (read these first)
- FreeBoxer.gd is the practice man. FreeWalk, FreeFeet and FreeReach already hold parts of him as static functions that take the boxer:
  follow that pattern (FreeWalk.tick(self)).
- `_contact`, `glove`, `_keep_in_ring`: the glove's touch and the ring's edge (about 85 lines).
- `_circle_wanted`, `_circle`, `_room_for` with CIRCLE_M: the circle that keeps its gap (about 50 lines).
- Find every outside caller first: `rg -n "FreeBoxer|\.glove\(|_circle|_gap\(" scripts tests tools`.

## Do
1. Run the REGRESSION list on main and keep the printed numbers.
2. Move the two groups above into FreeContact.gd and FreeCircle.gd. Keep state (circle_gap, landed, blocked, events, take) on FreeBoxer. Keep a
   one-line function on FreeBoxer for each name that outside code calls.
3. These two groups may not be enough: 623 -> under 500 needs about 125 lines out. If more is needed, move a third whole group (the planned step
   in and its wait: `_plan_step`, `_fire_pending`) into FreeReach.gd, and add that file to OWNS in the result note. Do not delete comments to get there.
4. Run RED_TEST and REGRESSION. The numbers must equal step 1's.

## Rules for this seat
Godot only through `python ops/Tools/godot_slot.py run --who claude -- ...`, headless, `--audio-driver Dummy`, never the _console exe. Watchdog first.
Parse check before any test. Never add FreeBoxer.gd to the test's exceptions, never change a test. Nothing outside OWNS.
End with: `RESULT: tests/file_limits_test.gd -> FILE_LIMITS failures=0`.

## The one trap
The order inside `tick` and `_drawn` is what keeps his feet from sliding (freeplay_frame_order_test). Move bodies of functions, never the order
of the calls. A new file may not preload FreeBoxer.gd (a load cycle): take the boxer as an untyped argument, as FreeWalk does.
