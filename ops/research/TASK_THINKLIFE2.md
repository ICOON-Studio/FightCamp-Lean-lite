# THINKLIFE2 - the waiting fighters, round 2: from 4/10 to 7+ on the video critic (S596)

Kind: animation + build. Model: claude-opus-5-5. Discipline: boxing (fight4 in the .exe). Read first:
ops/research/WORKER_S566.md, this brief, docs/THINKLIFE1_RESULT.md WHOLE ("Not done / next"), its critic notes
ops/previews/s596_thinklife/critic_round1.md + critic_round2.md, ops/research/TASK_THINKLIFE1.md (the owner's "make it look
real" section), docs/FILMANIM1_RESULT.md if it has landed (its Higgsfield "guard bounce while waiting" reference and the
gap list) - FILMANIM1 may still be running beside you: shared render tools ADDITIONS only, new runs only.

## Why
The owner: "the fighters do need to be alive when player thinks"; "ok but make it look real , the fighters as i asked can hop
while player thinks etc". THINKLIFE1 put each man on his own clock and style; Gemini 4 Neon scored the wait 4/10: feet bolted,
no micro-steps, no reaction when the other paws, no contact shadows.

## Do
1. HALF-STEPS: render one-man step layers (pics2d_anim_more step_in / back_off, layers=1 solo=1) for both sets; the pressure
   fighter stalks a half step in and back, the out-fighter drifts out and circles, the counter-puncher shifts weight. The
   ring keeps both men inside their Range's spacing (no drift across exchanges).
2. REACTIONS: a lone paw or feint makes the other man's guard tighten or his head move (an ans_blockhigh / slip start, 3
   pictures and back); a glove tap if a clip exists on disk (Punch Pro / Animo / Mixamo in C:\Users\user\Downloads - check).
3. CONTACT SHADOWS: a soft shadow under each boot that follows the foot (heels lift = shadow shrinks), replacing the one oval
   under the hips IF that oval is drawn by the ring layer you own (Fight4Ring.gd); else write exactly where it is drawn.
4. TEMPO: hurt men breathe (done); tired men (stamina under 30%) slow to ~1.2 bounces a second and drop the lead hand a little.
5. VIDEO CRITIC: same 20 s film as THINKLIFE1 (tools/pics2d_life_film.gd) + agy gemini-4-neon-high, idle-life brief. BAR:
   idle life 7/10 or better. Up to three rounds; each round's notes + your answer in the result. Check any number it quotes.
6. Tests: the LIFE line gains steps=N reacts=N shadows=1; FIGHT4_SCREEN / CAREER / SHE / RULES_MATCH stay 0. The screen test is
   over 500 lines: put your checks in tests/fight4_life_check.gd (called from the screen test with one line), and move
   THINKLIFE1's _life_check there too.

## Not allowed
No change to the exchange itself (the beats), the HUD or the cards. Nothing on his monitors; Godot only via
`python ops/Tools/godot_slot.py run --who THINKLIFE2 -- <cmd>`; never while ArcheAgeChronicles runs. No questions.

## Contract
- OWNS: scripts/ui/fight4/Fight4Ring.gd, Fight4Life.gd, Fight4LifeData.gd, tools/pics2d_life*.gd/.py, assets/fight4/men/life/,
  assets/fight4/women/life/ (+ new one-man step runs), tests/fight4_life_check.gd (new), the call line in
  tests/fight4_screen_test.gd, ops/previews/s596_thinklife2/, docs/THINKLIFE2_RESULT.md
- REGRESSION: `TESTS="fight4_screen_test fight4_she_test fight4_career_test fight4_rules_match_test" JOBS=2 sh tools/run_tests.sh`

## End
docs/THINKLIFE2_RESULT.md (critic rounds and score, the pass lines, the stills). Last line `THINKLIFE2 DONE`. Commit by
pathspec, push, stop.
