# MMACRIT2 - Critic A (code-checked): the revised fight with kicks, wrestling and submissions

`fight4m_check` ok=121 bad=0 (no rule edited). `fight4m_sim n=15` seeds 41/42 (`E:/FightCamp/wt_tmp/MMACRIT2/a_s4*.txt`) match the S594 tables within noise.
My scripts: `wt_tmp/MMACRIT2/lines.mjs`, `bias.mjs`, `getup.mjs`, `bots_fixed.mjs`.

## 1. BALANCE RISK: 5 / 10
**The house bot is handicapped, so every balance table was measured against a weak opponent.** `some()` in `fight4m_bots.mjs`
should sample plans at random, but its swap `[a[i], a[j]] = [a[i], a[j]]` does nothing: the bot only sees the FIRST 36 one-card plans
and first 26 combinations as built. At the opening, every combination it weighs is "step in + Jab or Body Jab" (26 of 164 for the boxer).
Fixed, it beats the shipped bot **54.5% of 480 bouts** (the wrestler 64.2%).

**A solved line: the TEEP WALL.** The kicker leads Teep every time he stands (the bot decides everything else):
**65.8% of 160 bouts** (blade>vine 72.5%, >hands 62.5%, >anvil 62.5%, 40 each). The bot picks Teep 3.7% of the time and never finds it.
95% to hit, costs 1, keeps the lead, drains 1 stamina, pushes him to Long - where Shoot under and Clinch are not offered and Step in
only reaches Mid, where it still lands. Without the push (`teep.push:0`): 36.7%.
Second line, "pass to Mount and punch; Frame / Get Up underneath; Defend on the mat": 45.4% of 480, max pair 60.0%. Not broken.

## 2. Scores (DEPTH / PLAY)
| part | depth | play | why (measured) |
|---|---|---|---|
| Kicks | 5 | 5 | LEGS bar barely matters: 8.4 leg damage a bout v 124 head; legs hurt 0.12 a bout; legs stoppages 4-5%; a check that hurts the kicker 0.11-0.17 a bout |
| Clinch | 6 | 6 | knee + hook are 100% of clinch strikes; Pummel 2.7-4.3%, Step Out 3.6%; clinches run 3.2 exchanges until the referee breaks them |
| Ground + holds | 6 | 6.5 | the hold race is the best idea here (Squeeze 43-49% v Hold and Hit 50-56%, Stack 30-33%); but underneath the only real exit is the referee: 40 stand-ups v 3 Get Ups in 60 bouts |
| Whole | 6 | 6 | |
| Speed | 6 | - | 5-9 answers a beat, plus a reaction window 6-7 times a bout |
| First five minutes | 5 | - | three places x their own answers; Block low that also "checks" is hidden knowledge |

## 3. Map claims the code does not do
1. "The man who ties him up starts with +1 tie": `tryClinch` sets `ties = 0`.
2. Pummel answer "45 + 5 x gap, before the leader's clinch card": code is **50**, and it resolves **after** his first card.
3. "Mount is never quiet": no rung check; a missed punch in Mount counts toward the referee stand-up.
4. Teep also drains 1 stamina (not in the map), and that drain is half the teep wall.
5. A critical Frame takes back one rung from Side or Mount (not in the map).
6. Defend v Step Out is -25 also when the OTHER man holds the ties (map: "neutral").
7. A winning Pummel lead from no ties scores 1 judge point; a missed unframed Triangle drops him to Side (neither in the map).

## 4. Options per place
- **Standing**: missing - an answer to the teep (Catch the teep, or Step in that closes two ranges against a kick). Weak - Roll 4%, Block low 7% (little reason to check while legs do not matter).
- **Clinch**: Pummel and Step Out are under 4%. No ties at the start (claim 1), so the ties race rarely starts.
- **Ground**: Frame is 50-67% of bottom leads. It works as a stall: it slows the top man, the fight stays "quiet" (`framedOnly`), and the referee stands them up. Sweep 6-8%, Arm Lock 6-7% of top leads.

## 5. To reach 10/10 (most important first)
1. **Fix the bot's sampler** (`[a[i], a[j]] = [a[j], a[i]]`) and run every table, habit and line again on 4 seeds. Until then no balance number counts (problem: a weak, predictable opponent).
2. **Break the teep wall**: Teep pushes him back only from Mid (never Long to Out of reach), drains no stamina, and a landed Teep does not keep the lead. Bar: teep line under 55% in every pairing with the fixed bot.
3. **The bottom man needs a real way out**: a successful Frame stops counting as quiet, and Get Up from Guard while framed works about 45% of the time (today 3 in 60 bouts). Bar: Get Ups at least equal to referee stand-ups.
4. **Make legs matter, or cut the bar**: 3 landed low kicks = hurt legs (a counter in place of a 34-40 bar); a checked kick counts against the kicker. Bar: legs hurt in 30%+ of the kicker's bouts.
5. **Start the clinch at +1 tie for the man who tied him up** (what the map says), Pummel answer at 45, before his card. Bar: Pummel and Step Out over 8% each.
6. Mount never quiet, as the map says; write claims 4-8 into the map.
7. Show the hold as a race (my picture). 8. Two fresh critic habits against the fixed bot, none over 60%.

## 6. My 10/10 drawn
`ops/research/mmacrit2/A_10.png` (opened; nothing cut, no text on the fighters): Side, arm lock at lock 2 - the strip names rung and hold,
three lock dots with TAP pulsing, cards with cost and effect, his answers with % and his last holds, both staminas "after the squeeze".

MMACRIT2-A DONE
