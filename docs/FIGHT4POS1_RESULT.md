# FIGHT4POS1 — position is a next-exchange instrument (S590)

> **Collected in S592 (2 Dec) onto today's files** (the rules gained `slipEnd`, the corner and the Guard after Arena cloned).
> The three switches are in `fight4_bots.mjs`, all OFF; the fight output with no tune is identical before and after
> (`fight4_sim.mjs n=10 seed=30 level=1 lines=0`), `fight4_check` 105 ok. Re-read on today's rules
> (`ops/research/s592_fight4/pos1_*.txt`, n=80 seed=30): the man who never uses the steps wins **50%** against the house bot,
> **48%** with Arena's best set (`bot.posSample:1,bot.posNext:0.75,bot.posTurn:0.5`); bar 42 or less. With the set ON bouts
> ending early fall from 31% to 16% and the pressure fighter falls to 38%. Verdict unchanged: BLOCKED, stays OFF.

Task: `ops/research/TASK_FIGHT4POS1.md`, verified identical to `origin/main` at the start.
Base: `08c75edeed20fd168441c83d1abf0f2d95532403`. Plain Node, no dependencies,
no browser, no rules/default changes. Evidence: `ops/research/s590_fight4/pos1/`.

## Baseline and diagnosis

Main's BOT declaration as found:

```js
export const BOT = { N: 60, K: 6, M: 6, noise: 0.1, lead: 4, kd: 12, pos: 0.3, ropes: 2, pts: 2, prior: 1, see: 4, pb: 1, pr: 1, gen: 8, genR: 0, trust: 2 };
```

The brief's baseline commands were run with `n=80`, seeds 30/31, default opponent
and `opp=level2`. Each run contains 480 bouts: six ordered style pairings, 80 each,
alternating the habit corner. Draws count half. Percentages below use the tools'
rounded output, not a claim of sub-percentage precision.

<!-- BASELINE -->

| Bot | Seed | Level | plainOnly % | S→I / S→G / I→S / I→G / G→S / G→I % | P / S / L |
|---|---|---|---|---|---|
| main | 30 | 1 | 47 | 53 / 40 / 46 / 41 / 43 / 59 | 60.27 / 0.450 / 17.29 |
| main | 30 | 2 | 46 | 49 / 49 / 45 / 46 / 39 / 45 | 59.58 / 0.465 / 16.49 |
| main | 31 | 1 | 48 | 59 / 40 / 44 / 53 / 48 / 46 | 60.19 / 0.450 / 16.95 |
| main | 31 | 2 | 50 | 55 / 44 / 49 / 48 / 46 / 59 | 59.97 / 0.475 / 16.43 |

### Three logged bouts and forty-bout count

The three requested `n=1` commands are saved as `bout_s30_silk_iron.txt`,
`bout_s31_silk_iron.txt`, and `bout_s30_ghost_iron.txt`. Each command plays both
ordered style pairings; `log=<ids>` prints the first pairing's full bout and
`audit=1` adds house-plan probes for both. Probe exchange indexes start at zero;
the human-readable bout log starts at one.

- Silk/Iron seed 30: house Iron used **0 late-step leads in 10 leads**. His
  close-range Uppercut (57 hit/18 crit), Cross (55/8), Overhand (53/18) are ordinary
  stationary/pre-step attacks, not a deliberately prepared next range.
- Silk/Iron seed 31: house Iron used **0 in 11**. The complementary house-Silk
  probe shows the lost value particularly clearly: R1.2 (zero-based), Cross/Hook/
  Check Hook then back, actually finishes at Mid with Silk leading; his raw
  three-card range edge improves from -8.67 at Close to -4.75 at Mid. On the very
  next lead he steps straight back in to Close. In R2.0 he instead chases after a
  Jab at Long (93 hit/17 crit) to use Check Hook at Mid (79/17); the resolution
  ends at Close with **Iron** leading, a worse next range (-8.67 versus -4.75).
- Ghost/Iron seed 30: house Iron used **3 in 14**, only one of which executed.
  In R1.1 he steps in, throws Hook, steps back, throws Overhand. Overhand is
  56 hit/18 crit at Mid, exactly its Close numbers: this step did not improve
  that card. Next exchange starts at Mid with **Ghost** leading; Iron's raw
  range edge is 8.70, versus 8.84 if that late step is removed. His other two
  exit plans lose their exit before it can execute (the final one also ends the
  bout). The reverse-pair house-Ghost probe steps in between Jab and Body Hook,
  enabling a Close-only Body Hook (78/17), but improves the present attack rather
  than the next range; its planned later exit is cancelled.

