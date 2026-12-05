# RINGMOVE1 - two men moving on the ring between exchanges, in 3D, filmed: does it slide? (S601; a film proof, nothing installed)

Kind: animation film proof in the .exe's 3D (no rule changes, nothing wired into the fight).
Model: claude-opus-5-5.
Discipline: boxing locomotion animation and camera.
Owner (5 Dec, late): "could this be a realtime fight with fighters diecding the distance on their own when something happens game
pauses and players play their turn"; asked "Should I reopen the parked real-time fight in this paused form, starting with that
movement film?": "Yes, film first". Also: "maybe movement card onbce or 2 per round with \"press forwrd\" for example etc to give
player a bit control on how the fighter moves"; cameras: "a few set angles , we will need the space to reflect where the action
is actually played". Scope: ops/research/RINGCLICK_SCOPE_S601.md.
Why (METHOD, quote it in the result): THE REAL-TIME MIX WAS PARKED FOR SLIDING ("why the fight looks so bad, there is so much
sliding"): its motion was made from the card fight's still pictures. MOTION IS NOT MADE FROM STILLS. THE TAKE IS THE FIX, THE
GAME MUST PLAY THE TAKE, AND THE FILM MUST SHOW THE GAME (WALK7). EVERY ANIMATION TASK IS MEASURED AGAINST REAL FILM (REFHIT1).
This round only answers one question with a film: with the walking takes we own today, do two men moving between exchanges
hold up? If not, the fight stays turn by turn and we say so.

## Decided by Claude (say so in the result)
1. NO NEW FIX LAYER in scripts/fight3d or scripts/freeplay (CLAUDE.md rule 8). The film plays the game's own walking: FREE
   PLAY's mover and takes (scripts/freeplay/FreeBoxer.gd, FreeKeys.gd: the st_*_g takes of WALK7) on TWO boxers (MHRig,
   mh_boxer_01 / 03) in the fight's ring, driven by a small script of intents written in tools/ only.
2. THE SCRIPT (40 s, seeded, one take of it per standing order):
   - "press forward": A walks B down, B gives ground and circles off the ropes;
   - "stay long": A keeps 1.6-1.9 m, steps back when B steps in, steps in when B leaves;
   - "circle away": A moves to his lead side around B, B turns to face and cuts him off;
   - "hold": both wait in guard with LIVEGUARD2's hand events (docs/LIVEGUARD2_RESULT.md), small adjustments only.
   Each man keeps facing the other (a turn is steps, never a spin on the spot). Distance changes come only from steps the take
   contains: a root that moves while both balls are planted is a SLIDE.
3. MEASURE (tools/ground_lock.py and walk7's foot numbers on BOTH men, every frame): planted-ball slide per step (bar 12 mm,
   report the worst and the share of steps over it), steps that cross the legs, turns over 15 deg in one step, the distance
   between the men against the order's target, moments the two bodies overlap, and the share of time a man is not facing him.
   Real-film ruler: on REFHIT1's reference fights measure 60 s of two men between exchanges: steps a 10 s, step length in head
   widths, how often they are both still. Our film beside those numbers.
4. THREE CAMERAS, the same 40 s from each, no cuts inside a take: broadcast side (the fight's), over A's shoulder, top-down
   (GROUNDVIEW1's). Both men whole in frame, head to feet, in the side and top views. No text or marks near the men.
5. THE FILM: one tool (extend tools/walk7_film.gd or movepunch_film.py - say which), go through each as contact sheets at full
   size. A blind note per take: where the eye catches a slide, a pop, a moonwalk. STOP there: print RINGMOVE1 FILM READY.
6. One filmer: you are the only job filming the 3D ring. One Godot job at a time through ops/Tools/godot_slot.py, windowed only
   on the hidden desktop, watchdog not RED first. Nothing opens on the monitors: pictures with the file tool only.

## OWNED FILES
tools/ringmove1_script.gd, tools/ringmove1_film.gd, tools/ringmove1_measure.py, tools/refhit_between.py (the real-film
measure), docs/RINGMOVE1_RESULT.md, docs/ringmove1/ (contact sheets under 300 KB each), ops/previews/s601_ringmove1/ (films, not
in git). NOT yours: scripts/ (read only), proto/twohands, assets/. Worktree: E:/FightCamp/wt/walk2b (seeded), branch
`ringmove1` off origin/main.

## Test command
TESTS="walk_chain_foot_test file_limits_test" JOBS=2 sh tools/run_tests.sh

## Contract
- OWNS: docs/RINGMOVE1_RESULT.md, tools/ringmove1_script.gd, tools/ringmove1_film.gd
- RED_TEST: tools/ringmove1_script.gd (red on main: no script moves two boxers on the ring by standing orders)
- REGRESSION: tests/walk_chain_foot_test.gd, tests/file_limits_test.gd
- VISUAL: the contact sheets of every take from the three cameras, opened by you at full size; both men whole in frame; every
  slide, pop or crossed step you see is listed with its time

## Feedback loops
None in the game: nothing is wired. In the script: A follows B and B follows A - cap each man's speed at the takes' own step
rate and give B a 0.3 s reaction delay so they do not chase each other in a circle forever. One-rep trial first: 10 s of
"press forward" from the side camera, opened as a sheet, before anything else is filmed.

## Prior research
python ops/Tools/prior_research.py walk step footwork slide film (run it). Followed: docs/WALK7_RESULT.md (the takes, the film
tool, the foot numbers), docs/RTMIX1_RESULT.md .. RTMIX5_RESULT.md (the parked mix and why), J18_THE_OTHER_SEVENTY_PERCENT.md
(locomotion is most of a fight's screen time), R124_HUNDREDS_OF_CLIPS.md (a man cannot walk and punch at once without masked
layers - out of scope here), research/topics/footwork.md, memory: motion not from stills (S600), blind same-tool films (S600),
real film is the ruler (S600), one filmer per screen (S596).
## What would a human do?
An animation lead who doubts the locomotion films two characters shadowing each other with no punches before building any
combat on top: if the feet do not hold in that film, nothing built on it will.
## Prefab check
FREE PLAY's mover and WALK7's takes, tools/walk7_film.gd, tools/ground_lock.py, LIVEGUARD2's events, GROUNDVIEW1's top camera,
TheatreDirector's shots, the Mixamo and MoCap Online idles and steps already on our boxer.

## Acceptance
The four takes from three cameras; the measure table beside the real-film numbers; your plain verdict: holds / holds from the
side only / does not hold, and what one more take would have to fix. `RESULT:` lines. Not merged by you.
Print RINGMOVE1 FILM READY or RINGMOVE1 FAILED: <gate>.
