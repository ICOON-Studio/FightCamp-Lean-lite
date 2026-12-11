# ARMSTRAIGHT1 (S615)

**A landed jab or cross now arrives with the arm the take was bought with: the 4 bent straights of the 11 Dec nightly are straight (80-86% -> 92-99%), `player2_test` reads 0 failures and its ARMSTRAIGHT bar is PASS at 99% median / 92% least.**

The one red test of the 11 Dec nightly was `tests/player2_test.gd` **ARMSTRAIGHT**: 4 of its 10 landed jabs/crosses
arrived with a bent arm, median 88% v a bar of 90%. The rulers and the stills below are the same fight (seed 7,
`mh_boxer_12` red v `mh_boxer_07` blue, 2 x 30 s), read on the shipped fixed camera.

## What was measured first (the per-punch table)

`tests/player2_arms.gd` (`player2_test -- arms`, log: `docs/armstraight1/arms_after.txt`) prints, for every landed
straight: the plan's own beat, the take's own glove front where the fight draws it, where the punch's target sits, and
the elbow the arm is drawn with. The census's own distance for a take (`clip_db contact_gap_m`, measured on
`mh_boxer_10`) x the body's arm size (S537 BOUGHTCLIP1) is the "before" column; "the take's own reach + the face" is
what this session's fix plans; "what the take really needs" is the same two things read off the live contact picture.

| # | t | who | move | take | the plan before | the plan now | what the take really needs | straight before | straight after | the elbow now |
|---|------|-------|-------|------------------------|-----------------|--------------|----------------------------|-----------------|----------------|------------------------|
| 1 | 2.72 | a | jab | pro_left_jab | 1.14 m | 1.25 m | 1.16 m | 95.9% | 99.5% | 169 deg (100%), 0.003 m folded |
| 2 | 11.38 | a | **cross** | pro_right_cross_hard_ft | 1.10 m | 1.20 m | 1.20 m | 84.6% | 99.2% | 166 deg (99%), 0.004 m folded |
| 3 | 25.30 | b | cross | pro_right_cross_b | 0.99 m | 1.00 m | 1.03 m | 86.1% | 92.9% | 137 deg (93%), 0.041 m folded |
| 4 | 27.87 | a | **jab** | pro_left_jab_a | 0.95 m | 1.05 m | 1.08 m | 80.2% | 91.9% | 133 deg (92%), 0.045 m folded |
| 5 | 32.72 | b | jab | pro_left_jab | 1.20 m | 1.25 m | 1.13 m | 99.5% | 99.5% | 169 deg (100%), 0.003 m folded |
| 6 | 33.22 | b | cross | pro_right_cross_a | 1.04 m | 1.11 m | 1.04 m | 99.5% | 99.5% | 169 deg (99%), 0.003 m folded |
| 7 | 37.55 | a | cross | pro_right_cross_a | 0.98 m | 1.08 m | 1.11 m | 88.2% | 95.1% | 144 deg (95%), 0.027 m folded |
| 8 | 48.42 | b | jab | pro_left_jab_b | 1.07 m | 1.13 m | 1.12 m | 93.6% | 99.5% | 169 deg (99%), 0.003 m folded |
| 9 | 54.55 | a | **jab** | pro_left_jab_b | 1.02 m | 1.12 m | 1.13 m | 81.5% | 96.6% | 150 deg (97%), 0.019 m folded |
| 10 | 57.87 | b | **jab** | pro_left_jab_a | 1.00 m | 1.05 m | 1.08 m | 85.2% | 92.2% | 134 deg (92%), 0.045 m folded |

The four bent ones of the nightly are rows 2, 4, 9, 10 (in **bold**); their stills are the four targets of the film
runs. "Straight before" is the same 10 straights of the same fight, measured by the stills tool before the fix
(`report_before.json`); "straight after" by the same tool after it (`report_after.json`). The elbow column is the
headless table at this build (its own median: drawn 99%, least 92%; the take alone 98%, least 94%).

**The cause, measured.** The census measures a take once, on `mh_boxer_10`: its `contact_gap_m` is the pelvis-to-pelvis
gap at the take's contact frame, where a straight's contact is *"the deepest frame on the line, whatever its height"*
(`tools/clip_census.gd` `_land`) and where the defender holds his face 0.113 m in front of his hips
(`clip_db meta face_from_hips_m`). On the two bodies that fight, the v2 guard (S531's living wait: `st_wait` red,
`st_wait_g` blue) holds the face 0.16-0.26 m in front of his **place** - 0.199 m red, 0.229 m blue measured over each
man's own guard loop - and a take's own glove front on those bodies is not the census body's glove front x the arm.
So on 7 of the 10 landed straights the planned distance left the take's glove front 3-16 cm **past** the drawn face, and
the arm finish - whose whole job is to keep the glove ON the face - brought the wrist back by that much: the elbow
folded by 0.85 of it. Rows 2, 4, 9 and 10 were planned 3-13 cm inside the take's own reach (row 4: 0.95 m planned,
1.08 m needed, 0.13 m of fold).

