# ANIM30A - the first 30 animation pieces, part A: the standing pieces from clips we own (S608, 8 Dec 2026)

Brief: `ops/research/TASK_ANIM30A.md`. Branch `anim30a`. Console worker, Opus 5.5. The owner's answer to Q-S294-437: **"Yes,
start the 30"**. Prior research followed: ANIMLIB1 (the list and order), FIGHTPLAYER2 section 3a (the clip is the motion: code
only chooses, places, joins), REFHIT1 (real-film hit sizes: the ruler below), RETARGET2B, ACTORCORE_S602, ANIMOANS1 (the Animo
half-size body cover), the clip census (`assets/data/clip_db.json`: contact gaps for the punches).

## The answer
- **16 standing pieces: 15 PASS, 1 NEEDS-FILM (R_bell), 0 NEEDS-KEYS.** Every pick is an owned take as bought, on our body,
  no bone re-bent. The map the 3D stage reads: `assets/anim/lib/pieces_a.json` (piece id -> clip path, source file,
  licence, measured numbers, bars, status).
- **Five takes change from what the game plays today**: the stance (ActorCore Boxing Idle replaces the near-still Punch PRO
  idle as the main take), the light head snap (Hit_By_Cross_V2 instead of Hit_By_Jab_V3: on time), the body straight
  (GutShot_V1 instead of V2 / V3: the head no longer flies 1.5-1.8 head widths), and two new kinds of clip: the tired and hurt
  **additive upper-body layers** (`assets/anim/lib/layers/`), which play over any stance instead of replacing it.
- **Three pieces had no take in the game at all** and now have one: the head cover (Punch PRO Idle_To_Block + Block_Loop), the
  hit on the guard (Block_Straight_Hit_V2), the body cover (Animo Rear_Elbow_Block, half size).
- **For his filming list (part C)**: R_bell - bell, hands drop, turn away, three steps to the corner, side-on, 60 fps, ~3 s.
- Two join warnings for the choreographer, not fixed here (no bone layer allowed): the ActorCore stance stands 10 cm lower
  (hips 0.775 m) and the Animo cover 4 cm lower than every Punch PRO piece; and the Mixamo steps carry their own guard (gloves
  at the face) - a hard cut from the Punch PRO guard into a step pops the gloves in the films. The joiner covers it, or the
  Punch PRO idle (take 2) plays around Punch PRO pieces.
