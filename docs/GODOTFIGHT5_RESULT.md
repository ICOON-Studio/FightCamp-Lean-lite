# GODOTFIGHT5 - one verdict, the result page reads the card fight, the versus page first (S596)

## Files (line counts, all game scripts under 500)
- `scripts/ui/fight4/F4Read.gd` 206
- `scripts/ui/fight4/F4ResultUi.gd` 270
- `scripts/ui/fight4/Fight4CareerMode.gd` 127
- `scripts/ui/fight4/Fight4Over.gd` 118
- `scripts/ui/fight4/Fight4Panels.gd` 214
- `scripts/ui/fight4/Fight4Screen.gd` 479
- `scripts/rules/fight4/F4Career.gd` 290
- `scripts/state/JudgeNight.gd` 141
- `scripts/state/BoutFinish.gd` 256
- `scripts/state/BoutNight.gd` 409
- `scripts/rules/Headline.gd` 136
- `scripts/ui/ResultPage.gd` 440
- `scripts/ui/ResultRounds.gd` 324
- `scripts/ui/ResultTiles.gd` 345
- `scripts/ui/ResultRead.gd` 222
- `scripts/ui/ResultScorecard.gd` 439
- `scripts/ui/BoutActs.gd` 361
- `scripts/ui/TapeVersus.gd` 249
- `scripts/ui/TestJump.gd` 455
- `tools/layout_snapshot.gd` 439
- `tools/fight4_career_still.gd` 161
- `tests/tape_versus_test.gd` 218
- `tests/grey_reason_test.gd` 227
- `tests/punch_range_test.gd` 427
- `tests/golden_path_test.gd` 677
- `tests/fight4_career_test.gd` 191
- `docs/GODOTFIGHT5_RESULT.md`; the 11 stills are in `ops/previews/s596_fight4e/` on the PC (that folder is git-ignored, so they are not in the commit)

`F4Read.gd` (pure reader) and `F4ResultUi.gd` (the card-bout panels and tabs) are new. `golden_path_test.gd` was 701 lines before and is 677 now: one unused helper was removed and it did not grow.

## Verdict source: the card fight's own judging
- **Source.** Fight4 scores every round itself (10-9 / 10-10 / 10-8, from knockdowns and damage) and settles a level total on its tie-break. F4Career.rounds_of keeps those points (`pts`), the final card and the tie-break words.
- **Before.** JudgeNight built three cards from the won flags (BoutRules.cards_of). That is how the S596 still showed 28-28 on the end panel and a split on the page.
- **Now.** For a card bout (`m.f4` / `rounds[0].f4`), `JudgeNight.card_bout` gives all three judges the card fight's card. The verdict word follows those cards:
  - `unanimous` when the totals differ.
  - `level` ("Level cards, decided on the tie-break") when they tie and the card fight still named a winner.
  - `draw` when they tie and nobody won.
  - Never split or majority, because three identical cards cannot disagree.
- **Outcome.** BoutFinish and BoutNight take the outcome from the card fight (`m.f4_outcome`).
- **Everything reads the same card:** the end panel (Fight4Over via `cm.end_words()`), the headline (Headline.title / cause from `night.f4_card` / `f4_cause`) and the page header.
- **Why.** The player watched the card fight's scores all bout. Any other judge would contradict what he saw.

## Each result-page part and what feeds it now (card bout)
- **Header cards / how-line:** `m.judges` from `JudgeNight.card_bout`. A level card reads "On points: level cards, <tie-break words>", and that line wraps.
- **WHY IT WAS WON / LOST:** `F4Read.why`, from the card fight's log:
  - the card that did the work (landed and damage)
  - exchanges won and led
  - knockdowns
  - the "to sharpen" line
  - the decided line, from `F4Read.cause`
- **ROUND BY ROUND:** `F4ResultUi.rounds`. Each round shows the score from `pts` and one square per exchange in the colour of who won it (hover for the punches). It also shows landed, crits, exchanges, KNOCKDOWN and the stamina gauges.
- **WHAT IT COST:** `ResultRounds.cost` reads `F4Read.stats`: punches taken to the head and body, times hurt, times the opponent was hurt, standing counts.
- **SCORECARD:** the card fight's points per round for all three judges. The round boxes show `ex_won` and landed, and their line is the card fight's own end-of-round line. WHAT IT MEANS adds the tie-break line on a level card.
- **THE EXCHANGES:** `F4ResultUi.tab`. Every exchange in every round shows:
  - who led and the cards he led with
  - landed (yours-theirs)
  - DOWN
  - "no lead: tied up or moving" for an exchange with no lead
- **THE NUMBERS:** totals from `F4Read.stats` (thrown, landed, head, body, crits, damage, exchanges won and led, hurt, knockdowns), plus each side's cards.
- **PUNCH BY PUNCH:** every punch in the log: round, exchange, who, card, result, damage and zone.
- **THE PLAN tab and NO CLUE:** hidden for a card bout. The clue tile is gone from the tiles row, ResultRead drops the clue block, and FixLab is off.
- **Unchanged:** money, rank, members, ladder, confidence and the other bars.

