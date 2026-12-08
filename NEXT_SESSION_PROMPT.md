# S608 handover (written 2026-12-08 by S607, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## THE NAME: Puncher's Chance (never "MMA Duel" / "Ring Switches" to him). Internal ids keep mmaduel / MD*.

## HIS DIRECTION THIS SESSION (quote it)
- "the web page is just for me and friends to test you should be focus on building a AAA ufc6-like quality fight" - the GODOT game is
  the product; the page (proto/mmaduel/web, :8797/mmaduel/web/mmaduel.html) is the test bench and the spec the game copies.
- "update everything so everything is synced and we stick to the latest design ... do the same for the exe": the online test, the page
  and the .exe show the LATEST design. The .exe title now leads with PUNCHER'S CHANCE; the old card fight / decks / watch / replay are
  shelved (dimmed) with the gym career.
- "i want everything approved automaticaly available to the online test": after every checked page change run
  `python ops/Tools/publish_test_page.py` (CLAUDE.md rule). Online home = the Puncher's Chance page; old addresses redirect to it.
- "do not use ludo for art, i want you to make your own": code-drawn or our renders only. No generators.
- "also cut the 4th place in the stripe" -> slots 3 via proto/mmaduel/engine/rulings.json (his rulings ON TOP of the measured rules
  files; the Godot port applies the same file, assets/data/mmaduel_rulings.json).
- HINT button (off by default), rules picker (LIVE 1.4 / TEST 1.5; only sets not retired), EDIT HUD in Settings, a proper front end
  (intro / menu / settings / pause / corner wipe) - he liked the intro ("good job ... the intro").
- "why can i play only one card on his turn" -> one answer per turn is the rule; he said "yes" to a measured trial (ANSWER2).

## FIRST: RESTART MMAPORT4 (paused, not running)
Run 1 (tab c6, closed) stopped at 1:42 on memory (89% with his ArcheAge open) and disk (E: 11.8 GB). Saved on branch mmaport4, NOT
pushed, in E:/FightCamp/wt/mmaport4: 20df48227 (MDRun - the Gauntlet's rules, test 5271 checks / 0 failures) and 75a6a18f3 (WIP, never
parse-checked: options fix, front end, stage art, ground view, arena, show, gauntlet screens + half-imported frame files). Brief addendum
2: continue from those commits, NO import of the 2D fighter frames (img/anim / img/layers) into the game - remove the half-imported
files - the stage stays drawn + the mat from above until the 3D stage. Relaunch only when ArcheAge is closed and the watchdog is not
RED: `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\claude_cm.ps1 --model opus "You are the MMAPORT4 console worker.
Read ops/research/TASK_MMAPORT4.md whole (both addenda) ... in E:/FightCamp/wt/mmaport4 ... MMAPORT4 DONE."` in a terminal tab.

## RUNNING (collect them; they are yours)
- MMAPORT4 (after the restart above): the game catches up with the page - front end, our rendered men, card paintings,
  sounds, holo look C, the show (tale of the tape, round cards, hits, finishes), the v0.607.4 options fix, THE GAUNTLET (MDRun port).
  Brief ops/research/TASK_MMAPORT4.md (+ addendum: merge main first, match the page's latest version). Collect: check_workflow branch,
  stills godot beside web (OPEN them), merge, the touched tests on main (+ golden_path, credits, replay3d), `sh tools/export.sh`, the
  WHAT_TO_TRY top entry, then tell him.
- ANSWER2 (PC tab c5, wt/answer2, branch answer2): two answers on his turn v the control (1 answer, slots 3) on the READCARD1
  instrument: A2 / A2B1 / A2BC / A2R. Collect: docs/ANSWER2_RESULT.md, the verdict in plain words to him, ask before anything goes live.

## DONE THIS SESSION (S607)
- V15MIX1 merged (rules v15 = TEST 1.5; the Wrestler still beats all three, his Control meter worth 2.3 v bar 5).
- Page v0.607.1 -> v0.607.5: strip 3, EDIT HUD, HINT, rules picker, HOW TO PLAY + new-player tips, the ground from above (camera tilt,
  his C587), the front end (menu.mjs / menubg.mjs / menu.css), MMAART1 (rendered men, card paintings, sounds, look C + our holo),
  MMAART2 (the bout as a show, 29 own SVG assets), the v0.607.4 fix (no ground cards offered while standing after a possible KO).
- MMAPORT3 merged: Puncher's Chance in the game (page v0.607.1 level), rules v14 / v15 + rulings in GDScript (640 + 320 bouts 0 fail).
- ANIMLIB1: 140 animation pieces for the 3D fight (3 owned, 84 partial, 53 missing); first 30 = 77% of a bout; docs/ANIMLIB1_STUDY.md,
  table docs/animlib/ANIMLIB1_table.html. Filming guide for his iPhone 13 mini: https://claude.ai/artifact/QNYP7sFq7mxGC5Q6jofuvY
  (docs/animlib/filming_guide.html); his videos go to E:\FightCamp\film\S607.
- Board: TESTER CODES link (/testcodes, this PC only). .exe rebuilt 8 Dec with PUNCHER'S CHANCE leading the title.

## OPEN ON THE BOARD
- Q-S294-436: the "puncher's chance" comeback rule (measure it?).
- Q-S294-437: start the first 30 animation pieces (~$12 Rokoko Vision + 6 Cartwheel credits + a filming session)?

## NEXT (in order)
1. Collect ANSWER2 and MMAPORT4 (above). After MMAPORT4: export, publish, tell him the .exe = the page.
2. His answers to Q-436 / Q-437 -> act (Q-437 yes: brief the first-30 batch, his filming first).
3. The game's stage -> 3D at UFC 6 quality (ANIMLIB1's route: GrappleMap + Cascadeur + lifts; FIGHTPLAYER2 METHOD for fight animation).
4. Designers' split questions (one at a time): the free hint on each ?, positions, difficulty, bout length, a 2nd Read showing the feint.

## TRAPS (S607)
- Bash heredocs collapse backslashes (\n, \r) inside Python strings: use the Edit tool for any line with a backslash.
- The worker watcher must seed its "seen" list from the current heads or it misses or repeats commits.
- publish_test_page.py copies main's COMMITTED files (git show), never the working tree; a worker's uncommitted edits never go online.
- E: is AMBER (~16 GB free): retire merged worktrees (mmaport3, v15mix1) via the 30-min job; no new big copies.
- Weekly Claude limit: 75% at 7 Dec 15:35, resets 10 Dec 16:00 - three PC workers ran most of the night.
