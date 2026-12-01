# FIGHT4PIC4 - a glove that passes behind the other man's head is drawn whole (S590)

Console worker, 2026-12-01. Brief: `ops/research/TASK_FIGHT4PIC4.md`. Version on the pages: **0.590.1**.
Prior research followed: LAYERCLEAN1 (what was left and why), FIGHT4PIC2 / FIGHT4PIC3 (the masked render route and its
command lines), LAYERS0 / LAYERS1 (one man per picture, cut from the part mask). This task follows the brief's own line:
one man per picture, and the picture must hold the whole man.

## Step 1 - the list (before film, `ops/previews/s590_fight4pic4/before/sheet_*.png`, all 13 opened; each run's layers
also laid out frame by frame around the contact, both men)
On the 13 pairs, 13 scenes, 0 fallbacks. A glove cut at the wrist or showing as a part, by run (the pairs that play it):

| run | man | what was cut | pairs |
|---|---|---|---|
| red_jab_landed, _r2, _r1 | red | jab glove ends at the wrist wrap, 3 frames up to the contact | jab_v_jab_long / _close, cross_v_jab_mid, bodyjab_v_jab_close_blue |
| blue_jab_landed, _r2, _r1 | blue | jab glove a frayed part, 3 frames | jab_v_jab_long / _close, overhand_v_jab_mid, bodyjab_v_jab_close |
| red_cross_landed, _r2, _r1 | red | cross glove frayed / cut at the wrist at the contact | bodyhook_v_cross close / mid / long, bodyjab_v_cross_mid |
| red_rear_hook_landed_r2 (the overhand, Mid) | both | red's glove a part past blue's head; blue's lead glove a part behind red's | overhand_v_jab_mid |
| red_lead_hook_landed_r1 | red | hook glove frayed at the contact | hook_v_cross_close |
| red_body_jab_landed_r1 | red | glove small, then a detached piece after the contact | bodyjab_v_jab_close |
| blue_body_jab_landed_r1, _r2 | blue | glove a part where red's body covered it | bodyjab_v_jab_close_blue, bodyjab_v_cross_mid |
| blue_body_hook_landed, _r2, _r1 | blue | hook glove a part behind red's ribs | bodyhook_v_cross close / mid / long |
| blue_cross_landed_r1, _r2; blue_lead_hook_landed_r1 | both | the hit man's head / glove with a hole where the punch covered it | hook_v_cross_close, cross_v_jab_mid |
The five named in the brief are in it (bodyhook_v_cross close and mid, bodyjab_v_jab_close_blue, jab_v_jab_close,
overhand_v_jab_mid). The misses (red_cross_missed_r1, red_jab_missed_r2) had nothing cut.

## Why the mask could not do it
`layers=1` renders the part mask on a second viewport of the same frame: each pixel is the part IN FRONT
(`tools/pics2d_mask.gd`). Where the other man is in front of the glove, the mask and the colour picture both hold the
other man - there is no glove pixel to cut. So the man has to be drawn without the other man.

## What was added
- **`tools/pics2d_anim.gd` `solo=1`** (with `layers=1`; default off; 446 -> 494 lines): two more SubViewports on the
  same world, their cameras copied from the picture camera before every draw (as the mask camera is), each man's meshes
  on his own render layer, each solo camera blind to the other man. Drawn in the SAME frame as the picture and the mask
  (no wait between them), saved as `<frame>_solo_red.png` / `_solo_blue.png`. The two-man picture, the pose, the gate
  and the camera are untouched (checked below).
- **`proto/twohands/tools/layers_cut.py` `solo=<render_dir>,...`** (183 -> 230 lines): for a frame that has a solo
  picture, the man's layer is TODAY's cut, and only where the other man covered him in the take (his mask, +2 px) the
  pixels come from his own picture. So every layer stays the picture the page plays today, with the covered part filled
  in. A filled layer is cleaned for detached parts only (the LAYERCLEAN1 rim rule would eat the filled wrist). Prints
  `SOLO_FILL <run> <side> <k>: +<px> ...`. Frames with no solo picture are cut exactly as before.
- Why fill and not the whole solo picture: on 7 of the 20 runs today's renderer shades one man slightly differently from
  the render the page ships (pose identical - phase-correlation shift 0.0-0.3 px - but colour 7-15 apart against 3.5
  for webp alone: blue_cross_landed_r1/_r2, blue_lead_hook_landed_r1, red_body_jab_landed_r1, red_cross_landed_r1,
  red_lead_hook_landed_r1, blue_jab_landed). Swapping the whole man would change his look between runs; the fill only
  touches the hidden part (150-1,000 px a frame). Zoomed checks of the most different fills (blue_jab_landed red 5,
  red_jab_landed_r1 red 5, red_body_jab_landed_r1 blue 5) show no seam.

## Renders (one at a time; watchdog GREEN and no ArcheAge before each; work folder `E:/FightCamp/wt_tmp/FIGHT4PIC4`)
`python ops/Tools/godot_slot.py run --who FIGHT4PIC4 -- python tools/hidden_desktop.py run --timeout=3000 --log=<dir>.log
C:/Users/user/AppData/Local/Programs/Godot/Godot_v4.7.2-stable_win64.exe --path . --windowed --resolution 1920x1080
--audio-driver Dummy --fixed-fps 60 --script res://tools/pics2d_anim.gd -- <dir> art=toon set=m south=blue layers=1 solo=1 ...`

