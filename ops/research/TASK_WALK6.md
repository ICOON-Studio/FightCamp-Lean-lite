# WALK6 - walking, round 6: the game must PLAY the take (the standing weight shift, the foot at the chain cut) (S600)

Kind: one measurement, two small FREE PLAY player fixes, then the takes. Godot + Cascadeur.
Model: claude-opus-5-5.
Discipline: boxing footwork (FREE PLAY's walk; the practice room waits on it).
Owner S599: "Fix the stop first". Owner S598: "i still have not seen a good simple walking animation from you are you sure we are
ready for that ?"

## METHOD (quote in the result)
THE TAKE IS THE FIX - AND THE GAME MUST PLAY THE TAKE. WALK5 (branch walk5, docs/WALK5_RESULT.md there; read it and
ops/research/TASK_WALK5.md whole first) fixed the pop and the statue in the takes and still failed its critics (dense stop 6 / 5 / 5,
weight 5-6 everywhere) because the PLAYER removes or bends what the take authored: (1) FightClips.hold_root_xz holds a wait take's
hips, so the weight can never move from foot to foot while he stands; (2) in the chained run the step-out lead foot slides flat
and pops 7 px in one picture though the take lifts it. Where FREE PLAY alters a take, fix the player so the take shows AS
AUTHORED - measured first, per foot. Still NO correction layer, timer, offset or smoothing added in scripts/fight3d or
scripts/freeplay: a fix here REMOVES an alteration or plays a track the take already has.

## Start from
Branch walk6 made off origin/walk5 in the worktree E:/FightCamp/wt/walk2b (WALK5 is NOT merged to main: its 6 fps scores fell
while its dense scores rose; this round carries it). Cascadeur work files E:/FightCamp/wt_tmp/WALK2B.

## Do, in this order
1. MEASURE THE FOOT AT THE CHAIN CUT (no code touched yet): tools/walk6_foot.gd - each foot's ball and heel world position and
   height, every frame, over WALK5's dense window 1 ("2 steps in, the stop, 2 steps out"), in five runs: the game; JoinSmoother
   off; FloorStand off; RootPath off; the take alone. Print the frame, the layer and the numbers where the lead foot is flat
   while the take has it lifted, and the one-frame jump. tests/walk_chain_foot_test.gd goes RED on walk5 on that number.
2. FIX WHAT STEP 1 NAMES by removing the alteration (examples, not orders: FloorStand lowering the hips while one foot stands
   alone; the root path or the foot plant applied one frame late at the chain cut). The test goes green; the other four runs
   move by less than 2 mm.
3. A WAIT TAKE KEEPS ITS HIPS: for kind "wait", FREE PLAY plays the take's own hip path (ROOT_PATH_META) the way it does for a
   step, so the authored 2-3 cm side sway shows with both feet planted. Bars: the wait's hips 2-3 cm side to side at half the
   bounce rate; each planted foot moves under 5 mm over a 3 s wait (tools/walk6_foot.gd); no drift after 10 loops (< 5 mm).
   If the baked wait take's feet slide with its own hips, re-author the wait in Cascadeur with the feet pinned (IK) and re-bake.
4. THE WEIGHT BEFORE THE STEP (takes, Cascadeur): the hips cross 3-5 cm over 4-6 frames onto the foot that stays, the loaded
   knee bends deeper as they arrive, and the weight is never on a foot that is off the floor (print the hips' ground point v the
   planted foot for every frame of each step). Give the second foot its 6 frames back (WALK5 "For Claude" 4) if the leg-snap
   count stays over WALK4's 5-12.
5. FILM AND CRITICS exactly as TASK_WALK5.md steps 5-6 (the same four films, the same briefs copied to docs/walk6/, fresh
   critics, one frame folder per critic, no fun score, each ends with the list to 10): bar 7 on every axis of both dense
   windows AND no 6 fps axis under WALK4's (side 8 / 8 / 7 / 8, front 8 / 7 / 8 / 8). Three rounds at most.

## Feedback loops
- The wait's hip path played -> the character root moves every loop -> drift builds over minutes: cap = the path returns to
  zero at the loop point, drift bar < 5 mm after 10 loops, printed.
- A bigger weight cross -> faster hips -> the torso bar (12 mm a frame) and walk_knee_test fail -> slower cross -> the step
  takes longer than 0.60 s: all three are read together after every take change.
- Removing an alteration at the chain cut -> another layer that leaned on it shows a new pop: re-run WALK5's tools/walk5_pop.gd
  five-run table after step 2 and step 3; no number in it may get worse by more than 2 mm.
One trial first: step 1's measurement on ONE step-out before the full window.

## OWNED FILES
scripts/freeplay/ (ONLY the lines steps 2-3 name, each change under 30 lines, said in the result), scripts/freeplay/FreeKeys.gd
(take names), assets/anim/baked/steps/st_*_f.res + st_wait_f.res, assets/data/foot_db.json (those rows),
ops/Tools/cascadeur/walk6/ (new), tools/walk6_*.gd (new, under 300 lines each), tests/walk_chain_foot_test.gd (new),
docs/walk6/, docs/WALK6_RESULT.md. NOT scripts/fight3d, NOT scripts/ui/fight4. Commit by pathspec, push branch walk6, do NOT
merge to main (Claude opens the sheets and films and merges).

## Test command
python ops/Tools/godot_slot.py run --who WALK6 -- <godot> --headless --audio-driver Dummy --path . --script res://tests/walk_chain_foot_test.gd

## Contract
- OWNS: tests/walk_chain_foot_test.gd, docs/WALK6_RESULT.md
- RED_TEST: tests/walk_chain_foot_test.gd (red on walk5)
- REGRESSION: tests/walk_stop_test.gd, tests/walk_knee_test.gd, tests/walk_ruler_test.gd, tests/freeplay_test.gd, tests/ring_steps_test.gd, tests/freeplay_frame_order_test.gd
- VISUAL: docs/walk6/ (the four films, the sheet, both dense strips at a size where a foot can be seen: crop to the legs for a second strip)

## Prior research
Followed: docs/WALK5_RESULT.md on branch walk5 ("For Claude" 1-4 are this brief), docs/WALK4_RESULT.md, docs/WALK3_RESULT.md,
THINKLIFE3's METHOD line (waiting fighters are fixed in the takes), GROUNDLOCK1 (docs/GROUNDLOCK1_RESULT.md: a picture-space foot
lock on the card fight - a different player, same idea of planted feet). Run `python ops/Tools/prior_research.py foot plant
root path chain cut weight shift` and name what it adds.

## What would a human do?
A boxer standing in his stance is never square on both feet: his weight rocks from the back foot to the front and back again,
and before he steps he sits onto the foot that stays. An animator who sees his take look right in the tool and wrong in the game
does not key the take harder - he finds what the game does to it.

## Prefab check
WALK5's tools (tools/walk5_pop.gd five-run table, tools/walk5_film.gd, ops/Tools/cascadeur/walk5/ curves.py / author_*.py /
film.py), the ruler's per-foot track (tests/walk_ruler_test.gd), FightClips ROOT_PATH_META, the critic briefs in docs/walk5/.
PC rules: nothing opens on the monitors; windowed Godot only through tools/hidden_desktop.py; Godot jobs through
ops/Tools/godot_slot.py; the watchdog before each heavy job; one filmer at a time on this screen.

## Acceptance
Step 1's table; the red-then-green test; the wait's hips and planted-feet numbers; the weight table; every regression test's
own pass line; the films, sheet and strips; the critic reviews; pushed. `RESULT:` lines. Print WALK6 DONE or WALK6 FAILED: <bar>.
