# FIGHT4ST1 — the bot BUDGETS STAMINA under PLAN (S591)

**PLAN** = `tune=stBack:0,fresh:10,breathe:6,iron.cardio:5` (S590's waiting set; POS1's `posSample/posNext/posTurn` stay 0).
**Verdict up front: PLAN candidate = NO.** The stamina-budget instrument works (deep bot's 66.5% falls to 45.5%, empty-tank exchanges shrink 24%→15%, habits and timing pass), but every switch fails the no-tune drift bar: with default rules the new bot is a different matchup (seed 31: silk 64→53, ghost 44→58, pairing silk v ghost 65→43). Deciding row = **no-tune styles/pairings at seed 31** (default rules must not move; the switches are not TUNE-gated). Switches stay OFF; PLAN keeps waiting for S590.

**Last line: `FIGHT4ST1 DONE`.**

Gates: `FIGHT4_CHECK ok=105 bad=0`; no-tune sim byte-identical before/after (seeds 30/31, seconds stripped, EMPTY diff); `FIGHT4ST1_SELFTEST ok=1314 bad=0`; `FIGHT4POS1_SELFTEST ok=162 bad=0`.

Main's `BOT` line (quoted):
```js
export const BOT = { N: 60, K: 6, M: 6, noise: 0.1, lead: 4, kd: 12, pos: 0.3, ropes: 2, pts: 2, prior: 1, see: 4, pb: 1, pr: 1, gen: 8, genR: 0, trust: 2, posSample: 0, posNext: 0, posTurn: 0 };
```
This task added `stVal: 0, breathVal: 0` after it (OFF = old behavior).

---

## 1. Baseline: main under PLAN (before any switch)

Styles, n=30 sim (`win %` = a man a bout; early = bouts stopped before the cards):

| cell | silk | iron | ghost | early |
|---|---|---|---|---|
| L1 seed 30 | 56 | 50 | 44 | 32% |
| L1 seed 31 | 53 | 52 | 45 | 34% |
| L2 seed 30 | 54 | 45 | 51 | 32% |
| L2 seed 31 | 54 | 49 | 48 | 26% |

Fixed lines (90 bouts each v the odds bot, L1 s30 / L2 s30): random 9/9, **block 47/50**, slip 11/9, back 34/39, trade 7/3, **clinch 50/48**, **combo 47/51**, body 8/9.
"none" answers: **9%** (L1 s30; 9/9% at L2). Answer costs (st1 n=30): cost-1 76%, cost-2 13–15%, cost-3 1–3%.

Stamina at the START of each exchange (st1 n=30, both men, mean / share ≤3):

| cell | out | press | counter |
|---|---|---|---|
| L1 s30 | 11.8 / 19% | 9.0 / 28% | 10.0 / 25% |
| L2 s30 | 11.5 / 21% | 8.9 / 30% | 10.1 / 24% |
| L2 s31 | 11.3 / 21% | 8.9 / 30% | 10.1 / 23% |

## 2. WHY (logged bouts + 40-bout counts) — verdict in 3 sentences

Under PLAN both men spend the tank on LEADS, not answers: 24% of man-exchanges start at ≤3 stamina and ~60–70% of those low starts follow a lead spend (led12 27%, led3 25%, ledStep 16% — movement-loaded leads the worst — vs ans2 3%, react2 15%), and in a clean logged bout both men hit 0 by round 1.7 and then trade breaths. Answers are nearly free (cost-1 76–78% of all answers), so the 9% "none" answers are almost never an affordability problem — they happen to a man who has already emptied himself leading. A stamina point is worth the most in the NEXT exchange — roughly one best-two-punch lead (a landed two-punch combo ≈ 20 win points = the `fresh:10` breakpoint) — but the old buy curve sat flat above 8 stamina, so the bot freewheled exactly where value peaked; fixing that ceiling is what makes stamina priceable at all.

Third punch is NOT the main leak: 5.4/bout, of which blocked 21 / hit 27 / crit 22 / miss 19 / short 2 / slipped 8 (misses only ~19%). Punches 57.6/bout, breaths 4.48, movement cards 14.4; longest breath→lead→breath run = **4 exchanges**.

## 3. The instrument (fight4_bots.mjs, OFF by default)

- **`stVal` (0)** — price a stamina point by what it buys next exchange: `value(f,st) − value(f,st−1)` on a buy curve = best affordable lead + best affordable answer from the stamina left (`odds()`-priced), clamped by answer cost; curve flattens above `buySat = max(8, ⌊2/3·stMax⌋+1)` — the `fresh` breakpoint (the old flat 8 sat BELOW it and was blind to the biggest jump; that was the step-2 bug, fixed here).
- **`breathVal` (0)** — take the breath only when the curve points it hands back (breathe=6 per plan) outvalue his best lead right now (`breathEdge`).
- With no `tune=`: byte-identical output (verified seeds 30/31; the fresh:0 curve equals the old one to 0.1, so defaults are inert).

## 4. MEASURE — each switch alone, best together (PLAN, n=30, seeds 30/31, 120 bouts/cell)

Bars under PLAN: lines <10% each · none <3% · styles 42–58 · pairings 40–60 · early 25–40% · vs old bot ≥58% all rows · deep 66.5% falls · styles/pairings ≤3 under TODAY · habits not worse by >5 (n=80 s30) · ms/lead <400 one core · punches within −20%.

| config | styles s30/s31 (bar 42–58) | lines worst (bar <10) | none (bar <3) | early (bar 25–40) | pairings worst (bar 40–60) | TODAY drift (bar ≤3) | habits worst Δ (bar ≤5) | direct v old (bar ≥58 all) |
|---|---|---|---|---|---|---|---|---|
| stVal 2 | 48/44/58 · 54/45/51 ✅ | block 21/20 ❌ | 7/6 ❌ | 7/9 ❌ | silk v ghost 33/42 ❌ | silk −11, ghost +14 (s31) ❌ | +4 ✅ (29→19→46→10→48) | 62/48/53/62 → mean 57.5 ❌ |
| breathVal 1 | 49/53/48 · 53/55/42 ✅ | block 33/31 ❌ (mildest) | 6/7 ❌ | 28/32 ✅ | **all 8 in band** (worst 42) ✅ | silk v iron −19 (s30) ❌ | not run (out on drift) | 57/52/60/57 mean 56.5 ❌ |
| both | 48/41/62 · 53/44/53 ✅ | block 16/21 ❌ (worse alone→together) | 8/6 ❌ | 6/9 ❌ | silk v ghost 30/42 ❌ | silk −11, ghost +9 (s31) ❌ | = stVal2 ✅ | L1 58/57, L2 50/52 ❌ |
| baseline PLAN | 56/50/44 · 53/52/45 | block 47 | 9% | 32/34 (L2 32/26) | worst 48 | — | — | — |

Stamina telemetry, candidate `stVal 2` vs baseline (PLAN, st1 n=30): starts ≤3 **24%→15%** (L1 s30; 25%→14% at L2 s30); cannot-afford-best-lead 19/35/24→18/26/16; **cannot-answer 10/18/13→7/5/4**; none 9%→7%; answers cost-1 76→78%; breaths 4.48→**3.84**; movement 14.4→23.5 (steps substitute for punches inside leads); punches 57.6→**58.2 (+1%, pass)**; third punch safer (crit 22→14 of thirds, blocked 21→32); longest breath-lead-breath run 4 (unchanged). Remaining leak: **ledStep 33%** of low starts (was 16%) — movement pricing is still free, that is the next lever, not more stVal.

**Deep bot (the 66.5% must fall): falls to 45.5%.** Old bot v deep(old value) = 38% of 60 (s30, `vsdeep=1 deepN=96 deepK=24`, = the S590 66.5% relationship); stVal2 v deep = **60/57/48/53** (seeds 30/31/32/33) → deep 45.5%.

**Lead decision speed (one core, `taskset -c 0`, n=20 pos=1):** L1 mean **11.3 ms**, max 125; L2 mean **50.3 ms**, max 350 → **< 400 ms PASS** (the pricing memoizes per stamina value; cache cleared when `!G.sim`).

## PLAN candidate: NO — deciding row

The candidate (`PLAN + bot.stVal:2,bot.breathVal:1`) line asked by the brief, from
`node proto/twohands/core/fight4_sim.mjs n=30 seed=30 level=1 lines=0 tune=stBack:0,fresh:10,breathe:6,iron.cardio:5,bot.stVal:2,bot.breathVal:1`:

```
FIGHT4_SIM n=30 seed=30 level=1 N=60 tune=stBack:0,fresh:10,breathe:6,iron.cardio:5,bot.stVal:2,bot.breathVal:1 bouts=180 (83 s)
win %: silk 48%, iron 41%, ghost 62%; ending early 6%, draws 0%
answers: block 30%, slip 21%, clinch 12%, back 11%, trade 11%, none 8%, roll 7%
pairs: silk v iron 65% of 60, silk v ghost 30% of 60, iron v ghost 47% of 60
```

**Deciding row: no-tune seed 31 styles/pairings** — default rules must not drift, and they do: silk 64→53, iron 42→44, ghost 44→58; pairing silk v ghost 65→43. stVal2 fails it identically (silk 53, ghost 58, svg 47). Under PLAN itself the shape also degrades (lines/none/early/pairings all fail; only breathVal keeps pairings+early). The fix for S-next is mechanical: gate the pricing on TUNE (fire only when `fresh`/`breathe` are non-default), or promote PLAN to default and re-bar. The instrument is worth keeping: it beats the deep bot, empties tanks less (24→15%), and costs ~11–50 ms/lead.

## What NOT to do

- Do not raise `stVal` past 2 to chase the line bar: at 3 the crit punches thin out (hook 8.1→5.3, check 4.7→2.1 thrown) and early endings collapse to 3–7% — technically safer bouts, dead fights; the deep bar is already won at 2.
- Do not pair `breathVal` with `stVal` to fix lines: together the lines get WORSE (block 16 vs 21) and level-2 direct falls to 50–52%. breathVal alone keeps bout shape best but drifts the no-tune matchup hardest (silk v iron −19).
- Do not trust n=10 screens for the direct bar: stVal3 screened 60% and stVal2 screened 53%; at n=30 stVal2's direct mean is 57.5 (62/48/53/62). Re-screen at n=30 before believing any switch.
- Do not price stamina with a flat saturation at 8 under PLAN — the `fresh` breakpoint sits at ~2/3 tank (~21 for N=32); the flat curve was the whole instrument bug.
- Do not call the low-start problem "solved" at 15%: ledStep (33%) overtook led12/led3 as the top cause — movement inside leads is still priced at zero.
- Do not touch defaults to make PLAN and the switches agree; the drift bar exists precisely to catch that.

## Files

- Switches: `proto/twohands/core/fight4_bots.mjs` (`stVal`, `breathVal`, `buyOf/buyKey/buySat/stBuyOf/breathEdge`); hooks in `fight4_think.mjs` (`st1=1`, `st1test=1`, `vsdeep=1`, METRICS) and `_fair` in `fight4_habits.mjs`.
- Data: `ops/research/s591_fight4/st1/` — baselines `base_*`, `hab_today_*`, `st1_base_plan_*`; WHY `bout_*.txt`, `log2_*.txt`, `st1_count40_*`; screens `scr_*`, `stval*_today_*`, `st1_stval*`; matrix `stval2_plan_*`, `stval2_today_*`, `breath_plan_*`, `breath_today_*`, `together_plan_*`, `together_today_*`; direct `*_s3*_l*.txt`; deep `deep_*`; telemetry `st1_stval2_plan_*`, `st1_base_plan_s30_l2.txt`, `st1_base_plan_s31_l2.txt`; timing `timing_stval2_l*_onecore.txt`.

FIGHT4ST1 DONE