## The fix (no rule, no clip, no layer, no bar, no punch touched)

* **`scripts/fight3d/v2/PunchReach.gd`** (new): once per body, before the bout, with every modifier off (PunchAim left
  on folds the arm toward the *last* frame's target: `pro_left_jab` read 9 cm longer with it on), each punch take is
  posed at its own contact and its own glove front is measured **in front of the puncher's place** on the picture the
  contact is drawn on (one frame before the census's contact frame - measured: the drawn picture sat -1.00 frame on 7
  of the 10), plus each guard take's face depth over its own loop. `PunchReach.lands` / `PunchReach.faces`.
* **`ChoreoRules.gap_for_landed`** + **`Choreographer`**: a **landed straight** is planned at its take's own measured
  reach **plus** the other man's drawn face (clamped by the room). The step in stops there: the elbow keeps the length
  the take gave it. Hooks, uppercuts and body shots are measured on their zone already, so they are left exactly as
  they were.
* **`Player2`**: fills the table (`_sample`) and hands `lands` / `face` to the plan. Nothing else changed.
* The arm-straightening layer the brief forbids was not used; `PunchAim` is untouched.

## The stills (the game camera, both men head to feet)

`docs/armstraight1/` - each shot at 1920x1080 with a `_arm` twin that names the bones the straightness is read on:
`before_1..4_*.png` / `after_1..4_*.png`, the 10 s films `film_before.mp4` / `film_after.mp4` (30 fps; the raw frames
stay local, 600 x 1.4 MB), and the contact sheets `sheet/`. The four targets, before -> after:

* `before_1` / `after_1` - pro_right_cross_hard_ft 84.6% -> 99.2%
* `before_2` / `after_2` - pro_left_jab_a 80.2% -> 91.9%
* `before_3` / `after_3` - pro_left_jab_b 81.5% -> 96.6%
* `before_4` / `after_4` - pro_left_jab_a 85.2% -> 92.2%

## What did not get better, said plainly

* `player2_test`'s **LANDS "9 landed gloves in 10 are within 0.12 m of its target"** reads **12 of 14 (DEBT)**; before
  this session's fix it read 13 of 14 (PASS). The one landed straight that slipped out is row 5 (`pro_left_jab` on the
  blue body, planned 1.25 m, needed 1.13 m): the take's own lower body leans 4 cm into its contact and the leg layer
  holds the drawn pelvis 8.9 cm behind the take's own pose there (FootTake "leg at its reach"), so on that one take the
  fight draws **less** reach than the take alone shows. Its twin (row 1) is inside the bar at 0.092 m, and the glove on
  every other landed straight is 0.001-0.069 m from its target. The other 9 takes match the live draw within 2 cm.
* `player2_test`'s pre-existing DEBTs are unchanged: JUMPS 4 (was 6 before this work, guard 12), SLIDE 9.29 / 10.82 m
  per 60 s (guard 6 m, since S537 KNEEROOT1).

## Controls (as briefed: they must still read as before)

```
RESULT: tests/player2_test.gd            -> PLAYER2 failures=0 | PASS ARMSTRAIGHT a landed jab or cross arrives with its arm out: the median is at least 90% straight (99%, least 92%, 10 punches)
RESULT: tests/player2_test.gd -- rest=1.4 -> PLAYER2 failures=0 | PASS ARMSTRAIGHT a landed jab or cross arrives with its arm out: the median is at least 90% straight (99%, least 91%, 10 punches)
RESULT: tests/player2_test.gd -- rest=2.0 -> PLAYER2 failures=0 | PASS ARMSTRAIGHT a landed jab or cross arrives with its arm out: the median is at least 90% straight (99%, least 92%, 10 punches)
RESULT: tests/ring_steps_test.gd         -> RINGSTEPS failures=0
RESULT: tests/md_clip_test.gd            -> MDCLIP failures=0
RESULT: tests/md_kickarm_test.gd         -> MDKICKARM failures=0
RESULT: tests/md_cagewalk_test.gd        -> MDCAGEWALK failures=0
```

Every `player2_test` run above keeps its other rulers as they were: PASS COUNTS 14 of 14, PASS LANDS 14 of 14, PASS
LANDS median glove 0.005 m, PASS SHORT 0 of 11, PASS GAZE / FEET / KNEEMATCH / GLOVEMATCH, PASS FLOOR 2.8 cm, PASS
REST 1.31..1.71 m, PASS HANDS 0 of 794, PASS APART 0 frames.

Branch `armstraight1`: `832ddbc34` (the fix + the instrument), `931f466b8` (the stills, the films, the reports),
pushed. Only these paths were added: `scripts/fight3d/v2/{PunchReach,ChoreoRules,Choreographer,Player2}.gd`,
`tests/{player2_test,player2_arms}.gd`, `tools/armstraight1_stills.gd`, `docs/armstraight1/`.

ARMSTRAIGHT1 DONE
