# REVIEWFIX2 - the REVIEW609 defects, fixed in the page and the game (S610)

Branch `reviewfix2` (from origin/main fd6adf007), worktree `E:/FightCamp/Lean/.claude/worktrees/judges1-830186`. Page **v0.609.14**
(origin/main merged into the branch at e7d2a59 - main had moved to 0.609.13 - and the changelog line added on top; `scripts/ui/mmaduel/PCText.gd` regenerated with `node proto/mmaduel/engine/dump/gen_pc_text.mjs`).
Source: docs/review609/fable/REVIEW609_FABLE.md section 2 ("What went wrong", items 6-10) and 2b (the swap click).

**No rule, balance or bot change.** The engine, the rules files, the content, rulings.json and scripts/rules/mmaduel are untouched.
Item 2 turned out to be a wrong line, not a rules bug: the card always gave its +3 breath (proof below), so the rules-match test
did not need re-running for a rule change. It was re-run anyway as a regression: 960 bouts, 0 failures.

## The checks
- **Page, node:** `proto/mmaduel/web/check_reviewfix2.mjs`, one check per defect. Bouts run through the page's own Duel on LIVE 1.9
  (rules_v19 + rulings), with LOOKAHEAD bots in both seats, seeds `hashSeed('reviewfix2', i)` for i = 0..31 (all 16 fighter pairings, twice).
  Population: 101 OFF RANGE cards in hand, 69 Recover Breath plays, 9 knockdowns (2 knockouts), 114 ground turns.
  RED on main: the same file run against a copy of origin/main's page (`RF2_WEB=<copy>`) gives **12/194**, with every defect failing:
  D1 0/101, D2 5/69, D3 7/10 (the knockouts fail, the plain knockdowns pass), D4 0/1, D5 0/3, D6 0/2, D7 0/1, D8 0/3, D9 0/1, D10 0/2.
  Branch: **310/310**.
- **Page, browser:** `docs/reviewfix2/shots_reviewfix2.py` plays the clicks in headless Edge at 1920x1080, on main's page (overlay
  server) and on the branch. It takes the before / after stills and writes `shots_before.json` / `shots_after.json`.
- **Game:** `tests/mmaduel_screen_fix2.gd` (called by tests/mmaduel_screen_test.gd; a separate file because of the 500-line rule)
  runs through the real screen: 8 bouts on LIVE 1.9 (seeds 4200..4207), a knockout bout (first KO seed from 200), then the clicks,
  SETTINGS, the Gauntlet and the reward. RED on main's game files (scripts/ui/mmaduel/*.gd from origin/main, PCFix2.gd removed, the
  branch's test): **MMADUEL SCREEN: 3905 checks, 66 failures** (G1 28, G2 17, G3 1, G4 12, G5 2, G7 1, G8 2, G10 2). Branch: **3894 checks, 0 failures**.
- **Game stills:** `scripts/ui/mmaduel/PCStillsFix2.gd`, windowed on the hidden desktop through godot_slot, written as `*_before_godot.png` /
  `*_after_godot.png`. The Godot process exits with code 139 after writing everything; the import did the same. It is a crash at
  exit, not in the work: every still and JSON was written.

## One row per defect

