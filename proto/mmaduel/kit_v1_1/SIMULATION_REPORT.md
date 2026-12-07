# Reference Simulation Report

- Simulator: MMA Duel starter baseline diagnostic 0.1.1-baseline
- Seed: 427
- Ordered matchup sample: 2000
- Fixed-vs-smart sample per ordered matchup: 500
- Total ordered matchup games: 24,000

This is a deterministic-seed reference model of the provisional starter baseline, not the production engine and not the full proposed v1.1 design. Review the source and spec before treating any result as a balance claim.

## Overall outcomes

| Result | Count | Percent |
|---|---:|---:|
| KO | 388 | 1.617% |
| TKO | 3 | 0.013% |
| SUBMISSION | 4180 | 17.417% |
| DECISION | 18187 | 75.779% |
| DRAW | 1242 | 5.175% |

## Round at fight end

| Round | Count | Percent |
|---|---:|---:|
| 1 | 3492 | 14.550% |
| 2 | 578 | 2.408% |
| 3 | 19930 | 83.042% |

## Initiative

Pooled first activator: 52.12%; second activator: 42.02%; draws: 5.85%. First-activator win share among decisive outcomes: 55.36%.

## Activity and stamina

```json
{
  "fighters_observed": 1000,
  "attack_cards_per_fighter": 4.42,
  "landed_attacks_per_fighter": 2.81,
  "damage_per_fighter": 8.48,
  "reaction_cards_spent_per_fighter": 1.99,
  "successful_reactions_per_fighter": 0.65,
  "empty_draws_per_fighter": 0.0,
  "zero_stamina_activations_per_fighter": 0.005
}
```

## Fixed plan

Average fixed-plan win rate: 9.37%. Maximum single matchup fixed-plan win: 35.60%.

## Integrity note

The original project starter ZIP did not include a runnable production engine or its referenced JSON data folders. This report is from the reference simulator included in this package. The proposed balance corrections in the design spec have not been re-simulated.
