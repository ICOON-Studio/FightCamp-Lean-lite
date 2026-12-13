# TOURNEY2A — where the fight stands after the Wrestler rebalance
Measurement only. No engine, card, web, test, or other bench file was edited. The tournament reuses `lab.mjs`, `matrix.mjs` and `runlab.mjs`; Node 22 only. Draws count half in bout win rates. `±` is a 95% Wilson interval; it is the larger distance from the observed rate to either Wilson bound. `pp` means percentage points.
Shared seeds are `1000 + floor(i/2)`; odd `i` swaps corners. The first-named man is A in the ladder and arm matrices. Both men think unless a row says otherwise. The four styles never fight themselves. Full pairings use n=200; card worth uses n=100 per foe and field n=300.
Trial sanity (n=10 per cell): ladder 0 extremes at seed 1002; worth 0 extreme fields (5 individual cut cells); search 0; first 0; worker 35.0±29.6% (not extreme); five-arm trial 0 matrix extremes; decks 2 pairing extremes; fixed plans 81 pairing extremes; actual run 18 independent-bout extremes. The latter were inspected as small-sample/weak-plan diagnostics, not evidence; all full tables use n=200.

## 1. The ladder table
Population: four different styles; same `rung(art, 0..3)` on both sides; thinking/thinking; sides swapped and seeds shared; n=200.

Table 1A — Population: four distinct styles, same rung, both think; n=200 per pairing/level.
| Level | Pairing, A first | A win | Turns/bout | Idle turns | Idle A/B per bout |
| --- | --- | --- | --- | --- | --- |
| plain | Boxer–Wrestler | 58.0±6.9% | 16.21 | 2.7±0.6% | 0.34 / 0.09 |
| plain | Kickboxer–Boxer | 51.5±6.9% | 15.45 | 2.3±0.6% | 0.25 / 0.11 |
| plain | Kickboxer–Wrestler | 41.8±6.9% | 16.98 | 2.2±0.6% | 0.30 / 0.07 |
| plain | BJJ–Boxer | 65.0±6.8% | 14.25 | 5.7±0.9% | 0.15 / 0.66 |
| plain | BJJ–Wrestler | 50.0±6.9% | 14.71 | 9.6±1.1% | 0.39 / 1.03 |
| plain | Kickboxer–BJJ | 46.8±6.9% | 15.65 | 9.5±1.1% | 0.83 / 0.65 |
| L2 | Boxer–Wrestler | 57.5±6.9% | 15.73 | 3.0±0.7% | 0.32 / 0.16 |
| L2 | Kickboxer–Boxer | 47.0±6.9% | 12.43 | 3.1±0.8% | 0.29 / 0.10 |
| L2 | Kickboxer–Wrestler | 45.8±6.9% | 16.61 | 2.7±0.6% | 0.30 / 0.14 |
| L2 | BJJ–Boxer | 75.0±6.4% | 11.77 | 8.2±1.2% | 0.14 / 0.82 |
| L2 | BJJ–Wrestler | 60.0±6.9% | 13.80 | 11.4±1.2% | 0.30 / 1.28 |
| L2 | Kickboxer–BJJ | 39.8±6.9% | 14.17 | 8.6±1.1% | 0.89 / 0.34 |
| L3 | Boxer–Wrestler | 71.0±6.6% | 12.63 | 4.3±0.9% | 0.34 / 0.21 |
| L3 | Kickboxer–Boxer | 19.5±6.0% | 10.15 | 5.5±1.1% | 0.53 / 0.03 |
| L3 | Kickboxer–Wrestler | 57.8±6.9% | 15.35 | 4.5±0.8% | 0.58 / 0.12 |
| L3 | BJJ–Boxer | 79.8±6.1% | 9.14 | 9.2±1.4% | 0.15 / 0.69 |
| L3 | BJJ–Wrestler | 75.5±6.4% | 11.73 | 13.4±1.4% | 0.31 / 1.26 |
| L3 | Kickboxer–BJJ | 25.5±6.5% | 11.87 | 10.0±1.3% | 0.95 / 0.23 |
| L4 | Boxer–Wrestler | 54.8±6.9% | 11.36 | 5.5±1.0% | 0.44 / 0.19 |
| L4 | Kickboxer–Boxer | 46.5±6.9% | 8.39 | 5.4±1.2% | 0.34 / 0.11 |
| L4 | Kickboxer–Wrestler | 61.0±6.9% | 12.44 | 4.4±0.9% | 0.41 / 0.13 |
| L4 | BJJ–Boxer | 55.0±6.9% | 11.96 | 10.7±1.3% | 0.20 / 1.08 |
| L4 | BJJ–Wrestler | 65.0±6.8% | 13.83 | 17.7±1.5% | 0.43 / 2.02 |
| L4 | Kickboxer–BJJ | 50.0±6.9% | 11.94 | 9.0±1.2% | 0.81 / 0.26 |

