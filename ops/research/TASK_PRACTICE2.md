# TASK PRACTICE2 - the practice room he can actually play: controls, camera and reach as shipped fighting games do (S615)

Kind: build (the practice room only: scripts/freeplay; a sandbox - no rule, no save, no fight-screen change). Model: Opus 5.5,
high. Discipline: Godot 4.7.2 character control and camera on our fight player's takes, game-camera films.

## Why
The owner played the practice room (v0.609.29): "the direct mode is promising but needs work , i still cant control the
fighter normally your controls are totally wrong, chekc how proper 3rd person action fighting games are set up with the camera
and everything ... also the uppercut is impossible to connect it ,it doesn't reach the opponent in the closet distance".
Read whole before anything: ops/research/PRACTICE2_SCOPE_S615.md (the METHOD and what is there today),
docs/PRACTICE2_CONTROLS_STUDY.md (what shipped games do and how sure each line is), docs/practice2/control_card.png (the
card he was shown; his camera pick is board Q-S294-467 - Claude names his answer in the launch prompt; with no answer the
default is camera A and both cameras are built anyway).

## Build - in this order; commit and push after each part
### Part 1 - every punch reaches (the uppercut first)
- MEASURE FIRST: for each punch key (jab, cross, lead hook, rear hook, uppercut, body, overhand; head and body), the
  distances at which it lands on the dummy today, stepping the gap from the closest the room allows to 2 m in 5 cm steps.
  The uppercut's row is the red arm (it lands at no distance). Put the table in the result file.
