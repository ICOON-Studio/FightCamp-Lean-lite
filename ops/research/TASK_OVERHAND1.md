# OVERHAND1 - author the overhand ourselves in Cascadeur, from his description (owner S597)

Kind: animation take (Cascadeur) + the ring pictures. Model: claude-opus-5-5. Discipline: boxing.
Why: no pack has an overhand (Animo 121 takes, Box1 M3, 487 Mixamo, 12 Ludo text-to-motion candidates - KDPIC1); the overhand card
plays the rear hook's pictures. Owner S597, told the fix is to make it ourselves in Cascadeur: "do it your self , make the fighter
leaning his body in and the punch coming from out and above behind him".
Read first: ops/research/WORKER_S566.md, this brief, docs/CASCREFINE1_RESULT.md (THE ROUTE, built and committed: split_take.py in
Blender -> import_take.py -> rig.py (Animo_Biped quick-rig) -> clean.py -> export.py -> tools/animo_bake.gd fbx=<file>; send.py,
not csend.py), ops/Tools/cascadeur/README.md, docs/KDPIC1_RESULT.md (the overhand gap), memory feedback_anim_from_research_clips_s537
(every animation brief names the study + a reference clip and puts numbers beside ours) and feedback_card_art_from_our_poses_s591
(a punch that lands must be SEEN landing). METHOD lines: FIGHTPLAYER2 (fixed in the take, no new correction layer in scripts/fight3d)
and NATURAL S596 (fixed in the takes and renders, not the order).

## The take (his words are the spec; the numbers are Claude's, from how the punch is taught)
Start from OUR Animo rear hook or cross take (whichever has the better weight shift; say which) and re-key it in Cascadeur:
1. Load: from the guard, the rear shoulder drops back and the rear glove goes OUT to the side and UP - the elbow rises above the
   shoulder (elbow ~15-25 cm above shoulder height), the glove behind the line of the head when seen from the side.
2. Lean in: the trunk tips FORWARD and over the lead leg (~25-35 deg from upright at contact), the head moves forward and DOWN
   off the centre line (slips outside the other man's jab line), the rear heel turns and lifts, weight onto the lead foot.
3. The punch: the glove travels in a looping arc OVER and DOWN onto the target (from above-behind to the head, the forearm angled
   down ~20-40 deg at contact, knuckles turned over / thumb down), the shoulder rolls over the top; contact at full body lean.
4. Recover: back to the guard in ~0.35-0.5 s, the lead hand stays up the whole time (it is the punch's only guard).
Timing at 30 fps: load ~0.15-0.2 s, the arc to contact ~0.18-0.25 s (a touch slower than the cross; it is the power punch).
AutoPhysics on for balance; feet planted (clean.py's plant) except the rear heel turn. Reference: find one real overhand clip (a
YouTube coaching short; the eyes / watch-video skill, frames only, nothing of it copied) and put its numbers (lean angle, elbow
height, arc time) beside ours in the result.

## Then the pictures
Bake onto our boxer (animo_bake.gd), add `overhand` as a family the ring runs know (the run table / clip_db where the rear hook
sits; the screen seat's lookup files stay untouched unless one line is unavoidable - say why), render the overhand runs like the
other punches (both corners; landed / blocked / missed; landed at the head of the OTHER man, seen landing; the same render path and
size SHARPMEN2 ships). ONE windowed render at a time (SHARPMEN2's chain runs: wait for no windowed Godot). Open every contact frame
at full size yourself.

## CASCADEUR IS SHARED
CASCREFINE1 (the S596 session's run) uses the same Cascadeur and route. Cascadeur is one user at a time: before you drive it, check
live_runs.json CASCREFINE1 and ops/Tools/cascadeur/cascrefine1 for a running job (its process busy, its log moving); if it is
driving, wait; if paused, say in its log `OVERHAND1 using Cascadeur <time>` and work; release when done. Cascadeur runs on its
hidden desktop only (cascadeur_hidden.ps1); nothing opens on his monitors. If ArcheAge runs and RAM passes 85%, pause (Cascadeur is
heavy).

## OWNED FILES
ops/Tools/cascadeur/overhand1/ (new), the overhand FBX / bake under assets/anim (new files), the overhand run pictures in
assets/fight4/men and proto/twohands/img (new files only), the overhand row(s) in the run / clip table, tests (a run test: every
overhand run exists, contact frame lands), docs/OVERHAND1_RESULT.md, docs/overhand1/, ops/previews/s597_overhand1/.
Godot only through `python ops/Tools/godot_slot.py run --who overhand1 -- <cmd>` (never with timeout). Own clean worktree off main.
Commit by pathspec.

## Then
A side-view film of the take on our boxer (real speed + half speed) and a sheet: guard / load / lean / contact / recover, beside the
rear hook and the cross, and the reference clip's numbers. Then ONE fresh critic command for the main session
(tools/video_critic_frames.py, brief: does it read as an overhand - lean in, glove from out and above behind, landing over the
top; does it look human; what to change to reach 10; bar 7). Post the sheet:
`python ops/Tools/agent_comms.py ask "Overhand: lean in, the glove from out and above behind - OK?" --options "OK|Needs changes" --attach <sheet>`.
Tell the main session to export. DONE line.

## Prior research
KDPIC1 (no overhand anywhere), CASCREFINE1 (the route), TASK_CASC_MCP, CASCTEST1, FIGHTPLAYER2_SCOPE_S510, NATURAL_SCOPE_S596.

## What would a human do?
An animator keys the punch from a coach's description on top of the nearest good take, checks it from the side against a real
fighter's overhand, and fixes the take - not the game's code.

## Prefab check
Our bought Animo takes as the base; Cascadeur (licence until 2026-12-27).

## Feedback loops
None: one animation take and its pictures.

## Acceptance
The overhand card plays its own pictures (no rear hook), the take matches his description from the side, the fresh critic 7+, his
board answer.
