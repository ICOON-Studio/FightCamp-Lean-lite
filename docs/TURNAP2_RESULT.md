# TURNAP2 - the turn, round 2: the counter, one hidden thing, the round's length (S596)

Worker: TURNAP2 (Opus console). Brief: ops/research/TASK_TURNAP2.md. Scratch: E:\FightCamp\wt_tmp\TURNAP2\core (TURNAP1's scratch + this round's
switches, all OFF by default). The repo's rules are untouched: `node proto/twohands/core/fight4_check.mjs` = **FIGHT4_CHECK ok=139 bad=0**.

**Measuring method.** Every row: 4 seeds (1-4) x 120 bouts = 480 bouts, 160 a pairing, both house bots (one-step). Each habit runs beside `plain`
on the same dice, and its number is its win % minus plain's. The thinking premium is the two-step bot v the one-step bot, 4 x 72 = 288 bouts.
TURNAP1's rule ("AP1": 5 AP, bank 10, steals as built) was re-measured on these bigger dice first. Its habit numbers move: ALWAYS-DEFEND is **+9.1**,
not +4.5, and ALWAYS-BANK is **+5.6**, not +1.0. TURNAP1's 360-bout habit rows were noisier than they looked. One seed of one row can swing 5-8
points, and a habit edge has an error of about +-2.5 at 480 bouts.

## 1. The counter
| change (on AP1) | ALWAYS-DEFEND | ALWAYS-BANK | ALWAYS-SPEND | ALWAYS-COUNTER | styles silk / iron / ghost |
|---|---|---|---|---|---|
| AP1 as built | +9.1 | +5.6 | -5.9 | -4.0 | 51.0 / 49.1 / 50.0 |
| **counter -15** (`ctrDef:15`) | **+4.8** | +9.5 | -6.5 | -6.7 | 50.6 / 48.8 / 50.7 |
| counter -15 + defending it costs the AP he kept (`ctrAP:1`) | +4.2 | **+16.8** | - | - | 48.5 / 51.0 / 50.6 |
| counter -15, the bot's AP pricing switched off (`bot.apOpp:0`, a check) | +3.7 | +6.7 | - | - | 49.4 / 51.9 / 48.8 |
| counter -20 + chain 5 | +4.5 | +4.7 | -4.8 | -5.9 | 53.5 / 46.3 / 50.3 |
| counter -25 + chain 5 | +5.2 | +3.8 | -2.9 | -5.0 | 55.3 / 48.1 / 46.6 |

-15 halves the free defence (+9.1 -> +4.8). Beyond -15 nothing changes (+4.5 at -20, +5.2 at -25): the harder the counter, the more the right
defence is worth, so the two cancel. Making the defence cost the AP he kept is rejected: it makes the one-card turn far stronger (+16.8).
"Show only the counter's kind" was not built: the line (straight / hook / up) would still be shown, and ALWAYS-DEFEND mostly slips and rolls by
the line, so hiding head or body would change little.

