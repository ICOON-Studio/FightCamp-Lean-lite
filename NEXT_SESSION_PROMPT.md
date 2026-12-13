# S622 handover (written 2026-12-13 by S621, Fable 5.2). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## METHOD lines (quote them in the first message)
- THE FIGHT IS REDESIGNED AND PLAYABLE (TEST 3.4 online, proto/mmaduel/fight2, four fighters, a run of four bouts): ops/research/FIGHT_REDESIGN_SCOPE_S617.md.
  No new card, number, synergy, perk or art in the OLD fight (proto/mmaduel/engine, scripts/rules/mmaduel); only a fault he meets while playing it.
- PLAY IT YOURSELF FIRST (his "you need to play it through yourself to find these mistakes"): whole bouts by hand on the page before he gets a version.
- "grill me when you are unsure": AskUserQuestion, plain words, 2-4 options, the pick first.
- ONE AREA: "The card fight". Practice, the run map, the arts, the menu film, the clinch wait for his word.
- GO 3D (Q-456); no correction layer in scripts/fight3d. THE NAME: Puncher's Chance. The web page is the test bench; the product is the .exe.
- A PAGE FIX WHILE AI PLAYERS PLAY goes in a side worktree and is seen on the side server (8795) first - never under a running player.

## WHERE IT STANDS (13 Dec, about 02:20)
- THE .EXE PORT, three steps (briefs in ops/research/):
  A. FIGHT2PORT3A DONE and on main (d48766dff): scripts/rules/fight2/F2Peek.gd (what a card would do now, the cards it helps, the
     warning on a card that kills the turn), F2Why.gd (why a price / damage differs), F2Words.gd (the log's line for every event, the
     end tally), F2Text.gd (the cards' words from assets/data/fight2_text.json). tests/fight2_view_match_test.gd: 16 bouts, 342
     states, 1620 card views, 4596 log lines, 0 failures (in tools/run_tests.sh). Arena did it in ten minutes, right first time.
  B. FIGHT2PORT3B DONE and on main (merge 2e7f2cdc7; 58 minutes): scenes/fight2/Fight2.tscn, scripts/ui/fight2/ (14 files), the
     title's new first item, the men standing in the 3D cage and laid on the ground by the rules. tests/fight2_screen_test.gd
     2516 checks, 0 failures (in tools/run_tests.sh). Stills beside the page's: docs/fight2port3/. docs/FIGHT2PORT3B_RESULT.md.
     OPEN: the .exe still STARTS on the old fight's front menu (scripts/ui/TitleScreen.gd `_open_pc`); the new item is on the
     title behind it. Decide where the .exe opens before he gets a build (my lean: the title, the new fight first).
  C. FIGHT2PORT3C RUNNING: Opus 5.5 console worker, terminal tab c2 OF THE S621 SESSION (keep that session open; an app restart
     kills it - relaunch: run_in_terminal, cwd E:\FightCamp\Lean, `powershell -NoProfile -ExecutionPolicy Bypass -File
     E:\FightCamp\wt_tmp\launch\launch_FIGHT2PORT3C.ps1`), worktree E:\FightCamp\wt\fight2port3b, branch fight2port3c. The men
     PLAY each exchange (scripts/fight3d/md/F2Beats.gd, F2Ring through PC3D.fire, films). Collect when it prints FIGHT2PORT3C
     DONE: run tests/fight2_beats_test.gd and fight2_screen_test.gd here, OPEN the films and contact sheets, merge by diff, then
     `sh tools/export.sh`, play whole bouts in the .exe yourself, WHAT_TO_TRY.txt.
- THE TOURNAMENT:
  P1 (Opus) LANDED: docs/tourney2/P1/REVIEW.md, ten.png. OVERALL 6 (clarity 5, control 5, look 5, depth 7, play 7). BJJ won 4 of 4
     with one plan (Trip, empty his breath, hold); the Boxer lost bout 3 three times to the BJJ man. 101 unclear moments, 12 defects.
  P2 (Sonnet) STILL PLAYING (tab c2 of the S620 session; folder docs/tourney2/P2; ~300 lines of notes, no REVIEW.md yet).
  P3 (Cursor) STOPPED ten minutes in: "Weekly usage limit reached. It resets in 3 days" - roster out_until 2026-12-16. 25 notes kept.
  TOURNEY2A (Arena, bots): still pushing to arena/0a0d1520-fightcamp-lean-lite (ladder 200 done; run, search, plans, decks,
     arms as 10-bout trials); no docs/TOURNEY2A_RESULT.md yet. Its scripts' last blocks are guarded by
     `process.argv[1]?.endsWith('/x.mjs')`: on Windows they print nothing - patch the guard at collect.
  BENCH ON THE LAPTOP (his "you can also use the laptop"): the laptop's own session "Test" (Remote Control, hostname Impact,
     12 threads) re-runs Arena's tables at full size and sends each back as a message to the session that asked (S621; if S621
     is closed the tables stay on the laptop in C:\FightCamp\rows\tourney2\ - ask "Test" for them by SendMessage). Table 1 of 6
     is in: docs/tourney2/bench/ladder-200.txt - it equals Arena's row for row. READ: levels 1 and 4 hold (41.8 to 65); the run's
     LEVEL 2 AND 3 MEN DO NOT - BJJ beats the Boxer 75 and 79.8 and the Wrestler 60 and 75.5; the level 3 Kickboxer wins 19.5
     against the Boxer and 25.5 against BJJ (S620 measured level 4 and plain only; P1 met it by hand). Still to come: worth 100,
     ladder 100, plans 100, arms 100, decks 100, search, run_played 100, and which of Arena's 10-bout numbers do not hold.
     A session he opens from the laptop's app may still run on this PC (one named "Laptop" did): only "Test" is the laptop.
