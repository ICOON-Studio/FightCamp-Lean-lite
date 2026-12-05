# GROUNDFIX1 - ONE ground move authored clean on our men, and the minutes it took (S601)

Task: ops/research/TASK_GROUNDFIX1.md. Branch `groundfix1`, not merged. A measurement of a method: nothing enters the game,
no file in scripts/ changed, assets/grapplemap/graph.json and GrappleMap.txt untouched.

METHOD (quoted from the task): "GROUNDVIEW1 COUNTED 13 OF 195 RECORDINGS CLEAN ON OUR MEN (docs/GROUNDVIEW1_RESULT.md): the
stick-figure data is thinner than our bodies, limbs sit 5-17 cm inside the other man in 182. The top-down camera does not hide
it. Before anyone promises the ground, we need ONE move fixed by hand-authoring and the honest hours, so the whole job (about
15 moves for a first set, 182 in all) can be sized. This is a measurement of a method, not a fix layer."

## Verdict in plain words
- The shrimp escape (989) now passes every bar AS A MOVE: an arm parked inside the other man went from **8.3 cm to 1.3 cm**
  (bar 2), torso 0.0 cm (bar 3), no pop (bar 3), joins to the moves either side unchanged (0.1 cm, bar 1). Contact is kept: the
  bottom man's hands still frame on the top man, his knee still comes in to the hip, the top man's hands stay on him.
- It took **about 7 minutes of my time with the tool built** (one-off tool: about 7 more). Four keying passes, not one.
- ONE THING IT CANNOT FIX ALONE: the move STARTS in side control (position 99), and that position itself has the bottom
  man's forearm 5.3 cm inside the top man. The move may not change its first pose (that is the join to the 9 moves that end in
  side control), so when the film HOLDS the start pose (GROUNDVIEW1's card film holds it 0.4 s), the hold is over the bar:
  card-film measure 7.3 cm before -> 4.2 cm after, all of it at 0.00 s, the position, not the move. So positions must be
  authored first (once each), then the moves that start and end in them. That is in the hours below.
- Can it be a skill: **yes** (steps below). Projected: first 15 moves about **6 hours**, all 182 about **70 hours** of one
  agent seat, plus his glance at one contact sheet per move.

## Decided by Claude (task items 1-8)
1. THE MOVE: 989, as the task named. Re-measured first: it was NOT clean - 8.3 cm parked (forearmR at 0.20 s) on this
   tool's measure (GROUNDVIEW1's `count` measure, grapple_orbit.gd's numbers), 7.3 cm on GROUNDVIEW1's card film measure. The
   5.3 cm (forearmL 0.60 s) in GROUNDVIEW1's card table did not reproduce; both numbers here reproduced on repeated runs
   (identical to 0.1 cm). So 989 stayed the move.
2. AUTHORED DATA, NOT A RUNTIME LAYER: `assets/grapplemap/authored/989.json` (18 KB) is a corrected copy of the recording's
   keyframes - both men, 23 joints, the values GrappleMapDB.decode_frame gives - with its source id, the keys that made it
   and why each was placed. `tools/groundfix1_check.gd` / `groundfix1_film.gd` play it in place of the map's recording by a
   lookup by id inside the tools only (`use_authored`). scripts/grapple is not edited.
   Why this differs from GRAPPLEFIX1 (ops/research/GRAPPLEFIX1_TABLE.md): GRAPPLEFIX1 pushed the bodies apart EVERY FRAME at
   play time (GrappleDrawn placement + GrappleLimbs clearance + IK), a solver reacting to each frame: it bought numbers with
   motion - one-frame pops up to 26 cm, jerk p95 in the hundreds to 2,268, direction flips - and still passed only 9 of 47.
   Here the correction is decided ONCE, offline, on a few keys an animator would place, eased between them, the same every
   run, looked at before it is kept; nothing reacts at play time, and only the limb that is inside moves, by its own depth.
3. HOW: `tools/groundfix1_author.py` applies keys `{u, man, joint, off}` (u = the recording's keyframe index; a fractional u
   inserts a keyframe there), eased by smoothstep between keys, zero at the first and last keyframe (joins exact). A key on a
   WRIST / ANKLE moves the hand / foot rigidly and solves the elbow / knee on its old bend plane (two-bone: both bone lengths
   of that frame kept); a key on an ELBOW / KNEE moves it while the hand / foot stays (a grip or post is kept); `Hips` /
   `Body` exist, not needed here. `tools/groundfix1_check.gd` finds the bad frames with grapple_orbit.gd's own measure
   (`trace=1`: who, which limb, inside which body part, depth, the way out as a normal, the keyframe u) and re-measures.
   The keys were placed from the trace's normals and checked on top and side stills (hidden desktop, opened at full size).
   One timing fix on the way: inserted keyframes slowed the move (GrappleTiming gives each gap at least 0.18 s: 2.27 s ->
   2.96 s), so the authored copy keeps the ORIGINAL pace - an inserted keyframe plays at the time its u had.
4. KEEP THE CLOCK: the table below; nothing rounded in our favour.
5. BARS: GRAPPLEFIX1's, unchanged. Contact measured too (`touch_pct`: % of frames a limb touches the other man, gap <= 3 cm,
   inside counted as touching, so "before" is flattered).