`audit40.txt`: exactly 40 bouts (`n=7 bouts=40 seed=30 only=plainOnly audit=1`),
all styles, house corner only:

| House style | Leads | Leads with a late step | Share | Have a next exchange | Next range better with the late step?* |
|---|---:|---:|---:|---:|---:|
| Silk | 206 | 43 | 20.9% | 42 | 7 / 42 = 16.7% |
| Iron | 118 | 13 | 11.0% | 13 | 3 / 13 = 23.1% |
| Ghost | 207 | 27 | 13.0% | 26 | 5 / 26 = 19.2% |

*The numerator means **better with the executed late steps than without them**.
This diagnostic holds other movement/pushes fixed, removes the net executed late
movement, and clamps range to 1–4; it is a geometric counterfactual, not a claim
that the opponent would choose the same answer to a different plan. Cancelled
steps count in the denominator and cannot improve range. "Better" here is the
sum of the best three reachable cards' `odds()` expected damage, own minus other;
the new evaluator below additionally enforces affordability and combo order.
No executed end-of-round step in this sample affected this count (the two
round-boundary probes both executed zero late steps).

Forty-bout feedback: **60.30 punches/bout, 0.446 planned steps/lead, 17.18 lead
changes/bout**. These include both corners; "late leads" above is house only.

**Three-sentence verdict.** The plans exist, but thirty random non-plain slots
must share guard plans, between-punch movement, and exits, so a useful endpoint
can disappear from the candidate set. Plans which survive that sample are then
valued incorrectly: the old term uses printed base hit and base damage, not the
sweet/smother/crit/affordability numbers of the next exchange or its leader.
Late movement is often cancelled or buys only a punch now, and even a successful
exit can be immediately undone by the next choice, so sampling and valuation
both need an instrument rather than a rule reward for moving.

## OFF switches implemented

- `bot.posSample:1`: retain the sixty old/plain candidate slots; reserve twenty
  of the thirty non-plain slots round-robin across final ranges and openers/
  guard state, ranked within each bucket by card expectation minus stamina
  cost; keep ten random non-plain slots. This does not increase the rollout
  budget (`K=6` answer samples per plan; `N` controls plan candidates).
- `bot.posNext:0.75`: add the change in own best affordable next combination's
  expected damage minus the other man's. It enumerates distinct cards up to
  `comboMax`, respecting the available stamina and fixed endpoint range, calls
  `odds(..., {d})`, and includes probability-weighted jab/body chain bonuses.
  Because `hit` includes crit, expectation is
  `((hit-crit)*dmg + crit*critDmg)/100`, not double-counted crit damage.
- `bot.posTurn:0.5`: additionally price the next leader's affordable combination,
  positive if it is ours, negative if it is his. Thus a lead at one's own useful
  range is worth more than an equally named lead where one's cards do not reach.

All three new BOT fields are **0 by default**; every existing field is unchanged.
The new terms are applied to the **settled** rollout, not the intended endpoint,
and are omitted for terminal outcomes. `nextThreat()` is a fixed-range card
potential, not a second full exchange: it does not predict another defender,
stoppage, a push-induced range change within that future combination, or future
hurt thresholds. Its current resource/odds view is held fixed over that future
combination; chain bonuses are probability-weighted approximations. A per-real-
decision cache reuses identical public-resource evaluations; there is no extra
random draw on the OFF path. During measurement I memoized shared endpoint card
views and hoisted repeated expectation arithmetic: `perf_equivalence_diff.txt`
proves identical trial bout logs for each switch and an identical full 480-bout
combined HABIT summary (all pairings and early-ending share). Thus earlier timing
rows are conservative, pre-optimization measurements of the same decisions, not
a second policy quietly mixed into the win tables. The key retains affordability,
tired/fresh/hurt/covered/broken/lead-streak flags and ropes; stamina above the most
expensive three-card combination is equivalent for this fixed-resource potential.

`fight4_think.mjs pos=1 level=1|2` compares the tuned side against a snapshot of
main's BOT, restoring configuration after **each** synchronous decision in a
`finally` block. Both corners still share the identical unchanged rules.
The habits tool now emits punches/bout, planned steps/lead, lead changes/bout,
and decision time; `audit=1`/`bouts=` are optional diagnostic controls.

