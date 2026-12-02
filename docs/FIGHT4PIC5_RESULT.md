# FIGHT4PIC5 - the one-man layers of every other run re-cut from solo renders (S594)

Console worker, 2026-12-02. Brief: `ops/research/TASK_FIGHT4PIC5.md`. Prior research followed: FIGHT4PIC4 (the solo route),
LAYERS0 / LAYERS1, LAYERCLEAN1. Verdict followed: LAYERS (one man per picture, the picture holds the whole man).

## Result in one line
175 more runs now have their hidden parts drawn from the man's own picture (1464 layer pictures, 1,463 files
changed: arms, gloves, legs and the clinch / push bodies whole where the other man stood in front). The checks: the
specks report went from 69 pictures with specks to 4, the page test has 0 errors, and no frames.json row changed.

## Step 1 - the census
- Layer runs in `img/layers/frames.json`: 364. Not candidates: 24 answer runs (`*_ans_*`) and the 20 runs FIGHT4PIC4
  already solo-cut (red/blue_jab_landed x3 each, red_cross_landed x3, blue_cross_landed_r1/_r2, red/blue_body_jab_landed_r1,
  blue_body_jab_landed_r2, red/blue_lead_hook_landed_r1, red_rear_hook_landed_r2, blue_body_hook_landed x3). **320 candidates.**
- A first sort with no render: a man can only be hidden where the two men touch in the shipped part mask, so for each
  candidate I counted the pixels where the two men's masks come within 2 px of each other (the "contact" column, worst
  frame). **119 runs never touch: N = 0 on every frame, old cut kept** (list at the end).
