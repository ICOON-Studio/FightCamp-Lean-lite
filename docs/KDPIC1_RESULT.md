# KDPIC1 (S585) - the knockdown in pictures: he goes down where he stands, and he gets up

Task: `ops/research/TASK_KDPIC1.md` (rule F of `ops/research/CORE_SCOPE_S584.md`, owner: "Yes, do the cut list"). Console
worker, S585. (The same task id was used in S566 for "the knockdown stays inside the ring"; that report is kept below.)
Prior research followed: docs/GLIDE2_RESULT.md (ranges, the glide, the edge table), docs/LAYERS1_RESULT.md (`south=blue` +
`layers=1` on every render), docs/ROLLPIC1_RESULT.md (a strip opened for every run, 0 jumps), and the S566 KDPIC1 below (the fall
is turned and cut to stay in the ropes: tools/pics2d_ko_room.gd, used as it is).

All renders: `south=blue layers=1 art=toon set=m`, the owner's ring camera, ONE windowed render at a time through
`ops/Tools/godot_slot.py` + `tools/hidden_desktop.py`. Before each render: `godot_slot.py status` (no hidden_desktop job), no
ArcheAge process, `pc_watchdog.ps1 -Once` GREEN (every time: 48-56 C, CPU 12-49%). Nothing opened on his monitors; every picture
was read with the file tool. Work folder: `E:/FightCamp/wt_tmp/KDPIC1` (render dirs r2, r1, r3, r3b, logs, contact sheets
`sheet_*.png`, strips in `strips/`, the edge script `kd_edges.py`).

## What was built
- **tools/pics2d_down.gd** (new, 240 lines). `tools/pics2d_anim_more.gd`, where the Long knockdown runs live, is at the 500-line rule, so
  the new runs are their own tool extending it. Nothing under scripts/ changed, no page touched, no existing run replaced.
  - `range=2|1`: `<col>_<punch>_ko_r2 / _r1`. The landed punch's knockdown exactly as `_punch_ko_run` makes the Long one,
    with the pair stood as the landed range run stands it: the puncher in by RANGE_M (Mid 0.355 m, Close 0.55 m), into the
    punch's spot for the contact and back to his range spot after it on the landed run's own glide (`_glide_w`, out from
    +0.06 s to +0.30 s). The man hit falls where he stood, fitted in the ropes by KoRoom (turned 75 / 85 deg, travel cut 11 / 28%:
    the same fit as the Long runs).
  - `range=3|2|1`: `<col>_getup[_r2|_r1]`, `<col>` = the man who gets up. The cross's knockdown played on the same clock to its
    last picture (so the first get-up picture IS the knockdown's last), then the game's beat-the-count take joined from the floor
    (KnockdownCount's own join, half-life 0.15 s over 0.6 s): he lies a breath, rolls over onto his knees (the fall's turn unwinds
    over 23.2-24.9 s of the take), takes a knee, rises (his body is carried from where he lay to his own spot over 26.5-28.5 s,
    hips held where they lay until then: no slide on the floor), and is handed to his guard at the take's RISE_TO (29.05 s, as
    KnockdownCount._rise_watch does). The other man stands in his guard on his range spot the whole time.
  - At Long each punch's knockdown (the S553 runs, made with no glide) leaves the puncher on THAT punch's spot (cross 0.24-0.32 m,
    hooks 0.54-0.58 m, rear uppercut 0.66-0.67 m in): one get-up per punch, `<col>_getup_<punch>`; the cross keeps the plain name
    `<col>_getup`. The puncher walks back to his Long spot over the first 2 s (0.4-2.4 s) of the get-up.
  - `probe_rise=1`: the countdown takes as strips (the watch below). `feet_probe=1`: the boots measure, no pictures.
- **tools/pics2d_anim.gd** (+2 lines): `_pose_at` also fires `pl["then"]` events on the same clock (the get-up after the fall).
- **proto/twohands/img/anim/frames.json**: 32 NEW rows (26 made + 6 overhand aliases, `same_as` the rear hook as every overhand row is),
  added by `anim_web.py` (git: 1612 lines added, 0 removed; no existing row touched; the camera block unchanged). Pictures are twice as
  wide as a standing run (960 x 480 web), as the Long knockdown runs are; every picture has its part mask beside it (`masks`), and
  each row carries `range`, `offs`, `contact` (the knockdowns: 0; the get-ups: -1) and `hit` (the knockdowns).

## Step 2 - the get-up take: watched, chosen
clip_db.json has no "get up" / "stand up" / "recover" row; the takes that stand a man up are the game's own countdown takes (kind
`knockdown`, KnockdownCount.RISE_FROM / RISE_TO). Each was rendered from 1 s before its rise to its end on the ring camera and
watched (`sheet_probe_*.png`):
| take | what it shows | verdict |
|---|---|---|
| pro_knockout_countdown_v1 | on his back, curls onto his side, rises through a crouch | reads as a man getting up, not a boxer beating the count |
| **pro_knockout_countdown_v2** | on his back, rolls over onto his knees, ONE KNEE down, stands, guard up | **chosen**: the boxer beating the count |
| pro_knockout_countdown_v3 | sits up, gets onto his feet from a squat | usable, less clear than v2 |
| mc_knockout_count | v1's motion (same RISE times), played: false | not used |

