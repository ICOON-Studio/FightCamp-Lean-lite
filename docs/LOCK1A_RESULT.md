# LOCK1A - lock the boxing fight, fix round 1: the clinch, the tired bot, stacked crits (S600)

The task: ops/research/TASK_LOCK1A.md. Probe only, on a scratch copy of proto/twohands/core taken from main at **1c214d2c7**
(git archive) in E:/FightCamp/wt_tmp/lock1a. **No game file was edited** (nothing in proto/twohands/core, scripts/ or tests/, so
tests/fight4_rules_match_test.gd is untouched). Every new switch is 0 = today. Patch for the port: docs/lock1a/scratch.patch
(fight4_rules.mjs + fight4_bots.mjs against 1c214d2c7, CRs stripped; `git apply --check` passes on main).
Code: proto/twohands/tools/lock1a/ - lock1a_probe.mjs (rows, habits, trial), lock1a_run.mjs (one process per row and seed, 2 at
most, the watchdog before each start, 5 min wait on RED), lock1a_agg.mjs. Queues docs/lock1a/queueA-D.txt, raw rows
docs/lock1a/probe.jsonl (262 rows), tables aggA / aggB / aggC / agg_final.txt, runner logs runnerA-D.log. The watchdog went RED
32 times (RAM / commit with other workers' jobs); the runner stopped and waited each time.
Population (every row): the three pool men - Silk (out-boxer), Iron (pressure), Ghost (counter): different numbers, cards and
plans - in all six ordered pairings, corners alternating, never two identical fighters. 4 seeds x 120 bouts = 480 a row unless
marked (2 seeds = 240, a filter). The house bot the cup played (f4_server.mjs "Tempo") is `oddsBot(1)` = our one-step bot.
Thinking premium = the two-step bot v the one-step bot, the measure FIGHT4FIX1 used ("thinking premium = the two-step bot v the
one-step bot", 61.3 then) - not core3_skill.mjs, which is the core3 game's.
Rounds: A (control on both bots + every switch alone), B (the budgeted clinch and its readers; reserve and cap 20 to 4 seeds;
caps 15 and body work outside), C (the combined row D, the clinch pair, the fixed-answer search) = the three tuning rounds;
then D2, the combined row rebuilt with the best clinch C found (no new switch or number).

## Decided by Claude
- The clinch bars were written for "a man who ALWAYS clinches". Today he wins **1.7%**: the referee's point (holdWarn 3) already
  kills clinch spam. The line all three cup players actually used is the BUDGETED clinch: hold every lead of 2+ cards while a
  hold is still free of the point. I measured the bars against that habit (clSmart) and kept always-clinch as a row.
- The "reads he clinched the last two" leader can never meet the budgeted clincher (after two holds he stops), so a second
  reader was added: "he clinched the last one and has a free hold left" -> open with the Uppercut or Left Body Hook. Both shown.
- gasOne was NOT needed: trading into a lone jab of a man under 3 stamina wins 51.7 today and 50.7 on the candidate (bar 52).
- critCapBW 1 (body work outside the cap) was added in round 2 as the brief's feedback rule said, after cap 20 put Iron at 40.2.
- "Crit-decided" = the bout was stopped by a crit (the stopping punch, a KO or the third knockdown) + bouts on the cards won by
  the man with more knockdowns (every knockdown is a crit on a hurt head).

## In plain words
- **The clinch: `clinch2 60` + `clinchUp 25` pass.** The budgeted clinch falls 46.3 -> 35.6 v the house bot; a leader who
  reads it and opens with the inside punch gains +3.6 / +4.5 (bar +3). The second hold of a round holds at 60, and a man who
  ties up into an Uppercut or a Left Body Hook holds 25 less.
- **The tired bot: `bot.reserve 6` passes, the rules need nothing.** The bot keeps 6 stamina unless the other man is hurt or 2
  exchanges are left; under 6 with the lead it breathes; a press that would leave it under 6 banks. The bot at 1 stamina or
  less: 15.0% of exchanges -> 8.6%; lone jabs from a man under 3: 3.36 -> 1.84 a bout.
- **The crit cap fails at every size.** It trims the numbers on the option card (Iron's Body Jab into a gassed, hurt, trading
  man: 60% -> 33 / 28 / 23 at caps 30 / 25 / 20), but bouts decided by a crit stay at 45-54% against 52.9% today. Bouts are
  decided by ordinary crits on a hurt head (heavy punch 20 + hurt 10), not by the five-bonus stacks. With body work inside the
  cap Iron falls to 40.2; with body work outside nothing about the bouts changes.
- With the candidate the thinking premium RISES (50.8 -> 56.0), early endings stay level (30.0 -> 29.2), and no fixed answer
  wins over 51 (best: trade into a tired man 50.7).

## One-rep trial (docs/lock1a/trial.log; `node proto/twohands/tools/lock1a/lock1a_probe.mjs probe=trial` -> LOCK1A TRIAL DONE)
One printed bout per new switch, every clinch roll, reserve decision and capped crit printed: control; clinch2 60 (second
holds at 60%); clinchRise 1; clinchUp 25 (Iron's inside punch: "cannot tie him up (rolled 77 over 35%)"); bot.reserve 4
("keep st 6 (cut 684 of 699 plans)", "bank st 3", breaths); gasOne 1 ("Iron (1 stamina) leads a lone Jab: trades priced Jab 2
(card 1) ..."); critCap 20 ("+30 body work, -20 the cap"); and one card's stack at caps 0 / 30 / 25 / 20 / 20+BW
(60 / 33 / 28 / 23 / 53%). Read before the sweep: every rule does what it says; caps hold.

## Control arm (every new switch 0; 4 seeds, 480 bouts) - reproduced
| Row | earlier | LOCK1A control |
|---|---|---|
| styles Silk / Iron / Ghost, one-step | FIGHT4FIX1 48.8 / 48.0 / 53.3 | 49.2 / 48.1 / 52.7 +/-5.5 |
| ending early, one-step / two-step | FIGHT4FIX1 30.8 / 34.8 | 30.0 / 34.6 |
| styles, two-step | FIGHT4FIX1 49.5 / 48.3 / 52.5 | **43.9 / 48.9 / 57.2** (Silk and Ghost outside 45-55 TODAY) |
| thinking premium | FIGHT4FIX1 61.3 (4 seeds x 90) | **50.8 +/-4.5** (the premium has gone since FIX1; not this task's change) |

## Today's numbers for every bar (control)
| Bar | Today |
|---|---|
| always-clinch v level-1 (<=45) | 1.7 (already dead) |
| budgeted clinch v level-1 (<=45) | 46.3 +/-4.5 |
| clinch share of the bots' answers (10-25) | 5.0 (already UNDER the band - the bots do not over-clinch; the players do) |
| reader of the clinch gains (+3) | +2.1 / +1.9 |
| bot at <=1 stamina (<20% of exchanges) | 15.0 / 13.8 (one / two-step) - passes today |
| always trade v a man under 3 stamina (<=52) | 51.7 - passes today |
| ending early 20-35, every pair | 30.0 overall; pairs S-I 27.5 / S-G **15.6** / I-G **46.9** - two pairs out TODAY |
| crit-decided | 52.9 (26.0 stopped by a crit + 26.9 knockdowns on the cards) |

## Each switch alone (one-step bot)
| Row | bouts | Silk / Iron / Ghost | early | crit-decided | clinch % | bot st<=1 | budgeted clinch | reader gain two / one | trade v tired | premium |
|---|---|---|---|---|---|---|---|---|---|---|
| control | 480 | 49.2 / 48.1 / 52.7 | 30.0 | 52.9 | 5.0 | 15.0 | 46.3 | +2.1 / +1.9 | 51.7 | 50.8 |
| clinch2 60 | 480 | 48.9 / 46.6 / 54.5 | 31.7 | 53.5 | 4.4 | 15.2 | **41.0** | **+5.9 / +6.1** | - | - |
| clinchRise 1 | 240 / 480 | 47.5 / 46.3 / 56.3 | 27.5 | 50.0 | 4.8 | 14.9 | 40.8 | +0.2 / -2.1 | - | - |
| clinchUp 25 | 240 / 480 | 48.8 / 48.1 / 53.1 | 30.0 | 48.8 | 3.2 | 16.6 | 42.8 | +0.2 / -1.0 | - | - |
| clinchUp 25 + clinchRise 1 | 480 | 48.8 / 50.9 / 50.3 | 31.3 | 49.2 | 3.1 | 16.4 | 36.4 | -5.9 / -2.8 | - | - |
| **clinch2 60 + clinchUp 25** (best pair) | 480 | **50.2 / 49.1 / 50.8** | 31.3 | 50.4 | 2.9 | 16.6 | **39.8** | **+5.1 / +3.4** | - | - |
| bot.reserve 4 | 480 | 47.2 / 54.1 / 48.8 | 31.9 | 51.3 | 5.3 | 9.3 | - | - | 53.1 | - |
| bot.reserve 6 | 480 | 47.2 / 46.9 / 55.9 | 28.3 | 49.2 | 5.1 | **7.8** | - | - | **49.4** | - |
| critCap 30 | 240 | 48.1 / 46.3 / 55.6 | 32.1 | 50.8 | 4.7 | 13.7 | - | - | - | 46.3 |
| critCap 25 | 240 | 49.4 / 45.0 / 55.6 | 30.8 | 52.5 | 4.5 | 13.8 | - | - | - | 57.1 |
| critCap 20 | 480 | 54.1 / **40.2** / 55.8 | 27.9 | 47.5 | 5.0 | 14.2 | - | - | - | 57.2 |
| critCap 15 | 240 | 56.3 / **42.5** / 51.3 | 29.2 | 45.4 | 4.7 | 13.6 | - | - | - | 47.1 |
| critCap 20, body work outside | 240 | 50.6 / 48.8 / 50.6 | 31.3 | 53.8 | 5.1 | 15.2 | - | - | - | 56.0 |
| critCap 15, body work outside | 240 | 48.1 / 50.0 / 51.9 | 29.2 | 52.5 | 4.8 | 15.2 | - | - | - | 55.4 |
Crit-decided bar = a third under today = 35.3 or less. Best cap: 45.4 (cap 15, Iron 42.5). **C: none passes.**
Reader gains: each habit row is +/-4.4, so a gain is +/-6 - the +3 bar sits inside the noise of one row; the pair and D2 pass
it on both readers, clinch2 60 alone by the most.

## The combined row (D2 = clinch2 60 + clinchUp 25 + bot.reserve 6), both bots, 4 seeds x 480
| Bar | Today one / two-step | D2 one-step | D2 two-step | |
|---|---|---|---|---|
| styles 45-55 | 49.2 / 48.1 / 52.7 ; 43.9 / 48.9 / 57.2 | **46.3 / 51.3 / 52.5** | 44.2 / 55.9 / 49.8 | one-step PASS; two-step 0.8 / 0.9 out (today 1.1 / 2.2 out) |
| no pairing over 60 | 54.4 / 44.1 / 50.6 ; 47.2 / 40.6 / 45.0 | 50.0 / 42.5 / 52.5 | 46.3 / 42.2 / 58.1 | PASS |
| ending early (today +/-5) | 30.0 ; 34.6 | 29.2 | 35.8 | PASS |
| early by pair S-I / S-G / I-G | 27.5 / 15.6 / 46.9 ; 34.4 / 23.1 / 46.3 | 31.3 / 16.3 / 40.0 | 33.8 / 25.6 / 48.1 | out as today (S-G, I-G), none worse by 5 |
| budgeted clinch v level-1 <=45 | 46.3 | **35.6** | | PASS |
| reader gain +3 (two / one) | +2.1 / +1.9 | **+3.6 / +4.5** | | PASS |
| clinch share of bot answers 10-25 | 5.0 ; 5.0 | 3.2 | 3.4 | FAIL (today fails too: the bots never over-clinched) |
| bot at <=1 stamina <20% | 15.0 ; 13.8 | **8.6** | **8.1** | PASS |
| trade into a man under 3 stamina <=52 | 51.7 | 50.7 | | PASS (no gasOne) |
| lone jabs from a man under 3, a bout | 3.36 ; 2.92 | 1.84 | 1.71 | halved |
| crit-decided down a third | 52.9 ; 51.9 | 48.3 | 55.2 | FAIL (not touched by A or B; C cut) |
| thinking premium, not lower | 50.8 | **56.0 +/-4.4** | | PASS (up) |
| best fixed answer (search) | trade-v-tired 51.7, read the first punch 41.7 | trade-v-tired 50.7, read 43.5 | | PASS |
D (clinch2 60 + reserve 6, no clinchUp) for comparison: one-step 47.2 / 46.9 / 55.9, Ghost v Silk 60.6, reader gain +2.6 / +0.1 -
the pair is what makes the read pay. Dc (D + cap 20 with body work outside, 2 seeds): crit-decided 47.9, Iron v Ghost 60.0 - no gain.
Fixed-answer search on D (2 seeds): always block high 23.3, low 3.8, block where the first goes 30.6, slip / roll the first
40.4, step back 11.7, take it 0.8, always clinch 0.4, budgeted clinch 36.8, trade into the tired 50.8.

## Feedback loops (read)
- Clinch weaker -> more punches land -> more hurt men -> more clinches: early endings 30.0 -> 29.2 (stop rule +5: not hit);
  the bots' clinch share falls 5.0 -> 3.2, so no clinch spiral.
- Bot reserve -> fewer tired men -> longer bouts -> more on the cards: on the cards 70.0 -> 70.8; exchanges a round 9.46 -> 9.47.
  The judges matter no more than today.
- Crit cap -> fewer knockdowns: stopped-by-a-crit fell (26.0 -> 18.5 at cap 20) but knockdowns on the cards rose (26.9 -> 29.0):
  the crits moved from finishing to scoring. Cut, so B's bars are not re-read under it.
- Iron under the cap: 40.2 at cap 20 -> the brief's rule applied (body work outside the cap): Iron back to 48.8, and the cap then
  moves nothing.

## Switches to turn ON (the port is its own task: JS + scripts/rules/fight4, both homes)
- **clinch2 60** (exists): his second hold of a round at 60%.
- **clinchUp 25** (new): a hold against a lead whose first SHOWN card is an Uppercut or a Left Body Hook is 25 lower. The page shows
  the lower % on the Clinch option (as every number). A feinted first card counts as shown.
- **BOT.reserve 6** (new, bot only): fight4_bots.mjs lockPlans / chooseReact.
- Stay OFF, kept in the patch at 0: clinchRise, gasOne, critCap, critCapBW. The patch also carries LOCK (the probe's lead filter
  hook) and planCost; the port may drop LOCK.
Port check: `git apply docs/lock1a/scratch.patch`, set the three values, re-dump, tests/fight4_rules_match_test.gd.

## For the owner
Three players said the same three things about the card fight. Two of them were real and are fixed in the numbers: tying a
man up no longer stops everything for free - the second hold of a round works less often and stepping in to hold against an
uppercut or a body hook mostly fails, so the player who leans on the clinch now loses (36 in 100) and the one who sees it
coming wins more. The house fighter now keeps some breath back, so it is half as often a sitting duck at the end of a round.
The third - big stacked critical chances - I trimmed and measured, and it did not change how fights are decided: knockdowns
come from ordinary heavy punches on a hurt fighter, so I left it off. The house fighters now also reward thinking more than
before (56 in 100 for the deeper thinker, was 51).

RESULT: node proto/twohands/tools/lock1a/lock1a_probe.mjs probe=trial -> LOCK1A TRIAL DONE
