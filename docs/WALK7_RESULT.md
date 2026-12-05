# WALK7 result - FAILED (pass bar, after two rounds of step 5)

Branch `walk7` (off `origin/walk6`), worktree E:/FightCamp/wt/walk2b. Not merged. Main was filmed from E:/FightCamp/Lean
read only (`--path E:/FightCamp/Lean --script <worktree>/tools/walk7_film.gd`, every output in E:/FightCamp/wt_tmp/WALK7).

**METHOD (quoted from TASK_WALK7):** "THE TAKE IS THE FIX, THE GAME MUST PLAY THE TAKE - AND THE FILM MUST SHOW THE GAME."
No correction layer, timer, offset or smoothing was added in scripts/fight3d or scripts/freeplay. The only game file touched is
scripts/freeplay/FreeKeys.gd: four take names.

**Prior research** (`prior_research.py blind critic film tool camera skate`): S510_ANIM_DIGEST adds one rule this round follows:
the same seed and camera for every set, and fresh critics who never see our proposal or an earlier score. The rest is
already in TASK_WALK6/7.

## Step 1 - what moves him at 3.33 s: THE FILM TOOL, not the game
tools/walk7_trace.gd runs the film's first two segments headless, every drawn frame. It logs the root, both balls, the take
and its frame, and which code moved the root: `Ruler.place` (the film tool), `FreeBoxer._settle`, or the take's own path.
- **walk5_film's cut (WALK6's films):** `MOVE pf=123 film=107 root=101.7mm cause=FILM TOOL (Ruler.place + wait at the segment
  change) clip=st_wait_f tf=0 balls L101.6 R101.6`. walk5_film sets `shooting=false` and places him on the same frame whose
  picture `_shoot` has already asked for, so that picture is saved with him already moved.
- **On WALK6's real film** (E:/FightCamp/wt_tmp/WALK2B/film_after/side): from frame 98 to 99, the last picture before the black
  gap, both boots jump together by +13 / +10 px. That is the "10 cm skate at 00:03.33".
