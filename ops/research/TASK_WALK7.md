# WALK7 - walking, round 7: a FAIR FILM first (the same tool, main v the new set, critics blind), then one take fix (S600)

Kind: one measurement, a film-tool repair, a blind A/B, then one take fix. Godot + Cascadeur.
Model: claude-opus-5-5.
Discipline: boxing footwork (FREE PLAY's walk; the practice room waits on it).
Owner S598: "i still have not seen a good simple walking animation from you are you sure we are ready for that ?" Owner S599:
"Fix the stop first". Owner S537: before / after films on a fixed side camera, never a claim from numbers.

## METHOD (quote in the result)
THE TAKE IS THE FIX, THE GAME MUST PLAY THE TAKE - AND THE FILM MUST SHOW THE GAME. Three rounds (WALK4, 5, 6) were judged on
films made by DIFFERENT tools and by critics who knew which film was "after". WALK6 (branch walk6, docs/WALK6_RESULT.md there;
read it and ops/research/TASK_WALK6.md whole first) passed every game measurement (chain-cut slide 7.3 -> 0.4 mm, no frame drawn
twice, the wait's hips sway 2.4 cm with planted feet, the weight never on a lifted foot) and its 6 fps scores still sit under
WALK4's (side 6/7/6/6 v 8/8/7/8) - while its side critic's worst note is "both feet skate about 10 cm at 00:03.33-00:03.50",
which the worker blames on the film tool moving the boxer before its black gap and the ruler does not see in the game. A score
that may be the camera's is not a verdict on the walk. THIS ROUND: (1) find what moves him there, (2) make ONE film tool,
(3) film MAIN (what the owner has: the _d takes, main's FreeBoxer) and walk6 with it, (4) score them BLIND as X and Y. Only then
(5) the one fix WALK6 named as real. NO correction layer, timer, offset or smoothing in scripts/fight3d or scripts/freeplay.

## Start from
Branch walk7 off origin/walk6 in the worktree E:/FightCamp/wt/walk2b. Cascadeur work files E:/FightCamp/wt_tmp/WALK2B. Main's
set is filmed from the main checkout itself, READ ONLY (E: has 23 GB free: no second worktree): `--path E:/FightCamp/Lean --script
<absolute path of the worktree's tools/walk7_film.gd>`, every output under E:/FightCamp/wt_tmp/WALK7; write nothing into E:/FightCamp/Lean.

## Do, in this order
1. WHAT MOVES HIM AT 3.33 s (no code touched): tools/walk7_trace.gd - through the film's own first segment, every frame: the
   boxer's root, each foot's ball, the playing take and its frame, and which code path placed the root (the film tool's segment
   change, FreeBoxer `_settle` carrying the path - WALK6 changed that line - , JoinSmoother, the take's own path). Print the
   frame and the cause of every root move over 5 mm while both feet are planted. Say plainly: the film tool, or the game.
   If it is the GAME (`_settle`), that is a WALK6 regression: remove it, tests/walk_chain_foot_test.gd gets a bar for it
   (root move with both feet planted < 5 mm a frame), red first.
2. ONE FILM TOOL: tools/walk7_film.gd (the same fixed side and front cameras and plan as tools/walk5_film.gd) - any placing of
   the boxer happens INSIDE the black gap, never on a visible frame; the trace of step 1 re-run on it prints 0 such moves. The
   circle segment: print his chest pitch and chin angle through it; if he leans back more than 5 deg against the stance, name
   the line that does it (do not fix it here unless it is in a take you own).
3. FILM BOTH with that tool, the same seed and plan: MAIN (the main checkout, read only) and walk6. Four films each (side 6 fps, front
   6 fps, dense stop, dense left-right) + the leg-crop strips. Name them X and Y by a coin you write down in
   docs/walk7/key.txt - the critics never see the key, the branch names, "before" or "after".
4. BLIND CRITICS: the briefs of docs/walk6/ copied to docs/walk7/ with every hint of order removed; a fresh critic per film per
   set (8 reviews), one frame folder each, no fun score, each ends with its list to 10. Table: X v Y per axis, then the key.
   RESULT A: does walk6 beat main on every axis, tie, or lose - on the same tool.
5. THE ONE REAL FIX (takes, Cascadeur): the hips' travel ends one frame before the trailing foot lands (hips speed 8 -> 1 px in
   one picture). Ease the hip curve out so it arrives WITH the trailing plant, and put the 1.2 cm absorb on the plant frame.
   Bars: hips speed never drops more than half in one frame inside a step; step time <= 0.60 s; torso <= 12 mm a frame; every
   WALK6 bar still holds. Film it with the tool of 2 as set Z, the same four blind critics v the better of X / Y.
6. PASS = set Z (or walk6 as it is, if 5 does not help) scores no axis under MAIN's on the blind films AND 7 or more on every
   dense axis. Two rounds of step 5 at most.

## Feedback loops
- A later hip arrival -> the hips still move as the foot plants -> the planted foot slides or the torso bar (12 mm a frame) fails
  -> a shorter step or a longer one (> 0.60 s): read hips speed, foot slide, torso and step time together after every take change.
- A blind A/B with two fresh critics per film is noisy (+/- 1 a critic): a set "beats" another only by the SUM over the four
  films' axes, and any single axis apart by 2 or more is printed with the critic's sentence for it.
- A film tool that hides the placing in the gap could also hide a real skate: the trace of step 1 runs on the GAME path too
  (FREE PLAY driven by keys, no film tool) and must print the same foot numbers as the film.
One trial first: step 1 on the first segment only, before any film.

## OWNED FILES
tools/walk7_*.gd (new, under 300 lines each), scripts/freeplay/FreeBoxer.gd (ONLY if step 1 names a WALK6 line: under 20
lines, said in the result), assets/anim/baked/steps/st_*_g.res (+ FreeKeys.gd take names), assets/data/foot_db.json (those
rows), ops/Tools/cascadeur/walk7/ (new), tests/walk_chain_foot_test.gd (one bar), docs/walk7/, docs/WALK7_RESULT.md. NOT
scripts/fight3d, NOT scripts/ui/fight4. Commit by pathspec, push branch walk7, do NOT merge to main (Claude opens the films and
strips, then merges by diff and puts MAIN v the new set in front of the owner).

## Test command
python ops/Tools/godot_slot.py run --who WALK7 -- <godot> --headless --audio-driver Dummy --path . --script res://tests/walk_chain_foot_test.gd

## Contract
- OWNS: docs/WALK7_RESULT.md, tools/walk7_film.gd, tools/walk7_trace.gd
- RED_TEST: tools/walk7_trace.gd on walk6 with tools/walk5_film.gd (prints the root move near 3.33 s and its cause)
- REGRESSION: tests/walk_chain_foot_test.gd, tests/walk_stop_test.gd, tests/walk_knee_test.gd, tests/walk_ruler_test.gd, tests/freeplay_test.gd, tests/ring_steps_test.gd, tests/freeplay_frame_order_test.gd
- VISUAL: docs/walk7/ (X / Y / Z films, the leg-crop strips, one side-by-side film MAIN v the best set on the fixed side camera, 10-20 s, for the owner)

## Prior research
Followed: docs/WALK6_RESULT.md ("What the critics still see" 1 and 4 are this brief), docs/WALK5_RESULT.md, docs/WALK4_RESULT.md
(main's set and its 6 fps scores), the S537 owner rule on before / after films (memory: fixed side camera, never claim from
numbers), ops/research/GDSCRIPT_TRAPS.md. Run `python ops/Tools/prior_research.py blind critic film tool camera skate` and name
what it adds.

## What would a human do?
An animator who is told "it skates" and whose ruler says it does not first checks the camera rig: he plays the same shot of the
old and the new walk through one rig and shows them to someone who does not know which is which.

## Prefab check
tools/walk5_film.gd + tools/walk_film.gd (the plan and cameras), tools/walk6_foot.gd (per-foot track), tools/walk5_pop.gd,
tools/video_critic_frames.py, ops/Tools/cascadeur/walk6/ (curves, authoring, bake), the critic briefs in docs/walk6/.
PC rules: nothing opens on the monitors; windowed Godot only through tools/hidden_desktop.py; Godot jobs through
ops/Tools/godot_slot.py; the watchdog before each heavy job; one filmer at a time on this screen.

## Acceptance
Step 1's cause line; the film tool's 0-moves line; the blind table with the key; step 5's bars; every regression test's own pass
line; the films and strips; pushed. `RESULT:` lines. Print WALK7 DONE or WALK7 FAILED: <bar>.
