# WALK2 phase 1 - the boxing steps measured and filmed (S598)

**What this is:** every step / walk / pivot take we own, measured on our boxer as FREE PLAY draws him and on the raw source
file (the control arm), beside real footwork numbers written down first; two films per set from fixed side and front cameras;
four fresh critics; and the verdict on which takes pass and which go to phase 2 (Cascadeur). Nothing in scripts/fight3d,
scripts/freeplay or assets/anim was changed.

**One line:** no step take passes. Today's set scores 4-6 of 10 with the critics (bar 7) and slides a standing foot at
0.55-1.32 m/s (gate 0.287). The faults are in the takes: the stride refit is not what breaks them (the unrefitted set scores
lower), and our conversion slides the feet 1.4-4.7x more per metre than the raw Mixamo files. Phase 2 re-authors **four takes**
(in, out, left, right), all starting and ending in the guard's own stance.

## Prior research followed
`python ops/Tools/prior_research.py walk step footwork locomotion` -> topics/footwork.md, U183 / U184 digests, J18 / J19,
FIGHTPLAYER2_SCOPE_S510, NATURAL_SCOPE_S596 / THINKLIFE3. This work follows the FIGHTPLAYER2 / NATURAL verdict: **the take is
the fix**. No correction layer, timer or offset was added. S399's finding is reproduced: the raw clips are cleaner than our
conversion of them (section 3b).

## VISUAL GATE
`.claude/skills/visual-gate/SKILL.md` is not in this worktree or the main checkout (searched), so I could not paste it. I
followed the gate as ops/WORKFLOW.md s0 / s2 state it:
- **Red on the shipped takes first.** The current st_* set (what FREE PLAY ships) was measured and filmed before any
  candidate, and it is red on both the ruler and the critics (sections 3 and 4).
- **Fixed camera, whole man in frame.** Side camera (from his right, square to his facing) and front camera (facing him),
  both 1.1 m high and 3.6 m away, FOV 40. The whole man is head to feet in every picture with the floor and grid visible. I
  opened the stills and sheets myself. These are the brief's fixed side / front cameras, not the game's broadcast lens:
  this brief asks for exactly that.
- **Feet and floor checked per still** (the dense strips and the contact sheets) and by the ruler on every frame.
- **The owner closes it.** A green ruler closes nothing. Nothing here is closed.

