# PROGRESS3 - progression round 3: the Sharp step resized (S599)

Result: **PROGRESS3 FAILED: step v Usable (no lever reaches 52%) and cheaper v sharp (cheaper wins 57.5-57.9%, bar 45-55)**.
The Overhand / Right Hook pick passes again. No critics were briefed (task step 4: only if every bar passes).

Task: ops/research/TASK_PROGRESS3.md. Prior research followed: docs/PROGRESS2_RESULT.md (Sharp +5 hit invisible, cheaper overhand
wins 58.1), PROGRESSION_SCOPE_S597.md, PROGP2/PROGP4 (no cheaper/faster pair beyond the overhand holds), CORNER3 ("the size of a
bonus is a lever before the choice of it").

## How it was run
- proto/twohands/tools/progress3/progress3_probe.mjs on the card fight's own rules (proto/twohands/core/fight4_rules.mjs as on main,
  KICKFIGHT2 included); no rule file edited: each man's dealt list is set after newGame and the upgraded card is a copy with one
  stat changed (CARDS[id_lever]). Usable = the 10-card man (BASICS + stiff, check, over, upper, bhook, rhook).
- Population: silk (out), iron (press), ghost (counter), every ordered pair including the mirror, corners swapped every bout, the
  house odds bot level 1 on both corners **at N=20 plans (the house uses 60)**: the PC was AMBER (CPU 70%, RAM 82%) at the start
  and a bout took ~5 s at N=20.
- One-rep trial first (probe=trial: one bout of each row kind, all ended); then 4 seeds x 120 bouts a row (n=480), 2 jobs, each
  (row, seed) its own process through progress3_run.mjs, each row appended to docs/progress3/probe.jsonl as it landed
  (log docs/progress3/runner.log). Sum: `node proto/twohands/tools/progress3/progress3_agg.mjs`. 95% ranges are binomial (+/- 4.5).
- Levers, one at a time: hit10 = +10 hit, dmg1 = +1 damage, crit5 = +5 crit. Cheaper = -1 stamina (cost), as today.

## Numbers (x's share, draws = half)
| Row | Bar | Result (n=480) | Seeds | Verdict |
|---|---|---|---|---|
| Overhand +10 hit v Usable | 52-58 | 51.5 +/- 4.5 | 51.7 / 49.2 / 56.7 / 48.3 | FAIL |
| Overhand +1 damage v Usable | 52-58 | 48.3 +/- 4.5 | 50.0 / 45.8 / 51.7 / 45.8 | FAIL |
| Overhand +5 crit v Usable | 52-58 | 50.4 +/- 4.5 | 56.7 / 49.2 / 51.7 / 44.2 | FAIL |
| Cross +10 hit v Usable | 52-58 | 49.3 +/- 4.5 | 59.2 / 43.3 / 54.6 / 40.0 | FAIL |
| Cross +1 damage v Usable | 52-58 | 50.6 +/- 4.5 | 52.5 / 50.0 / 55.0 / 45.0 | FAIL |
| Cross +5 crit v Usable | 52-58 | 49.0 +/- 4.5 | 55.8 / 45.8 / 48.3 / 45.8 | FAIL |
| Cheaper overhand v +10 hit overhand | 45-55 | 57.9 +/- 4.4 | 62.5 / 59.2 / 56.7 / 53.3 | FAIL (cheaper) |
| Cheaper overhand v +1 damage overhand | 45-55 | 57.5 +/- 4.4 | 62.5 / 55.0 / 60.0 / 52.5 | FAIL (cheaper) |
| Cheaper overhand v +5 crit overhand | 45-55 | 57.7 +/- 4.4 | 63.3 / 56.7 / 49.2 / 61.7 | FAIL (cheaper) |
| Overhand or Right Hook (the Sharp Cross pick) | 45-55 | 51.2 +/- 4.5 | 47.5 / 50.8 / 56.7 / 50.0 | PASS |

Throws a bout of the upgraded card (3 rounds): overhand 4.8-5.0 sharp, 5.7-5.8 cheaper; cross ~3.8.

## What the numbers say
1. **A one-card stat step cannot be felt in a bout.** Doubling the hit step (+5 -> +10), a damage step or a crit step all sit in
   48-51.5, inside the noise, on both the overhand and the cross. The card is thrown about 4-5 times in a 3-round bout and the
   other nine cards decide it. CORNER3's lever (size before choice) was tried; size on hit / damage / crit is not the lever here.
2. **Stamina is the lever.** The -1 stamina overhand beats every sharper version by ~7.5 points on 11 of 12 seeds, and it is
   thrown about one time more a bout. The cost is what the bot (and a player) feels; hit / damage / crit on one card are not.
3. **The pick holds** (51.2, the same as PROGRESS2's 51.2): what card you learn is a real choice; how much one card is sharpened
   is not.
4. **Feedback loop (the +2 in-bout cap):** the bigger steps did not raise the card's use (overhand 4.8-5.0 a bout, PROGRESS2 ~5),
   so at +0.5 a landed throw a card earns ~1.5 in a 3-round bout: the +2 cap binds only in longer bouts, as before. The
   cheaper card is thrown more (5.8), so a cheaper step feeds the loop a little more - still under the cap in 3 rounds.

## For the plan (next round, not run here)
Sharp as a stat step on one card is a dead lever. Two ways out, both a probe before anything is built:
- **Sharp = a stamina step** (-1 cost on that card) as the plain step, since it is the one step that shows (57-58 against a
  sharper card); its own bar v Usable still has to be measured (only cheaper v sharp was in this task).
- **Or the Sharp pick moves a family, not a card** (e.g. "Sharp hands": every straight +5 hit, or every hook -1 stamina), so the
  step touches 10-15 throws a bout instead of 4-5 - the pick between two families is then the choice to test at 45-55.
Signature stays out. The PROGRESS2 critic briefs stay unsent until a step passes.

## Step 3 (P3, the kick track) - SKIPPED
KICKFIGHT2 is on main but its own probe failed (docs/KICKFIGHT2_RESULT.md: thinking premium -2.0, Cross 37.6%, hurt legs 36.3%)
and KICKFIGHT3 is running now on the kick rules, so P3 was not re-run: it would measure rules about to change. P3 waits for
KICKFIGHT3 to land.

PROGRESS3 FAILED: step v Usable 48.3-51.5 (bar 52-58) on all three levers; cheaper v sharp 57.5-57.9 (bar 45-55).
