# CLINCHTOOL1 measurement tables (S614)

Tables only; no bout-row dumps are retained. Step-1 live samples use seed base 614, and the rerun price screens use seed base 615; seed bases for the earlier split/balance variants were not preserved in the condensed run notes. Samples use cards-only content unless noted and reduced lookahead sampling (`k1=2,k2=3,top=3` for the first instrument pass; `k1=1,k2=2,top=2` for the rule screens). These are exploratory bouts, not the 4,800-bout KD20 release-gate sample.

## Tool contract and mutant proof

Right-answer rate is computed only for covered ATTACK slots in the clinch where a reaction was actually played. `fits` uses the engine's `reactionFits` against the hidden card and zone. The read value is `(LOOKAHEAD - random) / (oracle - random)`, clamped to [0,1]; if there is no oracle-v-random headroom, the value is 0 only when all three rates agree (otherwise undefined).

| Mutant / policy | n answered | right | rate | normalized read worth |
|---|---:|---:|---:|---:|
| Given away: one threat, one legal answer — LOOKAHEAD | 4,096 | 4,096 | 1.000 | 0.000 |
| Given away — uniform random legal answer | 4,096 | 4,096 | 1.000 | - |
| Given away — oracle | 4,096 | 4,096 | 1.000 | - |
| Hidden fair coin, two threats/two disjoint answers — untold LOOKAHEAD | 4,096 | 2,050 | 0.500 | 0.000 |
| Hidden fair coin — uniform random | 4,096 | 2,050 | 0.500 | - |
| Hidden fair coin — oracle | 4,096 | 4,096 | 1.000 | - |
| Hidden fair coin, defender told the coin — LOOKAHEAD | 4,096 | 4,096 | 1.000 | 1.000 |

The coin rows use different seeded draws for the two calls, so the two nominally random 50% rows differ by 20 observations. `check_clinchtool1.mjs` verifies the limits, the unanswered-slot denominator, and the separation between a zero-value tell and a fully informative tell. The muted/given-away case is deliberately degenerate: with one legal answer there is no information premium to discover.

## Today's cards-only baseline — step 1, tool run

Each responder arm: 80 bouts (5 per ordered fighter pairing, 16 pairings); 240 bouts across reader/random/oracle. The samples are independent battle runs with a shared seed schedule across arms; answering policies naturally alter later states and turn counts.

| responder | answered clinch ATTACK slots | correct answers | right-answer rate |
|---|---:|---:|---:|
| LOOKAHEAD | 81 | 43 | 53.1% |
| Uniform random among legal reactions | 51 | 14 | 27.5% |
| Oracle sees the card | 85 | 62 | 72.9% |
| **Read worth** | — | — | **0.564** |

The random arm has fewer answered slots because it sometimes abstains (the policy chooses from legal options uniformly, including legal actions that do not answer this card). This is why the metric uses answered slots and shows each denominator, rather than comparing unconditioned bout win rates.

## The asymmetric clinch premium (one side only)

LOOKAHEAD B versus the same LOOKAHEAD B with only B's clinch information hidden; A remains unchanged and both arms use the same 80 matched seeds (80 bouts per arm). Damage is damage inflicted by A while the slot begins in the clinch, divided by B's activations that start in the clinch. `control events` are grip/control events; zero is expected in cards-only.

| B defender | bouts | clinch damage received | B clinch turns | damage / B clinch turn | control events against B |
|---|---:|---:|---:|---:|---:|
| Sees clinch | 80 | 67 | 72 | 0.931 | 0 |
| Clinch-blind | 80 | 55 | 67 | 0.821 | 0 |

The seeing arm took 0.110 more damage per clinch turn in this small paired design, so there is no positive damage/control premium yet. The arms differ in B's information only; the two bots are not jointly blinded.

## Read on clinch turns vs outside

Observed outcome per answered attack in the LOOKAHEAD responder's 80-bout arm. Read spending is selected by the bot, so this is a descriptive diagnostic, not a randomized causal effect.

