# TURNAP3 - the turn, round 3: the owner's playtest review (S596)

Worker: TURNAP3 (Opus console). Brief: ops/research/TASK_TURNAP3.md (with its two Added sections). Read first: docs/TURNAP2_RESULT.md,
docs/PLAYTEST1_RESULT.md, ops/research/turnap3/PLAYTEST_REVIEW_S596.md, ops/research/turnap3/CHAT_REVIEW2_S596.md.
Scratch: E:\FightCamp\wt_tmp\TURNAP3\core (TURNAP2's scratch + this round's switches, all OFF by default; the diff is
ops/research/turnap3/turnap3_scratch.patch). The repo's rules are untouched: `node proto/twohands/core/fight4_check.mjs` = **FIGHT4_CHECK ok=139 bad=0**.

**His chat's own version** (the Added section: "if it has delivered, measure its rule changes first"): nothing had arrived when I started or
finished. There was no new file in Downloads and nothing in ops/research/turnap3. I could not ask (the brief allows no questions), so I measured
our own rules only. When it arrives, its rule changes go through ops/research/turnap3/turnap_probe.mjs the same way.

**Measuring method.** As TURNAP2: every row is 4 seeds x 120 bouts = 480 bouts, 160 a pairing, both house bots (one-step). Each habit runs beside
`plain` on the same dice. The thinking premium is the two-step bot v the one-step bot, 72 bouts a seed. A habit edge carries about +-2.5 of noise,
a pairing about +-4, a style about +-3, the premium about +-2 at 8 seeds. The TURNAP2 pace, re-run on my probe, reproduces TURNAP2's numbers
exactly (styles 54.1 / 45.3 / 50.7, BANK +4.0, DEFEND +3.8, early 40.9%, premium 55.2%), so the rows below compare like with like.