<!-- MEASUREMENTS -->

## Measurements

All six ordered pairings are retained; the bar is **each** plainOnly pairing ≤42%, not just the mean. P / S / L = actual punches thrown per bout / planned movement cards per lead / lead changes per bout (both corners). The three singles use the weights documented above; **together** means all three at those same weights. Each candidate had an `n=4 seed=30 log=1` one-pairing trial before its table; the `trial_*` files retain those logs. In the combined trial a Cross, step back, Body Jab actually improves the second card’s range, but Iron’s walk-through can erase the exit afterward; the logs were read before the larger runs.

### Plain-only adversary, singles and combined (`n=80`)

| Switch | Seed | Level | plainOnly % | S→I / S→G / I→S / I→G / G→S / G→I % | P / S / L |
|---|---|---|---|---|---|
| sample | 30 | 1 | 50 | 66 / 53 / 41 / 60 / 33 / 50 | 59.15 / 0.500 / 16.82 |
| sample | 30 | 2 | 46 | 69 / 38 / 54 / 45 / 34 / 40 | 58.54 / 0.530 / 16.30 |
| sample | 31 | 1 | 50 | 64 / 52 / 43 / 38 / 46 / 59 | 59.70 / 0.483 / 17.01 |
| sample | 31 | 2 | 46 | 48 / 48 / 44 / 48 / 43 / 45 | 58.39 / 0.542 / 16.66 |
| next | 30 | 1 | 50 | 61 / 66 / 38 / 52 / 36 / 45 | 59.33 / 0.583 / 16.13 |
| next | 30 | 2 | 47 | 64 / 53 / 33 / 51 / 35 / 48 | 59.01 / 0.587 / 15.86 |
| next | 31 | 1 | 49 | 63 / 58 / 40 / 41 / 39 / 54 | 60.09 / 0.573 / 16.28 |
| next | 31 | 2 | 41 | 53 / 58 / 24 / 44 / 21 / 48 | 59.73 / 0.587 / 15.85 |
| turn | 30 | 1 | 49 | 49 / 46 / 43 / 40 / 63 / 55 | 59.86 / 0.463 / 17.33 |
| turn | 30 | 2 | 49 | 56 / 50 / 49 / 46 / 43 / 48 | 59.38 / 0.496 / 16.84 |
| turn | 31 | 1 | 51 | 63 / 49 / 38 / 43 / 59 / 54 | 60.38 / 0.468 / 17.35 |
| turn | 31 | 2 | 49 | 56 / 51 / 41 / 48 / 40 / 58 | 60.13 / 0.498 / 16.92 |
| together | 30 | 1 | 45 | 61 / 59 / 23 / 55 / 30 / 43 | 58.45 / 0.628 / 16.68 |
| together | 30 | 2 | 41 | 55 / 55 / 23 / 45 / 18 / 49 | 57.92 / 0.658 / 16.17 |
| together | 31 | 1 | 40 | 56 / 46 / 29 / 38 / 23 / 49 | 58.83 / 0.624 / 16.78 |
| together | 31 | 2 | 42 | 50 / 59 / 28 / 46 / 18 / 50 | 57.83 / 0.664 / 16.27 |
| together | 32 | 1 | 52 | 64 / 64 / 35 / 55 / 32 / 63 | 58.59 / 0.626 / 16.60 |
| together | 32 | 2 | 40 | 63 / 43 / 26 / 45 / 19 / 45 | 57.84 / 0.654 / 16.25 |
| together | 33 | 1 | 47 | 60 / 59 / 31 / 46 / 35 / 51 | 58.66 / 0.629 / 16.34 |
| together | 33 | 2 | 46 | 63 / 59 / 35 / 44 / 23 / 51 | 58.19 / 0.657 / 16.55 |

### New against genuinely old BOT (`fight4_think.mjs pos=1 n=10`)

60 bouts per row, all six ordered style pairings, alternating the tuned corner; identical bout seeds for all switch comparisons. Small direct-match samples are reported as such, not inflated to the 480-bout habit sample. The pass bar is tuned wins ≥58%. Direct percentages below are reconstructed from the six exact 10-bout pairing scores, including half-points for draws, rather than averaging rounded overall rates.

