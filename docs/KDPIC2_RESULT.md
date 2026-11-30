# KDPIC2 (S585) - the knockdown in pictures: he goes down where he stands, and he gets up

Task: `ops/research/TASK_KDPIC2.md` (launched under the name KDPIC1, which was the finished S566 task; renamed KDPIC2 when collected in S586) (rule F of `ops/research/CORE_SCOPE_S584.md`, owner: "Yes, do the cut list"). Console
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

## Collected in S586 (Claude) - the page plays them (core3.html v0.586.1)
Strips and contact sheets opened (`sheet_ko_r1.png`, `sheet_red_getup_r2.png`); then the page, in headless Edge at 1920 x 945:
- **The knockdown pictures were drawn at half size.** They are twice as wide as a standing run and the ring picture had one fixed
  width: every knockdown since core3 was built showed the men at half size. Now the picture node is swapped whole, already decoded,
  at the right width (`show()`); no picture is drawn at the wrong width.
- **The sequence**: the landed run up to its contact, the fall from the contact, the get-up made for THAT fall (`koRuns()`): one a
  range at Mid and Close, one a punch at Long (`<def>_getup_<punch>`, the cross keeps the plain name). The page had asked for the
  plain get-up after every punch at Long. A bout-ending knockdown has no get-up. The fall plays at its own speed (1.4 s), the
  get-up in 2.6 s.
- **The men stay where they stand** (an older defect of core2 / core3, found here): red's runs are made with blue on his spot, the
  holds and blue's runs with red on his spot, and the page did not slide them - at Mid and Close the pair sat 36 / 56 px to the
  side for every red picture. `slideM()` slides a red picture back by the range's metres (the picture tools' table, as ring_ui.js);
  a red step slides with its own metres. Measured on the page, every change of run (hold, punch, knockdown, get-up, step, slip,
  roll, feint): 0-3.6 px.
- Checks: `core2_page_random.py http://127.0.0.1:8797/core3.html 30 5861` ERRORS [] ; 90 exchanges on seeds 5862 and 5863: four
  knockdowns out of the rules, e.g. `red_lead_hook_landed_r1 -> red_lead_hook_ko_r1 -> blue_getup_r1`,
  `red_overhand_landed_r2 -> red_overhand_ko_r2 -> blue_getup_r2`; the two that ended a bout played no get-up. The tool now prints
  each knockdown's sequence.
- Not done: a knockdown from a punch with no Mid / Close fall (jab, body punches) plays the Long pictures; the rules only
  knock down with a cross, a hook or a heavy punch to the head, so it cannot happen today.