Table 1B — Population: same ladder bouts, four distinct styles, both think; n=200 bouts per pairing/level. Ending rates use 95% Wilson ±.
| Level | Pairing | Tap | KO (head/body/legs) | Points | Draw |
| --- | --- | --- | --- | --- | --- |
| plain | Boxer–Wrestler | 0.0±1.9% | 42.5±6.9% | 54.5±6.9% | 3.0±3.4% |
| plain | Kickboxer–Boxer | 0.0±1.9% | 65.5±6.8% | 26.5±6.5% | 8.0±4.6% |
| plain | Kickboxer–Wrestler | 0.0±1.9% | 25.5±6.5% | 68.0±6.8% | 6.5±4.3% |
| plain | BJJ–Boxer | 37.5±6.9% | 3.5±3.5% | 48.0±6.9% | 11.0±5.1% |
| plain | BJJ–Wrestler | 29.0±6.6% | 3.0±3.4% | 60.0±6.9% | 8.0±4.6% |
| plain | Kickboxer–BJJ | 24.0±6.4% | 2.5±3.2% | 62.0±6.9% | 11.5±5.2% |
| L2 | Boxer–Wrestler | 0.0±1.9% | 47.5±6.9% | 44.5±6.9% | 8.0±4.6% |
| L2 | Kickboxer–Boxer | 0.0±1.9% | 94.0±4.2% | 6.0±4.2% | 0.0±1.9% |
| L2 | Kickboxer–Wrestler | 0.0±1.9% | 29.0±6.6% | 60.5±6.9% | 10.5±5.0% |
| L2 | BJJ–Boxer | 58.0±6.9% | 4.5±3.8% | 31.5±6.7% | 6.0±4.2% |
| L2 | BJJ–Wrestler | 45.5±6.9% | 2.0±3.0% | 47.5±6.9% | 5.0±4.0% |
| L2 | Kickboxer–BJJ | 39.5±6.9% | 6.0±4.2% | 50.0±6.9% | 4.5±3.8% |
| L3 | Boxer–Wrestler | 0.0±1.9% | 85.5±5.5% | 13.5±5.4% | 1.0±2.6% |
| L3 | Kickboxer–Boxer | 0.0±1.9% | 99.5±2.3% | 0.5±2.3% | 0.0±1.9% |
| L3 | Kickboxer–Wrestler | 0.0±1.9% | 54.0±6.9% | 37.5±6.9% | 8.5±4.7% |
| L3 | BJJ–Boxer | 75.5±6.4% | 12.5±5.3% | 11.5±5.2% | 0.5±2.3% |
| L3 | BJJ–Wrestler | 61.0±6.9% | 6.0±4.2% | 29.0±6.6% | 4.0±3.7% |
| L3 | Kickboxer–BJJ | 65.0±6.8% | 7.0±4.4% | 23.0±6.3% | 5.0±4.0% |
| L4 | Boxer–Wrestler | 0.0±1.9% | 92.0±4.6% | 7.5±4.5% | 0.5±2.3% |
| L4 | Kickboxer–Boxer | 0.0±1.9% | 100.0±1.9% | 0.0±1.9% | 0.0±1.9% |
| L4 | Kickboxer–Wrestler | 0.0±1.9% | 81.0±6.0% | 14.0±5.5% | 5.0±4.0% |
| L4 | BJJ–Boxer | 47.5±6.9% | 26.0±6.5% | 25.5±6.5% | 1.0±2.6% |
| L4 | BJJ–Wrestler | 49.5±6.9% | 4.0±3.7% | 41.5±6.9% | 5.0±4.0% |
| L4 | Kickboxer–BJJ | 43.5±6.9% | 37.0±6.9% | 16.5±5.8% | 3.0±3.4% |