**A miss TURNAP1 did not see: ALWAYS-BANK** (one card, then END TURN) wins +5.6 to +9.5. A diagnostic (`bank_diag.mjs`, 36 bouts) shows why. A man
who plays one card a turn gives the other man ONE chance a turn to read him. He lands **3.9 counters a bout against 1.25**, hits 58% of his
punches against 44%, scores the same points from 40% fewer punches, and ends the bout with **19.8 stamina against 9.2**. In TURNAP1's rule
every extra card is one more chance to be read and nothing more. So I added one lever, as a free-hand fix (the brief's three items do not cover it):

**The chain penalty** (`chainPen` N): each earlier card of this turn takes N off the defender's block / slip %. A man under a combination is
worked: his guard tires and his timing goes. The counter is not affected.
| on counter -15 | ALWAYS-BANK | ALWAYS-SPEND | ALWAYS-DEFEND | ALWAYS-COUNTER | styles | pairings | ending early |
|---|---|---|---|---|---|---|---|
| chain 0 | +9.5 | -6.5 | +4.8 | -6.7 | 50.6 / 48.8 / 50.7 | 45.6 / 55.6 / 43.1 | 37.5% |
| **chain 5** | **+4.0** | -3.3 | **+3.8** | -8.3 | **54.1 / 45.3 / 50.6** | 52.5 / 55.6 / 43.1 | 40.9% |
| chain 7 | +2.1 | -8.0 | +4.4 | - | 57.8 / 45.3 / 46.9 | 58.1 / 57.5 / 48.8 | 44.2% |
| chain 10 | +0.9 | -5.8 | +4.8 | - | 60.3 / 49.4 / 40.3 | 55 / 65.6 / 53.8 | 50.2% |

Above 5 the out-fighter (silk) takes over: his cheap jabs chain best. **Accepted: counter -15 + chain 5.**

## 2. One hidden thing: the face-down card
Built as the brief says: one punch, +1 AP, the defender sees only that a punch comes, and it is revealed as it lands. It can never be a fake or a
counter, and two can never be played in a row in one turn. The bot guesses a face-down card from what this man has played face down before.
| face-down form (on counter -15; rows with "c5" also have chain 5) | used (% of punches) | silk / iron / ghost | DEFEND | BANK | ALWAYS-FD | NEVER-FD | early |
|---|---|---|---|---|---|---|---|
| plain (+1 AP) | 24.9% | **63.8** / 44.5 / 41.7 | +1.3 | +5.3 | +1.8 | -1.4 | 42.1% |
| shows its line (straight / hook / up) | 24.6% | 67.2 / 41.9 / 41.0 | +1.6 | +4.2 | +0.7 | -3.2 | 42.3% |
| costs +2 AP | 15.9% | 61.9 / 46.0 / 42.2 | +5.7 | +9.3 | +3.3 | +1.0 | 39.4% |
| c5 + plain | 23.8% | 64.7 / 41.8 / 43.6 | -1.8 | **-0.7** | +2.4 | -1.8 | 49.6% |
| c5 + it lands 10% less often | 20.9% | 64.1 / 44.7 / 41.3 | -3.1 | 0.0 | +1.9 | -1.8 | 45.0% |
| c5 + medium / heavy punches only | 19.0% | 61.3 / 42.8 / 46.0 | -0.4 | +3.8 | -3.3 | -3.4 | 48.8% |
| c5 + the first card of a turn only | 11.4% | 63.5 / 44.7 / 41.9 | +1.3 | +1.3 | +0.6 | -2.7 | 47.7% |

The two-step bot uses it on about a quarter of its punches. Thinking premium with it: **54.3%** (288 bouts; seeds 50 / 57.6 / 52.8 / 56.9), against
53.5% today: it holds. ALWAYS-FACE-DOWN and NEVER-FACE-DOWN stay under +3 in every form, and with chain 5 it even fixes ALWAYS-BANK and
ALWAYS-DEFEND. **But it breaks the styles in every form: the out-fighter wins 61-67%**, even when it is used on only 11% of punches
(`fd_diag.mjs`: silk plays it most, 9.3 a bout, mostly his stiff jab and check hook). It also pushes ending early to 42-50%.
**Not accepted.** It is on the page to try (`turnap.html?fd=1`), not in the pace.

## 3. The round's length (counted the TURNAP1 way: the screen's pace, scripts/ui/fight4)
| | today (OFF) | AP1 | final (counter -15 + chain 5) |
|---|---|---|---|
| seconds of watching a round, every card its own scene | 22.6 | 31.6 | 31.7 |
| the cards of a turn chained (walk home once a turn) | 22.6 | 25.9 | **26.0** |
| **chained + the other man's turn at 1.5x** (his own at full speed) | - | 21.6 | **21.7** |
| seconds between two of his decisions | 2.0 | 1.4 | 1.4 |
| decisions a round a man | 11.5 | 21.9 | 21.9 |
| knockdown counts (kept apart) | 2.3 | 2.4 | 2.5 |

**21.7 s a round: under 25, styles 54.1 / 45.3 / 50.6.** The 1.5x is counted per turn owner (each log line goes to the man whose turn it is,
the walk home to the turn's owner, and the average is taken over both corners as "the player"). Chaining alone gives 26.0 s, still over 25.
Both are needed. The trade-off: the bot's punches go by faster, but every card stops for the player's answer anyway, so he never has to read a
card at speed. The page plays the bot's turn at 300 ms a step (450 ms before).

## 4. The bars, OFF v ON (4 seeds, 480 bouts a config, 160 a pairing, both house bots, the habits beside plain on the same dice)
| | today (OFF) | TURNAP1 (AP1, re-measured) | **TURNAP2 final** | bar | verdict |
|---|---|---|---|---|---|
| styles silk / iron / ghost | 57.7 / 39.4 / 53.0 | 51.0 / 49.1 / 50.0 | **54.1 / 45.3 / 50.6** | 45-55 | PASS |
| pairings (silk v iron, silk v ghost, iron v ghost) | 68.8, 46.6, 47.5 | 45.6, 56.3, 43.8 | 52.5, 55.6, 43.1 | 40-60 | PASS |
| ending early | 30.7% | 36.0% | **40.9%** | 25-35 | **MISS** |
| thinking premium (two-step v one-step, 288 bouts) | 53.5% (51 / 43 / 58 / 61) | 52.8% | **55.2%** (61 / 49 / 49 / 63) | not lower than OFF | PASS |
| ALWAYS-BANK | - | +5.6 | **+4.0** | under +3 | **MISS** (by 1, inside the noise) |
| ALWAYS-SPEND | - | -5.9 | -3.3 | under +3 | PASS |
| ALWAYS-COUNTER | - | -4.0 | -8.3 | under +3 | PASS |
| ALWAYS-DEFEND | - | +9.1 | **+3.8** | under +3 | **MISS** (by 0.8, inside the noise) |
| seconds of watching a round | 22.6 | 31.6 (25.9 chained) | **21.7** (chained + his turn at 1.5x) | under 25 | PASS |
| seconds between two decisions | 2.0 | 1.4 | 1.4 | under 2 | PASS |
| steals a round | - | 1.7 | 1.5 | - | |
| cards a turn / punches a turn / turns with 2+ punches | 3.2 / 2.4 / 82% (a lead) | 2.6 / 1.8 / 50% | 2.6 / 1.8 / 50.5% | - | |

Ending early was already over the bar in TURNAP1's rule on these dice (36.0%; TURNAP1 measured 34.5% on smaller dice). The chain penalty adds
5 points, because a long turn now lands more. The usual levers for that (stoppage thresholds, the knockdown count) are outside this brief. I left it
as a miss, for the round that ports this to the .exe.

## 5. The page
proto/twohands/turnap.html (v0.596.turnap2) + turnap_page.mjs + turnap_rules.mjs / turnap_bots.mjs (fresh copies of the TURNAP2 scratch, every
switch in them, the page turns on the pace). The pace: counter -15, chain 5. The answer row shows the right stop % against a counter (-15 included).
His turn plays at 1.5x. The intro line says both rules in plain words. With `?fd=1`, FACE DOWN punch buttons appear (cost +1). When he plays one,
the page says "He plays a punch FACE DOWN - you answer blind" and the answer buttons show no odds. node --check on every module, on the page's
inline script and on version.js. `ops/research/turnap2/page_smoke.mjs`: **TURNAP_PAGE_SMOKE ok bouts=9** (412 player decisions) and
**ok fd=1 bouts=9** (142 face-down offers). Changelog line in proto/twohands/version.js (0.596.turnap2). Nothing was opened in a browser.

## 6. Depth read (balance + depth only; nobody has played this round)
Gained: the counter is no longer free arithmetic. Defending it right is worth +3.8 instead of +9.1, so trading back or taking it is a real choice.
A long turn is no longer the losing play: the chain penalty gives the third card a reason, and the one-card turn edge fell from +5.6 to +4.0.
The thinking premium held (55.2% v 53.5% today). Not gained: a hidden thing. The face-down card is the right idea for depth (every habit fair, the
premium holds), but in this card set it hands the out-fighter the bout, so the only hidden thing is still the fake. **My read: balance 7,
depth 6** (a stronger 6 than TURNAP1's: two of its three solved spots are now near the bar, not past it). Not 7, so **the .exe estimate stays
TURNAP1's 2-3 sessions**, plus about half a day for the two switches (ctrDef, chainPen: about 10 lines and their match tests).
What would take depth to 7: a hidden thing that does not favour one style. The measured lead: the face-down card's edge comes from the out-fighter's
cheap light punches (stiff jab, check hook). The next probe: a face-down card that costs by the punch's weight, or one the counter-puncher reads
(his trait). One probe round. Not done here, because it adds a style rule the brief did not ask for.

## For the owner, in plain words
Two fixes went in. When he reads you and hits back first, his hit-back is now hard to stop: you are still turning from your own punch. So blocking
it is no longer an automatic answer. And every card you add to a turn wears his guard down a little. Before this, playing one card and stopping
was quietly the best way to play. Now longer turns pay. I also tried your other idea for a hidden card: play a punch face down and he must
answer blind. It works as a choice, and nobody can win just by always or never using it. But it makes the out-fighter far too strong (he wins
6 bouts in 10 or more), so it stays off. You can still try it on the test page by adding ?fd=1 to the address. A round now takes about 22 seconds
to watch (23 today), because the other man's turn plays at 1.5x speed and your own plays at full speed. Still not quite right: bouts end early a
bit too often (41% against a 25-35% target), and the two habits "always block his hit-back" and "always play one card" are each about one point over
the line. The test page is proto/twohands/turnap.html. It is a prototype; the real thing is the .exe.

## Files
- ops/research/turnap2/turnap2_scratch.patch - every scratch change against TURNAP1's scratch (rules: ctrDef, ctrAP, faceDown, fdCost, fdLine,
  fdHit, fdMinW, fdFirst, chainPen; bots: the face-down guess, the blind habit answer, face-down plans, noFD; the probe: habits fdAlways / fdNever,
  per-turn-owner seconds, secRoundFast, fdShare).
- ops/research/turnap2/turnap_probe.mjs, bank_diag.mjs, fd_diag.mjs, page_smoke.mjs; *.jsonl - every run behind the numbers above.
- proto/twohands/turnap.html, turnap_page.mjs, turnap_rules.mjs, turnap_bots.mjs, version.js (one line).

TURNAP2 DONE