- The other **201 were rendered with `solo=1`** and measured exactly as `layers_cut.py` fills (cover = the other man's
  mask + 2 px, filled where his solo picture is more opaque than today's cut). Every one had N > 0 on some frame.

## How the renders were made (one at a time; watchdog GREEN and no ArcheAge before each; work folder `E:/FightCamp/wt_tmp/FIGHT4PIC5`)
`python ops/Tools/godot_slot.py run --who FIGHT4PIC5 -- python tools/hidden_desktop.py run --timeout=3000 --log=<dir>.log
<godot.exe> --path . --windowed --resolution 1920x1080 --audio-driver Dummy --fixed-fps 60 --script <script> -- <dir> art=toon
set=m south=blue layers=1 solo=1 <args> only=<runs>`

`solo=1` was only built into `pics2d_anim._run`; `pics2d_anim_more`, `_head`, `_kick` and `_bob` have their own `_run`.
Rather than edit those tools (not mine; `pics2d_anim_more.gd` is at the 500-line cap), each was run through a 25-line
wrapper outside the repo (`E:/FightCamp/wt_tmp/FIGHT4PIC5/solo_<tool>.gd`: `extends "res://tools/<tool>.gd"`, builds the two
solo viewports as `pics2d_anim._run` does, then `super._run()`). Godot loads a script from an absolute path.

| dir | script | args | result | s |
|---|---|---|---|---|
| p3 | tools/pics2d_anim.gd | range=3 | PICS2D_ANIM runs=54 frames=586 refused=0 gate_failed=2 blue_body_hook_landed blue_lead_uppercut_blocked | 1131 |
| kid3 | tools/pics2d_anim.gd | range=3 take=pro_kidney_shot | PICS2D_ANIM runs=1 frames=11 refused=0 gate_failed=0 | 48 |
| h3 | solo_pics2d_head.gd | range=3 | PICS2D_ANIM runs=6 frames=64 refused=0 gate_failed=0 | 122 |
| k3 | solo_pics2d_kick.gd | range=3 | PICS2D_ANIM runs=11 frames=123 refused=1 gate_failed=0 | 235 |
| p2 | tools/pics2d_anim.gd | range=2 | PICS2D_ANIM runs=30 frames=326 refused=0 gate_failed=0 | 639 |
| kid2 | tools/pics2d_anim.gd | range=2 take=pro_kidney_shot | PICS2D_ANIM runs=1 frames=11 refused=0 gate_failed=0 | 48 |
| h2 | solo_pics2d_head.gd | range=2 | PICS2D_ANIM runs=16 frames=174 refused=0 gate_failed=0 | 303 |
| k2 | solo_pics2d_kick.gd | range=2 | PICS2D_ANIM runs=10 frames=110 refused=0 gate_failed=0 | 211 |
| p1 | tools/pics2d_anim.gd | range=1 | PICS2D_ANIM runs=34 frames=370 refused=0 gate_failed=0 | 751 |
| kid1 | tools/pics2d_anim.gd | range=1 take=pro_kidney_shot | PICS2D_ANIM runs=1 frames=11 refused=0 gate_failed=0 | 49 |
| h1 | solo_pics2d_head.gd | range=1 | PICS2D_ANIM runs=6 frames=64 refused=0 gate_failed=0 | 121 |
| short3 | tools/pics2d_anim.gd | range=3 short=1 | PICS2D_ANIM runs=1 frames=10 refused=0 gate_failed=0 | 41 |
| more | solo_pics2d_anim_more.gd | - | PICS2D_ANIM runs=27 frames=179 refused=0 gate_failed=0 | 245 |
| bob | solo_pics2d_bob.gd | - | PICS2D_ANIM runs=17 frames=85 refused=0 gate_failed=2 red_both_high_high_bob_r1 red_both_low_high_bob_r1 | 47 |
| h0 | solo_pics2d_head.gd | - | PICS2D_ANIM runs=2 frames=16 refused=0 gate_failed=0 | 39 |

(p3 / h3 / k3 were run once with every argument joined into one string by mistake; `range=` still parsed, so they made
every run of their range - more than asked, the same pictures. kid3 lost its `take=` that way and was run again.)
Every rendered run took the same take as the shipped row (clip compared on all 201).

## The same pose? (why not every fill was used)
Each new two-man frame was compared with the shipped web frame: colour within webp noise (mean 4.8-5) on most runs,
7-18 on about a third - the shading drift FIGHT4PIC4 also saw. But on some runs today's renderer also plants the FEET
a few px differently (upper body identical: e.g. red_body_jab_landed, the Inside holds), so a blind fill would paint a
second leg behind the other man's boot. So a frame's fill (per man) is taken whole or not at all:
- **pose**: more than 20 px of silhouette mismatch (old v new two-man frame) within 4 px of the fill -> not filled (309 frame-sides)
- **shade**: his own visible pixels next to the fill differ by more than 20 on average -> not filled (18)
- **scrap**: the filled layer would carry more removable scraps (layers_cut.scraps against the frame's mask) than the old
  cut -> not filled (0 - none)
- otherwise filled (**1464 frame-sides**); 2141 frame-sides had nothing hidden.
A first try that instead masked single pixels left holes in the gloves (worse than before) and raised the specks count
to 245; dropped.

## Step 2 - the re-cut
`python proto/twohands/tools/layers_cut.py only=<the 175 runs> solo=E:/FightCamp/wt_tmp/FIGHT4PIC5/stage2` (stage2 =
the solo pictures, emptied for every frame-side not filled), then the filled frames once more with
`E:/FightCamp/wt_tmp/FIGHT4PIC5/recut_seam.py` (layers_cut's own functions, imported, plus one rule): inside the cover zone a
pixel where his solo picture is fully opaque is HIS pixel. Without it the old cut's anti-aliased rim, half the other
man's colour, stayed in and drew a pale seam along the fill (seen on the clinch torso, zoomed; gone after).
- `only=` is a prefix, so it also cut 8 FIGHT4PIC4 runs (e.g. blue_cross_landed_r1 under blue_cross_landed) and 6 runs
  that have no layers (blue_jab_slipped_r1 ...): those files were put back from git / deleted, frames.json put back.
- 18 frames with no fill came out a few pixels different from HEAD (cleaned in place earlier): put back from git.
- `img/layers/frames.json`: **no row changed** (the feet points come from the same masks); no img/anim file touched.

## The sheets (`ops/previews/s594_fight4pic5/sheet_<run>.png`, before left / after right, the 4 largest fills of each; all opened)
- **blue_clinch** (+4,152 px): red tying up was a torso cut into pieces (head, a shoulder patch, an arm stump); after,
  one whole man, both gloves on, no seam (checked zoomed).
- **push** (+1,716): both arms were cut at the shoulder with a glove floating in front; after, both arms out to the gloves.
- **blue_lead_uppercut_missed_r1** (+1,582): blue's front leg / boot and the uppercut glove were cut; red's rear boot
  was missing; after, whole legs and boots, the glove on the arm.
- **blue_lead_uppercut_missed** (+1,562): the same at Long.
- **red_cross_slipped_r1** (+1,396): the cross ended at the wrist where blue's slipped head was; after, the arm and the
  glove whole to the end.
No speck, no jump (same feet track, same frame count and timing) on any of them.

## Test lines
- `python proto/twohands/tools/layers_specks.py`: before `LAYERS_SPECKS pictures=6966 with_specks=69 removable=0 kept_parts=86`, after `LAYERS_SPECKS pictures=6966 with_specks=4 removable=0 kept_parts=4`
- `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 250 31`: FIGHT4_PAGE 1920x945 seed=31: bouts finished 7, screens {'lead': 93, 'answer': 111, 'react_HE_MISSED': 12, 'react_YOUR_CORNER': 15, 'react_YOU_ARE_HURT': 7, 'react_GUARD_BROKEN': 1, 'react_CRITICAL': 4}, picture runs asked 564 (82 different), stage {'w': 1920, 'h': 945, 'low': 939, 'scroll': False}, errors 0
  (one run in the middle of the work came back with 0 bouts and errors 1 while other workers were editing fight4.html in
  this checkout; the run again straight after, and the final run above, are clean.)

## What is still not right
- 327 frame-sides keep the old cut because today's render does not match the shipped pose there
  (mostly feet a few px apart, the Inside holds and bobs, the landed body jab / body cross / body hook blocks). Making
  them whole needs a new two-man take of those runs (anim_web.py on a fresh render), which changes their look a little:
  not done here. Runs left with no fill at all: blue_both_high_high_r1, blue_both_high_low_bob_r1, blue_both_high_low_r1, blue_both_low_high_bob_r1, blue_both_low_low_bob_r1, blue_both_low_low_r1, blue_guard_bob_r1, blue_guard_r1, blue_lead_high_bob_r1, blue_lead_low_bob_r1, blue_lead_low_r1, blue_rear_high_bob_r1, blue_rear_high_r1, blue_rear_low_bob_r1, red_both_high_high_bob_r1, red_both_high_low_bob_r1, red_both_high_low_r1, red_both_low_high_bob_r1, red_both_low_low_bob_r1, red_both_low_low_r1, red_lead_high_bob_r1, red_lead_low_bob_r1, red_lead_low_r1, red_rear_high_bob_r1, red_rear_low_bob_r1, red_rear_low_r1.
- The FIGHT4PIC4 runs were filled with the older rule and may carry the same pale seam on big fills; their fills were
  small (150-1,000 px) and were checked zoomed then; a re-cut with the seam rule is one line if it shows.
- Draw order is the page's: a man drawn in front of the one who was in front in the take now shows a whole arm over him
  (the clinch / push most of all) instead of a cut one. Not changed here (fight4.html is not mine).
- The wrappers and the two scripts live in `E:/FightCamp/wt_tmp/FIGHT4PIC5` (outside git, as the brief owns no tools/ path).

## Census table (the 201 rendered runs, largest fill first)
contact = px where the men touch in the shipped mask (worst frame); N raw = the fill layers_cut would make (worst frame-side);
N used = the largest fill taken; filled / not = frame-sides filled / kept old because of a pose (or shade) mismatch.

| run | contact | N raw | N used | filled | not |
|---|---|---|---|---|---|
| blue_clinch | 1141 | 4152 | 4152 | 12 | 0 |
| push | 847 | 1716 | 1716 | 12 | 0 |
| blue_lead_uppercut_missed_r1 | 431 | 1582 | 1582 | 22 | 0 |
| blue_lead_uppercut_missed | 414 | 1562 | 1562 | 14 | 0 |
| red_cross_slipped_r1 | 155 | 1396 | 1396 | 12 | 0 |
| red_cross_slipped_r2 | 155 | 1396 | 1396 | 8 | 0 |
| red_lead_uppercut_missed_r1 | 350 | 1337 | 1337 | 22 | 0 |
| red_low_kick_blocked | 306 | 1241 | 1241 | 10 | 0 |
| red_low_kick_blocked_r2 | 306 | 1241 | 1241 | 12 | 0 |
| blue_low_kick_blocked | 283 | 1240 | 1240 | 8 | 0 |
| blue_low_kick_blocked_r2 | 283 | 1240 | 1240 | 10 | 0 |
| red_lead_uppercut_missed | 342 | 1235 | 1235 | 12 | 0 |
| red_body_hook_missed_r1 | 318 | 1171 | 1171 | 22 | 0 |
| red_cross_missed_r1 | 304 | 1143 | 1143 | 4 | 0 |
| blue_body_hook_missed_r1 | 390 | 1106 | 1106 | 14 | 0 |
| blue_cross_missed_r1 | 335 | 1051 | 1051 | 4 | 0 |
| blue_cross_slipped_r1 | 167 | 981 | 981 | 10 | 0 |
| blue_cross_slipped_r2 | 167 | 981 | 981 | 8 | 0 |
| red_low_kick_landed | 293 | 961 | 961 | 8 | 0 |
| red_low_kick_landed_r2 | 293 | 961 | 961 | 8 | 0 |
| red_body_hook_missed_r2 | 258 | 938 | 938 | 20 | 0 |
| blue_body_jab_landed | 206 | 897 | 897 | 6 | 0 |
| red_rear_hook_landed | 319 | 882 | 882 | 8 | 0 |
| red_rear_hook_landed_r1 | 319 | 882 | 882 | 10 | 6 |
| blue_rear_uppercut_missed_r1 | 277 | 857 | 857 | 12 | 0 |
| red_teep_landed | 179 | 826 | 826 | 10 | 0 |
| red_teep_landed_r2 | 179 | 826 | 826 | 10 | 0 |
| red_lead_uppercut_blocked | 206 | 818 | 818 | 10 | 0 |
| red_lead_uppercut_blocked_r1 | 206 | 818 | 818 | 17 | 0 |
| blue_teep_landed | 179 | 813 | 813 | 10 | 0 |
| blue_teep_landed_r2 | 179 | 813 | 813 | 12 | 0 |
| blue_low_kick_landed | 264 | 806 | 806 | 10 | 0 |
| blue_low_kick_landed_r2 | 264 | 806 | 805 | 8 | 2 |
| red_jab_slipped | 194 | 805 | 805 | 10 | 0 |
| red_jab_slipped_r2 | 194 | 805 | 805 | 10 | 0 |
| red_body_hook_landed_r1 | 264 | 796 | 796 | 21 | 0 |
| blue_rear_uppercut_landed | 323 | 771 | 771 | 14 | 0 |
| blue_rear_uppercut_landed_r1 | 323 | 771 | 771 | 22 | 0 |
| blue_lead_uppercut_landed | 240 | 748 | 748 | 12 | 0 |
| blue_lead_uppercut_landed_r1 | 240 | 748 | 748 | 20 | 0 |
| red_body_hook_missed | 159 | 716 | 716 | 14 | 0 |
| red_feint_r1 | 127 | 706 | 706 | 14 | 0 |
| red_overhand_rolled_r1 | 195 | 700 | 700 | 22 | 0 |
| red_body_hook_landed_r2 | 232 | 693 | 693 | 13 | 0 |
| red_rear_uppercut_missed_r1 | 349 | 684 | 684 | 10 | 0 |
| red_overhand_rolled_r2 | 195 | 680 | 680 | 14 | 0 |
| red_lead_hook_missed | 205 | 671 | 671 | 4 | 0 |
| red_lead_hook_missed_r1 | 205 | 671 | 671 | 8 | 0 |
| red_lead_hook_missed_r2 | 205 | 671 | 671 | 4 | 0 |
| blue_body_hook_missed_r2 | 178 | 659 | 659 | 14 | 0 |
| red_teep_blocked | 171 | 658 | 658 | 4 | 0 |
| red_teep_blocked_r2 | 171 | 658 | 658 | 6 | 0 |
| blue_cross_landed | 198 | 638 | 638 | 6 | 0 |
| blue_rear_hook_landed | 179 | 627 | 627 | 8 | 0 |
| blue_rear_hook_landed_r1 | 179 | 627 | 627 | 19 | 0 |
| blue_rear_hook_landed_r2 | 179 | 627 | 627 | 8 | 0 |
| blue_body_cross_missed_r1 | 268 | 618 | 618 | 10 | 0 |
| blue_body_cross_landed_r1 | 253 | 617 | 617 | 14 | 0 |
| blue_overhand_rolled_r1 | 172 | 615 | 615 | 22 | 0 |
| blue_body_cross_landed_r2 | 253 | 609 | 609 | 8 | 0 |
| red_body_cross_landed_r1 | 275 | 608 | 608 | 10 | 2 |
| blue_overhand_rolled_r2 | 164 | 582 | 582 | 16 | 0 |
| blue_body_hook_missed | 115 | 561 | 561 | 8 | 0 |
| blue_body_cross_landed | 253 | 560 | 560 | 6 | 0 |
| red_body_cross_missed_r1 | 291 | 536 | 536 | 9 | 0 |
| red_body_hook_landed | 225 | 503 | 503 | 10 | 0 |
| red_body_cross_landed | 264 | 476 | 476 | 7 | 0 |
| red_body_cross_landed_r2 | 264 | 510 | 468 | 6 | 1 |
| blue_body_hook_blocked_r2 | 189 | 465 | 465 | 6 | 5 |
| red_rear_uppercut_landed | 327 | 553 | 459 | 2 | 6 |
| red_rear_uppercut_landed_r1 | 327 | 553 | 459 | 3 | 13 (+2 shade) |
| blue_lead_hook_landed | 209 | 452 | 452 | 10 | 0 |
| blue_lead_hook_landed_r2 | 209 | 452 | 452 | 14 | 0 |
| red_body_jab_landed | 245 | 593 | 449 | 5 | 1 |
| red_body_jab_landed_r2 | 326 | 663 | 449 | 7 | 1 |
| red_cross_missed_r2 | 146 | 444 | 444 | 2 | 0 |
| blue_teep_blocked | 143 | 433 | 433 | 6 | 0 |
| blue_teep_blocked_r2 | 143 | 433 | 433 | 6 | 0 |
| red_rear_hook_missed | 106 | 429 | 429 | 6 | 0 |
| red_rear_hook_missed_r1 | 106 | 429 | 429 | 10 | 2 |
| red_rear_hook_missed_r2 | 106 | 429 | 429 | 6 | 0 |
| red_rear_hook_blocked | 149 | 415 | 415 | 6 | 0 |
| red_rear_hook_blocked_r1 | 149 | 415 | 415 | 8 | 3 |
| red_rear_hook_blocked_r2 | 149 | 415 | 415 | 6 | 0 |
| red_cross_leaned_r2 | 147 | 407 | 407 | 4 | 0 |
| blue_feint_r1 | 204 | 393 | 393 | 9 | 4 |
| red_lead_hook_leaned_r2 | 129 | 393 | 393 | 4 | 0 |
| red_body_hook_blocked_r1 | 169 | 391 | 391 | 10 | 1 |
| red_lead_hook_landed | 188 | 400 | 383 | 2 | 5 (+1 shade) |
| red_lead_hook_landed_r2 | 188 | 400 | 383 | 2 | 5 (+1 shade) |
| red_body_jab_missed_r2 | 142 | 380 | 380 | 10 | 0 |
| red_rear_uppercut_blocked | 98 | 351 | 351 | 6 | 0 |
| red_rear_uppercut_blocked_r1 | 98 | 351 | 351 | 6 | 3 |
| blue_lead_hook_leaned_r2 | 112 | 343 | 343 | 8 | 0 |
| red_overhand_leaned_r2 | 122 | 332 | 332 | 8 | 0 |
| blue_jab_slipped | 148 | 303 | 303 | 10 | 0 |
| blue_jab_slipped_r2 | 148 | 303 | 303 | 10 | 0 |
| blue_body_hook_blocked | 111 | 293 | 293 | 9 | 0 |
| red_body_hook_blocked_r2 | 77 | 286 | 286 | 7 | 0 |
| blue_rear_uppercut_blocked | 108 | 262 | 262 | 5 | 0 |
| blue_rear_uppercut_blocked_r1 | 108 | 262 | 262 | 17 | 0 |
| blue_lead_hook_rolled_r1 | 131 | 250 | 250 | 22 | 0 |
| blue_body_hook_blocked_r1 | 256 | 555 | 229 | 5 | 13 |
| blue_lead_hook_rolled_r2 | 100 | 220 | 220 | 14 | 0 |
| red_body_jab_missed | 91 | 220 | 220 | 6 | 0 |
| blue_body_cross_missed | 95 | 200 | 200 | 4 | 0 |
| blue_body_cross_missed_r2 | 95 | 200 | 200 | 4 | 0 |
| blue_rear_hook_blocked | 103 | 199 | 199 | 5 | 0 |
| blue_rear_hook_blocked_r1 | 103 | 199 | 199 | 9 | 0 |
| blue_rear_hook_blocked_r2 | 103 | 199 | 199 | 5 | 0 |
| red_jab_blocked | 111 | 190 | 190 | 8 | 0 |
| red_jab_blocked_r2 | 111 | 190 | 190 | 8 | 0 |
| red_lead_hook_rolled_r1 | 125 | 177 | 177 | 22 | 0 |
| red_lead_hook_rolled_r2 | 125 | 177 | 177 | 10 | 0 |
| red_lead_uppercut_landed | 219 | 930 | 176 | 3 | 5 |
| red_lead_uppercut_landed_r1 | 219 | 930 | 176 | 9 | 8 |
| blue_slip_in_r1 | 64 | 151 | 151 | 10 | 0 |
| blue_step_in_r1 | 64 | 151 | 151 | 10 | 0 |
| red_jab_leaned_r2 | 94 | 144 | 144 | 6 | 0 |
| red_lead_hook_blocked | 97 | 143 | 143 | 4 | 0 |
| red_lead_hook_blocked_r1 | 97 | 143 | 143 | 7 | 0 |
| red_lead_hook_blocked_r2 | 97 | 143 | 143 | 4 | 0 |
| red_jab_missed_r2 | 96 | 141 | 141 | 2 | 0 |
| blue_body_jab_missed_r2 | 80 | 132 | 132 | 4 | 0 |
| blue_lead_hook_blocked_r1 | 67 | 128 | 128 | 12 | 0 |
| blue_lead_hook_missed_r1 | 55 | 120 | 120 | 10 | 0 |
| red_back_off_r2 | 52 | 108 | 108 | 12 | 0 |
| red_both_high_high_r1 | 41 | 106 | 106 | 11 | 2 |
| red_both_low_high_r1 | 41 | 106 | 106 | 10 | 2 (+1 shade) |
| red_rear_high_r1 | 41 | 106 | 106 | 10 | 2 (+1 shade) |
| blue_low_kick_missed_r2 | 57 | 103 | 103 | 6 | 0 |
| blue_body_jab_missed | 74 | 100 | 100 | 4 | 0 |
| blue_low_kick_missed | 54 | 89 | 89 | 4 | 0 |
| red_body_hook_blocked | 65 | 88 | 88 | 7 | 0 |
| red_lead_high_r1 | 41 | 85 | 85 | 13 | 0 |
| blue_lead_hook_blocked | 67 | 84 | 84 | 4 | 0 |
| blue_lead_hook_blocked_r2 | 67 | 84 | 84 | 4 | 0 |
| blue_rear_hook_missed_r1 | 73 | 76 | 76 | 6 | 0 |
| blue_cross_blocked_r1 | 38 | 71 | 71 | 4 | 0 |
| red_slip_in_r1 | 40 | 70 | 70 | 10 | 0 |
| red_step_in_r1 | 40 | 70 | 70 | 10 | 0 |
| blue_rear_hook_missed | 55 | 68 | 68 | 2 | 0 |
| blue_rear_hook_missed_r2 | 55 | 68 | 68 | 2 | 0 |
| blue_overhand_leaned_r2 | 59 | 64 | 64 | 6 | 0 |
| blue_back_off_r2 | 39 | 68 | 61 | 8 | 1 |
| red_cross_blocked | 60 | 58 | 58 | 4 | 0 |
| red_cross_blocked_r1 | 60 | 58 | 58 | 6 | 0 |
| red_cross_blocked_r2 | 60 | 58 | 58 | 4 | 0 |
| blue_cross_missed_r2 | 54 | 57 | 57 | 2 | 0 |
| blue_cross_leaned_r2 | 55 | 55 | 55 | 2 | 0 |
| red_rear_uppercut_missed | 49 | 51 | 51 | 2 | 0 |
| red_guard_r1 | 40 | 46 | 46 | 1 | 0 (+1 shade) |
| blue_jab_blocked | 53 | 43 | 43 | 4 | 0 |
| blue_jab_blocked_r2 | 53 | 43 | 43 | 4 | 0 |
| red_jab_leaned | 49 | 40 | 40 | 4 | 0 |
| blue_jab_leaned | 41 | 34 | 34 | 4 | 0 |
| blue_jab_leaned_r2 | 41 | 34 | 34 | 5 | 0 |
| red_feint_r2 | 46 | 34 | 34 | 2 | 0 |
| blue_both_high_high_bob_r1 | 31 | 29 | 29 | 10 | 0 |
| red_cross_short | 26 | 29 | 29 | 2 | 0 |
| red_body_cross_missed_r2 | 28 | 27 | 27 | 4 | 0 |
| blue_body_cross_blocked_r1 | 21 | 26 | 26 | 8 | 0 |
| blue_both_low_high_r1 | 28 | 24 | 24 | 9 | 0 |
| blue_rear_low_r1 | 28 | 24 | 24 | 9 | 0 |
| blue_rear_uppercut_missed | 34 | 20 | 20 | 2 | 0 |
| red_teep_missed | 14 | 18 | 18 | 2 | 0 |
| red_teep_missed_r2 | 14 | 18 | 18 | 4 | 0 |
| blue_body_cross_blocked | 6 | 16 | 16 | 4 | 0 |
| blue_body_cross_blocked_r2 | 6 | 16 | 16 | 4 | 0 |
| red_body_jab_blocked | 11 | 15 | 15 | 4 | 0 |
| red_body_jab_blocked_r2 | 11 | 15 | 15 | 4 | 0 |
| red_body_cross_missed | 18 | 13 | 13 | 2 | 0 |
| blue_body_jab_blocked | 3 | 12 | 12 | 2 | 0 |
| blue_body_jab_blocked_r2 | 13 | 12 | 12 | 4 | 0 |
| blue_lead_high_r1 | 28 | 59 | 1 | 2 | 9 |
| blue_both_high_high_r1 | 28 | 72 | 0 | 0 | 10 |
| blue_both_high_low_bob_r1 | 31 | 29 | 0 | 0 | 5 |
| blue_both_high_low_r1 | 28 | 67 | 0 | 0 | 9 |
| blue_both_low_high_bob_r1 | 31 | 29 | 0 | 0 | 5 |
| blue_both_low_low_bob_r1 | 31 | 54 | 0 | 0 | 10 |
| blue_both_low_low_r1 | 28 | 72 | 0 | 0 | 10 |
| blue_guard_bob_r1 | 42 | 43 | 0 | 0 | 10 |
| blue_guard_r1 | 41 | 69 | 0 | 0 | 1 (+1 shade) |
| blue_lead_high_bob_r1 | 31 | 22 | 0 | 0 | 10 |
| blue_lead_low_bob_r1 | 31 | 26 | 0 | 0 | 5 |
| blue_lead_low_r1 | 28 | 72 | 0 | 0 | 10 |
| blue_rear_high_bob_r1 | 31 | 27 | 0 | 0 | 5 |
| blue_rear_high_r1 | 28 | 67 | 0 | 0 | 9 |
| blue_rear_low_bob_r1 | 31 | 54 | 0 | 0 | 10 |
| red_both_high_high_bob_r1 | 21 | 21 | 0 | 0 | 6 (+1 shade) |
| red_both_high_low_bob_r1 | 21 | 103 | 0 | 0 | 10 |
| red_both_high_low_r1 | 41 | 121 | 0 | 0 | 9 (+2 shade) |
| red_both_low_high_bob_r1 | 21 | 21 | 0 | 0 | 6 (+1 shade) |
| red_both_low_low_bob_r1 | 21 | 103 | 0 | 0 | 10 |
| red_both_low_low_r1 | 41 | 121 | 0 | 0 | 9 (+2 shade) |
| red_lead_high_bob_r1 | 21 | 21 | 0 | 0 | 5 |
| red_lead_low_bob_r1 | 21 | 103 | 0 | 0 | 10 |
| red_lead_low_r1 | 41 | 121 | 0 | 0 | 9 (+2 shade) |
| red_rear_high_bob_r1 | 21 | 21 | 0 | 0 | 5 |
| red_rear_low_bob_r1 | 21 | 103 | 0 | 0 | 10 |
| red_rear_low_r1 | 41 | 121 | 0 | 0 | 9 (+2 shade) |

Never touching, N = 0, old cut kept (119): blue_back_off, blue_back_off_r3, blue_body_cross_short, blue_body_hook_short, blue_both_high_high, blue_both_high_high_bob, blue_both_high_high_bob_r2, blue_both_high_high_r2, blue_both_high_low, blue_both_high_low_bob, blue_both_high_low_bob_r2, blue_both_high_low_r2, blue_both_low_high, blue_both_low_high_bob, blue_both_low_high_bob_r2, blue_both_low_high_r2, blue_both_low_low, blue_both_low_low_bob, blue_both_low_low_bob_r2, blue_both_low_low_r2, blue_check, blue_cross_blocked, blue_cross_blocked_r2, blue_cross_missed, blue_feint, blue_feint_r2, blue_guard, blue_guard_bob, blue_guard_bob_r2, blue_guard_r2, blue_jab_missed, blue_jab_missed_r2, blue_lead_high, blue_lead_high_bob, blue_lead_high_bob_r2, blue_lead_high_r2, blue_lead_hook_missed, blue_lead_hook_missed_r2, blue_lead_hook_short, blue_lead_low, blue_lead_low_bob, blue_lead_low_bob_r2, blue_lead_low_r2, blue_lead_uppercut_short, blue_lead_uppercut_short_r2, blue_rear_high, blue_rear_high_bob, blue_rear_high_bob_r2, blue_rear_high_r2, blue_rear_hook_short, blue_rear_low, blue_rear_low_bob, blue_rear_low_bob_r2, blue_rear_low_r2, blue_rear_uppercut_short, blue_rear_uppercut_short_r2, blue_slip_in, blue_slip_in_r2, blue_step_in, blue_step_in_r2, blue_teep_missed, blue_teep_missed_r2, red_back_off, red_back_off_r3, red_body_cross_blocked, red_body_cross_blocked_r1, red_body_cross_blocked_r2, red_body_cross_short, red_body_hook_short, red_both_high_high, red_both_high_high_bob, red_both_high_high_bob_r2, red_both_high_high_r2, red_both_high_low, red_both_high_low_bob, red_both_high_low_bob_r2, red_both_high_low_r2, red_both_low_high, red_both_low_high_bob, red_both_low_high_bob_r2, red_both_low_high_r2, red_both_low_low, red_both_low_low_bob, red_both_low_low_bob_r2, red_both_low_low_r2, red_check, red_cross_missed, red_feint, red_guard, red_guard_bob, red_guard_bob_r1, red_guard_bob_r2, red_guard_r2, red_jab_missed, red_lead_high, red_lead_high_bob, red_lead_high_bob_r2, red_lead_high_r2, red_lead_hook_short, red_lead_low, red_lead_low_bob, red_lead_low_bob_r2, red_lead_low_r2, red_lead_uppercut_short, red_lead_uppercut_short_r2, red_rear_high, red_rear_high_bob, red_rear_high_bob_r2, red_rear_high_r2, red_rear_hook_short, red_rear_low, red_rear_low_bob, red_rear_low_bob_r2, red_rear_low_r2, red_rear_uppercut_short, red_slip_in, red_slip_in_r2, red_step_in, red_step_in_r2.

No edit under proto/twohands/core/, none to fight4.html, fight4_layers.js, fight4_hud.js or version.js; no answer run.

FIGHT4PIC5 DONE