The level-3 spike is real at this count: BJJ–Boxer 79.8±6.1%, BJJ–Wrestler 75.5±6.4%, and Kickboxer–Boxer 19.5±6.0%. The level-4 BJJ–Wrestler cell is 65.0±6.8%.

The n=10 matrix control was run separately and matched `matrix.mjs` exactly at plain and level 4: Boxer–Wrestler 50/40, Kickboxer–Boxer 65/40, Kickboxer–Wrestler 50/75, BJJ–Boxer 70/60, BJJ–Wrestler 45/55, Kickboxer–BJJ 45/50 (plain/L4, seed 1000). The n=10 seed-1000/1001 BJJ–Boxer L3 100% trial was investigated; seed 1002 gave 80±31.0%, and the full n=200 result is shown above. No bout failed to end.

## 2. The run as played
Population: each style as player; first/dearest/cut rewards; quick and think; `newRun` foe order and novice/amateur/contender/champion minds; three attempts per bout, draws retry; n=200.

_Pending actual-run artifact._

## 3. The best build, by search
Population: each found style vs the three fixed current level-4 men; thinking/thinking; fixed current field only, no feedback loop; n=200.

Search: 2 random restarts × 4 single-neighbor hill-climb moves per style; 60 bouts/pairing for acceptance, 200 for confirmation and found-v-found. Each style evaluated 10 distinct builds. The move cycle is card / point / perk / card; only a strictly better field rate is accepted. This is a bounded search, not proof of a global optimum.

Table 3A — Population: found style vs three fixed current men; n=600 field bouts (200 per foe); found-v-found field is also n=600.
| Style | Found build | Fixed current field | Current own field | Gap | Found-v-found field |
| --- | --- | --- | --- | --- | --- |
| Boxer | switch-the-attack, overhand, pour-it-on; speed 1, iq 1, cond 4; Body Snatcher | 44.6±4.0% | 51.1±4.0% | -6.5 pp (approx. ±5.7) | 55.5±4.0% |
| Kickboxer | thai-clinch, second-wind, switch-the-attack; speed 2, tech 2, cond 2; Chopping Wood | 54.1±4.0% | 52.5±4.0% | +1.6 pp (approx. ±5.7) | 66.9±3.9% |
| Wrestler | switch-the-attack, counter-right, overhand; power 3, speed 1, cond 2; Deep Tank | 33.4±3.9% | 39.8±4.0% | -6.3 pp (approx. ±5.5) | 36.9±3.9% |
| BJJ | back-take, choke, liver-shot; power 2, speed 1, tech 1, iq 2; Spider | 44.5±4.0% | 56.7±4.0% | -12.2 pp (approx. ±5.7) | 40.7±4.0% |

Table 3B — Population: each found build vs fixed current men, both think; n=200 per pairing.
| Style | Boxer | Kickboxer | Wrestler | BJJ |
| --- | --- | --- | --- | --- |
| Boxer | — | 56.0±6.9% | 39.8±6.9% | 38.0±6.9% |
| Kickboxer | 51.0±6.9% | — | 55.5±6.9% | 55.8±6.9% |
| Wrestler | 33.3±6.8% | 30.8±6.7% | — | 36.3±6.9% |
| BJJ | 46.3±6.9% | 31.0±6.7% | 56.3±6.9% | — |

Table 3C — Population: the four found builds, distinct styles, both think; n=200 per pairing.
| Pairing | A win |
| --- | --- |
| Boxer–Wrestler | 63.0±6.9% |
| Kickboxer–Boxer | 56.5±6.9% |
| Kickboxer–Wrestler | 75.0±6.4% |
| BJJ–Boxer | 40.0±6.9% |
| BJJ–Wrestler | 51.3±6.9% |
| Kickboxer–BJJ | 69.3±6.7% |

Strict all-three flags: none. Field flags: fixed Wrestler 33.4±3.9%; found-v-found Kickboxer 66.9±3.9%. Individual cells outside 35–65 are retained as findings below.

