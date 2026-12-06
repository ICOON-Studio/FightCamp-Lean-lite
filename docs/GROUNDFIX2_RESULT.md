# GROUNDFIX2 - ONE HARD ground move + its start position authored on the same clock (S602)

Task: ops/research/TASK_GROUNDFIX2.md. Branch `groundfix2`, not merged. A measurement of a method: nothing enters the game, no
file in scripts/ changed, assets/grapplemap/graph.json and GrappleMap.txt untouched, assets/grapplemap/authored/989.json unchanged.

## Verdict in plain words
- **The hard move did NOT meet the bars in 5 passes.** The butterfly sweep 1359 went from **17.9 cm parked to 2.8 cm** (bar 2) and
  reads as the sweep (red goes over, blue ends mounted, blue's hands stay on red's head and arm). But the torso number went
  **5.5 -> 13.2 cm** (bar 3), all of it in the last 0.1 s, on the end keyframe the keys may not move (it is the join to mount).
- **What blocks it is mostly not the data.** The last keyframe played on its own shows 4.0 cm; the same keyframe at the end of
  the whole roll shows 13 cm. The difference is GrapplePose's memory (its trunk-twist unwinding carries through a roll), in
  scripts/grapple, which this task may not touch. Our keys changed the path through the roll and with it where that memory lands:
  the card film's end hold read 3.8 cm torso before and 11.3 cm after. A pose fix there is its own task, measured on its own.
