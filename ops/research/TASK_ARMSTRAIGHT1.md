# TASK ARMSTRAIGHT1 - a landed jab or cross arrives with its arm out (the one red test of the 11 Dec nightly) (S615)

Kind: defect fix, measured first (3D view of settled rules; no rule change). Model: Opus 5.5, high. Discipline: Godot 3D
choreography on the v2 fight player (scripts/fight3d/v2), game-camera stills.

## Why
Nightly 11 Dec (commit 5f60da474): 522 pass, ONE red test - `player2_test` ARMSTRAIGHT: "a landed jab or cross arrives with
its arm out: the median is at least 90% straight (88%, least 80%, 10 punches)". Known since FIGHT3D2 (docs/FIGHT3D2_RESULT.md
section 2, 10 Dec): "a REAL fault, NOT fixed, NOT from the spacing. The same 10 punches read 91% median at rest 1.45 and 88%
at 1.75; 4 of 10 straights arrive 78-86% at both (the arm finish bends them). It passes at LONG and CLOSE." The owner set the
wider spacing himself (S611: rest 1.75 m, step-in 1.35 m) and his quality bar is whole-body punches that land
(memory project_reference_video_quality_bar_s600, project_refhit1_film_numbers_s600). A straight that lands with a bent elbow
is what he sees in every fight.

## Do
1. MEASURE FIRST, per punch (no fix before this table is in the result file). For each of the 10 landed straights of
   player2_test's round, at its contact frame: the take and its own contact distance (the clip table / ClipCensus), the
   pair's real distance, the puncher's shoulder-to-target distance against his arm length, the elbow angle of the RAW take at
   that frame and after PunchAim, how far the plan's step in (ChoreoGap) got before contact, and whether the target moved
   (a reaction or answer of the other man that started before contact). Say for each of the 4 bent ones WHICH of these bent
   it: too close at contact, a short take picked for the distance, the target pulled in, or the IK goal itself.
2. FIX AT THE SOURCE the table names - in this order of preference:
   a. the distance the plan brings him to (ChoreoGap / ChoreoRules: a straight lands at its take's own reach - the step in
      stops there, or starts later);
   b. the take the Choreographer picks for the distance it has (a shorter straight when the men are close);
   c. PunchAim's own goal (only if the table shows the goal is wrong, e.g. it aims past the surface of the head).
   NOT a new layer that straightens the elbow after the fact, and not the bar: Match.STRAIGHT_MIN stays 0.90 and the 10
   punches stay the test's own.
3. CONTROLS that must still read as before: `-- rest=1.4` and `-- rest=2.0` (PLAYER2 failures=0 today), LONG and CLOSE
   walks, head jumps (5 at LONG, 5 at MID), foot slide, REST, FLOOR, LANDS (the glove on its target - a straighter arm that
   misses is no fix).
4. The MMA view uses the same player: md_clip_test and md_kickarm_test stay green; one film of a Puncher's Chance exchange
   with a landed jab and cross, before and after.

## Feedback loops
A view of a settled log - nothing feeds the rules. View loop: the step in (ChoreoGap) sets the distance -> PunchAim bends or
stretches the arm -> a longer reach asks for a shorter step -> the rest distance and the head-jump count move. Capped by the
test's own REST arm (1.10 m floor, rest + 0.3 ceiling) and the head-jump debt (5 / 5); if a fix moves either, it is not
taken. One-rep trial before the full test: ONE of the four bent punches (name it), read frame by frame before and after.

## VISUAL GATE
Red first on main (v0.609.29): the four bent straights at their contact frame, from the GAME camera (the real fight screen
or the replay, 1920x1080, hidden desktop), both men head to feet in frame, plus one close crop of each arm. Then the same
four frames after, a contact sheet of all 10 landed straights (before row / after row), and a 10 s film of two exchanges
with a landed jab and cross (frames -> mp4, no drawtext). Open every still. The owner's eye closes it.

## Not allowed
No rule / content change. No hand-keyed take, no post-fix elbow layer, no change to the test's bar or its punches. Never
`git add -A`, `reset --hard`, `checkout .`, `clean`, a bare stash. Godot jobs through `python ops/Tools/godot_slot.py run --who
armstraight1 -- ...`, headless with `--audio-driver Dummy` for tests, windowed only on the hidden desktop
(`python tools/hidden_desktop.py run ...`), one windowed Godot at a time, `ops\Tools\pc_watchdog.ps1 -Once` before each batch
(RED = wait). Never `_console.exe`. Nothing opens on the owner's screens: images with the file tool only. No
`tools/export.sh`. No script over 500 lines (Player2.gd is at 499, Choreographer.gd at 471).

## Work
Worktree: E:/FightCamp/wt/armstraight1 (full, seeded, imported), branch armstraight1 from origin/main. Parse check before any
test. Commit by explicit paths, push the branch, never merge. Read ops/research/GDSCRIPT_TRAPS.md before writing GDScript.

## Contract
- OWNS: scripts/fight3d/v2/ChoreoGap.gd, scripts/fight3d/v2/ChoreoRules.gd, scripts/fight3d/v2/Choreographer.gd,
  scripts/fight3d/v2/PunchAim.gd, tests/player2_test.gd (a `-- arms` print of the per-punch table only; no bar change),
  tools/armstraight1_stills.gd, docs/ARMSTRAIGHT1_RESULT.md, docs/armstraight1/
- RED_TEST: tests/player2_test.gd -> `PLAYER2 failures=0` (red on main: FAIL ARMSTRAIGHT 88%, least 80%, 10 punches)
- REGRESSION: tests/player2_test.gd -- rest=1.4, tests/player2_test.gd -- rest=2.0, tests/ring_steps_test.gd,
  tests/md_clip_test.gd, tests/md_kickarm_test.gd, tests/md_beatlist_test.gd, tests/md_cagewalk_test.gd,
  tests/mmaduel_screen_test.gd, tests/fight4_replay3d_test.gd
- VISUAL: docs/armstraight1/*.png + the film and the contact sheet (opened)

## Result
docs/ARMSTRAIGHT1_RESULT.md, opening with ONE plain line for the owner; then the per-punch table (step 1), the cause in one
sentence, the fix and why it is at the source, the controls' numbers before / after, the stills, the test lines as
`RESULT: tests/<x>_test.gd -> <exact pass line>`, what is still not right. If the honest answer is "the take itself is
bent" (a capture that never straightens), say that, fix nothing in code, and name the takes to replace. Last line
`ARMSTRAIGHT1 DONE`.

## Prior research
docs/FIGHT3D2_RESULT.md section 2 (the finding, the spacing work, the ChoreoGap step-in change), 
ops/research/FIGHTPLAYER2_SCOPE_S510.md (the METHOD: no correction layer; the clip census), scripts/fight3d/v2/ChoreoRules.gd
line 139 (takes whose own contact is bent - PunchAim is not armed at their distance), memory
project_refhit1_film_numbers_s600 (real film: jab 0.3-0.8 head widths of give, cross 0.5-1.0),
feedback_overhand_elbow_out_poses_first_s600. `python ops/Tools/prior_research.py punch arm straight reach step in` first,
and say which study's verdict the work follows.

## What would a human do?
A fight animator who sees a jab land with a bent elbow does not straighten the elbow: he looks at where the feet were. He
moves the puncher back to where that punch reaches full length, or picks the shorter punch for that distance.

## Prefab check
None needed: the takes, the clip census and the player are ours; nothing new is fetched.
