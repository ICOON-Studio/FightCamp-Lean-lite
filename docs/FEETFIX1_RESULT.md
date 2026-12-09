# FEETFIX1 - the waiting fighters' feet: on the balls, toes flat, not pointed (S610)

Brief: ops/research/TASK_FEETFIX1.md. Branch `feetfix1` (worktree E:/FightCamp/wt/kd20, from origin/main 63b1a60e3). Not merged.
His words, on docs/mmagear1d/before_after_page.jpg: "the fighters still do not look normal look at their feet the are walking wierd".
Prior research read: K46 (a boxer's feet), HUMANFIGHT1 (tools/rest_feet_probe.gd), LIVEGUARD5/6 (the take, docs/liveguard6/chain.md),
IDLEFIX1 (the jump measure, the docks), MMAGEAR1D (the MMA waiting set and its ship check). Verdict followed: LIVEGUARD4/5's
"the fix goes INTO THE TAKE'S KEYS" (S598 "the take is the fix"); no layer in scripts/fight3d or the game's playback.

## For the owner, in plain words
- **What was wrong.** The waiting men's feet hung pointed down like a dancer's. Three causes, all in how the waiting take is
  made: (1) the take's own toe keys curled the toes 15 deg down at the guard and up to 37 deg on a lifted foot; (2) the hop
  lifted the heel by rolling the WHOLE foot, toes included, so the toes dug 4 cm into the canvas while the heel went up to
  16 cm; (3) nothing stopped a foot standing on its ball from going near vertical (63 deg off level; a real boxer's planted
  foot stands under 28). The boots hid it; bare feet showed it.
- **Now.** Toes flat on the canvas, the bend at the ball of the foot, the heel just off: every waiting picture of both men on
  the page (Long and Mid) and in the .exe (every life_* move), re-rendered in the MMA kit. Same moves, same places, same timing.
- **Measured on our own skeleton, 1734 pictures:** feet over the bar 777 -> 35. Planted feet's sole (heel-to-toe off level): worst
  62.6 -> 14.7 deg (real film: median 9.5, 95 % under 28.4). Toes below the canvas: worst 4.3 -> 0.4 cm.
  The 35 left are all lead feet standing FLAT (sole <= 11 deg) while the lead leg reaches forward: the ankle reads 17-33 deg
  against the shin because the shin leans back, not because the foot points (docs/feetfix1/worst20.jpg, frame 201 checked by eye).
- **One thing to know:** the rear foot is turned out toward the camera, so even on its ball with the sole at 10-15 deg it reads
  a little steep in the picture. It is lower and shorter than before (docs/feetfix1/worst20.jpg life_hop rows).
- Page v0.609.14 + one changelog line.

## RESULT
RESULT: tools/feetfix1_probe.gd + feetfix1_probe_life.gd + feetfix1_table.py on main (red) -> FEETFIX1_TABLE main pictures=1734 feet=3468 planted_pf_max=55.7 planted_sole_p95=44.0 planted_sole_max=62.6 airborne_pf_max=39.3 drop_max=4.35 below_canvas_max=4.32 over=777 RED
RESULT: the same after the fix -> FEETFIX1_TABLE feetfix1 pictures=1734 feet=3468 planted_pf_max=30.3 planted_pf_p95=9.2 planted_sole_p95=11.0 planted_sole_max=14.7 airborne_pf_max=33.4 airborne_sole_max=20.4 drop_max=0.12 below_canvas_max=0.39 over=35 (all 35: lead feet flat, sole <= 11 deg, over the ankle-vs-shin bar only)
RESULT: life moves alone (the .exe's 64 rows) -> over 326 -> 0 PASS
RESULT: tools/feetfix1_real.py table (Calzaghe v Lacy, 2250 frames, fighters' bare shins only) -> planted n=134 p50=9.5 p95=28.4 max=38.3 | airborne n=86 p50=11.8 p95=24.9
RESULT: re-rendered 78 runs, 1744 frames (tools/feetfix1_render.py: life 397 s, body feint 51 s, Long take 2888 s, Mid take 2904 s, all rc=0)
RESULT: tools/feetfix1_ship.py ship -> MMAGEAR1_LIFE shipped runs=78 frames=1744 refused=0 (5 passed by eye, see below)
RESULT: tools/mmagear1_scan.py waiting=1 -> MMAGEAR1_SCAN waiting runs=78 frames=1744 fail=0 runs_failing=0 runs_no_gloves=0 notes=0 worst_grey_white=5/98
RESULT: docs/idlefix1/jump_measure.py --set mma (life_probe 60 s seed 7 out,press mma) -> Long: changes=1192 seams=81 jumps=0 seam_max_legs=18.7 head=10.2; Mid: changes=1205 seams=85 jumps=0 seam_max_legs=16.9 head=13.1 (bars 19.2 / 19.7)
RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 3835 checks, 0 failures (IDLEFIX1 WAIT pictures=4022 take_skips=0 reanchors=0 cut_jumps=0)
RESULT: TESTS="mmaduel_screen_test fight4_screen_test mmaduel_data_sync_test" JOBS=2 sh tools/run_tests.sh -> PASS x3
RESULT: node proto/mmaduel/web/check_web.mjs -> MMAWEB CHECK: 15175/15175
RESULT: docs/idlefix1/make_docks.py (boxing table unchanged) and --mma -> blue G=242 docks=58 (55), red docks=36 (32), skip list empty

## 1. Measure first (red on main) - tools/feetfix1_probe.gd, feetfix1_probe_life.gd, feetfix1_feet.gd, feetfix1_table.py
Each render tool run call for call (liveguard6_wait.gd with docs/liveguard6/chain.md's arguments at Long and with range=2 at Mid;
pics2d_life.gd for every life_* move), but each picture READ off the skeleton instead of drawn, headless. Per man, foot, picture:
- **pf**: how far the foot is pointed past standing flat - angle(shin, ankle->ball) at the body's rest minus now (the rest foot
  stands flat: tools/feetfix1_rest.gd, ankle->ball 24-29 deg off level on every MetaHuman body).
- **sole**: the heel-to-toe-tip line off level (what the eye reads as "pointed": a rear shin that leans back makes a steep foot
  even with a normal ankle). **drop**: cm the toe tip hangs below the ball. **contact**: the lower of ball / tip over its
  standing height; PLANTED when <= 1.5 cm.
- Trap found and fixed before any number was kept: read outside the skeleton's `skeleton_updated` signal, get_bone_global_pose
  returns the take's pose BEFORE the rig modifier (no heel roll, no pin): the first main table read a hop's heels as down.
  feetfix1_feet.gd reads in that signal (the final pose that skins the mesh).
- Main's control arm for the Mid take: tools/feetfix1_mainarm.py (origin/main's tool chain under tools/feetfix1_main, not committed).

The bar: K46 + the brief - planted pf <= 15, airborne pf <= 30, toes never below the ball (drop <= 1.5 cm); and the real film's
sole: planted <= 28.4 (its p95), airborne <= 30.

| set | pictures (man) | over the bar | planted pf max | planted sole p95 / max | airborne pf max | toe drop max cm | below canvas cm |
|---|---|---|---|---|---|---|---|
| Long take, main | 484 | **226** | 55.7 | 44.5 / 62.5 | 39.2 | 4.35 | 4.30 |
| Long take, after | 484 | 18 | 30.2 | 11.1 / 13.7 | 33.4 | 0.08 | 0.39 |
| Mid take, main | 484 | **225** | 55.6 | 44.5 / 62.5 | 39.3 | 4.35 | 4.30 |
| Mid take, after | 484 | 17 | 30.3 | 11.1 / 13.6 | 33.4 | 0.09 | 0.39 |
| life_* moves, main | 766 | **326** | 46.8 | 43.8 / 62.6 | 12.7 | 4.32 | 4.32 |
| life_* moves, after | 766 | **0** | 14.7 | 10.7 / 14.7 | 22.7 | 0.12 | 0.27 |

Per run and man: docs/feetfix1/table_main.md, table_after.md. Worst 20 on main: docs/feetfix1/worst20_main.txt (lg_chain6b_119
red lead foot pf 55.7 sole 62.2, life_hop_* red rear foot pf 44-47 sole 62.6, toes 4.3 cm into the canvas); after: worst20_after.txt.

## 2. The reference film (measuring only)
Calzaghe v Lacy, 2006 - the broadcast copy already on disk (E:/FightCamp/fight_video_data/broadcast/calzaghe_lacy_300_390.mp4,
1280x720, **50 fps**, 90 s; not in git, nothing of it copied). Read by tools/feetfix1_real.py: rtmlib BodyWithFeet (YOLOX-m +
RTMPose-m Halpe26: heel and big toe), every 2nd frame, 2 threads (the first try on every core read the watchdog RED at 97 % CPU
and was stopped). Kept: heel, toe, ankle, knee read >= 0.6, the shin's middle bare skin (the referee's trousers were half the
first picks), the foot side-on (heel-toe 0.35-0.9 of the shin). Planted = the toe as low as his lower toe in that frame.
Checked by eye: docs/feetfix1/real_feet_read.jpg (8 frames with the read lines drawn). Honest limit: a broadcast, mostly close
shots, a pan / zoom camera, 720p feet ~15 px long - the numbers are a range, not a lab value; the brief's 60 fps side view was
not on disk (50 fps is).

