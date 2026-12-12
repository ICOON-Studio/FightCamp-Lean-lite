# S620 handover (written 2026-12-12 by S619, Fable 5.2). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## METHOD lines (quote them in the first message)
- THE FIGHT IS REDESIGNED AND PLAYABLE (TEST 3.3, proto/mmaduel/fight2, four fighters, a run of four bouts): ops/research/FIGHT_REDESIGN_SCOPE_S617.md.
  No new card, number, synergy, perk or art in the OLD fight (proto/mmaduel/engine, scripts/rules/mmaduel); only a fault he meets while playing it.
- PLAY IT YOURSELF FIRST (his "you need to play it through yourself to find these mistakes"): whole bouts by hand on the page before he gets a version.
- "grill me when you are unsure": AskUserQuestion, plain words, 2-4 options, the pick first.
- ONE AREA: "The card fight". Practice, the run map, the arts, the menu film, the clinch wait for his word.
- GO 3D (Q-456); no correction layer in scripts/fight3d. THE NAME: Puncher's Chance. The web page is the test bench; the product is the .exe.

## WHERE IT STANDS
- HE PLAYED TEST 3.2 as BJJ (12 Dec): "make clear indication for lock-in in the hud . i can't play anything here , is it possible before
  the fight to remove /add cards from other arts ?" (on top in side control, 2 breath, three answer cards and an Armbar in hand).
- TEST 3.3 is online and on the board button (same hour): a Lock meter under the ground position, a turn with no card says why
  (one line + each greyed card + End turn pulses), the whole deck editable on the fighter screen for ONE bout (12 to 18 cards, two of a
  card), kept answers set aside down to 4 new cards (`R.minNew 4`), Read Him = 1 breath, his hand, draw 2. Everything measured:
  docs/fight2/TEST33_S619.md. Played by hand: BJJ v the Amateur Kickboxer, a tap in round 2.
- BALANCE after those changes (100 bouts a cell, level 4 / plain): Boxer v Wrestler 55 / 59, Kick v Boxer 46 / 55, Kick v Wrestler 55 / 41,
  BJJ v Boxer 57 / 63, BJJ v Wrestler 79 / 53, Kick v BJJ 49 / 54. Read Him's two cards helped everyone but the Wrestler, so Level Change
  draws a card and a dead leg resists takedowns at +25 (was 10). The one cell left: level 4 BJJ v Wrestler 79.
- OPEN QUESTION ON THE BOARD: Q-S294-470 "In a run, should you also set your deck before each bout?" (Yes, pick my cards / No, rewards
  only / Any card, any style). My pick: yes, his own cards, 12 at least. Until he answers, a run changes the deck by rewards only.
- .exe v0.609.33 still plays the OLD fight.