## The versus / tape page first
- **fightnight** opens the tape (versus) modal again, the same as before the card fight.
- **Begin fight** opens the card fight (BoutActs._card_fight). His picks panel shows "From the tape: <style>, <stance>, his weapon the <card>." (label `FromTheTape`) until he has seen her picks.
- **Sim to result** plays the same card fight with the house bot on his boxer's cards and puts it on the record.
- **Buttons kept:** both. **Buttons dropped:** none.
- **What the tooltips say now:**
  - Begin fight: "in the card fight: you play your boxer's cards, exchange by exchange. Between rounds you call the corner."
  - Sim to result: "The house bot plays your boxer's cards too; the result goes on the record."
- **Old 3D route.** It is still used by PlanTest / FixLab / play_out (tests), TestJump._pro_night, and punch_range_test (it measures the old 3D fight, so it calls Bouts.fight_step directly).

## Pass lines
- `FIGHT4_CAREER failures=0`, including 4 ONE VERDICT bout lines and the level-card check: judges 28-28 x3, "Lucy wins on the tie-break, 28-28", "Level on the cards, 28-28: your boxer won it on more damage done."
- `TAPE_VERSUS failures=0`
- `GOLDEN_PATH failures=0`
- `PASS grey_reason_test`
- `RESULT_DEFECTS failures=0` / `PASS result_defects_test`
- `RESULT_TABS failures=0`
- `RESULT_MARKS failures=0`
- `FIGHT4_SCREEN failures=0 exchanges=30 rounds=3`
- `FIGHT4_RULES_MATCH failures=0 bouts=33 lines=6203`
- **Not run: punch_range_test.** It is a 900 s windowed 3D measurement of the old fight, and the owner was playing ArcheAge on the PC. Its only change is the fight_step call that keeps it on the old 3D route.
- **layout_snapshot:** 17_home_fightnight -> 18_tape -> 19_card_fight (Begin) -> 21a_headline -> 21_result. TestJump's "fight" jumps land on the versus modal.

## Stills (hidden desktop, seed 572639102, a bout with a knockdown)
Folder: `ops/previews/s596_fight4e/`
- (p) `fight5_p_versus.png`
- (q) `fight5_q_end_panel.png`
- (r) `fight5_r_headline.png` + `_945`
- (s) `fight5_s_result_summary.png` + `_945`
- (t) `fight5_t_exchanges.png` + `_945`
- extra: `fight5_u_numbers.png`, `fight5_v_punches.png`, `fight5_w_scorecard.png`

BOUNDS at 1920x1080 and 945: `saved=13 bounds_bad=0`. The p and q 945 copies were dropped from previews because their numbers were the same as the 1080 copies.

**Numbers checked against the log:**
- Cards: 9-10, 9-10, 10-8 = 28-28. The end panel says 28-28, damage 108 v 70, knockdowns 1 v 0.
- Landed 5+1+10 = 16 v 4+4+2 = 10.
- Crits 0+0+3 = 3 v 2+1+0 = 3.
- Exchanges won 10 of 30.
- The Left Hook did the work: 6 of 7 landed, 65 damage.
- Her Cross: 2 landed.
- Head and body: hers 7 + 3 = 10 punches taken. His body 2 (Body Jab).

**Feedback loop:** the natural seed (GODOTFIGHT4's still bout) gives the same bookkeeping before and after this task:
- record 3-1 -> 4-1
- cash +$450
- members +8
- ladder +4 (now 24)
- Confidence 54 -> 57
- outcome win

## Fixed after looking at the stills
1. **Header widened the page.** The how-line for a level card ("level cards, more damage done") pushed the page to 1957 px, 18 nodes past 1080. It now wraps.
2. **Level card read as a majority on the ladder.** The ladder method read three level cards as "majority" (+6 points). A card-fight tie-break win now counts as a close decision (split), so it is back to +4 as before. This is only the method word fed to LadderPoints; the bookkeeping code is unchanged.
3. **Two causes for one bout.** The cause line named the 10-8 round on the headline and the tie-break on the page. The level card is now the one cause everywhere.
4. Lower-case "Your boxer" in the why line.
5. A "-" row for an exchange with no lead now reads "no lead: tied up or moving".
6. SCORECARD's WHAT IT MEANS now says how a level card was settled.

## What the result page still cannot say for a card bout
- **Corner calls:** which corner call he made between rounds, and what it changed. The log has no corner entries kept.
- **Defence:** the cards he defended with (Guard, Slip, Step back) and how often each worked. Only punches are counted, and the slips show as SLIPPED on the attacker's punch.
- **Stamina:** spent per card. The page shows stamina only at each round's end.
- **Her plan:** what she was trying. NO CLUE and THE PLAN are hidden because the card fight has no plan to grade.
- **Stoppages:** a stopped bout has no card for its last round. It reads "The round was stopped: no card."

GODOTFIGHT5 DONE
