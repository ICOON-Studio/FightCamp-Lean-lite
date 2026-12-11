# CLINCHTOOL1 measurement tables (S614)

Tables only; no bout-row dumps are retained. All live samples use seed base 614, the cards-only content unless noted, and reduced lookahead sampling (`k1=2,k2=3,top=3`) to make the first instrument pass tractable. These are exploratory bouts, not the 4,800-bout KD20 release-gate sample.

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