- **Positions:** side control 99 passed in ONE pass (3.9 -> 1.7 cm, 4 minutes). The sweep's start, closed guard 376, went
  14.0 -> 3.4 cm in 5 passes and stopped over the bar: blue's right thigh sits 3.4 cm in red's flank. Its way out points where
  the knee cannot go on its circle (the two-bone solve keeps the bend plane), and moving his hips did not help (his feet are
  locked behind red's back). It needs the knee swung wide round the hip-ankle line - a lever the tool does not have yet.
- **989 (the easy move) re-based on authored 99:** passes (1.2 cm), starts ON pos_99 (0.1 cm), joins 989 -> 990 0.1 cm.
- **The clock:** the hard pieces took about as long as the easy one (minutes, not hours). Time is not what limits the job;
  **yield** is. The 70 h projection holds for the clock, but at the current tools it buys clean moves only in the easy bands.

## Decided by Claude (task items 1-7)
1. POSITION FIRST: position 99 (side control elbow level) authored once -> `assets/grapplemap/authored/pos_99.json` (2 keys, the
   bottom man's frame hands out of the top man's chest, 3.7 cm at most). Measured held 0.5 s (a position is one keyframe:
   groundfix1_check.gd now holds it). 989 was re-authored to start ON it (`start_pos`, below) as
   `docs/groundfix2/989_on_pos99.json` - not over authored/989.json (not this task's file); swapping it in is a one-line merge.
   The moves that END in 99 (1322, 1008 and 7 more) need the same `end_pos` re-author (seconds each, machine).
2. THE HARD MOVE: **1359 "sweep" (butterfly sweep, closed guard w/ 100% (376) -> mount (150))**. Picked because it is the worst
   sweep that is both 15+ cm parked AND torso in torso when each sweep is measured ALONE: torso 5.7 cm, parked 17.9 cm
   (shinL 2.10 s). Why "alone": GROUNDVIEW1's count plays the 50 sweeps back to back, and the first ~0.3 s of each carries the
   previous move's pose: 1362 read 13.0 / 20.1 cm in the count, 0.0 / 11.9 cm alone; 1159 20.7 -> 5.7 cm; 1164 16.8 -> 17.8 cm.
   Re-measured alone, the candidates with both were 1359 (5.7 / 17.9), 1005 (5.6 / 15.2), 1067 (4.7 / 15.8), 1664 (3.5 / 16.2).
   1359 is also a classic sweep with a clean read (the top man goes over to mount). Its start 376 was 14.3 cm (over), so it
   was authored first (the one extra file). Its end 150 (mount) is 2.1 cm - at the bar, not authored (one extra file allowed).
3. SAME TOOL AND BARS: tools/groundfix1_author.py / groundfix1_check.gd extended, not forked; GRAPPLEFIX1's bars unchanged.
4. THE SUGGESTER is a tool now: `python tools/groundfix1_author.py --suggest <trace> --base <keys> --out <keys> [--pos 1]`. Every
   key of this round came from it except the hand keys on 376 (pass 4 tried the ankle and was undone, pass 5 keyed his hips). Found and fixed on the way (each in the
   clock): it stacked a run's keys on each other (a wrist went 72 cm), it keyed the pinned first / last keyframe, and the check
   tool's trace reported u on the AUTHORED keyframes (50) not the recording's (14) once keyframes were inserted. Also new:
   `start_pos` / `end_pos` (a move starts / ends ON an authored position: its correction laid on with GrappleGraph.align's own
   swap / mirror / turn, eased out over the move), `--join <pos> <move> start|end`, positions written as `pos_<id>.json`, the
   torso-in-torso trace (`TORSO:<part>` lines: Hips for the pelvis, Body for the trunk, half each man). One old slip fixed: the
   "ends moved" print measured across joints, not per joint (989's real join was always 0.1 cm).
5. THE CLOCK: below. Five passes a piece; 376 and 1359 stopped at five, over the bar.
6. THE FILM: GROUNDVIEW1's top-down card camera and one fixed side camera, one tool (groundfix1_film.gd), 284 frames each, 0 out of
   picture. Contact sheets opened, then frames 170 / 206 / 232 at full size. Nothing sent to him.
7. RE-PROJECT: below.

## The numbers (tools/groundfix1_check.gd, pure on our men, 30 fps, the same play as GROUNDVIEW1's count)
| piece | before: torso / parked | after: torso / parked | passes | bars |
|---|---|---|---|---|
| position 99 side control | 0.0 / 3.9 cm (forearmL) | 0.0 / **1.7** cm | 1 | PASS |
| 989 shrimp escape, on pos_99 | 0.0 / 8.3 cm | 0.0 / **1.2** cm; joins pos_99 0.1, 990 0.1 cm | (GROUNDFIX1's keys) | PASS |
| position 376 closed guard | 1.3 / 14.0 cm (shinL) | 1.6 / **3.4** cm (thighR) | 5 | FAIL |
| 1359 butterfly sweep | 5.5 / 17.9 cm (shinL 2.10 s) | **13.2** / **2.8** cm (thighR 2.00 s) | 5 | FAIL |

1359 by limb, before -> after: shinL 17.9 -> 1.8, footL 11.8 -> 0, forearmR 13.5 -> 0, upperarmR 7.7 -> 1.6, thighR 10.6 -> 2.8
(the 2.8 at 2.00 s is 376's thigh carried in), forearmL 1.7 -> 0.5. Pop 0.0 -> 0.9 cm (bar 3). Jerk p95 (card film) 34 -> 87 m/s^3
(bar 60, not this task's): 136 keys, a smoothing pass belongs in the method. Joins: pos_376 -> 1359 0.0 cm, 1359 -> pos 150 0.2 cm.
Card film measure (holds start and end 0.4 s): before torso 3.8 / parked 18.0 cm, after torso 11.3 / parked 8.4 cm (thighR 9.00 s,
the end hold - the pose memory above, held).
Contact kept (touch %, frames a limb touches the other man): blue's right arm 67 -> 50, right thigh 61 -> 34 (it was INSIDE him in
the "before" frames, counted as touching), left arm 50 -> 46; no limb was pulled off.
The tail test (the end is the pose solver, not the data): the authored 1359 cut to its last keyframes (u 12-13, and 12.75-13)
played alone: torso 4.0 cm, parked 0.0. The whole move: 13.2 cm at the same keyframe.

## Look at
- docs/groundfix2/sheet_top.jpg (GROUNDVIEW1's top camera), docs/groundfix2/sheet_side.jpg (one fixed side camera): rows
  before / after, 12 frames over 9.4 s. Films (not in git): ops/previews/s602_groundfix2/before_top.mp4, after_top.mp4,
  before_side.mp4, after_side.mp4; stills of the two positions in st_99_* / st_376_*.
- Read honestly: before and after look nearly the same at sheet size (the changes are 2-17 cm). At full size, at 6.9 s blue's
  hand sits on red's head instead of through it; 376 after: red's head beside blue's, not in his chest, blue's ankles locked
  higher on red's back. No stretched limb, no joint bent backwards. ONE THING NOT OURS, in both arms: mid-roll (5-7 s) the
  pair floats 30-50 cm off the mat in the side view - the pure player has no floor (the game's floor layer is off here).

## The clock (wall-clock minutes, mine, 6 Dec 00:05-00:45 UTC; machine time inside each line)
| part | minutes | kind |
|---|---|---|
| reading the task, GROUNDFIX1 / GROUNDVIEW1, the tools; branch + cache seed | 6 | one-off |
| suggester port, position mode, start/end_pos, torso trace | 5 | one-off |
| tool bugs found on the hard move (stacking, end keys, u on authored keyframes, a fit slip) | 3 | one-off |
| **one-off total** | **14** | |
| sweep FIND: count of the 50 sweeps (4 machine) + 16 re-measured alone | 7 | once per family |
| position 99: trace, suggest, author, measure (1 pass), stills top + side opened | 4 | per position |
| 989 re-based on pos_99 + joins | 1 | per move touching it |
| position 376: trace + 5 passes (3 suggested, 2 by hand) | 2 | per position |
| position 376 stills top + side, opened (5 of it machine: the hidden desktop) | 5 | per position |
| sweep 1359: trace + 5 passes + the tail test | 3 | per move |
| films x4, contact sheets, full-size frames opened, card measure | 3 | per move |
| **hard move + its position, with the tool built** | **13** | NOT met |
Against GROUNDFIX1's easy 989: 7 minutes, met.

## Re-projection (GROUNDVIEW1's 182 failing, by depth; one agent seat)
Clock per piece is now known for both ends: easy move 7 min (met), hard move about 8 min a try (not met), a position 4-7 min
(the easy one met, the hard one not). The hours are therefore NOT the limit; what a pass can reach is.
| band (GROUNDVIEW1) | moves | clock / move | met with today's tool? | hours |
|---|---|---|---|---|
| <= 10 cm | 48 | 7-10 min | yes (989, 99) | 7 |
| 10-15 cm | 63 | 10-15 min | some; limbs yes, hugging thighs no | 13 |
| > 15 cm, or torso in torso (66) | 71 | 15-20 min | no (1359, 376) until two fixes below | 21 |
| positions (every one measured so far is over: 99 3.9, 283 5.5, 192 4.8, 376 14.3, 150 2.1) | ~192 | 5 min | the shallow ones | 16 |
| **all 182 + positions** | | | | **about 57 h of clock**, plus eyes |
- **The first 15** (GROUNDVIEW1's 3 chains + 9 cards, mostly 10-17 cm, three of them sweeps / guard plays like 1359) plus ~12
  positions: about **4-5 hours of clock**, but with today's tool only about a third would meet the bars.
- So the 70 h of GROUNDFIX1 is **confirmed as clock, replaced as a promise**: about 57 h buys the ~48 shallow moves and their
  positions clean; the other ~130 need two things first, each its own scoped task:
  1. a pose fix for rolls in scripts/grapple (GrapplePose's trunk-twist memory: 13 cm at the end of the sweep vs 4 cm fresh) -
     measured by the tail test above (red on main: whole 1359 v its last keyframes alone);
  2. two levers in the author tool: swing a knee / elbow round its limb's axis (the hugging thigh of a guard), and move a whole
     man while his grips stay (a Body key that re-solves his hands onto the points they held).
  With both, a guess of 20-30 min a hard move -> about 70-80 h for all; without them the hard third does not converge.

## How to make it again
    python tools/groundfix1_author.py docs/groundfix2/keys_pos_99.json        # and keys_pos_376.json, keys_1359.json,
    python tools/groundfix1_author.py docs/groundfix2/keys_989_on_pos99.json   # (start_pos inside the keys file)
    python ops/Tools/godot_slot.py run --who groundfix2 -- <godot.exe> --headless --path . --audio-driver Dummy \
        --script res://tools/groundfix1_check.gd -- id=1359 [authored=res://assets/grapplemap/authored/1359.json] [trace=1]
    python tools/groundfix1_author.py --suggest <trace.txt> --base docs/groundfix2/keys_1359.json --out docs/groundfix2/keys_1359.json
    python tools/groundfix1_author.py --join assets/grapplemap/authored/pos_376.json assets/grapplemap/authored/1359.json start
    (a position: id=99 / id=376, authored=res://assets/grapplemap/authored/pos_99.json, --suggest ... --pos 1;
     films: groundfix1_film.gd id=1359 view=top|side [authored=...], on the hidden desktop through godot_slot)

RESULT: tools/groundfix1_check.gd id=1359 (map, red on main) -> GROUNDFIX1_CHECK FAIL 1359 torso 5.5 cm, parked 17.9 cm (shinL 2.10s), pop 0.0 cm
RESULT: tools/groundfix1_check.gd id=1359 authored -> GROUNDFIX1_CHECK FAIL 1359 torso 13.2 cm, parked 2.8 cm (thighR 2.00s), pop 0.9 cm
RESULT: tools/groundfix1_check.gd id=99 authored pos_99 -> GROUNDFIX1_CHECK PASS 99 torso 0.0 cm, parked 1.7 cm (forearmL 0.00s), pop 0.0 cm
RESULT: tools/groundfix1_check.gd id=376 authored pos_376 -> GROUNDFIX1_CHECK FAIL 376 torso 1.6 cm, parked 3.4 cm (thighR 0.00s), pop 0.0 cm
RESULT: tools/groundfix1_check.gd id=989 authored 989_on_pos99 -> GROUNDFIX1_CHECK PASS 989 torso 0.0 cm, parked 1.2 cm (upperarmR 0.30s), pop 0.0 cm
RESULT: tools/groundfix1_check.gd id=989 authored/989.json (GROUNDFIX1) -> GROUNDFIX1_CHECK PASS 989 torso 0.0 cm, parked 1.3 cm (upperarmR 0.30s), pop 0.0 cm
RESULT: groundfix1_author.py --join pos_99 -> 989_on_pos99 start -> GROUNDFIX2_JOIN max 0.001 m, mean 0.000 m
RESULT: groundfix1_author.py --join pos_376 -> 1359 start -> GROUNDFIX2_JOIN max 0.000 m, mean 0.000 m
RESULT: tools/groundfix1_film.gd x4 -> GROUNDFIX1_FILM DONE, 284 frames each, out_frames=0
RESULT: tests/bjj_match_test.gd -> PASS bjj_match_test
RESULT: tests/bjj_mat_test.gd -> PASS bjj_mat_test
RESULT: tests/file_limits_test.gd -> PASS file_limits_test
