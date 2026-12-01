# FIGHT4BAL - the new fight's balance, from Claude's own bout (S588, 2026-12-01)

Source: `ops/research/FIGHT4_PLAY_S587.md` (one bout by hand, nine findings). Tools: `ops/research/s588_fight4/`
(`round.sh` = 4 seeds on both bots, `queue.sh`, `table.py`, `habit_try.sh`), the new `proto/twohands/core/fight4_habits.mjs`.
Every candidate is a `tune=` switch; the rules file was not edited while a round ran.

## 1. What the hand-played bout could not tell me, and the tool that could
The nine findings came from ONE bout on one side. A style table cannot check them either: the bot weighs one exchange,
and every trick I used pays in the NEXT one. So each trick became a HABIT laid over the level-1 bot and played against
the plain bot (`fight4_habits.mjs`, 240 bouts a habit a seed; a habit far over 50% is a hole a player will find).

| habit (what I did by hand) | overall | worst pairing | verdict |
|---|---|---|---|
| clinch every time he is at Close (faster man) | 44-48% | Ghost v Iron 20-30% | NOT an exploit: a trap. My finding 2 was wrong |
| clinch at Close whoever is faster | 34-39% | Iron 29-31% | a trap |
| lead with one punch only | 35% | - | a trap (finding 5's "one punch keeps the lead" does not pay) |
| never more than 2 punches, a breath at 4 stamina | 50% | - | neutral: saving stamina buys nothing (finding 1, the leader's side) |
| step back from every attack | 23% | - | a trap |
| trade every time | 15% (74% of bouts end early) | - | a trap |
| step back every lead from Mid / Close | 41-46% | Silk v Iron 65-73% on the S587 bot | a hole only against the S587 bot |
| slip a straight punch, roll a hook, always counter | 39-46% | Ghost v Iron 64-80% | a hole against Iron |
| **block where the first punch goes, every time** | 46-54% | **Silk v Iron 78-85%, Ghost v Iron 83-95%**, 2% of bouts ending early | **THE HOLE** |

## 2. The hole: the pressure fighter loses to a man who simply blocks
Read in a logged bout (`fight4_habits.mjs n=1 only=blockFirst ids=ghost,iron log=ghost,iron`): Iron leads with a heavy
head punch, the blocker blocks high at 88-94%, each blocked heavy punch costs Iron 4 stamina (3 + 1), he is empty after
two exchanges, and the judges count clean punches - a jab scores what an overhand scores - so the careful man wins every
round on the cards without ever being in danger.

Three causes, measured one at a time:
1. **The bot could not learn it.** It remembered a man's answers overall, not what he answers to a head punch against a
   body punch, so "he blocks what I show" was invisible to it. A pressure fighter who shows a body punch and then goes to
   the head beats the blocker 55-92% (blockFirst falls to 19%). FIXED IN THE BOT: answers are remembered for each kind
   of first punch (`BOT.see`), and before a man has shown a habit the bot expects the sensible answers (`BOT.pb`,
   `BOT.pr`). This is the instrument and the house bot the owner plays; no rule changed.
2. **The judges.** With damage-only judging the hole closes (Silk v Iron 48%) but the out-fighter cannot win (Silk
   40%, 45-54% of bouts end early). SCORING A PUNCH BY ITS WEIGHT (light 1, medium 2, heavy 3, a crit one more;
   `judge 2`) sits between: the flattest style table measured so far, and the hole halves.
3. The guard and stamina switches (guard wears through the round, the blocker pays for a medium / heavy punch, no tax
   on a blocked punch, a broken guard stays broken, the breaker keeps the lead, heavy punches harder to block) did NOT
   close it (78-95% under every one) - and the guard-break pair makes Iron the best style (58%). Left OFF.

## 3. Rounds (4 seeds, both bots; styles Silk / Iron / Ghost, pairings Silk v Iron / Silk v Ghost / Iron v Ghost)
| set | level-1 bot: styles | pairings | ending early | two-step bot: styles | pairings | ending early |
|---|---|---|---|---|---|---|
| S587 rules, S587 bot (`s587_fight4/r_base`) | 52.0 / 43.5 / 54.5 | 56.8 / 47.8 / 44.0 | 27.5% | 56.2 / 45.2 / 48.5 | 58.0 / 54.5 / 48.2 | 32.8% |
| S587 rules, the bot that remembers (`base2`) | 50.8 / 46.8 / 52.8 | 53.0 / 48.8 / 45.8 | 31.2% | 52.0 / 51.0 / 47.2 | 52.2 / 51.8 / 54.2 | 34.0% |
| **weight scoring, `judge 2` (`judge2`) - ADOPTED** | **49.0 / 49.0 / 52.0** | **53.8 / 44.0 / 51.8** | **32.0%** | **50.8 / 51.5 / 48.0** | **48.5 / 53.0 / 51.2** | **39.5%** |
| damage scoring, `judge 0` | 40.5 / 57.2 / 52.2 | 40.2 / 41.5 / 54.2 | 45.0% | 47.2 / 55.0 / 48.0 | 48.5 / 45.8 / 58.2 | 54.5% |
| judge 2 + the breaker keeps the lead + the guard stays broken | 43.8 / 58.2 / 48.0 | 41.5 / 45.5 / 58.0 | 39.8% | 50.0 / 56.5 / 44.0 | 45.5 / 54.2 / 58.0 | 45.8% |
| judge 2 + points tie-break (`tie 2`) (`adopt`) | 51.5 / 45.2 / 53.2 | 59.5 / 43.8 / 49.8 | 32.2% | 52.5 / 49.0 / 49.0 | 51.5 / 53.0 / 49.8 | 40.0% |
| ... + the bot expects sensible answers (`bot.see 12, pb 6, pr 3`) (`cand1`) | 48.8 / 51.8 / 49.5 | 49.2 / 48.5 / 52.8 | 39.8% | 56.5 / 43.2 / 50.2 | **64.2** / 48.8 / 50.5 | 39.2% |
| `adopt` + the hurt window on a medium / heavy punch (on `cand1`) | 47.8 / 51.2 / 51.8 | 49.2 / 45.8 / 51.0 | **44.2%** | 54.0 / 47.5 / 48.5 | 60.8 / 47.0 / 56.0 | **44.0%** |
| `adopt` + the first punch harder to slip (`slipFirst 15`) | 48.5 / 44.2 / 57.2 | 54.5 / 42.0 / 43.2 | 33.2% | 55.5 / 45.5 / 49.5 | 57.5 / 53.5 / 48.2 | 40.2% |
| `adopt` + hitting air hands the lead over (`shortLead 1`) | 56.2 / 45.0 / 49.2 | 59.8 / 53.0 / 49.2 | 33.8% | 57.2 / 44.0 / 49.0 | 59.0 / 55.8 / 46.2 | 37.2% |
| `adopt` + only the clincher gets the stamina (`clinchNoBack 2`) | 52.0 / 44.5 / 53.8 | 58.8 / 44.5 / 48.2 | 32.0% | 60.2 / 41.2 / 49.0 | 62.8 / 57.2 / 45.2 | 35.0% |
| `adopt` + the lead needs more landed than stopped (`leadMore 2`) | 47.5 / 47.5 / 55.2 | 50.5 / 44.8 / 45.0 | 31.5% | 48.5 / 50.0 / 51.2 | 50.5 / 46.8 / 50.5 | 38.5% |
| `adopt` + a Body Cross for the out-fighter (`outBody 1`) | 57.5 / 43.2 / 50.0 | **63.5** / 51.0 / 49.8 | 32.0% | 57.2 / 45.0 / 47.8 | 59.2 / 54.8 / 49.8 | 33.8% |

Bars: styles 42-58, pairings 40-60, 25-40% ending early. ADOPTED = `judge 2` alone: every style and pairing inside the
bars on both bots, the flattest table of the session. Fixed lines under it: random 8.8%, every other 0-3.0%. Knockdowns 0.6 a bout, crits 4.8 a man, the lead changes 16.8 of 27 exchanges. STILL OUT: the two-step bot
beats the one-step bot 55.5% (bar 70-85); one roll moves the win chance 17.5 points (bar 15); Step back 3% and Clinch
5-6% of answers.

Habits under the adopted scoring (seeds 30 / 31, 240 bouts a habit a seed; the points tie-break was on in these runs):
block-the-shown-place 46 / 45% overall, v Iron 88 / 75 (Silk) and 78 / 73 (Ghost) against the one-step bot, 70 / 65
against the two-step bot; read-the-line 47 / 42% overall, v Iron 65-75; two punches at most + a breath at 4 stamina
55 / 59% (it was 50% under the old scoring: planning stamina starts to pay); body-first 53 / 55%; every other habit
13-47%. **THE HOLE IS SMALLER, NOT CLOSED: a careful man still beats the house Iron about three times in four.**

## 4. What each of the nine findings came to
| # | finding from the bout | what the measuring said | now |
|---|---|---|---|
| 1 | the defender's economy: leading costs, answering is free | TRUE, and it is the hole of section 2 - but none of my three fixes works: no tax on a blocked punch 51% early endings (trial), stamina back for landing 44-62% early, the blocker paying for a heavy punch 80% still (and Iron 33% at the trial) | weight scoring adopted; the hole is open at 65-88% v the house Iron |
| 2 | the clinch at Close is automatic for the faster man | FALSE: clinching every time wins 40-48% (Ghost v Iron 13-30%). I clinched four times and LOST that bout | no clinch switch adopted; `clinchNoBack 2` leaves clinch at 6% of answers and tips Silk to 60% |
| 3 | slip-and-counter decides the damage | as a habit 39-47% overall, 65-80% v Iron only. `slipFirst 15` cuts slips from 29% to 22% of answers but lifts Ghost to 57% and Iron v Ghost to 43% | OFF; a candidate only together with something for Iron |
| 4 | the treadmill (he walks back in for nothing) | `walkThrough 2` takes Iron to 39-40% (trial, and Arena's four seeds): he is the weak style, not the strong one | OFF |
| 5 | the lead does not move | among bots it changes hands 17 times in 27 exchanges; leading with one punch to keep it wins 32-35% | not a hole; `leadMore 2` is neutral: OFF |
| 6 | Block high covers five of the out-fighter's six punches | a Body Cross makes Silk 57% and Silk v Iron 63.5% | OFF: the out-fighter does not need it |
| 7 | the guard bar never mattered | `regen 1 / 0` do not close the hole (78-95% still). Arena: with a guard that does not come back in a round the deep bot's edge goes 45.5 -> 50.2% with the styles at 52 / 48 / 51 | OFF; the first candidate for FIGHT4THINK2 |
| 8 | the hurt window opens on the wrong moments | the new trigger lifts early endings to 44% on both bots | OFF |
| 9 | scoring: 13-2 and 6-5 are both 10-9, and I lost on damage with more clean punches | WEIGHT SCORING is the session's one adopted rule. The points tie-break moves ~5 points from Iron to Silk (Silk v Iron 59.5%): OFF, level cards still go to damage. The 10-8 round (`wide`) was not measured under weight scoring | `judge 2` ON |

Also measured for FIGHT4ANS: `shortLead 1` (a combination that only hit air hands the lead over) takes Step back from
3% to 7.2-7.8% of answers - the first lever that moves it - with Silk at 56-57% and Silk v Iron 59-60% on the points
tie-break base. NEXT: measure it on the adopted base (damage tie-break, ~3 points kinder to Iron).

Bug found by Arena and fixed: with `stBack 0` a hurt body took stamina to -1 and no plan was legal (floored at 0).

## 5. Feedback loops looked at
- Land more -> stamina back -> throw more (`landBack`): no cap short of the tank; one-rep trial 44-62% of bouts ending
  early. Rejected at the trial.
- No tax on a blocked punch (`blockTax 0`): more punches -> more knockouts, 51% early at the trial. Rejected.
- A broken guard stays broken + the breaker keeps the lead: break -> lead -> break. Capped by the guard coming back at
  3 after one exchange, but it lifts Iron to 58%: OFF, kept as the lever if Iron ever needs one.
- Weight scoring: heavy punches score more -> heavy hitters lead with them more -> more misses hand the lead over (the
  existing cap) and more stamina spent; early endings moved 31 -> 32 (level 1) and 34 -> 39.5 (level 2, the top of the bar).