## 1. Census (what we own)
| group | takes | on our rig? | raw measured? |
|---|---|---|---|
| boxing steps, refitted to the guard stance (FREE PLAY's W/S/A/D) | st_in_s / st_in_m, st_out_s / st_out_m, st_l_s / st_l_m, st_r_s / st_r_m | yes (StepClips.REFIT) | yes (their Mixamo source) |
| the same steps as converted, no refit | st_fwd_s/m/l, st_back_s/m/l, st_left_s/m/l, st_right_s/m/l | yes | yes |
| pivots | st_pivot_left_hi/lo, st_pivot_right_hi/lo | yes, **never refitted to the guard** | yes |
| other footwork | st_advancing, st_dodge_adv, st_dodge_ret | yes | yes |
| guard bounce / idles | st_wait, st_wait_g, st_bounce, st_bounce_guard, st_idle, st_idle_male | yes | yes |
| walks on the rig | af_walk, af_walk_carry, ow_walk | yes, but they **play in place** (travel 0.004-0.04 m in 13 s): the feet treadmill 6-21 m | no source file |
| Mixamo walks (E:/FightCamp/packs/mixamo_walks, Downloads) | Standard Walk, Walking Forwards, Walking With A Swagger, Walking Backwards (+8 others ranked in MIXAMO_WALKS_S399) | **no** (assets/anim/mixamo_walk has 4 fbx files, none loaded into the boxer's library) | yes (4) |
| Mixamo side-step walks (Downloads) | Boxing_Side_Step_Walk, Boxing_Left_Side_Step_Walk | no | yes |
| Animo pack (one 85 MB fbx, 121 takes, ANIMO_PACK_S570) | Philly shell Side_Step (56 f), Step_Away (51 f); no other footwork | no | no (one big file; splitting it was not phase 1) |
Downloads also holds duplicates of the mixamo_steps set (Short/Medium/Long step forward/back, side steps, pivots) - same
files as E:/FightCamp/packs/mixamo_steps. Nothing was downloaded.

## 2. Reference: a real boxer's step (written before measuring ours)
| number | value | source |
|---|---|---|
| step length | 15-25 cm (6-10 in) | coaching consensus, PROXY - ops/research/G100_TIME_MOTION.md lines 81, 101 |
| step length, measured | 0.15-0.17 m, stance phase 0.72 s | forward-step 3D motion analysis, n=1 - G79_CLOSING_DISTANCE.md line 56 |
| step time | 0.55-0.60 s a gather-and-reach pair (the trailing foot gathers first, then the lead reaches) | Undisputed footwork study, FIGHTPLAYER2_SCOPE_S510.md s2 (the primary note, E:/FightCamp/tmp/undisputed_study/footwork_S381.md, is no longer on disk) |
| how far the trail foot follows | the same distance (stance unchanged) | coaching rule (brief, "What would a human do"); a measured number: **NOT FOUND** |
| foot rise | <= 0.10 m (knee <= 0.12 m) | our own gate from boxing steps without lifted knees - U183_DIGEST.md; a measured real value: **NOT FOUND** |
| how long both feet are down | **NOT FOUND** | - |
| planted foot | does not slide (0); the game gate p95 <= 0.287 m/s while down is still open | U185-U188 digests, topics/footwork.md |
| moving speed | ~0.6 m/s round mean incl. circling (Thomson, GPS); a step-in closes 0.4-0.6 m in 0.25-0.5 s (~1-2 m/s, derived) | G79 lines 54, 85; G100 line 139 |
| guard bounce | about 2 a second, ~7 cm | Undisputed, FIGHTPLAYER2_SCOPE_S510.md s2 |
| stance width / length | "a little more than shoulder width"; a study: **NOT FOUND** | DESIGN_STANCE1.md line 6 |
| head bob while stepping | **NOT FOUND** | - |

## 3. The ruler (tools/walk_ruler.gd) - ours beside the reference
It runs on the game's own path: FreeRing (takes raw, only the kept layers on), FreeBoxer's own chaining (a step starts at
foot_db move_s[0] - 0.05 and the next one at move_s[1]), and it reads the bones inside `skel.skeleton_updated` (the pose as
DRAWN). The bag is moved 60 m away so he walks straight lines.

**It reads worse on a broken take (proof, tests/walk_ruler_test.gd):** st_in_s with its root path x2.5 -> slide 0.329 ->
0.766 m, p95 0.515 -> 0.805 m/s, travel 0.228 -> 0.570 m. The reference numbers above were written before any of ours.

### 3a. Four steps each way, key held (FREE PLAY's W / S / A / D)
| run (4 steps, key held) | take | step length m | time per step s | first foot move s | 4-step speed m/s | side drift m (of fwd) | planted slide m (after join) / p95 m/s | rise m | both feet down | head bob m | hip drift m (min, max; + = body leads) | joins cm (calm p95) | stance at start -> after the stop |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| current forward | st_in_s | 0.19 | 0.7 | 0.033 | 0.216 | 0.18 | 1.033 / 0.548 | 0.056 | 0.23 | 0.03 | -0.078, 0.048 | 0.99, 0.99, 0.99 (1.44) | 0.419 x 0.361 -> 0.42 x 0.364 |
| current back | st_out_s | 0.19 | 0.6 | 0.033 | 0.247 | -0.25 | 2.475 / 1.321 | 0.025 | 0.19 | 0.064 | -0.024, 0.078 | 2.16, 2.16, 2.16 (2.24) | 0.419 x 0.361 -> 0.42 x 0.364 |
| current left | st_l_s | 0.17 | 0.433 | 0 | 0.249 | -0.04 | 1.505 / 1.225 | 0.037 | 0.27 | 0.06 | -0.012, 0.126 | 3.73, 3.73, 3.73 (2.17) | 0.419 x 0.361 -> 0.42 x 0.364 |
| current right | st_r_s | 0.19 | 0.633 | 0.033 | 0.229 | 0.01 | 1.04 / 0.639 | 0.049 | 0.26 | 0.048 | -0.055, 0.017 | 2.26, 2.26, 2.26 (2) | 0.419 x 0.361 -> 0.42 x 0.364 |
| best back | st_back_s | 0.25 | 0.6 | 0.033 | 0.33 | -0.34 | 1.043 / 0.565 | 0.024 | 0.13 | 0.113 | -0.036, 0.078 | 2.85, 2.85, 2.85 (2.95) | 0.419 x 0.361 -> 0.42 x 0.364 |
| medium forward | st_in_m | 0.30 | 0.7 | 0 | 0.332 | 0.29 | 1.393 / 0.852 | 0.056 | 0.1 | 0.045 | -0.078, 0.068 | 1.5, 1.5, 1.5 (1.45) | 0.419 x 0.361 -> 0.42 x 0.364 |
| medium back | st_back_m | 0.46 | 0.667 | 0 | 0.562 | -0.48 | 1.469 / 1.116 | 0.063 | 0.08 | 0.167 | -0.062, 0.078 | 3.27, 3.27, 3.27 (3.89) | 0.419 x 0.361 -> 0.42 x 0.364 |
| medium left | st_l_m | 0.30 | 0.6 | 0 | 0.365 | -0.20 | 1.5 / 1.265 | 0.057 | 0.22 | 0.066 | -0.004, 0.122 | 3.41, 3.41, 3.41 (2.63) | 0.419 x 0.361 -> 0.42 x 0.364 |
| medium right | st_r_m | 0.29 | 0.633 | 0.033 | 0.354 | 0.08 | 0.982 / 0.631 | 0.093 | 0.14 | 0.054 | -0.064, 0.014 | 3.12, 3.12, 3.12 (2.17) | 0.419 x 0.361 -> 0.42 x 0.364 |

"best back" = the best set by the ruler: today's set with the back step swapped for st_back_s (the unrefitted Short step
back). "medium" = the _m takes (SHIFT today). **Against the reference:**
- **Step length** 0.17-0.19 m: inside 15-25 cm. **Time per step** 0.43-0.70 s: in step is slower than 0.55-0.60 and left is quicker.
- **Speed** 0.22-0.25 m/s for 4 steps, under half the ~0.6 m/s round mean. The FREEPLAY note's "~0.4 m/s" was not reproduced.
- **Standing foot slide** p95 0.55-1.32 m/s, 2-5x the 0.287 gate. The worst is the back step st_out_s (2.5 m of planted
  slide in 4 steps).
- **Straight lines are not straight:** 4 steps in drift 0.18 m to the side (14 deg), 4 steps out drift 0.25 m (18 deg).
  The take itself travels off its facing (st_in_s travel 0.22 fwd / 0.04 side).
- **Rise** 2.5-5.6 cm: under the 10 cm gate, but the critics saw no visible lift in the side steps (the feet glide).
- **Joins:** inside a walk the step-to-step pop is 1-2 cm, the same as the calm frames, except **left: 3.7 cm v 2.2**.
  Every stop ends with both feet gliding back to the guard's stance: the step takes end in another stance (st_in_s ends
  0.472 x 0.367 m v the guard's 0.42 x 0.36), and the join into the bounce slides them back.
  Every start skates for 0.03-0.13 s (both feet, every take): the take's first pose is not the guard's.

### 3b. Every take on our rig v its raw source file (tools/raw_fbx_feet.py in Blender, the same rule: ankle within 3 cm of its lowest = down)
"x raw" = ours per metre of travel / raw per metre of travel, which is fair to the refit's shorter stride. Our slide is
measured after the 0.22 s join, so the join is not counted against the take.
| take (ours) | raw source file | raw slide m / per m travel | ours slide after join m / per m travel | x raw | ours p95 m/s down | rise m | travel m (fwd, side) | snaps ours / raw | join pops cm (calm p95) | skate windows (take s; la = lead, ra = rear foot) |
|---|---|---|---|---|---|---|---|---|---|---|
| st_in_s | Short_Boxing_Step_Forward | 0.285 / 0.50 | 0.157 / 0.69 | 1.4 | 0.51 | 0.057 | 0.22, 0.04 | 0 / 0 | 1.73, 0.84 (1.26) | la 0.17-0.2, 0.43-0.5; ra 0.93-0.97 |
| st_in_m | Short_Boxing_Step_Forward | 0.285 / 0.50 | 0.240 / 0.68 | 1.4 | 0.79 | 0.057 | 0.35, 0.06 | 0 / 0 | 1.71, 1.13 (1.26) | la 0.43-0.5; ra 0.53-0.6, 0.93-1 |
| st_out_s | Short_Boxing_Step_Backward | 0.141 / 0.40 | 0.421 / 1.87 | 4.7 | 1.07 | 0.026 | -0.22, -0.05 | 2 / 0 | 1.33, 0.79 (1.79) | la 0.6-0.67, 0.8; ra 0.27-0.5 |
| st_out_m | Medium_Boxing_Step_Backward | 0.222 / 0.36 | 0.471 / 1.39 | 3.9 | 1.98 | 0.065 | -0.33, -0.07 | 3 / 0 | 1.64, 1.96 (3.35) | la 0.53-0.73, 0.8; ra 0.43-0.47, 0.83 |
| st_l_s | Short_Left_Boxing_Side_Step | 0.136 / 0.61 | 0.210 / 1.08 | 1.8 | 0.52 | 0.040 | -0.04, 0.19 | 1 / 1 | 1.79, 1.29 (1.62) | la 0.3-0.37; ra 0.5-0.53, 0.73-0.8 |
| st_l_m | Medium_Left_Boxing_Side_Step | 0.238 / 0.61 | 0.214 / 0.64 | 1.0 | 0.70 | 0.055 | -0.06, 0.33 | 0 / 1 | 2.64, 1.39 (1.94) | la 0.27-0.33; ra 0.43-0.47 |
| st_r_s | Short_Right_Boxing_Side_Step | 0.092 / 0.34 | 0.137 / 0.66 | 1.9 | 0.38 | 0.060 | 0.04, -0.20 | 2 / 0 | 1.4, 0.7 (1.71) | la 0.53-0.57, 0.8; ra 0.37-0.4 |
| st_r_m | Medium_Right_Boxing_Side_Step | 0.108 / 0.23 | 0.108 / 0.32 | 1.4 | 0.32 | 0.100 | 0.06, -0.33 | 3 / 2 | 1.55, 1.27 (2.07) | la 0.47-0.5; ra  |
| st_fwd_s | Short_Boxing_Step_Forward | 0.285 / 0.50 | 0.407 / 0.80 | 1.6 | 1.13 | 0.059 | 0.50, 0.09 | 0 / 0 | 2.25, 3.61 (1.66) | la 0.43-0.5, 1.03-1.1; ra 0.43-0.53, 0.97-1.1 |
| st_fwd_m | Medium_Boxing_Step_Forward | 0.108 / 0.11 | 0.175 / 0.20 | 1.8 | 0.49 | 0.097 | 0.87, 0.02 | 4 / 4 | 3.46, 3.46 (2.95) | la 0.47-0.5, 0.97-1.03; ra 1.03 |
| st_fwd_l | Long_Boxing_Step_Forward | 0.396 / 0.35 | 0.478 / 0.48 | 1.4 | 2.58 | 0.110 | 0.98, 0.17 | 8 / 11 | 4.5, 3.73 (3.65) | la 0.43-0.57; ra 0.5, 0.97-1.1 |
| st_back_s | Short_Boxing_Step_Backward | 0.141 / 0.40 | 0.195 / 0.65 | 1.6 | 0.45 | 0.027 | -0.29, -0.06 | 0 / 0 | 2.2, 3.11 (2.31) | la 0.57, 0.93-1; ra 0.5, 0.93-1 |
| st_back_m | Medium_Boxing_Step_Backward | 0.222 / 0.36 | 0.327 / 0.61 | 1.7 | 0.73 | 0.066 | -0.53, -0.10 | 0 / 0 | 2.29, 2.67 (3.29) | la 0.47-0.5, 0.73-0.9; ra 0.47, 0.83-0.9 |
| st_back_l | Long_Boxing_Step_Backward | 0.482 / 0.67 | 0.385 / 0.61 | 0.9 | 1.30 | 0.085 | -0.62, -0.12 | 1 / 1 | 2.11, 2.74 (2.74) | la 0.47-0.5, 0.83-0.93; ra 0.47-0.6, 0.87-0.93 |
| st_left_s | Short_Left_Boxing_Side_Step | 0.136 / 0.61 | 0.175 / 0.90 | 1.5 | 0.49 | 0.040 | -0.04, 0.19 | 1 / 1 | 1.93, 3.48 (2.1) | la 0.33-0.37, 0.83-0.9; ra 0.8, 0.9 |
| st_left_m | Medium_Left_Boxing_Side_Step | 0.238 / 0.61 | 0.214 / 0.64 | 1.0 | 0.55 | 0.056 | -0.06, 0.33 | 0 / 1 | 2.95, 3.79 (2.57) | la 0.3-0.33, 0.87-0.93; ra 0.43, 0.87-0.93 |
| st_left_l | Long_Left_Boxing_Side_Step | 0.412 / 0.76 | 0.196 / 0.41 | 0.5 | 0.67 | 0.059 | -0.09, 0.47 | 0 / 1 | 4.89, 4.29 (2.22) | la 0.27-0.3, 0.83-0.9; ra 0.83-0.9 |
| st_right_s | Short_Right_Boxing_Side_Step | 0.092 / 0.34 | 0.153 / 0.62 | 1.8 | 0.48 | 0.062 | 0.05, -0.24 | 0 / 0 | 2.3, 2.95 (2.17) | la 0.9-0.97; ra 0.37-0.4, 0.93-0.97 |
| st_right_m | Medium_Right_Boxing_Side_Step | 0.108 / 0.23 | 0.150 / 0.36 | 1.6 | 0.41 | 0.101 | 0.08, -0.41 | 2 / 2 | 3.28, 3.39 (2.82) | la 0.47, 0.8-0.93; ra 0.93 |
| st_right_l | Long_Right_Boxing_Side_Step | 0.137 / 0.19 | 0.217 / 0.34 | 1.8 | 0.66 | 0.108 | 0.12, -0.63 | 4 / 4 | 3.6, 4.53 (2.37) | la 0.83-0.93; ra 0.4-0.43, 0.87, 0.93 |
| st_pivot_left_hi | High_Left_Boxing_Pivot | 0.282 / 0.41 | 0.622 / 0.96 | 2.4 | 1.93 | 0.046 | 0.10, 0.64 | 6 / 0 | 1.93, 6.46 (2.48) | la 0.5, 0.57, 1.3-1.37; ra 0.53, 1-1.03, 1.3-1.37 |
| st_pivot_left_lo | Low_Left_Boxing_Pivot | 0.372 / 0.49 | 0.661 / 0.93 | 1.9 | 2.18 | 0.047 | 0.28, 0.65 | 11 / 5 | 1.94, 7.3 (3.22) | la 1.03-1.07, 1.2, 1.3-1.37; ra 0.57, 1, 1.3-1.37 |
| st_pivot_right_hi | High_Right_Boxing_Pivot | 0.323 / 0.59 | 0.540 / 1.01 | 1.7 | 1.65 | 0.104 | 0.34, -0.41 | 6 / 0 | 2.01, 6.68 (2.22) | la 0.3-0.4, 0.53-0.6, 0.97-1.07; ra 0.53-0.6, 1-1.07 |
| st_pivot_right_lo | Low_Right_Boxing_Pivot | 0.220 / 0.30 | 0.779 / 1.09 | 3.6 | 2.18 | 0.133 | 0.63, -0.33 | 8 / 2 | 2.34, 10.28 (2.92) | la 0.7, 0.97, 1.27-1.33; ra 0.27, 0.7-0.73, 1.27-1.33 |
| st_advancing | Boxing_Advancing_Forward | 0.402 / 0.75 | 0.402 / 0.84 | 1.1 | 0.94 | 0.056 | 0.47, -0.09 | 1 / 1 | 1.45, 2.65 (1.93) | la 0.37-0.47; ra 0.6, 0.93, 1.03-1.1 |
| st_dodge_adv | Boxing_Dodge_Advance | 0.824 / 0.91 | 0.647 / 0.77 | 0.8 | 0.99 | 0.047 | 0.63, -0.56 | 3 / 3 | 7.13, 6.63 (3.59) | la 1.4-1.47; ra 1.9, 2.03-2.17 |
| st_dodge_ret | Boxing_Dodge_Retreat | 0.479 / 0.93 | 0.709 / 1.63 | 1.7 | 0.46 | 0.040 | -0.34, 0.28 | 0 / 0 | 6.11, 6.06 (4.34) | la 0.67-0.8, 0.87-0.97, 2.27, 2.33; ra 0.17-0.23, 1.67-1.87 |

The raw files are not clean either (0.23-0.67 m of slide per metre: the trailing foot drags low). Ours is worse on almost
every take (1.4-4.7x): **the conversion adds slide**, worst on the back steps (st_out_s 4.7x, st_out_m 3.9x). Snaps barely
change (0-3 ours v 0-2 raw on the short steps). The idles and the wait loops are not comparable this way (13 s of loop v a 2 s
raw file); their own planted p95 is small (st_wait 0.09 m/s, st_wait_g 0.07).
Walks: the raw Mixamo walks slide 0.09-0.12 m a cycle (Swagger 0.092, Forwards 0.110, Standard 0.123 - the S399 ranking
holds); on the rig only in-place walks exist and they skate (af_walk p95 1.06 m/s, ow_walk 2.31).

Full data: docs/walk2/ruler.json (all takes + current and best-back chains), ruler_cand2.json (medium chains),
raw_feet.json / raw_feet.log (the raw arm), ruler_run4.log.

## 4. Films and critics
Films (real speed, 30 fps, 25.4 s, a black gap at each cut where he is put back at his start spot):
- today's set (st_in_s / st_out_s / st_l_s / st_r_s): docs/walk2/walk2_current_side.mp4, walk2_current_front.mp4
- as converted, no stride refit (st_fwd_s / st_back_s / st_left_s / st_right_s): walk2_converted_side.mp4, _front.mp4
Segments: in x4 0.2-4.0 s, out x4 4.2-7.6, left x4 7.8-10.7, right x4 10.9-14.3, in 2 - stop - out 2 14.5-18.9,
slow circle 19.1-25.4. tools/walk_film.gd on the hidden desktop through godot_slot (one render at a time).
Critic: `python tools/video_critic_frames.py <film> --brief docs/walk2/critic_brief.md --fps 6`, a fresh critic per film,
bar 7, no fun score. Reports: docs/walk2/critic_<set>_<camera>.md.

| film | feet and ground | weight | stance kept | joins | in | out | left | right | circle |
|---|---|---|---|---|---|---|---|---|---|
| today's set, side | 4 | 5 | 4 | 5 | RE (4) | RE (6) | RE (4) | RE (6) | RE (6) |
| today's set, front | 5 | 6 | 5 | 6 | RE (6.5) | RE (6) | RE (5.5) | RE (5) | RE (6) |
| as converted, side | 4 | 5 | 3 | 4 | RE (6) | RE (6) | RE (3) | RE (5) | RE (3) |
| as converted, front | 5 | 5 | 4 | 3 | RE | RE | RE | RE | RE |
(RE = re-author.) A first critic round scored my own reset teleport between segments as a "snap". I re-cut the films with
a black gap, told the critic, and the scores above are the second round. The first round's reports were replaced.

What the critics and the ruler agree on:
1. **Every stop slides both feet** back into the guard (critics: "at almost every stop both planted feet slide together 5-10
   cm and slide back"; ruler: the step takes end in a longer stance than the guard's).
2. **Straight steps drift sideways** about 0.2 m over 4 steps (critics 0.2-0.45 m; ruler 0.18 / 0.25 m).
3. **Side steps glide with both feet moving at once**, and the width breathes like an accordion (critic: 35 -> 60 -> 38 cm
   inside one step; the stance narrows 10-13 cm over 4 steps; ruler: left join pop 3.7 cm, the worst).
4. **Push-off in / out is right**: the back heel rises before the front foot goes, the feet go in the right order and never
   cross. That is the part worth keeping.
5. The circle squares the stance (feet side by side at 22.5-24.5 s) - side steps plus a whole-body turn, not a pivot.

## 5. Verdict
**Pass as they are: none.** No step take reaches 7, and every one skates a standing foot above the gate.

**Re-author in phase 2 - the smallest set (4 takes), from the raw Mixamo Short_* files onto our rig in Cascadeur:**
| take | key | what is wrong (take time, body part) | what the re-authored take must do |
|---|---|---|---|
| st_in_s | W | 0.03-0.13 s both feet skate into the first pose; lead foot skates 0.17-0.20 and 0.43-0.50 s, rear 0.93-0.97 s; travels 0.04 m sideways per 0.22 m; ends 5 cm longer than the guard | weight to the rear foot first, lead foot reaches 18-20 cm straight along his facing, rear foot gathers the same, ends in the exact guard pose of st_wait frame 0 |
| st_out_s (or st_back_s as the base) | S | rear foot glides on the floor 0.27-0.50 s (no lift), front foot slides 0.60-0.67 s, 4.7x the raw slide per metre, drifts 18 deg | rear foot first with a small lift, front foot follows the same distance, straight back, ends in the guard pose |
| st_l_s | A | both feet move in the same pictures, rear foot skates 0.50-0.53 and 0.73-0.80 s, lead 0.30-0.37 s; width breathes ~25 cm; step join 3.7 cm | lead (left) foot first with a lift, rear foot follows the same distance, width kept, ends in the guard pose |
| st_r_s | D | lead foot skates 0.53-0.57 s, rear 0.37-0.40 s; head rises ~7 cm; stop slides | rear (right) foot first, lead follows the same distance, head level, ends in the guard pose |
For all four: IK-pinned standing foot, knee bend, heel lift, the weight shift before the foot leaves; **first and last frame
= the guard's own stance** (that one fix removes the start skate and the stop slide on all four); travel along his facing
only. Then the same ruler and the same films, before / after side by side.

**Second (after the four pass):** the pivots st_pivot_left_hi / st_pivot_right_hi (never refitted to the guard; 6-11 snaps;
end stance broken: st_pivot_right_hi ends 0.11 x 0.69 m; slide 1.7-2.2x raw; join pops 6.5-6.7 cm). FREE PLAY does not use
them today. The circle needs them to stop squaring the stance.

**Not for the walk set:** the _m / _l takes (longer than 25 cm; st_back_m drifts 0.48 m in 4 steps), the dodges (head bob
0.33-0.38 m), st_advancing.

**The plain walk (between rounds):** no usable take on the rig. The in-place walks skate, and the ranked Mixamo walks
(Swagger 0.092, Forwards 0.110, Standard 0.123 m raw) were never put on it. It is a separate conversion (not phase 2's four).

**Gaps no owned take fills:** a real quick step / lunge (SHIFT plays the medium step, FREEPLAY1 noted it) and a pivot
captured in a boxing guard (the Mixamo pivots are the only ones). The owner decides any purchase; phase 2 can author both in
Cascadeur from the same pinned-feet rig.

## Contact sheets (for the owner)
- **docs/walk2/sheet_current_side.jpg** - today's set, side camera, one row per direction (in / out / left / right /
  in-stop-out / circle), 10 pictures a row with the time under each.
- docs/walk2/sheet_current_front.jpg, sheet_converted_side.jpg, sheet_converted_front.jpg.

## Files
tools/walk_ruler.gd (ruler), tools/walk_film.gd (films), tests/walk_ruler_test.gd (proof + `-- table` census). Line counts:
```
296 tools/walk_ruler.gd
171 tools/walk_film.gd
121 tests/walk_ruler_test.gd
Σ 588
```
Test: `Godot_v4.7.2-stable_win64.exe --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://tests/walk_ruler_test.gd`
(`-- table [set=fwd,back,left,right] [notakes] [out=res://...]` prints the census and the chains).
Regression: tests/freeplay_test.gd.

## Tests (run here, watchdog GREEN/AMBER, through godot_slot)
- tests/walk_ruler_test.gd -> `WALKRULER failures=0` (rc 0, no script error): the broken take reads worse, the 4-step W run
  counts its steps and travels 0.76 m forward.
- tests/freeplay_test.gd (REGRESSION, nothing of FREE PLAY was edited) -> `FREEPLAY failures=0` (rc 0).

## Open points (for the main session)
- The visual-gate skill file is missing from .claude/skills (both checkouts).
- E:/FightCamp/tmp/undisputed_study/ (footwork_S381.md, the primary Undisputed footwork note) is gone from disk; only its
  summary in FIGHTPLAYER2_SCOPE_S510 / UNDISPUTED_MIX_S391 remains.
- Phase 2 needs Cascadeur (held by OVERHAND2).