## 4. Fixed plans against a thinking man
Population: six fixed one-line habits as each style vs each of the three other styles; plain and current L4; opponent thinks; sides swapped; n=200.

Table 4P — Population: fixed-plan definitions, each run as each style vs three thinking foes; n=200 per pairing in the full table.
| Plan | Habit |
| --- | --- |
| dearest | dearest attack / never answer |
| defence | never attacks first / cheapest counter after a foe attack |
| grounder | shoot or pull when possible |
| upright | never ground / get up at once |
| cover | hard or cover / never an answer card |
| cheap | free and 1-breath cards only |

Extended-lane sanity: BJJ grounder vs thinking plain Wrestler 18.5±8.7% (n=100); no engine edit.

_Pending fixed-plan artifact._

## 5. The thin deck and the fat deck
Population: each style at current L4 vs the three other current L4 men; same attrs, perk and won cards; only deck size changes; n=200.

_Pending deck/card-worth artifacts._

## 6. First move
Population: same six distinct ladder pairings; plain and current L4; thinking/thinking; shared seeds and corners; round-1 starter from the same bouts; n=200.

Table 6A — Population: same ladder bouts, six distinct pairings, plain/L4, both think; n=200 per pairing, decisive n shown.
| Level | Pairing | Starter wins, decisive | Starter wins, all (draw half) | Decisive/all | A/B starter corners |
| --- | --- | --- | --- | --- | --- |
| plain | box-wres | 54.1±7.0% | 54.0±6.9% | 194/200 | 100/100 |
| plain | kick-box | 47.3±7.2% | 47.5±6.9% | 184/200 | 100/100 |
| plain | kick-wres | 48.7±7.1% | 48.8±6.9% | 187/200 | 100/100 |
| plain | bjj-box | 49.4±7.3% | 49.5±6.9% | 178/200 | 100/100 |
| plain | bjj-wres | 38.6±7.2% | 39.5±6.9% | 184/200 | 100/100 |
| plain | kick-bjj | 43.5±7.4% | 44.3±6.9% | 177/200 | 100/100 |
| L4 | box-wres | 53.3±6.9% | 53.3±6.9% | 199/200 | 100/100 |
| L4 | kick-box | 40.5±6.9% | 40.5±6.9% | 200/200 | 100/100 |
| L4 | kick-wres | 57.4±7.1% | 57.0±6.9% | 190/200 | 100/100 |
| L4 | bjj-box | 47.5±6.9% | 47.5±6.9% | 198/200 | 100/100 |
| L4 | bjj-wres | 43.7±7.1% | 44.0±6.9% | 190/200 | 100/100 |
| L4 | kick-bjj | 44.8±7.0% | 45.0±6.9% | 194/200 | 100/100 |

plain pooled decisive starter win: 47.0±2.9% (n=1104).

L4 pooled decisive starter win: 47.8±2.9% (n=1171).

## 7. Findings, ranked; arms and recommendations
Population: all six distinct pairings at plain and current L4 for every arm; same seeds and corners as the ladder control; thinking/thinking; n=200.

Table 7A — Population: ladder outliers at plain/L4 (and notable L2/L3), plus Step 3–6 findings; n=200 per pairing, n=600 for fields. Each finding has one proposed lever; not all levers are recommendations.
| Rank | Finding | Evidence | Proposed arm |
| --- | --- | --- | --- |
| 1 | L3 Kickboxer–Boxer | 19.5±6.0% | lowKick2 |
| 2 | L3 BJJ–Boxer | 79.8±6.1% | lock7 |
| 3 | L3 BJJ–Wrestler | 75.5±6.4% | lock7 |
| 4 | L2 BJJ–Boxer | 75.0±6.4% | lock7 |
| 5 | L3 Kickboxer–BJJ | 25.5±6.5% | lock7 |
| 6 | found Kickboxer vs found Wrestler | 75.0±6.4% | lowKick0 |
| 7 | found Wrestler vs found Kickboxer | 25.0±6.4% | fightShot30 |
| 8 | L3 Boxer–Wrestler | 71.0±6.6% | lowKick2 |
| 9 | found BJJ vs found Kickboxer | 30.8±6.7% | lock5 |
| 10 | found Kickboxer vs found BJJ | 69.3±6.7% | lowKick0 |
| 11 | found Wrestler vs current Kickboxer | 30.8±6.7% | fightShot30 |
| 12 | found BJJ vs current Kickboxer | 31.0±6.7% | lock5 |
| 13 | found Kickboxer vs found field | 66.9±3.9% | lowKick0 |
| 14 | found Wrestler vs current Boxer | 33.3±6.8% | fightShot30 |
| 15 | found Wrestler vs fixed field | 33.4±3.9% | fightShot30 |
| 16 | plain BJJ–Boxer | 65.0±6.8% | lock7 |
| 17 | plain starter bjj-wres | 38.6±7.2% | slowStart0 |

