# S588 FIGHT4THINK - consolidated numbers (all measured with node, plain node 22)

## Main measurement: node proto/twohands/core/fight4_think.mjs n=10, seeds 30-33 (60 bouts a match-up a seed)

| seed | deep v one-step | deep v two-step | two-step v one-step |
|---|---|---|---|
| 30 | 43% | 52% | 38% |
| 31 | 48% | 52% | 57% |
| 32 | 48% | 38% | 52% |
| 33 | 43% | 47% | 47% |
| **mean** | **45.5%** | **47.2%** | **48.5%** |

Bar: deep v one-step 70-85%. Measured 45.5% -> OUT. (The level-2 baseline reads 48.5% on this instrument's own
seeds; the S587 design page measured 55% on fight4_sim's think section with different seed derivation - the two
instruments are not seed-identical, but both put level 2 only just above even.)

Deep v one-step detail (mean of the 4 seeds): answers block 34.5%, slip 18.8%, roll 8.8%, trade 24.0%,
clinch 6.8%, back 5.8%, none 1.5%; leads breaths 7.8%, punches a lead 2.34, steps 41.8%, stamina left 19.0%.
A deep bout: 148 ms (level-1 bout 127 ms); budget was under 3 s.

## Cheap policies tried (deep v one-step, n=10, seeds 30-33, 60 bouts a seed)

| cheap policy | mean deep v one-step |
|---|---|
| rule of thumb ('rule') | 46.3% |
| level-1 chooser small N/K ('small') | 45.3% |

Per decision (each decision deep, the other two level-1, 4 seeds): lead rule 57.8% vs small 52.3%;
answer rule 46.5% vs small 43.8%; react rule 44.8% vs small 46.5%. Kept **'rule'** (wins lead and answer,
ties react, and is ~9x faster: 9 s vs 80 s per 60 bouts).

## Step 4 - rule switches (tune= on the command line only; deep v one-step = think n=10 seeds 30-33,
styles = fight4_sim n=30 seeds 30-33 level=1)

| switch | deep v one-step | styles silk/iron/ghost |
|---|---|---|
| (baseline) | 45.5% | 52.0/43.5/54.0 |
| regen:1 | 43.8% [38 55 37 45] | 52/46/53 |
| **regen:0** | **50.2% [43 58 55 45]** | 52/48/51 |
| breathe:6 | 46.5% [42 48 53 43] | 52/45/54 |
| stBack:0 | 62.0% [62 62] - 2 seeds crashed | 54/31/66 (3 seeds) - BROKEN |
| bodyDrain:5 | 44.2% [42 45 48 42] | 51/48/52 |
| stRoundC:1 | 47.0% [55 43 50 40] | 56/36/58 - OUT |
| blockPay:1 | 43.0% [33 43 48 48] | 55/42/54 - OUT (iron 41.75) |
| landBack:2 | 36.5% [35 43 35 33] | 54/55/41 - OUT (ghost 41.25) |
| **clinchNoBack:1** | **48.5% [43 43 60 48]** | 51/44/55 |
| walkThrough:2 | 45.2% [48 45 48 40] | 56/39/54 - OUT |
| leadMore:1 | 46.2% [52 43 50 40] | 47/48/55 |

Clean levers (styles in 42-58) that lift the premium: regen:0 (+4.7 -> 50.2%), clinchNoBack:1 (+3.0 -> 48.5%),
breathe:6 (+1.0), leadMore:1 (+0.7). None reaches 70%.