## DO FIRST
1. His play of TEST 3.3 and his answer to Q-S294-470: every fault he names, fixed the same hour, then a bout by hand.
2. THE PORT (the new fight in the .exe, step 1). Arena wrote it in 35 minutes (PR 495: tools/fight2/dump_fixtures.mjs, scripts/rules/fight2/F2*.gd,
   tests/fight2_rules_test.gd, tests/fight2_rules_match_test.gd, 104 fixture bouts, JS replay 0 differences) but cannot run Godot.
   Branch `fight2port1` (ed1d648fc) = its PR + my compile fixes (log() clashed with the built-in -> logev; class_name removed, explicit
   preloads; the cycle F2Fight <-> F2Cards <-> card files loads). NOT on main. Next, in this order:
   a. `git checkout fight2port1 -- scripts/rules/fight2 tests/fight2_rules_test.gd tests/fight2_rules_match_test.gd tests/fixtures/fight2 tools/fight2 assets/data/fight2_rules.json docs/FIGHT2PORT1_RESULT.md`
      (or a seeded worktree), run `python ops/Tools/godot_slot.py run --who S620 -- "$LOCALAPPDATA/Programs/Godot/Godot_v4.7.2-stable_win64.exe" --headless --audio-driver Dummy --path . --script res://tests/fight2_rules_test.gd`.
      It fails on per-turn fields read before they exist (`f.t.cards` in cost / play / end_turn: JS undefined): use `.get(key)` or give `f.t` every key.
      The test prints "0 wrong" while SCRIPT ERRORs scroll by: make it count errors.
   b. tests/fight2_rules_match_test.gd until `FIGHT2 MATCH: 104 bouts ... 0 failures` (the fixtures are from the engine BEFORE S619's changes: keep them until it matches).
   c. Port S619's JS changes (Read Him draws 2 / 3, `minNew`, any rebalance below), write `R` from the dumper, re-dump COMPACT fixtures (7.9 MB indented now), add both tests to tools/run_tests.sh, merge, close PR 495.
   d. Then the bots (bots.mjs: quick / think, clone = duplicate(true)) and run.mjs - a second Arena task once (b) is green.
3. TOURNEY2 - HE QUEUED IT (12 Dec, his "would it be a good moment to play tournament after the wrestler rebalance to see where balance stands
   and improve hud etc ?", then "Queue the tournament"). Order: (a) fix level 4 BJJ v Wrestler 79 first; (b) read proto/mmaduel/engine/tourney1 +
   ops/research/TASK_TOURNEY1.md / TASK_LEAGUECLAUDE.md (built for the OLD fight; not opened in S619) and write TASK_TOURNEY2.md for fight2;
   (c) a BOT tournament for balance (four fighters, plain and level 4, the four opponent levels, a search for the best fixed plan) on Arena or
   the laptop; (d) a PLAYED tournament for the HUD: two or three AI players each play a run by hand on the page and list every moment the
   screen did not say what happened, each ending with its list to reach 10 (they played it, so PLAY is scored too). It runs BESIDE the port.
4. The open list in docs/fight2/TEST33_S619.md: level 4 BJJ v Wrestler, the Kickboxer's 1-breath get-up from underneath, the BJJ man's thin turns on top, a real counterweight for thin decks.

## HOW IT IS BUILT (all in proto/mmaduel/fight2)
- docs/fight2/cards.json = the words (one card a line); `python docs/fight2/make.py` writes the list page AND engine/cards_text.mjs. engine/cards.mjs = what each card does.
- engine/fight.mjs = the flow: `options(s)`, `act(s, o)`; plain JSON state with its own RNG; every number in `R`.
- Checks: node check_cards.mjs (553), check_build.mjs (43), check_flow.mjs (1,200 bouts), runlab.mjs check (672). Read a bout: node show.mjs kick wres 3.
- Bench: `SHORT=1 node matrix.mjs 100 '{"rule":value}' all both` (12 cells, about 10 min on 5 cores; `box-wres,kick-wres` limits it); `node lab.mjs add|out bjj wres 80 '{}' nums`;
  `RULES='{..}' ROWS='[{"name":"..","cut":["read-him"]}]' node runlab.mjs mix box 60`. Two benches at once halve each other: run them one after another.
- Page: web/hud.mjs (the Lock block `lockRow`, the no-card line `#nomove`), web/screens.mjs (the deck editor: `deckIds`, DMIN 12 / DMAX 18 / COPIES 2; builds.mjs `b.deck`).
- By hand in the browser pane (http://127.0.0.1:8797/mmaduel/fight2/web/index.html?go=1&me=bjj&him=kick&mind=amateur&seed=21&fast=1): after each navigate define
  `window.FM = await import('/mmaduel/fight2/engine/fight.mjs')`, a `live()` that waits for `f2.U.live`, `st()` that prints both men, the place, the hand with cost and why-not, the options
  and the last log lines, and `go([{k:'card',u:7}, 'in', 'end', {k:'answer',u:11}, {k:'pick',u:2}, 'done'])` that plays a list and returns `st()`. One call a decision.

## PARKED (not lost)
- PRACTICE3 (branch practice3), MENUFILM2 (branch menufilm2), FENCEFIX1, CIFIX1 (the PR check job fails on a GitHub 403 in the check script itself, not on code). Arena NWMAP1: parked.
- RUNPROBE2 is merged (a1b4208eb): verdict NOT YET, bars 1b / 3 / 4 / 5 fail; the OLD fight's run probe, ideas only (docs/RUNPROBE2_RESULT.md).

## TRAPS
- A new rule that fills the hand: the man who moves second in a round already holds 6 cards when his first turn starts. Compare one seed with and without a rule before a long bench.
- A CSS class on the fight HUD can already belong to the fighter screen (`.mine`): check the computed width when a block overflows.
- Arena: finished in 35 min; "Was this task successful?" covers the box; never its Merge PR button. Its GDScript: log() is a built-in, class_name does not exist in a headless --script run.
- `git checkout <pr> -- paths` STAGES the files: unstage (`git restore --staged`) before committing anything else by pathspec.
- A Bash call beside one a hook rewrites (ls, cat, cp) is refused: send it alone. Board `ask`: 20 words, options 5 words, full --attach path.
- json.dump with indent on docs/fight2/cards.json destroys its one-card-a-line layout.
