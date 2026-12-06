| measure | real band (windows p10-p90, events p25-p75) | realA | realB | wait_before | wait_after | move_before | move_after | realAev | realBev | before_ev | after_ev |
|---|---|---|---|---|---|---|---|---|---|---|---|
| trunk lean forward, waiting (deg, median of 2 s windows) | 3.1-16.7 | 11.0 / 7.0 | 11.8 / 7.6 | **-5.4 / 2.2** | 4.3 / 5.3 |  |  |  |  |  |  |
| trunk lean forward, moving (deg) | 0.1-18.7 | 15.4 / 7.5 | 18.2 / 2.1 |  |  | 0.7 / 1.2 | 9.3 / 5.4 |  |  |  |  |
| trunk lean range in 2 s (deg; LIVEGUARD3's measure, every window) | 7.3-19.6 | 18.5 / 14.7 | 10.7 / 13.7 | 13.6 / 11.0 | 11.3 / 9.8 | **6.5 / 7.6** | 12.4 / 10.1 |  |  |  |  |
| hip bounce in 2 s while moving (cm) | 7.8-16.2 | 12.3 / 14.1 | 11.1 / 10.6 |  |  | 8.7 / 8.2 | 10.2 / 8.2 |  |  |  |  |
| bounce rhythm while moving: hip low to hip low (s) | 0.3-0.7 | 0.5 / 0.3 | 0.5 / 0.7 |  |  | **0.8 / 0.8** | 0.7 / 0.3 |  |  |  |  |
| slip / roll: rear glove drop (cm) | 11.6-25.7 |  |  |  |  |  |  | 19.5 (n=11) | 23.5 (n=9) | **37.3** (n=4) | **10.5** (n=4) |
| slip / roll: rear glove down > 5 cm (s) | 0.1-0.4 |  |  |  |  |  |  | 0.3 (n=11) | 0.2 (n=9) | **1.3** (n=4) | 0.3 (n=4) |
| slip / roll: lead glove drop (cm) | 3.1-32.5 |  |  |  |  |  |  | 7.6 (n=11) | 19.0 (n=9) | **37.0** (n=4) | 8.5 (n=4) |
| slip / roll: lead glove down (s) | 0.0-0.4 |  |  |  |  |  |  | 0.1 (n=11) | 0.1 (n=9) | **1.2** (n=4) | 0.2 (n=4) |
| feint: rear glove drop (cm) | -0.8-11.4 |  |  |  |  |  |  | -0.2 (n=9) | 10.9 (n=6) | 9.9 (n=2) | 11.1 (n=2) |
| feint: rear glove down (s) | 0.0-0.3 |  |  |  |  |  |  | 0.0 (n=9) | 0.2 (n=6) | 0.3 (n=2) | **0.3** (n=2) |
| feint: lead glove drop (cm) | -0.5-11.4 |  |  |  |  |  |  | 3.9 (n=9) | 4.8 (n=6) | 8.1 (n=2) | 9.4 (n=2) |

LG4 RED lean_med (wait) ours -5.4 real 3.1-16.7  [wait_before]
LG4 RED lean_rng (all) ours 6.5 real 7.3-19.6  [move_before]
LG4 RED gap (move) ours 0.8 real 0.3-0.7  [move_before]
LG4 RED slip rear drop_cm ours 37.3 real 11.6-25.7  [before_ev]
LG4 RED slip rear drop_cm ours 10.5 real 11.6-25.7  [after_ev]
LG4 RED slip rear down_s ours 1.3 real 0.1-0.4  [before_ev]
LG4 RED slip lead drop_cm ours 37.0 real 3.1-32.5  [before_ev]
LG4 RED slip lead down_s ours 1.2 real 0.0-0.4  [before_ev]
LG4 RED feint rear down_s ours 0.3 real 0.0-0.3  [after_ev]