| location | Read spent: answers / damage / damage per answer | no Read: answers / damage / damage per answer |
|---|---:|---:|
| Clinch | 34 / 13 / 0.382 | 47 / 31 / 0.660 |
| Outside clinch | 151 / 96 / 0.636 | 468 / 301 / 0.643 |

A Read's observed damage reduction is 0.278 per answered clinch attack and 0.007 outside, but the choice to Read is confounded by perceived value and the conditional counts are modest.

## Attacker plans against a reader

Clinch-slot card plays by A, 80 bouts per planner arm. The reader-aware planner uses the belief-based reaction policy inside its lookahead; the historical control uses tell-only planning. Raw plays are counts, not shares; a card mix can sum above the bout count because multiple slots are played.

| card | tell-only | reader-aware | card | tell-only | reader-aware |
|---|---:|---:|---|---:|---:|
| basic_jab | 8 | 13 | body_jab | 5 | 3 |
| body_knee | 6 | 13 | bodylock_throw | 10 | 15 |
| break_elbow | 4 | 5 | breathe_basic | 35 | 43 |
| cross | 10 | 20 | frame_and_break | 7 | 10 |
| hook | 4 | 11 | jab | 6 | 10 |
| knee_head | 4 | 4 | pivot_out | 1 | 9 |
| pull_guard | 3 | 7 | push_off | 9 | 5 |
| recover_breath | 6 | 8 | short_elbow | 3 | 4 |
| short_knee | 8 | 8 | shoulder_feint | 2 | 4 |
| single_leg | 4 | 10 | study_him | 30 | 46 |

These counts shift substantially in the small sample and include non-attacks (breathing, exits, studying); treat as evidence that the planning opponent changed, not as a calibrated final mix.

## CLINCH1 final grips, one instrument run

One run uses 16 ordered fighter-pair bouts per responder arm (48 total), same reduced lookahead sample settings. This is a separate exploratory run from cards-only.

| responder | answered clinch slots | correct | rate |
|---|---:|---:|---:|
| LOOKAHEAD | 20 | 11 | 55.0% |
| Uniform random | 21 | 6 | 28.6% |
| Oracle | 23 | 16 | 69.6% |
| **Read worth** | — | — | **0.645** |

Asymmetric damage: seeing 21 / 19 = 1.105 per turn; blind 16 / 20 = 0.800 per turn, 16 matched bouts per arm. This single small comparison is noisy and does not overturn CLINCH1B's grip decision: the owner asked for cards only, and grips remain dropped.

## Rule round 2 — `rules.clinchPrice` (step 2)

Implementation is behind the flat key `rules.clinchPrice` and is absent/off by default. In a clinch, only the first answer on the opponent's turn is accepted; a fitting answer costs 1 breath, a misfit costs 2 (bounded by the existing 1-breath floor), and the attacker's next clinch strike gets +1 hit. The design content remains cards-only; no LIVE or TEST file changed.

### Small-rep trial before the pair run

50 bouts each of Kickboxer v Wrestler and Boxer v BJJ, for 100 total bouts per arm. Bot lookahead is reduced (`k1=1,k2=2,top=2`); this is a sequential screening sample.

| arm | bouts | clinch share | finishes | Round 3 reached | first-activator decisive | striker-side wins in mixed bouts | first striker / first grappler win share | BJJ v Boxer | Wrestler v Kickboxer | wrong / answered | breath paid |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Cards-only control | 100 | 12.2% | 58.0% | 63.0% | 55.2% | 52.0% | 54.7% / 51.1% | BJJ 46.0% | Wrestler 50.0% | 0 / 0 | 0 |
| Clinch price | 100 | 13.5% | 59.0% | 64.0% | 52.5% | 54.0% | 58.5% / 51.1% | BJJ 42.0% | Kickboxer 50.0% | 150 / 230 | 338 |

### 800-bout pair screen

50 bouts per ordered pair, all 16 pair cells (800 bouts per arm). The rows use reduced bot lookahead `k1=1,k2=2,top=2` and are a diagnostic sample, not the prior 4,800-bout gate run. Fighter win shares include draws as half-wins. In mirror matchups, the table's side win share is not used as a pairing gate.

