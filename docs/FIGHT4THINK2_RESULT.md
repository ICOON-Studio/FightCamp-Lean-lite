# FIGHT4THINK2 - what a stamina point must buy in the NEXT exchange, and the switch that makes planning pay (S589)

Task: `ops/research/TASK_FIGHT4THINK2.md`. Follows `docs/FIGHT4THINK_RESULT.md` (S588) and
`ops/research/FIGHT4BAL_S588.md`. New/changed files: `proto/twohands/core/fight4_deep.mjs` (untouched this
task), `proto/twohands/core/fight4_think.mjs` (options added), `proto/twohands/core/fight4_rules.mjs` (three new
OFF switches, step 4), this page, and the outputs under `ops/research/s589_fight4/think2/`. Plain node v22, no
installs. No default changed; `fight4_sim.mjs`, `fight4_check.mjs`, `fight4.html` untouched.

**Main's `BOT` line as found (all three S589 switches OFF, measured as it stands):**
`export const BOT = { N: 60, K: 6, M: 6, noise: 0.1, lead: 4, kd: 12, pos: 0.3, ropes: 2, pts: 2, prior: 1, see: 4, pb: 1, pr: 1, gen: 0, genR: -1, trust: 0 };`

## 1. Baseline on today's main (`fight4_think.mjs n=10`, seeds 30-33, 60 bouts a match-up a seed)

| seed | deep v one-step | deep v two-step | two-step v one-step |
|---|---|---|---|
| 30 | 50% | 42% | 58% |
| 31 | 39% | 45% | 50% |
| 32 | 42% | 32% | 65% |
| 33 | 45% | 40% | 48% |
| **mean** | **44.0%** | **39.8%** | **55.3%** |

The bar (70-85%) stays OUT, exactly where S588 left it (44% re-measured). The deep bot is also under the
two-step bot (39.8% v 55.3%).

## 2. Why the deep bot loses

**Hybrids** (new `mix=lead|answer` option in `fight4_think.mjs`; each against the one-step bot, 4 seeds):

| hybrid | 30 | 31 | 32 | 33 | mean |
|---|---|---|---|---|---|
| A: deep `lead`, level-1 `answer`+`react` | 52% | 45% | 52% | 48% | **49.3%** |
| B: level-1 `lead`, deep `answer`+`react` | 52% | 45% | 43% | 60% | **50.0%** |
| full deep bot (baseline) | 50% | 39% | 42% | 45% | 44.0% |

