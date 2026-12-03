# THINKLIFE4 - the waiting fighters, round 4: fix the LOOP TAKES themselves (feet, shadows, poses), not the scheduling (S596)

Kind: animation (rig renders) + build. Model: claude-opus-5-5. Discipline: boxing (fight4 in the .exe). Read first:
ops/research/WORKER_S566.md, this brief, docs/THINKLIFE3_RESULT.md WHOLE (section 6 is this task), its critiques
ops/previews/s596_thinklife3/r5_*.critic.md + r6_*.critic.md, tools/pics2d_life.gd, tools/video_critic_frames.py (the critic),
ops/research/TASK_THINKLIFE1.md (the owner's "make it look real" section).

## METHOD (S596, THINKLIFE3 -> NEXT_SESSION_PROMPT)
Three rounds of scheduling (when a man steps, reacts, settles) moved idle life 4 -> 3 -> 5/10; feet and ground sat at 3/10 every
round. The critic names the cause in the TAKES: feet planted for seconds with only the hips swaying. No new beat, timer or
offset layer in Fight4Life / Fight4Ring this round - the work is in the rendered loops.

## Do (THINKLIFE3 section 6, in order)
1. FEET THAT WORK: re-author the hop / stalk / sit / bounce loop takes in tools/pics2d_life.gd with IK-pinned feet, knee bend
   with the weight shift, a rear-heel lift; the out-fighter on a constant small toe bounce (both heels up, ~2 a second). Look at
   real footage first: the Higgsfield "guard bounce while waiting" motion reference from FILMANIM1
   (ops/previews/s596_filmanim/motion/) and the Mixamo / Animo idles already on disk (C:\Users\user\Downloads - check first).
2. SHADOWS UNDER THEIR BOOTS: cap the foot lift at ~10 px in the takes, or draw each shadow from its own boot per picture
   (tools/pics2d_life_feet.py) - a boot never floats 30-50 px over its shadow.
3. NO EXACT HOME POSE: per-beat jitter (hip / guard / head), or start each beat from the live pose - no two beats start on the
   same picture.
4. ONE-HAND PAWS: re-pose the jabfeint / level takes with the rear glove pinned at the chin.
5. STRAY HIT BURST: a hit effect fires at ~17.0 s of the wait film with nobody punching - find it (Fight4Fx / the ring) and stop
   it; a check line in tests/fight4_life_check.gd (no hit effect while the wait plays).
6. Re-film (tools/pics2d_life_film.gd, 20 s, men + women), score with tools/video_critic_frames.py and the same brief
   (ops/previews/s596_thinklife3/critic_brief_idle.md). BAR 7/10 idle life, feet and ground 6+. Up to three rounds; check every
   number it quotes on a frame. If 7 is not reached, say what the next step is with the critic's words.

## Not allowed
No exchange pictures (FILMANIM / WOMENART2's), no HUD, no cards, no rules. One render at a time via godot_slot. Nothing on his
monitors; Godot only via `python ops/Tools/godot_slot.py run --who THINKLIFE4 -- <cmd>`; never while ArcheAgeChronicles runs.

## Contract
- OWNS: tools/pics2d_life*.gd/.py, assets/fight4/men/life/, assets/fight4/women/life/, scripts/ui/fight4/Fight4LifeData.gd,
  Fight4FeetData.gd, Fight4Shadows.gd, Fight4Life.gd (data hooks only, no new beats), the stray hit burst's fix,
  tests/fight4_life_check.gd, ops/previews/s596_thinklife4/, docs/THINKLIFE4_RESULT.md
- REGRESSION: `TESTS="fight4_screen_test fight4_she_test fight4_career_test fight4_rules_match_test" JOBS=2 sh tools/run_tests.sh`

## End
docs/THINKLIFE4_RESULT.md (each round's scores and notes, what changed in the takes, pass lines, films). Last line
`THINKLIFE4 DONE`. `git pull --rebase` (never --autostash), commit your paths by pathspec, push, stop.
