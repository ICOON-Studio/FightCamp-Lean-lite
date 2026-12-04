# SHARPMEN1 / SHARPMEN2 result (S597) - the fighters drawn from 1024 px renders

Brief: ops/research/TASK_SHARPMEN1.md. SHARPMEN1 did the trial, the size switch and the first 142 men runs; SHARPMEN2
finished the render queue, shipped the rest, and ran the checks. Work files: E:/FightCamp/wt_tmp/SHARPMEN1 (not in git).

## What changed
- Fight pictures re-rendered at 1024 px (were 480) with the same camera, roots and takes: tools/pics2d_set.gd `px=<n>`.
- **Gate (ship.py):** a run ships only when every frame, shrunk back to 480, matches the shipped frame: silhouette IoU >= 0.955
  and bounding box within 3 px (calibrated on the trial: a true match is 0.970-0.981 / 1 px, another take 0.87-0.92 / 8-15 px).
  This keeps every table (frames.json, front.json, roots, feet, LayerData) valid unchanged, since they are in 480 units.
- Shipped at 1024: **men 178 of 265 runs, women 192 of 267**. Everything else stays at 480, for these reasons:
  - the new render picked another take (IoU under the bar), or
  - the render's own gate failed (a_short, w_m_more, w_h_r0/r1/r2, w_h3 - one run each), or
  - for women: moves the women's set has no picture for (ans_*, guard_r1/r2), or
  - 13 runs reverted after the trades check (below).
- The .exe reads a layer at 480 units whatever its size (Fight4RingApart.pic resizes a non-480 layer); the page's
  hand_ui.js draws a 1024 frame at the 480 one's size. Files: 11,319 WebP pictures in assets/fight4/men, assets/fight4/women,
  proto/twohands/img/anim, proto/twohands/img/layers. No new files, no table changed.
- **Sizes:** web img/ 145.7 -> 191.3 MB (+45.6); .exe men 77.1 -> 106.2 MB (+29.1), women 74.8 -> 104.3 MB (+29.4).

## Checks (EXCHFLOW2 bars)
The pixel bars are in 480 units. I ran tools/exchflow_frames.py through a wrapper (wt_tmp/SHARPMEN1/heads480.py) that brings
each 1024 picture back to 480 before measuring. That is the same as scaling every bar by 1024/480, and it handles the
mixed 480/1024 sets.
- `heads`: HEADS set=both runs=99 offenders=0.
- `trades` (EXCHFLOW2's trades12.json, 3,852 takes): the first pass had **7 offenders**. A control run on HEAD's 480
  pictures has 0, so the cause was the 1024 renders: borderline misses where the glove covers the head 80-130 px more one
  frame after contact. I reverted those runs to 480: men blue/red_body_hook_missed(_r1/_r2), blue_jab_missed_r2,
  red_body_jab_missed_r2; women blue_rear_hook_missed_r1, red_body_hook_missed_r1, blue/red_body_jab_missed,
  red_cross_missed_r1. After the reverts: TRADES_HEADS set=both takes=3852 offenders=0.
- FLOW (tools/exchflow_trace.gd): men chains=11 guard_frames=0 statue 0; women chains=11 guard_frames=0 statue 0.
- Cuts (tools/exchflow_jumps.py): men cut_max 59 px, women 57 px, both at red_body_hook_missed_r1 -> red_rear_hook_landed_r1.
  **Not from these pictures:** the same trace on HEAD's 480 pictures gives the same 59 / 57. Today's bout path (11 chains;
  EXCHFLOW2 had 7) reaches that cut. It is over the 50 px bar and belongs to the exchange-flow owner.
- tests/fight4_screen_test.gd: PASS, after a headless --import.

## Stills (ops/previews/s597_sharpmen1)
- exe/: tools/fight4_still.gd, 30 shots at 1920x1080, 0 script errors.
- sbs_cross_landing.png, sbs_slip_contact.png: the men at the same size, HUDC2's 480 pictures beside today's 1024.
  The outlines, faces, gloves and boots are crisp and no longer soft.
- web/ (1920x1080) and web945/: hudc1_play.py, a whole bout of 37 turns, 0 page errors. It reports "outside the stage"
  for card / HUD elements (the ring is outside that check). This comes from today's card layout (CARDFACE5, 06:17), not
  the pictures.
- sharp_blue.png / sharp_red.png: SHARPMEN1's one-move trial, 480 beside 1024.

## For the main session
- Export the .exe and push the test site (img/ grows 45.6 MB).
- Page version 0.597.24, one line added to version.js.
- Open items for others: the 59 / 57 px cut (exchange flow); the page bounds overflow at 945 and 1080 (cards).

SHARPMEN1 DONE
