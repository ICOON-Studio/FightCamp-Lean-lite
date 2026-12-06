# LIVEGUARD4 - more lean, a bounce while they move, hands that drop on feints and slips (S602; a proof on film, nothing installed)

Kind: animation proof (takes re-cut / re-keyed, rendered, filmed; no rule changes, nothing installed).
Model: claude-opus-5-5.
Discipline: boxing animation - the 2D picture pipeline rendered from our 3D rig.
Worktree: E:/FightCamp/wt/walk2b, a NEW branch `liveguard4` off origin/main (LIVEGUARD3 is merged: 46a1269cb). Seed the cache first.

## Why (his words, verbatim)
On LIVEGUARD3's film (before | after | real; Q-S294-410), in chat: **"you need to add more leaning of the body , hoping while
moving, hands slighting dropingduring fake and slips not still like robot"**. So three things, all three in this round:
1. MORE BODY LEAN - the trunk tilts more (forward, side to side, over the lead leg), while waiting and when moving.
2. HOPPING WHILE MOVING - the light bounce on the balls of the feet carries on while they step (not only while standing).
3. HANDS DROP A LITTLE DURING FEINTS AND SLIPS - the feint and slip/roll answer takes keep both gloves fixed at the face; real men
   let a glove dip and come back in the middle of a feint or a slip.

## Prior research (read first)
docs/LIVEGUARD3_RESULT.md (the audit, the reader: RTMPose through rtmlib, tools/liveguard3_*.py; the real film's ranges; the chain2
take), docs/LIVEGUARD2_RESULT.md (hand events; GuardHold holds both wrists on fidget takes), docs/RINGMOVE1_RESULT.md (steps between
exchanges; the root spin drags the feet), docs/REFHIT1_RESULT.md, memory feedback_blind_same_tool_films_s600 and
feedback_motion_not_from_stills_s600. METHOD (S596 THINKLIFE3): fixed in the TAKES, never a layer on the pictures.

## The task
1. MEASURE ON REAL FILM FIRST, with LIVEGUARD3's reader and the same footage: (a) trunk lean range in 2 s while waiting AND while
   stepping (forward / side), (b) the hip bounce while stepping (cm and rhythm, steps a 10 s), (c) for every feint and every
   slip / roll you can find in the footage (aim for 10+ each): how far each glove drops (cm) and for how long, at what moment of the
   move. These are the targets. Then the same reader on our current takes (chain2 waiting take, the feint takes, the slip / roll
   answer takes - tools/pics2d_anim_ans.gd renders the answers) must read OUTSIDE them (the red) - print `LG4 RED <measure> ours <x> real <lo-hi>`.
2. FIX IN THE TAKES: more lean (pelvis / spine keys), a bounce kept through steps (re-cut owned bouncing-footwork takes; Mixamo
   st_bounce is ours), and on the feint and slip / roll takes release GuardHold's hold on the free hand for the middle of the move so
   the take's own hand moves show (the LIVEGUARD2 finding), keyed down to the measured drop where the take has none.
3. FILM: before | after | real, one tool (liveguard_film.py's compositor), waiting + moving + a feint + a slip each in turn, 20-30 s.
   Go through it at 6 a second yourself: no pop, boots planted when they should be, nobody shows his back. Send nothing to him.

## Contract
OWNS: tools/liveguard4_*.py, tools/liveguard4_*.gd, docs/LIVEGUARD4_RESULT.md, docs/liveguard4/** (sheets under 15 MB total),
ops/Tools/cascadeur/liveguard4/**, ops/previews/s602_liveguard4/** (films, not in git).
RED_TEST: `LG4 RED` lines from the reader on today's takes; no RED line on the real film's two halves (the control arm).
REGRESSION: tools/liveguard_join.py (joins <= 15 px), tools/ground_lock.py --dry (boots <= 12 mm), LIVEGUARD3's measures not worse.
VISUAL: the before | after | real film, frames gone through by you; his eye closes it.

## Feedback loops
None in the game (nothing wired). In the takes: more lean moves the head, which moves the glove-off reading; a bounce through steps
can lift a planted boot - re-run ground_lock after each change. One-rep trial first: one slip take with the hand released, rendered and opened.

## What would a human do?
An animator scrubs the real fight beside his take and exaggerates where the take is stiff: the hips sink and tilt, the weight rides
over the lead leg, the free hand floats down on a slip and snaps back.
## Prefab check
Owned takes first (tools/liveguard_loops.gd probe=1 lists 25 idle / fidget; the Animo slip / roll / feint takes; Mixamo st_bounce);
name any free bouncing-footwork mocap with its licence (Bandai-Namco is CC BY-NC: cannot ship).

## Rules
Nothing opens on his monitors: windowed Godot only on the hidden desktop, pictures with the file tool. One Godot job at a time through
ops/Tools/godot_slot.py; watchdog before each heavy job (RED = stop). Cascadeur ~2 GB: stop your own instance by PID after export.
No script over 500 lines. Commit by pathspec on liveguard4, push, never merge.

## End
RESULT lines (`RESULT: <command> -> <exact line>`), the targets table (real v before v after), the film path, and `LIVEGUARD4 DONE`
or `LIVEGUARD4 FAILED: <reason>`.