## All the rows (each change one at a time on the row above it unless the label says otherwise)
| config | styles silk / iron / ghost | pairings (s v i, s v g, i v g) | ending early | ALWAYS-BANK | ALWAYS-SPEND | ALWAYS-COUNTER | ALWAYS-DEFEND | s a round |
|---|---|---|---|---|---|---|---|---|
| TURNAP2 pace (bank 10), re-run | 54.1 / 45.3 / 50.7 | 52.5, 55.6, 43.1 | 40.9% | +4 | -3.3 | -8.3 | +3.8 | 21.7 |
| **bank 5** (the owner's rule) | 60.8 / 46.3 / 43 | 56.3, 65.3, 48.8 | 41.3% | -0.3 | -6.3 | -8.6 | +0.5 | 21.8 |
| bank 5 + trade costs the card's AP kept + its stamina (rule 1 as written) | 52.4 / 33.9 / 63.8 | 53.8, 51, 21.6 | 0.8% | -15.9 | -3 | -11.3 | -2.1 | 24.9 |
| bank 5 + trade costs the card's AP kept INSTEAD of stamina | 51.6 / 36.4 / 62 | 52.8, 50.3, 25.6 | 1.1% | -10.3 | -2 | -9 | +3.4 | 25.3 |
| bank 5 + trade costs 1 AP kept + its stamina | 58.8 / 38.1 / 53.2 | 55, 62.5, 31.3 | 2.1% | -2.1 | -0.9 | -6 | +3.1 | 24.9 |
| bank 5 + breath by range 4 / 2 / 0, idle breath off (rule 2 as written) | 49.4 / 83.5 / 17.2 | 18.1, 80.6, 85 | 82.5% | 0 | -1.1 | -3.6 | -0.7 | 23.1 |
| bank 5 + breath by range 2 / 1 / 0, idle breath off | 57.2 / 70.3 / 22.5 | 33.1, 81.3, 73.8 | 78.3% | +1.8 | -0.8 | -3.8 | +3.8 | 23 |
| bank 5 + breath 1 at Long only, idle breath off | 62.6 / 47.7 / 39.7 | 54.7, 70.6, 50 | 51.3% | +4.5 | +0.5 | -8.5 | +6.1 | 22.4 |
| bank 5 + breath 2 / 1 / 0 REPLACING the flat +1 a turn | 66.3 / 36.3 / 47.5 | 66.3, 66.3, 38.8 | 45.2% | +8.1 | +1.2 | -1.7 | +6.6 | 20.8 |
| **bank 5 + idle breath off** (nothing added) | 62.4 / 39.4 / 48.3 | 56.9, 67.8, 35.6 | 35.4% | +3.4 | -2.6 | -4.3 | +0.1 | 21.7 |
| bank 5 + 10-8 on a 10-point round | 61.8 / 45.7 / 42.6 | 56.9, 66.6, 48.1 | 41.3% | -1.5 | -6.8 | -9.5 | -0.4 | 21.8 |
| bank 5 + 10-8 when he was empty on 3 turns | 61.1 / 46 / 43 | 56.9, 65.3, 48.8 | 41.3% | -0.5 | -6.3 | -8.6 | +0.6 | 21.8 |
| bank 5 + the hold warning costs a point (holdWarn 2) | 57.3 / 47.8 / 44.9 | 52.5, 62.2, 48.1 | 42.9% | +5.3 | -5.7 | -6.3 | +3.2 | 21.5 |
| **bank 5 + close-round tiebreak (3 or less)** | 48.6 / 54.7 / 46.7 | 42.5, 54.7, 51.9 | 41.5% | -15.1 | -5.7 | -8.2 | +3.3 | 21.8 |
| bank 5 + Step in at Long + the walk-through costs 1 AP kept | 69.9 / 36.4 / 43.8 | 72.8, 66.9, 45.6 | 33.3% | +3.2 | -2.3 | -3.8 | +3.2 | 21.9 |
| bank 5 + Step in at Long only | 57.8 / 50 / 42.2 | 48.8, 66.9, 48.8 | 43.8% | +4.4 | -3.5 | -6.1 | +2.3 | 21.7 |
| bank 5, no idle breath + counter crit +10 (Ghost lever) | 61.1 / 40.3 / 48.6 | 56.9, 65.3, 37.5 | 35.2% | +2.4 | -2.1 | -4.6 | +0.5 | 21.6 |
| ... + counter crit +15 | 59.9 / 41 / 49.2 | 56.9, 62.8, 38.8 | 35% | +1.4 | -2.8 | -5.2 | -0.5 | 21.6 |
| ... + Ghost's slip of a jab steals the turn | 66.3 / 43.3 / 40.5 | 56.9, 75.6, 43.5 | 41% | +2.2 | -2 | -8.3 | +0.1 | 20.9 |
| ... + Ghost's slip takes him inside (free step in) | 59.7 / 40.6 / 49.7 | 56.9, 62.5, 38.1 | 39.4% | +6.9 | -1.2 | -6 | +4.6 | 21.8 |
| bank 5, no idle breath + hold 2 + wide 10 + empty 3 + Step in | 59.9 / 38.8 / 51.5 | 57.5, 62.2, 35 | 36.9% | +4.9 | +1.2 | -6.6 | +1.9 | 21.4 |
| C1 + tiebreak 3 | 51.6 / 44.4 / 54.1 | 49.4, 53.8, 38.1 | 37.1% | -9.2 | +1.2 | -6.4 | +0.7 | 21.4 |
| **D = bank 5 + no idle breath + tiebreak 3** | 49.9 / 48.5 / 51.7 | 43.1, 56.6, 40 | 35.7% | -12.7 | -2.1 | -5.9 | +1.5 | 21.6 |
| D + the bots score the tiebreak | 48.2 / 44.1 / 57.8 | 50, 46.3, 38.1 | 30.2% | -9.8 | +2.1 | -1.4 | +7 | 21.8 |
| bank 5 + no idle breath + tiebreak 2 | 53.6 / 45 / 51.4 | 48.1, 59.1, 38.1 | 35.7% | -9.7 | -2.2 | -8.4 | -1 | 21.6 |
| D + wide 10 + empty 3 | 52.4 / 45.6 / 52 | 46.3, 58.5, 37.5 | 35.7% | -13.5 | -3 | -6.6 | +0.2 | 21.6 |
| **F = D + wide 10 + empty 3 + Step in at Long (THE PAGE)** | 52.8 / 43.8 / 53.5 | 50, 55.6, 37.5 | 34.4% | -11.5 | -0.9 | -6.7 | +1.6 | 21.7 |

## The owner's rule: the bank holds one turn (ACCEPTED, required)
TURNAP1/2 let END TURN keep up to 10 on top of a fresh 5 (a 15-AP turn). Now at most 5 is kept, so a turn never holds more than 10 (`apBank 5`).
The page says it when AP is lost: "keep 5 AP for his turn and your next (max 5), 4 lost"; the log says "keeps 5 AP, 2 lost". **ALWAYS-BANK
re-measured: +4.0 -> -0.3**, and ALWAYS-DEFEND +3.8 -> +0.5. The owner's own rule fixed both habit misses TURNAP2 left. What it broke:
the counter-puncher. Ghost 50.7 -> 43.0, and Silk v Ghost 55.6 -> 65.3. Ghost's hooks only reach at Close, and Silk's stiff jab pushes him out.
With a 10-AP bank he could save up for one long walk-in turn. With a 5-AP bank he can't.

## Rule 1 - a trade on his turn costs the AP he kept (REJECTED in all three forms)
| form | trades a round | head damage a bout-round | ending early | Iron | ALWAYS-BANK |
|---|---|---|---|---|---|
| bank 5, trade costs stamina (today) | 5.9 | 71 | 41.3% | 46.3 | -0.3 |
| the card's AP from what he kept + its stamina | 2.1 | 39 | **0.8%** | **33.9** | -15.9 |
| the card's AP kept instead of stamina | 2.2 | 40 | 1.1% | 36.4 | -10.3 |
| 1 AP kept + its stamina | 2.4 | 43 | 2.1% | 38.1 | -2.1 |
Every form has the same effect. The bots spend their turns and keep little, so a trade is only possible 4.7 times a round instead of 12.7. The trade is
where most damage comes from, so stoppages vanish (ending early 1-2%, bar 25-35) and the presser, whose weapon is the trade, sinks to 34-38%. The bank
habit did not grow; the brief's drop condition was not met, but the style and ending-early bars broke, so it stays out. The review's real worry, "a
flat tax on every punch", is answered by the numbers below (the bot declines more than half the trades it could make).

## Rule 2 - breath by range (REJECTED); the free breath for doing nothing (REMOVED, accepted)
| form (all on bank 5, END TURN breath off) | Silk / Iron / Ghost | ending early | ALWAYS-BANK / DEFEND |
|---|---|---|---|
| +4 Long / +2 Mid / 0 Close, every turn, both men | 49.4 / **83.5** / 17.2 | **82.5%** | 0 / -0.7 |
| +2 / +1 / 0 | 57.2 / **70.3** / 22.5 | **78.3%** | +1.8 / +3.8 |
| +1 at Long only | **62.6** / 47.7 / 39.7 | 51.3% | +4.5 / +6.1 |
| +2 / +1 / 0 REPLACING the flat +1 a turn (same average) | **66.3** / 36.3 / 47.5 | 45.2% | +8.1 / +6.6 |
| **nothing added: only the END TURN breath goes** | 62.4 / 39.4 / 48.3 | **35.4%** | +3.4 / +0.1 |
Stamina from range floods both men. Nobody gasses, the presser's power is never paid for, and bouts end early 50-80% of the time. When it replaces the
flat +1, the out-fighter (who lives at Long) runs away with it. **Taking away the free breath** (+4 for an END TURN with no card) is the part of
the review that holds: ending early 41.3% -> 35.4%. It is in the pace (`turnBreath 0`).
**The judges' activity line:** already so. A round is scored only from clean punches (light 1, medium 2, heavy 3, a crit +1). A turn with no punch
adds nothing. Nothing else on the card scores. The page now says it on the round card.

## Rule 3 - Iron fresh (NOT NEEDED, no lever pulled)
The brief: cut the fresh trader's damage only if Silk's round 1 against Iron is still lost 70%+. **Silk wins round 1 against Iron in 66% of bouts on the
TURNAP2 pace, 56% on the final pace** (loses 34% / 44%). Iron's round-1 trade damage: 22.7 a bout over all his bouts (TURNAP2 pace), 21.5 on D. The
review's 12-for-3 trades are real single exchanges, but across 160 bouts round 1 is not unwinnable for Silk, so the lever (`freshTrade`, built, OFF)
was not pulled.

## The chat's scoring rules (the Added section, each one at a time on bank 5)
- **10-8 on a 10-point round** (`wide 10`): fires 0.10 a round; styles and habits unchanged (61.8 / 45.7 / 42.6 v 60.8 / 46.3 / 43.0). ACCEPTED.
- **10-8 when the other man could not answer on 3 turns** (empty: 0 stamina when he had to answer; `shut 3`): fires 0.01 a round alone, 0.13 with
  wide; nothing else moves. ACCEPTED (it is the boxing rule his chat asked for and it costs nothing).
- **The warning itself costs a point** (`holdWarn 2`): ALWAYS-BANK +5.3, ALWAYS-DEFEND +3.2. REJECTED. The point stays at the third hold of a round,
  with the warning at the second. The page says so.
- **Ring generalship / effective aggression only as a close-round tiebreaker** (`tbM 3`): when a round is within 3 points, it goes to the man who
  landed more points in turns he stepped in, then to the man who ended more of the other's turns on the ropes. Walking forward without landing counts
  for nothing. It flips 0.15 rounds a round. **It is the lever that fixes the bank-5 tilt**: styles 60.8 / 46.3 / 43.0 -> **48.6 / 54.7 / 46.7**,
  Silk v Ghost 65.3 -> 54.7. ACCEPTED.
- **The range ratchet: Step in at Long for the player** (`stepAns 1`: an answer at Long, 1 stamina + 1 AP he kept; he takes the punch, then walks in
  to Mid). It is used 0.13 times a round and moves nothing past the noise. ACCEPTED (the review's P1 and PLAYTEST1's P1). **Closing costs the AI AP
  too** (`walkAP 1`: the presser's free walk-through after a block costs 1 AP kept): Silk 69.9, Silk v Iron 72.8. REJECTED. The walk-through is
  half of what makes Iron Iron.

## Levers tried for the bank-5 tilt that did not work (kept as OFF switches)
- Ghost's counter crit +10 / +15: helps him against Iron (Iron v Ghost 37.5 / 38.8), not against Silk (65.3 / 62.8).
- Ghost's slip of a light punch steals the turn (`ctrReadW 1`): Silk v Ghost **75.6**. A steal ends Silk's turn early, and Silk keeps the rest for
  the counter and the bank.
- Ghost's slip takes him inside, a free step in (`ctrInside 1`): Silk v Ghost 62.5, ALWAYS-BANK +6.9.
- The bots score the tiebreak too (`bot.ea 2, bot.rope 1`): premium 50.7%, Ghost 57.8, ALWAYS-DEFEND +7.0.

## The pace now (the page, v0.596.turnap3)
TURNAP2's (5 AP a turn, counter -15, chain 5, his turn at 1.5x) + **bank 5, no free breath, close-round tiebreak 3, 10-8 on a 10-point round or a
man empty 3 turns, Step in at Long as an answer.** In the probe this is row F.

## Bars (4 seeds, 480 bouts a config, 160 a pairing, both house bots, habits beside plain on the same dice)
| | today (OFF) | TURNAP2 | **TURNAP3 final (F)** | bar | verdict |
|---|---|---|---|---|---|
| styles silk / iron / ghost | 57.7 / 39.4 / 53.0 | 54.1 / 45.3 / 50.6 | **52.8 / 43.8 / 53.5** | 45-55 | Iron MISS by 1.2 (inside the noise) |
| pairings (s v i, s v g, i v g) | 68.8, 46.6, 47.5 | 52.5, 55.6, 43.1 | **50.0, 55.6, 37.5** | 40-60 | Iron v Ghost MISS by 2.5 (inside the noise) |
| ending early | 30.7% | 40.9% | **34.4%** | 25-35 | PASS |
| thinking premium (two-step v one-step) | 53.5% (4 seeds) | 55.2% | **54.1%** (8 seeds, 576 bouts: 55.6 / 51.4 / 52.8 / 52.1 / 55.6 / 54.2 / 55.6 / 55.6) | not lower than OFF | PASS |
| ALWAYS-BANK | - | +4.0 | **-11.5** | under +3 | PASS |
| ALWAYS-SPEND | - | -3.3 | **-0.9** | under +3 | PASS |
| ALWAYS-COUNTER | - | -8.3 | **-6.7** | under +3 | PASS |
| ALWAYS-DEFEND | - | +3.8 | **+1.6** | under +3 | PASS |
| seconds of watching a round | 22.6 | 21.7 | **21.7** | under 25 | PASS |
| seconds between two decisions | 2.0 | 1.4 | **1.5** | under 2 | PASS |
| cards a turn (mean) | - | 2.6 | 2.6 | - | |

D (the same without wide / empty / Step in) passes styles and pairings (49.9 / 48.5 / 51.7; 43.1, 56.6, 40.0), but misses ending early (35.7%) and
the premium (52.1% over 8 seeds). F and D are inside each other's noise. I put F on the page because it carries the three things his chat asked for,
and it is the one that passes the premium. Iron is the man to watch. If the next round wants Iron back to 45+, the measured lead is the walk-through
(`walkThrough`) and his trades. ALWAYS-BANK at -11.5 means one card a turn now loses clearly. A long turn is worth playing, and stopping early is a
choice with a cost.

## The page (proto/twohands/turnap.html + turnap_page.mjs, v0.596.turnap3)
Item 4, help text: every rule line is read from the rules' numbers at load. Answers cost STAMINA. The AP you keep is at most 5. Step in at Long
costs 1 stamina + 1 AP kept. The read and counter, the chain, the scoring.
Item 5, live card faces: every punch card is computed against the live state: behind the jab, after the body punch, his stamina, hurt, the ropes,
full reach, and the counter's +15 when this card IS the counter (TURNAP2's page left that one out). Hovering a card opens our own styled panel (not a
browser tooltip): "to hit 78%: 84 Jab, -6 Speed / crit 13%: 5 Jab, -2 his Chin, +10 at full reach / 1 AP + 1 stamina; card 2 of your turn: his block /
slip -5". Answer cards show the stack of HIS punch, or of your trade.
Item 6, exhaustion in words: each panel lists his state as tags: "BLOWING - empty" (every punch at him +10 crit; he cannot pay to block, slip or
trade), "HANDS DROPPING - tired" (his punches -15 to hit), "SLOWING" (only N AP a turn), "HURT (head / body)". A card that gains from his state
shows it as a gold badge ("+10 he has no stamina").
Item 7, the answer row split: **Defend (costs stamina)** (take it, block, slip, roll, step back, clinch) and **Hit back or walk in** (trades with
their hit / damage and "if it lands first it stops his card", Step in). Block says what it costs your guard: "costs your guard 4 (light 1, medium 2,
heavy 4)". A slip / roll the wrong way says "you move INTO it (+10 crit, +2 dmg)".
Item 8, the round card and the log: the judges' rule is on the round card, read from the rules. Below it, **a running scorecard**: the cards so far,
this round's points and knockdowns, "If the bell went now: 10 - 8 (points)", the tiebreak counts, the turns each man was caught empty, the holds.
The log is grouped by turn, oldest first. Each card is a line ("Iron plays Overhand - a COUNTER"), what it drew is indented under it (the answer
marked with an arrow), and CRIT / DOWN / READ / WARNING / POINT / BELL are flagged in the margin.
Item 9, the bugs:
- Fakes "vanish": they are one a round (`feintCap 1`). It was not a bug, but nothing said so. Now a line under the row says "Fakes: 1 a round - used,
  back next round".
