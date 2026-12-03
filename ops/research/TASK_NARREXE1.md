# NARREXE1 - the narrator booth in the .exe (owner S597: "put the narrator in the exe too")

Kind: build (.exe). Model: claude-opus-5-5. Discipline: boxing (fight4).
Why: he asked whether the .exe and the web page are the same; the narrator booth (headline, the chain, WHY, NEXT, LAST / TOTAL,
the round story, IRON'S PICKS, the voice lines) lives only on the web page (proto/twohands/narrate4.js, 498 lines, + its booth CSS
in fight4.html). His answer: "put the narrator in the exe too". The .exe today has only a one-line narrator (Fight4Hud.gd ~173).
Read first: ops/research/WORKER_S566.md, this brief, proto/twohands/narrate4.js whole, docs/NARRATE5_RESULT.md, NARRATE4_RESULT.md,
TASK_NARRATE6.md (the words are changing there now), docs/hudc3/exe_critic3_review.md (items 2 and 10 are about the .exe narrator).

## Part A - the words, a pure port (start now)
1. scripts/rules/fight4/F4Narrate.gd (+ a second file if past 500 lines): the same functions as narrate4.js (unitsOf, leadReason,
   onLine / onPartial / onExchange / onRound / fightStory, analyst, statusTag, roundBook, the CAST and BANK lines, plain()) reading
   the .exe's game log, giving the same text and the same voice keys. No UI in it.
2. A match test, tests/fight4_narrate_test.gd: a node dump (a small tools script beside fight4_dump.mjs, from a clean archive)
   writes every narrator output of one seeded bout (the fightnet1 bout, tests/data) -> the .exe makes its own from the same log ->
   0 differences. The voice files (snd/voice) go to assets/audio/voice (check the licence line beside them; ours).
3. NARRATE6 changes narrate4.js right now (sizes, cause before dice, NEXT with its rule). Port from main now; when NARRATE6 commits
   (`git log -1 --grep=NARRATE6`), re-sync and the match test must pass on ITS words. From then on narrate4.js and F4Narrate.gd are
   two homes of one thing (as the rules are): say so in a header line of both.
## Part B - the booth on the .exe fight screen (after HUDC4 has committed: one worker per fight screen)
4. The booth as the web's look A (his pick, Q-S294-373): the slab on the acting man's side with a 150 ms slide, the edge colour
   for who acts, NARRATE6's sizes (headline 40, body 30, LAST 24, nothing under 22 at 1080), 75%+ panels, a 24 px gap to the
   hand, nothing on or near the men (S562), the round story at the bell, LAST clearing at the first punch. It replaces the
   one-line narrator; one headline per event with HUDC4's slab (do not say the punch twice).
5. The voice lines play through the game's audio bus (off in tests: Dummy driver).
6. Stills 1920x1080 + 945 on the hidden desktop (tools/fight4_still.gd) of: a landed crit, a blocked combination, the bell;
   fight4_screen_test green; the watch screen (Fight4Watch) shows the same booth.

## OWNED FILES
Part A: scripts/rules/fight4/F4Narrate*.gd, tests/fight4_narrate_test.gd, the node dump script, assets/audio/voice/.
Part B: a new scripts/ui/fight4/Fight4Booth.gd + the hook lines in Fight4Screen.gd / Fight4Hud.gd / Fight4Watch.gd (the old
one-liner out), docs/NARREXE1_RESULT.md, docs/narrexe1/. Not narrate4.js (NARRATE6's), not card files, no rules change.
Godot only through `python ops/Tools/godot_slot.py run --who narrexe1 -- <cmd>` (never with timeout); stills on the hidden
desktop; nothing opens on his monitors. Own clean worktree off main (main holds SHARPMEN's uncommitted pictures).
Commit by pathspec (git commit -- <files>). If ArcheAge runs and RAM passes 85%, pause.

## Then
The match test 0 diffs on NARRATE6's words, the stills opened, fight4_screen_test + fight4_watch_test green. Print for the main
session the command for ONE fresh critic with ops/previews/s597_narrate3/critic_brief_a.md on .exe stills / a film (bar 7 on all
four, no fun score). Tell the main session to export.

## Prior research
NARRATE1-6, HUDC2-4 (the .exe narrator line), the rules port (scripts/rules/fight4 = fight4_rules.mjs, 0-diff match tests).

## What would a human do?
One commentary engine, two front ends: the words are written once and both screens show them.

## Prefab check
Our own narrator.

## Feedback loops
None: words beside the fight; the rules never read them.

## Acceptance
Part A 0 diffs, Part B in the .exe and the watch screen, tests green, a fresh critic 7+ on all four.
