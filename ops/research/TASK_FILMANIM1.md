# FILMANIM1 - spend Higgsfield before it ends, use the bought animations, make the card fight move like a fight film (S596)

Kind: animation + research (2D runs rendered from our rig; Higgsfield generations). Model: claude-opus-5-5.
Discipline: boxing (fight4 in the .exe). Next free PC seat (before CARDART4). May run beside TIPS1: do NOT edit
scripts/ui/fight4/*.gd (TIPS1 owns them) - new runs land as data the screen already reads (Fight4LayerData / pics2d runs).
Read first: ops/research/WORKER_S566.md, this brief, ops/research/VIDEOCRITIC_FIGHT4_S596.md (Gemini 4 Neon watched our
fight film: 2.5/10, defects with times - its HUD numbers are unreliable, its motion notes hold), docs/ANIMOANS1_RESULT.md +
docs/ANIMOCLOSE1_RESULT.md (the bought Animo pack baked onto our boxer: tools/animo_bake.gd), docs/PICS2D1_RESULT.md and
docs/RINGANIM1_RESULT.md (how runs are rendered: tools/pics2d_anim.gd, set=m / set=w, art=toon), docs/WOMENART1_RESULT.md,
ops/research/HUDFX_SCOPE_S596.md (effects are HUDFX3's - do not build effects here), memory notes on Higgsfield
(MEMORY_ARCHIVE.md: reference_higgsfield, project_two_body_motion_workflow "the suit route", project_higgsfield_mma_study).

## Why (the owner, 3 Dec)
"keep improving animations , we have higsfield susbcription ending need to use it before they expire , use the animations
we purasched and tell what else is missing to make movie-prop like 2d or 3d fight video".

## Do
0. HIGGSFIELD FIRST (it expires): enable the Higgsfield connector for your session if it is off; read the balance, the plan
   and the date the credits end; write them at the top of your result. Spend the credits by that date, in this order, each
   batch priced first (estimate_*_cost) and logged (what, credits, file):
   a. MOTION REFERENCE for what no pack has (the suit route: one plain suited boxer on a plain floor, side camera, 4-6 s,
      one move per clip): head snap from a jab / from a hook / from an uppercut, body shot fold, stagger back, knockdown
      fall and get-up, slip under a hook with the punch passing, a step-in with weight transfer, a pivot on a hook, a
      three-punch combination that FLOWS (no return to guard between punches), guard bounce while waiting. Pose-track each
      (the suit route's tracker) and retarget ONE onto our rig on the hidden desktop to prove the route; list the rest.
   b. ONE CINEMATIC TEST from OUR OWN stills only (image-to-video): the knockdown from ops/previews/s596_fight4w/ or
      s596_fight4b/ as a 4-6 s slow-motion replay with a push-in - to show the owner what a "movie" replay of our fight looks
      like and how far the faces / kit drift. Never a real person's or brand's likeness.
   c. If credits remain: impact flipbooks (glove impact flash, sweat spray, camera flashes) as images on black for HUDFX3
      (save under ops/previews/s596_filmanim/vfx/, not in assets).
   All generations land under ops/previews/s596_filmanim/ (git-ignored) with a README listing licence terms of the plan.
1. THE BOUGHT ANIMATIONS: list every take in the Animo pack and the Mixamo clips already in C:\Users\user\Downloads (487 -
   check before any download) against the gap list in step 3. Bake the matches with tools/animo_bake.gd onto our boxer and
   render them as runs (pics2d_anim.gd, set=m and set=w): first the four Gemini found worst - a landed head punch with no
   reaction, the body shot with no fold, the slip shown standing, "Block low" shown with gloves high. Each run's picture must
   AGREE with the log line it plays (slip = off-line, block low = elbows to ribs).
2. FLOW: between beats of one exchange, hold the follow-through ~150 ms and ease into the next pose instead of snapping to
   guard (a blend frame set per pair, or the next run starting from the last pose). Measure: frames where both men stand in
   neutral guard between two punches of one combination -> 0.
3. THE GAP LIST (docs/FILMANIM1_RESULT.md, a table): what a film-like fight needs and where we stand, 2D (our rendered
   pictures) and 3D (the fight3d route; METHOD: FIGHTPLAYER2 first, no new fix layer in scripts/fight3d): contact (gloves on
   target), hit reactions by weight and target, footwork and weight, flow between punches, timing (anticipation / contact /
   recovery, hit-stop), camera (cuts, push-in, replay angle), lighting (spot, rim, flashes), effects, sound mix, faces
   (wince, mouthguard, swelling), the referee and corner, crowd. For each: today, what fixes it, which seat, cost in hours /
   credits. Recommend 2D or 3D for a "movie" replay with the reason.
4. VIDEO CRITIC: record the same 20 s exchange before and after on the hidden desktop (fixed camera, same seed), run
   `agy -p "<DEFAULT_BRIEF in ops/Tools/video_critic.py>" --model gemini-4-neon-high --add-dir <film dir> --print-timeout 840s`
   on both, put both critiques and your answer to each note in the result. Check any number it quotes on a frame.
5. Stills of the four fixed moments, opened by you (never from a thumbnail), into ops/previews/s596_filmanim/.

## Feedback loops
None (art). Credits are the cap: stop each batch when its quote exceeds what is left.

## Not allowed
No edit to scripts/ui/fight4/*.gd or scripts/fight3d. No purchase. No real person's likeness, no other game's footage. The
paid pack's files never go in git (baked output outside the repo; only rendered runs). Nothing on his monitors; Godot only
via `python ops/Tools/godot_slot.py run --who FILMANIM1 -- <cmd>`; never while ArcheAgeChronicles runs. No questions.

## Contract
- OWNS: tools/animo_bake.gd (additions), tools/pics2d_anim.gd (additions), assets/fight4/ runs it renders (new files /
  replaced runs), ops/previews/s596_filmanim/, docs/FILMANIM1_RESULT.md
- REGRESSION: `TESTS="fight4_screen_test fight4_she_test fight4_career_test" JOBS=2 sh tools/run_tests.sh` -> failures=0
  (run fight4_screen_test alone through godot_slot if it flakes under load)

## Prior research
ANIMOANS1 / ANIMOCLOSE1 results, PICS2D1, RINGANIM1, WOMENART1, VIDEOCRITIC_FIGHT4_S596, research/topics/hit_reactions.md,
the Higgsfield MMA pipeline study and the suit route (MEMORY_ARCHIVE.md).

## What would a human do?
An animation lead pulls reference for each missing move, uses the library the studio bought first, shoots reference for
the gaps, and shows the director a test of the finished look before the team builds it.

## Prefab check
The bought Animo pack, the Mixamo clips on disk, Higgsfield (paid plan, ending).

## End
docs/FILMANIM1_RESULT.md (credits spent and left, the gap table, the four fixed moments, both critiques). Last line
`FILMANIM1 DONE`. Commit by pathspec, push, stop.
