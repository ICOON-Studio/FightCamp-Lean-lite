# FILMANIM1 - the fight film: Higgsfield first, real hit reactions, before / after (S596, 3 Dec 2026)

Brief: ops/research/TASK_FILMANIM1.md. METHOD followed: FIGHTPLAYER2 (no new fix layer in scripts/fight3d; nothing there was touched).
Higgsfield at the start: **925 credits, plan Plus** (last grant 14 Nov 2026; monthly credits end about **14 Dec 2026**).
Spent this task: **921.5**. Left: **3.5** (the transactions list sums to 921.5 spends since 00:26 UTC; the balance tool errors on its own schema).

## What changed in the game (the .exe)
- **The 46 landed punch runs of the men's set are re-rendered** (assets/fight4/men/<run>_<k>.webp, 506 pictures, and their
  one-man layers in assets/fight4/men/layers/, 958 pictures; same names, counts, times and contact frames, so the generated
  tables Fight4Pics.gd / Fight4LayerData.gd still fit). The hit man now plays a real reaction from the bought Animo pack
  (baked onto our boxer, outside git), timed so his head is furthest back ChoreoRules.react_peak_s after the contact, played at
  **2x** so it peaks AND comes back inside the run's 0.72 s:
  straight to the head -> Get_Hit_Type02 (jab) / Type03 (cross, uppercuts): head snaps back; hooks -> Type04_R / Type06_L: head
  turns; body shots -> Type11_Upperbody: he folds forward. Renderer: **tools/pics2d_anim_react.gd** (new, 87 lines; a
  subclass, as tools/pics2d_anim.gd is at 494 of 500 lines). Render lines (per range, watchdog checked, no ArcheAge):
  `python ops/Tools/godot_slot.py run --who FILMANIM1 -- python tools/hidden_desktop.py run --timeout=3000 --log=<d>.log <godot> --path . --windowed --resolution 1920x1080 --audio-driver Dummy --fixed-fps 60 --script res://tools/pics2d_anim_react.gd -- <d> art=toon set=m south=blue layers=1 solo=1 range=<3|2|1> speed=2.0 only=<runs>`
  (+ the body hook with `take=pro_kidney_shot`, as FIGHT4PIC5) -> every call `refused=0 gate_failed=0` (14 + 12 + 14 + 3 x 2 runs).
  Then `proto/twohands/tools/anim_web.py` (kept=46) and `layers_cut.py only=... solo=...` (runs=46), copied over the shipped files.