- "AP tyour turn": the old page replaced "his turn" inside "AP this turn". The panel is now built for each side, and says YOUR TURN / HIS TURN.
- "his turn" on your own panel: fixed by the same change.
- GUARD UP's description: "ends your turn. You still answer each of his cards; a Take it meets your guard (your block % -10, -10 a card after his
  first)".
- A blocked jab costing the same guard as an Overhand: it does not. The guard cost already follows the punch's weight (`CHIP`: light 1, medium 2,
  heavy 4). One Block high took 6 -> 2 in the review because it was a heavy punch. The Block card now says what this punch will cost.
PLAYTEST1's turnap items: the help text (P0), "AP tyour turn" / "his turn" (P0), **the head shown at 0, not -8, after a KO** (P0), Step in in the answer
row at Long (P1), **`?seed=N` replays a bout** (P2; also `?you=` / `?him=`). "The bot throws a third Overhand at 0 stamina": a punch already
needs its stamina, so it cannot. What PLAYTEST1 saw was the bot gassing itself with trades by turn 4. The tells now show it as it happens. The
"Check Hook spam on a gassed man" line is the payoff his review asked to protect ("Do not flatten this; it is the reason to play Silk"), so it stays.
The rules' own log text also stopped saying "7 AP to the bank" when only 5 is kept.
Checks: node --check on every module and version.js. `ops/research/turnap3/page_smoke.mjs`: **TURNAP_PAGE_SMOKE ok bouts=9** (466 player decisions,
3,500 hover stacks, every option in a group), **ok fd=1 bouts=9**, and **TURNAP_PAGE_DOM ok bouts=3 clicks=149**. The second part runs the
page's own inline script in node against a stub DOM, plays three bouts by clicking its buttons, checks ?seed= is read, and fails on "tyour",
"undefined" or "NaN" anywhere on the panels, card or log. Nothing was opened in a browser.