- One placement warning: at the straights' contact gap (0.85 m) the defender's guard gloves meet the punch in the side films
  (O_hit_jab, O_hit_cross). The reactions are at real-film size; the punch is SEEN landing only once the straight's last-30-cm
  IK aims between the gloves (FIGHTPLAYER2 3c: the choreographer's job). Until then the hit reads as "into the guard".

## Per piece (the first take; the others in the json)
"hw" = head widths (0.155 m on mh_boxer_10). Measured as bought, 60 a second, every pose layer off but the skin's twist
(`tools/anim30a_measure.gd`). Feet slide = the most a planted foot drifts while planted. Hit timing = from the head's first
move (contact is 1-3 frames before it).

| # | piece | clip(s) | numbers | real-film range (REFHIT1) | status |
|---|---|---|---|---|---|
| 1 | I_loc_side | `assets/anim/baked/steps/st_l_m.res`<br>`assets/anim/baked/steps/st_r_m.res` | hips 0.34 m, feet slide 1.0 cm, travel 0.34 m (side), turn 18 deg | - | **PASS** |
| 2 | I_stand | `assets/anim/lib/I_stand_actorcore_boxing_idle.res`<br>`assets/anim/baked/mc_Box1_M3_Idle.res` | hips 0.08 m, feet slide 0.2 cm, head 0.99 hw, loop seam 0.7 deg, hip height 0.78 m | - | **PASS** |
| 3 | A_cover_head | `assets/anim/baked/mc_Box1_M3_Idle_To_Block.res`<br>`assets/anim/baked/mc_Box1_M3_Block_Loop.res` | hips 0.01 m, feet slide 0.6 cm | - | **PASS** |
| 4 | T_step_back | `assets/anim/baked/steps/st_out_m.res`<br>`assets/anim/baked/steps/st_out_s.res` | hips 0.36 m, feet slide 2.2 cm, travel 0.35 m (back), turn 14 deg | - | **PASS** |
| 5 | L_tired | `assets/anim/lib/layers/L_tired.res`<br>`assets/anim/lib/layers/L_tired_heavy.res` | source: hips 0.07 m, feet slide 0.4 cm; layer = 16 upper-body rotation tracks, 0 hips / leg tracks | - | **PASS** |
| 6 | O_block_head | `assets/anim/baked/mc_Box1_M3_Block_Straight_Hit_V2.res` | hips 0.05 m, feet slide 0.6 cm, guard rocks 0.20 hw, crown 0 | - | **PASS** |
| 7 | T_step_in | `assets/anim/baked/steps/st_in_m.res`<br>`assets/anim/baked/steps/st_in_s.res` | hips 0.36 m, feet slide 3.5 cm, travel 0.35 m (fwd), turn 8 deg | - | **PASS** |
| 8 | R_bell | `assets/anim/baked/af_walk.res` | hips 0.00 m, feet slide 0.5 cm | - | **NEEDS-FILM** |
| 9 | L_hurt | `assets/anim/lib/layers/L_hurt.res`<br>`assets/anim/lib/layers/L_hurt_b.res` | source: hips 0.20 m, feet slide 3.3 cm; layer = 16 upper-body rotation tracks, 0 hips / leg tracks | - | **PASS** |
| 10 | A_cover_body | `assets/anim/lib/A_cover_body_animo_rear_elbow_block_a50.res` | hips 0.05 m, feet slide 0.3 cm | - | **PASS** |
| 11 | O_hit_jab | `assets/anim/baked/mc_Box1_M3_Hit_By_Cross_V2.res` | hips 0.03 m, feet slide 0.4 cm, head 0.47 hw at +0.15 s, trunk 6 deg | jab 0.3-0.8 hw, peak 100-170 ms, trunk < 15 | **PASS** |
| 12 | R_win | `assets/anim/baked/mc_Box1_M3_Win_V1.res` | hips 0.81 m, feet slide 1.8 cm | - | **PASS** |
| 13 | O_hit_cross | `assets/anim/baked/mc_Box1_M3_Hit_By_Cross_V1.res` | hips 0.04 m, feet slide 0.6 cm, head 0.66 hw at +0.22 s, trunk 9 deg | cross 0.5-1.0 hw, 10-20 deg, upright | **PASS** |
| 14 | O_hit_body_straight | `assets/anim/baked/mc_Box1_M3_Hit_By_GutShot_V1.res` | hips 0.14 m, feet slide 2.0 cm, head 0.28 hw at +0.30 s, trunk 14 deg | head < 0.3 hw, late 10-20 deg fold | **PASS** |
| 15 | T_jab | `assets/anim/baked/mc_Box1_M3_Left_Jab_A.res` | hips 0.04 m, feet slide 1.2 cm, contact gap 0.85 m, miss 0.00 m | census gap, IK budget 0.30 m | **PASS** |
| 16 | T_cross_head | `assets/anim/baked/mc_Box1_M3_Right_Cross_B.res` | hips 0.04 m, feet slide 0.6 cm, contact gap 0.85 m, miss 0.00 m | census gap, IK budget 0.30 m | **PASS** |

Why each, the source file and the licence: `pieces_a.json` `why` / `source_file` / `licence`. Southpaw = the mirror
(`scripts/fight3d/MirrorClip.gd` at run time); right-side circling = `st_r_m` (or the mirror).

## The bars (gated by tools/anim30a_check.gd, written in pieces_a.json `bars`)
- idle: hips travel <= 0.10 m, feet slide <= 3 cm, loop seam <= 8 deg, face tip-up <= 15 deg
- step: travel 0.15-0.60 m along its axis, <= 0.12 m off it, feet slide <= 4 cm, chest turn <= 20 deg
- cover: feet slide <= 3 cm, no glove over the crown, face tip-up <= 15 deg
- layer: no hips or leg track; the source take's feet slide <= 4 cm
- hit, jab: head 0.3-0.8 hw, trunk <= 15 deg, peak <= 0.25 s; cross: 0.5-1.0 hw, trunk <= 20 deg, peak <= 0.25 s;
  body: head <= 0.3 hw, trunk <= 20 deg; all feet slide <= 3 cm
- block: head <= 1.0 hw, no glove over the crown, feet slide <= 3 cm
- strike: contact gap 0.80-1.05 m, miss <= 0.30 m (the straight IK budget), feet slide <= 4 cm
- win, walk: feet slide <= 3 cm
- every clip: its own Hips track travels what the map says, within 3 cm

## Takes measured and not chosen (all 76 takes' numbers: `docs/anim30a/measure_76.json`)
| piece | take | why not |
|---|---|---|
| I_stand | Punch PRO Idle (take 2) | near-still 1.6 s loop (head 0.16 hw) - REFHIT1: on film no guard is held still |
| I_stand | Mixamo st_wait (today's moving guard) | bounce loop, seam 6.5 deg, gamey (red film) |
| I_stand | Mixamo st_wait_g | clean but gamey bounce; boxing bounce, not an MMA stance |
| I_loc_side | ActorCore Large Step L/R Dodge | dodges: 0.85-1.1 m travel, 28-36 deg lean, loop seam 36-39 deg |
| T_step_in | ActorCore Footwork Move 02 | 13 s drill, 5.4 m on a 55 deg diagonal, no single step |
| O_block_head | Block_Straight_Hit_V1 / V3 | glove over the crown 17 / 23 frames, hips 18-21 cm back |
| O_hit_jab | Hit_By_Jab_V3 (played today) | 0.55 hw but the peak comes 0.27 s after the head starts (film 100-170 ms) |
| O_hit_jab | Hit_By_Jab_V1_Short / V2 | 1.11 hw, face tips up 17 deg / face up 34 deg |
| O_hit_jab | Animo Get_Hit_Type04 / 06 | 0.94 / 0.76 hw with the trunk 20 deg (film under 15) |
| O_hit_cross | Hit_By_Cross_V3, Animo Get_Hit_Type02 / 03 | 2.2-2.9 hw, face up 29-52 deg, trunk 29-51 deg |
| O_hit_body_straight | GutShot_V2 / V3 (played today) | head 1.5-1.8 hw, hips slide 0.34-0.50 m |
| O_hit_body_straight | Animo Get_Hit_Type08 / 09 / 10 | head 1.5-2.0 hw, trunk 30-35 deg |
| A_cover_body | Animo Rear_Elbow_Block full size | head 1.9 hw down into the body shot's path (ANIMOANS1) |
| L_hurt | Idle_Hurt_V3 | face tips up 22 deg |
| R_win | Win_V2 / V3 / V4 | end 0.06-0.51 m off their mark, loop seam 78-98 deg (not loopable) |
| T_cross_head | Right_Cross (plain) | misses the head zone by 15.5 cm at a 1.02 m gap |

## How the layers are made
`tools/anim30a_layer.gd`: for each upper-body bone, delta(t) = guard(0)^-1 * take(t) in the bone's own space, where guard is
the same performer's fresh guard (Punch PRO Idle) - so the layer is "how much more tired than fresh", not a pose. Stored as
rest * delta, the form Godot 4's mixer adds (AnimationNodeAdd2: base * rest^-1 * key). Legs and hips are never in it. The film
tool applies that same rule by hand (`_add_layer`), so the film shows what the AnimationTree will show.

## Visual gate
- Red first, same fixed side camera: `films/I_stand_red.mp4` (today's moving guard st_wait), `L_tired_red.mp4` (today's
  whole-body tired idle), `O_hit_jab_red.mp4` (Hit_By_Jab_V3), `O_hit_body_straight_red.mp4` (GutShot_V2). For the pieces
  whose pick is the take played today (I_loc_side, T_step_back, T_step_in, R_win, O_hit_cross, T_jab, T_cross_head) the film
  is both; A_cover_head, O_block_head, L_hurt, A_cover_body, R_bell had no take ("none").
- Films (`docs/anim30a/films/*.mp4`, 30 fps, 1280x720, fixed camera on the -x side, the piece's man on the left, both men head
  to feet; the hit pieces play on a partner who throws the matching punch, timed so his contact meets the reaction's start):
  23 films. Extra: `I_stand_take2_pro.mp4`, `I_stand_wait_g.mp4`, `L_tired_heavy.mp4`.
- Sheets: `docs/anim30a/sheet_side.jpg` (one key frame a piece) and `docs/anim30a/sheet_game.jpg` (one still a piece from the
  fight's own broadcast camera: `FightStage.broadcast(true)` for the pair, ring and crowd on; both men head to feet).
- OPENED by me (file tool): both sheets; an 8-frame strip of every one of the 23 films and a 6-frame contact strip (-0.10 to
  +0.30 s) of the eight two-man films; two frames read back out of the encoded mp4s (O_hit_jab, R_win). What I saw:
  - I_stand: ActorCore guard compact, gloves at the chin, it breathes and shifts; Punch PRO idle near-still with long arms.
  - Steps: clean plants, no skate; the pop at the cut from the Punch PRO guard into the Mixamo step (gloves move to the face).
  - L_tired / L_hurt: the layer over the fresh guard reads like the whole-body take (gloves sink, shoulders round); legs still.
  - O_block_head: the cross lands on the high guard, gloves stay on the face, a small rock.
  - A_cover_body: elbows down on the ribs as the body jab arrives; the jab meets the elbow (first cut had the cover too early:
    re-filmed with the timing fixed).
  - O_hit_jab / O_hit_cross: the head snaps small and comes back, trunk upright - but the punch meets the guard gloves (see the
    placement warning above). O_hit_body_straight: the body cross lands on the stomach, head still, a late small fold.
  - R_win: one glove up, a walk round, both up; R_bell: a plain walk, gloves down, feet locked - no turn (hence NEEDS-FILM).
  - T_jab / T_cross_head: the glove reaches the face line among the other man's gloves at the census gap.
- Closed only by his eye: the sheets and films above are for him; Claude adds them to 8787/review.

## Commands
- Measure: `<godot> --headless --audio-driver Dummy --path . --script res://tools/anim30a_measure.gd -- out=<json> clips=<res,...>`
- Layer: `... --script res://tools/anim30a_layer.gd -- src=<res> ref=res://assets/anim/baked/mc_Box1_M3_Idle.res out=<res>`
- Films: `python ops/Tools/godot_slot.py run --who <you> -- python tools/hidden_desktop.py run --timeout=1800 <godot.exe> --path .
  --windowed --resolution 1920x1080 --audio-driver Dummy --script res://tools/anim30a_film.gd -- spec=<json> out=<dir>`
- Strips / sheets / mp4: `python tools/anim30a_sheets.py strips|sheets|mp4 ...`
- Check: `<godot> --headless --audio-driver Dummy --path . --script res://tools/anim30a_check.gd`. It goes red when it should:
  with the jab bar cut to 0.3-0.4 hw it printed `ANIM30A FAIL O_hit_jab: mc_Box1_M3_Hit_By_Cross_V2.res react_peak_hw=0.474
  outside [0.3, 0.4]` and exit 1; its first run (a path-reading bug) failed 16 travel checks before the fix.

## Files
- `assets/anim/lib/pieces_a.json` - the map; `assets/anim/lib/I_stand_actorcore_boxing_idle.res` (ActorCore, 57 KB),
  `assets/anim/lib/A_cover_body_animo_rear_elbow_block_a50.res` (Animo, 23 KB) - copied from the bakes outside the repo
  (E:/FightCamp/packs/actorcore/baked, E:/FightCamp/wt_tmp/animo_baked; the lite mirror skips assets/anim/);
  `assets/anim/lib/layers/L_tired.res, L_tired_heavy.res, L_hurt.res, L_hurt_b.res` (new additive layers).
  The Punch PRO and Mixamo picks stay where they are (`assets/anim/baked/`), named by path.
- `tools/anim30a_measure.gd, anim30a_layer.gd, anim30a_film.gd, anim30a_check.gd, anim30a_sheets.py`.
- `docs/anim30a/sheet_side.jpg, sheet_game.jpg, films/*.mp4` (4.3 MB, `.gdignore`d).
- Nothing in scripts/, rules or proto/ changed. Frame dumps in E:/FightCamp/wt_tmp/ANIM30A were deleted.

## RESULT
RESULT: tools/anim30a_check.gd -> ANIM30A CHECK PASS pieces=16 clips=23 failures=0 (PASS 15, NEEDS-FILM 1, NEEDS-KEYS 0)
RESULT: tests/golden_path_test.gd -> GOLDEN_PATH failures=0
RESULT: pieces PASS 15/16, NEEDS-FILM 1, NEEDS-KEYS 0
