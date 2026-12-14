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
- PAGE: TEST 3.10 on his TRY button, unchanged. Online page 3.7 on purpose.
- test38 (pushed): the two-hands switches (OFF), 98 cards (Boxer 32, Kickboxer 32), tools/fight2/deckfix.mjs. All engine checks pass, with the switches on too (`RULES='{...}' node engine/check_flow.mjs 800`).
- HIS PICK OPEN: Q-S294-473, the card look: A Ink, B Bronze, C Oil (docs/cardart3/cards.png). Claude's own choice: Ink.
- THE LAPTOP ("Test" in ListAgents): step A is measured, ops/research/TWOHANDS_LAPTOP_S626.md (read its Decision first). Hands fixed, table not: with the OLD decks the Boxer loses 21 points and BJJ gains 19.
  Its next table (1234+5 at 600, then what brings BJJ down) is coming: ask it. It cannot see test38: send code as text.

## DO NEXT
ORDER CHANGED by him 14 Dec ('shouldnt we build the mechanics first or we do it at the same time ?'): MECHANICS FIRST - the two-hands screen, then the BJJ / Wrestler / shared cards, whole bouts played, TEST 3.11; the fine balance of 1a-b comes AFTER he has played.
CARD LOOK = INK (Q-S294-473), his mark on it: no black disc behind the price (docs/cardart3/ink.html, done).
0. FIRST MESSAGE: the walk (v0.626.0), the card pick, any note he left.
1. DECKFIX to TEST 3.11 (his order: "this is bad , fix it , we need 2-3 times the cards"). a) What each Boxer card is worth on the starting deck (36 %, 180 bouts a card, noise +-7): test38 docs/fight2/box_cards_worth_s626.txt.
   Too strong: Liver Shot +17, Counter Right +16 (92 % v the Kickboxer), Pull Counter +12, Philly Shell +13, Body Investment +12. Worth nothing: Find the Rhythm -3, Double Jab -1, Catch and Jab -1, Roll and Hook -1,
   Corkscrew Uppercut 0: Rhythm feeds only the Lead Hook, so COMBO has no pay-off: give Rhythm more to feed. Bar: every card 0 to +10, each build 5 to 10 over the start. His plain deck loses to BJJ (24 %): the new Boxer v old BJJ. b) `LANES=6 node tools/fight2/deckfix.mjs 40 kick` (its three builds are in the file), same bars. c) the rules: two hands 5+3, dealPlace 1 (NOT 2), autoStep 1, reshuffle 2, counter2 45, with P2. The card worths above were taken on dealPlace 2 without counter2: re-take them on this base BEFORE trimming a card. Take them with a deep thinker (bots.think n 100, ops/research/CARDCHOICE_S626.md: the bench player picks half by chance); trim by side effect or place, not by price 1 or damage 1. Switch Stance plays itself (86 %).
   d) THE PAGE for it: two hands (his turn deals you defence cards: say so on screen), the price of the step on a card out of range (blocked() gives the price with the step, cost() does not: the card face must add
   reach().step), the deck editor with an attack and a defence part, starting decks 12 + 6 (engine/decks.mjs still has the old ones; splitDeck fills a deck with fewer than 6 answers), rewards 1 of 3 plus a defence card
   every second win. Trip and Pull Guard: cut the sentence about a stopped Trip pulling guard (false under two hands since S626, true in 3.10). New cards stand on borrowed pictures (web/scene.mjs ART). e) play whole bouts, then hand over. No style may meet another that still has only its old deck without saying so.
2. BJJ's 19, the Wrestler's 19, the shared 14: docs/fight2/CARDS_DECKFIX_REST.md (test38). Copy cards_kick.mjs + tools/fight2/new_kick.json + add_cards.py; the checks name every flag that has no words.
3. CARDART on his pick: the system (Answer, Boost, Power, the + version), then one style at a time. README in docs/cardart3. The head kick's foot never meets his head from any side: fix or pick another moment.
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
