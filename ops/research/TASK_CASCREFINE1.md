# CASCREFINE1 - the bought Animo takes cleaned in Cascadeur Indie before they reach the fight pictures (S596)

Kind: animation clean-up (Cascadeur Indie, paid: FBX export allowed) + re-render of the affected picture runs. Model: claude-opus-5-5.
Discipline: boxing (fight4). START NOW (owner S596: "i wnat more punch on the hits and reactions start working with the new animations and see how much they
can improve the movie-prop-like vidoe"). S597's SHARPMEN1 (1024 px men) is paused with 5,355 half-swapped pictures in main's tree: work in
YOUR OWN worktree (git worktree add --detach E:/FightCamp/wt/cascrefine1 HEAD + seed_godot_cache.ps1), render into it and wt_tmp, and do NOT
commit picture folders (assets/fight4/men, proto/twohands/img) until SHARPMEN1 has shipped - then re-render the chosen takes at its size
and commit. Commit tools, the bake option, the result and the films' notes. No renders while ArcheAgeChronicles runs (wait and check). Read first: ops/research/WORKER_S566.md, this brief, docs/ANIMOANS1_RESULT.md,
docs/ANIMOCLOSE1_RESULT.md, docs/EXCHFLOW2_RESULT.md (section "Numbers"), docs/CASCTEST1_RESULT.md (the free-tier test: AutoPhysics smooths,
it does not invent a hip drive), ops/Tools/cascadeur/README.md (the hidden script server, csend.py).

## Why
Owner S596: "are the animations i recently purchased blendered and refined in cascadeur ?" - they are not: the Animo pack is baked raw onto our
MetaHuman by tools/animo_bake.gd. Known defects, each measured by an earlier task:
1. The uppercut's hit reaction snaps the head ~99 px in one frame (EXCHFLOW2: the 75 px jump left inside the overhand-after-uppercut scene
   cannot be fixed by ordering pictures; it needs in-betweens).
2. Lay_Back (slip) and Rear_Parry (block high) end with the rear foot ~8 cm in: the last frame is 7-14 px off the guard (ANIMOANS1).
3. At Close the pack's defences lean forward (the Philly shell): only the roll works there (ANIMOANS1 / ANIMOCLOSE1).

## Prior research
`python ops/Tools/prior_research.py cascadeur retarget autophysics` first (U113-U115 the export / retarget repairs, C135, CASCTEST1).

## What would a human do?
An animator opens the take, keys the missing in-betweens of a snap, plants the feet back into the guard over the last frames, and re-poses the
lean at the range where it fails; AutoPhysics then only smooths the result. He checks it from the game's camera, not the editor's.

## Do
0. FIRST, HIS ASK - PUNCH ON THE HITS: the reaction to a landed punch scales with its damage (light / heavy / crit), and a hard punch
   lands with weight. Build three reaction strengths per punch family from the pack's hit takes (FILMANIM1 rendered 2x; try 1x / 1.6x /
   2.2x and a stronger take where the pack has one), cleaned in Cascadeur (in-betweens on snaps, feet planted, head and spine follow-
   through, a short hold at the peak). The thrower's side too: the punch drives through the target (shoulder and hip follow) rather than
   stopping on it. The screen picks the strength by damage in ONE lookup (Fight4Show / Ring.run_for) - no new timing layer.
   FILM: before / after from the fixed side camera (tools/fight4_still.gd film, 18 s, seed 77, hidden desktop) on the same bout, and a
   FRESH frame critic (tools/video_critic_frames.py, the EXCHFLOW critic brief) asked directly: "does it still look like props / puppets?
   what makes it look like that?" Scores flow / contact / reactions / overall, from 3. Send nothing to the owner yourself; the main
   session shows him the two films.
1. One take first (the uppercut hit reaction): import the paid FBX into Cascadeur on the hidden desktop, add 2-3 in-between keys across the
   snap, AutoPhysics + snap, export FBX to E:/FightCamp/wt_tmp/cascrefine1/ (never into git, never assets/anim/baked). Bake it with
   tools/animo_bake.gd (add a path option if it reads only the pack folder), re-render that one run, trace it (tools/exchflow_trace.py +
   exchflow_jumps.py, seed 77): the snap must fall under 50 px. Open the frames yourself.
2. Then the feet (2) on Lay_Back / Rear_Parry: last frame within 3 px of the guard. Then the Close lean (3): a Close version of block high /
   block low / slip that does not lean into the punch (or say plainly that it needs a new take).
3. Re-render only the runs these takes feed (both colours, men and women), heads check (tools/exchflow_frames.py heads) offenders=0.
4. Before / after film from the fixed side camera (memory: before/after films use a fixed side camera, never claim from numbers alone) on the
   hidden desktop; a fresh critic on the film (flow and contact only, the EXCHFLOW brief's frame critic).

## Feedback loops
Smoother reactions -> longer runs -> bigger cut jumps at the run's start: cap = the 50 px jump bar on every cut. Feet planted -> the next
run's first frame moves: cap = FLOW guard_frames=0. One-take trial first.

## Not allowed
The pack's licence forbids AI use of its renders without written permission (memory reference_asset_ai_clauses_s495): no AI image model over
these frames; the critic reads frames to judge, nothing is generated from them. No rules files, no turnap, no scripts/ui. Godot only via
`python ops/Tools/godot_slot.py run --who CASCREFINE1 -- <cmd>`; Cascadeur only on the hidden desktop; nothing on his monitors. No questions.

## Contract
- OWNS: E:/FightCamp/wt_tmp/cascrefine1/, ops/Tools/cascadeur/cascrefine1/, tools/animo_bake.gd (a path option only), the re-rendered runs'
  picture folders, ops/previews/s596_cascrefine1/, docs/CASCREFINE1_RESULT.md
- REGRESSION: `TESTS="fight4_screen_test fight4_she_test" JOBS=1` via godot_slot in a CLEAN worktree; exchflow_frames.py heads offenders=0

## End
docs/CASCREFINE1_RESULT.md (each defect before / after with its number, the film, the critic, what still needs a new take, a plain paragraph
for the owner). Last line `CASCREFINE1 DONE`. `git pull --rebase` (never --autostash), commit by pathspec, push, stop.

## Added (S596, 21:45) - OWNER, on this task: HUMAN, NOT ROBOTS
"better reactions more natural movements hoping sidestiping pushing try to make it like human-like" / "not robots"
So beyond step 0 (reactions by damage), in this round:
- REACTIONS: the whole body answers a hit - head, then spine, then a step to keep balance (a back foot or a stagger step on a heavy hit /
  crit), not a head lean on a planted statue. Look for a stagger / step-back take in the pack.
- MOVEMENT: the bounce (small hops on the balls of the feet), side steps / pivots, and the push (a forearm or two-hand shove off the
  clinch / at Close) from the pack's footwork and clinch takes, cleaned in Cascadeur the same way (feet planted on landing, knees soft).
  List what the pack has for each before choosing; if a move is not in the pack, say so - do not fake it with a timer.
- The critic's question stays: "does it look like people or like robots / props? name what makes it look robotic." Fix the top named item.
