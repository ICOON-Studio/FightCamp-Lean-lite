# PRACTICE2_SCOPE_S615 - the practice room's controls, camera and reach, set up as action fighting games do (S615, 11 Dec 2026)

## The finding (the owner, after playing the practice room of v0.609.29)
"the direct mode is promising but needs work , i still cant control the fighter normally your controls are totally wrong,
chekc how proper 3rd person action fighting games are set up with the camera and everything , let me know if you need any
game installed to study it . also the uppercut is impossible to connect it ,it doesn't reach the opponent in the closet
distance"

## METHOD
The practice room's controls and camera were invented by us (keys J K U I O L P for punches, Q E C R for defence, a camera
turned by dragging the right mouse button, steps relative to a camera that stands side-on). No more patches to that scheme:
it is rebuilt from what shipped games do, read first (phase 0). No new key, lens or reach fix in scripts/freeplay before
phase 0's table exists.

## What is there today (read 11 Dec: scripts/freeplay/FreeKeys.gd, FreeLens.gd, FreeBoxer.gd, FreeTarget.gd)
- MOVE: W A S D, relative to the camera ("W away from the camera"); the camera stands square to the line between the two
  men, so W is not "toward him". SHIFT = a quick step. Steps are whole step takes (no analog walk).
- PUNCH: J jab, K cross, U lead hook, I rear hook, O uppercut, L body, P overhand; S held + a punch = to the body. Nothing
  on the mouse buttons. Pad: X Y LB RB B A, LT overhand, RT guard, d-pad defence.
- DEFENCE: Q / E slip, C duck, R pull back, SPACE guard.
- CAMERA: follows the pair from the side; the right mouse button DRAGS it round; wheel zoom; V the ring camera.
- REACH: the two men are never closer than 0.62 m hip to hip (FreeTarget.keep_m) and a step in is refused under 0.85 m; a
  punch is thrown where he stands - it takes no step of its own and does not turn him. The uppercut take is a short punch
  with a narrow range (docs/FREEPLAY1_RESULT.md: "lands only from about 0.95 m" on the bag): against the dummy it has no
  distance at which it connects.

## Phase 0 - read how shipped games do it (Claude; read-only, notes in our own words, nothing copied)
- Installed on his PC already: UNDISPUTED (the boxing reference; E:/SteamLibrary) and the ACTS OF BLOOD demo (a
  third-person brawler, Unreal). Read their shipped input maps and camera settings read-only (owner rule, CLAUDE.md
  "Reference games and REA": installed files only, no runtime hooks).
- From public control pages: Sifu, Absolver, For Honor (lock-on third-person fighting); Fight Night Champion, UFC 5
  (boxing / MMA on a pad).
- The table to fill, per game: where the camera stands and what it does by itself (behind the shoulder / side-on; keeps
  both men in frame; how it turns as you circle); what "forward" means (toward the opponent or away from the camera);
  walk v step v dash; which buttons punch (mouse / face buttons), how hook / uppercut / body are reached (modifier,
  direction + button); block, slip, duck; whether an attack turns the fighter to his opponent and steps him into range, and
  how far; the input buffer.
- Output: docs/PRACTICE2_CONTROLS_STUDY.md with ONE recommended setup for keyboard + mouse and one for a pad, and a
  one-picture control card for his yes.

## Phase 1 - rebuild (a worker or Claude; scripts/freeplay)
- THE CAMERA: behind his fighter's shoulder, locked on the opponent, both men always in frame, turning by itself as he
  circles; the mouse or right stick only nudges it. The side-on lens stays as a second view (V).
- MOVEMENT: relative to the opponent - forward closes, back opens, left / right circle him - with a held walk, not only
  single steps.
- PUNCHES on the mouse buttons and the pad's face buttons as the study recommends; hook / uppercut / body by a modifier
  or a direction, not by seven separate letter keys.
- EVERY PUNCH REACHES: a punch turns him to the opponent and takes the step its take needs (the fight player's own step
  in, never a slide), up to a limit; out of that limit it misses in the air. The closest distance two men may stand is set
  from the shortest take's reach (the uppercut), measured, not typed.
- All keys remappable from one table; the key card on screen is drawn from that table.

## Tests and the visual gate
- A reach table test: every punch key, from its closest and its farthest landing distance, lands on the dummy (the
  uppercut is red on main - the red-first arm).
- Movement: forward for 1 s closes the gap, back opens it, left / right keep the gap within 0.15 m while the bearing turns.
- Camera: both men head to feet in frame in 100% of 60 s of scripted play; the lens never passes through a man.
- Films from the game camera before he sees it (memory S600), then his hands on it: his playing is the gate.

## Feedback loops
None in the rules (a sandbox). View loops: the camera follows the pair -> "forward" is read from the opponent, not the
camera, so a camera turn can never change what a key does (the loop that makes controls feel wrong today). The punch's
step in -> a closer pair -> the next punch needs no step: capped by the closest-distance rule.

## Prior research followed
docs/PRACTICE1_RESULT.md, docs/FREEPLAY1_RESULT.md (the takes' ranges), docs/RINGMOVE1_RESULT.md (the slide's causes),
ops/research/topics/camera_broadcast.md, J51_FIGHT_CAMERA_CRAFT.md, memory project_practice_mode_tekken_s598,
project_reference_video_quality_bar_s600.
