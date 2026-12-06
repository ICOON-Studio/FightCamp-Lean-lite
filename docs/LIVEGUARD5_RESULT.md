# LIVEGUARD5 - the waiting men, round 3: steps in the wait, the head, the breath, the slip glove (S602)

Brief: ops/research/TASK_LIVEGUARD5.md. Branch `liveguard5` off origin/main 456f9172b, worktree E:/FightCamp/wt/walk2b. Not merged.
Nothing under scripts/, assets/, proto/ or tests/ changed; nothing is installed in the game. The fix is in the TAKES: re-keyed
copies played by the game's own player (records in ops/Tools/cascadeur/liveguard5/*.res), and step windows of the step takes we
own joined into each man's waiting take by the game's own join.

His words: Q-S294-410 "Better, add steps" + "you need to add more leaning of the body , hoping while moving, hands slighting
dropingduring fake and slips not still like robot"; Q-S294-412 on LIVEGUARD4's film: **"Better, still stiff"**.
METHOD followed (S596 / THINKLIFE3): fixed in the takes, never a layer on the pictures; every number from LIVEGUARD3's reader
on the same real fight. Prior research read: LIVEGUARD3_RESULT, LIVEGUARD4_RESULT, RINGMOVE1_RESULT (the trap: a root slide under
planted boots), REFHIT1, memory feedback_blind_same_tool_films_s600 / feedback_motion_not_from_stills_s600.

## For the owner, in plain words
- **They step now.** Each man takes about 8 small steps every 10 seconds while he waits (real men 6-11; round 2: 2-3): a full
  step out and back in, the lead foot out and back, the rear foot back and in. His stance opens and closes 34-39 cm in 2 s
  (real 15-53; round 2: 8-14).