| # | Found (REVIEW609) | Cause | Fix (page / game) | Check |
|---|---|---|---|---|
| 1 | "You are at MID. Your cards reach: ... Hook, Long Jab" while both rows were tagged OFF RANGE | fivefix `rangeFacts` listed every legal attack; a strike one range out (DEADTURN2 `stretched`) is legal only at a price | `reach` = attacks that work from here, `price` = the stretched ones. Line: "Work from here: ... At a price (off range): ...". The position box's YOU REACH line drops them too ("ONLY OFF RANGE: ..." when nothing else is left). Page fivefix.mjs + play.mjs badge; game PCFive.gd + PCCorner.gd | page D1 101/101 (main 0/101); game G1 (main 28 fails); still D1 |
| 2 | "Recover Breath - no effect: already fresh" seven times, once at 2 breath of 10 | **The line was wrong; the card worked.** A RECOVERY adds breath without logging an event, so the next snapshot is taken at the next card's SLOT. The "after" snapshot flog compared against was the one taken *before* Recover Breath resolved, so before == after every time (probe: 5 of 5 cases at 2-8 breath, the engine's sta +3) | emptyWhy(c, b, a, R): "already fresh" only when it could do nothing, meaning breath at maxSta and no fatigue (resolve.mjs: sta = min(maxSta, sta + amount), fat - 1). Page rulefix.mjs (flog + the stamp); game PCRuleFix.gd (PCLog + PCDecor) | page D2 69/69 (main 5/69); game G2 (main 17 fails); still D3 (main's log shows "YOU Recover Breath no effect: already fresh" at 1 breath) |
| 3 | A knockout logged "KNOCKDOWN - he is down" | the engine logs KNOCKDOWN then OVER (KO); the log line, the ribbon and the position box read only the KNOCKDOWN | `isKO` / `kdWords`: a knockdown followed by OVER with a KO/TKO method = "KNOCKOUT · he is out" (log, ribbon, position box). Page reviewfix2.mjs, flog.mjs, play.mjs; game PCFix2.gd, PCLog.gd, PCDecor.gd, PCCorner.gd | page D3 10/10 (main 7/10); game G3 (main: "KNOCKDOWN · he is down" on bout 201); still D3 |
| 4 | On the ground the header said "click his head, body or legs · the floor to step" | one fixed sentence for every position | `turnHint` from where you are and the click targets that have a card. Ground on top: "on the ground · click his head, body or legs to strike, pass or submit · the floor to stand away (only with Stand Away in hand) · yourself to set up or breathe". Underneath: "...strike, sweep or submit · yourself to escape, get up or breathe". Knocked down and standing over him also get their own lines | page D4 115/115 (main 0); game G4 (main 12 fails); still D4 |
| 5 | After "his head -> Jab", a click on Hook replaced the Jab | the card put on the strip from his head (PICK A CARD, or HINT on) was left *selected*, so the left panel showed its swap list | after an add, nothing is selected: the panel is the hand again and the next click ADDS. A swap happens only after a click on a strip card, and that panel now says "This card is on your strip: click a card below to SWAP it, TAKE IT OFF, or BACK to add more cards." Page play.mjs, turnui.mjs; game PCActs.gd, PCPanels.gd | page browser: before "alt:0" clicked, strip 1 card; after "add:0", strip 2 cards; game G5 (main: focus 0) |
| 6 | Changing rules on the pick screen reloaded the page to the title (?rules=) | the click set `location.search` | `setRules(v)`: loads the set in place, keeps the address (history.replaceState), the pick screen and both picks. SETTINGS' rules switch works the same way. Page play.mjs, menu.mjs. **Game: already in place** (PunchersChance.set_rules + show_pick); G6 proves it and passes on main as well | page browser: before menu open + HIM back to the Wrestler; after pick shown, HIM BJJ kept, rules TEST 2.0; page D6 2/2 (main 0/2) |
| 7 | SETTINGS cut on a 1080 screen: DIFFICULTY and INTRO at y 1006-1381 | the Rules row printed every set's full line (about 150 words) | the Rules row is one short line ("LIVE is the game as it plays now; TEST ...; hover a set"); each set's words are in its button's hover; INTRO moved to the Screen column; the game's switch row wraps inside its column | page browser: rows below 1080 before ["Difficulty", "Intro"], after none (lowest 994); game G7 (main: the rule buttons at 1094, a panel at 1113); still D7 |
| 8 | The Gauntlet took the rules last tried (its tape said TEST 2.0) | a run used whatever set was loaded | a run plays LIVE unless the player picks a set for the run on the Gauntlet pick screen ("RULES FOR THIS RUN  LIVE 1.9 / TEST 2.0", with a line saying which and why). OLD sets are not offered for a run; a ?gauntlet= link keeps its rules. Page gauntlet.mjs/css; game PCGauntlet.gd | page browser: TEST tried first, then the bout ran before on v19kd, after on v19; game G8 (main 2 fails); still D8 (page) |
| 9 | Cage Cut's reward text cut mid-sentence ("...are 7%") | page: `.gdoes` was 48 px high (2 lines) with overflow hidden | page: no fixed height, room for 3 lines (min-height 66 px) so the TAKE buttons stay in line. Game: its text was **not** cut on main (still D9 before_godot), but the third line ran into TAKE, so the text gets 4 lines and TAKE sits under it | page browser: before cut = true, after cut = false, TAKE at y 886 for every card; game G9 (passes on main too); stills D9 |
| 10 | The same bout No. (256496) for bouts 2, 3 and 4 | PICK FIGHTERS and the menu's FIGHT reopened the pick screen with the number just fought | the pick screen never offers the last bout's number by itself (`pickNumber`); FIGHT plays a typed number, otherwise the shown one (`boutNumber`); PICK FIGHTERS draws a new one. A typed number survives a click on a fighter or the rules. Page play.mjs; game PCActs.gd, PCBase.gd, PCScreens.gd, PunchersChance.gd | page browser: before shown after the bout = the bout's own number; after a new one; page D10 4/4; game G10 (main 2 fails) |

## Stills (docs/reviewfix2/)
Page (headless Edge 1920x1080), before / after: D1_reach_line, D3_knockout_log, D4_ground_header, D5_add_not_swap, D6_rules_in_place,
D7_settings_1080, D8_gauntlet_pick, D9_reward_text. Game (hidden desktop 1920x1080), before_godot / after_godot: D1, D3, D4, D7, D9.
I opened every after still with the file tool, plus the game's D7 and D9 before stills. Nothing is cut by the 1080 bottom in any after
still. The page's settings rows end at y 994 at the lowest. The game's settings rows end above 960 (G7 checks every node: none past 1080).

## RESULT
- RESULT: proto/mmaduel/web/check_reviewfix2.mjs -> REVIEWFIX2 CHECK: 310/310 (on main's page: 12/194)
- RESULT: proto/mmaduel/web/check_web.mjs -> MMAWEB CHECK: 15175/15175
- RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 3894 checks, 0 failures (on main's game files: 3905 checks, 66 failures)
- RESULT: tests/mmaduel_rules_match_test.gd -> MMADUEL MATCH: 960 bouts, 207578 lines, 0 failures
- RESULT: tests/golden_path_test.gd -> GOLDEN_PATH failures=0
- After the merge of origin/main (0.609.11-13) into the branch: check_reviewfix2 310/310, check_web 15175/15175, mmaduel_screen_test 3894 checks, 0 failures (a fresh --import first).
- Page version 0.609.14. Changelog line: "Ten fixes from the judge who played nine bouts (REVIEW609). ..."

## Not done here (by the brief)
REVIEW609's design proposals (the answers row, the hand trade, a basic action per position, the judges' live lean) are not built; they
go to the instrument first (TASK_ANSWERROW1). The before/after pairs still need to go on his review board; Claude does that on collect.