- THE FIX, as the reference game does it (reach in metres + a step in + a turn, never a slide): a punch first turns him to
  the opponent (about the planted foot, the room's own turn rule) and, if the gap is longer than the take's own landing
  distance, takes the step in that closes it - the fight player's own step takes and the room's existing step-in
  (FreeBoxer / FreeFeet / StepClips; scripts/fight3d/v2 ChoreoGap is the pattern) - up to a LIMIT (start: 0.45 m). Beyond
  the limit the punch is thrown in the air and misses. Too close for a long punch: he throws it where he stands (a
  smothered punch may miss - that is boxing).
- THE CLOSEST DISTANCE two men may stand (FreeTarget.keep_m, the 0.85 m step-in refusal) is set from the measured landing
  distance of the shortest take, so the uppercut and the hooks have a place to land. No take is bent to reach (METHOD
  FIGHTPLAYER2: no correction layer; PunchAim as the fight player arms it is allowed).

### Part 2 - movement relative to the opponent
- Forward closes the gap, back opens it, left / right circle him at a constant gap - whatever the camera shows. HELD = he
  keeps walking (chained step takes, as CAGEWALK1's walk chains them), released = he settles into the wait.
- SHIFT held = the quick steps (the reference game's two gears: flat-footed / loose).
- The keys never change meaning when the camera turns.

### Part 3 - the cameras
- CAMERA A "behind the shoulder": the lens behind and to the side of his fighter (start: 1.9 m back, 0.55 m to the side of
  the rear hand, 1.55 m up, aimed between the two men's chests, fov 55), locked on the opponent: it follows the line
  between the men by itself, eased (no snap, no swing over 120 deg/s), never inside a man or the ropes (RopeFade for what
  is between the lens and the men). The mouse / right stick NUDGES it up to +-25 deg and it settles back in 1.2 s.
- CAMERA B "side-on": today's follow lens, square to the pair, both men in frame, no drag.
- V switches between them at any time (owner, Q-S294-467: "we can t we have both angles for the camera ?" - BOTH, his
  to flip). The room opens on the camera he used last (saved with the room's settings); the first time, on A. The old right-mouse drag is gone (the right mouse
  button is a punch now).

### Part 4 - the keys (one table drives the input map AND the on-screen card)
KEYBOARD + MOUSE: W / S toward / away, A / D circle; LEFT MOUSE = jab, RIGHT MOUSE = cross; E held + a mouse button = hook
with that hand; Q held + a mouse button = uppercut with that hand; CTRL held + any punch = to the body; F = overhand;
SPACE held = guard; SHIFT + A / D = slip left / right, SHIFT + S = pull back, SHIFT + W = duck in (SHIFT alone with a
held direction = quick steps: a TAP of SHIFT + direction is the defence move, a HOLD is the quick walk - say in the result
how you told them apart and how it feels in the film); V camera, T takes panel, H card, F1-F3 dummy, ESC back.
PAD (the reference game's layout): left stick move; X jab, Y cross, A left hook, B right hook, A + X left uppercut,
B + Y right uppercut; LB held = body; RB held = power (RB + Y = overhand); RT guard; LT + left stick = slip / duck / pull
back; right stick nudges the camera; d-pad = dummy switches; START back.
Left-hand takes that do not exist (a rear uppercut only? a left body hook?) are listed as GAPS on the card ("no take
yet"), never faked by mirroring without saying so. The old letter keys (J K U I O L P, Q E C R) are removed.

## Feedback loops
A sandbox: nothing feeds the rules. Control loops: (a) the camera follows the pair and the keys are read from the
opponent's bearing, never the camera's - so a camera turn cannot change what a key does (the loop that made the old
controls drift); (b) a punch's step in shortens the gap -> the next punch needs no step -> capped by the closest-distance
rule; (c) held forward into the closest distance: the walk stops, no jitter (test). One-rep trial before the films: 10 s
of scripted play (walk in, jab, cross, uppercut, circle left, slip) read frame by frame for slides and snaps.

## VISUAL GATE
Red first on main: the uppercut missing at every distance (a contact-frame still); W walking him sideways across the
picture. Then, from the game's own practice camera (1920x1080, hidden desktop, scripts/freeplay/PracticeFilm.gd pattern):
a 25 s film on camera A (walk in, jab - cross - lead hook - uppercut all landing, circle both ways, slip, pull back,
overhand) and the same on camera B, each with a contact sheet (one frame a second), plus stills of each punch at contact.
Both men head to feet in frame on B; on A his fighter from the knees up and the opponent whole. No feet-only stills. Open
every still and sheet yourself. The owner's hands close it.

## Not allowed
Nothing outside the practice room (no fight screen, no rules, no menu). No hand-keyed take, no bent take, no slide to
reach. No new take is fetched or bought. Never `git add -A`, `reset --hard`, `checkout .`, `clean`, a bare stash. Godot only
through `python ops/Tools/godot_slot.py run --who practice2 -- ...`, headless with `--audio-driver Dummy` for tests, windowed
only on the hidden desktop (`python tools/hidden_desktop.py run ...`), one windowed Godot at a time,
`ops\Tools\pc_watchdog.ps1 -Once` before each batch (RED = wait). Never `_console.exe`. Nothing opens on the owner's screens.
No `tools/export.sh`. No script over 500 lines (split FreeBoxer.gd if it grows: it is near the limit).

## Work
Worktree: the FULL one Claude names in the launch prompt (seeded; run one headless Godot import first), branch practice2
from origin/main. Parse check before any test. Read ops/research/GDSCRIPT_TRAPS.md before writing GDScript. Commit by
explicit paths, push the branch, never merge.

## Contract
- OWNS: scripts/freeplay/ (all files), scenes/freeplay/, tests/practice2_test.gd, tests/practice1_test.gd (new keys, rulers kept),
  tests/freeplay_test.gd (new keys, rulers kept), tools/practice2_film.gd, docs/PRACTICE2_RESULT.md,
  docs/practice2/
- RED_TEST: tests/practice2_test.gd -> `PRACTICE2 failures=0`: REACH - every punch key lands on the dummy from its nearest
  and its farthest landing distance and misses beyond the step-in limit (red on main: the uppercut lands at none);
  MOVE - forward held 1 s closes the gap, back opens it, left / right 2 s keep the gap within 0.15 m while the bearing
  turns 30 deg or more, and each holds with the camera turned 90 deg (CONTROL: main's camera-relative keys fail it);
  STOP - held forward at the closest distance: no step, no jitter over 2 cm; CAMERA A - both men in frame 100% of a 60 s
  script, the lens never inside a man or beyond the ropes, no swing over 120 deg/s; CAMERA B - both men head to feet in
  frame; SLIDE - foot slide under the practice1_test bar; KEYS - every row of the key table is on the on-screen card.
- REGRESSION: tests/practice1_test.gd, tests/freeplay_test.gd, tests/mmaduel_screen_test.gd (PRACTICE on the main menu
  opens the room), tests/player2_test.gd (ARMSTRAIGHT is red on main already - report it unchanged)
- VISUAL: docs/practice2/*.png, the two films and their contact sheets (opened)

## Result
docs/PRACTICE2_RESULT.md, opening with ONE plain line for the owner; then the reach table before / after, what each key
does, the gaps (takes we do not own), the test lines as `RESULT: tests/<x>_test.gd -> <exact pass line>`, the films, what
still feels wrong in your own honest view. Last line `PRACTICE2 DONE`.

## Prior research
ops/research/PRACTICE2_SCOPE_S615.md, docs/PRACTICE2_CONTROLS_STUDY.md, docs/PRACTICE1_RESULT.md, docs/FREEPLAY1_RESULT.md
(each take's range), docs/RINGMOVE1_RESULT.md (the slide's causes), docs/CAGEWALK1_RESULT.md (a walk as chained step
takes), docs/FIGHT3D2_RESULT.md (step-in before a punch), ops/research/topics/camera_broadcast.md, memory: motion is filmed
before he sees it (S600); a take with no clip-table row gets a stray hand in GuardHold (S612). `python
ops/Tools/prior_research.py practice room controls camera step in reach` first, and say which study the work follows.

## What would a human do?
A gameplay programmer handed "the controls are wrong" opens a shipped game of the kind, copies its grammar - two hands on
two buttons, modifiers for the punch type, forward means toward the other man, a camera that looks after itself, a punch
that steps into range - and puts a pad in a player's hands before polishing anything.

## Prefab check
None to fetch: the takes, the step player and the lenses are ours. The layouts follow published control lists of shipped
games (the grammar, not their assets or code).