- **The boots hold between steps.** The body is carried by the boot that is down, so it never slides under him: measured in 3D,
  no planted boot moves more than 9 mm (RINGMOVE1's bar 12 mm). The same check on round 2's take found its boots dragged flat
  about 8 cm at a time (the long fidget windows); the flat pictures had been hiding it.
- **The head moves more.** It rides the steps, two slow nods and a small slip-like dip now and then: head travel 174-189 cm a 10 s
  (real 164-386; round 2: 136-159).
- **Breathing.** The shoulders rise and fall with a breath every 2 s. On the bones it is in the real range; the camera reader still
  reads it a little short (4.0 / 3.9 cm against 4.3-10.1).
- **Slips.** The rear glove now dips the full amount the take has (12.6 cm, real 11.6-25.7; round 2: 10.5).
- Film: before | after | real, 20 s, one tool and one camera for before and after (path below). Nothing was sent to him from the worker.

## 1. The table - real v round 2 v round 3 (tools/liveguard5_table.py; docs/liveguard5/table.md)
The same reader on every film (RTMPose-m behind YOLOX-m, liveguard3_extract / _pick, 6 a second). "take" = the waiting take alone
filmed 20 s (each man on his own clock, blue half a take later: liveguard_film.py); "film" = the take with the moves in turn
(round 2: LIVEGUARD4's film; round 3: below). Bands: LIVEGUARD3's (p10-p90 of the real 2 s windows); steps: each man's rate
against the real men's own rates (whole film and halves) widened x0.8 / x1.25 (a 2 s window holds 0-3 steps, its p10-p90 bounds
nothing). Control arm: the real fight's halves (realA, realB) read inside every band.

| measure | real band | realA | realB | round2_take | round3_take | round2_film | round3_film |
|---|---|---|---|---|---|---|---|
| steps a 10 s (a man) | 5.1-13.8 | 9.0 / 11.0 | 6.4 / 6.4 | **2.0 / 3.0** | 8.0 / 8.0 | **4.5 / 7.0** | 12.0 / 8.5 |
| stance width change in 2 s, cm | 14.8-53.4 | 24.0 / 41.2 | 33.1 / 20.0 | **14.3 / 8.1** | 39.2 / 33.8 | 21.7 / 19.0 | 34.2 / 26.9 |
| head travel, cm a 10 s | 164.0-385.7 | 285.4 / 370.7 | 246.1 / 269.9 | **159.4 / 136.1** | 174.2 / 189.4 | 230.9 / 234.9 | 294.3 / 204.3 |
| head box in 2 s, cm | 9.3-36.0 | 28.1 / 22.3 | 15.6 / 17.9 | 13.3 / 11.8 | 16.2 / 13.0 | 15.9 / 13.5 | 17.8 / 12.9 |
| chest rise in 2 s, cm | 4.3-10.1 | 5.8 / 5.9 | 5.3 / 6.1 | **5.2 / 2.8** | **4.0 / 3.9** | **5.2 / 3.6** | **6.5 / 3.9** |
| weight shift in 2 s (share of stance) | 0.14-7.70 | 0.84 / 0.25 | 3.36 / 0.22 | **0.08 / 0.11** | **0.15 / 0.10** | 0.21 / 0.17 | **0.19 / 0.10** |
| closest repeat of 1 s, cm (0 = identical) | 7.6-14.4 | 10.6 / 10.2 | 9.9 / 10.5 | **1.1 / 1.2** | **1.1 / 1.3** | **5.0 / 5.5** | **3.8 / 2.0** |
| hip bob in 2 s, cm | 8.3-17.3 | 11.1 / 14.7 | 9.9 / 10.0 | 10.5 / 10.0 | 12.3 / 9.2 | 15.0 / 10.2 | 13.7 / 10.2 |
| trunk lean range in 2 s, deg | 7.3-19.6 | 18.5 / 14.7 | 10.7 / 12.5 | 11.3 / 9.8 | 9.2 / 8.4 | 13.3 / 14.1 | 15.9 / 8.4 |
| knee bend range in 2 s, deg | 7.3-28.0 | 20.2 / 17.9 | 21.1 / 8.1 | 23.9 / 16.7 | 21.8 / 20.5 | 24.1 / 25.9 | 27.8 / 22.1 |
| both men moving (share of frames) | 0.62 | 0.66 | 0.60 | 0.46 | 0.47 | 0.59 | 0.61 |

LG5 RED steps ours 2.00 real 5.14-13.75  [round2_take]
LG5 RED steps ours 4.50 real 5.14-13.75  [round2_film]
LG5 RED stance ours 14.33 real 14.81-53.45  [round2_take]
LG5 RED path ours 159.40 real 164.02-385.66  [round2_take]
LG5 RED chest ours 2.80 real 4.33-10.13  [round2_take]
LG5 RED chest ours 3.95 real 4.33-10.13  [round3_take]
LG5 RED chest ours 3.61 real 4.33-10.13  [round2_film]
LG5 RED chest ours 3.86 real 4.33-10.13  [round3_film]
LG5 RED shift ours 0.08 real 0.14-7.70  [round2_take]
LG5 RED shift ours 0.10 real 0.14-7.70  [round3_take]
LG5 RED shift ours 0.10 real 0.14-7.70  [round3_film]
LG5 RED repeat ours 1.06 real 7.60-14.35  [round2_take]
LG5 RED repeat ours 1.06 real 7.60-14.35  [round3_take]
LG5 RED repeat ours 4.97 real 7.60-14.35  [round2_film]
LG5 RED repeat ours 3.84 real 7.60-14.35  [round3_film]

Read with the LIVEGUARD4 measures (tools/liveguard4_table.py; docs/liveguard5/lg4_measures.md): slip / roll rear glove drop
10.5 -> **12.6 cm** (band 11.6-25.7, n=4), down 0.3 s, lead 12.9 cm / 0.2 s: in. Trunk lean over all 2 s windows 4.3 / 5.3 ->
8.5 / 4.1 deg (in 3.1-16.7); LIVEGUARD4's "waiting" lean (windows with 0-1 step only) reads red 1.4 (RED) - now that the men step,
few windows count as waiting (8 of 20) and red's are his bounce windows. The feints are LIVEGUARD4's runs, unchanged.

What is still RED, named:
- **chest** 4.0 / 3.9 (band from 4.3). The breath is in the take: on the live skeleton the shoulder-to-hip range is 6.0 / 4.6
  reader cm in 2 s (round 2's take: 2.1 / 1.1), headless check LG5_CHEST_LIVE. The reader reads our clean render short: a copy
  made worse as LIVEGUARD3 did (half size, grain, blur, crf 38) reads 3.9 / 4.9. Raising the breath from 3.5 to 5.5 cm moved the
  reader only 3.6 -> 3.9; a bigger heave would show as panting. Left at 5.5.
- **weight shift**, red 0.10 (blue 0.15 in; band from 0.14). Not in this brief's fix list.
- **repeat**: the take alone repeats (a 20 s film plays the 10.2 s take twice: 1.1 / 1.3); with the moves 3.8 / 2.0 (round 2's
  film 5.0 / 5.5). Fewer moves fit the stepping take (7 against 10, below), so the film repeats more than round 2's.

## 2. The fix (tools/liveguard5_wait.gd, tools/liveguard5_rekey.gd)
- **Steps in the wait.** Each man's chain (LIVEGUARD3's: owned takes joined by the game's own join, Player2._play) now holds
  windows of the refitted step takes st_in_m (1.0 s) / st_out_m (0.8 s), whole or cut at the middle (the probe, LG5_PROBE: the
  lead boot down, the rear not yet off - st_in_m 0.5 s, st_out_m from 0.42 s), played as kind "step":
  - red: bounce 1.3 s | step out | fidget 1.5 | lead foot out + back | bounce 1.2 | step in | fidget 1.4 | rear foot back + in | bounce 1.2
  - blue: bounce 0.9 | rear foot back + in | fidget 1.6 | step out | bounce 1.3 | lead foot out + back | fidget 1.6 | step in | bounce 1.2
  The full step in comes only after the step out (and the lead foot out only while he is a step back), so neither man comes
  closer than Mid.
- **The body is carried by the planted boot** (`_held`): the step takes keep the hips on the root and move the feet under them,
  so the body moves by minus the travel of the boot that is down (the lower ankle, each against its own standing height - the rear
  stands on its ball), read by FK of the take's own keys. A full step in carries 0.314 m, out 0.303 m (the takes' nominal 0.355 /
  0.35). The windows of each man add up to 1 / 7 mm; that rest is given back evenly over the take. Never a root slide: a carry from
  the take's hip-travel share (pics2d_anim_more._step_run's) was tried first in the probe and put the cut pairs 6 cm off.