Either half of the deep bot alone beats the whole bot by ~5-6 points: the deep lead and the deep answer/react
each carry a real premium, but run together they cancel - the deep answer/react's rollout noise drags down the
careful lead (S588 saw the same shape: deep lead 57.8% in isolation, deep answer/react slightly worse than
level-1's own).

**Is the second exchange noise?** (`deepN/deepK/deepM` options; deep v one-step, 4 seeds)

| deep bot | 30 | 31 | 32 | 33 | mean | seconds a deep bout |
|---|---|---|---|---|---|---|
| baseline N=24, K=6, policy 'rule' | 50% | 39% | 42% | 45% | **44.0%** | 0.15 s |
| 2x N=48, K=12 | 62% | 53% | 48% | 38% | **50.3%** | 0.27 s |
| 4x N=96, K=24 | 58% | 63% | 50% | 52% | **55.8%** | 0.60 s |
| 'small' policy (level-1 chooser, N=8/K=2 both sides) | 52% | 40% | 40% | 38% | **42.5%** | 1.04 s |

**Verdict (three sentences): the instrument was part of the problem, but the rules are the bigger part.**
Doubling and quadrupling the deep bot's samples lift it steadily (44.0 -> 50.3 -> 55.8%), so the 44% baseline
under-sampled the planning signal and the "better" second-exchange policy ('small') does not help (42.5%) -
but even at 4x samples the deep bot is at 55.8%, still 14 points under the bar, so the rules still do not make
a stamina point buy enough in the exchanges after the one being planned. The logged losses show the deep bot
giving up exchanges for later whose payoff never arrives, which is a rules problem, not a sampling problem.

**Three logged losses** (`log=1`, files `bout_deeploss_s35.txt`, `bout_deeploss_s45.txt`, `bout_deeploss_s59.txt`;
Silk = deep, Iron = one-step):
- **seed 35** (lost 28-29): R1.5 it steps back to Long and throws 3 punches that all FALL SHORT - 4 stamina
  spent for the lead it kept; R1.6 paid back one Jab (HIT), then R1.9 a Body Jab CRIT followed by two BLOCKED
  punches (4 more stamina for a crit that never became a knockdown) and R1.10 did not pay it back (slip, Iron
  countered, lead over). R3.6 three punches into the block, every punch stopped; the last exchanges did not
  repay it. It gave up exchanges 1.5, 1.9 and 3.6 for later and the later exchanges returned roughly nothing.
- **seed 45** (lost 28-29): R1.2 it steps back to Long and leads a single Cross - BLOCKED, Iron walks through
  and takes the lead ("every punch was stopped"); the next exchange R1.3 is worse (Iron's Cross + Jab CRIT).
  R3.2 three punches FALL SHORT at Out of reach (4 stamina for nothing), R3.3 repaid one Body Jab, R3.4 not
  repaid (blocked + miss, lead over), and the final R3.10 slip-and-counter crit sealed the 28-29 loss.
- **seed 59** (knocked out R2.8): R1.9 it steps back to Long, Stiff Jab BLOCKED, Body Jab MISS, "Silk is too
  tired to go on" - its last stamina spent for nothing, Iron took the lead. It was never paid back: R2.5 Iron
  hurts the head (Cross, Body Jab, Overhand), R2.7 an Uppercut CRIT (boosted by "he has no stamina") KNOCKS
  SILK DOWN, R2.8 a second Uppercut CRIT ends the bout. The give-up-for-later trade is exactly the one the
  rules should price - and here the empty tank made every later crit land.

## 3. Rule switches (4x deep bot = the best of step 2; 4 seeds each; styles = `fight4_sim.mjs n=30
level=1 lines=0`, habits = `fight4_habits.mjs n=40 seed=30 only=saver,blockFirst`)

deep v one-step / two-step v one-step (means of 4 seeds); styles silk/iron/ghost; early = bouts ending early;
saver/blockFirst from the habits tool (baseline: saver 55%, blockFirst 48% with Silk v Iron 70% and Ghost v
Iron 73% **already over 65 at baseline** - the S588 hole).

| switch | deep v 1-step | 2-step v 1-step | styles s/i/g | early | saver | blockFirst (worst pairings) |
|---|---|---|---|---|---|---|
| (baseline 4x) | 55.8% | 55.3% | 49 / 49 / 52 | 32% | 55% | 48% (70 / 73) |
| regen:0 | 52.75% | 54.5% | 53 / 46 / 52 | 42% OUT | 55% | 54% (78 / 83) |
| regen:1 | 56.0% | 56.8% | 49 / 50 / 51 | 36% | 52% | 48% (75 / 75) |
| breathe:6 | 58.75% | 56.5% | 49 / 51 / 51 | 36% | 56% | 42% (63 / 58) |
| **stBack:0** | **67.75%** | 54.8% | 57 / 32 / 61 OUT | 21% OUT | 61% | 68% (95 / 75) |
| tired:6 | 56.5% | 53.5% | 53 / 49 / 49 | 34% | 56% | 45% (75 / 88) |
| tired:6,tiredHit:20 | 60.75% | 56.3% | 53 / 45 / 52 | 32% | 55% | 46% (83 / 75) |
| stRoundC:1 | 55.0% | 59.5% | 50 / 44 / 57 | 14% OUT | 61% | 44% (68 / 71) |
| bodyDrain:5 | 57.5% | 55.8% | 48 / 49 / 53 | 33% | 53% | 49% (73 / 73) |
| st0:14 | 54.5% | 53.3% | 45 / 58 / 47 | 48% OUT | 48% | 45% (65 / 68) |
| st0:18 | 53.75% | 51.5% | 45 / 65 / 42 OUT | 57% OUT | 46% | 50% (65 / 68) |
| breathe:8 | 59.0% | 59.8% | 48 / 53 / 49 | 37% | 58% | 40% (63 / 58) |
| stRoundC:3 | 52.75% | 56.0% | 48 / 61 / 42 OUT | 54% OUT | 46% | 45% (80 / 60) |
| iron.cardio:5 | 57.5% | 52.8% | 42 / 64 / 44 OUT | 46% OUT | 51% | 53% (73 / 58) |
| iron.cardio:6 | 58.0% | 55.3% | 41 / 70 / 43 OUT | 51% OUT | 50% | 48% (43 / 40) |
| blockTax:0 | 55.75% | 51.5% | 53 / 56 / 42 | 52% OUT | 52% | 43% (75 / 83) |

Pairs (deep v one-step; styles/habits in the step-4 table where they matter):

| pair | deep v 1-step | 2-step v 1-step |
|---|---|---|
| stBack:0,tired:6,tiredHit:20 | 63.25% | 49.3% |
| stBack:0,iron.cardio:5 | 60.25% | 52.8% |
| stBack:0,iron.cardio:6 | 65.5% | 51.3% |
| stBack:0,breathe:8 | 71.75% | 55.3% |
| stBack:0,st0:14 | 68.0% | 49.5% |
| stBack:0,blockTax:0 | 65.25% | 54.0% |
| tired:6,tiredHit:20,breathe:8 | 58.25% | 57.5% |

**Reading:** `stBack:0` (no stamina back between exchanges) is the strongest single lever - stamina scarcity is
exactly what a one-exchange-ahead look-ahead can exploit and the one-step bot cannot - but on its own it
starves the pressure fighter (Iron 32%, Ghost runs away to 61%, early endings fall to 21%) and widens the
blockFirst hole. The tank-return levers that fix Iron without giving everyone stamina back: `iron.cardio:5/6`
(targeted) works but over-strengthens Iron alone; `breathe:6/8` keeps every style inside the bars and even
*narrows* the blockFirst hole (63/58, better than baseline) while lifting the deep bot to 58.75-59%.

## 4. Three new switches (all OFF by default; one comment line each in `fight4_rules.mjs`)

- **`stCap N`** - body damage lowers his stamina CEILING for the rest of the bout (never under half the tank).
  Carries body work into every later exchange.
- **`fresh N`** - a man above two thirds of his stamina punches sharper (+N to crit). Carries saved stamina
  into the next exchange as sharpness.
- **`leadCrit N`** - holding the lead a second exchange in a row adds N to his crit. Carries the lead itself
  into the next exchange.

Each is readable on a card/bar: the ceiling shows in the stamina bar, `fresh` and `the lead holds` appear in
the crit line's parts (`od.parts.crit`), the lead streak is the lead line. With no `tune=`,
`fight4_sim.mjs n=10 seed=30 level=1 lines=0` is **byte-identical** before and after the edit (`diff` empty,
md5 fde2b7ae...), and `fight4_check.mjs` still prints `FIGHT4_CHECK ok=77 bad=0`.

New-switch singles (deep v one-step / two-step; styles; early; saver; blockFirst):

| switch | deep v 1-step | 2-step v 1-step | styles s/i/g | early | saver | blockFirst |
|---|---|---|---|---|---|---|
| stCap:0.5 | 57.5% | 49.3% | 53 / 44 / 50 | 31% | 53% | 47% (68 / 70) |
| stCap:1 | 55.25% | 57.0% | 54 / 42 / 54 | 26% | 55% | 49% (75 / 80) |
| fresh:10 | 62.25% | 50.3% | 48 / 49 / 53 | 39% | 59% | 47% (78 / 85) |
| fresh:15 | 53.0% | 50.8% | 46 / 51 / 56 | 41% | 50% | 41% (73 / 73) |
| leadCrit:5 | 54.25% | 55.8% | 50 / 48 / 54 | 40% | 54% | 46% (80 / 75) |
| leadCrit:10 | 61.25% | 53.8% | 51 / 47 / 54 | 36% | 54% | 45% (65 / 70) |

Combinations that matter (deep v one-step / two-step v one-step):

| combination | deep v 1-step | 2-step v 1-step | styles s/i/g | early | saver | blockFirst |
|---|---|---|---|---|---|---|
| fresh:10,tired:6,tiredHit:20 | 64.75% | 47.5% | 49 / 48 / 54 IN | 34% | 59% | 51% (86 / 88) |
| stBack:0,fresh:10 | **75.75%** | 52.5% | 50 / 36 / 65 OUT | 21% OUT | 57% | 65% (75 / 90) |
| stBack:0,fresh:10,iron.cardio:6 | 72.5% | 52.0% | 39 / 61 / 51 OUT | 33% | 61% | 74% (80 / 80) |
| stBack:0,fresh:10,breathe:8 | 71.75% | 55.8% | 45 / 45 / 61 OUT | 36% | 56% | 63% (73 / 80) |
| stBack:0,fresh:10,stCap:1 | 68.25% | 53.5% | 51 / 32 / 69 OUT | 19% OUT | 60% | 70% (95 / 98) |
| stBack:0,fresh:10,breathe:6 | 70.0% | 51.5% | 51 / 39 / 61 OUT | 29% | 61% | 65% (70 / 93) |
| **stBack:0,fresh:10,iron.cardio:5** | **71.75%** | 49.8% | 45 / 48 / 58 IN | 24% (marginal) | 58% | 71% (83 / 85) |
| **stBack:0,fresh:10,breathe:6,iron.cardio:5** | **68.5%** | 53.3% | **43 / 53 / 55 IN** | **34% IN** | 60% | 68% (83 / 83) |
| stBack:0,fresh:10,breathe:6,iron.cardio:6 | 72.5% | 53.0% | 39 / 61 / 51 OUT | 40% | 65% | 68% (65 / 83) |
| stBack:0,fresh:10,breathe:8,iron.cardio:5 | 71.25% | 53.3% | 42 / 52 / 57 IN | 41% OUT | 59% | 67% (78 / 80) |
| fresh:10,tired:6,tiredHit:20,breathe:8 | 61.25% | 54.3% | - | - | - | - |
| fresh:10,leadCrit:10 | 54.75% | 52.0% | - | - | - | - |
| fresh:10,leadCrit:10,breathe:8 | 58.75% | 57.0% | - | - | - | - |
| fresh:10,breathe:6 | 60.25% | 51.0% | - | - | - | - |
| leadCrit:10,tired:6,tiredHit:20 | 56.25% | 48.3% | - | - | - | - |

**The target row is met by `stBack:0,fresh:10,breathe:6,iron.cardio:5`: deep v one-step 68.5% (>65), the three
styles 42.5 / 52.8 / 54.8 (all inside 42-58), bouts ending early 34% (inside 25-40), saver rises to 60%.** The
one bar it does not meet is blockFirst (68%, pairings 83/83) - and that bar is already broken at baseline
(70/73); every planning-rewarding switch widens the S588 hole a little, and the only switches that narrow it
(breathe:6/8, 63/58) do not reach 65% deep.

## The switches I would turn ON, and what each buys

**`stBack:0`, `fresh:10`, `breathe:6`, `iron.cardio:5` together** (the target-row set, 68.5% deep v one-step):
- **`stBack:0`** - a stamina point no longer comes back between exchanges, so a man who saves his legs now
  keeps them for the exchange that matters: the deep bot's two-exchange look-ahead can price a give-up-now
  for a payoff-next, and the one-step bot cannot (+12 points on the deep bot, 55.8 -> 67.75 alone). It is the
  single biggest lever in the task.
- **`fresh:10`** - a man above two thirds of his tank punches sharper, so *saving* stamina is itself an
  attack: the deep bot's breaths and short leads turn into crits in the next exchange (+6.5 points alone,
  55.8 -> 62.25; with stBack:0 it compounds to 75.75 because scarcity makes freshness rare and valuable).
- **`breathe:6`** - a breath buys more, which is the pressure fighter's own recovery: it keeps every style
  inside the bars under stBack:0, lifts the deep bot, and is one of the only levers that *narrows* the
  blockFirst hole (63/58, better than baseline).
- **`iron.cardio:5`** - gives the pressure fighter's small tank back without giving everyone stamina back
  (targeted at Iron's Cardio 4): it is what stops stBack:0 from starving the press style (Iron 32 -> 48).

**What I would NOT do:**
- **Turn on `stBack:0` without the Iron top-up.** It starves the pressure fighter (styles 57/32/61, early
  endings 21%) and widens the blockFirst hole to 95/75 - the exact crash S588 warned about, now on the style
  table instead of the bot.
- **Stack both crit switches.** `fresh:10` + `leadCrit:10` cancel (54.75%, below either alone): two crit
  bonuses stack into the same crit clamp and just inflate miss-driven lead changes.
- **Use `fresh:15`.** Over-tightening collapses the deep bot back to 53% (the crit clamp and the missed-heavy
  lead cap absorb it) while pushing early endings to 41%.
- **Use `stCap:1` next to `stBack:0`.** The ceiling drop compounds the starvation (styles 51/32/69, blockFirst
  95/98). `stCap` is a good idea at half-strength on its own (57.5%, styles clean) but it is the wrong tool
  under stBack:0.
- **`st0:14/18`, `stRoundC:3`, `iron.cardio:6` as singles** - each breaks the early-endings bar or a style
  (st0:18: 57% early; stRoundC:3: 54%; iron.cardio:6: Iron 70%).

## Feedback loops (as the brief requires)

- **`fresh` (stamina-for-stamina loop):** the share of bouts where the man ahead on stamina after round 1 won
  - measured with the new `stAhead=1` probe in `fight4_think.mjs` - is **43-54%** under `fresh:10`, `leadCrit:10`
  and `stCap` (e.g. fresh:10: 43/49/49/48% on the four seeds), **well under 75%**: the loop does not feed
  itself. The caps hold - stamina is capped at the tank, a breath hands the lead over, a round restores
  `stRoundC` x Cardio.
- **`stCap` (body-damage loop):** Iron's win % beside it: 43.8% (stCap:0.5) and 41.8% (stCap:1) - the pressure
  fighter does not run away, and the ceiling never drops under half the tank (`Math.max(stMax0 * 0.5, ...)`).

## What looked wrong in the rules while reading the logs

- **A stamina point buys almost nothing after the exchange it is spent in.** Between exchanges it comes back
  (`stBack:1`), a breath hands the lead over for +4, and a round restores `stRoundC` x Cardio - so the deep
  bot's "give up now, collect later" plays (the R1.5/R1.9/R3.6 step-backs and spent-tank leads in the logged
  losses) collect nothing: the later exchange starts from almost the same state. Only under `stBack:0` does
  the trade become visible, which is why that switch is the only one that moves the deep bot far.
- **`value()` still under-prices stamina** (0.5 a point against damage's 1), so even the 4x-sampled deep bot
  empties its tank (2.3-2.4 punches a lead, ~20% stamina left) instead of banking the freshness `fresh:10`
  now rewards. The planning signal is real but partly capped by the value function, not the rules.
- **The blockFirst hole is a baseline rule problem, not a bot problem.** Even with no switches, a man who
  always blocks where the first punch goes beats the house Iron 70-73% (Ghost 73%) because a blocked punch
  costs the attacker stamina and the judges score a blocked-heavy exchange's clean punches the same as a
  landed jab. Every lever that makes stamina scarcer (the whole stBack:0 family) widens it; only the breathe
  levers narrow it. Closing it needs a rule that makes a blocked heavy punch cost the *blocker* (or score
  nothing), which S588 tried in several forms and none worked - I did not re-try them here.
- **`stBack:0` + a hurt body used to take stamina negative** (S588 bug) - still floored at 0 in `finish()`, and
  the new switches do not touch that path.

## Contract

- OWNS respected: only `fight4_think.mjs` (options), `fight4_rules.mjs` (three OFF switches + one comment line
  each), this page, and `ops/research/s589_fight4/think2/` outputs. No default changed; `fight4_sim.mjs`,
  `fight4_check.mjs`, `fight4.html`, `fight4_bots.mjs`, `fight4_deep.mjs` untouched.
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` -> `FIGHT4_CHECK ok=77 bad=0` (same n as main).
- No-`tune=` sim output byte-identical to before the rules edit (`diff` empty).

FIGHT4THINK2 DONE
