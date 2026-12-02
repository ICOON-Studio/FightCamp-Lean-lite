# ANIMOCLOSE1 - the bought pack's slip, roll and blocks at CLOSE range (S594, console worker)

Brief: `ops/research/TASK_ANIMOCLOSE1.md` (worker rules `ops/research/WORKER_S566.md`). Verdict followed: LAYERS (one man per
picture; the page owns each spot), on ANIMOANS1's route (`docs/ANIMOANS1_RESULT.md` items 1 and 3) and ANSWERPICS1's STOP rule
(`docs/ANSWERPICS1_RESULT.md`). Nothing under `proto/twohands/core/` changed, and nothing in `fight4.html`, `fight4_layers.js`,
`fight4_hud.js` or `version.js`. Only the eight `*_ans_*_r1` runs changed (checked row by row against HEAD: no other row
and no other key of either frames.json).

## 1. The lean taken out (tools/animo_bake.gd, `upright=<m>`)
- **The pack's own upright guard is no reference.** First try: match each trunk bone to the pack's `Basic_Guard`. Measured,
  it leans almost as much (head 0.13 m ahead of the hips; Philly guard 0.18 m), so I dropped it.
- **What it does now:** the whole take's trunk is tilted back about the hips' side-to-side axis by ONE fixed angle, the same on
  every frame (Spine a third, Chest two thirds, UpperChest / Neck / Head all of it; the arms turn with the UpperChest so the
  gloves keep their place on the body; hips and legs untouched). The angle is solved so the head sits `<m>` ahead of the
  hips at the take's FIRST pose. The move itself (the bend, the lay back, the parry) is kept, starting upright. Saved as
  `animo_<take>[_a<n>]_up.res` (outside the repo, `E:/FightCamp/wt_tmp/animo_baked/`), so the older bakes stay as they were.
- **Value taken: `upright=0.02`** -> tilt -22.4 deg; every Philly take starts from the same guard (head 0.168 m -> 0.020 m ahead).
- **One-rep trial first** (Bend_At_Waist at half size, Close, blue only): the take's first pose against OUR guard's head went
  from **0.174 m toward the punch / 0.139 m low** (ROLLHALF, S593) to **0.012 m toward / 0.061 m low**. Strip opened
  (`E:/FightCamp/wt_tmp/ANIMOCLOSE1/trial_strip.jpg`): the roll bends under red's gloves, not into his chest as the S593 Close
  frame did. Then the rest.
- Command: `python ops/Tools/godot_slot.py run --who <task> -- <godot.exe> --headless --audio-driver Dummy --path . --script
  res://tools/animo_bake.gd -- takes=Lay_Back,Rear_Parry upright=0.02` (and `takes=Bend_At_Waist,Rear_Elbow_Block amount=0.5
  upright=0.02`). `ANIMO_BAKE DONE errors=0` each time; the file is 240 lines.

## 2. The four answers at Close (8 runs, both colours)
Render (watchdog GREEN, no ArcheAge running, one render at a time): `python tools/hidden_desktop.py run ... --script
res://tools/pics2d_anim_ans.gd -- <dir> art=toon set=m south=blue ans=slip:Lay_Back_up,roll:Bend_At_Waist_a50_up,
blockhigh:Rear_Parry_up,blocklow:Rear_Elbow_Block_a50_up ranges=1 layers=1 solo=1 at=blockhigh:0.24,blocklow:0.24` ->
`PICS2D_ANIM runs=8 frames=150 refused=0 gate_failed=0`; `anim_web.py <dir> --strips ops/previews/s594_animoclose1/strips` ->
`ANIM_WEB kept=8 skipped=0`; `layers_cut.py only=<the 8 runs> solo=<dir>` -> `LAYERS_CUT runs=8`; `layers_specks.py
only=red_ans_,blue_ans_` -> `pictures=900 with_specks=0`.

| answer | run | take | frames | contact | head at the contact, from OUR guard's head (blue / red) |
|---|---|---|---|---|---|
| SLIP | `<colour>_ans_slip_r1` | Lay_Back_up | 18 | 3 | 0.38 / 0.33 m away, 0.19 / 0.20 m down |
| ROLL | `<colour>_ans_roll_r1` (new) | Bend_At_Waist_a50_up | 23 | 5 | 0.19 / 0.17 m toward, 0.23 / 0.25 m down (S593: 0.31 toward, 0.34 down) |
| BLOCK HIGH | `<colour>_ans_blockhigh_r1` | Rear_Parry_up | 16 | 3 | 0.10 / 0.08 m away, 0.02 / 0.04 m down |
| BLOCK LOW | `<colour>_ans_blocklow_r1` | Rear_Elbow_Block_a50_up | 18 | 3 | 0.06 / 0.05 m toward, 0.12 / 0.13 m down |
Feet stay within 0.022 m of their guard height in every run.

## 3. Against the punch (sheets opened, each; `ops/previews/s594_animoclose1/`, git-ignored, on this PC)
RED first: ANIMOANS1's Close sheets (`ops/previews/s591_animoans1/sheets/sheet_*_r1_*.jpg`): the slip took the cross on the
forehead (40 px), the high block let the jab cross the face, the low block's men overlapped, the roll's bent head was in red's hips.
- `sheets/sheet_slip_r1_v_cross.jpg` - **works**: blue lays back from upright, the cross ends in front of his gloves (head 0 px, arm 41 px).
- `sheets/sheet_roll_r1_v_lead_hook.jpg` - **works**: the hook passes over the bent head (0 px); his head is beside red's
  chest, no longer in his hips. Like the Mid roll the page already plays, the head comes up near the glove's end spot
  0.06-0.12 s after the contact (see below).