| Switch | Seed | Level | New wins % | P / S / L | Mean / max ms per lead | s/bout |
|---|---|---|---|---|---|---|
| sample | 30 | 1 | 51.7 | 59.47 / 0.560 / 17.07 | 9.29 / 107.73 | 0.300 |
| sample | 30 | 2 | 55.0 | 60.13 / 0.612 / 16.78 | 41.29 / 296.01 | 1.217 |
| sample | 31 | 1 | 45.0 | 58.92 / 0.559 / 15.65 | 8.67 / 123.21 | 0.267 |
| sample | 31 | 2 | 48.3 | 60.02 / 0.602 / 16.60 | 38.88 / 323.74 | 1.133 |
| next | 30 | 1 | 51.7 | 61.10 / 0.582 / 17.33 | 11.93 / 116.00 | 0.383 |
| next | 30 | 2 | 61.7 | 61.07 / 0.625 / 16.13 | 52.84 / 357.14 | 1.567 |
| next | 31 | 1 | 68.3 | 60.22 / 0.598 / 16.22 | 11.26 / 115.47 | 0.350 |
| next | 31 | 2 | 63.3 | 60.68 / 0.632 / 15.23 | 55.00 / 314.56 | 1.617 |
| turn | 30 | 1 | 50.0 | 60.63 / 0.503 / 16.73 | 11.16 / 103.44 | 0.367 |
| turn | 30 | 2 | 46.7 | 61.13 / 0.588 / 16.47 | 52.28 / 352.09 | 1.550 |
| turn | 31 | 1 | 56.7 | 61.12 / 0.502 / 17.35 | 10.36 / 143.47 | 0.333 |
| turn | 31 | 2 | 40.0 | 59.13 / 0.580 / 15.83 | 52.63 / 356.74 | 1.533 |
| together | 30 | 1 | 55.0 | 59.37 / 0.656 / 16.47 | 16.24 / 198.45 | 0.533 |
| together | 30 | 2 | 61.7 | 60.25 / 0.705 / 16.93 | 79.87 / 534.79 | 2.417 |
| together | 31 | 1 | 55.0 | 61.38 / 0.607 / 16.60 | 13.36 / 137.32 | 0.433 |
| together | 31 | 2 | 46.7 | 60.22 / 0.675 / 15.95 | 73.17 / 440.51 | 2.167 |
| together | 32 | 1 | 71.7 | 60.43 / 0.637 / 16.85 | 13.75 / 137.53 | 0.450 |
| together | 32 | 2 | 58.3 | 59.87 / 0.692 / 17.12 | 66.27 / 404.94 | 1.967 |
| together | 33 | 1 | 51.7 | 61.07 / 0.629 / 16.23 | 13.26 / 129.68 | 0.433 |
| together | 33 | 2 | 53.3 | 59.68 / 0.695 / 15.87 | 66.34 / 346.99 | 1.950 |

### Style table (`fight4_sim.mjs n=30 lines=0`)

180 bouts per row. Bars unchanged: styles 42–58%, pairings 40–60%, early endings 25–40%. **OUT** marks any failure. Here S† is **executed** movement cards per lead, calculated from the unchanged sim’s rounded movement/lead-count counters, rather than planned steps/lead; it is approximate and not interchangeable with the planned S above. P is actual thrown punches/bout, L is lead changes/bout. For zero-draw style runs, exact style shares are reconstructed from the three 60-bout pairings (each rounded pairing uniquely determines its integer wins); this avoids treating a printed 42% that is actually 41.7% as inside the band. Rows with draws retain the tool’s rounded style shares, marked ~. No style statistic or rule was retuned to flatten these findings.

