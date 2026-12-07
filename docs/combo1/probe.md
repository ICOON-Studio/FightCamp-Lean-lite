# COMBO1 probe: why so few strips change (LOOKAHEAD v LOOKAHEAD, 16 pairings x n=10; the twin decides on the same state with the rule off)

"a combo strip was legal" = some legal strip this turn holds a linked pair (LINK arms) or a feint next to a strike (BCAST). COUNT has no strip shape, so its "legal / played" columns are empty; read only its last column. "played one" = the share of those turns where the chosen strip holds one.

| fighter (COUNT) | commits | with 3+ strips to choose from | a combo strip was legal | played one, rule on | played one, rule off | strips changed |
|---|---:|---:|---:|---:|---:|---:|
| fighter_pressure_boxer | 608 | 97.7% | 0.0% | - | - | 5.3% |
| fighter_kickboxer | 626 | 99.2% | 0.0% | - | - | 5.0% |
| fighter_chain_wrestler | 794 | 98.6% | 0.0% | - | - | 1.3% |
| fighter_bjj_technician | 797 | 99.4% | 0.0% | - | - | 0.4% |
| fighter (LINK) | commits | with 3+ strips to choose from | a combo strip was legal | played one, rule on | played one, rule off | strips changed |
|---|---:|---:|---:|---:|---:|---:|
| fighter_pressure_boxer | 642 | 98.4% | 26.3% | 60.4% | 36.1% | 8.1% |
| fighter_kickboxer | 655 | 99.4% | 15.6% | 22.5% | 15.7% | 1.2% |
| fighter_chain_wrestler | 832 | 98.6% | 13.9% | 53.4% | 45.7% | 1.2% |
| fighter_bjj_technician | 828 | 99.0% | 26.4% | 66.7% | 54.8% | 4.6% |
| fighter (BCAST) | commits | with 3+ strips to choose from | a combo strip was legal | played one, rule on | played one, rule off | strips changed |
|---|---:|---:|---:|---:|---:|---:|
| fighter_pressure_boxer | 648 | 97.8% | 36.0% | 31.8% | 18.0% | 5.2% |
| fighter_kickboxer | 671 | 99.6% | 19.5% | 29.0% | 11.5% | 3.7% |
| fighter_chain_wrestler | 818 | 98.7% | 0.0% | - | - | 0.0% |
| fighter_bjj_technician | 834 | 99.2% | 0.0% | - | - | 0.0% |
| fighter (LINKB) | commits | with 3+ strips to choose from | a combo strip was legal | played one, rule on | played one, rule off | strips changed |
|---|---:|---:|---:|---:|---:|---:|
| fighter_pressure_boxer | 619 | 98.1% | 59.3% | 53.1% | 36.5% | 15.8% |
| fighter_kickboxer | 636 | 99.5% | 40.9% | 20.0% | 13.1% | 3.6% |
| fighter_chain_wrestler | 835 | 99.2% | 33.1% | 35.1% | 27.5% | 2.8% |
| fighter_bjj_technician | 828 | 98.8% | 38.8% | 59.5% | 49.2% | 6.0% |