## The review's open questions, from the numbers
- **Does the bot ever decline to trade?** Yes, more than half the time. Over the final pace a trade is on offer 12.7 times a round and the bot
  takes it 5.8 times (**45% taken, 55% declined**). The same on the TURNAP2 pace (46%). It trades when the trade's odds beat the defence.
- **Ghost v Silk - what is structurally different?** Very little. In the rules Ghost differs only by numbers: defence 8 (Silk 6), no reach bonus,
  cardio 6 (7), +5 crit on a counter (`cCounterTrait`), and his own two cards (Right Hook, Left Body Hook, both Close only) against Silk's Stiff Jab
  (pushes) and Check Hook (reaches Mid). The turn rule has nothing for a counter-puncher. A read steals the turn for anyone. So Ghost plays as "Silk
  with a better guard who must get to Close", and the bank cap hurt him most. What would make him a counter-puncher in the rule: a man who is paid
  for WAITING. The candidates I measured and why each failed are above (the jab-read steal, slipping inside, a bigger counter crit). The one I would
  probe next is a counter-puncher's bank: his kept AP may go over the cap by the cost of one counter, only spent on a counter card. That is the
  owner's "reserve them" turned into the counter-puncher's style, and it does not touch the other two. One probe round; not done here, because it
  bends the owner's 2-turn rule for one style, and that is his call.
