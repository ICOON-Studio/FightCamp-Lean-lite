# LIVEGUARD6 - the waiting men, round 4 (hop, side steps, feint in / out) and round 3 put in the game (S603)

Brief: ops/research/TASK_LIVEGUARD6.md. Branch `liveguard6` off origin/main, worktree E:/FightCamp/wt/walk2b. Not merged.
His words: on round 3 (6 Dec) "more hopping and a bit more lateral movement with hoping and feint ins and feint outs";
Q-S294-418 on round 3: "Yes, put it in". Prior research read: LIVEGUARD3/4/5_RESULT, ACTORCORE1_RESULT, RINGMOVE1_RESULT
(no root slides), memory feedback_blind_same_tool_films_s600 / feedback_open_contact_sheets_before_merge_s600.

## For the owner, in plain words
- **Part 1 (round 4, waiting for your eye - Q-S294-421 on the board, film on /review).** The men now hop on the balls of
  their feet about 11-15 times every 10 s (real boxers 12-17; round 3 7-11), sometimes with both boots just off the canvas;
  each takes one side step and one back every 20 s (a step and a drag, never a slide); and they feint in and out with their
  feet (half a step in and back, or back and in) with a small shoulder twitch and both hands dipping. Round 3's steps, head
  movement and breathing stay in the real range. The take is now 20 s long, so it repeats half as often.
  One thing to know: fewer hand feints and slips fit in the film, because the men move more and fewer pictures match a
  move's first picture.
- **Part 2 (round 3 installed, as you said).** On the web fight page, at long and middle range, the waiting men are now the
  round-3 take (stepping, breathing, nodding) instead of the small bounce; close range keeps the bounce. In the .exe the two
  stepping styles (out-fighter, pressure fighter) wait with the round-3 take; the counter-puncher and the women keep theirs
  (no round-3 render of them yet). Round 4's extras go in only after your answer.

