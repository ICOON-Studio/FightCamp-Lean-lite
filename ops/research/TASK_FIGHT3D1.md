# TASK FIGHT3D1 - Puncher's Chance's fight shown in 3D: the beat list + the 3D view inside the fight screen (S611)

Kind: build (game screen + a pure module). Model: Opus 5.5, high. Discipline: Godot 3D integration (SubViewport, camera,
projection), our fight3d beat player, GDScript pure modules + tests.

## Why (the owner, word for word)
"somehow you managed to make the 2d fight look even worse than the 3d fight , i do not see any reason to continue with 2d , what
do you think ?" -> Q-S294-456 "Yes, go 3D". The plan: ops/research/FIGHT3D_SCOPE_S611.md (read it whole - its METHOD line binds
you: no new 2D fight art, no new correction layer in scripts/fight3d).

## Read first
docs/REPLAY3D1_RESULT.md + REPLAY3D2_RESULT.md (the settled log -> beats -> BeatFire -> FightStage path you reuse;
scripts/fight4replay/F4BeatList.gd, Replay3D.gd), scripts/ui/mmaduel/PunchersChance.gd (_ready: the stage band, render(s, qq),
on_target), scripts/ui/mmaduel/PCStage.gd + PCClean.gd (today's 2D stage, its click zones, HUDCLEAN1's layout), scripts/rules/
mmaduel/MDTurn.gd / MDResolve.gd (the log events), FIGHTPLAYER2_SCOPE_S510.md section 3 (the v2 player), docs/HUDCLEAN1_RESULT.md.

## Do
1. MDBeatList (scripts/fight3d/md/MDBeatList.gd, pure, < 500 lines): the MMA duel's settled log between two snapshots -> the
   beats BeatFire plays (as F4BeatList does for fight4): a strike by family and zone with its result (landed / blocked / missed /
   crit), an answer (block, slip, check, step out), a step in / back / circle, the cage push, a knockdown and its stand-up, the end.
   Takedowns, ground positions and submissions: a beat that says so, shown for now by the existing 2D mat (stage_mat / PCMat)
   until phase 4 of the scope. A card -> take table; every card with no take is listed (the GAP list in the result).
2. THE 3D VIEW IN THE FIGHT SCREEN: PunchersChance's stage band (where PCStage draws today) shows a SubViewport with our
   FightStage driven through BeatFire with the v2 player (`-- fightplayer2` path) as the DEFAULT when the game has a picture;
   headless runs keep PCStage (the control arm, as Week 5's rule: 3D runs only with a picture). Both men in their MMA kit
   (BoxerBuild / FightKit, as MMAGEAR1D). The click targets (his head / body / legs, you, the floor) come from the 3D men
   projected to the screen each frame (Camera3D.unproject_position of the head / chest / hip bones) so a click on him works as it
   does on the 2D stage; the hover tint follows. The HUD stays exactly as HUDCLEAN1 left it (stage cover under 3%).
3. PACE: the beats of one turn play in order (REPLAY3D1's clock: 0.48 s a punch, 1.3 s an exchange, the knockdown with its slow
   replay); SPEED 1x / 2x in the HUD drives it; the next turn's choices open when the beats end (as the 2D stage does).
4. A switch in Options ("Fight view: 3D / Pictures"), default 3D; PCText regenerated if words change (gen_pc_text.mjs).

## Feedback loops
None in the rules (3D only shows a settled turn). Pace loop: a beat queue that falls behind - cap: one turn's beats are played
before the next turn opens.

## VISUAL GATE
Game-camera stills on the hidden desktop (`python tools/hidden_desktop.py run ...`, Godot jobs through `ops/Tools/godot_slot.py`,
never two windowed Godots at once): standing at LONG / MID / CLOSE, a landed head hit, a blocked kick, a knockdown, the click
hover on his head; both men head to feet in frame, gloves on, bare feet; a 20 s film of two turns played. Opened by you (file tool
only), nothing on the owner's screens. The GATE (scope): the 3D exchange must beat the page's pictures on his eye.

## Not allowed
No new 2D art or re-renders. No new correction layer in scripts/fight3d (METHOD FIGHTPLAYER2) - fixes go into the v2 player or
the takes, and only if needed to show a beat. Never `git add -A`, `reset --hard`, `checkout .`, `clean` or a bare stash. No rule
change (scripts/rules/mmaduel untouched).

## Work
Worktree: the one Claude names in your launch prompt (a full checkout: you need assets/). Branch fight3d1 from origin/main. Run
the Godot import before any render in a fresh worktree. Commit by explicit paths, push the branch, never merge.

## Contract
- OWNS: scripts/fight3d/md/, scripts/ui/mmaduel/PC3D.gd (new: the SubViewport stage + projected targets),
  scripts/ui/mmaduel/PunchersChance.gd (the stage switch only), scripts/ui/mmaduel/PCOptions.gd (the one switch),
  scripts/ui/mmaduel/PCText.gd (regenerated), tests/md_beatlist_test.gd, tools/fight3d1_stills.gd, docs/FIGHT3D1_RESULT.md,
  docs/fight3d1/
- RED_TEST: tests/md_beatlist_test.gd (every log event of the 64 v19t21 fixture bouts maps to a beat or a listed gap - red on main)
- REGRESSION: tests/mmaduel_screen_test.gd, tests/mmaduel_rules_match_test.gd, tests/fight4_screen_test.gd
- VISUAL: docs/fight3d1/*.png + film (opened)

Test command (one at a time, parse check first with --check-only on every edited .gd):
`python ops/Tools/godot_slot.py run --who fight3d1 -- "%LOCALAPPDATA%\Programs\Godot\Godot_v4.7.2-stable_win64.exe" --headless
--audio-driver Dummy --path . --script res://tests/md_beatlist_test.gd`

## Result
docs/FIGHT3D1_RESULT.md: the card -> take table with the gaps, the stills, the film, `RESULT: tests/md_beatlist_test.gd -> <exact
pass line>` and the screen test line. Last line `FIGHT3D1 DONE`.

## Prior research
FIGHT3D_SCOPE_S611.md, REPLAY3D1/2, FIGHTPLAYER2_SCOPE_S510 (+ CLIP_CENSUS_S512), project_reference_video_quality_bar_s600
(memory), HUDCLEAN1, MMAGEAR1D, memory feedback_fix_the_source_no_copy_view_s611.

## What would a human do?
A gameplay programmer wires the existing replay pipeline into the live fight screen first (the cheapest proof the 3D view can
carry the game), keeps the old view as a fallback switch, and lists every move that has no animation yet instead of faking it.