- `sheets/sheet_blockhigh_r1_v_jab.jpg` - **with no stop the jab lands on the face** (125 px, the landed run goes past the
  parry glove, as at Long and Mid before ANSWERPICS1's stop). With the stop: works (next line).
- `sheets/sheet_blocklow_r1_v_body_jab.jpg` - **works**: the body jab meets the forearm (head 0 px, arm 28 px).
- `stops_r1.jpg` - the four blocks with the stops below, both men attacking (8 contact pictures at 2x): the jab and the cross
  stop on the raised rear glove in front of the face; the body jab and the body cross stop on the lead glove / forearm in front
  of the belly. Both men whole, head to feet, feet on the floor, no limb through a body.
- `strips/` - the 8 runs frame by frame (anim_web's strips).

## 4. The STOP rows for d = 1 (for the main session to wire)
Measured as ANSWERPICS1 did, at the contact frame, BOTH men attacking, with `ops/previews/s594_animoclose1/tools/stop_band.py`
(also `E:/FightCamp/wt_tmp/ANIMOCLOSE1/`). Clean = the glove's front 26 px lands on the blocking arms (20 px or more) and at most
2 px on any other part. **Check on the tool:** on today's Long and Mid runs it gives exactly ANSWERPICS1's bands (high v jab
12-16 / 8-14 and 18-22 / 14-20, high v cross 10-16 / 12-18 and 28-34 / 26-32).
| block v punch | Close: red attacks / blue attacks (cm) | taken (d = 1) |
|---|---|---|
| high v jab | 20-28 / 20-28 | **0.24** |
| high v cross | 26-40 / 30-40 | **0.34** |
| low v body jab | 26-56 / 18-46 | **0.30** |
| low v body cross | 32-60 / 22-52 | **0.36** |
Taken = inside both bands, toward the low end, so the punch reaches as far as it cleanly can. In `fight4_layers.js` terms:
`STOP.blockhigh = { jab: [0.13, 0.19, 0.24], cross: [0.14, 0.30, 0.34] }`, `STOP.blocklow = { body_jab: [0.20, 0.20, 0.30],
body_cross: [0.20, 0.24, 0.36] }` with index `d >= 3 ? 0 : d === 2 ? 1 : 2`, and `playNew`'s answer branch opened to d = 1
(today it takes `d >= 2`). The slip and the roll need no stop at Close (0 px on the head). Not edited by me (brief).

Run names for d = 1: `red_ans_slip_r1`, `blue_ans_slip_r1`, `red_ans_roll_r1`, `blue_ans_roll_r1`, `red_ans_blockhigh_r1`,
`blue_ans_blockhigh_r1`, `red_ans_blocklow_r1`, `blue_ans_blocklow_r1` (rows carry `contact`: 3, 5, 3, 3).

## 5. Test lines as printed
- `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 250 31` -> `bouts finished 7, ... stage {'w': 1920, 'h': 945,
  'low': 939, 'scroll': False}, errors 0`
- `python proto/twohands/tools/fight4_page_answers.py <out> 24` -> `NEVER CAME UP: none (scouted 4 bouts, replayed 3, 467 s)` /
  `ANSWERS shown=6/6 errors=0`
- Jumps from the guard picture `blue_guard_bob_r1` frame 0 (each man's box edges, placed by the page's rule): FIRST frame
  1.5-2.5 px on all 8 runs; LAST frame roll 2.0-2.5, block low 1.5-2.0, slip 7.5 / 13.5, block high 10.5 / 14.5 px.

## What is still not right
1. **Last frame of the slip and the high block, 7.5-14.5 px off the guard picture** (bar 8) - ANIMOANS1 item 2, the same at Long
   and Mid: Lay_Back and Rear_Parry move the rear foot ~8 cm and the tail does not bring it back. On the page the carry eases
   it (ANSWERPICS1 measured 0-0.5 px scene ends at Long / Mid); a foot target at the guard stance in the bake's tail would fix
   the pictures themselves.
2. **The roll's head rises back near the hook's end spot** 0.06-0.12 s after the contact (the attacker's LANDED run holds his
   glove where the head was). Same at Mid, which the page already plays. A roll-specific attacker tail (the glove carrying on
   past) would clear it.
3. The pack's Philly guard still shows in the ARMS: lead glove low at the belly during the take (the tilt keeps the arms on
   the body as they were). Reads as a guard; it is not our high guard.
4. The head at the take's first pose is still 0.06 m lower than our guard's (the Philly knee bend; the legs were left alone).
5. Only Close was baked upright. Long and Mid keep the S591 / S593 bakes (they work there); re-rendering them from the
   `_up` takes would make all three ranges one take - not done, the brief changes only `_r1`.
6. Sheets, strips and the measure tools are under `ops/previews/`, which git ignores - on this PC only.

## For the owner (three lines)
1. Up close, the pack's answers no longer lean into the punch: we straighten the fighter's back before the move starts.
2. At Close the lay-back slip and the duck under a hook now beat the punch; both blocks catch it on the glove or forearm.
3. The main session wires them into the fight page after a look (four numbers are ready).

ANIMOCLOSE1 DONE
