# GUARDCOST1 screening table

The required pre-run screen was LIVE 1.9, G1, LOOKAHEAD v LOOKAHEAD, 50 Boxer–Kickboxer bouts with alternating seats. It crossed the 8% stop threshold; no full pairs, premium, grid, top-plan, or TEST 2.1 measurement was started. G0/G2 and all ten-gate rows are therefore not measured, not zero.

## One-rep trial: LIVE 1.9 G1

| measure | result | exact denominator |
|---|---:|---:|
| bouts | 50 | 50 bouts |
| finishes | 41 (82.0%) | 50 bouts |
| maximum activations | 24 | maximum across 50 bouts |
| Guard pools set | 115 (2.30/bout) | 50 bouts |
| Guard strike damage soaked | 163 (3.26/bout) | 50 bouts |
| G1 breath fees paid | 115 (2.30/bout) | 50 bouts |
| unfunded G1 fees | 0 | 50 bouts |
| Boxer E+S stuck turns | 45 (12.50%) | 360 Boxer activations |
| Kickboxer E+S stuck turns | 14 (3.98%) | 352 Kickboxer activations |
| Boxer zero-breath/no-attack turns | 82 (22.78%) | 360 Boxer activations |
| Kickboxer zero-breath/no-attack turns | 55 (15.63%) | 352 Kickboxer activations |

E+S is DEADTURN2's historical measure: EMPTY + SINGLE. Zero-breath/no-attack is reported separately: an own activation that starts at 0 stamina and has no legal attack. Both per-fighter measures are shown because the task's stop rule is per fighter. Boxer E+S is already over the 8% stop line; both fighters' zero-breath/no-attack shares are also over it. The observed finish share is above the 60% release ceiling, but this 50-bout screen is not the ten-gate result.

The trial log was read by eye. It shows `REACT` Guard, then `RX_BREATH` for 1, `GUARD_SET` for a pool of 3, and `GUARD_SOAK` for 1 point. Later in the same trace a fighter starts at 0 stamina with `AVAIL` class `no_attack`; this is the feedback loop the stop rule is meant to catch. The trial log and raw rows were removed after inspection; neither is kept in Git.

The trial runner's final `DONE` counter printed 0 because the one-rep path had not incremented its progress counter. The `ONEREP` line and the trace show the actual 50-bout sample; the progress counter was corrected afterward. The trial was not repeated.

## Ten-gate / full-instrument status

| ruleset | arm | pairs | premium | grid | selected top | ten KD20 gates | status |
|---|---|---:|---:|---:|---:|---|---|
| LIVE 1.9 | G0 | not run | not run | not run | not run | not computed | Halted before full lanes after LIVE G1 screen crossed 8% |
| LIVE 1.9 | G1 | 50 trial bouts only | not run | not run | not run | not computed | Screen stopped: Boxer E+S 12.50% |
| LIVE 1.9 | G2 | not run | not run | not run | not run | not computed | Halted before full lanes after LIVE G1 screen crossed 8% |
| TEST 2.1 | G0 | not run | not run | not run | not run | not computed | Halted before full lanes after LIVE G1 screen crossed 8% |
| TEST 2.1 | G1 | not run | not run | not run | not run | not computed | Halted before full lanes after LIVE G1 screen crossed 8% |
| TEST 2.1 | G2 | not run | not run | not run | not run | not computed | Halted before full lanes after LIVE G1 screen crossed 8% |

The 50-bout trial summary did not emit per-fighter Guard-turn shares or LOOKAHEAD Guard-best counts. A full pair instrument is required for those, the fighter movement comparison, the fixed-plan grid / always-Guard share, and the thinking premium. No value is inferred for an unrun lane.