- The boots may lift 3.5 cm while a step window plays (the rig pin cap; 1.2 cm otherwise, LIVEGUARD4's): LIFE_PIN PASS (bar 4.0 cm).
- The step takes carry LIVEGUARD4's bounce (st_bounce's hips x1.6) and lean (red 10, blue 18 deg), as liveguard4_moves.gd keys them.
- **Breath**: both clavicles turned so the arm roots rise 5.5 reader cm and come back, every 2.1 s (red) / 1.8 s (blue).
- **Head**: the neck and head pitched by two slow waves (4 deg, 0.55 + 1.35 Hz red, 0.7 + 1.15 Hz blue), and a slip-like dip
  of the trunk (7 deg, a side bend pitched forward by 0.3 of it, 0.45-0.5 s) once in st_bounce and three times in the fidget.
  A forward dip was tried first: it put the two men's gloves together at Mid (LG4_GAP 2 %, 13 px).
- **Slip / roll rear glove**: LIVEGUARD4's guard_arms with the rear glove back to the take's own dip in full (gmin 0.0, was 0.3).
  Rendered with liveguard4_moves.gd (its records copied to ops/Tools/cascadeur/liveguard5/moves5/; LIVEGUARD4's left as they were).
- One-rep trial first (ops/previews/s602_liveguard5/sheets_trial/lg_trial_r2.jpg): one full step and one lead-foot pair, both men,
  opened before the full take was rendered. It showed both men stepping in together crossing front feet - hence the chain order above.

## 3. The film and the frames
**ops/previews/s602_liveguard5/liveguard5_before_after_real.mp4** (also E:/FightCamp/Lean/ops/previews/s602_liveguard5/), 20 s,
BEFORE (LIVEGUARD4's film) | AFTER | REAL (LIVEGUARD4's real panel). Before and after: liveguard_film.py's compositor through
liveguard4_film.py, the same camera, crop (LIVEGUARD4's wait_after6) and speed. tools/liveguard5_film.py adds one rule for the
stepping take: a move starts only where his BOOTS are where the move's first picture has them (feet middle and lowest row within
15 px, raw) - else a move made on his spot could start while he is a step out and jump him home. Every join <= 14.9 px. Red's slip
fits nowhere: the Animo slip take ends with his boots 12.6 px from where it began (LIVEGUARD4's pose-only check let that through as
a pop), so red shows a feint, a roll and a feint; blue a feint, two slips, a roll.
Gone through at 6 a second (ops/previews/s602_liveguard5/trip_1..4.jpg, all four opened): the steps read (the stance opens and
closes, a boot lifts and lands), no pop at a move join, the boots on the floor, nobody shows his back. Notes: blue's roll at
14.7-14.8 s brings his head near red's gloves (the same take as round 2); in the take itself the gloves graze in 3 of 122 pictures
(LG4_GAP 2 %, at most 11 px, the opening bounce at Mid; round 2: 0 %).
Take sheet: docs/liveguard5/take_round3_sheet.jpg (every picture).

## Checks (Contract)
- RED_TEST: tools/liveguard5_table.py on LIVEGUARD4's take: LG5 RED steps 2.0, stance 14.3, head travel 159.4 / 136.1, chest 2.8,
  shift 0.08, repeat 1.06 (docs/liveguard5/red_test.md); none on realA / realB.
- REGRESSION:
  - joins: every take -> move and move -> take join in the after film <= 14.9 px (bar 15; pose and boots).
  - boots: the 3D check (LG5_FEET, RINGMOVE1's rule: a ball within 1 cm of its lowest 3 frames running is down; its floor travel
    while down) - round 3 worst 8.6 / 9.1 mm, none over 12 mm; round 2's take worst 357 / 532 mm, 11 / 10 spells over.
  - ground_lock.py --dry on the round-3 take: 32 px (render px) - it is NOT locked. The lock shifts a man so his lowest drawn row
    stays where it was on the first picture; on a stepping take the swinging boot lands at another depth, so the lock moved the
    planted boot instead (seen on the first render, wait5: up to 32 px after the step in). The 3D check above is the boot check
    for a stepping take. liveguard_sheet.py's drift (18 px) reads the same depth; seam 2.3 / 1.9 px.
  - LIVEGUARD4's in-range measures: lean range, hip bob, knees, head box stay in; lean over all windows in; its "waiting" lean
    subset reads red 1.4 (above).
- Blind critic: NOT obtained, again. ops/Tools/sdk_run.py still fails on import (no anyio in the shared Python; not installed);
  LIVEGUARD3 found Gemini at 0 credit and the local gemma4 choosing by position; `claude -p` was refused by the permission check.
- Scripts: every new file under 500 lines (liveguard5_wait.gd 363). Parse check through godot_slot before each render; watchdog
  before each (GREEN). ONE windowed render at a time (each awaited to its end; headless checks only beside one). One render was
  lost: the first trial's chain was cut by the shell at ";", Godot hit a script error and waited out its 3500 s timeout; the
  timeouts were then set to 900 / 2400 s.
- Nothing opened on his monitors: Godot windowed only on the hidden desktop, pictures with the file tool.

## Prefab check
Owned takes only: st_bounce (Mixamo, free for games), pro_idle_fidget_v8 (MoCap Online Punch Pro, Standard License), the refitted
step takes st_in_m / st_out_m, pro_left_jab_b, the Animo pack (Lay_Back_up, Bend_At_Waist_a50_up). No in-place waiting-step take
exists in what we own or in the free sets LIVEGUARD3/4 checked (CMU: no bouncing step take; Bandai-Namco: CC BY-NC, cannot ship);
the Animo pack's steps were not needed.

## Files
tools/liveguard5_wait.gd (the take, the probe, the 3D boot / chest check), tools/liveguard5_rekey.gd (breath, head life),
tools/liveguard5_film.py (the boots rule + merge), tools/liveguard5_table.py, tools/liveguard5_boots.py (a 2D boot check: the side
camera overlaps the boots in 60-90 % of pictures, so it proves little - kept as the record of why the check is 3D),
docs/liveguard5/ (table.md, lg4_measures.md, red_test.md, take_round3_sheet.jpg), ops/Tools/cascadeur/liveguard5/ (records).

## RESULT
RESULT: python tools/liveguard5_table.py docs/liveguard5/red_test.md real=... realA=... realB=... round2=<LIVEGUARD4 take> -> LG5 RED steps ours 2.00 real 5.14-13.75 [round2]; also stance 14.33, path 159.40, chest 2.80, shift 0.08, repeat 1.06; no RED line for realA / realB
RESULT: python tools/liveguard5_table.py docs/liveguard5/table.md ... round3_take -> steps 8.0 / 8.0, stance 39.2 / 33.8 cm, head travel 174.2 / 189.4 cm, head box 16.2 / 13.0, hip bob 12.3 / 9.2, knees, lean range in band; LG5 RED chest ours 3.95 real 4.33-10.13, LG5 RED shift ours 0.10, LG5 RED repeat ours 1.06 [round3_take]
RESULT: python tools/liveguard5_table.py ... round3_film -> steps 12.0 / 8.5, stance 34.2 / 26.9, head travel 294.3 / 204.3 in band; LG5 RED chest 3.86, shift 0.10, repeat 3.84 [round3_film]
RESULT: python tools/liveguard4_table.py docs/liveguard5/lg4_measures.md ... round3ev -> slip / roll rear glove drop 12.6 cm (n=4) in 11.6-25.7 (round 2 10.5 RED), down 0.3 s, lead 12.9 cm / 0.2 s in
RESULT: tools/liveguard5_wait.gd feet=1 (headless) -> LG5_FEET red spells=8 steps=10 slide worst=8.6 median=6.4 mm, over 12 mm: 0; blue worst=9.1 median=6.7, over 12 mm: 0 (round 2's take: worst 357.1 / 531.8 mm, 11 / 10 over); LG5_CHEST_LIVE 6.0 / 4.6 reader cm (round 2: 2.1 / 1.1)
RESULT: tools/liveguard5_wait.gd (hidden desktop, wait5c) -> LG5_CARRY red 0.001 m blue -0.007 m; LIFE_PIN lg_chain5_r2 lift 0.035 m, bar 0.040 PASS; PICS2D_ANIM runs=1 frames=122 refused=0 gate_failed=0
RESULT: python tools/liveguard5_film.py (after) -> every join <= 14.9 px (red feint 12.7/14.9, roll 11.9/12.8, feint 8.9/5.7; blue feint 12.3/8.0, slip 13.8/11.1, roll 7.1/12.0, slip 10.5/11.8)
RESULT: python tools/liveguard4_gap.py wait5c lg_chain5_r2 -> LG4_GAP touching 2% overlap max 11 px (round 2 0 %)
RESULT: blind critic -> NOT OBTAINED (sdk_run.py: no anyio; LIVEGUARD3's Gemini 402 / gemma position bias / claude -p refused)

LIVEGUARD5 DONE