## 3. The fix - at the source, the take (no layer in the game)
1. **The take's toe keys** (tools/feetfix1_rekey.gd, new): every take in each man's player re-keyed so the Toes (ball) joint
   points no lower than level (FK of the take's own keys, dense 30 a second where needed; a toe level or up is left as keyed):
   260 takes a man, ~34,000 keys turned. Done first, in pics2d_life.gd's `_setup` (5 lines), so LIVEGUARD5/6's re-keys and the
   take records saved after carry it (ops/Tools/cascadeur/liveguard5/*.res and liveguard6/*.res re-saved by the renders).
2. **The hop's roll is a ball roll** (tools/pics2d_life_rig.gd, the rig that AUTHORS the waiting hops, heels and planted feet in
   the render - not the game's playback): (a) the toes keep their keyed turn while the rig moves the foot (the bend is at the
   ball joint, as a real foot's); (b) the heel roll stops where the foot stands `pitch_max` = 40 deg off level (ankle over ball;
   the rest foot stands 27); (c) a PINNED foot whose ball is on the canvas is rolled down to that range when the take's own keys
   stand it steeper (the side-step push-off read pf 28.5 / sole 31.8 with (a)+(b) alone). Tried 45 then 42: 42 left a hop's
   lead foot 16.4 deg past the shin, 40 passes every life move.
Why not Cascadeur by hand: the take is a CHAIN of owned clips + the rig's procedural hops / heels (LIVEGUARD6), so its feet are
made by the rekeys and the rig, not by one keyed clip; the same edits on every clip, read back on the skeleton, are the re-key.

## 4. Re-render and ship (MMAGEAR1D's route)
tools/feetfix1_render.py (one windowed render at a time, hidden desktop, godot_slot, watchdog between jobs): pics2d_life.gd all
life moves; the body feint on MMAGEAR1D's time path (0..0.52 then 0.08 s steps; pictures 0-5 and 7 kept, docs/mmagear1d/pick_frames.py);
liveguard6_wait.gd at Long and at Mid (range=2). One still (life_paw) opened first: corner-colour MMA gloves on both men, bare
feet, toes flat. Cut by tools/mmagear1_life.py cut (renamed lg_chain6b -> wait_lg, lg_chain6b_r2 -> wait_lg_r2; the .exe pieces
life_lg..lg6 at the shipped boundaries).
Ship check: tools/feetfix1_ship.py = mmagear1_life.py's check with the LEGS left out of the compared body (lowest 45 %, was 28 %):
this task changes the legs on purpose (a lower heel bends the knee), the check is "the render lands where the shipped one did",
read on head, trunk and arms. MMAGEAR1D's own 28 % refused 24 runs (IoU 0.80-0.86, all in the legs). With 45 %: 73 runs pass on
numbers (wait_lg 0.938, wait_lg_r2 0.936, shift 0); 5 passed by eye after their pair sheets were opened (docs/feetfix1/eye_pairs.jpg):
life_bodyfeint_blue / _red (retimed end, as MMAGEAR1D), life_in1_red / life_out2_red (the shipped boxing cut had holes, as
MMAGEAR1D), life_lg2_red (one picture, wait_lg_red_9, best shift 4 px: overlay opened - upper body identical, the lead leg that
hung pointed now reaches flat). Log: docs/feetfix1/life_log.jsonl. Render dumps deleted (E: 11.5 GB free at the end).

## 5. Visual gate (opened with the file tool only, nothing on his monitors)
- **docs/feetfix1/feet_before_after.png** - the feet close-up: BEFORE = today's MMA waiting men (the AFTER column of
  docs/mmagear1d/before_after_page.jpg, main), AFTER = this branch, the same tool (docs/mmagear1d/web_wait.py, headless Edge), the
  same film frame number (20) and crop, Long and Mid. Red's lead foot hangs pointed down before; stands flat after. (Same frame
  number, not the same take picture: the take's start in the film is not fixed.)
- **docs/feetfix1/worst20.jpg** - main's worst 20 pictures, each BEFORE (origin/main) | AFTER (this branch), the man's legs.
- **docs/feetfix1/wait_page.mp4** - the page waiting 10 s at Long then 10 s at Mid | the real reference (Calzaghe v Lacy 70-90 s).
- **docs/feetfix1/wait_exe.mp4** + exe_still.jpg - the .exe (tools/feetfix1_exe_film.gd, hidden desktop: Fight4 waiting, the
  ring told Long then Mid as the screen tells it, MMA kit) | the same real 20 s. Both men head to feet in every frame of both films
  (strips opened), gloves on, bare feet, no boot.
- docs/feetfix1/real_feet_read.jpg - the reader's reads on the real film.
- Closed only by his eye: Claude puts feet_before_after.png, worst20.jpg and the two films on his review board.

## Files
New: tools/feetfix1_feet.gd, feetfix1_probe.gd, feetfix1_probe_life.gd, feetfix1_rekey.gd, feetfix1_rest.gd, feetfix1_exe_film.gd,
feetfix1_table.py, feetfix1_real.py, feetfix1_realsheet.py, feetfix1_render.py, feetfix1_ship.py, feetfix1_sheet.py,
feetfix1_visuals.py, feetfix1_mainarm.py; docs/FEETFIX1_RESULT.md, docs/feetfix1/.
Changed (OWNS): assets/fight4/men_mma/life/ (1260 pictures), proto/mmaduel/web/img/men_mma/anim/wait_lg*.webp (484),
scripts/ui/fight4/Fight4LifeDocksMma.gd (GENERATED), ops/Tools/cascadeur/liveguard5/*.res (the take records, with the toes).
Changed beyond OWNS (said here): tools/pics2d_life.gd (the toe re-key at _setup, 500 lines), tools/pics2d_life_rig.gd (ball roll,
pitch_max, planted range), ops/Tools/cascadeur/liveguard6/*.res (tracked records re-saved with the toes; the untracked ones in
that folder were left untracked), proto/mmaduel/web/version.mjs 0.609.14 + scripts/ui/mmaduel/PCText.gd (regenerated). If main has
moved past 0.609.14 by the merge, renumber the line. The boxing pictures (assets/fight4/men/life, the page's boxing set) are NOT
re-rendered: the boxing card fight keeps its boots, which hid this.

FEETFIX1 DONE
