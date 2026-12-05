# REFVIDEO1 - study the owner's reference video: what makes its boxing look spotless (S600)

Kind: study (no code, no game file edited). Model: claude-opus-5-5. Discipline: animation director / fight-game camera lead.

## The owner's words (5 Dec 2026)
"https://www.youtube.com/watch?v=dolDGF70kAk we need this quality , the fight and movement and camera is spotless"
Title: "NEW BOXING GAME In The Works By Overhand Interactive looks REALLY GOOD!" (channel Henry REACTS: a reaction video; study the
GAME FOOTAGE inside it, not the commentator).

## Do
1. Watch it with the `watch-video` skill (or `eyes`). Working files ONLY in `E:/FightCamp/tmp/refvideo1/` (create it). Download this
   one video only, 720p at most. If YouTube answers with a bot check, write that in the result and stop: no cookies, no login.
2. Sample densely where the footage shows fighting (a frame every 0.2-0.3 s over at least four exchanges): the question is MOTION.
3. Write `docs/REFVIDEO1_RESULT.md` in OUR OWN WORDS (notes and numbers, nothing of theirs copied into the project), sections:
   WHAT IT IS (game, studio, kind of footage, 3D / 2D, fight footage timestamps) - CAMERA (where it sits, distance, height, does it
   move / follow / zoom / cut, what it does on a big hit) - MOVEMENT (footwork, weight shifts, do feet slide, the guard between
   punches, distance keeping) - PUNCHES (wind-up, speed in frames, where the glove lands, follow-through, chaining, body turn) -
   THE MAN WHO GETS HIT (head, torso, feet, how long, the way back to guard) - LOOK (models, shading, ring, lights, crowd, HUD) -
   WHAT IS NOT GOOD in it - THE 6 BEST MOMENTS (timestamp + one line) with 6-8 frames saved as `docs/refvideo1/*.jpg` (small,
   under 150 KB each, for our own review only).
4. Then compare with OURS and write the gap list, most visible first. Ours: read `ops/research/topics/hit_reactions.md`,
   `docs/GROUNDLOCK1_RESULT.md` (its critic: "puppets ... the shared, static guard pose"), `docs/CASCREFINE1_RESULT.md`, and look at
   12 frames of two of our runs (`proto/twohands/img/anim/blue_jab_landed_r2_*.webp`, `red_cross_landed_r2_*.webp`) and our ring
   camera (one still in `ops/previews/s596_groundlock1/after/` or `docs/cardface6b/web_boxing_1080_lead.png`). For every gap say
   which kind it is: CAMERA, TAKES (the motion itself), JOINS (what happens between clips), LOOK. Say honestly which gaps a card
   fight that plays one short clip a punch between choices can close and which need a continuous 3D fight.
5. End with a scoped proposal in plain words (what to build first, second, third; what each needs: bought clips, our own takes,
   a camera change, a 3D view) - a PROPOSAL only, nothing built. Known today: on 5 Dec the newest hit reactions were rolled back
   because the man hit turned his back and crossed his legs (HITBACK1); the reactions in the game are the 4 Dec ones.

## OWNED FILES
docs/REFVIDEO1_RESULT.md, docs/refvideo1/ (frames), E:/FightCamp/tmp/refvideo1/ (scratch, not in git). Work in the main checkout
E:/FightCamp/Lean, commit by pathspec (`git commit -- docs/REFVIDEO1_RESULT.md docs/refvideo1`), push. Edit nothing else.

## Test command
None (a study). `ls docs/refvideo1` lists the frames; open three of them with the file tool and say what each shows.

## Contract
- OWNS: the files above
- RED_TEST: none (study)
- REGRESSION: none
- VISUAL: the saved frames, opened by you

## Prior research
`python ops/Tools/prior_research.py fight animation camera reference`: ops/research/topics/hit_reactions.md, footwork.md,
retarget_rig.md; the Undisputed studies behind the FIGHTPLAYER2 METHOD line in NEXT_SESSION_PROMPT.md. Say which of their verdicts
this video confirms or contradicts.

## What would a human do?
An animation lead watches the clip frame by frame, writes what each man's feet, hips, shoulders and head do on a punch and on a
hit, where the camera is, and then lists the differences from his own game in the order a player would notice them.

## Prefab check
Not a build. In the proposal, name any ready-made clip pack or camera rig that would close a gap (name, price, licence) - check
what is already on disk first (`E:/FightCamp/Lean/ops/research/topics/`, his Downloads folder has 487 Mixamo clips).

## Feedback loops
None: a study changes nothing in the game. One-rep trial: sample ONE exchange first and check the frames show the motion before
sampling the rest.

## PC rules
Nothing opens on the monitors: no viewer, player, browser or explorer window; frames are opened with the file tool only. The
watchdog (`powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`) before the download and before
any transcription; RED = wait. No Godot.

## Acceptance
docs/REFVIDEO1_RESULT.md with every section, the frames, the gap list and the proposal; committed and pushed. End with
REFVIDEO1 DONE or REFVIDEO1 FAILED: <reason>.
