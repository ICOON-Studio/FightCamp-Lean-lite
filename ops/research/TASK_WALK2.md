# WALK2 - one small movement set that looks right: the boxing steps, walked, started and stopped (S598)

Kind: animation measurement + films (phase 1), then the takes (phase 2). Model: claude-opus-5-5. Discipline: boxing.
Assigned 2026-12-04 (S598).
Owner S598 (4 Dec): "i still have not seen a good simple walking animation from you are you sure we are ready for that ?" (asked
about building a practice mode) and then "start the walking animation work". His target after this: "an empty space that can
control the fighter like i am playing single player practice in tekken" - that room is NOT this task; it waits for a walk that
passes.

## Where we are (primary sources, read them)
- docs/FREEPLAY1_RESULT.md, "MISSING / POOR": W/S/A/D are Mixamo steps refitted at 0.45-1.0 stride (st_in_s / st_in_m / st_out_* /
  st_l_* / st_r_*), a 1.0 s take of which 0.65 s moves, walking in reads ~0.4 m/s; no real quick step (the medium step at 1.25x);
  pivots (st_pivot_*) never refitted onto the guard stance. Its film (docs/freeplay1/freeplay1_film.mp4) was never scored.
- scripts/freeplay/FreeBoxer.gd is how the steps are played today (takes untouched, hip travel moves the body, steps chained from
  the foot-move window in foot_db `move_s`). Nothing in scripts/fight3d is edited by this task.

## He has said this before (S399, Nov): "why do you even care for such detail when you cant even make walking look normal"
What S399 found and this task must build on (read: ops/research/TASK_WALK1.md - the HELD S399 brief - and MIXAMO_WALKS_S399.md,
RETARGET2B_RESULT.md, TASK_RETARGET2.md):
- The bought / Mixamo clips are smooth RAW; OUR conversion onto the MetaHuman rig added the tremble and 1.3-3.6x the foot slide.
  So every take is measured TWICE: the raw source file (tools/raw_fbx_feet.py - planted-foot slide, leg snaps) and the same take
  on our rig. Raw clean + ours dirty = the conversion is the fault, and the verdict says so; raw dirty = the take is the fault.
  The raw file is the control arm: it cannot share our conversion's bug.
- MEASUREMENT TRAP: a SkeletonModifier3D's result exists only during the skeleton update. Read bones inside
  `skel.skeleton_updated` (tools/stance_probe.gd does), or the ruler measures the raw clip and not what is drawn.
- Raw walks already ranked in MIXAMO_WALKS_S399.md (Walking With A Swagger 0.092 m slide, Walking Forwards 0.110, Standard Walk
  0.123): the plain between-rounds walk is part of the census beside the boxing steps.

## METHOD (decided by Claude; CLAUDE.md item 8 and the FIGHTPLAYER2 / S596 NATURAL / THINKLIFE lines)
The movement is fixed IN THE TAKES and judged on a FIXED SIDE CAMERA film (feedback_before_after_films_s537: never claim from
numbers, never a corner-framed film). No new correction layer, timer or offset in scripts/fight3d or scripts/freeplay. A take that
fails is replaced or re-authored, not patched at runtime.

## Phase 1 - measure and film what we own (this launch; no Cascadeur: OVERHAND2 has it)
1. Census. List every step / walk / pivot take we own on our rig and every candidate not yet on it: the st_* set, the Animo pack's
   footwork takes, and the Mixamo files already in C:\Users\user\Downloads (Long_Boxing_Step_Forward / _Backward,
   Long_Left / Right_Boxing_Side_Step, Boxing_Side_Step_Walk, Boxing_Left_Side_Step_Walk, High / Low_Left / Right_Boxing_Pivot and
   any other *Boxing*Step* / *Pivot* file there). Download nothing.
2. A reference. One real boxer's footwork from footage we already hold (E:/FightCamp/tmp/undisputed_study/footwork_S381.md and the
   reference notes named in ops/research/FIGHTPLAYER2_SCOPE_S510.md lines 92-140, ops/research/U183_DIGEST.md, U184_DIGEST.md):
   write down the real numbers BEFORE measuring ours - step length, step time, how far the trail foot follows, foot rise, how long
   both feet are down. If a number has no source, write NOT FOUND, never a guess.
3. A ruler (tools/walk_ruler.gd, headless-safe maths on the sampled skeleton; a picture only for the films). Per take and per
   chained run of 4 steps in each of the four directions, print beside the reference:
   planted-foot slide (m and m/s while the foot is down), body travel per step, time from key to first foot move, time per step,
   speed of a 4-step walk, foot rise, stance width and length at the end v the start (the guard stance must come back), head bob,
   hip-to-feet drift (does the body lead or drag), the pop at each join.
   The ruler must be able to read WORSE: prove it on a take you break on purpose (a scaled root).