## The runs (every one opened on a contact sheet cropped to the men)
Edge checks = `E:/FightCamp/wt_tmp/KDPIC1/kd_edges.py` on the web pictures: where each man stands = the middle of his shorts
(edge_table.py's colours, 480-px page units; a wide picture is read on its middle square). Standing pictures: the shorts band, as
edge_table.py; a man on the floor: every shorts pixel. A get-up whose stood-in man is red is slid as the page slides a red run.
**JUMPS 0 over 55 checks; the worst is 2.0 px.**

| run | range | frames | take | gate (numbers) | hold-edge checks (red / blue px, > 8 = jump) |
|---|---|---|---|---|---|
| blue_cross_ko_r1 | Close | 11 | pro_right_cross then pro_knockout_v1 | contact: Gate.punch PASS, step 0.24 m; fall turned 75 deg, cut 11% (KoRoom, in the ropes); nearest boot/shin to the puncher in the fall 0.208 m | blue_cross_landed_r1 contact → blue_cross_ko_r1 first: -0.9 / -0.1<br>blue_cross_ko_r1 last → red_getup_r1 first: +0.0 / -0.1 |
| blue_cross_ko_r2 | Mid | 11 | pro_right_cross then pro_knockout_v1 | contact: Gate.punch PASS, step 0.24 m; fall turned 75 deg, cut 11% (KoRoom, in the ropes); nearest boot/shin to the puncher in the fall 0.380 m | blue_cross_landed_r2 contact → blue_cross_ko_r2 first: -0.9 / -0.1<br>blue_cross_ko_r2 last → red_getup_r2 first: +0.2 / +0.0 |
| blue_getup | Long | 14 | pro_knockout_countdown_v2 23.0-29.05 s (after pro_knockout_v1) | knockdown of pro_right_cross (contact gate PASS); fall turned 85 deg, cut 28%; up: head 1.62 m, root on his spot 0 m, hips over root 0.03 m; whole in picture: inside | red_cross_ko last → blue_getup first: -1.8 / +0.0<br>blue_getup last → hold blue_both_high_high_0.webp: +1.2 / +0.1 |
| blue_getup_lead_hook | Long | 14 | pro_knockout_countdown_v2 23.0-29.05 s (after pro_knockout_v1) | knockdown of pro_left_hook_ft (contact gate PASS); fall turned 85 deg, cut 28%; up: head 1.62 m, root on his spot 0 m, hips over root 0.03 m; whole in picture: inside | red_lead_hook_ko last → blue_getup_lead_hook first: +0.1 / -0.2<br>blue_getup_lead_hook last → hold blue_both_high_high_0.webp: +0.7 / +0.1 |
| blue_getup_overhand | Long | 14 | = blue_getup_rear_hook (alias, as every overhand row) | as blue_getup_rear_hook | as blue_getup_rear_hook |
| blue_getup_r1 | Close | 14 | pro_knockout_countdown_v2 23.0-29.05 s (after pro_knockout_v1) | knockdown of pro_right_cross (contact gate PASS); fall turned 85 deg, cut 28%; up: head 1.62 m, root on his spot 0 m, hips over root 0.03 m; whole in picture: inside; nearest boot/shin to the other man 0.151 m | red_cross_ko_r1 last → blue_getup_r1 first: -1.5 / -0.0<br>blue_getup_r1 last → hold blue_both_high_high_r1_0.webp: +1.2 / +0.1<br>red_lead_hook_ko_r1 last → blue_getup_r1 first: -0.1 / -0.1<br>red_rear_hook_ko_r1 last → blue_getup_r1 first: -0.1 / -0.2<br>red_rear_uppercut_ko_r1 last → blue_getup_r1 first: -0.4 / +0.0<br>red_overhand_ko_r1 last → blue_getup_r1 first: -0.1 / -0.2 |
| blue_getup_r2 | Mid | 14 | pro_knockout_countdown_v2 23.0-29.05 s (after pro_knockout_v1) | knockdown of pro_right_cross (contact gate PASS); fall turned 85 deg, cut 28%; up: head 1.62 m, root on his spot 0 m, hips over root 0.03 m; whole in picture: inside; nearest boot/shin to the other man 0.240 m | red_cross_ko_r2 last → blue_getup_r2 first: -0.7 / +0.0<br>blue_getup_r2 last → hold blue_both_high_high_r2_0.webp: +1.0 / -0.0<br>red_lead_hook_ko_r2 last → blue_getup_r2 first: +0.2 / +0.2<br>red_rear_hook_ko_r2 last → blue_getup_r2 first: +0.2 / +0.2<br>red_overhand_ko_r2 last → blue_getup_r2 first: +0.2 / +0.2 |
| blue_getup_rear_hook | Long | 14 | pro_knockout_countdown_v2 23.0-29.05 s (after pro_knockout_v1) | knockdown of pro_right_hook_ft (contact gate PASS); fall turned 85 deg, cut 28%; up: head 1.62 m, root on his spot 0 m, hips over root 0.03 m; whole in picture: inside | red_rear_hook_ko last → blue_getup_rear_hook first: -0.1 / -0.2<br>blue_getup_rear_hook last → hold blue_both_high_high_0.webp: +0.8 / +0.1 |
| blue_getup_rear_uppercut | Long | 14 | pro_knockout_countdown_v2 23.0-29.05 s (after pro_knockout_v1) | knockdown of pro_right_uppercut (contact gate PASS); fall turned 85 deg, cut 28%; up: head 1.62 m, root on his spot 0 m, hips over root 0.03 m; whole in picture: inside | red_rear_uppercut_ko last → blue_getup_rear_uppercut first: +0.1 / -0.2<br>blue_getup_rear_uppercut last → hold blue_both_high_high_0.webp: +1.0 / -0.0 |
| blue_lead_hook_ko_r1 | Close | 11 | pro_left_hook_ft then pro_knockout_v1 | contact: Gate.punch PASS, step 0.54 m; fall turned 75 deg, cut 11% (KoRoom, in the ropes); nearest boot/shin to the puncher in the fall 0.208 m | blue_lead_hook_landed_r1 contact → blue_lead_hook_ko_r1 first: -0.5 / +0.1<br>blue_lead_hook_ko_r1 last → red_getup_r1 first: +0.3 / -1.5 |
| blue_lead_hook_ko_r2 | Mid | 11 | pro_left_hook_ft then pro_knockout_v1 | contact: Gate.punch PASS, step 0.54 m; fall turned 75 deg, cut 11% (KoRoom, in the ropes); nearest boot/shin to the puncher in the fall 0.376 m | blue_lead_hook_landed_r2 contact → blue_lead_hook_ko_r2 first: -0.5 / +0.1<br>blue_lead_hook_ko_r2 last → red_getup_r2 first: -0.1 / -1.3 |
| blue_overhand_ko_r1 | Close | 11 | = blue_rear_hook_ko_r1 (alias, as every overhand row) | as blue_rear_hook_ko_r1 | as blue_rear_hook_ko_r1 |
| blue_overhand_ko_r2 | Mid | 11 | = blue_rear_hook_ko_r2 (alias, as every overhand row) | as blue_rear_hook_ko_r2 | as blue_rear_hook_ko_r2 |
| blue_rear_hook_ko_r1 | Close | 11 | pro_right_hook_ft then pro_knockout_v1 | contact: Gate.punch PASS, step 0.54 m; fall turned 75 deg, cut 11% (KoRoom, in the ropes); nearest boot/shin to the puncher in the fall 0.208 m | blue_rear_hook_landed_r1 contact → blue_rear_hook_ko_r1 first: -1.1 / -0.1<br>blue_rear_hook_ko_r1 last → red_getup_r1 first: -0.3 / -0.0 |
| blue_rear_hook_ko_r2 | Mid | 11 | pro_right_hook_ft then pro_knockout_v1 | contact: Gate.punch PASS, step 0.54 m; fall turned 75 deg, cut 11% (KoRoom, in the ropes); nearest boot/shin to the puncher in the fall 0.376 m | blue_rear_hook_landed_r2 contact → blue_rear_hook_ko_r2 first: -1.0 / -0.1<br>blue_rear_hook_ko_r2 last → red_getup_r2 first: +0.3 / +0.2 |
| blue_rear_uppercut_ko_r1 | Close | 11 | pro_right_uppercut then pro_knockout_v1 | contact: Gate.punch PASS, step 0.66 m; fall turned 75 deg, cut 11% (KoRoom, in the ropes); nearest boot/shin to the puncher in the fall 0.208 m | blue_rear_uppercut_landed_r1 contact → blue_rear_uppercut_ko_r1 first: -1.4 / +0.1<br>blue_rear_uppercut_ko_r1 last → red_getup_r1 first: +0.1 / -1.1 |
| red_cross_ko_r1 | Close | 11 | pro_right_cross then pro_knockout_v1 | contact: Gate.punch PASS, step 0.32 m; fall turned 85 deg, cut 28% (KoRoom, in the ropes); nearest boot/shin to the puncher in the fall 0.117 m | red_cross_landed_r1 contact → red_cross_ko_r1 first: +0.1 / -0.7<br>red_cross_ko_r1 last → blue_getup_r1 first: -1.5 / -0.0 |
| red_cross_ko_r2 | Mid | 11 | pro_right_cross then pro_knockout_v1 | contact: Gate.punch PASS, step 0.32 m; fall turned 85 deg, cut 28% (KoRoom, in the ropes); nearest boot/shin to the puncher in the fall 0.240 m | red_cross_landed_r2 contact → red_cross_ko_r2 first: +0.1 / -0.7<br>red_cross_ko_r2 last → blue_getup_r2 first: -0.7 / +0.0 |
| red_getup | Long | 14 | pro_knockout_countdown_v2 23.0-29.05 s (after pro_knockout_v1) | knockdown of pro_right_cross (contact gate PASS); fall turned 75 deg, cut 11%; up: head 1.52 m, root on his spot 0 m, hips over root 0.02 m; whole in picture: inside | blue_cross_ko last → red_getup first: +0.0 / +0.0<br>red_getup last → hold blue_both_high_high_0.webp: +1.3 / -0.7 |
| red_getup_lead_hook | Long | 14 | pro_knockout_countdown_v2 23.0-29.05 s (after pro_knockout_v1) | knockdown of pro_left_hook_ft (contact gate PASS); fall turned 75 deg, cut 11%; up: head 1.52 m, root on his spot 0 m, hips over root 0.02 m; whole in picture: inside | blue_lead_hook_ko last → red_getup_lead_hook first: +0.0 / +0.0<br>red_getup_lead_hook last → hold blue_both_high_high_0.webp: +1.3 / -1.4 |
| red_getup_overhand | Long | 14 | = red_getup_rear_hook (alias, as every overhand row) | as red_getup_rear_hook | as red_getup_rear_hook |
| red_getup_r1 | Close | 14 | pro_knockout_countdown_v2 23.0-29.05 s (after pro_knockout_v1) | knockdown of pro_right_cross (contact gate PASS); fall turned 75 deg, cut 11%; up: head 1.52 m, root on his spot 0 m, hips over root 0.02 m; whole in picture: inside; nearest boot/shin to the other man 0.161 m | blue_cross_ko_r1 last → red_getup_r1 first: +0.0 / -0.1<br>red_getup_r1 last → hold blue_both_high_high_r1_0.webp: +0.9 / +0.0<br>blue_lead_hook_ko_r1 last → red_getup_r1 first: +0.3 / -1.5<br>blue_rear_hook_ko_r1 last → red_getup_r1 first: -0.3 / -0.0<br>blue_rear_uppercut_ko_r1 last → red_getup_r1 first: +0.1 / -1.1<br>blue_overhand_ko_r1 last → red_getup_r1 first: -0.3 / -0.0 |
| red_getup_r2 | Mid | 14 | pro_knockout_countdown_v2 23.0-29.05 s (after pro_knockout_v1) | knockdown of pro_right_cross (contact gate PASS); fall turned 75 deg, cut 11%; up: head 1.52 m, root on his spot 0 m, hips over root 0.02 m; whole in picture: inside; nearest boot/shin to the other man 0.350 m | blue_cross_ko_r2 last → red_getup_r2 first: +0.2 / +0.0<br>red_getup_r2 last → hold blue_both_high_high_r2_0.webp: +1.2 / -0.6<br>blue_lead_hook_ko_r2 last → red_getup_r2 first: -0.1 / -1.3<br>blue_rear_hook_ko_r2 last → red_getup_r2 first: +0.3 / +0.2<br>blue_overhand_ko_r2 last → red_getup_r2 first: +0.3 / +0.2 |
| red_getup_rear_hook | Long | 14 | pro_knockout_countdown_v2 23.0-29.05 s (after pro_knockout_v1) | knockdown of pro_right_hook_ft (contact gate PASS); fall turned 75 deg, cut 11%; up: head 1.52 m, root on his spot 0 m, hips over root 0.02 m; whole in picture: inside | blue_rear_hook_ko last → red_getup_rear_hook first: -0.0 / +0.1<br>red_getup_rear_hook last → hold blue_both_high_high_0.webp: +1.3 / +2.0 |
| red_getup_rear_uppercut | Long | 14 | pro_knockout_countdown_v2 23.0-29.05 s (after pro_knockout_v1) | knockdown of pro_right_uppercut (contact gate PASS); fall turned 75 deg, cut 11%; up: head 1.52 m, root on his spot 0 m, hips over root 0.02 m; whole in picture: inside | blue_rear_uppercut_ko last → red_getup_rear_uppercut first: +0.0 / +0.0<br>red_getup_rear_uppercut last → hold blue_both_high_high_0.webp: +1.4 / -1.6 |
| red_lead_hook_ko_r1 | Close | 11 | pro_left_hook_ft then pro_knockout_v1 | contact: Gate.punch PASS, step 0.56 m; fall turned 85 deg, cut 28% (KoRoom, in the ropes); nearest boot/shin to the puncher in the fall 0.120 m | red_lead_hook_landed_r1 contact → red_lead_hook_ko_r1 first: -0.1 / -0.7<br>red_lead_hook_ko_r1 last → blue_getup_r1 first: -0.1 / -0.1 |
| red_lead_hook_ko_r2 | Mid | 11 | pro_left_hook_ft then pro_knockout_v1 | contact: Gate.punch PASS, step 0.56 m; fall turned 85 deg, cut 28% (KoRoom, in the ropes); nearest boot/shin to the puncher in the fall 0.234 m | red_lead_hook_landed_r2 contact → red_lead_hook_ko_r2 first: -0.1 / -0.7<br>red_lead_hook_ko_r2 last → blue_getup_r2 first: +0.2 / +0.2 |
| red_overhand_ko_r1 | Close | 11 | = red_rear_hook_ko_r1 (alias, as every overhand row) | as red_rear_hook_ko_r1 | as red_rear_hook_ko_r1 |
| red_overhand_ko_r2 | Mid | 11 | = red_rear_hook_ko_r2 (alias, as every overhand row) | as red_rear_hook_ko_r2 | as red_rear_hook_ko_r2 |
| red_rear_hook_ko_r1 | Close | 11 | pro_right_hook_ft then pro_knockout_v1 | contact: Gate.punch PASS, step 0.58 m; fall turned 85 deg, cut 28% (KoRoom, in the ropes); nearest boot/shin to the puncher in the fall 0.120 m | red_rear_hook_landed_r1 contact → red_rear_hook_ko_r1 first: -0.1 / -0.7<br>red_rear_hook_ko_r1 last → blue_getup_r1 first: -0.1 / -0.2 |
| red_rear_hook_ko_r2 | Mid | 11 | pro_right_hook_ft then pro_knockout_v1 | contact: Gate.punch PASS, step 0.58 m; fall turned 85 deg, cut 28% (KoRoom, in the ropes); nearest boot/shin to the puncher in the fall 0.234 m | red_rear_hook_landed_r2 contact → red_rear_hook_ko_r2 first: -0.1 / -0.7<br>red_rear_hook_ko_r2 last → blue_getup_r2 first: +0.2 / +0.2 |
| red_rear_uppercut_ko_r1 | Close | 11 | pro_right_uppercut then pro_knockout_v1 | contact: Gate.punch PASS, step 0.67 m; fall turned 85 deg, cut 28% (KoRoom, in the ropes); nearest boot/shin to the puncher in the fall 0.119 m | red_rear_uppercut_landed_r1 contact → red_rear_uppercut_ko_r1 first: +0.0 / -0.8<br>red_rear_uppercut_ko_r1 last → blue_getup_r1 first: -0.4 / +0.0 |

### The whole edge table
| check | from (red / blue) | to (red / blue) | jump (red / blue px) | note |
|---|---|---|---|---|
| red_cross_landed_r2 contact -> red_cross_ko_r2 first | 205 / 367 | 205 / 367 | +0.1 / -0.7 | same pair: no slide |
| red_lead_hook_landed_r2 contact -> red_lead_hook_ko_r2 first | 245 / 368 | 245 / 368 | -0.1 / -0.7 | same pair: no slide |
| red_rear_hook_landed_r2 contact -> red_rear_hook_ko_r2 first | 246 / 368 | 246 / 368 | -0.1 / -0.7 | same pair: no slide |
| red_cross_landed_r1 contact -> red_cross_ko_r1 first | 205 / 367 | 205 / 367 | +0.1 / -0.7 | same pair: no slide |
| red_lead_hook_landed_r1 contact -> red_lead_hook_ko_r1 first | 245 / 368 | 245 / 368 | -0.1 / -0.7 | same pair: no slide |
| red_rear_hook_landed_r1 contact -> red_rear_hook_ko_r1 first | 246 / 368 | 246 / 368 | -0.1 / -0.7 | same pair: no slide |
| red_rear_uppercut_landed_r1 contact -> red_rear_uppercut_ko_r1 first | 266 / 367 | 266 / 368 | +0.0 / -0.8 | same pair: no slide |
| red_cross_ko last -> blue_getup first | 215 / 383 | 216 / 383 | -1.8 / +0.0 | the floor: all shorts pixels |
| blue_getup last -> hold blue_both_high_high_0.webp | 164 / 368 | 162 / 368 | +1.2 / +0.1 | stood in: red |
| red_lead_hook_ko last -> blue_getup_lead_hook first | 254 / 383 | 254 / 383 | +0.1 / -0.2 | the floor: all shorts pixels |
| blue_getup_lead_hook last -> hold blue_both_high_high_0.webp | 163 / 368 | 162 / 368 | +0.7 / +0.1 | stood in: red |
| red_rear_hook_ko last -> blue_getup_rear_hook first | 257 / 383 | 257 / 383 | -0.1 / -0.2 | the floor: all shorts pixels |
| blue_getup_rear_hook last -> hold blue_both_high_high_0.webp | 163 / 368 | 162 / 368 | +0.8 / +0.1 | stood in: red |
| red_rear_uppercut_ko last -> blue_getup_rear_uppercut first | 270 / 383 | 270 / 383 | +0.1 / -0.2 | the floor: all shorts pixels |
| blue_getup_rear_uppercut last -> hold blue_both_high_high_0.webp | 163 / 368 | 162 / 368 | +1.0 / -0.0 | stood in: red |
| red_overhand_ko last -> blue_getup_overhand first | 257 / 383 | 257 / 383 | -0.1 / -0.2 | the floor: all shorts pixels |
| blue_getup_overhand last -> hold blue_both_high_high_0.webp | 163 / 368 | 162 / 368 | +0.8 / +0.1 | stood in: red |
| red_cross_ko_r2 last -> blue_getup_r2 first | 222 / 383 | 222 / 383 | -0.7 / +0.0 | the floor: all shorts pixels |
| blue_getup_r2 last -> hold blue_both_high_high_r2_0.webp | 163 / 314 | 162 / 314 | +1.0 / -0.0 | stood in: red (slid as a red run) |
| red_lead_hook_ko_r2 last -> blue_getup_r2 first | 223 / 383 | 222 / 383 | +0.2 / +0.2 | the floor: all shorts pixels |
| red_rear_hook_ko_r2 last -> blue_getup_r2 first | 223 / 383 | 222 / 383 | +0.2 / +0.2 | the floor: all shorts pixels |
| red_overhand_ko_r2 last -> blue_getup_r2 first | 223 / 383 | 222 / 383 | +0.2 / +0.2 | the floor: all shorts pixels |
| red_cross_ko_r1 last -> blue_getup_r1 first | 251 / 383 | 252 / 383 | -1.5 / -0.0 | the floor: all shorts pixels |
| blue_getup_r1 last -> hold blue_both_high_high_r1_0.webp | 164 / 284 | 162 / 284 | +1.2 / +0.1 | stood in: red (slid as a red run) |
| red_lead_hook_ko_r1 last -> blue_getup_r1 first | 252 / 383 | 252 / 383 | -0.1 / -0.1 | the floor: all shorts pixels |
| red_rear_hook_ko_r1 last -> blue_getup_r1 first | 252 / 383 | 252 / 383 | -0.1 / -0.2 | the floor: all shorts pixels |
| red_rear_uppercut_ko_r1 last -> blue_getup_r1 first | 252 / 383 | 252 / 383 | -0.4 / +0.0 | the floor: all shorts pixels |
| red_overhand_ko_r1 last -> blue_getup_r1 first | 252 / 383 | 252 / 383 | -0.1 / -0.2 | the floor: all shorts pixels |
| blue_cross_landed_r2 contact -> blue_cross_ko_r2 first | 162 / 333 | 163 / 333 | -0.9 / -0.1 | same pair: no slide |
| blue_lead_hook_landed_r2 contact -> blue_lead_hook_ko_r2 first | 163 / 286 | 163 / 286 | -0.5 / +0.1 | same pair: no slide |
| blue_rear_hook_landed_r2 contact -> blue_rear_hook_ko_r2 first | 162 / 289 | 163 / 289 | -1.0 / -0.1 | same pair: no slide |
| blue_cross_landed_r1 contact -> blue_cross_ko_r1 first | 162 / 333 | 163 / 333 | -0.9 / -0.1 | same pair: no slide |
| blue_lead_hook_landed_r1 contact -> blue_lead_hook_ko_r1 first | 163 / 286 | 163 / 286 | -0.5 / +0.1 | same pair: no slide |
| blue_rear_hook_landed_r1 contact -> blue_rear_hook_ko_r1 first | 161 / 289 | 163 / 289 | -1.1 / -0.1 | same pair: no slide |
| blue_rear_uppercut_landed_r1 contact -> blue_rear_uppercut_ko_r1 first | 163 / 265 | 164 / 265 | -1.4 / +0.1 | same pair: no slide |
| blue_cross_ko last -> red_getup first | 90 / 326 | 90 / 326 | +0.0 / +0.0 | the floor: all shorts pixels |
| red_getup last -> hold blue_both_high_high_0.webp | 164 / 368 | 162 / 368 | +1.3 / -0.7 | stood in: blue |
| blue_lead_hook_ko last -> red_getup_lead_hook first | 90 / 278 | 90 / 278 | +0.0 / +0.0 | the floor: all shorts pixels |
| red_getup_lead_hook last -> hold blue_both_high_high_0.webp | 164 / 367 | 162 / 368 | +1.3 / -1.4 | stood in: blue |
| blue_rear_hook_ko last -> red_getup_rear_hook first | 90 / 281 | 90 / 281 | -0.0 / +0.1 | the floor: all shorts pixels |
| red_getup_rear_hook last -> hold blue_both_high_high_0.webp | 164 / 370 | 162 / 368 | +1.3 / +2.0 | stood in: blue |
| blue_rear_uppercut_ko last -> red_getup_rear_uppercut first | 89 / 261 | 89 / 261 | +0.0 / +0.0 | the floor: all shorts pixels |
| red_getup_rear_uppercut last -> hold blue_both_high_high_0.webp | 164 / 367 | 162 / 368 | +1.4 / -1.6 | stood in: blue |
| blue_overhand_ko last -> red_getup_overhand first | 90 / 281 | 90 / 281 | -0.0 / +0.1 | the floor: all shorts pixels |
| red_getup_overhand last -> hold blue_both_high_high_0.webp | 164 / 370 | 162 / 368 | +1.3 / +2.0 | stood in: blue |
| blue_cross_ko_r2 last -> red_getup_r2 first | 90 / 308 | 90 / 308 | +0.2 / +0.0 | the floor: all shorts pixels |
| red_getup_r2 last -> hold blue_both_high_high_r2_0.webp | 164 / 314 | 162 / 314 | +1.2 / -0.6 | stood in: blue |
| blue_lead_hook_ko_r2 last -> red_getup_r2 first | 90 / 307 | 90 / 308 | -0.1 / -1.3 | the floor: all shorts pixels |
| blue_rear_hook_ko_r2 last -> red_getup_r2 first | 90 / 308 | 90 / 308 | +0.3 / +0.2 | the floor: all shorts pixels |
| blue_overhand_ko_r2 last -> red_getup_r2 first | 90 / 308 | 90 / 308 | +0.3 / +0.2 | the floor: all shorts pixels |
| blue_cross_ko_r1 last -> red_getup_r1 first | 90 / 279 | 90 / 279 | +0.0 / -0.1 | the floor: all shorts pixels |
| red_getup_r1 last -> hold blue_both_high_high_r1_0.webp | 163 / 284 | 162 / 284 | +0.9 / +0.0 | stood in: blue |
| blue_lead_hook_ko_r1 last -> red_getup_r1 first | 90 / 277 | 90 / 279 | +0.3 / -1.5 | the floor: all shorts pixels |
| blue_rear_hook_ko_r1 last -> red_getup_r1 first | 89 / 279 | 90 / 279 | -0.3 / -0.0 | the floor: all shorts pixels |
| blue_rear_uppercut_ko_r1 last -> red_getup_r1 first | 90 / 278 | 90 / 279 | +0.1 / -1.1 | the floor: all shorts pixels |
| blue_overhand_ko_r1 last -> red_getup_r1 first | 89 / 279 | 90 / 279 | -0.3 / -0.0 | the floor: all shorts pixels |
JUMPS 0

## What failed or was left out, and why
- **`<col>_rear_uppercut_ko_r2` is not shipped** (rendered, gate PASS, then taken out of the table and its pictures deleted). The page
  has no landed rear uppercut at Mid: LAYERS1 made it `_short_r2` (it falls short there), so a knockdown from it at Mid can not
  happen and the picture would have no landed run to come from. At Close it lands (`_landed_r1`) and ships.
- **No hook or uppercut passed through the man**: every contact passed Gate.punch (bodies, feet and heads apart, glove on the target).
- **The boots at Close.** At Mid and Close the puncher stands nearer, and the fallen man's boots (the take lifts them as he goes down)
  end next to the puncher's front boot: red's knockdown at Close draws blue's boot partly behind red's front boot. Measured in 3D
  (bone centres of boots, toes and shins, the fall's second half): 0.117-0.120 m at Close for red's punches, 0.208 m for blue's;
  0.234-0.240 / 0.376-0.380 m at Mid; get-ups 0.151-0.161 m at Close. They meet on the picture, not in the ring (the fallen man lies
  turned 75-85 deg into the ring's depth). The S566 report below already names the same at Long for the hooks.
- **The get-up at Close**: on his knee his head and gloves are drawn over the standing man's legs (frames 7-8). In the ring he is
  0.6-0.7 m deeper (he lies where the turned fall put him); seen from the ring camera they overlap.

## The run names a page should ask for, in play order
The page plays the landed run up to its contact, then the knockdown from its contact, then the get-up, then the hold:
- **Mid**: `<att>_<punch>_landed_r2` (to the contact) -> `<att>_<punch>_ko_r2` -> `<def>_getup_r2` -> the Mid hold.
  `<punch>` = cross, lead_hook, rear_hook, overhand (no rear uppercut at Mid: it falls short).
- **Close**: `<att>_<punch>_landed_r1` -> `<att>_<punch>_ko_r1` -> `<def>_getup_r1` -> the Close hold. `<punch>` = cross, lead_hook,
  rear_hook, overhand, rear_uppercut.
- **Long**: `<att>_<punch>_landed` -> `<att>_<punch>_ko` (S553 / S566) -> `<def>_getup` after a cross, `<def>_getup_<punch>` after
  lead_hook / rear_hook / overhand / rear_uppercut -> the Long hold.
- One get-up serves every punch at Mid and at Close: the fallen pose is the same whichever punch did it (0.0-1.5 px).
- **For the page's slide**: in `<def>_getup_rN` the man stood in is the ATTACKER (the pair of `<att>_<punch>_ko_rN`), so the
  page slides a get-up as it slides the attacker's runs (`blue_getup_r2` is slid like a red run), not by the get-up's own colour.
- The get-up's `offs` are seconds from the punch's contact (1.40 s = the knockdown's last picture, 7.90 s = the guard), 14 pictures.

## Regression
- tools/pics2d_gate.gd: every new run's contact passed it in the render (gate_failed 0 in all five renders; refused 0).
- `python proto/twohands/tools/core2_page_play.py <out> 1920 945`: the bout played, `BAD none`; the only console line is the
  server's favicon.ico 404 (no picture missing). The page asks for none of the new names, so it did not notice them.
- Headless parse (`--check-only` through godot_slot) of tools/pics2d_down.gd and tools/pics2d_anim.gd: clean.

KDPIC1 DONE

---

# KDPIC1 - the knockdown stays inside the ring; the overhand gets its own picture (S566, console worker)

Brief: ops/research/TASK_KDPIC1.md. Worker rules: ops/research/WORKER_S566.md. Started after INSIDE1 and GLIDE2 had pushed, the
render slot free, the watchdog GREEN and his game closed (checked before every render by the render script).

## Result in one line each
- **Step 1, the knockdown inside the ring: DONE.** All 18 knockdowns from a landed punch (9 families x 2 corners) and the 2
  plain knockdowns re-made. Pixel test: 0 pixels of the falling man outside the ropes from the page's furthest-back spot,
  and 0 outside the page's stage from his own spot, on every frame. Edge table landed contact -> knockdown first frame:
  0 jumps over 45 edges (worst 2.3 px).
- **Steps 2-4, the overhand take: BLOCKED.** No overhand exists in our files, and Ludo's text-to-motion made 12 candidates
  over 3 prompts, none an overhand from a guard. Nothing was faked: the page still plays the rear hook for an overhand
  (beat_shot confirms it: `red_rear_hook_landed_r2 > red_rear_hook_ko`).

## Step 1 - what was wrong (measured, not guessed)
The knockdown take (pro_knockout_v1) lays the hit man flat on his back: the hips go 0.96 m back, and from his spot to
his head is 1.6-1.8 m, straight back along the ring line. Two limits were crossed:
1. **The page's stage, at his own spot.** order.html's stage at 1920x1080 is 1078 x 646 px; the picture is 126% of its height, so
   the stage shows +-2.09 m about the picture's middle. The ropes are at about +-2.7 m. Blue stands 0.84 m right of the middle
   in the render (shown on the LEFT, the page mirrors). His uncut fall went **0.48 m past the stage's edge from his normal
   spot**. That is the owner's "off the ring's left edge".
2. **The ropes, from where the page can put him.** The page slides every picture to where the men stand (ring_ui.js), and a man
   can be two steps behind his Long spot ("on the ropes", ring_ui.js fit: redIn/blueIn >= -2, 0.71 m). From there the uncut
   fall crossed the ropes by 0.3-0.4 m.

## Step 1 - what was done (tools/pics2d_ko_room.gd, new, 174 lines; tools/pics2d_anim_more.gd)
The take is not changed and nothing is layered on it. Each knockdown run is **measured first** (the take played as it is),
then fitted, then drawn:
- **The rule is the game's own** (scripts/fight3d/KnockdownRing.gd, S390: a downed man's bones stay inside the ring), with the
  picture's margin: bones 0.20 m inside the ropes, were he 0.71 m further back; bones 0.20 m inside the stage's edge, from his
  own spot. (The game's 0.35 m keeps a man off the ropes for the count; a picture only needs him inside them.)
- **He turns as he goes down.** His body is turned about his own spot, away from the camera, by the smallest angle (5 deg steps,
  up to 85) that leaves at most 15% of his travel to cut. His feet stay where he stood and he lies across the ring's depth,
  head toward the far ropes. Result: blue (falling on the page's left) turns 75 deg, red 85 deg.
- **What is still past the lines is cut from his travel**: one share of his hips' travel on every frame (blue 11%, red 28%), so he
  falls the way the take falls, only less far. Turn and cut both grow with his hips' travel from the contact (0 there), so there
  is no jump from the landed run.
- **The plain knockdowns** (red_knockdown, blue_knockdown) get the same fit (turned 65 / 80 deg, cut 13 / 15%).
- **blue_body_hook_ko was made from the wrong take.** The landed body hook plays pro_kidney_shot; the knockdown search picked
  pro_body_shot (first in the family). That was a 19.1 px jump, there before this task. It is re-made with `take=pro_kidney_shot`:
  0.4 px now.
- `ko_take=<clip> ko_from=<s>` lets a run try another knockdown take (anim_more `ko_clip`).

### Why this way (the choices I tried and dropped, all rendered and looked at)
| try | what it did | why it was dropped |
|---|---|---|
| hold the fall at the rope line | the body stopped at the line while the take went on | his feet slid back toward the puncher once he lay still |
| cut the travel by one share (game margin 0.35) | 66-74% cut | his boots landed on the puncher's front boot |
| a shorter take (pro_knockout_v5, hips 0.54 m) | needs a 93-95% cut | lying flat is 1.8 m whatever the take; v1 kept (he has seen it) |
| cut only, picture margin 0.20 | 51-58% cut; passed the ropes test | on the page the stage itself cut him off (screenshot, beats3) |
| turn + cut up to 35% | 55-85 deg, ~30% cut | his boots ended against the puncher's front boot |
| feet kept 0.25 m from the puncher's feet by carrying him to the far side | hit its cap (100%) | his raised boots ended against the puncher's thigh. Off (FEET_CLEAR_M 0, kept for a take whose legs do not lift) |

### Left as it is (said, not hidden)
- **From the furthest-back spot ("on the ropes") the stage still cuts him.** There the page already draws the *standing* man at the
  stage's edge (screenshot ops/previews/s566_kdpic1/beats7/order_ko_long_jab_show_red_jab_ko_10.png: blue on the ropes, his legs
  and body on the stage, his head past its left edge). No fall fits there (measured: 1.0-1.3 m past it, whatever the turn or cut).
  Showing it needs the page to follow the downed man (e.g. ring_ui.js slides a knockdown picture so the fallen man is on the
  stage), which is a page change this brief does not allow. He stays **inside the ropes** there (pixel test).
- **The hooks are thrown from 0.54-0.58 m in**, so after a hook knockdown his boots end behind the puncher's front boot, and
  after a jab knockdown his boot touches it on the last picture. The bodies do not pass through each other.
- The layout numbers are for his 1920x1080 window (tools/pics2d_ko_room.gd WIN_HALF_PX). On another window shape the stage's width
  changes.

## Step 1 - proof
**Pixel test** (`python tools/ko_room_check.py <render_dir> [--back=<m>]`; the fallen man's pixels on a part mask drawn in the
same frame, tools/pics2d_mask.gd, against the ropes hull projected from the ring's corners and against the stage window):
all 19 `<col>_<fam>_ko` runs PASS: 0 px outside at his spot (ropes + stage), 0 px outside the ropes 0.71 m back.
**The instrument can read worse:** at `--back=1.0`: 1254-1431 px out; at 1.2: 6881-9923; at 2.0: 21134-24507. The stage half
caught a 50 px toe overrun in a trial render (smoke4: the foot bones are at the ankles, so the toe bones were added).
**Edge table** (`python tools/ko_edge_check.py`: where each man stands, the middle of his shorts, on the landed run's contact
picture against the knockdown's first picture, which is twice as wide about the same middle). 0 jumps:

| landed run (contact) | knockdown | red dx | blue dx | jump |
|---|---|---|---|---|
| red_body_cross_landed | red_body_cross_ko | -0.1 | 1.7 | ok |
| red_body_cross_landed_r2 | red_body_cross_ko | -0.1 | 1.7 | ok |
| red_body_cross_landed_r1 | red_body_cross_ko | -0.1 | 1.7 | ok |
| red_body_hook_landed | red_body_hook_ko | -0.1 | 0.4 | ok |
| red_body_hook_landed_r2 | red_body_hook_ko | -0.1 | 0.4 | ok |
| red_body_hook_landed_r1 | red_body_hook_ko | -0.1 | 0.4 | ok |
| red_body_jab_landed | red_body_jab_ko | 0.1 | 0.4 | ok |
| red_body_jab_landed_r2 | red_body_jab_ko | 0.1 | 1.7 | ok |
| red_cross_landed | red_cross_ko | -0.1 | -0.1 | ok |
| red_cross_landed_r2 | red_cross_ko | -0.1 | -0.1 | ok |
| red_cross_landed_r1 | red_cross_ko | -0.1 | 0.7 | ok |
| red_jab_landed | red_jab_ko | 0.1 | 0.5 | ok |
| red_jab_landed_r2 | red_jab_ko | 0.1 | 0.5 | ok |
| red_lead_hook_landed | red_lead_hook_ko | 0.2 | -0.1 | ok |
| red_lead_hook_landed_r2 | red_lead_hook_ko | 0.2 | -0.1 | ok |
| red_lead_hook_landed_r1 | red_lead_hook_ko | 0.2 | -0.1 | ok |
| red_lead_uppercut_landed | red_lead_uppercut_ko | 0.1 | -0.1 | ok |
| red_lead_uppercut_landed_r1 | red_lead_uppercut_ko | 0.1 | -0.1 | ok |
| red_rear_hook_landed | red_rear_hook_ko | -0.1 | 0.0 | ok |
| red_rear_hook_landed_r2 | red_rear_hook_ko | -0.1 | 0.0 | ok |
| red_rear_hook_landed_r1 | red_rear_hook_ko | -0.1 | 0.0 | ok |
| red_rear_uppercut_landed | red_rear_uppercut_ko | -0.3 | 0.5 | ok |
| red_rear_uppercut_landed_r1 | red_rear_uppercut_ko | -0.3 | 0.5 | ok |
| blue_body_cross_landed | blue_body_cross_ko | 0.5 | 0.3 | ok |
| blue_body_cross_landed_r2 | blue_body_cross_ko | 0.5 | 0.3 | ok |
| blue_body_cross_landed_r1 | blue_body_cross_ko | 0.5 | 0.3 | ok |
| blue_body_hook_landed | blue_body_hook_ko | 0.7 | 0.0 | ok |
| blue_body_hook_landed_r2 | blue_body_hook_ko | 0.7 | 0.0 | ok |
| blue_body_hook_landed_r1 | blue_body_hook_ko | 0.7 | 0.0 | ok |
| blue_body_jab_landed | blue_body_jab_ko | 1.4 | -0.1 | ok |
| blue_body_jab_landed_r2 | blue_body_jab_ko | 0.6 | -0.1 | ok |
| blue_cross_landed | blue_cross_ko | 0.5 | 0.0 | ok |
| blue_cross_landed_r2 | blue_cross_ko | 0.5 | 0.0 | ok |
| blue_cross_landed_r1 | blue_cross_ko | 0.9 | 0.0 | ok |
| blue_jab_landed | blue_jab_ko | 2.3 | -0.1 | ok |
| blue_jab_landed_r2 | blue_jab_ko | 0.7 | -0.0 | ok |
| blue_lead_hook_landed | blue_lead_hook_ko | 0.8 | -0.1 | ok |
| blue_lead_hook_landed_r2 | blue_lead_hook_ko | 0.8 | -0.1 | ok |
| blue_lead_hook_landed_r1 | blue_lead_hook_ko | 0.8 | -0.1 | ok |
| blue_lead_uppercut_landed | blue_lead_uppercut_ko | 0.2 | 0.1 | ok |
| blue_lead_uppercut_landed_r1 | blue_lead_uppercut_ko | 0.2 | 0.1 | ok |
| blue_rear_hook_landed | blue_rear_hook_ko | 0.9 | 0.0 | ok |
| blue_rear_hook_landed_r2 | blue_rear_hook_ko | 0.9 | 0.1 | ok |
| blue_rear_hook_landed_r1 | blue_rear_hook_ko | 0.9 | 0.0 | ok |
| blue_rear_uppercut_landed | blue_rear_uppercut_ko | 0.7 | -0.1 | ok |
| blue_rear_uppercut_landed_r1 | blue_rear_uppercut_ko | 0.6 | -0.1 | ok |
KO_EDGE jumps=0

**The page** (headless Edge, order.html, `beat_shot.mjs` plus two scratch copies: one screenshots the knockdown's pictures
while they play, one puts the last knockdown picture back on the stage after the beat with the page's own slide). Screens in
ops/previews/s566_kdpic1/ (git-ignored, on the PC):
- beats8/order_ko_mid_over_red_rear_hook_ko_10.png: his overhand at Mid knocks blue down; blue lies on the stage, turned.
- beats8/order_ko_mid_cross_his_blue_cross_ko_10.png: my cross at Mid; red lies on the stage.
- beats7/order_ko_long_jab_show_red_jab_ko_10.png: blue on the ropes (the limit above).
- Regression: `page_play_test.mjs` PAGE_PLAY_TEST 4 passed; `page_parse.mjs order.html punch.html` ok; anim_web kept 21 runs.

## Steps 2-4 - the overhand (BLOCKED)
**Our files first** (all of E:\FightCamp, the old repo on GitHub, the bought Box1 M3 pack, the AI-live trial set, clip_db's 186
takes):
- clip_db: no overhand. Every rear-hand take is a cross, hook or uppercut. pro_right_cross_special (contact 0.9 s, turn 114 deg)
  is "off on score" and a wind-up cross, not an arc.
- The Box1 M3 pack (all FBX on disk): no overhand. The AI-live trial: none.
- The old project: `mh_overhand.glb` survives only as a .import stub (wt_salvage/ANIMSOURCE1). The GitHub archive has
  `af_overhandthrow.fbx` (ActionForge: a ball throw), `H2H_Haymaker*` (rejected on sight in S120: "a windmill that ends at the
  waist"), and the C223 "boxing_overhand" was a layer on a straight (RamsterZ + side bend), not a take.

**Ludo (one time-boxed hour, 3 runs, 6 credits, 611 -> 605):** none of its 656 presets is an overhand (hooks, a cross, throws).
`ludo model animation` (text-to-motion), 4 variants each:
1. job 2e6b5322: the full brief's wording (guard, the rear hand loops over the lead, the shoulder rolls, the head off the line,
   weight onto the lead foot).
2. job 64f105f0: "compact, no wind-up, the left fist stays at the chin".
3. job 7ed3b888: "a right straight that travels in a downward arc from above eye level".
All 12 drop the rear hand to the hip or pump the lead arm up first, and most finish at the waist: a haymaker or a hammer, the
same flaw the old repo rejected. The motion model starts every move from its own pose (no "start from this guard"). Contact
sheets: E:\FightCamp\wt_tmp\KDPIC1\gen1..gen3 (det_*.png, sheet*.png). One feedback note sent to Ludo (limitation, these
three jobs). I stopped after three prompts with the same failure, not at the hour: a fourth wording would not change what the
model starts from. No take was retargeted, no clip_db row was added, `overhand` is not a family, and the head-move borrowing
note in pics2d_head.gd stays.

**What would unblock it:** a real overhand clip (a mocap pack with one, e.g. a paid boxing pack; or Cascadeur keyed from our
pro_right_cross_ft with the arc and the shoulder roll). Then this brief's steps 2-4 as written. The tools are ready:
`ko_take=`, the family table in pics2d_set.gd FAMILIES, the knockdown fit (it works for any landed run).

## How to run it again
```
sh ops/previews/s566_kdpic1/render.sh <dir> "only=*_ko,red_knockdown,blue_knockdown"     # (ignored folder; the command inside:)
python tools/hidden_desktop.py run --timeout=3600 --log=<dir>/run.log <godot.exe> --path . --windowed --resolution 1920x1080 \
    --audio-driver Dummy --fixed-fps 60 --script res://tools/pics2d_anim_more.gd -- <dir> art=toon set=m south=blue "only=*_ko,red_knockdown,blue_knockdown"
#   then blue_body_hook_ko again with take=pro_kidney_shot
python tools/ko_room_check.py <dir>
python proto/twohands/tools/anim_web.py <dir> --strips <strips> --alias blue_overhand_ko=blue_rear_hook_ko --alias red_overhand_ko=red_rear_hook_ko
python tools/ko_edge_check.py
```
Files: tools/pics2d_ko_room.gd (new), tools/pics2d_anim_more.gd (499 lines), tools/ko_room_check.py (new),
tools/ko_edge_check.py (new), proto/twohands/img/anim/*_ko_*.webp + *_knockdown_*.webp (the 20 runs; 214 pictures),
proto/twohands/img/anim/frames.json (blue_body_hook_ko's row: its clip).

KDPIC1 BLOCKED: step 1 done (knockdowns inside the ropes and the stage, 0 jumps); the overhand has no usable take - none in our files, 12 Ludo candidates all haymakers - so steps 2-4 were not built and the page still borrows the rear hook
