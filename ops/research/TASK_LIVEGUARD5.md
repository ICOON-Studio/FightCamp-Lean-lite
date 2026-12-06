# LIVEGUARD5 - the waiting men, round 3: still stiff - the head, the breath, the feet that never step (S602; a proof on film)

Kind: animation proof (takes re-keyed / re-cut, rendered, filmed; nothing installed).
Model: claude-opus-5-5. Discipline: boxing animation, the 2D picture pipeline from our 3D rig.
Worktree: E:/FightCamp/wt/walk2b, a NEW branch `liveguard5` off origin/main (LIVEGUARD4 is merged).

## Why (his words, verbatim)
Q-S294-410 on round 1: "Better, add steps" + "you need to add more leaning of the body , hoping while moving, hands slighting
dropingduring fake and slips not still like robot". Q-S294-412 on round 2 (LIVEGUARD4's film): **"Better, still stiff"**.

## What is still outside the real fight (docs/LIVEGUARD3_RESULT.md + docs/LIVEGUARD4_RESULT.md, the same reader)
1. FEET THAT NEVER STEP: real men waiting at range take ~9-11 small steps a 10 s (stance width changes 15-53 cm in 2 s); ours shift
   weight but never lift a foot (12-17 cm). His "add steps" (round 1) is still not done. This is the biggest open gap.
2. HEAD: travel a 10 s 136 / 159 cm v real 164-386 (RED both men).
3. BREATH / CHEST: rise in 2 s 3.0 / 6.7 cm v 4.3-10.1 (red's RED).
4. WEIGHT SHIFT and the 1 s REPEAT still RED.
5. Slip rear glove drop 10.5 v 11.6-25.7 cm (just short).

## Prior research (read first)
docs/LIVEGUARD3_RESULT.md, docs/LIVEGUARD4_RESULT.md (its tools: liveguard4_rekey.gd, _measure.py, _film.py), docs/RINGMOVE1_RESULT.md
(THE TRAP for steps: the only turn is a spin about the root that drags planted feet 30-120 mm; the smaller body slides - a waiting
step must be a real step take, both feet lifting in turn, NOT a root slide), docs/REFHIT1_RESULT.md, memory
feedback_blind_same_tool_films_s600, feedback_motion_not_from_stills_s600. METHOD (S596): fixed in the TAKES, never a layer.

## The task
1. Steps in the wait: cut small in-place steps (lead foot out-and-back, a half step in, a half step out, a shuffle) from the step
   takes we own (st_in_m / st_out_m, st_bounce, the Animo pack), as events the chain can play like LIVEGUARD2's hand events -
   ~1 a second per man, joins <= 15 px, boots PLANTED between steps (ground_lock), never a root slide. Measure stance change and
   steps a 10 s on the reader.
2. Head and breath: more head travel (the head rides the bounce and the steps; a small slip-like dip now and then) and a chest rise
   in the takes, both into the real range.
3. Slip glove drop to the real range.
4. FILM: before (LIVEGUARD4) | after | real, one tool, 20-30 s; go through it at 6 a second yourself (no slide, no pop, boots held
   between steps, nobody shows his back). A BLIND critic on the stick sheets if any critic seat works (LIVEGUARD3 found none:
   say so again if not). Send nothing to him.

## Contract
OWNS: tools/liveguard5_*.py, tools/liveguard5_*.gd, docs/LIVEGUARD5_RESULT.md, docs/liveguard5/**, ops/Tools/cascadeur/liveguard5/**, ops/previews/s602_liveguard5/**
RED_TEST: `LG5 RED` lines from the reader on LIVEGUARD4's takes (steps a 10 s, stance change, head travel, chest); none on the real film's halves.
REGRESSION: tools/liveguard_join.py (joins <= 15 px), tools/ground_lock.py --dry (boots <= 12 mm), LIVEGUARD4's in-range measures stay in range.
VISUAL: before | after | real on one fixed camera, frames gone through by you; his eye closes it.

## Rules
Nothing opens on his monitors: windowed Godot only on the hidden desktop, ONE windowed render at a time (LIVEGUARD4 broke this once:
wait for a render to finish before the next). Godot jobs through ops/Tools/godot_slot.py; watchdog before each (RED = stop). No
script over 500 lines. Commit by pathspec after each step and push; never merge.

## End
RESULT lines, the table (real v round 2 v round 3), the film path, and `LIVEGUARD5 DONE` or `LIVEGUARD5 FAILED: <reason>`.