- **The women's set was NOT re-rendered** (assets/fight4/women): same tool with `set=w` and tools/pics2d_women_set.py is the next step.
- **One table is stale until the screen's seat runs one line**: Fight4LayerData.gd (GENERATED, owned by the fight4 screen) still
  holds the old root track (the man's spot per frame) of 67 landed layer rows. The scenes place a man by his frame-0 spot
  (unchanged), so the pictures draw right; only the spot a trade hands to the NEXT scene (Fight4Layers.last_pos) is up to
  0.18 m off on a body shot. New tool **tools/layerdata_roots.py** fixes exactly that: dry run prints
  `LAYERDATA_ROOTS changed=67 refused=0`; the owner runs it with `--write` (I may not edit scripts/ui/fight4/*.gd).
- **A re-import is needed after new pictures**: the first "after" film was pixel-identical to the before film because Godot played
  its .godot/imported cache. `<godot> --headless --path . --import` fixed it (tools/export.sh imports anyway).

## Step 0 - Higgsfield (credits priced before each batch; log)
| batch | what | credits | files (ops/previews/s596_filmanim/, git-ignored) |
|---|---|---|---|
| motion 1 | 11 suit-route clips, one move each, side camera, 5-6 s, Seedance 2.5 720p | 392 | motion/m01-m11 .mp4 + sheets/ |
| cinematic 1 | c01: our cross-to-knockdown still -> slow-motion push-in | 42 | cinematic/c01_cross_knockdown.mp4 |
| cinematic 2 | c02: our knockdown-count still -> the fall replayed | 42 | cinematic/c02_fall_replay.mp4 |
| VFX | 6 flipbooks on black (glove impact, sweat, flashes, block flash, body impact, dust), GPT Image 2.6 | 4.5 | vfx/v01-v06.png |
| motion 2 | retakes m09b (hook), m10b (combo that flows) + m12 block low, m13 block high, m14 lay-back slip, m15 rear uppercut | 210 | motion/ |
| cinematic 3 + motion 3 | c03 women's knockdown replay 6 s, c04 a 10 s fight-film from our cross still; m16 slip under a pole, m17 knockdown forward + get-up | 189 | cinematic/, motion/ |
| motion 4 | m18 referee counting a man down, waving it off | 42 | motion/m18_referee_count.mp4 |
| **total** | | **921.5** | README.md lists the licence |

Licence (README.md): outputs of a paid plan may be used commercially, the rights stay after cancelling, never to train models.
**Suit route proven**: m04 (body fold) -> **tools/video_pose_source.py** (new: MediaPipe pose per frame, smoothed, turned to face
+Z, resampled to 30 fps -> owned_mocap_bake JSON) -> owned_mocap_bake (k=1.116, 0 errors) -> on our boxer (motion/retarget_m04_*.png):
the forward fold reads; the arms wander (one camera, no depth) and one frame lifts a glove. Usable as a REFERENCE or a body-only
layer, not as a finished clip. The rest, listed for the same route: m01 jab head-snap, m02 hook head-turn, m03 uppercut snap,
m06 knockdown + get-up, m07 slip under the pole, m08 step in, m11 guard bounce, m09b pivot hook, m10b flowing combo (no
return to guard between punches - the reference for step 2), m12 block low, m13 block high, m14 lay-back, m15 rear uppercut,
m16 slip (the pad passes the ear), m17 knockdown forward, m18 referee count (no referee motion exists anywhere else). Weak:
m05 stagger. Wrong: m09 (a straight, not a hook - retaken).
Cinematic (image-to-video from OUR stills only): c01/c02/c04 keep our cel look and both men; c04 (10 s) gives a push-in, a slow
moment on the uppercut and sweat - the "movie" look - but it invents the exchange (not the bout's log) and costs 70 credits a shot.

## Step 1 - the bought animations against the gap list
- Animo pack (assets/anim/animo_boxing, 121 takes; 28 baked to E:/FightCamp/wt_tmp/animo_baked): 10 Get_Hit takes tried on
  candidate sheets; chosen above. Lay_Back / Rear_Parry / Rear_Elbow_Block / Bend_At_Waist already ship as the answer scenes (ANIMOANS1).
- Mixamo in C:/Users/user/Downloads: 487 FBX. By gap: hit reactions 101 (e.g. Big_Hit_To_Head from left / right / straight,
  Big_Rib_Hit, Big_Kidney_Hit, Head_Hit light / big), knockdowns and falls 73, dodges 12 (Boxing_Dodge_Advance / Retreat,
  Standing_Dodge L / R / back), blocks 21, steps 63 (Boxing_Side_Step_Walk, Boxing_Left_Side_Step_Walk), taunts / defeat 22,
  idles 62, referee 0. Not used this round: the Animo takes are already on our rig and read better at 2x; the Mixamo hit
  takes are the next pool for variety (two reactions per punch).
- The four moments Gemini named:
  1. **landed head punch, no reaction** - FIXED (stills 1 and 3: the jab snaps Iron's head back at 00:01.2 and 00:06.55; before: a tilt).
  2. **body shot, no fold** - FIXED (still 2: he folds forward at 00:02.55, back near guard by 00:03.0).
  3. **slip shown standing** - what the film shows at 00:06 is "Slip FAILED": the jab LANDS through his slip, so the picture is
     the landed run - now a clear hit (still 1). A slipped straight to the head already plays the Lay_Back answer scene. A
     slipped BODY punch plays the attacker's missed run with the v2 pull - the screen picks that (Fight4Show.gd:96), not data.
  4. **"Block low" shown with gloves high** - the moment is Iron's UPPERCUT landing on a man who chose Block low (it covers the
     body, not the head): the run is a landed head punch, so it read as a clean block. Now his head whips back (still 4), so it
     reads as landed. Showing his gloves DOWN first needs the screen to pick a "landed through a low block" picture -
     Fight4Show.gd, the screen seat's file. Tried and dropped: a low block on the blocked body runs (they already ship
     `hold_lead_low`; mine failed the picture gate on all 6, body_up_m 0.28-0.32 > 0.20).
- Each run's picture agrees with its log line: every render line names the take it played (`REACT red jab -> animo_Get_Hit_Type02_Head_x20`)
  and every run kept its shipped punch take (checked: 0 mismatches against the shipped table).

## Step 2 - flow (frames of neutral guard between two punches of one combination)
Measured on the shipped pictures (whole-frame difference to frame 0, < 1.0 = guard): every punch run starts with **1 guard
frame** (frame 0) and ends with **0**; landed runs end on average 9.8 (was 7.9) away from guard, i.e. still moving, and their
peak is 17.3 (was 15.5). So between two punches of a combination the pictures give **1 guard frame** - the run's own first
frame - plus the screen's wait between scenes (`ring._wait`, the critic's "0.4-0.9 s statue freezes"). Target 0 needs the
screen to start a chained punch at its frame 1 and drop the wait: Fight4Show / Fight4Ring (screen seat). Not done here.

## Step 4 - video critic (same 18 s, seed 77, fixed camera, hidden desktop; tools/fight4_still.gd film; agy gemini-4-neon-high)
| | animation | hit feedback | effects | HUD | overall |
|---|---|---|---|---|---|
| before (films/before.mp4) | 2 | 2 | 2 | 3 | **2** |
| after, reactions at 1x (first try) | 2.5 | 2 | 2 | 3.5 | 2.5 |
| after, reactions at 2x (shipped, films/after.mp4) | **3** | 2 | 2.5 | 3.5 | **2.5** |
Full critiques: ops/previews/s596_filmanim/films/before.critic.md, after.critic.md. My answers, each checked on a frame:
- "mannequin defenders, zero reactions on 7 of 8 landed punches" (before) - TRUE, fixed: after, it says heads "snap back".
- After 1x it said "frozen hurt statue ~1.2 s, then a 1-frame snap" - TRUE (the reaction peaked on the run's last frame and the
  screen held it): that is why the shipped take plays at 2x; the 2x critique no longer names held hurt poses.
- "crit effects ~0.85 s late on idle fighters" (00:03) - TRUE on the frames: the screen's fx.moment fires after the run. Screen seat.
- "00:13 ghost hit: Check Hook LANDS with no animation" - the log row appears at 00:13.8 after the trade scene that drew it
  (00:12.x) - the log runs behind the picture, not a missing picture. Screen seat.
- "He has 16 stamina while the bar says 11 of 22" - TRUE in kind: at 00:17.2 the panel says 16 and the bar 13 of 22 (the
  panel line is stale). Screen seat.
- "1-frame UI flashes", "RINGSIDE one exchange behind", "chevrons over the fighters", "ECG line", "HUD eats 55% of the screen",
  "no hit-stop / shake" - all real and all in scripts/ui/fight4 (TIPS1 / HUDFX3), none in pictures.
- "sound is silent / desynced" - the film runs with the Dummy audio driver; the movie writer's track is not the game's mix. Not judged.

## Step 3 - gap table (today / the fix / the seat / the cost)
| area | 2D (the pictures the .exe plays) | 3D (scripts/fight3d, FIGHTPLAYER2) |
|---|---|---|
| contact | today: glove meets head/guard on the contact frame (gate); fix: keep; uppercut at Close reads short - re-time its run / seat: console worker / 2 h | today: GAP gate; fix: FIGHTPLAYER2 plan, no new layer / Ziva + console / per its plan |
| hit reactions | today: Animo hit takes at 2x (this task); fix: two takes per punch (Mixamo Big_Hit_*), a hurt idle / console worker / 4 h | today: v2 short reactions; fix: the same baked takes through the player / Ziva / 6 h |
| footwork | today: the step-in slides the whole picture; fix: a step run (m08 reference, Boxing_Side_Step_Walk) as a picture run / console worker / 6 h | today: foot lock; fix: FIGHTPLAYER2 / Ziva / plan |
| flow | today: 1 guard frame + the screen's wait between punches; fix: chained punch starts at frame 1, no wait (screen) / screen seat / 2 h | blend 150 ms follow-through (m10b reference) / Ziva / 4 h |
| timing / hit-stop | today: none; fix: 3-5 frame hold on the contact frame + 2-8 px shake (screen, HUDFX3) / screen seat / 3 h | same in the player / Ziva / 3 h |
| camera | today: locked; fix: push-in on Close / crit, follow a step (screen camera over the 2D stage) / screen seat / 4 h | broadcast cam exists; fix per plan / Ziva / plan |
| lighting | today: flat cel pictures; fix: rim light pass in the renderer (art=toon) / console worker / 4 h | lights exist / - / - |
| effects | today: late crit burst, debug squares, chevrons; fix: Higgsfield flipbooks v01-v06 on the contact frame (HUDFX3) / screen seat / 4 h, 0 credits left | same flipbooks as sprites / - / 2 h |
| sound mix | today: punches + crowd loop, crit sting late; fix: fire on the contact frame, per-weight punch sounds, crowd bed / screen seat + Ludo audio / 3 h | shares the mix / - / - |
| faces | today: none at 480 px; fix: one hurt face swap at Close only / Ludo / 3 h | MetaHuman faces / later / - |
| referee / corner | today: no referee; fix: a referee picture run from m18 (suit route) for the count / console worker / 6 h | a referee rig / later / 10 h |
| crowd | today: painted backdrop; fix: a 2-frame flash/cheer layer on crits (v03 flashes) / screen seat / 2 h | crowd cards exist / - / - |

## Recommendation: the "movie" replay is 2D
The 2D pictures are rendered from the same rig and the same retargeted motion as the 3D fight, so every reaction, take and
fix lands in both; but the 2D replay is cheap to direct (pick runs, hold a frame, push the camera over a flat stage) and it
already plays every booked bout. The 3D fight is under METHOD FIGHTPLAYER2 - no new fix layer until that plan is built - so a
3D "movie" now would be a new layer. Higgsfield image-to-video (c01-c04) gives the movie look from our stills, but it invents
the exchange instead of replaying the bout's log, costs 42-70 credits a shot and the plan ends ~14 Dec: keep it for a
trailer, not the game. So: **2D replay = the picture runs + hit-stop + a camera push-in on the contact frame (screen seat)**.

## Step 5 - stills (opened by me)
ops/previews/s596_filmanim/stills/1_head_punch_lands.png, 2_body_shot_folds.png, 3_slip_failed_jab.png,
4_block_low_uppercut.png - each the before film (top) and after film (bottom) at the same four times.

## Regression
`TESTS="fight4_screen_test fight4_she_test fight4_career_test" JOBS=2 sh tools/run_tests.sh`: **PASS fight4_she_test, PASS
fight4_career_test; fight4_screen_test FAILS (7-8 failures)**, also when run alone through godot_slot (exit 139): the bout
sticks in state "think" after 4000 steps and never ends - the same for the women's bout, whose pictures I did not touch.
The checkout holds ANOTHER SEAT'S UNCOMMITTED edits to Fight4Life.gd, Fight4LifeData.gd, Fight4Ring.gd and
tests/fight4_screen_test.gd (the THINKLIFE line: "the men are alive while the player thinks") - the failing state is theirs.
My change is pictures only (and it passed the screen test's picture checks: `RUNS missing=0`, `CARDS painted=8 missing=0`).
Re-run the screen test once that seat commits.

## Files
Committed: tools/pics2d_anim_react.gd, tools/video_pose_source.py, tools/layerdata_roots.py, the 46 runs' webps in
assets/fight4/men/ and men/layers/, the same in proto/twohands/img/anim (+ masks) and img/layers with both frames.json (so
layerdata_roots.py and the web page read the same rows), this page. Outside git: the baked takes, renders, Higgsfield output.

FILMANIM1 DONE
