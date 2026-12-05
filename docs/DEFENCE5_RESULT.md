# DEFENCE5 - defence by body part, probe round 5: is the read worth anything? the ceiling, the read panel, COVER wear (S599)

The task: ops/research/TASK_DEFENCE5.md. Probe only, on a scratch copy of proto/twohands/core taken from main at **1066ea5ad**
(git archive), in E:\FightCamp\wt_tmp\defence5. No game file was edited (nothing in proto/twohands/core, scripts/ or tests/);
every new switch is 0 = F2. Patch: ops/research/defence5/scratch.patch (fight4_rules.mjs + fight4_bots.mjs against 1066ea5ad,
CRs stripped). Round 4's patch did not apply whole on today's main (4 of 10 hunks failed after KICKFIGHT2); they were re-ported by hand.
Code: def5_probe.mjs (def4_probe.mjs + oracle / panel bots, "X@Y" rows, losses, lead share, habit spread, mode=trial),
def5_agg.mjs, runner.sh (2 node processes at most, waits 5 min on a watchdog RED). Queues: queueA (control + ceiling), queueB / C / D
(three tuning rounds), queueF (the candidate). Raw rows: screens.jsonl (A-D), final.jsonl; pooled: aggA-D.txt, agg_final.txt.
Population (every row): the three pool men - silk (out-fighter), iron (pressure), ghost (counter) - in all six ordered pairings, both
corners, never two identical fighters; a habit row plays the level-1 odds bot (or the bot after the @), corners alternate.
Studies followed (prior_research defence cover shell read): defence4/CRITIC_A.md (this round's spec, in its order), DEFENCE4_RESULT.md,
defence3 critics, FIGHT4FIX1 (tiredDef 5 ON in every row). The watchdog went RED 50 times over the run (RAM 91-95%, commit < 4 GB
with the owner's game open); the runner stopped and waited each time (runnerA-F.log).

## Decided by Claude, in the critic's order
1. Ceiling first (oracle). 2. The hidden-read payoff - run because the oracle (62.7) sat under the 70 bar, though over the 60 trigger.
3. The read panel as the bot's eyes. 4. COVER wear. 5. "Stopped in % of losses" on every habit row.
OUT this round, named as next: COVER readable by the leader, the always-feint arm, body v head, the kick deck.

## In plain words
- **The rules now pay a perfect read.** A defender who SEES the hidden cards (the oracle) beat the hedge (coverMulti) 62.7 on F2.
  With the new hidden-read CATCH (block a hidden punch: medium counter + the lead) he beats it **71.0 +/-4.1**. So the rules are no
  longer the bottleneck - knowing what is coming is worth 20 points.
- **The read panel does not read.** A bot that guesses the hidden cards from the panel's numbers (his head : body after each opener,
  his heavy-last-card rate, his feint rate by slot) beats the hedge **50.2 +/-4.5** - the same as the plain bot. The level-2 thinker
  (who models the leader's choice instead of counting his habits) does best of the real readers, 54.0. The gap between knowing (71)
  and reading the panel (50) is the whole depth problem now: frequency counts of a leader who chooses by look-ahead carry almost no
  information about his next combination. **Reader bar 58+: FAIL.**
- **The hidden-read CATCH costs the COVER rows** (they never block, so they never read; their opponents do): always-COVER 48.1 -> 37.7,
  coverMulti 50.2 -> 43.1. Both under 45. Making COVER cheap again (cost 1) overshoots (coverMulti 58-60).
- **COVER wear does not make the coverer get stopped.** Heavy only (weight 3) bites only against iron - he is the only man with a
  weight-3 punch - and moved nothing (coverMulti stopped 9.5%). Medium and heavy punches, or 2 stamina, took the COVER rows' wins down
  to 34-40 but they were still stopped in only 3.5-6.9% of their losses. A man who shells up loses on points, not inside the distance:
  a stamina price prices win %, never the knockout risk. **Stopped 15%+ for coverMulti: FAIL in every shape tried.**
- The fixed habits are stopped 33-37% of their losses (ansHigh 36.5, blockFirst 33.5, guess 33.9); always-LOW 82.9.

## One-rep trial (trial.log; also from the repo: node ops/research/defence5/def5_probe.mjs mode=trial -> identical)
One printed bout per new switch (silk v iron, seed 4242): the oracle on F2 (no read catch, as it should be with hidRead 0); hidRead 1
with the oracle (2 READ catches, each "has the lead (he read the hidden punch)"); hidRead 1 level-1 both (3 READ catches, both men);
the panel on F2; coverWear 1 with coverMulti (6 COVERs, 2 wear ticks, each on an Overhand, once an exchange, stamina never under 1);
coverWear 1 level-1 both (1 COVER, no heavy punch met it, no tick). Caps held. Read before the sweep.

## Control arm (F2, every new switch 0; 4 seeds, 480 bouts a row) - reproduced
| Row | DEFENCE4 | DEFENCE5 control |
|---|---|---|
| coverMulti | 50.4 +/-3.2 | 50.2 +/-4.5 |
| always-COVER | 46.5 +/-3.2 | 48.1 +/-4.5 |
| styles silk / iron / ghost | 50.4 / 48.8 / 50.8 (1,512) | 45.9 / 50.9 / 53.1 +/-5.5 (480) |
| early endings | 29.9 | 32.1 +/-4.2 |
| bots COVER % | 3.0 | 3.0 |
Every row inside the noise of round 4 on today's main.

## The ceiling (item 1), F2, 480 bouts a row
| Row | Win % +/- 95% | Stopped in % of his losses |
|---|---|---|
| ORACLE v coverMulti | **62.7 +/-4.3** (58.4-67.0) | 5.6 |
| ORACLE v level-1 | 65.7 +/-4.2 | 28.0 |
| PANEL reader v coverMulti | 47.3 +/-4.5 | 13.4 |
| PANEL reader v level-1 | 52.3 +/-4.5 | 28.8 |
| level-1 v coverMulti (= 100 - coverMulti) | 49.8 | - |
Reading: over 60, so the rules do pay a perfect read; under the 70 bar, so item 2 ran.

## Tuning (2 seeds, 240 bouts a row, +/-6.3 - a filter, not a verdict). Three rounds, the brief's cap.
| Config | What | oracle@cM | panel@cM | coverMulti | always-COVER | styles s / i / g | cM stopped % |
|---|---|---|---|---|---|---|---|
| H1 | F2 + hidRead 1 (hidden punch, zone the shown card did not go to) | 65.8 | 54.6 | 49.6 | 37.9 | 57.5 / 43.4 / 49.1 (worst 67.5) | 5.0 |
| H2 | F2 + hidRead 2 (any hidden punch blocked) | 69.2 | 52.9 | 45.8 | - | 51.3 / 54.4 / 44.4 | 3.1 |
| H1P | H1 + panel sharpened (weights squared) | - | 50.8 | - | - | - | - |
| W1 | F2 + coverWear 1 (heavy only) | - | - | 51.7 | 50.8 | 48.8 / 45.0 / 56.3 | 9.5 |
| H1W | H1 + coverWear 1 | 67.1 | 52.9 | 48.8 | 37.1 | 56.9 / 42.8 / 50.3 | 4.1 |
| C1 | H2 + wear 1 on medium + heavy | 71.7 | 60.0 | 34.2 | 27.5 | 51.3 / 51.9 / 46.9 | 5.1 |
| C2 | H2 + wear 2 (heavy only) | - | - | 39.6 | 33.3 | 51.3 / 55.0 / 43.8 | 6.9 |
| C3 | H1 + wear 1 on medium + heavy | 77.5 | - | 40.4 | 32.9 | 53.8 / 44.7 / 51.6 | 3.5 |
| D1 | H2 + COVER costs 1 | 62.5 | 50.0 | 58.3 | 43.8 | 49.4 / 55.6 / 45.0 | 8.0 |
| D3 | H2 + wear 1 (heavy only) | 68.3 | 50.8 | 43.8 | 39.2 | 51.3 / 55.0 / 43.8 | 5.2 |
| D4 | H2 + COVER costs 1 + wear 1 | - | - | 60.0 | 44.6 | 48.1 / 59.4 / 42.5 | 6.3 |
C1's panel 60.0 is not a read: coverMulti fell to 34.2 against everyone, so anything beats it. Wear in every shape lowers the
COVER rows' wins and leaves their stoppage share at 3.5-9.5%. Candidate G5 = H2 (no wear): the best oracle with level styles.

## The candidate G5 = F2 + hidRead 2 (hidReadW 2), every row on G5 (4 seeds, 480 a row; styles 1,752)
tune: ansCover:1,rhythmBlock:1,catchBlk:1,coverStep:10,coverGen:1,feintLine:1,coverPen:15,slotFix:1,coverCost:2,bot.genV:1,hidRead:2
Base, 1,752 bouts: styles silk **46.8 +/-2.9** / iron **53.9 +/-2.9** / ghost **49.3 +/-2.9**; worst pairing iron v ghost 55.3 +/-4.0;
early endings 25.9 +/-2.1 (F2 32.1: down, not up); lead share silk 49.3 / iron 48.5 / ghost 52.1; hidden reads 4.4 a bout.
| Row | Bouts | Win % +/- 95% (range) | Early % | Stopped him / was stopped (% of his losses) | Bar |
|---|---|---|---|---|---|
| ORACLE v coverMulti | 480 | **71.0 +/-4.1** (67.0-75.1) | 6.3 | 24 / 6 (4.3%) | 70+: **PASS** (point) |
| ORACLE v level-1 | 480 | 62.6 +/-4.3 (58.3-66.9) | 22.1 | 67 / 39 (21.8%) | - |
| PANEL reader v coverMulti | 480 | **50.2 +/-4.5** (45.7-54.7) | 6.9 | 17 / 16 (6.7%) | 58+: **FAIL** |
| PANEL reader v level-1 | 480 | 51.5 +/-4.5 | 22.7 | 71 / 38 (16.3%) | - |
| level-2 DEFENDER v coverMulti | 480 | 54.0 +/-4.5 (49.5-58.4) | 7.1 | 19 / 15 (6.8%) | best real reader |
| PANEL v PANEL (both corners) | 480 | 44.4 +/-4.4 | 25.0 | 60 / 60 (22.5%) | the panel's loop |
| always COVER | 480 | **37.7 +/-4.3** (33.4-42.0) | 4.2 | 11 / 9 (**3.0%**) | 45-52: **FAIL**; 15-35: **FAIL** |
| coverMulti | 480 | **43.1 +/-4.4** (38.7-47.6) | 6.5 | 18 / 13 (**4.8%**) | 45-52: **FAIL**; 15-35: **FAIL** |
| block the shown zone | 480 | 25.4 +/-3.9 | 30.0 | 24 / 120 (33.5%) | 15-35: PASS |
| always HIGH | 480 | 26.9 +/-4.0 | 33.3 | 32 / 128 (36.5%) | 15-35: FAIL by 1.5 |
| always LOW | 480 | 5.2 +/-2.0 | 79.6 | 5 / 377 (82.9%) | 15-35: FAIL |
| guess (block / cover / slip / roll) | 480 | 25.0 +/-3.9 | 30.4 | 24 / 122 (33.9%) | 15-35: PASS |
Bots' answers (base): block 52.3, slip 18.4, trade 12.4, roll 8.4, clinch 2.1, cover 1.9, none 4.1, back 0.5 (%).
(The base bot blocks much more under hidRead 2 - 32 -> 52% - because a block now pays on any hidden punch it meets.)

## Feedback loops (brief) - measured
- COVER wear -> tired -> tiredDef: capped as briefed (once an exchange, floor 1); the trial shows one tick an exchange. Early endings
  never rose more than 5 over F2 (F2 32.1; every wear config 22.5-28.8): the stop rule was not needed.
- A read takes the lead -> the other man reads: lead share stayed 40-60 for every style on every row (lowest: iron 40.7 when the
  other man blocks LOW every time; base 48.5-52.1).
- The panel bots read each other: habit spread before (F2, level-1 both corners) / after (panel in both corners) - head share
  after each opener, max - min, and feint slot 1 v slot 2, in points:
  silk head 36.9 -> 52.5, feint 26.8 -> 28.5; iron head 38.5 -> 45.7, feint 27.1 -> 31.0; ghost head 29.7 -> 43.0, feint 26.1 -> 32.7.
  **No spread fell under 10: the panel did not eat its own food** - the habits are there; the panel's numbers just do not predict
  the next card well enough to change the best answer. Heavy-last-card rate: iron 36.7%; silk and ghost own no weight-3 punch (0).

## Bars
| Bar | Result |
|---|---|
| Control arm reproduces DEFENCE4 | **PASS** (coverMulti 50.2 v 50.4, always-COVER 48.1 v 46.5) |
| Oracle v coverMulti 70+ | **PASS at the point**: 71.0 +/-4.1 (range 67.0-75.1) |
| Reader v coverMulti 58+ | **FAIL**: 50.2 +/-4.5 (the level-2 defender 54.0) |
| Styles 45-55 by range, 1,500+ bouts | **FAIL by the range on silk**: 46.8 +/-2.9 (43.9-49.7); iron 53.9 (51.0-56.8) inside; ghost inside |
| Both COVER rows 45-52 | **FAIL**: 37.7 and 43.1 |
| Every habit row stopped in 15-35% of losses | **FAIL**: COVER rows 3.0 / 4.8, always-HIGH 36.5, always-LOW 82.9; blockFirst and guess pass |
| No fixed answer habit over 52 | **PASS**: the best is coverMulti 43.1 |
| Early endings not up 5+ over F2 | **PASS**: 25.9 v 32.1 |
| Lead share 40-60 every style | **PASS** |

## Verdict (designer)
1. **The ceiling question is answered: the rules pay a read.** With hidRead 2 a perfect read is worth +21 over the hedge. Keep
   hidRead 2 for the next round: a block that meets a hidden punch opens a medium counter and takes the lead.
2. **The read panel as built (zone after opener, heavy last, feint by slot) is not a read.** It is frequency data about a leader
   who decides by look-ahead, so it does not predict his next card. The only real reader that gained (54.0) models the leader's
   decision. Next round: the panel shows what HE does in THIS situation (his range, his stamina band, what he led after your last
   answer - state-conditioned, this fight) and the reader bot uses those conditional numbers; measure the oracle-panel gap again.
   Until a reader reaches 58 against the hedge, the panel is not a depth item to build.
3. **COVER wear is cut.** Tried four shapes; it prices the hedge's win %, never its knockout risk (coverers stopped 3.5-9.5% of their
   losses whatever the price). The stoppage share needs a damage lever on the leader's side - the critic's "COVER readable by the
   leader" (above a cover share, his heavy last card crits through COVER), out of this round by the brief: it goes next.
4. **COVER rows under 45 with hidRead 2**: the coverer never blocks, so never reads; his opponent does. Do not touch coverCost
   (1 overshoots to 58-60); the next round should try coverGen 0 with hidRead 2 (round 4 priced COVER twice: stamina and
   generalship) before anything new.
5. **Silk 46.8** sits on the low edge: hidRead helps the men with more blocking (iron, ghost) more than the out-fighter. Watch it next round.
6. Nothing goes into the game before two critics score DEPTH and BALANCE at 7+.

## Critics
Not run from this worker. Briefs: ops/research/defence5/CRITIC_BRIEF_A.md (plain) and CRITIC_BRIEF_B.md (code-checked).
Launch lines (repo root, a terminal):
  powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\claude_cm.ps1 "You are DEFENCE5 critic A. Read ops/research/defence5/CRITIC_BRIEF_A.md and do it end to end. Commit only your files by pathspec, push."
  powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\claude_cm.ps1 "You are DEFENCE5 critic B. Read ops/research/defence5/CRITIC_BRIEF_B.md and do it end to end. Commit only your files by pathspec, push."

## RESULT lines
RESULT: node ops/research/defence5/def5_probe.mjs mode=trial -> TRIAL DONE (6 bouts printed; identical to the scratch run, trial.log)
RESULT: queueA (F2 control + ceiling, 28 jobs, 3,360 bouts) -> ALL DONE 22:23:53, no FAIL line (runnerA.log; 8 RED waits)
RESULT: queueB (tuning round 1, 40 jobs) -> ALL DONE 00:12:51, no FAIL line (runnerB.log; 12 RED waits)
RESULT: queueC (tuning round 2, 24 jobs) -> ALL DONE 02:27:15, no FAIL line (runnerC.log; 22 RED waits)
RESULT: queueD (tuning round 3, 26 jobs) -> ALL DONE 03:38:50, no FAIL line (runnerD.log; 8 RED waits)
RESULT: queueF (candidate G5, 46 jobs, 6,552 bouts) -> ALL DONE 04:36:05, no FAIL line (runnerF.log)
RESULT: tests/fight4_rules_match_test.gd -> not run: no game file was edited (git diff of proto/twohands/core, scripts/, tests/ is empty for this task)

DEFENCE5 FAILED: reader v coverMulti 50.2 (bar 58+); COVER rows 37.7 / 43.1 (bar 45-52); coverMulti stopped in 4.8% of its losses (bar 15-35)
