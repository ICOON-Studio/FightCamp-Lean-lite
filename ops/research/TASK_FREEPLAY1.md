# FREEPLAY1 - free control of your boxer in an empty ring: move, punch the bag (owner S597)

Kind: build (.exe, a new mode). Model: claude-opus-5-5. Discipline: boxing (kicks later, with the kickboxing deck).
Why: owner S597: "would it be possible to give player free control of the fighter in an empty ring to move him and do the
punches etc"; told it is a new kind of play beside the manager and the card fights, he said "Yes, build it".
Read first: ops/research/WORKER_S566.md, this brief, ops/research/FIGHTPLAYER2_SCOPE_S510.md sections 0-1 (THE METHOD: our
bought clips score 7.0 alone on our body; the ~25 correction layers on top drag the fight to 4.5), ops/research/NATURAL_SCOPE_S596.md
(the other session's animation work: fixed in the takes, not in the order), scripts/fight3d/BoxerBuild.gd (its control arms
noguard / noreach / nosnap / noglove / nojoin / noknee / nofeet / nofootwork), MovePlayer.gd, FightClips.gd, MoveClips.gd,
RingCamera.gd, Footwork.gd / RkLoco.gd. Run `python ops/Tools/prior_research.py free control sandbox bag clips` and say which
study's verdict you follow.

## What he gets (decided, Claude designer)
1. TITLE > FREE PLAY: the 3D ring, lights, ropes, one boxer (his gym's boxer or the default), a heavy bag hanging at the far
   side (step 2: a sparring partner who stands and blocks).
2. Controls: WASD move (forward / back / circle left / right, relative to the bag), SHIFT a quick step; punches J jab, K cross,
   U lead hook, I rear hook, O uppercut, L body shot (hold S + a punch = to the body); SPACE guard up (high / low with W / S
   held); a small key card in a corner (our styled panel) that hides after 10 s and comes back with H; ESC back to the title.
   A pad works too if the Input map takes it cheaply (say so).
3. MOTION THE FIGHTPLAYER2 WAY: play the bought clips RAW on our body (BoxerBuild with the correction layers off - the control
   arms), footwork from the step / loco clips moving the body, one short join between clips (the existing join, nothing new);
   a punch can be thrown while moving (upper-body mask over the legs) only if the clips allow it cleanly - else stop, punch,
   go. NO new correction layer in scripts/fight3d (CLAUDE.md item 8 METHOD); the new code lives in scripts/freeplay/.
4. The bag swings on a hit (a simple pendulum, the push scaled by the punch), a thud sound per punch kind (our audio), a small
   counter in a corner (punches, landed, per minute). Nothing written on or near the boxer (S562).
5. Camera: the broadcast camera following at a fixed side angle (RingCamera), mouse wheel zoom.
6. It reads NO rules and changes no save: a sandbox.

## OWNED FILES
scripts/freeplay/ (new: FreePlay.gd, the input map, the bag), the title menu entry line, a FreePlay .tscn, tests/freeplay_test.gd
(headless: the scene builds, every key maps to a clip that exists, a scripted input run throws each punch and the bag counter
counts them), docs/FREEPLAY1_RESULT.md, docs/freeplay1/, ops/previews/s597_freeplay1/. Not scripts/fight3d (read and call it;
if one tiny hook is unavoidable, say why in the result), not the fight screens, no rules change.
Godot only through `python ops/Tools/godot_slot.py run --who freeplay1 -- <cmd>` (never with timeout). Windowed renders and a film
on the hidden desktop only, ONE windowed render at a time (the SHARPMEN render chain is windowed: wait while it runs). Nothing
opens on his monitors. Own clean worktree off main. Commit by pathspec. If ArcheAge runs and RAM passes 85%, pause.

## Then
A 30 s film at real speed on the hidden desktop (scripted input: walk in, jab-cross, hooks, uppercut, body shot, circle, step
out) + 4 stills; freeplay_test green; open the film's frames yourself. Print for the main session the command for ONE fresh critic
(tools/video_critic_frames.py, a short brief: does the boxer move and punch like a boxer, do the keys answer at once, what to
change to reach 10; MOTION and CONTROL scores, bar 7; no fun score until he has played it). Tell the main session to export.

## Prior research
FIGHTPLAYER2_SCOPE_S510 (raw clips 7.0, the layers the cause), RETARGET2B, NATURAL_SCOPE_S596, MOVEPLAYER1 (the clip player).

## What would a human do?
A boxing game's training mode: your boxer, a bag, every punch on a button, the camera out of the way.

## Prefab check
Our own ring, rig and bought clips; Godot's Input map.

## Feedback loops
None: a sandbox; nothing in the career or the rules reads it.

## Acceptance
TITLE > FREE PLAY in the .exe, every key answers with its clip, the bag reacts, the film and stills checked, test green, a fresh
critic 7+ on MOTION and CONTROL.