| Switch | Seed | Level | Silk / Iron / Ghost % | S v I / S v G / I v G % | Early % | P / S† / L | Bands |
|---|---|---|---|---|---|---|---|
| base | 30 | 1 | 55.8 / 51.7 / 42.5 | 58 / 53 / 62 | 31 | 59.36 / 0.480 / 17.2 | **OUT** |
| base | 30 | 2 | 50.8 / 41.7 / 57.5 | 57 / 45 / 40 | 31 | 60.14 / 0.476 / 16.4 | **OUT** |
| base | 31 | 1 | ~49 / ~43 / ~59 | 65 / 33 / 50 | 33 | 59.87 / 0.451 / 16.6 | **OUT** |
| base | 31 | 2 | 50.8 / 49.2 / 50.0 | 58 / 43 / 57 | 34 | 59.48 / 0.480 / 16.0 | IN |
| sample | 30 | 1 | ~50 / ~50 / ~50 | 55 / 44 / 55 | 28 | 59.48 / 0.509 / 17.0 | IN |
| sample | 30 | 2 | ~50 / ~45 / ~55 | 61 / 39 / 52 | 29 | 59.06 / 0.547 / 16.1 | **OUT** |
| sample | 31 | 1 | ~53 / ~48 / ~49 | 54 / 52 / 50 | 29 | 59.65 / 0.514 / 16.9 | IN |
| sample | 31 | 2 | ~58 / ~42 / ~50 | 63 / 52 / 48 | 31 | 59.59 / 0.559 / 16.4 | **OUT** |
| next | 30 | 1 | 58.3 / 50.8 / 40.8 | 55 / 62 / 57 | 21 | 59.83 / 0.599 / 16.4 | **OUT** |
| next | 30 | 2 | 58.3 / 43.3 / 48.3 | 62 / 55 / 48 | 21 | 59.82 / 0.629 / 15.6 | **OUT** |
| next | 31 | 1 | ~63 / ~39 / ~48 | 67 / 59 / 45 | 19 | 60.44 / 0.606 / 16.2 | **OUT** |
| next | 31 | 2 | 57.5 / 51.7 / 40.8 | 60 / 55 / 63 | 18 | 59.44 / 0.618 / 16.0 | **OUT** |
| turn | 30 | 1 | 47.5 / 41.7 / 60.8 | 53 / 42 / 37 | 23 | 60.82 / 0.460 / 17.8 | **OUT** |
| turn | 30 | 2 | ~57 / ~44 / ~50 | 60 / 53 / 48 | 28 | 60.81 / 0.493 / 16.9 | IN |
| turn | 31 | 1 | ~57 / ~44 / ~49 | 52 / 62 / 40 | 27 | 60.08 / 0.456 / 17.4 | **OUT** |
| turn | 31 | 2 | 54.2 / 40.8 / 55.0 | 60 / 48 / 42 | 29 | 59.69 / 0.482 / 16.3 | **OUT** |
| together | 30 | 1 | 58.3 / 41.7 / 50.0 | 67 / 50 / 50 | 14 | 60.31 / 0.648 / 16.5 | **OUT** |
| together | 30 | 2 | 63.3 / 36.7 / 50.0 | 68 / 58 / 42 | 19 | 59.48 / 0.727 / 16.1 | **OUT** |
| together | 31 | 1 | 68.3 / 38.3 / 43.3 | 68 / 68 / 45 | 19 | 60.09 / 0.654 / 16.5 | **OUT** |
| together | 31 | 2 | 65.8 / 36.7 / 47.5 | 73 / 58 / 47 | 20 | 58.64 / 0.702 / 15.7 | **OUT** |
| together | 32 | 1 | 59.2 / 44.2 / 46.7 | 60 / 58 / 48 | 16 | 59.32 / 0.660 / 16.7 | **OUT** |
| together | 32 | 2 | 65.8 / 33.3 / 50.8 | 75 / 57 / 42 | 20 | 58.19 / 0.722 / 15.7 | **OUT** |
| together | 33 | 1 | 69.2 / 36.7 / 44.2 | 73 / 65 / 47 | 20 | 58.86 / 0.682 / 16.6 | **OUT** |
| together | 33 | 2 | 61.7 / 48.3 / 40.0 | 53 / 70 / 50 | 21 | 58.17 / 0.697 / 15.9 | **OUT** |

### Habit safety (`n=80 seed=30`, level-1 opponent)

Each habit is run separately (480 bouts), so its baseline and every tuned run use exactly the same seeds. A **positive** delta means the habit beats the house more often, i.e. the house got worse; the limit is +5 percentage points. The worst ordered-pair delta is also shown so an aggregate cannot hide a style-specific hole. Feedback columns use the same P / planned S / L definition as the plain-only table.

**blockFirst**

| Switch | Habit wins % | Δ pp | Worst pairing Δ pp | P / S / L | +5 overall bar |
|---|---|---|---|---|---|
| base | 27 | +0 | +0 | 61.82 / 0.408 / 14.95 | IN |
| sample | 26 | -1 | +5 | 60.79 / 0.496 / 14.99 | IN |
| next | 16 | -11 | -1 | 59.58 / 0.587 / 13.44 | IN |
| turn | 32 | +5 | +16 | 62.37 / 0.406 / 15.00 | AT LIMIT (rounded) |
| together | 22 | -5 | +5 | 60.35 / 0.639 / 13.31 | IN |