- **Stoppages in 3 rounds?** Yes: on the final pace 31.7% of bouts end by knockout, 0.8% on three knockdowns, 67.5% go to the judges. There are 0.25
  knockdowns a round.
- **Body damage's effects?** Almost none. A bout takes 8.8% of a man's body bar. Body damage is about 5 a round (both men together), head
  damage about 68. BODYDRAIN1's drain takes about 0.4 stamina a round. A HURT body costs 1 stamina back a turn, and body punches add
  +10 crit to the next head punch. Body work is inert in this card set. Neither bot throws many body punches, because the head scores the same
  points and finishes bouts.
- **Is the bank meant to enable a 15-AP alpha turn?** No: at most 10 now (above).
- **What is the intended counter to a fresh presser in round 1?** By the numbers, reads and the tiebreak. Silk wins round 1 against Iron 56% on the
  final pace.

## Depth read (balance + depth only; nobody has played this round)
Gained: the owner's bank rule is in, and it removed the two "solved" spots TURNAP2 left (one card a turn, always defend the counter). One card a turn
is now clearly a losing habit (-11.5), so every turn is a real decision about how far to push. The round has a second axis besides counting punches.
A close round goes to the man who lands while stepping in, so position and pressure matter when it counts, and walking forward without landing still
does nothing. The engine is visible: every number behind a card, his condition in words, why a card is missing, the score as it stands. Not gained:
the counter-puncher is still a skin. Iron is a point or two light. The trade is still free of AP, by measurement, so the review's "reserve them" idea
lives only in the bank. **My read: balance 7, depth 7.** Depth is 7 because three of TURNAP2's four misses are gone, and its one solved spot (ALWAYS-DEFEND)
is now +1.6. It is not 8, because two of three styles are still the same game at different ranges.
What would take depth to 8: the counter-puncher's bank (above), and body work with a real effect (a hurt body costs AP next turn, not 1 stamina).
Each is one probe round.

