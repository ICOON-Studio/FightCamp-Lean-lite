# CASCREFINE1 - the bought Animo takes through Cascadeur, reactions by damage (S596, console worker) - IN PROGRESS

Brief: ops/research/TASK_CASCREFINE1.md (+ the owner's 21:45 addition "human, not robots"). METHOD followed: NATURAL_SCOPE_S596
(fixes in the takes and the renders, no new timing layer). Worktree E:/FightCamp/wt/cascrefine1 (main holds SHARPMEN1's pictures).

## The route (built, committed)
- **Cascadeur cannot import the pack file**: "Import scene: failed / invalid vector subscript" on the 121-take FBX. So one take is
  split out first in Blender 5.2 (background): `ops/Tools/cascadeur/cascrefine1/split_take.py` (cap=<cm> re-times the take so the head
  never travels more than <cap> cm in a 30 fps frame - the in-betweens on a snap; hold=<n> a held peak; amp=<x> the move bigger/smaller).
- Cascadeur 2026.2, licence **Monthly Indie (export) until 2026-12-27**, on its hidden desktop: `import_take.py` -> `rig.py` (a Biped
  quick-rig template, `Animo_Biped.qrigcasc`, driven the way Cascadeur's own test drives it: 43 points, 21 rigid bodies, centre of mass)
  -> `clean.py` (plant: feet held where they stand, eased back into the guard over the last frames; AutoPhysics on / snap / off) ->
  `export.py` (FBX, wt_tmp only) -> `tools/animo_bake.gd fbx=<file>` (new path option) onto our boxer. Round trip checked: 0 errors, k=1.023.
- `send.py`: csend.py prints nothing on this Cascadeur (the server returns 'output', not 'messages').
- `run_jumps.py`: the biggest jump between two pictures INSIDE a run, per man, on the one-man layers (exchflow_trace's distance).
  Shipped tree: red_rear_uppercut_landed hit man **99 px** at contact -> +0.06 s (the EXCHFLOW2 number, reproduced); red_body_jab_landed
  puncher 138 px; jab 62-72; rear hook 94.
- Reaction by damage, screen side: `screen_lookup.patch` (Fight4Show.tier + two Fight4RingRuns.ALT entries: crit -> landed_crit ->
  landed_heavy -> landed). Not applied to main (scripts/ui is not this task's file); applied in the worktree for the film.
- `tier_rename.py`: a render of landed runs renamed to <colour>_<fam>_landed_<tier>[_r<n>] so the light runs stay.

## The pack, for the owner's "human, not robots" list
- Whole-body reactions with a balance step: **18 Stagger_Backward takes** (head / head L / head R / upper body / upper body L / R; short
  0.8-1.2 s and long 1.3-2.5 s with steps). Get_Hit Type03 (the uppercut reaction) already steps the lead foot ~20 cm.
- Side steps: Philly_Shell_Side_Step (1.8 s), Step_Away (1.7 s). Bounce: only Standing_Idle_Loop / Philly_Shell_Standing_Idle_Loop.
- **Push / shove: not in the pack** (no clinch take at all). Needs a new take (Mixamo pool in Downloads or a Cascadeur-authored one).

## Status
Renders and Cascadeur are paused while the owner plays ArcheAge (main session suspended Cascadeur, RAM 89%).