**readLine**

| Switch | Habit wins % | Δ pp | Worst pairing Δ pp | P / S / L | +5 overall bar |
|---|---|---|---|---|---|
| base | 37 | +0 | +0 | 58.60 / 0.522 / 16.14 | IN |
| sample | 33 | -4 | +16 | 56.59 / 0.654 / 15.26 | IN |
| next | 41 | +4 | +22 | 58.75 / 0.674 / 16.12 | IN |
| turn | 42 | +5 | +10 | 58.79 / 0.522 / 15.95 | AT LIMIT (rounded) |
| together | 41 | +4 | +21 | 56.97 / 0.770 / 15.63 | IN |

**saver**

| Switch | Habit wins % | Δ pp | Worst pairing Δ pp | P / S / L | +5 overall bar |
|---|---|---|---|---|---|
| base | 58 | +0 | +0 | 56.89 / 0.525 / 16.46 | IN |
| sample | 55 | -3 | +10 | 56.37 / 0.621 / 16.37 | IN |
| next | 47 | -11 | -5 | 56.30 / 0.688 / 15.89 | IN |
| turn | 52 | -6 | +13 | 57.08 / 0.531 / 17.14 | IN |
| together | 53 | -5 | +11 | 56.73 / 0.749 / 16.28 | IN |

**trader**

| Switch | Habit wins % | Δ pp | Worst pairing Δ pp | P / S / L | +5 overall bar |
|---|---|---|---|---|---|
| base | 11 | +0 | +0 | 56.60 / 0.521 / 9.39 | IN |
| sample | 10 | -1 | +3 | 55.84 / 0.647 / 9.86 | IN |
| next | 9 | -2 | +3 | 56.47 / 0.726 / 10.39 | IN |
| turn | 14 | +3 | +14 | 57.01 / 0.505 / 9.30 | IN |
| together | 10 | -1 | +12 | 55.46 / 0.777 / 10.01 | IN |

## Guardrails, recommendations, and remaining findings

The untuned `n=10 seed=30 level=1 lines=0` sim is byte-identical after normalizing
only `(N s)` timings: `sim_before.txt`, `sim_after.txt`, `sim_final.txt`, `untuned_diff.txt`, and `untuned_final_diff.txt`.
Normalized SHA-256: `7676a45aab300b09a44c7313d0add5a5ef3596aa360df70233ec66b348198c4e`.
Before **and after**, the unmodified check prints `FIGHT4_CHECK ok=94 bad=0`.
The supplementary `fight4_think.mjs selftest=1` checks finite/unreachable/empty-tank
potentials, single-stamina affordability, no game-state mutation and legal lead
choices for each switch on both levels: `FIGHT4POS1_SELFTEST ok=162 bad=0`.
`scope_check.txt` verifies that every original BOT field is unchanged and the
rules, sim, check, deep bot and both fight4 HTML files are byte-unchanged.

I would **not** change sweet/smother, guard, the judges, `shortLead`, stamina,
style stats, or any check to rescue a bot table; I would not reward the number of
steps, count an unexecuted exit as a successful position, or hide a style which
benefits from actually using range. The logs show why those distinctions matter:
slips/counters and jab trades cancel the tail of a combination, blocked punches
let Iron walk through the attempted exit, a Stiff Jab can push the remaining
punches out of reach, and an all-short light combination can retain the lead
while a missed heavy hands it over. These are findings for a separate rules
study, not permission to alter rules here.

### Recommendation and feedback-loop verdict