4. Films. Fixed side camera and fixed front camera, both men-height, the whole man head to feet with the floor line visible, a
   floor grid of 0.5 m squares, no bag, no opponent, no HUD: for the current st_* set and for the best candidate set -
   step in x4, step out x4, left x4, right x4, in-stop-out, a slow circle. One windowed render at a time, hidden desktop, through
   ops/Tools/godot_slot.py. Then `python tools/video_critic_frames.py <film> --brief docs/walk2/critic_brief.md --fps 6` on each
   (feet and ground, weight, stance kept, joins; bar 7; no fun score).
5. Verdict, in plain words: which takes pass as they are, which need re-authoring and what exactly is wrong in each (the frame
   range and the body part), and the smallest set to re-author in phase 2. A contact sheet (side camera, one row per direction) for
   the owner.
STOP after phase 1 and write DONE. Phase 2 (re-author the failing takes in Cascadeur Indie - IK-pinned feet, knee bend, heel lift,
weight shift before the foot leaves - then the same ruler and films, before / after side by side) is launched by the main session
once OVERHAND2 has released Cascadeur.

## OWNED FILES
tools/walk_ruler.gd (new, under 300 lines), tools/walk_film.gd (new, under 300 lines), tests/walk_ruler_test.gd (new),
docs/WALK2_RESULT.md, docs/walk2/ (films, sheets, critic brief and reports). Read-only: scripts/freeplay/, scripts/fight3d/,
assets/anim/.

## Test command
`<godot> --headless --audio-driver Dummy --path . --script tests/walk_ruler_test.gd` (never `_console.exe`).

## Contract
- OWNS: tools/walk_ruler.gd, tools/walk_film.gd, tests/walk_ruler_test.gd
- RED_TEST: tests/walk_ruler_test.gd
- REGRESSION: tests/freeplay_test.gd
- VISUAL: docs/walk2/ side-camera and front-camera films + one contact sheet; closed only by the owner

## VISUAL GATE
Paste the block from .claude/skills/visual-gate/SKILL.md into the result page and follow it: red on the shipped takes first (the
ruler and the critic on the current st_* film), stills and films from a fixed camera with the whole man in frame, feet and floor
checked per still, and the owner closes it - a green ruler closes nothing.

## Prior research
`python ops/Tools/prior_research.py walk step footwork locomotion` (run S598): topics/footwork.md (settled: boxing steps without
lifted knees, foot rise <= 0.10 m - U183_DIGEST.md; step-drag - U184_DIGEST.md; open: the planted-foot skate gate, p95 wanted
<= 0.287 m/s - U185-U188), J18_THE_OTHER_SEVENTY_PERCENT.md (locomotion is most of what is on screen), J19_THE_JOINS.md,
FIGHTPLAYER2_SCOPE_S510.md (footwork makes the distance; a reference game uses long footwork takes, steps are gather-and-reach
pairs), NATURAL_SCOPE_S596.md and the THINKLIFE3 METHOD line (feet planted for seconds, boots floating: fixed in the takes).
This task follows FIGHTPLAYER2 / NATURAL: the take is the fix.

## What would a human do?
An animator blocks a boxing step from reference footage: weight shifts first, the lead foot reaches, the trail foot gathers the
same distance so the stance is unchanged, the feet never cross, the head stays level. He checks it on a side view with a floor
line and pins the planted foot. A boxing coach judges the same thing: stance kept, small steps, on the balls of the feet.

## Prefab check
Owned already: the Mixamo boxing step / side step / pivot files in Downloads (Mixamo licence, free for use in a game) and the
bought Animo pack. Nothing new is bought or downloaded in phase 1; if the census shows a gap no owned take can fill, name it in the
verdict (the owner decides purchases).

## Feedback loops
None: phase 1 measures and films existing takes and changes no game value. The one loop to avoid is tuning the ruler until the
takes pass - the reference numbers are written down first and the ruler is proven on a broken take before any verdict.

## Rules for the worker
Work in your own worktree E:/FightCamp/wt/walk2 off main (seeded). Nothing opens on the owner's monitors: open images and films
with the file tool only. Watchdog before every Godot job; RED = wait. Commit by pathspec, push your branch, merge to main only
docs/ and the three owned tool / test files. End with `RESULT: tests/walk_ruler_test.gd -> <exact pass line>` and a DONE line
naming docs/WALK2_RESULT.md. Do not ask the owner anything; write open points in the result page.

## Acceptance (phase 1)
The census, the reference numbers with their sources, the ruler table (ours beside the reference), the two films per set with
their critic reports, the verdict naming each take pass / re-author with frame ranges, and a contact sheet he can read at a glance.
