# FIGHT4THINK - the deep bot (plays the next exchange too) and what it wins against the one-step bot (S588)

Task: `ops/research/TASK_FIGHT4THINK.md`. New files: `proto/twohands/core/fight4_deep.mjs`,
`proto/twohands/core/fight4_think.mjs`, this page, and the outputs under `ops/research/s588_fight4/think/`.
No existing file was touched. Everything below was measured with plain node (v22), no installs.

## What was built

**`fight4_deep.mjs`** - `export const deepBot = (opts) => ({ lead, answer, react })`, the same shape as `oddsBot`.
For each candidate (a lead plan, an answer, a reaction) it plays THIS exchange exactly as the level-1 bot does:
the defender's answers drawn from his habits (`habitAnswer`), the hidden punches replaced by the bot's own
`guessCombo`-style guess - never read - and reactions settled by a rule of thumb (`quick`/`settle`). Then it plays
ONE MORE whole exchange with a cheap policy on both sides and values the state after that with `value()` from
`fight4_bots.mjs`. So it maximises what the exchange leaves behind for the next one: stamina both men have left,
the range they end at, the worn guard, the hurt head or body, who holds the lead. It never reads `G.cur.combo`
beyond what the defender sees (first punch and count); a look-ahead replaces them with its own guess first,
exactly as `chooseAnswer` does. Imports come from `fight4_rules.mjs` and `fight4_bots.mjs` only. The helpers
`some`, `habitAnswer`, `guessCombo`, `quick`, `settle` are NOT exported by `fight4_bots.mjs`, so they are copied
into the new file verbatim (the task says to copy, not to edit); nothing else was copied.

**`fight4_think.mjs`** - `node proto/twohands/core/fight4_think.mjs [n=10] [seed=30] [tune=k:v,...] [log=1]`, the
`tune=` parser copied from `fight4_sim.mjs` line 10. Every pairing of the three fighters, both corners, the
thinker's corner alternating; the SAME bout seeds for the three match-ups (deep v level 1, deep v level 2,
level 2 v level 1). `log=1` prints the first bout exchange by exchange.

## The table (match-up x seed, mean; `n=10`, 60 bouts a match-up a seed)

| seed | deep v one-step | deep v two-step | two-step v one-step |
|---|---|---|---|
| 30 | 43% | 52% | 38% |
| 31 | 48% | 52% | 57% |
| 32 | 48% | 38% | 52% |
| 33 | 43% | 47% | 47% |
| **mean** | **45.5%** | **47.2%** | **48.5%** |

**The bar is OUT.** The deeper bot must beat the one-step bot in 70-85% of bouts; the honest deep bot wins
**45.5%** (43 / 48 / 48 / 43). It is also just below the two-step bot on this instrument's own seeds (47.2% v
48.5% for level 2 v level 1). The verdict is the mean of four seeds as the brief says; one seed reads ±9 points.

Deep v one-step detail (mean of the four seeds): answers block 34.5%, slip 18.8%, roll 8.8%, trade 24.0%,
clinch 6.8%, back 5.8%, none 1.5%; leads breaths 7.8%, punches a lead 2.34, steps 41.8%, stamina left 19.0%.

## What the deep bot does differently (from the logged bout `ops/research/s588_fight4/think/trial_n4_s30_log1.txt`,
Silk = deep, Iron = one-step)

1. **It takes a breath when its tank is low (R2.9).** `Silk takes a breath (+4 stamina)` then `Iron has the
   lead (he threw nothing)`. A one-exchange bot takes a breath on ~0.5% of leads - the +4 stamina was never worth
   the lead it hands over. The deep bot's two-exchange look-ahead can price that trade. In this bout it was the
   wrong moment (Iron kept the lead and knocked Silk down in R2.10), but it is exactly the play the one-step bot
   cannot see, and the deep bot takes it 7.8% of its leads.
2. **It steps back on the lead to make the whole combination fall short (R3.1).** `Silk steps back (rolled 22 under
   70%) - Long`, then `Iron's Body Jab: FALLS SHORT`, `Cross: FALLS SHORT`, `Overhand: FALLS SHORT`, and
   `Silk has the lead (a missed heavy punch)`. The deep bot leads with a step back, seeing that at Long the
   pressure fighter's three punches land nothing and the missed heavy punch hands the lead straight back. A
   one-step bot steps back on ~3-6% of answers and almost never leads with a step; the deep bot leads with a step
   on 41.8% of its leads.
3. **It resets range before throwing its own combination (R1.4).** `Silk steps back - Mid` then `Silk leads: Check
   Hook and 2 more`. Rather than trade at Close, the deep bot steps back and throws the out-fighter's check hook
   from a reset range - range management on the lead, again invisible to a bot that only weights this exchange's
   shown odds.

## The cheap policies tried

Two cheap policies for the extra exchange were built and measured (deep v one-step, n=10, seeds 30-33):
- **'rule'** - a rule of thumb: leader = best affordable punches by damage x hit %, stepping in when the best
  punch does not reach, a breath under 4 stamina; answer = by the first punch's line and zone, clinch at Close
  when the other man hits harder, a breath under 4 stamina; reaction = the `quick` rule of thumb.
- **'small'** - the level-1 chooser with a small N/K (8 plans, 2 habit draws; 2 guessed scenarios).