**Turn ON none of these switches in the house default.** The combined candidate
is the best tested setting on the selection seeds (plainOnly averages 42% over
seeds 30/31 and both levels versus main's 47.75%, using rounded run summaries),
so it received seeds 32/33. Those fresh runs average **46.25%**; every one of the
eight combined runs still has an ordered plainOnly pairing above 42% (worst 64%).
The combined bot's four-seed direct-old-bot means are **58.3% at level 1 and 55.0%
at level 2**, and several individual seeds miss 58%. This is a useful opt-in
instrument, not a demonstrated 58+ movement advantage and not a reason to change
a default.

The style finding is large and is **not tuned away**: under the combined range
policy Silk reaches **69.2%** (seed 33/level 1), Iron falls to **33.3%** (seed
32/level 2), and Silk v Iron reaches **75%**. Ending early is **14–21%** in all
eight combined style runs, below 25%. Main itself already has some pairing/style
misses in these small per-seed controls; the tables retain them, rather than
blaming every pre-existing miss on this change. But the new policy consistently
moves the out-fighter upward and suppresses early finishes, which is exactly the
range-use finding the brief asked not to balance away with style stats.

The combined habit aggregates do **not** worsen by more than five points:
blockFirst **27 → 22**, readLine **37 → 41**, saver **58 → 53**, trader **11 → 10**.
That aggregate safety does not hide the pairing regressions: readLine Iron v
Ghost rises **23 → 44** (+21), saver Ghost v Iron **43 → 54** (+11), and trader
Silk v Iron **14 → 26** (+12). The tables show the worst pairing deltas for every
switch, including the single-switch rows sitting at the rounded +5 aggregate
limit. A per-pairing interpretation of the +5 guardrail therefore fails too.

Movement actually changed: in the seed-30/level-1 habit match, the house-Silk
late-step share rises from **548/2673 (20.5%) to 987/2995 (33.0%)**. In the
matched seed-30/level-1 style control, actual punches/bout go **59.36 → 60.31**,
executed steps/lead **0.480 → 0.648**, lead changes/bout **17.2 → 16.5**, and
short punches **3% → 7%**. The bout is not being drained of the *number* of punches;
it is becoming safer/longer: counter windows fall **8.2 → 6.6** per bout, crits
per man **5.1 → 4.6**, and early endings **31% → 14%**. The ring remains nine
tiles, moves remain at most two per lead and cost one stamina each, and the old
`BOT.ropes=2` penalty remains in force; none of those caps was changed.

Across all **52 matched-seed total-punch comparisons** (plainOnly, styles,
habits, and the matching seed-30/level-1 old-v-old direct control), **none falls
by more than 15%**. The worst is next-only versus blockFirst, **-3.62%**.
`feedback_comparison.txt` lists every denominator. Fresh 32/33 feedback is printed
in the tables, but there is no separately measured old control for those seeds;
no matched percentage change is claimed for them.

### One-core live-decision budget

Node **v22.22.3**, Intel Xeon @ 2.60GHz, one physical core / two exposed hardware
threads. The two matrix workers ran at most two node jobs at once; their retained
maxima include contention and earlier non-memoized runs (up to **534.79 ms**),
so I did not hide them or call them an isolated latency pass. After **both**
workers exited, these two probes ran **serially**, affinity pinned with
`taskset -c 0`, `fight4_think.mjs pos=1 n=20 seed=30 level=<1|2>` and the combined
tune. These are performance probes, not additional selection seeds or a way to
replace the failed primary n=10 direct-win rows.

| Level | Bouts | Mean ms/lead | Max ms/lead | s/bout | P / planned S / L |
|---|---:|---:|---:|---:|---|
| 1 | 120 | 12.01 | 114.50 | 0.392 | 60.36 / 0.624 / 17.07 |
| 2 | 120 | 64.40 | 378.81 | 1.825 | 58.02 / 0.698 / 15.40 |

`timing_l1_onecore.txt` / `timing_l2_onecore.txt` retain the full output.
Timing surrounds the complete lead callback, including cold decisions and the
corner adapter, and reports **both** old and new corners (a conservative bound
on either). The final optimized bot stays under 400 ms in these isolated samples;
this is an observed maximum, not a universal real-time guarantee or a reason to
override the failed win/style/early-ending bars.

This result does **not** prove that the rules cannot reward movement, nor that
all possible position evaluators fail: it rejects these measured switches at
these weights. In particular this fixed-range card potential is not an oracle
for the next defender's own step or the survival of the next combination.
The next instrument study should price that response before proposing another
rule; this PR deliberately leaves the failed candidates OFF for that reason.

All **75** queued matrix commands completed with exit 0 (`matrix.tsv`,
`matrix_status.tsv`, `completion_check.txt`); baseline, three log commands,
forty-bout probe, preflight trials, final identity run and isolated timings are
additional saved runs. The optional standard-library Python harness only
schedules/collates the listed commands; every simulation and assertion is plain
Node/ES modules, with no packages installed. No check was deleted, skipped or
loosened, and no default or rule was changed.

FIGHT4POS1 BLOCKED: no tested setting clears every plainOnly pairing and direct-old-bot win bar; the best combined range policy also breaks style and early-ending bands.