- PAGE FIXES:
  ON MAIN AND ONLINE (v0.609.33 republished): the ground picture no longer switches itself off for the bout when ONE picture
     fails to arrive (P1: an empty ring, then standing men over "Side control") - proto/mmaduel/web/stage_mat.mjs.
  ON BRANCH s621_page (worktree E:\FightCamp\wt\s621_page, sparse: page + rules only; six commits, c32388982 the last), NOT MERGED
     because P2 is still playing the page (it is TEST 3.5 there: docs/fight2/TEST35_S621.md, seven commits, 0881e7be9 the last;
     phone sideways checked; the board's TRY button text is in ops/Tools/opsboard/roadmap.html lines 92-93): his perk's tip says what the perk does; the answer box tells a card that softens from
     one that stops; "tries to resist" for a resist that may fail; dead answer cards on the ground say one thing; a changed price
     shows "was 3" (red when dearer); the bell line says whose round and the damage, and that the Lock is gone; How it plays
     explains the tap; the result's best turn counts Lock and cards; each bout of a run on a fixed seed gets its own shuffle;
     "Too close: step out first"; the dead-turn line (no doubled names, says Get up / Break free); the Lock bar only for the man
     who can put one on, with the pull-free price; no tooltip left over the answer box; the result box grows; a card that draws
     from an empty pile warns ON the card; a stronger card shows what it gained; the answer box says a low kick may go high; the
     Get up button shows his chance to hold you; "You stop him getting up". Port changes in the same commits (F2Words, F2Cards.near,
     F2Peek.trap, the fixture view_1.json, the dumper's tally): view match 0 failures, rules 31 checks 0 wrong, check_cards 555,
     check_flow 1200 bouts. Stills at 1920x1080 seen (side server: preview `page_side`, port 8795,
     proto/cardgame/serve_side.py). NOT YET: the phone sizes.
- .exe v0.609.33 still plays the OLD fight (not exported in S621: nothing the player sees in the .exe changed).

## DO NEXT
0. HIS ASK, 13 Dec 02:30: "why you do not use the server for agents for the tournament, i still wait for reviews and ratings".
   The agents' server only spoke the old fights. FIGHT2LEAGUE1 is on Arena (chat 01a26cd2-fc2a-78b3-8bf3-8b23e537843a, branch
   arena/e537843a-fightcamp-lean-lite, brief ops/research/TASK_FIGHT2LEAGUE1.md): the match server for the NEW fight under
   proto/mmaduel/fight2/site/. Collect it (run `node proto/mmaduel/fight2/site/check_server.mjs`: 0 leaks, 0 differences), start
   the server in a terminal tab, then RUN THE LEAGUE the same hour: Fable, Opus and Sonnet as console workers, Ziva, Gemma
   (local), each through `play.mjs`, every pair twice; each agent writes its own review with scores (clarity, control, depth,
   play, overall, to reach 10). He gets the table (Elo, W-L, finishes, by agent and by style) and every review. This is what
   he is waiting for: say in the first message where it stands. So far he has ONE review (P1, overall 6).
1. When P2's REVIEW.md is written: read it, open its drawing; then MERGE s621_page into main (`git merge s621_page`, or checkout
   its changed paths: `git diff --name-only d48766dff s621_page`), run `node tools/fight2/dump_fixtures.mjs check`, the view match
   and rules tests, node check_cards / check_flow / check_build; check the page at 375x812 and 812x375; set the page's version to
   TEST 3.5 (screens.mjs h1 + the board's TRY button + docs/fight2/TEST35_S621.md); `python ops/Tools/publish_test_page.py`. Tell
   the FIGHT2PORT3B worker (SendMessage to "Fight2 screen port in Godot") that the page's words changed: merge main into its
   branch and re-run `node tools/fight2/dump_art.mjs`.
2. Collect TOURNEY2A + the bench tables: re-run ONE table here before trusting a number; adopt a rule only after
   `SHORT=1 node matrix.mjs 100 '{...}' all both`. P1's two rule findings to test against the tables: Angle+ with Switch the
   Attack takes the Lock 3 to 6 for 1 breath with no answer; the BJJ plan beats every opponent, the Boxer has nothing against it.
3. ONE RANKED LIST FOR HIM with stills (SendUserFile + ops/Tools/review_add.py): what no defect fix covers - the chance on my
   own moves and "a stopped attack ends your turn"; a round score top centre (damage, turns on top, rounds, "last turn before
   the bell"); what happens if I STOP a takedown (he may pull guard: P1 stopped a Trip at 70 % and tapped the same turn); ground
   names hiding the deck ("your Uppercut" under the name); two wordings for the guard (covered, still counts / blocked, no
   effect); the opponent passing a turn with no reason; cards seen in his hand kept on show; a phone layout (card text about 6
   px sideways). P1's drawing docs/tourney2/P1/ten.png shows all of it in one screen: ask him whether to build toward it.
4. Collect FIGHT2PORT3B, then launch FIGHT2PORT3C. Then `sh tools/export.sh` and WHAT_TO_TRY.txt: the .exe with the new fight.
5. Retire the side worktree when merged: E:\FightCamp\wt\s621_page (git worktree remove). E:\FightCamp\wt\tourney2a_bench is already
   out of git's list; its 7 MB folder was locked and is still on disk - delete the folder (with his yes).
   Close PR 497 on the main repo (the mirror's relay of Arena's port PR; its content is already on main) - do not merge it.

## HOW IT IS BUILT (proto/mmaduel/fight2)
- docs/fight2/cards.json = the words (one card a line); `python docs/fight2/make.py` writes the list page AND engine/cards_text.mjs. engine/cards.mjs = what each card does.
- engine/fight.mjs = the flow: `options(s)`, `act(s, o)`; plain JSON state with its own RNG; every number in `R`. engine/peek.mjs = `peek`, `helps`, `trap`; engine/why.mjs; engine/words.mjs.
- Checks: node check_cards.mjs (555), check_build.mjs (43), check_flow.mjs (1,200 bouts), runlab.mjs check (672). Read a bout: node show.mjs kick wres 3.
- Bench: `SHORT=1 node matrix.mjs 100 '{"rule":value}' all both` (12 cells, ~10 min); `node lab.mjs vs|add|out bjj wres 100 '{}'`. Two benches at once halve each other.
- THE PORT (scripts/rules/fight2/): F2Fight + F2Turns + F2Act + F2Cards* + F2Bots + F2Run + F2Builds + F2Peek + F2Why + F2Words + F2Text.
  After ANY change to the engine or its words: `node tools/fight2/dump_fixtures.mjs` (writes fixtures + assets/data/fight2_*.json; keep
  only files with real changes: `git diff --ignore-cr-at-eol --name-only`), port the change by hand, then the five tests
  (fight2_rules_test, fight2_rules_match_test, fight2_bots_match_test ~9 min, fight2_run_match_test, fight2_view_match_test).
- Stills of the page at full size: C:\Users\user\AppData\Local\Temp\claude\s\796730515389\scratchpad\shots.py is gone after a
  reboot; the pattern: Playwright headless msedge, 1920x1080, `f2.choose({k:'take'})` until it is my turn, change `f2.s`, redraw
  with `HUD.hud(f2.s, f2.v, f2.U)` into #hud, screenshot. The browser pane's own screenshots are 800 px wide: too small to judge.

## PARKED (not lost)
- PRACTICE3 (branch practice3; scripts/freeplay/FreeBoxer.gd is 609 lines ON MAIN and fails tests/file_limits_test.gd - the one red
  line of that test), MENUFILM2 (branch menufilm2), FENCEFIX1, CIFIX1. Arena NWMAP1: parked.

## TRAPS
- Arena's branch is collected without waiting for its PR: `git fetch --no-write-fetch-head https://github.com/ICOON-Studio/FightCamp-Lean-lite
  "+<branch>:refs/remotes/lite/<name>"`, `git checkout lite/<name> -- <paths>`, `git restore --staged <paths>`. Never its Merge PR button.
- Arena cannot run Godot: its GDScript is run here. A brief that lists the last port's mistakes gets a port that is right first time. Its Model menu is locked ("Coming soon").
- In Git Bash a sparse-checkout pattern must NOT start with "/" (MSYS turns it into C:/Program Files/Git/...): `git sparse-checkout set --no-cone 'proto/mmaduel/' ...`.
- A file checked out on this PC has CRLF: a Python edit script must replace with the file's own line ending; the dumper writes LF, so
  every fixture shows "M" after a dump - only `git diff --ignore-cr-at-eol` tells what changed.
- A Godot job only through `python ops/Tools/godot_slot.py run --who <name> -- <godot> ...` (rule_guard blocks a bare call).
- To test port files from a side worktree: copy them into the main checkout, run the test, `git checkout -- <those paths>`.
- The laptop: a session he opens from the laptop's app can still run on this PC (check `hostname`); only "Test" is the laptop.
  I cannot start a session there: the app offers this PC's folders, the cloud and saved SSH connections (none saved).
- tests/file_limits_test.gd counts a file's trailing newline as a line: 499 by `wc -l` is the real limit.
- `git status -s <folder>` on ops/AgentComms floods the screen: `git status -s -uno`. `git checkout <ref> -- paths` STAGES the files.
- A Bash call beside one a hook rewrites (ls, cat, cp) is refused: send it alone. Board `ask`: 20 words, options 5 words, full --attach path.
- json.dump with indent on docs/fight2/cards.json destroys its one-card-a-line layout.
