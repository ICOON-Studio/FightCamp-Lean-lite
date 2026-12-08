# S609 handover (written 2026-12-08 by S608, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## THE NAME: Puncher's Chance (never "MMA Duel" / "Ring Switches" to him). Internal ids keep mmaduel / MD*.

## HIS DIRECTION (S607-S608, quote it)
- "the web page is just for me and friends to test you should be focus on building a AAA ufc6-like quality fight": the GODOT game is
  the product; the page (proto/mmaduel/web) is the test bench and the spec; page and .exe stay in step ("do the same for the exe").
- After every checked page merge: `python ops/Tools/publish_test_page.py` ON ITS OWN (check its PUBLISHED line).
- "do not use ludo for art, i want you to make your own" - code-drawn or our renders; no generators, no downloads for the MMA glove.
- "fix gloves if it is mma fight do not use the boxing gear , make mma gloves and later we will specialize in other disciplines
  equipment depending on fight" -> MMAGEAR1 (briefed, not started: disk).
- "let me know when the fixes are on , so you can play a small tourney and rating/butesting and improving the decks and the fight"
  -> TOURNEY1 (running). He was told the fixes are on (v0.607.6 online, then v0.608.1).
- "i want smooth transition of the camera when the fight goes to the ground from top down and the same smoothness when they stand
  up" -> GROUNDART1 (merged, page v0.608.1 online), GROUNDART1B (the .exe, running).
- API credit: $152.51 "API credit (Ultra)" (Agent SDK / API, expires 3 Jan 2027). Spent S608: REVIEWFIX1 $11.45, GROUNDART1 $27.85;
  TOURNEY1 (cap $40) and GROUNDART1B (cap $15) running. Run SDK workers from Bash (memory reference_s608_traps).
- Weekly Claude limit ~85% at S608 end, resets Thu 10 Dec 16:00.

## RUNNING (collect them; they are yours)
- TOURNEY1 - Agent SDK (API credit, $40), log E:/FightCamp/tmp/tourney1_sdk.log; Part A on main docs/tourney1, Part B branch tourney1
  in wt/combo1. Collect: its Part A table + bugs; Part B arms measured on the instrument; a TEST 1.6 only through flags / rulings;
  merge by diff after check_workflow; publish; tell him the before/after.
- ANSWER3 - console worker, tab c8, wt/answer2 branch answer3 (a Read earns a second answer: Boxer fix probe, then rulings + page +
  game). Collect: docs/ANSWER3_RESULT.md, stills page + game opened, check_web v14/v15, match tests, publish, export.
- GROUNDART1B - Agent SDK (API credit, $15), log E:/FightCamp/tmp/groundart1b_sdk.log, wt/groundart1 branch groundart1b (the ground
  frames + camera in the .exe). Collect: screen test, game-v-page pairs opened, merge, `sh tools/export.sh`, WHAT_TO_TRY line.

## NEXT (in order)
1. Collect the three above. After GROUNDART1B: export the .exe (the game's version text already says 0.608.1).
2. MMAGEAR1 (ops/research/TASK_MMAGEAR1.md) when E: allows a run: stage 1 = glove close stills to HIM before any re-render.
3. ANIM30A (the 16 standing first-30 pieces) after disk room; his filming session (round start, cage, head kick) + Rokoko $12 after.
4. His board answers: Q-439 (the critics' five changes), Q-440 (the puncher's chance: build as is / knockdowns worth more / drop).

## OPEN QUESTIONS TO HIM (chat, not the board)
- Disk: may I delete raw probe rows of merged runs in E:/FightCamp/wt_tmp (GUARDPOOL1, SIGNATURE1, WALK2B-7, video_critic, ~5.1 GB)
  and stop the idle V15MIX1 worker (claude PID 17816, 2.5 GB worktree)? E: sat at 9.8-10.6 GB all S608 (RED under 10).
- Arena's mirror push (`lite_mirror.py push --lean`) was refused by the classifier; Arena needs his OK to join TOURNEY1.

## DONE IN S608
- Collected: GROUNDFIX7 (Ziva, ground positions 165/203, moves 89/195), ANSWER2 (two answers measured -> Q-438), MMAPORT4 (game =
  page v0.607.5 + the Gauntlet), COMEBACK1 (safe but rare -> Q-440), REVIEWFIX1 (ten defects, v0.607.6), GROUNDART1 (v0.608.1).
- REVIEW608: three critics played the build, 5 / 6 / 6.5 of 10 (docs/review608/SUMMARY.md), 10/10 drawings on 8787/review.
- Briefs: COMEBACK1, ANIM30A, ANSWER3, REVIEW608, REVIEWFIX1, GROUNDART1(B), MMAGEAR1, TOURNEY1. Critic pack: the current game.
- Board cleaned (31 landed rows out of working-now); DEFENCE7 parked (old card fight); docs/animlib/.gdignore.

## TRAPS (S608) - memory reference_s608_traps
- SDK workers only from Bash (terminal Python lacks anyio). Retire job needs `worktree` / `branch` on run records. Import before screen
  tests on main after new assets. Grok bots refused (Ultra subscription). Claude-in-Chrome: my own window only (closed his tab twice).
