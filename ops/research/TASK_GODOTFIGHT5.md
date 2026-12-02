# GODOTFIGHT5 - the career card fight, finished: the versus page first, ONE set of cards, a result page that reads the card fight, the old-night tests moved (S596)

Kind: build (fight night's flow around the card fight + the result page's readers + tests). Model: claude-opus-5-5.
Discipline: boxing (Puncher's Chance, the fight4 rules).
Read first: ops/research/WORKER_S566.md, this brief, ops/research/GDSCRIPT_TRAPS.md, docs/GODOTFIGHT4_RESULT.md (whole -
its "NOT fixed" and "Which callers still use the old fight night" sections are this brief's work list).

## Why
GODOTFIGHT4 (7f1377ce8) put every booked bout into the card fight (the owner's "Yes, I play them", Q-S294-370). The main
session opened its stills and found three things the owner would see at once - the .exe is HELD until they are fixed:
1. **Two sets of cards.** The card fight's end panel says the judges' cards were 28-28 ("level on rounds: more damage done"),
   then the headline and the result page say 29-28 / 29-28 / 28-29, a split. The player must see ONE verdict.
2. **The result page reads the old fight.** ROUND BY ROUND "0-0" each round, WHAT IT COST "0 punches / 0 hurt / 0 standing
   counts" (Maria was down once), the headline "Round 1 decided it: your boxer won 0 of 6 exchanges", "Write a plan in the
   Playbook", NO CLUE, empty tabs THE EXCHANGES / THE NUMBERS / THE PLAN / PUNCH BY PUNCH.
3. **The versus page is gone.** The old night opened on the tape step (the versus picture: both boxers, the tape rows, the
   buttons - tests/tape_versus_test.gd). Now fight night drops straight into the ring. tape_versus_test, punch_range_test
   and grey_reason_test fail on main today.

## Prior research
- docs/GODOTFIGHT4_RESULT.md (the mapping, F4Career.rounds_of, which callers use what).
- The round records a card bout writes: per round landed mine / theirs, crits, knockdowns "down" + "counts", stamina at both
  bells "energy", the round's points "pts", leads, lines; m["f4"] = true marks a card bout.
- The result page: scripts/ui/ResultPage.gd, ResultRounds.gd, ResultRead.gd, ResultTabs.gd, scripts/rules/Headline.gd,
  FightStats / FightWhy / BoutBurn, JudgeNight (the cards). The tape step: BoutNight.fight_modal (step "tape"), TapeRows,
  the page tests/tape_versus_test.gd checks.
- Owner rules: a decision screen is a scene, a click shows what changed (S544/S545); no pop-up for "what changed"; little
  text ("A simple You pay : 123456$ is enough"); every value a word and a number; nothing on or near the fighters; no card cut
  by the bottom of 1080 or his 1920x945 window.

## What would a human do?
One source of truth for the verdict (the card fight's own judges), the versus page as the walk to the ring, and every result
panel fed from the card fight's log instead of the old exchange records - hide a panel only where the card fight truly has
nothing to say, never show a zero that is not true.

## Prefab check
Our own screens and records. Nothing to buy or download.

## Do
1. ONE VERDICT: the cards on the end panel, the headline and the result page are the same numbers, and the winner and method
   agree everywhere. Decide the source (the card fight's own round scoring is what he watched - prefer it; make JudgeNight /
   BoutFinish read it for a card bout without changing their bookkeeping for the old route). A split / majority / unanimous
   word only when the three cards say so.
2. THE RESULT PAGE READS THE CARD FIGHT (m["f4"]): ROUND BY ROUND = each round's landed punches, knockdowns and who took it;
   WHAT IT COST = punches taken to head / body, times hurt, knockdowns, standing counts from the card fight; the headline line
   names the real deciding moment (a knockdown, the round that swung it, a 10-8); WHY IT WAS WON = from the card fight (his
   best card, where he won the exchanges, the knockdown), never "write a plan" for a card bout; THE EXCHANGES / THE NUMBERS /
   PUNCH BY PUNCH fed from the log (each exchange: who led, the cards, what landed); THE PLAN tab and NO CLUE hidden for a card
   bout (a card bout fights no plan). Money, rank, members, ladder, what it taught, bars stay as they are (they are right).
3. THE VERSUS PAGE FIRST: fight night opens on the tape / versus step as before (both boxers, the tape rows); its fight button
   opens the card fight. The tape rows also seed the card fight's HIS PICKS panel as "from the tape" lines if the tape shows
   his habits (small: a line, not a system). Keep the old buttons that still mean something; drop the ones that only fed the
   old rounds, and say which.
4. Tests: tape_versus_test, punch_range_test, grey_reason_test pass again (moved to the card route where they test fight
   night; where a test is about the OLD fight's internals that only PlanTest / FixLab use now, point it at BoutNight.play_out
   and say so). Run the result-page tests that exist (`ls tests | grep -i result`) plus fight4_career_test, golden_path_test,
   fight4_screen_test, fight4_rules_match_test. layout_snapshot's 17_home_fightnight and TestJump's fight-night jumps: make
   them land on the versus page / the card fight.
5. Stills on the hidden desktop: (p) the versus page, (q) the end panel, (r) the headline, (s) the result page SUMMARY,
   (t) THE EXCHANGES tab - one bout with a knockdown. `python ops/Tools/godot_slot.py run --who GODOTFIGHT5 -- python
   tools/hidden_desktop.py run --timeout=240 --log=<file> <godot.exe> --path . --windowed --resolution 1920x1080 --audio-driver
   Dummy --script res://tools/fight4_career_still.gd -- E:/FightCamp/tmp/fight4_stills6`. OPEN EVERY PNG; check every number
   on the result page against the bout's log; fix what is wrong; copy to ops/previews/s596_fight4e/. BOUNDS at 1920x1080 and 945.

## Feedback loops
None new: the result page reads the bout, it does not change it. Check: the same seed gives the same record, money and ladder
points before and after this task (print them in the career test).

## Not allowed
- No edit to scripts/rules/fight4/F4Core.gd / F4Rules.gd / F4Bot*.gd / F4Data.gd, proto/twohands/*, assets/. No change to
  BoutFinish's money / rank / members / ladder bookkeeping. No export (the main session exports). No questions.
- The women-boxer pictures are NOT this task (the card fight draws the house men for Lucy v Maria - a separate art task).

## Contract
- OWNS: scripts/ui/fight4/, scripts/rules/fight4/F4Career.gd, scripts/ui/BoutActs.gd, scripts/state/BoutNight.gd,
  scripts/state/BoutFinish.gd (the card-bout reading only), scripts/state/JudgeNight.gd (the card-bout source only),
  scripts/ui/ResultPage.gd, ResultRounds.gd, ResultRead.gd, ResultTabs.gd, ResultCause.gd, ResultMarks.gd, ResultScorecard.gd,
  ResultTiles.gd, scripts/rules/Headline.gd, FightStats / FightWhy / BoutBurn (card-bout readers), scripts/ui/TapeVersus.gd,
  VersusPanel.gd, VersusLive.gd (the versus step), scripts/ui/TestJump.gd, tools/layout_snapshot.gd (fight night
  only), tools/fight4_career_still.gd, tests/tape_versus_test.gd, punch_range_test.gd, grey_reason_test.gd,
  tests/fight4_career_test.gd, tests/result_defects_test.gd, result_marks_test.gd, result_tabs_test.gd, ops/previews/s596_fight4e/, docs/GODOTFIGHT5_RESULT.md
- RED_TEST: tests/tape_versus_test.gd -> TAPE_VERSUS failures=0 (red on main: "fight night opens on the tape step");
  tests/fight4_career_test.gd -> a new check "ONE VERDICT end panel == headline == result page" (red today: 28-28 v split)
- REGRESSION: golden_path_test -> GOLDEN_PATH failures=0; fight4_screen_test -> failures=0, RUNS missing=0;
  fight4_rules_match_test -> failures=0; punch_range_test, grey_reason_test -> their pass lines
- Files under 500 lines (golden_path_test.gd is 700: do not grow it; split it if you must touch it).
- VISUAL: the stills in ops/previews/s596_fight4e/, opened by the worker, then by the main session

## Running Godot (nothing may open on his monitors)
Every Godot run through `python ops/Tools/godot_slot.py run --who GODOTFIGHT5 -- <command>`; headless with
`--headless --audio-driver Dummy`; windowed only via tools/hidden_desktop.py. Never the `_console.exe`, never an image viewer.

## End
docs/GODOTFIGHT5_RESULT.md: files with line counts, the verdict source chosen and why, each result-page part and what feeds
it now, the pass lines, the stills' paths, what you fixed after looking, what the result page still cannot say for a card
bout. Last line `GODOTFIGHT5 DONE`. Commit your paths by pathspec, push, stop.
