# LIVEGUARD2 - the waiting men use their HANDS: reach, drop, shake out, balance - not a guard held all the time (S601; a proof on film, nothing installed)

Kind: animation proof (loops rendered and filmed; no rule changes, nothing installed).
Model: claude-opus-5-5.
Discipline: boxing animation - a 2D picture pipeline rendered from our 3D rig.
Why (METHOD, quote it in the result): EVERY ANIMATION TASK IS MEASURED AGAINST REAL FILM (docs/REFHIT1_RESULT.md, tools/refhit_*.py).
Owner (5 Dec, Q-S294-400, asked whether LIVEGUARD1's loops are alive enough): "More movement first". On the film, at 5.6 s:
"try to make the them do more random things with their hands instead of having them on the guard all the time this make them
look like robots , they need move of the hands sto balnce themself etc".
RERENDER1 (ops/research/TASK_RERENDER1.md) waits for this round: its loops come from here.

## Decided by Claude (say so in the result)
1. MEASURE REAL FILM FIRST: on the reference fights REFHIT1 used, for 60+ seconds of two men WAITING at range, measure per man
   how much of the time each glove is OFF the guard (below the chin line or more than a head width from the face), how often a
   hand moves (events a 10 s), and name the kinds seen (a pawing lead hand, a dropped rear hand, a shake-out, a glove tap, a
   shoulder roll, arms out for balance after a step). These numbers are the bars; without them nothing is rendered.
2. THE TAKES: LIVEGUARD1 REJECTED `pro_idle_fidget_v4` / `v5` as "arm-wide fidgets (gloves 0.7 m)" - that is close to what he
   asks for now. Re-open them and every other idle / fidget / feint / pawing take we own (tools/liveguard_loops.gd probe=1 lists
   25) and cut HAND EVENTS from them: short one-off moves (0.4-1.2 s) that start and end on a loop frame, at least 6 kinds a man.
3. NOT A LAYER ON THE PICTURES: whole takes rendered, as LIVEGUARD1 (THINKLIFE1-4's layers over one held picture is the method
   that failed). The page / .exe only CHOOSES which loop or event plays next - by a seeded draw with no repeat twice in a row, an
   event about every 2-4 s per man (set it from item 1's film number), never both men the same event at once.
4. GUARD STILL READS: a man whose turn it is to be hit soon is not shown with both hands down - events are only drawn while the
   exchange is being picked, and each ends on a loop frame so a punch run can start from it (join <= 15 px, tools/liveguard_join.py).
5. GATES per loop and event: boots held (slide <= 12 mm), no crossed legs, nobody turns over 15 deg or shows his back, hips drop
   <= 8 cm, seam <= 3 px, ground_lock dry.
6. THE FILM: fixed side camera, ONE tool, 20 s: LIVEGUARD1's loops, then the new mix, the same men and range. Go through it as
   frames. STOP there: print LIVEGUARD2 FILM READY. Claude opens the sheets and sends the film to the owner.
7. ONE FILMER: you render or film the fight screen alone; one Godot job at a time through ops/Tools/godot_slot.py, windowed only
   on the hidden desktop, watchdog GREEN first. Nothing opens on the monitors.

## OWNED FILES
tools/liveguard_*.gd|py (extend), tools/liveguard2_*.gd|py (new), tools/refhit_*.py (read; a new refhit_hands.py is yours),
docs/LIVEGUARD2_RESULT.md, docs/liveguard2/ (contact sheets under 300 KB each), ops/previews/s601_liveguard2/ (not in git).
Worktree: E:/FightCamp/wt/walk2b (seeded), branch `liveguard2` off origin/main. NOT yours: proto/twohands, assets/fight4,
scripts/, tests/ - nothing is installed this round.

## Test command
TESTS="fight4_screen_test file_limits_test" JOBS=2 sh tools/run_tests.sh

## Contract
- OWNS: docs/LIVEGUARD2_RESULT.md, tools/liveguard2_events.gd, tools/refhit_hands.py
- RED_TEST: tools/liveguard2_events.gd (red on main: LIVEGUARD1's loops keep both gloves on the guard for the whole loop)
- REGRESSION: tests/fight4_screen_test.gd, tests/file_limits_test.gd
- VISUAL: every event's contact sheet and the film's frames opened by you at full size, each beside a real-film frame of the
  same kind of hand move; a man who shows his back, crosses his legs or sinks = that event is rejected

## Feedback loops
None: pictures. The draw that picks the next event reads no rule and changes none.

## Prior research
python ops/Tools/prior_research.py guard loop idle hands fidget (run it). Followed: docs/LIVEGUARD1_RESULT.md (the loops, the
rejected takes, phase B), docs/REFHIT1_RESULT.md (the film ruler), THINKLIFE1-4 (layers failed), R121_UNDISPUTED_ANIMATION.md
(idle is the biggest clip family; several loops, not one pose), memory: real film is the ruler (S600), motion not from stills
(S600), blind same-tool films (S600), one filmer per screen (S596).
## What would a human do?
An animator watches two boxers waiting and lists what the hands do: the lead hand paws and measures, the rear hand drops and
comes back, they shake an arm out, touch gloves to the face, spread the arms a little after a step. He animates those as
separate small actions and lets the game pick them at random over the breathing loop.
## Prefab check
tools/liveguard_loops.gd (probe, LoopBlend, PlantBoth), tools/liveguard_join.py, tools/ground_lock.py, the MoCap Online Punch
Pro idles and fidgets and the Mixamo boxing idles already on our boxer, tools/movepunch_film.py for the side-camera film.

## Acceptance
The film numbers of item 1; a table of every event (take, window, gates, glove-off-guard share); the mix's measured share of
time a glove is off the guard inside the film's range; sheets and the 20 s film; STOP at LIVEGUARD2 FILM READY. `RESULT:` lines.
Print LIVEGUARD2 FILM READY or LIVEGUARD2 FAILED: <gate>.
