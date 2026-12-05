# WALK8 - walking, round 8: the three things the blind critics still name (the lift out of a stop, the landing after a chain, the load seen from the front) (S600)

Kind: one measurement per item, then the takes / one player line. Godot + Cascadeur.
Model: claude-opus-5-5.
Discipline: boxing footwork (FREE PLAY's walk; the practice room waits on it).
Owner S598: "i still have not seen a good simple walking animation from you are you sure we are ready for that ?" Owner S599:
"Fix the stop first". His verdict on the round 7 film is open on the board (Q-S294-397): if `python ops/Tools/agent_comms.py
start` or the board shows an answer other than "Yes, keep it" when you begin, STOP and print WALK8 HELD: <his words>.

## METHOD (quote in the result)
THE TAKE IS THE FIX, THE GAME MUST PLAY THE TAKE, THE FILM MUST SHOW THE GAME - AND A SET IS JUDGED BLIND ON ONE TOOL. Rounds 5-7
are on main (039e20f9c): on tools/walk7_film.gd, scored blind, the new set (V, st_*_g + st_wait_f) has 100 of 140 against the
old main's 88; side 8/7/7/7, front 8/8/8/7, dense 1 7/6/6, dense 2 8/7/6. Bar: 7 on every axis. Read docs/WALK7_RESULT.md whole
first ("What the V critics still see" 1-3 are this brief), then docs/WALK6_RESULT.md. NO correction layer, timer, offset or
smoothing in scripts/fight3d or scripts/freeplay: a fix re-keys a take or makes the player play a track a take already has.

## Start from
Branch walk8 off origin/main in the worktree E:/FightCamp/wt/walk2b (`git fetch --no-write-fetch-head origin`, then the branch).
Cascadeur work files E:/FightCamp/wt_tmp/WALK2B. V's blind films and frames: E:/FightCamp/wt_tmp/WALK7/blind.

## Do, in this order (each: measure in the GAME first with tools/walk7_trace.gd / tools/walk6_foot.gd, print the number, then fix)
1. THE LIFT OUT OF A STOP (dense 1, joins 6: "a pop ... the whole upper body jumps about 10 px toward the rear foot" at the first
   ball's lift, take frames 6..8 of the step out). Print chest and hips per frame over frames 0..10 of each step started FROM THE
   WAIT at each of 6 wait phases. Bar: no frame moves the chest more than 1.6 x the frame before it once it moves 4 mm or more
   (a ramp, not a jump); the load still reaches 3.9 cm or more before the lift; torso <= 12 mm a frame.
2. THE LANDING AFTER A CHAINED STEP (dense 1, "no landing" into the stop): a chained step is cut at frame 18, so the 2.0 cm absorb
   has only started when the wait take begins. Find where the absorb's bottom can live so it is seen: in the wait take's first
   frames when it follows a step (a second wait entry take, st_wait_land, chosen by the player the way it chooses a step take:
   that is playing a take, not a layer), or earlier in the step. Measure both in the game; keep the one whose hips trace has no
   speed step over 2 x at the join. Bar: after the last plant the hips keep moving down then up over 4-8 frames (never 0 mm for
   3 frames in a row inside 0.3 s of the plant).
3. THE LOAD BEFORE A SIDE STEP, AS THE FRONT CAMERA SEES IT (dense 2, weight 6: "before the lead foot lifts, the weight should go
   over the rear foot"). The hips cross 4.2 cm; the head only 2.2-5.9. Print head, chest, hips across for the 8 frames before the
   lift of st_l / st_r. Try: the chest and head travel WITH the hips (head across >= 0.8 x hips), the standing knee bends 1.5 cm
   deeper as the weight arrives. Bars: weight never on a lifted foot (<= 0.5), step time <= 0.60 s, walk_knee_test.
4. SIDE STANCE KEPT (side 7 v old main's 8: "the stance gets shorter on in-steps and longer on out-steps"): the ruler says the
   stance is identical before and after. Print rear-toe-to-lead-heel distance per frame through in x4 and out x4 on V and on the
   old set (origin/main~1 has it: st_*_d; or read docs/walk7's Y numbers). If V's distance swings more than the old set's
   DURING the steps, find which foot's turn or timing does it and re-key that; if it does not, say so and change nothing.
5. FILM with tools/walk7_film.gd (the same seed and plan) as set W; four fresh BLIND critics with docs/walk7's briefs copied to
   docs/walk8/ (set letter only), each ends with its list to 10; table W v V (V's scores from docs/WALK7_RESULT.md, and one V
   film re-scored by a fresh critic as the noise check). Two rounds at most.
6. PASS = W has 7 or more on every axis and no axis under V's. A side-by-side film V v W on the fixed side camera, 10-20 s, plain
   labels ("NOW" left, "NEW" right, no task names, no label over another), for the owner.

## Feedback loops
- A softer lift (item 1) -> the load takes longer -> the first foot leaves later -> the step is over 0.60 s or the chain cut
  moves: read step time, the chain-cut slide (walk_chain_foot_test) and item 1's ramp together after every take change.
- An entry take for the wait (item 2) -> one more join -> a new pop at wait_land -> wait: tools/walk5_pop.gd's five-run table
  after the change; no number worse by more than 2 mm; held frames stay 0.
- More head and chest travel (item 3) -> the torso bar (12 mm a frame) and the guard (gloves leave the chin) -> walk4_guard and
  walk_stop_test read after every take change.
- Two critics a film is noisy (+/- 1): a set "beats" another by the sum; an axis apart by 2 or more is printed with its sentence.
One trial first: item 1's measurement on ONE step from ONE wait phase, before anything is keyed.

## OWNED FILES
assets/anim/baked/steps/st_*_h.res + st_wait_*.res (new takes; FreeKeys.gd take names), assets/data/foot_db.json (those rows),
scripts/freeplay/FreeBoxer.gd + FreeKeys.gd (ONLY the lines item 2 needs to choose a wait entry take: under 25 lines, said in
the result), ops/Tools/cascadeur/walk8/ (new), tools/walk8_*.gd (new, under 300 lines each), tests/walk_chain_foot_test.gd
(bars for items 1-2, red first on main), docs/walk8/, docs/WALK8_RESULT.md. NOT scripts/fight3d, NOT scripts/ui/fight4.
NEVER commit frame pictures (films' frame folders stay under E:/FightCamp/wt_tmp/WALK8; check `git status` before each commit).
Commit by pathspec, push branch walk8, do NOT merge to main.

## Test command
python ops/Tools/godot_slot.py run --who WALK8 -- <godot> --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://tests/walk_chain_foot_test.gd

## Contract
- OWNS: docs/WALK8_RESULT.md
- RED_TEST: tests/walk_chain_foot_test.gd (the new lift-ramp and landing bars, red on main)
- REGRESSION: tests/walk_stop_test.gd, tests/walk_knee_test.gd, tests/walk_ruler_test.gd, tests/freeplay_test.gd, tests/ring_steps_test.gd, tests/freeplay_frame_order_test.gd (all at --fixed-fps 30), tools/walk4_guard.gd
- VISUAL: docs/walk8/ (W's four films, the leg-crop strips, the V v W side film)

## Prior research
Followed: docs/WALK7_RESULT.md, docs/WALK6_RESULT.md, docs/WALK5_RESULT.md, S510_ANIM_DIGEST's rule (the same seed and camera for
every set, critics never see our proposal or an earlier score). Run `python ops/Tools/prior_research.py weight transfer landing
absorb step out of stance` and name what it adds.

## What would a human do?
A boxer who has stopped does not jump onto his back foot to step: he is already sitting a little on it. When he lands from two
quick steps his knees give once and he is in his stance. An animator checks each of those in the game's own frames before he
keys anything.

## Prefab check
tools/walk7_trace.gd, tools/walk7_film.gd, tools/walk6_foot.gd, tools/walk5_pop.gd, tools/video_critic_frames.py,
ops/Tools/cascadeur/walk7/ (curves.py, author_step.py, foot_db_add.py, film.py), tools/walk4_bake.gd.
PC rules: nothing opens on the monitors; windowed Godot only through tools/hidden_desktop.py; Godot jobs through
ops/Tools/godot_slot.py; the watchdog before each heavy job (E: has about 21 GB free: AMBER under 20 - delete your own frame
folders under E:/FightCamp/wt_tmp/WALK8 as soon as a film is encoded); one filmer at a time on this screen.

## Acceptance
Each item's measurement before and after; the red-then-green bars; every regression test's own pass line; the blind table W v
V with the noise check; the films and strips; pushed. `RESULT:` lines. Print WALK8 DONE or WALK8 FAILED: <bar>.