| gate/result | Cards-only control | `clinchPrice=1` | interpretation |
|---|---:|---:|---|
| Round 3 reached (60-80%) | 64.5% | 63.9% | within band |
| Finishes / KO+TKO+SUB (45-60%) | 60.6% | 61.0% | above cap in both |
| Decisions (38-52%) | 39.3% | 38.9% | within band |
| Draws (<=2%) | 0.1% | 0.1% | within band |
| First-activator decisive share (<=53%) | 51.8% (485 decisive bouts) | 51.6% (488 decisive bouts) | within band in this run |
| Striker-first v grappler-first (each 47-53%) | 59.1% / 43.6% (198 / 202 bouts) | 61.6% / 41.6% (198 / 202 bouts) | both arms outside; price widens the gap |
| Striker-side wins in mixed-style bouts (descriptive) | 57.8% (400 bouts) | 60.0% (400 bouts) | descriptive cross-style result, not the opener gate |
| Largest non-mirror pairing side share (<=60%) | 68.0% Kickboxer v BJJ (100 bouts) | 70.0% Boxer v Wrestler (100 bouts) | above cap in both |
| Fixed-plan grid (<=60%) | not run this round | not run this round | deferred: small pair screen first |
| Right-answer read worth (tool bar >=0.35) | 0.564 | 0.048 | measured on separate 80-bout-per-arm tool runs; price falls well below bar |
| LOOKAHEAD v GREEDY (>=65%) | not run this round | not run this round | deferred; not inferred from LOOKAHEAD v LOOKAHEAD |

Additional outcomes from the 800-bout pair screen: control / price finished 60.6% / 61.0%; decisive first-activator share was 51.8% (485 decisive bouts) / 51.6% (488); clinch turn share was 10.9% / 12.0%. Price recorded 1,516 clinch answers, 937 mismatches, and 2,189 breath actually paid after floor clipping; the cap is per defending turn, not a global bout limit. The two individual class-win shares in the striker-first / grappler-first gate each use 198 / 202 bouts respectively.

The price trial was not a winner: the later full screen worsened the striker/grappler gate (61.6% / 41.6%) and raised the largest non-mirror share to 70.0%; the read-worth comparison on separate 80-bout-per-arm tool runs fell from 0.564 to 0.048. The price rule remains a measured off-by-default experiment, not a survivor.

## Split-answer and balance follow-ups — cards only

The subsequent rounds use the same 16 ordered fighter-pair cells, with 50 bouts per cell in each full screen (800 bouts per arm); each preceding trial uses two selected pair cells, 50 bouts per cell (100 per arm). These are sequential reduced-lookahead screens, not the 4,800-bout release-gate sample. Boxer beating all three opponents is reported as the observed all-pairs result, not a statistical certainty.

| Variant | trial: bouts/arm | trial clinch share | trial finishes | full: bouts/arm | full clinch share | full finishes | full Round 3 | first striker / grappler | first-activator decisive | mixed-fight striker wins | largest non-mirror pairing | all-pairs note |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| Split answers | 100 (two-cell screen; outcome metrics not carried into this summary) | — | — | 800 | 11.8% | 62.1% | 63.4% | 63.6% / 41.6% | 52.9% (497 decisive bouts) | 61.0% | 72.0% Boxer over Wrestler (100 bouts) | Boxer beat all three |
| Balance 1 | 100 | 14.0% | 63.0% | 800 | 12.5% | 57.9% | 64.4% | — | — | — | — | Boxer beat all three; 62.0% over Wrestler (100 bouts) |
| Balance 2 | 100 | 14.1% | 63.0% | 800 | 12.3% | 57.1% | 64.5% | 59.1% / 47.5% | — | — | 62.0% maximum non-mirror share | Boxer still beat all three |

Split answers partitioned the basic defenses into disjoint safe Body Knee/Tight Guard and big Knee-to-Head/Cross-Face Frame answers without adding or removing a basic answer. The measured split result still left Boxer ahead in all three non-mirror pairings, and the first striker/grappler split remained outside the 47–53% target. Balance rounds 1 and 2 did not remove the Boxer all-pairs result. Per the owner's no-more-balance instruction, balance 2 is the final balance screen; no additional balance round was run.