## For the owner, in plain words
Your rule is in. What you keep at the end of a turn is at most 5, so no turn ever has more than 10 points. That alone fixed the two lazy ways to win
the last test found, playing one card a turn and always blocking the hit-back. Your idea that hitting back should cost the points you kept was
measured three ways. Each time it nearly removed trading from the fight: the pressure fighter lost two bouts in three, and almost no bout ended
early. So it stays out. Hitting back still costs stamina, and the bot already says no to more than half the trades it could make. Breath by range
gave everyone too much stamina: nobody tired, and 8 bouts in 10 ended by knockout. What stayed is the part you were sure of: no free breath for doing
nothing. From your chat's scoring ideas, three went in. A close round (3 points or less) goes to the man who landed while stepping in. A round is
10-8 for a 10-point win or for a man caught empty three turns. Step in is an answer at Long. A warning that costs a point made blocking-and-waiting
too strong, so the point stays at the third hold. On the page, the help now says that defending costs stamina. Every card shows its live numbers
(hover it for each number behind them). A tired man's panel says "HANDS DROPPING", an empty one "BLOWING". The answers are split into Defend and
Hit back. A scorecard shows what the judges would give if the bell went now, and the log is grouped by turn. The test page is
proto/twohands/turnap.html (?seed=N replays a bout). It is a prototype; the real thing is the .exe.

## Files
- proto/twohands/turnap.html, turnap_page.mjs, turnap_rules.mjs / turnap_bots.mjs (fresh copies of the TURNAP3 scratch, every switch in them, the
  page sets the pace), version.js (one entry, 0.596.turnap3).
- ops/research/turnap3/turnap3_scratch.patch: every scratch change against TURNAP2's scratch. Rules: tradeAP 1/2/3, rangeBreath, shut, tbM,
  stepAns, walkAP, freshTrade, ctrReadW, ctrInside; the round's tiebreak and empty counters (copy-on-write, so the bots' look-ahead cannot leak
  into the bout); the log's "keeps N AP, M lost". Bots: BOT.ea / BOT.rope (OFF).
- ops/research/turnap3/turnap_probe.mjs (TURNAP2's, plus round-1 winners, how bouts end, body loss and the new counters), page_smoke.mjs, and
  *.jsonl: every run behind the numbers above.

TURNAP3 DONE
