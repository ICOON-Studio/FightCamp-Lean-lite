# EXEMOTION1 (S623, 13 Dec 2026) - the .exe's fight: a camera that does not shake, and one fight instead of a row of clips
Seat: Claude (one filmer on the fight screen at a time). Model: the strongest free (vision needed).
Discipline: film his complaint first on the shipped .exe's own path, find the cause in the film, then change ONE thing at a time.

## The complaint (owner, after trying .exe v0.622.3)
"i tried the exe the camera shakes sometimes and it looks terrible , also there is no blending between animations, it just play a clip with no
continuity"

## METHOD
FIGHTPLAYER2 (ops/research/FIGHTPLAYER2_SCOPE_S510.md, its baseline and its critics' answers): a study said the METHOD was wrong, so no correction
layer goes on top in scripts/fight3d. Open Q84_HOW_GODOT_BLENDS.md and G57_THE_BLEND_LENGTH.md too. If the cause is that three players hand the
men to each other, the fix is ONE player that owns a man from bell to bell, not a smoother on each seam.

## What the code says (read 13 Dec, not yet proven on film)
THE CAMERA, two suspects:
1. scripts/ui/mmaduel/PCHitFx.gd shake(): after EVERY hit that does damage the picture jumps by 2 + 1.6 x damage pixels, up to 14, five swings in 0.3 s.
   scripts/ui/mmaduel/PC3DHit.gd:45 calls it from F2Play.exchange. It was tuned when the fight was a band 640 high; since F2LAYOUT2 the fight is
   the whole window. A jab shakes the world.
2. scripts/ui/fight2/F2Lens.gd fits the two men into the clear part of the screen every frame, from their bones: FAST_S 0.07 s when a man would
   leave it, HOLD_PX 14, and a straight cut over JUMP_M 2.5 m. A long arm or a kick pushes the frame, and it comes back.
THE MOTION: one exchange is played by one of three different players, each from its own start:
- punches and steps: the v2 player (pc.stage.v2.queue([b], ...): a NEW plan for every single card);
- kicks and knees: MDTakes, a whole take with v2 given an empty plan;
- the ground: PC3DGround / GrappleMap, entered and left by fire / release.
F2Play returns at the CONTACT, so the next card may start while the last arm is still out, and nothing carries the pose over. A punch after a kick,
or a takedown after a punch, crosses from one player to another. What the stage does at each of those seams is what has to be measured.

## The work
1. FILM the real path (tools/fight2_film.gd on the hidden desktop), one whole bout, at the game's camera. Write down every moment the picture jumps
   and every cut between two clips: picture number, what came before, what came after.
2. MEASURE, so it can read worse: the camera's movement per picture with the men standing still; the largest jump of head, hips, hands and feet
   between two pictures at every seam, sorted by which player hands to which.
3. THE CAMERA FIRST, it is small: no shake on an ordinary hit (a knockdown or a crit at most, and gentle), no reframing inside an exchange, no cut
   inside an exchange. Film again, same seed.
4. THE SEAMS: decide from the numbers whether FIGHTPLAYER2's one player is built now or whether the v2 player can own the kicks too. A scoped plan
   before any code in scripts/fight3d.
5. In the same pass: a move starts and holds for his choice, as on the page (he asked for it there).

## Contract
OWNS: scripts/ui/fight2/F2Lens.gd, scripts/ui/fight2/F2Play.gd, tools/exemotion1_measure.gd, docs/exemotion1/
RED_TEST: tools/exemotion1_measure.gd must be red on main (camera still with the men still; the largest seam jump) before anything changes
REGRESSION: tests/fight2_beats_test.gd, tests/fight2_screen_test.gd
VISUAL: a whole bout filmed before and after on the same seed, both men head to feet; HE closes it by playing the .exe

## VISUAL GATE
Red on the shipped clip first; game-camera films; no feet-only stills; the owner closes it, no test does.
