# S621 handover (written 2026-12-13 by S620, Fable 5.2). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## METHOD lines (quote them in the first message)
- THE FIGHT IS REDESIGNED AND PLAYABLE (TEST 3.4, proto/mmaduel/fight2, four fighters, a run of four bouts): ops/research/FIGHT_REDESIGN_SCOPE_S617.md.
  No new card, number, synergy, perk or art in the OLD fight (proto/mmaduel/engine, scripts/rules/mmaduel); only a fault he meets while playing it.
- PLAY IT YOURSELF FIRST (his "you need to play it through yourself to find these mistakes"): whole bouts by hand on the page before he gets a version.
- "grill me when you are unsure": AskUserQuestion, plain words, 2-4 options, the pick first.
- ONE AREA: "The card fight". Practice, the run map, the arts, the menu film, the clinch wait for his word.
- GO 3D (Q-456); no correction layer in scripts/fight3d. THE NAME: Puncher's Chance. The web page is the test bench; the product is the .exe.

## WHERE IT STANDS
- HIS VERDICT ON TEST 3.3 (13 Dec): "i played the v3.3 it plays ok". "ok" is not "good": after the tournament ask what would make it better.
- Q-S294-470 ANSWERED on the board: "for now rewards only and will see later how it goes" - a run changes the deck by rewards only (as built).
- TEST 3.4 is online and on the board button: Heavy Hips takes 1 off every hold put on its owner from underneath (level 4 BJJ v Wrestler
  77 -> 65 on 200 bouts; all twelve cells 41-63); Deep Breath warns ON the card when the rest of the hand is only attacks. docs/fight2/TEST34_S620.md.
- THE PORT IS DONE AND GREEN (scripts/rules/fight2/): F2Fight (flow) + F2Turns (bell, turns) + F2Act + F2Cards* (cards) + F2Bots (the four
  minds) + F2Run + F2Builds. Tests: fight2_rules_test (31), fight2_rules_match_test (104 bouts), fight2_bots_match_test (112 bouts, ~9 min,
  `-- only=<text>` for one file), fight2_run_match_test (12 runs). All in tools/run_tests.sh.
  After ANY change to proto/mmaduel/fight2/engine: `node tools/fight2/dump_fixtures.mjs` (writes fixtures + assets/data/fight2_rules.json,
  fight2_cards.json, fight2_run.json), then the four tests; a changed card HOOK is ported by hand in F2Cards*.gd.
- .exe v0.609.33 still plays the OLD fight (not exported in S620: nothing the player sees changed).

## RUNS IN FLIGHT (yours: collect, do not relaunch)
1. TOURNEY2A - the BOT tournament for balance, Arena, chat https://arena.ai/agent/01a26c5f-f05a-7bdf-92bc-e1b80a0d1520, branch
   `arena/0a0d1520-fightcamp-lean-lite` on the lite mirror. Collect: fetch by URL (see TRAPS), read docs/TOURNEY2A_RESULT.md and the
   scripts under proto/mmaduel/fight2/engine/tourney2/, re-run ONE of its tables here (10 bouts) before trusting a number, merge by diff.
   Its arms are ideas: adopt a rule only after `SHORT=1 node matrix.mjs 100 '{...}' all both` here.
2. TOURNEY2B P1 (Opus 5.5, BJJ run first) and P2 (Sonnet 5.5, Boxer run first) - AI players playing two runs each by hand on the page,
   terminal tabs c1 / c2 OF THE S620 SESSION (that session must stay open: closing it kills them; an app restart kills them - relaunch with
   E:\FightCamp\wt_tmp\launch\launch_TOURNEY2B_P1.ps1 / _P2.ps1 through run_in_terminal, cwd E:\FightCamp\Lean). They commit only
   docs/tourney2/<name> by pathspec in the MAIN checkout and never push. Collect: read REVIEW.md, open the stills its findings point at and
   ten.png, fix each DEFECT the same hour (page first, then the port if a rule changes), put taste / scope picks to him with the stills.
3. TOURNEY2B P3 = CURSOR (his "can cursor join ?", 13 Dec): plays by the WORDS on the screen only (it cannot see images), Wrestler run
   first, hidden console, main checkout, folder docs/tourney2/P3, out file E:\FightCamp\wt\TOURNEY2B_P3_out.txt (written at the end).
   Cursor is on the FREE plan: relaunch only with `-Environment @{CURSOR_MODEL='auto'}` (ops\Tools\agent_window.ps1 + cursor_task.cmd,
   prompt E:\FightCamp\wt_tmp\launch\TOURNEY2B_P3_prompt.txt). No LOOK score from it; its section 6 is words, not a drawing.

