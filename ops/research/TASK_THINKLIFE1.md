# THINKLIFE1 - the fighters are ALIVE while the player thinks: bounce, paw, feint, short shadow exchanges (S596)

Kind: animation + build (pictures rendered from our rig, played by the fight screen). Model: claude-opus-5-5.
Discipline: boxing (fight4 in the .exe). START AFTER WOMENART1 (it renders the women's set and edits the ring); may run
beside TIPS1 (owns different files). Read first: ops/research/WORKER_S566.md, this brief, docs/RINGANIM1_RESULT.md and
docs/PICS2D1_RESULT.md (how runs are rendered: tools/pics2d_anim.gd, set=m / set=w, art=toon), docs/WOMENART1_RESULT.md,
scripts/ui/fight4/Fight4Ring.gd (idle(), show_frame, play_scene, pace), Fight4Pics.gd / Fight4LayerData.gd, the memory
rules on animation (feedback_anim_from_research_clips_s537: every animation names the study + reference clip;
feedback_watch_pack_preview_before_recommending_s566; reference_s595_traps: 487 Mixamo clips already in his Downloads -
check before any download).

## Why (the owner, playing the .exe, 3 Dec)
"the fighters do need to be alive when player things maybe let exchange some punches showcase you blender/cascadeur
skills". Today, while he picks cards, the ring shows a held guard frame (ring.idle: one guard_bob frame) - two statues.

## Do
1. A THINK LOOP while the screen waits for his pick (and between beats when nothing plays): both men keep moving -
   rhythm bounce in stance, small steps in and out at the current range, head movement, a pawing jab that falls short, a
   feint and a flinch, a glove tap; now and then a SHORT shadow exchange at range (two or three punches that fall short or
   are caught on the gloves - nothing that LANDS: the ring must never show a scoring hit the rules did not make). Varied,
   never the same loop twice in a row, each man to his style (the pressure fighter presses and stalks, the out-fighter
   circles and pops the jab, the counter man sits and waits).
2. Pictures: render the new runs from OUR rig with our clips (the Mixamo clips on disk, Cascadeur / Blender where a clip is
   missing - Blender is on the PC; Cascadeur only if installed and free to use) for the men's set AND the women's set,
   at the same camera, ranges and art as the fight's runs. Watch each clip before choosing it (contact sheet, file tool).
   Keep the pack growth small (say the MB; at most +60 MB a set).
3. Fight4Ring plays the loop at the page's pace; it stops the instant a beat plays and the beat starts from where the men
   stand (no pop); nothing near the fighters, no text.
4. Test: fight4_screen_test - while waiting for a pick the ring changes frame over 3 s (`LIFE frames=N>1 lands=0`), no
   think-loop run is a landed punch, the first beat after it starts clean. fight4_career / she / rules_match stay 0.
5. A short film (hidden desktop, ~15 s of the screen waiting for a pick, men's and women's bout) + stills; OPEN them;
   ops/previews/s596_thinklife/; review board; SendUserFile is the main session's job.

## Feedback loops
None (pictures only; no rule reads them).

## Not allowed
No rules edit. No shown punch that lands. No new body model (MetaHuman rig only, never MPFB / generator bodies). No purchase.
No export. No questions. Nothing on his monitors; no Godot render while ArcheAgeChronicles or FightCamp.exe runs.

## Contract
- OWNS: scripts/ui/fight4/Fight4Ring.gd (idle / think loop), scripts/ui/fight4/Fight4Life.gd (new), Fight4Pics.gd (run list
  additions), tools/pics2d_*.gd (args only), assets/fight4/men/ + assets/fight4/women/ (new runs only),
  tests/fight4_screen_test.gd, ops/previews/s596_thinklife/, docs/THINKLIFE1_RESULT.md
- RED_TEST: fight4_screen_test -> `LIFE frames=N>1 lands=0` (red today: one held frame)
- REGRESSION: fight4_screen_test 0, RUNS missing=0; fight4_career / she / rules_match 0

## Prior research
RINGANIM1 / PICS2D1 (render route and timings), the S595 kick-clip finding (clips already on disk), ANIMOANS1 (Animo pack bake).

## What would a human do?
What every fight game does at the select screen: the fighters bounce, paw and feint so the ring breathes while you choose.

## Prefab check
Mixamo clips already on disk; the Animo pack (baked, S591); our rig.

## End
docs/THINKLIFE1_RESULT.md (runs added, clips used and why, MB added, pass lines, film path). Last line `THINKLIFE1 DONE`.
Commit by pathspec (the new webp runs too), push, stop.

## Video critic on today's film (S596, Gemini 4 Neon watched ops/previews/s596_fight4b/exchange.mp4; its notes, checked)
Read ops/research/VIDEOCRITIC_FIGHT4_S596.md. In this task's reach: (1) both men FREEZE while "IRON IS CHOOSING" -
this task's whole point; (2) they SNAP to a stiff neutral guard between beats - blend the end of one beat into the next
pose (hold the follow-through ~150 ms, then ease) instead of a cut; (3) feet glued flat, no stance bounce - the bounce is
yours. NOT yours (queued to the animation scope): poses that contradict the log (slip shown as standing, "Block low" with
gloves high, "no defence" in a high guard), gloves through forearms at Close, one shadow under the hips.
CHECK YOUR OWN WORK WITH IT: record a 20 s film of the thinking wait on the hidden desktop, then run
`agy -p "<the DEFAULT_BRIEF from ops/Tools/video_critic.py, plus: judge only the idle life while a fighter chooses>" --model gemini-4-neon-high --add-dir <film dir> --print-timeout 840s`
and put its notes + your answer to each in your result. Its small-number reads are unreliable (it invented a bar bug):
check any HUD number it quotes on a frame.

## Owner, 3 Dec (on "a 2D replay from our own rendered pictures gets there faster than 3D"): "ok but make it look real ,
## the fighters as i asked can hop while player thinks etc"
LOOK REAL is the bar: a real boxer's rhythm, not a loop - weight rocking front foot to back, heels light, small knee bend,
the lead hand pawing, shoulders rolling, the occasional half-step or feint, breathing heavier when tired, each style its own
rhythm (out-fighter bounces on the toes, pressure fighter stalks flat-footed and forward, counter-puncher still and sitting).
Two men never in step with each other. Take real numbers: bounce rate (~2 a second on the toes), height, step length, from
reference - FILMANIM1 (running beside you, tab c20) generates a "guard bounce while waiting" Higgsfield clip under
ops/previews/s596_filmanim/; use it if it is there, else find real footage numbers (research/topics/pace_calibration.md).
SHARED FILES with FILMANIM1 (it renders runs too): tools/pics2d_anim.gd ADDITIONS only, never rewrite its lines; new runs only
in assets/fight4/; tests/fight4_screen_test.gd add your own checks at the end (TIPS1 adds too) - `git pull --rebase` before
each commit, commit by pathspec. Check it with the video critic (agy, gemini-4-neon-high) on a 20 s film of the thinking wait.