- **`_settle` (WALK6's line) is not the cause.** It moves the root 14.8 mm at the chain cuts, and the balls move 0.4 mm there.
  So no FreeBoxer change was made and no new bar went into walk_chain_foot_test.
- **The game path** (FREE PLAY by its keys, no film tool) prints the same foot numbers as the film:
  `FOOTSUM ... planted_slide_mm L=8.5 R=8.1 worst_frame=2.09` (game) = the same line (walk7 tool).
- **The one root move left on a filmed frame is the game's:** 5.5 mm at the first step out of the wait, with JoinSmoother
  mid-join; the balls move 3.2 mm. It is under the 5 mm bar for a planted ball.

## Step 2 - one film tool: tools/walk7_film.gd
It is walk_film.gd's cameras and plan plus walk5_film's 7th segment, with the cut repaired: the frame already asked for is drawn
first, then he is placed on a frame no picture is taken of. It extends tools/walk_film.gd, which is the same file on main, so
it runs against either checkout.
- `TRACE tool=walk7 ... film_tool_moves_on_filmed=0 places_on_shown=0` (walk5's cut: `film_tool_moves_on_filmed=1`).
- On the real films (main and walk6), the boots measured across every cut are steady to the last picture before the gap.
- **The circle:** `LEANSUM circle stand chest=8.1 chin=-14.0 | stepping chest 8.0..8.1 chin -14.0..-13.9 | back_vs_stand=0.1 deg`
  (walk6), and 0.0 deg on main. He does not lean back against his stance anywhere in the circle. The step takes carry the
  torso as it is in the guard. The critics' "leans back, chin up" is the fixed front camera seeing him turn away as he faces
  the circle's point, so no line to name.

## Steps 3-4 - MAIN v walk6 on the same tool, scored blind
The coin is in docs/walk7/key.txt (Math.random 0.5+ -> X = walk6). The briefs are docs/walk7/critic_brief*_X|Y.md: the film
times of each set, nothing about order, branch or before/after. Each review had a fresh claude (tools/video_critic_frames.py),
one frame folder each, and no fun score. Each review ends with its list to 10/10 (critic_<set>_<film>.r1.md).

| film / axis | X | Y | Z | V |
| --- | --- | --- | --- | --- |
| side 6 fps: feet / weight / stance kept / joins | 8 / 7 / 6 / 6 | 8 / 7 / 8 / 6 | 8 / 7 / 7 / 7 | 8 / 7 / 7 / 7 |
| front 6 fps: feet / weight / stance kept / joins | 7 / 7 / 7 / 5 | 8 / 7 / 7 / 4 | 7 / 6 / 6 / 7 | 8 / 8 / 8 / 7 |
| dense 1 (in 2, stop, out 2): stop / joins / weight | 7 / 8 / 6 | 5 / 6 / 6 | 5 / 5 / 6 | 7 / 6 / 6 |
| dense 2 (stand, left, stop, right): stop / joins / weight | 7 / 8 / 5 | 6 / 7 / 3 | 7 / 6 / 7 | 8 / 7 / 6 |
| **sum (14 axes)** | **94** | **88** | **91** | **100** |

**Key:** X = walk6 (st_*_f, st_wait_f, walk6's FreeBoxer). Y = MAIN (st_*_d, st_wait_d, main's FreeBoxer). Z = WALK7 round 1.
V = WALK7 round 2 (st_*_g as pushed). Z and V got their own fresh critics, with the same briefs and set letters only.

**Axes apart by 2 or more, X v Y, with the critic's sentence:**
- **Side, stance kept (X 6 v Y 8).** X: "the stance gets shorter on in-steps and longer again on out-steps ... 35 px at 00:00.17
  -> 21 px at 00:03.17 ... the rear foot is not following the same distance". The ruler reads the stance identical in the game
  (stance_start == stance_end). The critic measures rear toe to lead heel, which changes when a foot turns.
- **Dense 1, the stop (X 7 v Y 5).** Y: "two stretches of about 0.33 s each where head, hips, knees, gloves and feet don't visibly
  change". Y's wait is main's st_wait_d, whose hips do not sway.
- **Dense 1, joins (X 8 v Y 6).** Y: "it lands into nothing ... the motion just stops at 00:15.13 and the first frozen stretch
  begins".
- **Dense 2, weight (X 5 v Y 3).** Y: "Nothing moves onto the rear foot first ... The body only starts travelling at 00:28.53,
  and it travels toward the foot in the air".

**RESULT A:** on the same tool, walk6 beats MAIN on the sum (94 v 88) and on every dense axis but one tie (dense 1 weight 6 = 6).
It loses side stance kept by 2 and front feet by 1, and ties the rest. Not "every axis": walk6 trades the side stance for life at
the stop and the joins.

## Step 5 - the one real fix: the hips arrive WITH the trailing plant (st_*_g, ops/Tools/cascadeur/walk7)
**curves.py** (walk6's curves exec'd, three things replaced):
- the travel's speed per frame (TRAVEL_V): a slow rise while the first foot is up, the top as the trailing foot leaves, then
  about x0.7 a frame down to the plant on frame 17;
- the small cross back (in / left) eases out on the same shape;
- the big one (out / right) returns on a smootherstep. The cross is 10..13.5 and CX is 6.2.

author_step.py is walk6's. The takes were re-keyed on guard_g.casc in hidden Cascadeur and baked with tools/walk4_bake.gd
(first_pose_err 0.0396 deg each). There are foot_db rows, and FreeKeys -> st_*_g.

**The drop bar's definition:** the hips' ground speed, take frames 7..17 (first lift to the trailing plant). A drop counts when
the frame before moved 4 mm or more. A frame where the hips TURN (the next move points back: the load onto the standing foot,
then the travel the other way in a side step) is a change of direction, not a stop.

| bar (measured in the GAME, tools/walk7_trace.gd -- tool=game steps) | walk6 st_*_f | WALK7 st_*_g |
| --- | --- | --- |
| hips speed never drops more than half in one frame inside a step | 0.34 FAIL (st_l_f 14:29 15:10 16:4) | **0.51** |
| torso (chest) per frame, take frames 1..7, <= 12 mm | 9.9 | **9.9** |
| step time <= 0.60 s (foot_db move_s[1]: the chain cut) | 0.600 | **0.600** |
| weight never on a lifted foot (curves.py table, <= 0.5) | 0.498 | **0.500** |
| every WALK6 bar (the regression tests below) | pass | **pass** |

- **Round 1 (set Z).** A 1.2 cm absorb with its BOTTOM on the plant frame. The blind critics: "the torso slows by 7, 5, 3 and 1
  px a still ... then stops dead for 5 stills before the idle starts"; "no knee give or settle after the rear foot plants".
  The ease-out showed, but nothing moved after the plant.
- **Round 2 (set V, pushed).** The absorb STARTS on the plant frame and comes back up into the bounce: WALK6's tail, 2.0 cm,
  bottom 3 frames after the plant. That is the tail the same blind round had scored joins 8 in X. It goes over the brief's
  1.2 cm because round 1's 1.2 read as dead.
- The hips' speed into the plant, in the game: `HIPS st_in_g ... 13:50 14:27 15:20 16:16 17:11`. WALK6 had `13:46 14:27 15:10 16:2`.

## Step 6 - the bar
PASS needs both: V scores no axis under MAIN's on the blind films, and 7 or more on every dense axis.
- **Under main:** side stance kept, 7 v 8. Every other axis is equal or above main's: front 8/8/8/7 v 8/7/7/4, dense 1 7/6/6 v
  5/6/6, dense 2 8/7/6 v 6/7/3.
- **Under 7 on a dense axis:** dense 1 joins 6 and weight 6, dense 2 weight 6.
- **The best set** by the sum is V: 100, against walk6 94, main 88 and round 1 91.

What the V critics still see, for the next round (critic_V_*.r1.md):
1. **"00:16.90 -> 00:16.93: a pop ... the whole upper body jumps about 10 px toward the rear foot"** (dense 1). This is the
   first ball's lift out of the stop into the step out, take frames 6..8. They are the same frames in walk6, Z and V (the load
   is WALK6's, unchanged here). Only the Z and V critics named it; X's scored joins 8.
2. **The weight before the step left (lead foot first)** (dense 2, 6): "before the lead foot lifts, the weight should go over the
   rear foot". WALK6's load is 4.2 cm and was kept. The front camera reads it as small, as WALK6 found.
3. **"No landing" into the stop in dense 1** (in, in, stop): the second in-step chains, so the take is cut at frame 18. The
   absorb has started (3 mm) but its bottom is cut off. A stop after a chained step lands in the wait take, not in the step's
   tail.

## Files
- tools/walk7_trace.gd (233 lines), tools/walk7_film.gd (175)
- ops/Tools/cascadeur/walk7/: curves.py, author_step.py, foot_db_add.py, film.py (the blind films / strips / pair film)
- assets/anim/baked/steps/st_{in,out,l,r}_g.res; assets/data/foot_db.json (4 rows); scripts/freeplay/FreeKeys.gd (take names)
- docs/walk7/:
  - key.txt; the critic briefs and the 16 reviews
  - walk7_{X,Y,V}_{side,front}.mp4 and walk7_{X,Y,Z,V}_dense_{stop,lr}_legs.jpg (Z's films stay in E:/FightCamp/wt_tmp/WALK7/blind)
  - **walk7_main_v_new_side.mp4**: MAIN v the new set, fixed side camera, in x4 / in 2-stop-out 2 / stand-left-stop-right, 13.6 s
  - the traces (trace_walk6_*.txt), hips_game_g*.txt and curves_table.txt

RESULT: tools/walk7_trace.gd (walk6, walk5_film's cut) -> MOVE film=107 root=101.7mm cause=FILM TOOL (Ruler.place + wait at the segment change)
RESULT: tools/walk7_trace.gd (walk6, walk7_film) -> TRACE film_tool_moves_on_filmed=0 places_on_shown=0
RESULT: tools/walk7_trace.gd tool=game -> FOOTSUM L=8.5 R=8.1 worst_frame=2.09 (= the film's)
RESULT: tools/walk7_film.gd circle -> LEANSUM back_vs_stand=0.1 deg (walk6), 0.0 (main): no lean back in the body
RESULT A: blind, same tool: walk6 (X) 94 v MAIN (Y) 88; walk6 wins every dense axis but one tie, loses side stance 6 v 8
RESULT: tools/walk7_trace.gd tool=game steps -> HIPSSUM worst_drop=0.51 (bar >= 0.5; walk6 0.34) torso_max_mm=9.9 (bar <= 12)
RESULT: tests/walk_chain_foot_test.gd -> WALKCHAIN failures=0 (cut_slide_mm 0.39, held 0, wait_sway 2.43, wait_feet 4.82, drift 0.24)
RESULT: tests/walk_stop_test.gd -> WALKSTOP failures=0
RESULT: tests/walk_knee_test.gd -> WALKKNEE failures=0
RESULT: tests/walk_ruler_test.gd -> WALKRULER failures=0
RESULT: tests/freeplay_test.gd -> FREEPLAY failures=0
RESULT: tests/ring_steps_test.gd -> RINGSTEPS failures=0
RESULT: tests/freeplay_frame_order_test.gd -> FRAMEORDER failures=0
RESULT: tools/walk4_guard.gd -> WALK4_GUARD failures=0
(The walk tests were run with --fixed-fps 30, as WALK6 ran them. Without it, frame_order, walk_stop, walk_chain_foot and
freeplay fail on the frame clock, on any set.)
RESULT: blind critics V (pushed set): side 8/7/7/7, front 8/8/8/7, dense 1 7/6/6, dense 2 8/7/6 = 100 (main 88, walk6 94)

WALK7 FAILED: bar - the best set (V, st_*_g) is under MAIN on side stance kept (7 v 8) and under 7 on three dense axes
(dense 1 joins 6, weight 6; dense 2 weight 6), after two rounds of step 5. It still beats MAIN by 12 and walk6 by 6 on the blind sum.