6. THE FILM: GROUNDVIEW1's own tool and camera (groundfix1_film.gd extends groundview1_film.gd: its men mh_boxer_01 / 03, its
   ring, its top-down card camera), then the same frames from ONE fixed side camera (the fight's side view at frame 0, held).
   Contact sheets opened at full size; stopped there.
7. The skill answer: below.
8. Every Godot job through godot_slot, windowed only on the hidden desktop, watchdog GREEN (50 C, CPU 14%). Nothing opened
   on the monitors.

## The numbers (tools/groundfix1_check.gd, pure on our men, 30 fps, the same play as GROUNDVIEW1's count)
| | parked limb (bar 2 cm) | torso in (bar 3) | pop (bar 3) | joins 1322->989 / 1008->989 / 989->990 (bar 1) | pace | bars |
|---|---|---|---|---|---|---|
| before (the map's 989) | **8.3 cm** forearmR 0.20 s | 0.0 | 0.0 | 0.1 / 0.1 / 0.1 cm | 2.27 s | FAIL |
| after (authored 989) | **1.3 cm** upperarmR 0.30 s | 0.0 | 0.0 | 0.1 / 0.1 / 0.1 cm | 2.27 s | PASS |

Each limb's parked depth, before -> after: forearmR 8.3 -> 0.9, forearmL 6.4 -> 1.0, upperarmR 3.5 -> 1.3, thighR 2.4 -> 1.2 cm.
Contact (touch %, before -> after): bottom man's left frame hand 76 -> 64, right frame hand 30 -> 20, his knee (thighR) 30 -> 30;
top man's right hand 94 -> 93, right arm 53 -> 54, left hand 50 -> 37. The drop is the frames where a limb was INSIDE (counted
as touching before); no limb was pulled off the other man.
GROUNDVIEW1's card film measure (holds the start pose 0.4 s): 7.3 cm -> 4.2 cm, the 4.2 at 0.00 s = position 99 itself.
Jerk p95 (GRAPPLEFIX1's fifth bar, not one of this task's): 66 -> 84 m/s^3 (bar 60): more keys, more change of speed - a
smoothing pass belongs in the method (the bake's Gaussian, or fewer, wider keys).

What was moved (22 keys, 10 inserted keyframes, max 11.2 cm on one joint, first / last keyframe 0.00 cm), all in
docs/groundfix1/keys_989.json with a reason each:
- the bottom man's (blue) right frame hand, 6-12 cm inside the top man's chest / hip: out to the surface, early (u 0.1-0.25)
  and at the deepest (u 0.55) - his frame stays ON the top man;
- his left frame hand, 3-6 cm in: to the surface (u 0.1-1);
- his right knee, 2-4 cm into the top man's hip as it comes in: to the surface, foot stays (u 0.55-0.7) - the knee-in still reads;
- the top man's (red) right elbow across his chest / hip, 2-3 cm in: out, hand stays (u 0.25-0.9);
- the top man's right hand on his chest (u 0.9-1.1) and left hand on his head, 3-5 cm in (u 1.3-1.7): to the surface.
Nothing touched the hips: the shrimp (hips out, knee in, frame) is the recording's own.

## Look at
- docs/groundfix1/sheet_top.jpg - GROUNDVIEW1's top camera, before / after rows, 0.3 s apart (both men whole every frame,
  0 frames out of picture).
- docs/groundfix1/sheet_side.jpg - one fixed side camera, before / after rows.
- Films (not in git): ops/previews/s601_groundfix1/before_top.mp4, after_top.mp4, before_side.mp4, after_side.mp4.
Read honestly: from above the fix barely shows - the bottom man's arms are under the top man's back; that is where they were
inside him. From the side the top man's hands now sit on the head and chest instead of in them. No stretched limb, no elbow or
knee bent backwards (the two-bone solve keeps each frame's bone lengths and bend plane).

## The clock (wall-clock minutes, mine, 5 Dec 20:57-21:08; machine time is inside each line)
| part | minutes | kind |
|---|---|---|
| reading the task, GROUNDVIEW1, GRAPPLEFIX1, the measure and player code | 1.5 | one-off |
| writing check.gd + author.py, parse, the identity copy reproduces the map's 8.3 cm | 3 | one-off |
| tool fixes on the way: side camera behind the ropes, the pace fix, the contact measure, the film tool | 2.5 | one-off |
| **one-off tool total** | **7** | |
| finding the bad frames: trace + first stills, opened | 1.5 | per move |
| one-rep trial: one moment keyed (2 keys), measured, stills rendered and opened | 1 | per move |
| keying: FOUR passes (7 + 12 + 5 + 3 keys), each re-measured (6 s a run) | 2 | per move |
| before / after stills, top + side, opened | 0.5 | per move |
| films x4, the card measure, contact sheets, opened | 1.5 | per move |
| final re-measure both arms + the regression tests | 0.5 | per move |
| **this move with the tool built** | **7** | |
These are an agent's minutes: they do not include the owner looking at the sheets, and this was an easy move (5 keyframes,
2.3 s, nothing deeper than 12 cm, no torso in torso).

## The skill question: yes, it can be a repeatable skill
Steps per move (eyes = someone opens a picture):
1. `groundfix1_check.gd id=<n> trace=1` - the bars, every bad frame, its way out. Machine.
2. Top + side stills of the worst moments (`stills=`) - **eyes**: who is who, is this limb a grip / frame / post that must stay.
3. Keys from the trace's normals to depth minus 0.6-0.8 cm (contact, not clearance) - a suggestion the agent reviews; the
   helper that did this lived in my session and should move into groundfix1_author.py (`--suggest <trace>`) for the skill.
4. Author + re-measure, at most 5 passes. Machine.
5. Before / after films top + side and the contact sheets - **eyes**: contact kept, the move still reads, no stretched or
   backwards limb. Then his glance at the sheet.
6. Positions first: a move's first and last pose belong to its positions; a position over the bar (99 is 5.3 cm) is authored
   once, and every move into or out of it starts / ends on the authored pose.
Projection from this clock (one agent seat, the tool built; the 182 by how deep they go, GROUNDVIEW1 item 5):
- up to 10 cm (48 moves): 7 min each like this one; 10-15 cm (63): about 15 min (more keys, more passes); over 15 cm (71) and
  the 66 with torso in torso (Hips / Body keys): about 21 min. Moves: about 46 h.
- positions: about one per move in these families (159 moves touch 192 positions in graph.json), those over the bar about
  8 min each: about 25 h.
- **All 182: about 70 hours** of agent time (three seats in parallel by position family: about 3 days), plus the jerk smoothing
  pass, plus his glance at 182 sheets.
- **The first 15** (this proof's 3 chains and 9 cards, mostly 10-17 cm) plus their ~12 positions: **about 6 hours**.
- Risk: the hard ones may not meet the bars in 5 passes (deep torso in torso needs the whole man moved, which moves his
  grips); this round says nothing yet about those. The next honest step is one HARD move (a sweep, 15+ cm) on the same clock.

## How to make it again
    python tools/groundfix1_author.py docs/groundfix1/keys_989.json
    python ops/Tools/godot_slot.py run --who groundfix1 -- <godot.exe> --headless --path . --audio-driver Dummy \
        --script res://tools/groundfix1_check.gd -- id=989 [authored=res://assets/grapplemap/authored/989.json] [trace=1] \
        joins=1322:989,1008:989,989:990
    python ops/Tools/godot_slot.py run --who groundfix1 -- python tools/hidden_desktop.py run --timeout=300 <godot.exe> --path . \
        --windowed --resolution 1280x720 --audio-driver Dummy --script res://tools/groundfix1_film.gd -- \
        out=ops/previews/s601_groundfix1 name=after_top id=989 view=top authored=res://assets/grapplemap/authored/989.json
    (view=side for the fixed side camera; without authored= for the before arm; nofilm=1 for GROUNDVIEW1's card numbers)

RESULT: tools/groundfix1_check.gd (map's 989) -> GROUNDFIX1_CHECK FAIL 989 torso 0.0 cm, parked 8.3 cm (forearmR 0.20s), pop 0.0 cm
RESULT: tools/groundfix1_check.gd (authored 989) -> GROUNDFIX1_CHECK PASS 989 torso 0.0 cm, parked 1.3 cm (upperarmR 0.30s), pop 0.0 cm
RESULT: joins (authored) -> GV_JOIN 1322:989 0.001 m, 1008:989 0.001 m, 989:990 0.001 m
RESULT: tools/groundfix1_film.gd nofilm=1 -> card measure 7.3 cm before, 4.2 cm after (at 0.00 s: position 99's start hold)
RESULT: tools/groundfix1_film.gd -> 4 films, 92 frames each, 0 frames out of picture
RESULT: tests/bjj_match_test.gd -> PASS bjj_match_test
RESULT: tests/bjj_mat_test.gd -> PASS bjj_mat_test
RESULT: tests/file_limits_test.gd -> PASS file_limits_test