| dir | args | result | s |
|---|---|---|---|
| test_r1_redjab | range=1 only=red_jab_landed | runs=1 frames=11 refused=0 gate_failed=0 | 84 |
| r1 | range=1 only=blue_jab_landed,red_cross_landed,blue_cross_landed,red_body_jab_landed,blue_body_jab_landed,red_lead_hook_landed,blue_lead_hook_landed | runs=7 frames=73 refused=0 gate_failed=0 | 198 |
| r2 | range=2 only=red_jab_landed,blue_jab_landed,red_cross_landed,blue_cross_landed,blue_body_jab_landed,red_rear_hook_landed | runs=6 frames=63 refused=0 gate_failed=0 | 150 |
| r3 | range=3 only=red_jab_landed,blue_jab_landed,red_cross_landed | runs=3 frames=32 refused=0 gate_failed=0 | 99 |
| bh1 / bh2 / bh3 | range=1 / 2 / 3 only=blue_body_hook_landed take=pro_kidney_shot | runs=1 frames=11 refused=0 gate_failed=0 (each) | 52 |
Every run took the same take as the shipped row (pro_left_jab, pro_right_cross, pro_body_jab, pro_left_hook_ft,
pro_right_hook_ft, pro_kidney_shot). Every two-man frame compared with the shipped web frame (206 frames): same pose,
13 runs within webp noise (mean 3.6), the 7 above shaded differently. **No img/anim file was replaced** (anim_web.py
was not run: the two-man pictures the page plays stay as they are; the solo pictures feed only the cut).
Cut: `python proto/twohands/tools/layers_cut.py only=red_jab_landed,blue_jab_landed,red_cross_landed,blue_cross_landed_r,red_body_jab_landed_r1,blue_body_jab_landed_r,red_lead_hook_landed_r1,blue_lead_hook_landed_r1,red_rear_hook_landed_r2,blue_body_hook_landed solo=<the 7 dirs>`
-> `LAYERS_CUT runs=20`, 220 layer pictures changed. `img/layers/frames.json`: **no row changed**
(`git diff` empty - the feet points come from the same masks), so no row needed a hand edit.

## Look again (`fight4_page_film.py ops/previews/s590_fight4pic4/after pairs`, all 13 sheets opened)
13 pairs, 13 scenes, 0 fallbacks, `errors []`; scene edges move at most 1 px (bar 8). Each glove whole in every shot of
every pair: red's jab, cross and hooks reach full length over blue's head when red is drawn in front; where the man drawn
in front stands over the glove (jab_v_jab_long shot 6, bodyjab_v_cross_mid shot 6, cross_v_jab_mid shot 7) his head or
shoulder hides it - the visible part is unchanged there, which is what the camera would see. No arm ends in a straight
edge; both men head to feet; nothing drawn on or near them.
Before / after sheets: `ops/previews/s590_fight4pic4/before/sheet_*.png` and `.../after/sheet_*.png` (ops/previews is
not in git: the sheets stay on the PC).

## Test lines
- `python proto/twohands/tools/layers_specks.py`: before `LAYERS_SPECKS pictures=6066 with_specks=73 removable=0 kept_parts=90`,
  after `LAYERS_SPECKS pictures=6066 with_specks=69 removable=0 kept_parts=86` (did not rise)
- `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 250 31`: FIGHT4_PAGE 1920x945 seed=31: bouts finished 7, ... picture runs asked 544 (90 different), stage {'w': 1920, 'h': 945, 'low': 912, 'scroll': False}, errors 0
- `python proto/twohands/tools/fight4_page_play.py <out> 1360 633 200 32`: FIGHT4_PAGE 1360x633 seed=32: bouts finished 6, ... picture runs asked 414 (81 different), stage {'w': 1286, 'h': 633, 'low': 611, 'scroll': False}, errors 0
- `node --check proto/twohands/version.js`: OK (0.590.1); `python -m py_compile layers_cut.py`: OK; Godot parsed
  `pics2d_anim.gd` in all seven renders (no SCRIPT ERROR in the logs)

## What is still not right
- The page puts the man whose punch landed in front (fight4.html, not touched here). When both land, the leader is in
  front, so a trade can show one man's whole glove over the other's face where the real take had it just behind. That is
  a draw-order question, not a missing glove.
- The cut-at-the-wrist look may exist on runs outside these 13 pairs (other punch families, blocked and slipped runs,
  head moves). The same two lines fix any of them: a `solo=1` render of the run, then `layers_cut.py only=<run> solo=<dir>`.
- The 7 runs shaded differently by today's renderer are a sign the shipped renders are older than today's look; not
  changed here (no new take).
- While this ran, E: lost ~12 GB of free space in a few minutes from outside this task (Steam was running), and the
  watchdog went RED on disk writes twice; every render waited for GREEN.

No edit under proto/twohands/core/ or to fight4.html; not pushed.

FIGHT4PIC4 DONE
