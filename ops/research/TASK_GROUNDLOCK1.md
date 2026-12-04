# GROUNDLOCK1 - the hit man's boots stay on the floor in the fight pictures, then the reaction strengths go in at 1024 px (S596)

Kind: render tool fix + re-render + install. Model: claude-opus-5-5. Discipline: boxing (fight4). NATURAL scope item (ops/research/
NATURAL_SCOPE_S596.md, METHOD: fixes go into the takes and the renders, never a timer/ordering layer in Fight4Ring/Show/Life).
Read first: ops/research/WORKER_S566.md, this brief, docs/CASCREFINE1_RESULT.md WHOLE, docs/SHARPMEN1_RESULT.md (or the SHARPMEN1
commit 52eb235ae body: men 1024 px, which runs stay 480 by the match gate), docs/EXCHFLOW2_RESULT.md "Numbers".

## Why
CASCREFINE1 (S596-S597): a fresh frame critic still calls the film "puppets" (4/4/4/4). Its top robotic item, in every film: on a hit
the man "switches into one pose with both boots above their shadows". Measured: the boots lift 21-58 px during a reaction. The takes
are grounded (Blender: root and pelvis at 0.80 m all the way). The lift appears when the take is put on our boxer in the render
(tools/pics2d_anim.gd `_pose_at` ~388-440 moves the root only in X/Z - `* Vector3(1, 0, 1)` - nothing holds the feet on the floor), and
it is in EVERY shipped Animo reaction, not only the new ones.

## Prior research
`python ops/Tools/prior_research.py ground lock foot float retarget` first; research/topics/retarget_rig.md and footwork.md. Say which
study each number follows.

## What would a human do?
An animator puts a foot lock on the take: each frame the lowest foot (heel/toe) is on the floor, the hips carry the rest; a foot that
is lifted on purpose (a stagger step) is lifted from a grounded standing foot, never both in the air.

## Do
1. One run first: red_cross_landed_r2 (blue hit man, CASCREFINE1's measured case: layer bottom edge 358 -> 337 px at frames 6-8).
   In the render (pics2d_anim.gd, in `_pose_at` or right after the pose is set for a frame), lower/raise the man's root in Y so his
   lowest foot point (foot/toe bones of both feet, world Y) sits on the floor height of his guard pose. Apply it to BOTH men (the
   puncher's lunge can lift too). A step: the standing foot stays planted; only both-feet-up is corrected. Re-render that one run in
   your own worktree, trace it: lowest-foot drift under 3 px every frame, heads check offenders 0, no in-run jump over 50 px.
   Open the frames yourself.
2. Then the CASCREFINE1 reaction tiers (light / heavy / crit; its take table and split/clean files in ops/Tools/cascadeur/cascrefine1/
   and the FBXs in E:/FightCamp/wt_tmp/cascrefine1/) re-rendered with the ground lock AT SHARPMEN1'S SIZE (1024 px where SHARPMEN1
   made the men 1024), men first, then women if the night allows. Apply CASCREFINE1's screen_lookup.patch (Fight4Show.tier +
   Fight4RingRuns.ALT fallback crit -> heavy -> light; it is in E:/FightCamp/wt/cascrefine1) with the pictures - the one screen
   lookup, no timer. Also re-render the shipped Animo reaction runs that float (list them by the trace) so every hit run is grounded.
3. FILM: before (origin/main at your start) / after, tools/fight4_still.gd film, 18 s, seed 77, fixed side camera, hidden desktop; a
   FRESH frame critic (tools/video_critic_frames.py, CASCREFINE1's critic_brief.md) asked "people or robots / props? name what makes
   it look robotic". Scores flow / contact / reactions / overall from 4. Send nothing to the owner yourself.

## Feedback loops
Feet pinned -> the hips drop on a deep lean -> the head moves further in a frame -> bigger in-run jumps: cap = the 50 px jump bar on
every run. Root moved in Y -> the heads/glove contact shifts -> heads overlap: cap = heads check offenders 0. One run first.

## Not allowed
LANE: S597 (session "Local agent testing with browser link") owns the fight screen and its pictures (KICKFIGHT1 etc.). Step 1 is
tool work in YOUR OWN worktree. DISK IS TIGHT (E: 14 GB, S597 runs ~10 worktrees): REUSE E:/FightCamp/wt/cascrefine1, do not add a
new one. First save what it holds: `git -C E:/FightCamp/wt/cascrefine1 diff -- scripts > E:/FightCamp/wt_tmp/groundlock1/cascrefine1_scripts.patch`
and copy its screen_lookup.patch there too; then `git -C ... checkout --detach -f origin/main` and `git -C ... clean -fd -- assets/fight4
proto/twohands/img` (its 144 runs at 480 px are superseded: you re-render them at 1024 from the FBXs). Then seed_godot_cache.ps1. Before
step 2 writes assets/fight4/men|women, the tables or scripts/ui, check with the main session (it asks S597 that no other worker is
rendering fight pictures - one filmer per screen). Never edit main's working tree (E:/FightCamp/Lean) - push through your worktree.
No AI image model over the pack's renders (licence). No rules files. Godot only via
`python ops/Tools/godot_slot.py run --who GROUNDLOCK1 -- <cmd>`; nothing on his monitors; watchdog before each render batch, RED =
wait (E: free space too). Keep your wt_tmp small: delete a batch's frames once it passes. No questions to the owner.

## Contract
- OWNS: tools/pics2d_anim.gd (the ground lock), tools/animo_bake.gd (only if needed), E:/FightCamp/wt_tmp/groundlock1/, the
  re-rendered runs' picture folders + their table rows (after the lane check), CASCREFINE1's lookup in scripts/ui/fight4/Fight4Show.gd
  and Fight4RingRuns.gd (the patch only), ops/previews/s596_groundlock1/, docs/GROUNDLOCK1_RESULT.md
- REGRESSION (in your clean worktree): `TESTS="fight4_screen_test fight4_she_test fight4_watch_test" JOBS=1` via godot_slot;
  exchflow_frames.py heads offenders=0. fight4_screen_test already FAILS on origin/main 4f9eb57a1 ("4 controls outside (1920,1080)
  at corner", S597 is told) - report it as before/after, do not fix it.

## End
docs/GROUNDLOCK1_RESULT.md: lowest-foot drift before/after per run family, jumps, the film, the critic, what is still robotic, a plain
paragraph for the owner. Last line `GROUNDLOCK1 DONE`. `git pull --rebase` (never --autostash), commit by pathspec, push, stop.