## 1. Real numbers first - the reader (tools/liveguard6_measure.py)
The real fight (LIVEGUARD3's 16 counted waiting runs, Rodriguez v Lopez, reference only) and our films, read by the SAME
pose reader (RTMPose-m behind YOLOX-m, liveguard3_extract / _pick) at 15 a second (6 a second samples a 0.2 s hop once at
best). Each man in his own cm (shoulder-to-ankle = 140). Band = the real men's rates over the whole film and its two halves,
x0.8 / x1.25 (LIVEGUARD5's rule for rates). Control arm: realA / realB read inside every band.
- hop: both ankles 3 cm or more over their own 0.8 s low at once, the hips rising with them, the other man not (the camera).
  Sensitivity (docs below): at 1.6 cm the bounce itself counts and real and round 3 read alike (20 v 16 a 10 s); from 3 cm the
  real men's bigger hops separate (real 13-15, round 3 7-11), so 3 cm is the bar.
- side step: a step whose foot lands across the line (the rear-to-lead ankle vector changes up / down the picture at least
  twice as much as along it, 6 cm or more). Honest limit: from the ring camera a side step and a depth wobble look alike;
  round 3 (no side take at all) still reads 0.5-1.0. It tells "more" from "less", not a clean count.
- feint with the feet: the hip gap shrinks 6 cm or more and comes back (70 %) inside 1 s, made by this man, no wrist out
  over 25 cm (a punch is not a feint). It counts feint-INs only.

RED test (docs/liveguard6/red_test.md, round 3's film, LIVEGUARD4's crop):
```
| measure | real band | realA | realB | round3_film |
|---|---|---|---|---|
| hops a 10 s (a man) | 9.5-20.8 | 16.7 / 15.8 | 13.7 / 11.9 | **8.6 / 9.1** |
| hop height, cm (median) | 4.0-8.0 | 6.0 / 6.4 | 5.7 / 5.1 | 6.4 / 4.7 |
| side steps a 10 s | 0.7-2.1 | 1.7 / 0.8 | 0.9 / 0.9 | 1.0 / 1.0 |
| feints with the feet a 10 s | 1.1-3.4 | 1.7 / 2.5 | 1.4 / 2.7 | **1.5 / 1.0** |
| steps a 10 s (15 a second) | 7.3-15.4 | 10.8 / 10.0 | 9.1 / 12.3 | 10.1 / 11.7 |

LG6 RED hops_10s ours 8.61 real 9.51-20.83  [round3_film]
LG6 RED feints_10s ours 1.01 real 1.10-3.43  [round3_film]
```

## 2. Round 4 - the take (tools/liveguard6_wait.gd, liveguard6_rekey.gd)
LIVEGUARD5's take (steps carried by the planted boot, breath, head) with, in the takes and the rig, never on the pictures:
- **Side steps**: windows of the v2 side-step takes st_l_m / st_r_m (StepClips REFIT, Mixamo side steps on our stance, 0.83 s)
  in the chain, played by the game's own join as kind "step" and carried ACROSS the ring line by the planted boot
  (LIVEGUARD5's _held along his side axis: 0.29-0.33 m a step). One out and one back per 20 s per man (the real band tops at 2.1).
- **Feint in / out**: copies of the step takes (fi_in_m / fi_out_m: lead foot half in and back; fo_out_m / fo_in_m: rear foot
  half back and in), carried as steps; while one plays the rig turns the chest 9 deg (the twitch), drops both upper arms
  0.16 rad (the hands dip, his round-1 note) and sways the hips 5 cm with the feet. 3 feint-ins + 1-2 feint-outs per 20 s.
- **Hops**: 16 per man per 20 s outside step windows: the rig (pics2d_life_rig) rolls both heels 5 cm up about the ball (the
  toe stays), the hips rise with them; every second hop both boots leave the canvas 2 cm. 0.32 s each.
- The take is 20.16 s (242 pictures), two different halves per man, so the 1 s repeat improves (LG5 RED repeat 4.4 / 1.6 ->
  6.9 / 6.3, still under the real 7.6).
- One-rep trial first (ops/previews/s603_liveguard6/sheets_trial/lg_trial_r2.jpg, opened); a 10 s round (wait6) read side 3.5
  for one man (over the band) and no more feints, so the 20 s chain replaced it.
- Chain and hop times: docs/liveguard6/chain.md. Records: ops/Tools/cascadeur/liveguard6/*.res.

### The table - round 3 v round 4 film (one tool, one camera, one crop)
Before and after are filmed by tools/liveguard6_film.py: liveguard5_film's compositor, camera, speed and boots-join rule with
ONE crop for both, the union box of both takes' pictures (LIVEGUARD4's first-picture crop cut the boots once the men side-step
toward the camera - seen on the first film and fixed before anything was measured or sent).
| measure | real band | realA | realB | round3_film | round4_film |
|---|---|---|---|---|---|
| hops a 10 s (a man) | 9.5-20.8 | 16.7 / 15.8 | 13.7 / 11.9 | **10.6 / 7.1** | 11.1 / 15.2 |
| hop height, cm (median) | 4.0-8.0 | 6.0 / 6.4 | 5.7 / 5.1 | **6.1 / 4.0** | 5.6 / 5.5 |
| side steps a 10 s | 0.7-2.1 | 1.7 / 0.8 | 0.9 / 0.9 | **0.5 / 1.0** | **1.0 / 2.5** |
| feints with the feet a 10 s | 1.1-3.4 | 1.7 / 2.5 | 1.4 / 2.7 | 1.5 / 1.5 | 1.5 / 1.5 |
| steps a 10 s (15 a second) | 7.3-15.4 | 10.8 / 10.0 | 9.1 / 12.3 | 10.1 / 11.1 | 9.6 / 13.2 |

LG6 RED hops_10s ours 7.09 real 9.51-20.83  [round3_film]
LG6 RED hop_cm_med ours 3.97 real 4.05-8.03  [round3_film]
LG6 RED side_10s ours 0.51 real 0.67-2.08  [round3_film]
LG6 RED side_10s ours 2.53 real 0.67-2.08  [round4_film]

LIVEGUARD5's measures, the same films (6 a second):
| measure | real band | realA | realB | round3_film | round4_film |
|---|---|---|---|---|---|
| steps a 10 s (a man) | 5.1-13.8 | 9.0 / 11.0 | 6.4 / 6.4 | 10.0 / 8.3 | 8.3 / 9.4 |
| stance width change in 2 s, cm | 14.8-53.4 | 24.0 / 41.2 | 33.1 / 20.0 | 27.6 / 25.9 | 35.3 / 32.8 |
| head travel, cm a 10 s | 164.0-385.7 | 285.4 / 370.7 | 246.1 / 269.9 | 290.5 / 210.2 | 213.2 / 233.9 |
| head box in 2 s, cm | 9.3-36.0 | 28.1 / 22.3 | 15.6 / 17.9 | 18.4 / 12.1 | 10.6 / 12.8 |
| chest rise in 2 s, cm | 4.3-10.1 | 5.8 / 5.9 | 5.3 / 6.1 | **6.2 / 4.1** | 4.8 / 5.0 |
| weight shift in 2 s (share of stance) | 0.14-7.70 | 0.84 / 0.25 | 3.36 / 0.22 | **0.20 / 0.09** | 0.26 / 0.17 |
| closest repeat of 1 s, cm (0 = identical) | 7.6-14.4 | 10.6 / 10.2 | 9.9 / 10.5 | **4.4 / 1.6** | **6.9 / 6.3** |
| hip bob in 2 s, cm | 8.3-17.3 | 11.1 / 14.7 | 9.9 / 10.0 | 13.2 / 10.8 | 12.9 / 11.1 |
| trunk lean range in 2 s, deg | 7.3-19.6 | 18.5 / 14.7 | 10.7 / 12.5 | 16.0 / 8.0 | 12.6 / 9.3 |
| knee bend range in 2 s, deg | 7.3-28.0 | 20.2 / 17.9 | 21.1 / 8.1 | 28.0 / 21.3 | 22.9 / 22.3 |
| both men moving (share of frames) | 0.62 | 0.66 | 0.60 | 0.70 | 0.64 |

LG5 RED chest ours 4.13 real 4.33-10.13  [round3_film]
LG5 RED shift ours 0.09 real 0.14-7.70  [round3_film]
LG5 RED repeat ours 4.43 real 7.60-14.35  [round3_film]
LG5 RED repeat ours 6.93 real 7.60-14.35  [round4_film]

## 3. Film and frames
**ops/previews/s603_liveguard6/liveguard6_before_after_real.mp4** (also E:/FightCamp/Lean/ops/previews/s603_liveguard6/), 20 s,
BEFORE round 3 | AFTER round 4 | REAL (LIVEGUARD4's real panel). Gone through a frame a second (trip_1 / trip_2.jpg, opened):
both men whole head to feet in every frame, nobody shows his back, the after men open and close their stance, hop on their
toes and move up / down the picture on the side steps. Posted to /review ("Not judged"), board Q-S294-421 ("Yes, put round
4 in | Better, but more | No, keep round 3"). STOPPED there for his eye: round 4 is NOT installed.
Take sheet: docs/liveguard6/take_round4_sheet.jpg.

## 4. Part 2 - round 3 installed (ops/Tools/cascadeur/liveguard6/install.py)
How each home plays the waiting men today (read in the code):
- web: proto/twohands/fight4.html idle() looped a two-man run blue_guard_bob[_r1|_r2] (5 pictures, 0-4-0 at 130 ms).
- .exe: Fight4Ring.idle() starts Fight4Life (life_on): each man his own layer rows (Fight4LifeData), a rhythm row by style
  (out = hop, press = stalk, counter = sit) with wait moves, steps, marks, shadow exchanges between cycles.
Installed (only new rows; every other row unchanged - checked key by key):
- web: runs `wait_lg` (round 3 rendered at Long, new render ops/previews/s603_liveguard6/r3long) and `wait_lg_r2` (LIVEGUARD5's
  Mid render wait5c) in proto/twohands/img/anim (244 pictures + masks, 4.8 MB) and img/anim/frames.json; idle() plays them in
  order at the run's own picture times, looped; Close keeps the bob. f4_feet_data.js: the two runs' rows. version 0.603.3.
- .exe: each man's Long take cut by layers_cut.py (his solo pictures) into rhythm cycles at frames where he is home (root
  within 2 cm) in the first picture's pose (<= 12 px): blue 0-0.67 / 0.67-9.26 / 9.26-10.1 s, red 0-0.83 / 0.83-6.67 /
  6.67-7.76 / 7.76-10.1 s -> rows life_lg, life_lg2, life_lg3 (+ life_lg4 red) in Fight4LifeData M, frames in
  assets/fight4/men/life (249 + imports, 2.0 MB); Fight4FeetDataM: their boot rows (tools/pics2d_life_feet.py).
- Fight4Life.gd (lines changed in place, 499): STYLE out / press get `"wait": "lg"`, _base_row uses it where the rows exist (the
  women and the counter style fall back to their old rows); _rhythm_row picks among life_lg2..lg5 for the alternate cycle.
- First try as ONE 10 s cycle failed fight4_screen_test's think check (marks 3 < 6, first move 4.4 s > 3 s): the scheduler
  only acts between cycles. Cut into cycles it passes.
- Contact sheets opened before the install: ops/previews/s602_liveguard5/wait5c (LIVEGUARD5's) and
  ops/previews/s603_liveguard6/sheets_r3long/lg_chain5.jpg (the Long render): both men whole in every picture, no twist.

## 5. Round 4 installed (S604, his Q-S294-421 "Yes, put round 4 in")
- Same route as Part 2, the same waiting rows only, the same styles: round 4 rendered again at Long (ops/previews/s603_liveguard6/r4long,
  run lg_chain6b, 242 pictures, LIFE_PIN PASS) and the Mid render of Part 1 (wait6b). Round 3's wait_lg* / life_lg* rows and
  pictures replaced (same names); every other row unchanged (checked key by key: Fight4FeetDataM only life_lg* rows, f4_feet_data.js
  only wait_lg / wait_lg_r2, Fight4LifeData only life_lg* rows, FeetDataW none).
- web: wait_lg / wait_lg_r2 now the 20 s round-4 take (968 pictures + masks, 7.6 MB webp). Version 0.604.1.
- .exe: each man cut into 6 home-to-home cycles: blue 0 / 0.67 / 9.08 / 9.83 / 17.24 / 19.24 / 20.07 s, red 0 / 0.67 / 11.41 /
  12.33 / 13.24 / 18.91 / 20.07 s (rows life_lg..life_lg6, 494 pictures). The first cut (12 px / 2 cm, 4 cycles up to 16.6 s) failed
  fight4_screen_test's think check (seen=2 < 3): the bar was opened to LIVEGUARD3's join bar 15 px and 3 cm, and Fight4Life's
  alternate cycle now picks among lg2..lg9 (one number, still 499 lines).
- Contact sheets opened: ops/previews/s603_liveguard6/sheets_r4long/lg_chain6b.jpg (Long) and sheets6b (Mid, Part 1): both men
  whole in every picture. .exe still docs/liveguard6/exe_think_round4.jpg (hidden desktop, watchdog GREEN): rows life_lg_blue,
  life_lg_red, life_lg2_red played among the moves, lands=0. Web (headless Edge): wait_lg_r2 pictures advance, no page error.

RESULT: python ops/Tools/cascadeur/liveguard6/install.py ops/previews/s603_liveguard6/r4long:lg_chain6b ops/previews/s603_liveguard6/wait6b:lg_chain6b_r2 -> LG6_INSTALL web_runs=2 web_frames=968 life_rows=12 life_frames=494
RESULT: TESTS="fight4_screen_test fight4_replay3d_test palette_guard_test" JOBS=2 sh tools/run_tests.sh -> PASS fight4_screen_test, PASS fight4_replay3d_test, PASS palette_guard_test (first cut: FAIL think marks (men) seen=2)
RESULT: tools/pics2d_life_film.gd m (hidden desktop) -> THINKLIFE_FILM m life_on=true rows=life_lg_blue,life_lg_red,life_lg2_red,... lands=0 stops=1

## Checks (Contract)
- RED_TEST: tools/liveguard6_measure.py on round 3's film: LG6 RED hops 8.61 / 7.09 a 10 s (real 9.51-20.83), feints 1.01 (first
  crop) / hop height 3.97, side 0.51 (union crop); none on realA / realB. (The brief named tools/liveguard6_wait.gd for it: the
  2D film reader is the one tool that reads the real fight too; liveguard6_wait.gd feet=1 prints the 3D boot check and the
  chain's counts.)
- REGRESSION: `TESTS="fight4_screen_test fight4_replay3d_test palette_guard_test" JOBS=2 sh tools/run_tests.sh` -> PASS x3.
  The brief's fight4_flow_check is not a test of its own (extends RefCounted; "Can't load ... doesn't inherit from SceneTree"):
  fight4_screen_test runs it (FLOW lines), so that test was run in its place.
- Boots (3D, LIVEGUARD5's LG5_FEET, same build / carry / rig as the pictures): round 4 worst slide 3.1 / 3.0 mm, none over
  12 mm, 10.7 / 11.6 steps a 10 s. LIFE_PIN round 4: lift 0.08-0.10 m against its bar 0.11 (a hop rolls the heel up by design).
  Note: LG5_FEET's "lowest point" reads a toe dipping 9 cm under its standing height during the step takes (seen on the dump);
  its spells are short - the slide numbers stand, the spell counts are rough.
- Gloves: LG4_GAP round 4 touching 1 % of pictures, max 19 px.
- VISUAL: the before | after | real film opened (trip_1/2); contact sheets of both installed runs opened; .exe still
  docs/liveguard6/exe_think_round3.jpg (tools/pics2d_life_film.gd on the hidden desktop: rows life_lg_blue, life_lg_red,
  life_lg2_red, life_lg3_red played among the moves, lands=0); web still docs/liveguard6/web_idle_round3.jpg (headless Edge:
  wait_lg_r2 pictures 46 -> 84 in 2.5 s, no page error).
- Scripts under 500 lines (liveguard6_wait.gd 262, liveguard6_measure.py 200, install.py 133; Fight4Life.gd 499).
  Every render through godot_slot after the watchdog (GREEN / AMBER), one windowed render at a time, Godot windowed only on
  the hidden desktop; pictures opened with the file tool only.
- Blind critic: not obtained (LIVEGUARD5's blockers stand: no anyio for sdk_run.py, Gemini 402).

## Prefab check
Owned takes only: st_bounce (Mixamo), pro_idle_fidget_v8 (MoCap Online Punch Pro), the refitted st_in_m / st_out_m and the v2
side steps st_l_m / st_r_m (Mixamo Medium Left / Right Boxing Side Step, StepClips REFIT). ActorCore's Large Step dodges read
2-3x the wait's motion (ACTORCORE1) and were not needed for a waiting side step; Footwork Move 02 stays the candidate base.

## Files
tools/liveguard6_wait.gd, tools/liveguard6_rekey.gd, tools/liveguard6_measure.py, tools/liveguard6_film.py,
ops/Tools/cascadeur/liveguard6/ (install.py, records), docs/liveguard6/ (red_test.md, table.md, table_lg5.md, chain.md,
take_round4_sheet.jpg, exe_think_round3.jpg, web_idle_round3.jpg). Installed: proto/twohands/img/anim/wait_lg*,
img/anim/frames.json, fight4.html, version.js, f4_feet_data.js; assets/fight4/men/life/life_lg*; Fight4LifeData.gd,
Fight4FeetDataM.gd, Fight4Life.gd. Not touched: the women's set, every other row.

## RESULT
RESULT: python tools/liveguard6_measure.py table docs/liveguard6/red_test.md (round 3, LIVEGUARD4 crop) -> LG6 RED hops_10s ours 8.61 real 9.51-20.83; LG6 RED feints_10s ours 1.01 real 1.10-3.43; no RED for realA / realB
RESULT: python tools/liveguard6_measure.py table docs/liveguard6/table.md (one union crop) -> round4_film hops 11.1 / 15.2, height 5.6 / 5.5, feints 1.5 / 1.5, steps 9.6 / 13.2 in band; side 1.0 / 2.5 (band 0.7-2.1, LG6 RED side 2.53 for one man); round3_film RED hops 7.09, height 3.97, side 0.51
RESULT: python tools/liveguard5_table.py docs/liveguard6/table_lg5.md -> round4_film steps, stance, head travel, head box, chest 4.8 / 5.0, shift 0.26 / 0.17, hip bob, lean, knees in band; LG5 RED repeat 6.93 (round 3 4.43)
RESULT: tools/liveguard6_wait.gd feet=1 (headless) -> LG5_FEET lg_chain6b_r2 red slide worst=3.1 mm over 12 mm: 0; blue worst=3.0 mm over 12 mm: 0; LG6_CHAIN side windows 2 / 2, feints 4 / 5, hops 16 / 16 per 20 s
RESULT: TESTS="fight4_screen_test fight4_replay3d_test palette_guard_test" JOBS=2 sh tools/run_tests.sh -> PASS fight4_screen_test, PASS fight4_replay3d_test, PASS palette_guard_test
RESULT: python ops/Tools/cascadeur/liveguard6/install.py ... -> LG6_INSTALL web_runs=2 web_frames=488 life_rows=7 life_frames=249

LIVEGUARD6 DONE
