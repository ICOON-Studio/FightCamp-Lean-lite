# PRACTICE1 - the practice room: DIRECT CONTROL like an action game, plus the animation test tools (S603, for S604)

Kind: build (the .exe; a side room next to the game - the card fight and its rules untouched).
Model: claude-opus-5-5. Discipline: 3D control + boxing animation (Godot 4.7.2). Branch `practice1` off main.

## His words
"would it be easy to make a platform where i can move the player and test the animations" -> "would it be possible to have
direct control like in action games" -> **"Yes, brief it"**. Earlier: memory project_practice_mode_tekken_s598 ("like i am
playing single player practice in tekken"). SCOPE (his rulings, quote them): the card fight stays the game's fight ("Keep the
card fight: no real-time action control", Q-390); the real-time mix stays PARKED. This is a PRACTICE / ANIMATION ROOM beside the
game (TITLE > FREE PLAY grows into it), not a new fight mode.

## What exists (read first)
- TITLE > FREE PLAY (FREEPLAY1, scripts/freeplay/*.gd, docs/FREEPLAY1_RESULT.md): one boxer, a heavy bag, WASD relative to the
  bag, SHIFT quick step, J/K/U/I/O/L punches, S+punch to the body, SPACE guard, pad support, a key card, a film script.
  Its own weak points (the result page): the jab 0.50 s from key to contact (real 0.2-0.3 s), the guard lifts both gloves late.
- RINGMOVE1 (docs/RINGMOVE1_RESULT.md): moving between takes SLIDES on the smaller body (median 11.5 mm, worst 62 mm at a
  reversal; bar 12 mm a step) - the take's hip path played in metres on every body. THIS is the risk to beat.
- Motion we own: ActorCore (E:/FightCamp/packs/actorcore, tools/actorcore_bake.gd; docs/ACTORCORE1_RESULT.md: Footwork Move 02
  steps like real men; Large Step / Head Sway dodges; Jab L, Straight Punch R, Right Ducking; kicks), the Animo pack, our step takes,
  LIVEGUARD5/6's waiting takes, the new overhand (Cartwheel, E:/FightCamp/packs/cartwheel/wcb2/oh), the hit reactions.

## The task
A. DIRECT CONTROL (action-game feel; measure each against a number, say which):
   1. Movement: 8-direction steps blended (forward, back, side, diagonal), a pivot / circle, quick step in and out - feet
      PLANTED, no slide (RINGMOVE1's bar: <= 12 mm a step on BOTH bodies; scale the hip path by the body, its named cause).
   2. Punches: the key starts the punch at once (jab key-to-contact <= 0.30 s), a second press inside a window chains the next
      punch (a combo), guard / slip / duck / pull back on keys; a punch cannot be cancelled by movement mid-swing.
   3. A DUMMY opponent (our second man), standing or slowly moving, who REACTS: covers, gets hit (head / body reactions), rocks
      back; a switch to make him throw a slow jab so you can practise a slip.
   4. A follow camera you can turn (mouse / right stick), plus the game's own ring camera on a key.
B. THE ANIMATION TOOLS (his first ask, in the same room, a panel on a key):
   pick ANY take (the game's clips, the picture runs' source takes, ActorCore, Cartwheel lifts), play / pause / loop, speed
   0.1x-1x, step frame by frame, show the take's name and frame; play it on the boxer AND on the dummy.
C. A film for him (fixed side camera + the follow camera): moving, a 3-punch combo on the dummy, a slip of the dummy's jab, the
   overhand; then his playtest.

## Contract
- OWNS: scripts/freeplay/**, scenes/freeplay/**, tests/practice1_test.gd, docs/PRACTICE1_RESULT.md, docs/practice1/**
- RED_TEST: tests/practice1_test.gd - a scripted 8-direction walk on BOTH bodies reads slide > 12 mm a step on main's FREE PLAY, and the jab key-to-contact > 0.30 s
- REGRESSION: `TESTS="freeplay_test credits_test golden_path_test" JOBS=2 sh tools/run_tests.sh`
- VISUAL: the film above, opened by you (no slide, the dummy reacts, the camera follows), and his playtest

## Feedback loops
None in the rules (no rules read; a sandbox, no save). Input: a held key repeats - cap the punch queue at one buffered press.

## Prior research
`python ops/Tools/prior_research.py free play practice control slide footwork`: FREEPLAY1, RINGMOVE1, ACTORCORE1, LIVEGUARD3-5,
memory feedback_motion_not_from_stills_s600 (film anything that moves), feedback_blind_same_tool_films_s600.
## What would a human do?
Play Tekken's practice mode for ten minutes, note what makes it feel instant (input buffer, short startups, the dummy settings),
then make our room feel the same with our takes.
## Prefab check
Godot's AnimationTree (BlendSpace2D for 8-way steps, a StateMachine for punches) - skill godot-animation-tree-mastery; the
ActorCore footwork takes; no paid asset needed.

## Rules
Godot headless for tests; windowed only on the hidden desktop through ops/Tools/godot_slot.py, one windowed render at a time,
the watchdog before each (RED = wait); nothing opens on the monitors; under 500 lines a script. Commit by pathspec after each
step, push the branch; never merge. End with docs/PRACTICE1_RESULT.md and PRACTICE1 DONE or PRACTICE1 FAILED: reason.