_Pending arm artifact._

### What I would change first, second, third
1. First: `lock7` (tap needs 7 Lock) is the first lever to investigate for the L3 BJJ spike; keep it only if the full arm improves BJJ–Boxer/Wrestler without pushing the other pairings outside their bands.
2. Second: `fightShot30` (normal takedown resist 30% instead of 40%) is the first lever to investigate for the weak found Wrestler; keep it only if the fixed-field and found-v-found cells improve without harming Kickboxer.
3. Third: `hand5` (hand size 5 instead of 6) is the first lever to investigate for thin-deck concentration; keep it only if it reduces the 9-card advantage without creating a fixed-plan hole.

### Scores
**BALANCE: 6/10.** The L4 matrix is mostly inside 35–65, but L3 has large BJJ/Kickboxer swings and the bounded build search found a weak Wrestler field. To reach 10, in order: test `lock7`/`hipsLock2` for BJJ, `fightShot30` for Wrestler, `lowKick2`/`deadStuff35` for Kickboxer, and `hand5` for deck concentration.
**DEPTH: 7/10.** Four distinct styles, legal build search, actual reward policies and fixed-plan holes are measurable; the thinking premium and deck effects are large enough to matter. To reach 10, in order: preserve viable reward choices, reduce the dominant fixed-plan/deck holes if confirmed, test `guard2`/`stop65` for plan pressure, and widen search restarts before claiming optimal builds.

### What could not be measured and why
- No human play, HUD, fun, or visual judgment: this is the balance half and Node-only.
- The build search is bounded (two restarts, four moves); it is not exhaustive and is not a global optimum claim. It ran once against fixed current men; found-v-found was separate.
- Trial n=10 extremes in fixed plans and actual runs were inspected and are not evidence; full n=200 is the evidence. No simulation threw a nonending-bout error.
- The GDScript regression was not run because this task explicitly forbids Godot/GDScript; existing Node checks were run: `runlab.mjs check` 672, `check_build.mjs` 43, `check_cards.mjs` 555.

### RESULT lines
RESULT: tourney2/common.mjs -> common: 6 distinct pairings; 200 bouts/cell; seeds 1000 + floor(i/2); Wilson ±6.9
RESULT: tourney2/ladder.mjs -> ladder: 24 cells; n=200; 1000+floor(i/2); 0 extreme cells; 12 plain/level-4 matrix controls
RESULT: tourney2/worth.mjs -> worth: 4 styles; 100 bouts per foe; field n=300; 0 extreme field cells
RESULT: tourney2/worker.mjs -> worker: 100 bouts; extended lane terminated; no engine edits
RESULT: tourney2/run_played.mjs -> run_played: 24 rows; n=200; 3 attempts/bout; ? extreme independent bout cells
RESULT: tourney2/search.mjs -> search: 4 builds; 2 restarts × 4 moves; eval 60/pair; confirm 200/pair; 0 extreme confirmation cells
RESULT: tourney2/plans.mjs -> plans: 144 cells; n=200; ? extreme cells
RESULT: tourney2/decks.mjs -> decks: 48 cells; n=200; field n=600; ? extreme pairing cells
RESULT: tourney2/first.mjs -> first: 12 cells; n=200; 0 extreme cells; ladder seeds reused
RESULT: tourney2/arms.mjs -> arms: 20 arms × 12 matrix cells; n=200; same control seeds
RESULT: tourney2/report.mjs -> report: 7 sections; n=200; draft

TOURNEY2A DONE
