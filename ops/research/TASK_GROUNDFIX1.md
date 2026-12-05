# GROUNDFIX1 - ONE ground move authored clean on our men, and the hours it took (S601; a measurement, nothing enters the game)

Kind: animation authoring trial + measurement (one recording; no rule changes, nothing installed in the fight).
Model: claude-opus-5-5.
Discipline: BJJ animation (two bodies in contact) and tooling.
Owner (5 Dec), asked "Does the top-down view with that camera move look right to you, so I go on to the one-move fix?":
"yes it looks fine". Earlier the same day: "can you make them [the missing takedown animations] ... how long it takes ... can it
be a skill".
Why (METHOD, quote it in the result): GROUNDVIEW1 COUNTED 13 OF 195 RECORDINGS CLEAN ON OUR MEN (docs/GROUNDVIEW1_RESULT.md):
the stick-figure data is thinner than our bodies, limbs sit 5-17 cm inside the other man in 182. The top-down camera does not
hide it. Before anyone promises the ground, we need ONE move fixed by hand-authoring and the honest hours, so the whole job
(about 15 moves for a first set, 182 in all) can be sized. This is a measurement of a method, not a fix layer.

## Decided by Claude (say so in the result)
1. THE MOVE: transition 989, the shrimp escape from under side control (position 99 -> recovering guard). Today: torso 0.0 cm,
   a parked limb 5.3 cm inside (forearmL at 0.60 s) - over the 2 cm bar. If 989 turns out clean after a re-measure, take the
   worst card of the escape path instead (990 / 695 / 736: the path's worst is forearmR 15.2 cm at 4.53 s) and say so.
2. AUTHORED DATA, NOT A RUNTIME LAYER: the fix is a corrected copy of the recording's frames (joint positions of both men),
   saved as its own file (assets/grapplemap/authored/989.json, same frame format, with a note of the source id and what was
   moved). GrapplePlayer plays it in place of the map's recording through a lookup by id that you add in your own tool only -
   scripts/grapple is NOT edited this round. No per-frame push-apart solver at play time: GRAPPLEFIX1's table shows that road
   (ops/research/GRAPPLEFIX1_TABLE.md); read it and say why this differs.
3. HOW: a small authoring tool (tools/groundfix1_author.py, or .gd) that (a) finds every frame where a limb or torso of one man
   is inside the other over the bars, using the SAME measure as tools/grapple_orbit.gd, (b) lets you move the offending joints
   (wrist / elbow / knee / ankle, and the hips if needed) by keyed offsets on a few frames, eased between keys, keeping bone
   lengths and the hands' / feet's contact points where they grip or post, (c) re-measures. You key it by looking at the frames:
   render top and side stills of each bad moment (hidden desktop), open them, place the keys, render again.
4. KEEP THE CLOCK: write down wall-clock minutes for each part as you go - building the tool (one-off), finding the bad frames,
   keying, re-rendering, checking. The result reports: minutes for this move with the tool already built, and the one-off tool
   minutes apart. Do not round in our favour; if it took three passes, say three.
5. BARS (GRAPPLEFIX1's own, unchanged): torso inside torso <= 3 cm, a limb parked inside <= 2 cm, pop <= 3 cm between frames,
   joins to the next recordings (988/990 side) <= 1 cm, and the move still READS as a shrimp: hips out, knee in, frame on the
   neck or hip. A fix that passes the numbers by pulling the men apart so nothing touches is a FAIL - contact is the move.
6. THE FILM: before / after, the same top-down camera GROUNDVIEW1 used (tools/groundview1_film.gd), then the same pair from a
   fixed side camera, ONE tool, the fight's two men. Go through both as contact sheets at full size. STOP there.
7. THE SKILL QUESTION (his): at the end say plainly whether this can be a repeatable skill for the next moves - what the steps
   are, which of them need eyes on stills, and the projected hours for the first 15 moves and for all 182, from your own clock.
8. One Godot job at a time through ops/Tools/godot_slot.py, windowed only on the hidden desktop, watchdog GREEN first. Nothing
   opens on the monitors: pictures with the file tool only.

## OWNED FILES
tools/groundfix1_author.py (or .gd), tools/groundfix1_check.gd, tools/groundfix1_film.gd (may wrap groundview1_film.gd), assets/grapplemap/authored/989.json
(or the id you took), docs/GROUNDFIX1_RESULT.md, docs/groundfix1/ (contact sheets under 300 KB each),
ops/previews/s601_groundfix1/ (films, not in git). NOT yours: scripts/grapple (read only), assets/grapplemap/graph.json (never
edited), scripts/ui/fight4, proto/twohands. Worktree: E:/FightCamp/wt/kickfight3 (seeded), branch `groundfix1` off origin/main.

## Test command
TESTS="bjj_match_test bjj_mat_test file_limits_test" JOBS=2 sh tools/run_tests.sh

## Contract
- OWNS: docs/GROUNDFIX1_RESULT.md, tools/groundfix1_check.gd, assets/grapplemap/authored/989.json
- RED_TEST: tools/groundfix1_check.gd (the measuring probe, grapple_orbit's own measure on one id; red on main: no authored 989
  exists and the map's recording has a limb parked 5.3 cm inside)
- REGRESSION: tests/bjj_match_test.gd, tests/bjj_mat_test.gd, tests/file_limits_test.gd
- VISUAL: the before / after contact sheets, top and side, opened by you at full size: both men whole in frame, contact kept,
  nobody inside the other over the bars, no bent-backwards joint, no stretched limb

## Feedback loops
None in the game: nothing is wired. In the tool: moving one joint out can push another in - re-measure every limb after each
key, cap at 5 keying passes; if the bars are not met by then, STOP and report what blocks (that is a result too).
One-rep trial first: ONE bad moment (forearmL at 0.60 s) keyed, rendered and opened before the rest.

## Prior research
python ops/Tools/prior_research.py grapplemap penetration authored fix (run it). Followed: docs/GROUNDVIEW1_RESULT.md (the count,
the cards, the camera), ops/research/GRAPPLEFIX1_TABLE.md (9 of 47, the bars), ops/research/topics/paired_holds.md (two bodies
come only recorded or authored), BJJ_FILM_JUDGED_S390.md (bodies inside each other was the complaint), memory: before / after
films from a fixed side camera, one tool (S537, S600); open contact sheets before a merge (S600).
## What would a human do?
An animator cleaning mocap of two grapplers scrubs to each frame where an arm sinks into a chest, moves the elbow and wrist out
to the surface, keeps the grip where it was, and checks the frames either side. He times himself on the first one to quote the job.
## Prefab check
tools/grapple_orbit.gd (the measures), tools/groundview1_film.gd (the camera and the men), GrapplePlayer, GrappleMapDB.find,
tools/hidden_desktop.py, tools/ground_lock.py if a foot must stay planted.

## Acceptance
989 (or the named substitute) inside every bar with contact kept, proven by the tool's own numbers before and after; the films
and sheets; the clock table; the skill answer with projected hours. `RESULT:` lines. Not merged by you.
Print GROUNDFIX1 DONE or GROUNDFIX1 FAILED: <reason>.