Full bot: **'rule' 46.3%**, 'small' 45.3%. Per decision (that decision deep, the other two level-1): lead rule
57.8% v small 52.3%; answer rule 46.5% v small 43.8%; react rule 44.8% v small 46.5%. **Kept 'rule'** - it wins
the lead and the answer, ties the reaction, and is ~9x faster (9 s vs 80 s per 60 bouts), which keeps the bout
inside budget. The honest weakness: the deep answer and react are slightly *worse* than level-1's own - one extra
exchange adds rollout noise to decisions whose consequences are mostly settled inside the current exchange. The
deep lead is the part that pays (57.8% against level-1's lead when isolated).

## The rule table (step 4 - the mean was under 70, so each switch was measured on the same four seeds, `tune=`
on the command line only, no file changed)

deep v one-step = `fight4_think.mjs n=10 seed=<s> tune=<switch>` (seeds 30-33); styles =
`fight4_sim.mjs n=30 seed=<s> level=1 lines=0 tune=<switch>` (styles must stay 42-58).

| switch | deep v one-step | styles silk/iron/ghost |
|---|---|---|
| (baseline) | 45.5% | 52.0/43.5/54.0 |
| regen:1 | 43.8% (38 55 37 45) | 52/46/53 |
| **regen:0** | **50.2% (43 58 55 45)** | 52/48/51 |
| breathe:6 | 46.5% (42 48 53 43) | 52/45/54 |
| stBack:0 | 62.0% (62 62) - 2 seeds crashed | 54/31/66 (3 seeds) - BROKEN |
| bodyDrain:5 | 44.2% (42 45 48 42) | 51/48/52 |
| stRoundC:1 | 47.0% (55 43 50 40) | 56/36/58 - OUT |
| blockPay:1 | 43.0% (33 43 48 48) | 55/42/54 - OUT (iron 41.75) |
| landBack:2 | 36.5% (35 43 35 33) | 54/55/41 - OUT (ghost 41.25) |
| **clinchNoBack:1** | **48.5% (43 43 60 48)** | 51/44/55 |
| walkThrough:2 | 45.2% (48 45 48 40) | 56/39/54 - OUT |
| leadMore:1 | 46.2% (52 43 50 40) | 47/48/55 |

**The one or two that lift the thinking premium most without breaking the styles: `regen:0`** (stamina back
between exchanges removed; +4.7 points, 45.5% -> 50.2%, styles 52/48/51) **and `clinchNoBack:1`** (the man who
clinched gets no stamina from it; +3.0 points, -> 48.5%, styles 51/44/55). Both make a stamina point scarcer,
which is exactly what the deep bot's look-ahead can exploit and the one-step bot cannot. Even so, **no lever
reaches 70%**: the best clean switch leaves the deep bot at 50.2%.

## Seconds a bout

A bout with the deep bot in one corner: **148 ms** (a level-1 bout: 127 ms), one core, well under the 3 s budget.
The deep bot's budget: N=24 plans sampled, K=M=6 scenarios, cheap policy 'rule'.

## What looked wrong in the rules while reading the logs

- **`stBack:0` lets stamina go negative and crashes every bot.** With no stamina back between exchanges,
  stamina reached **-1** (confirmed: round 3, exchange 5, seed 74 of a 400-bout probe) because `setAnswer`
  subtracts the answer cost without flooring at 0 and nothing else clamps it between exchanges. The breath - the
  only zero-cost plan - then fails `planLegal`'s `0 <= f.st` check and `setLead` throws `illegal plan`. Both the
  deep bot and the level-1/level-2 bots crashed on it (2 of 4 think seeds, 1 of 4 sim seeds). The floor belongs
  at 0 before the exchange-end regen.
- **`value()` under-prices stamina, so one extra exchange cannot see the cost of being gassed.** Stamina counts
  0.5 a point against damage's 1 a point, and the rollout is only ONE more exchange. The deep bot's stamina left
  is still only ~19% - it still empties its tank (2.34 punches a lead). The planning signal is real (the isolated
  deep lead beats level-1's lead 57.8%) but the value function caps how much of it the two-exchange look-ahead can
  recover. That is why no rule lever reaches the 70-85% bar: the rules do not yet make a stamina point buy enough
  in the exchanges after the one being planned.
- **Four S588 switches push the styles out of 42-58** as written: `stRoundC:1` (iron 36), `blockPay:1` (iron
  41.75), `landBack:2` (ghost 41.25), `walkThrough:2` (iron 39) - each breaks a style while barely moving or
  hurting the deep premium, so they are not levers to turn on their own.

FIGHT4THINK DONE


## Collected by Claude (S588, 2026-12-01) - read with the page above
- All 101 files are NEW; nothing existing was changed or deleted; both tools parse; the numbers above were re-run in
  part on the PC (below). Measured on the S587 rules and bot (the mirror at 2002744f).
- CORRECTION: `regen` is the GUARD coming back between exchanges (2 a point), not stamina. So the line reads: with a
  guard that does NOT come back inside a round (`regen:0`) the deep bot wins 50.2% (styles 52 / 48 / 51). `stBack` is
  the stamina line.
- RE-MEASURED on the S588 rules and bot with weight scoring (`tune=judge:2`, seeds 30-33, files
  `ops/research/s588_fight4/think/now_judge2_s*.txt`): deep v one-step 50 / 39 / 42 / 45 = **44%**; two-step v one-step
  58 / 50 / 65 / 48 = 55%. The bar (70-85) stays OUT.
- The stamina bug it found is real (`stBack:0` + a hurt body takes stamina to -1): floored at 0 in S588.
- What it means for the queue: one more exchange of look-ahead is not what the rules reward. The deep LEAD alone beats
  the one-step lead 57.8%; the deep answer and reaction are worse. Next (FIGHT4THINK2): make a stamina point buy more
  in the exchanges after the one being planned, then read the bar again - Claude's habit tool says the same from the
  other side: under weight scoring a man who never throws more than two punches and breathes at 4 stamina wins 55-59%.
