# S627 handover (written 2026-12-13 by S626, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## METHOD lines (quote them in the first message)
- A FILM FROM THE PROJECT IS NO PROOF OF THE .EXE: export with `NOPING=1 sh tools/export.sh`, do the changed thing in the real .exe, open the pictures, grep its log.
- NEVER EDIT THE PAGE HE PLAYS. His TRY button (8797) serves E:/FightCamp/Lean/proto LIVE. Page and engine work: E:/FightCamp/wt/test38 (branch test38).
- A RULE CHANGE IS MEASURED IN EVERY PLACE IT REACHES (standing and ground, every style); docs/deckref/LESSONS.md + prior_research first. PLAY IT YOURSELF FIRST, whole bouts.
- THE FIGHT IS REDESIGNED: proto/mmaduel/fight2 = the page, scripts/rules/fight2 + scripts/ui/fight2 = the game. Nothing new in the OLD fight. GO 3D: no new 2D fight art. No correction layer in scripts/fight3d.
- A WALK, A STEP OR A LOOP IS CUT FROM A REAL MAN'S CONTINUOUS TAKE, its parts begin and end on the same pose and play with NO blend between them (S626: the blend itself dragged the planted foot).
- No AI art, no glow, effects not sentences, standard game terms. THE NAME: Puncher's Chance.
- CONTEXT: S626 reached 700k of 1M by printing whole files and a grep that hit PCText.gd (one 60 KB line). Hand over near 420k: check get_usage after each stage. `cut -c1-200` on every grep.

## WHERE IT STANDS (13 Dec, about 23:30)
- .exe v0.626.0 in Builds/: PRACTICE = he walks like a boxer (WHAT_TO_TRY.txt). The fight's rules and screen in it are still TEST 3.7's.
- PAGE: TEST 4 on his TRY button (main = test38 for proto/mmaduel/fight2). Online page 3.7 on purpose (he compares; S623).
- test38 (pushed) = main for the page: 150 cards, two hands and the deck game ON through engine/twohands.mjs RULES (fight.mjs defaults stay off: the old benches). Checks: check_cards, flow, status, events, two.
- THE LAPTOP ("Test" in ListAgents): step A is measured, ops/research/TWOHANDS_LAPTOP_S626.md (read its Decision first). Hands fixed, table not: with the OLD decks the Boxer loses 21 points and BJJ gains 19.
  Its next table (1234+5 at 600, then what brings BJJ down) is coming: ask it. It cannot see test38: send code as text.

## DO NEXT (written 14 Dec, late morning)
## METHOD: TEST 3.11 and TEST 4 both failed his one test, "can you say what your plan was?" ("No, still no plan" / "got recked on the ground" / "sitll didnt understand what load does when to use it etc"). No new cards, INK art, balance rounds or
other patches on the card fight until TEST 5 has been played. Claude's own feeling of a plan is no evidence (he knows the cards).
HOW TO TALK TO HIM: no "you're right"; challenge him with evidence (memory no-yesman-challenge-s626). Plain words: he had to ask twice what a sentence meant. Open the ALL_CARDS sheet before any card or rule (memory use-all-cards-sheet-s626).
0. FIRST MESSAGE, short: you are building TEST 5, the one MMA fight he discussed; what he will get; then build. ASK HIM NOTHING: he has agreed the direction and added "we should use the attributes and perks to make them different too".
1. BUILD TEST 5: ops/research/TEST5_ONEFIGHT_S627.md is the whole spec (rules, the two men, the screen, done when). In the worktree E:/FightCamp/wt/test38 (branch test38), then to main as below in COMMANDS.
   The code: engine/deckgame.mjs (hand, bad cards, load), engine/twohands.mjs (RULES, decks, fighters), engine/fight.mjs (switches in R), web/hud.mjs, web/app.mjs, web/screens.mjs, web/layout.css.
   Tools (tools/fight2): hand.mjs (play by hand: `node tools/fight2/hand.mjs kick wres 33 shot.png "low-kick,end"`), playall.mjs, layout_check.mjs, table4.mjs, planlab.mjs, use.mjs, mma_probe.mjs, ground_probe.mjs. Files mix LF and CRLF: replace text with
   a script that handles both (E:/FightCamp/tmp/s626b/ed.py).
2. TEST 4 stays on his TRY button until TEST 5 replaces it. After his yes to TEST 5: the other fighters as MMA men, balance, then INK cards, then the port to the .exe (which still plays TEST 3.7).
3. CARDART = INK (his pick, Q-S294-473; his mark: no disc behind the price, docs/cardart3/ink.html): the system (Answer, Boost, Power, the + version), then one style at a time. README in docs/cardart3. The head kick's foot never meets his head from any side: fix or pick another moment.
4. THE ANIMATION ITEM: a hit on the guard that still does damage moves nobody; a stopped ground move moves nobody; GROUNDANIM. The walk (FreeWalk) is in PRACTICE only: the 3D fight still uses the old steps - the next
   place for it (a fight's range changes), through the fight player, never as a layer.
5. BLURFIX1: "uniform_set is null" 2 a picture in the .exe only (draw_list_bind_uniform_set, the engine's side of needs_motion_vectors, not the add-on's compute). LOOKROOM1. PORT39.

## COMMANDS
- Walk: `sh E:/FightCamp/tmp/s626/wf.sh <name> A|B [old]` films it; tests/practice3_walk_test.gd has the numbers (`-- old` = the old steps). Remake: tools/walk_make.gd (10 s).
- Play the .exe hidden: `python tools/hidden_play.py --dir=<dir> start <exe> --audio-driver Dummy --windowed --resolution 1920x1080` in the background, wait 25 s, then `... seq down:w wait:2 up:w shot:x rec:x,secs,fps`
  (a `rec` in its own seq beside the keys). It opens on his last fighter screen; BACK is 108,1027, PRACTICE 260,394.
- Card picture: docs/cardart3/README.md. Film a fight: `sh E:/FightCamp/tmp/s625/film.sh <name> <me> <him> <seed> <secs>`.
- Tests: `TESTS="a_test b_test" JOBS=4 sh tools/run_tests.sh`. Page version to him: in main `git checkout test38 -- proto/mmaduel docs/fight2 tools/fight2` (main's version.mjs into test38 first: it has 0.626.0), the
  button's words in ops/Tools/opsboard/roadmap.html, commit, push, read back from 127.0.0.1:8797. NEVER `git merge test38`.

## PARKED (not lost)
MENUFILM2, FENCEFIX1, CIFIX1, RUNMAP1, ANIM30B / C, NWMAP2, CORNERPICK (measured: not built), league 4 (after the rules settle). PRs 496, 497 are collected and can be closed; 498 never needed.
Known red tests: file_limits (FreeBoxer.gd 623), no_pronoun_test, mmaduel_screen_test, walk_ruler_test, md_cagewalk_test, md_clip_test (by choice, S625).

## TRAPS
- `cd` in a Bash call moves the session's folder. A command a hook rewrites (git, cat, ls -la, grep) beside others in one message may be refused: send it alone, or use the Read / Grep tools.
- `cat > tools/x` can overwrite a tracked tool: `git ls-files tools/x` first (walk_film.gd was, and was restored).
- Headless tests see a SQUARE picture (1920 x 1920), not 16:9. No script edits while an export runs (about 5 minutes).
- `grep` without a path filter in scripts/ui prints PCText.gd's whole changelog.