## DO NEXT
1. Collect the three runs as they land; rank the findings (balance from A, HUD from B); a ranked list for him with stills (SendUserFile + review_add).
2. FIGHT2PORT3 - THE .EXE PLAYS THE NEW FIGHT. Read first: the page (proto/mmaduel/fight2/web: app.mjs 178 lines = the flow of a bout on
   screen, hud.mjs 95 = the HUD, screens.mjs 113 = fighter screen / deck editor / result, run.mjs 86 = the run) and the .exe's present fight
   screen (tests/mmaduel_screen_test.gd names its scripts; our 3D ring plays the exchanges). Decide: a new screen on F2Fight / F2Bots / F2Run
   that reuses the 3D ring and the card faces, the page's HUD as the spec (Lock bar, the no-card line, why-greyed, the log always open).
   Brief it with a red screen test first; one console worker; stills on the hidden desktop checked for the three screen rules (CLAUDE.md).
3. Open from hand play (docs/fight2/TEST34_S620.md): the "he goes for a HOLD" box does not say how much Lock taking it adds; a Wrestler on
   top holding only pass cards has little to do; the Kickboxer's 1-breath get-up; a thin deck's counterweight. The tournament will rank these.

## HOW IT IS BUILT (proto/mmaduel/fight2)
- docs/fight2/cards.json = the words (one card a line); `python docs/fight2/make.py` writes the list page AND engine/cards_text.mjs. engine/cards.mjs = what each card does.
- engine/fight.mjs = the flow: `options(s)`, `act(s, o)`; plain JSON state with its own RNG; every number in `R`. engine/peek.mjs = what a card
  would do now (`peek`), what it does for the other cards (`helps`), a warning before a card that kills the turn (`trap`).
- Checks: node check_cards.mjs (555), check_build.mjs (43), check_flow.mjs (1,200 bouts), runlab.mjs check (672). Read a bout: node show.mjs kick wres 3.
- Bench: `SHORT=1 node matrix.mjs 100 '{"rule":value}' all both` (12 cells, ~10 min); `node lab.mjs vs|add|out bjj wres 100 '{}'`;
  `RULES='{..}' ROWS='[..]' node runlab.mjs mix box 60`. Two benches at once halve each other.
- By hand in the browser pane (http://127.0.0.1:8797/mmaduel/fight2/web/index.html?go=1&me=wres&him=bjj&mind=amateur&seed=21&fast=1): after each
  navigate define `window.FM = await import('/mmaduel/fight2/engine/fight.mjs')`, `live()` (wait for `f2.U.live` and `FM.actor(f2.s) === 'A'`),
  `st()` (both men, place, the hand with cost and why-not, options, the last log lines), `go([{k:'card',u:7}, 'in', 'end', {k:'answer',u:11}])`
  clicking `#hand [data-u]` / `button[data-o]` / `[data-pick]`. ONE card a call and read the hand's reasons after it.

## PARKED (not lost)
- PRACTICE3 (branch practice3; scripts/freeplay/FreeBoxer.gd is 610 lines and fails tests/file_limits_test.gd), MENUFILM2 (branch menufilm2),
  FENCEFIX1, CIFIX1. Arena NWMAP1: parked.

## TRAPS
- Arena's branch is collected without waiting for its PR: `git fetch --no-write-fetch-head https://github.com/ICOON-Studio/FightCamp-Lean-lite
  "+<branch>:refs/remotes/lite/<name>"`, `git checkout lite/<name> -- <paths>`, `git restore --staged <paths>`. Never its Merge PR button.
- Arena cannot run Godot: its GDScript is run here. A brief that lists the last port's mistakes gets a port that is right first time.
- tests/file_limits_test.gd counts a file's trailing newline as a line: 499 by `wc -l` is the real limit.
- `git status -s <folder>` on ops/AgentComms floods the screen (hundreds of untracked logs): `git status -s -uno`.
- A new rule that fills the hand: the man who moves second in a round already holds 6 cards when his first turn starts. Compare one seed with and without a rule before a long bench.
- `git checkout <ref> -- paths` STAGES the files: unstage before committing anything else by pathspec.
- A Bash call beside one a hook rewrites (ls, cat, cp) is refused: send it alone. Board `ask`: 20 words, options 5 words, full --attach path.
- json.dump with indent on docs/fight2/cards.json destroys its one-card-a-line layout.
