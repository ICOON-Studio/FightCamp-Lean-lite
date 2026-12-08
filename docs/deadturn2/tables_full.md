### The split (all turns of the LOOKAHEAD v LOOKAHEAD pairs; E+S = forced empty + single option)

| | EMPTY | NOATK | SINGLE | CHOICE1 | CHOICE2 | MULTI | EMPTY+SINGLE | + CHOICE1 (strict) | no attack (EMPTY+NOATK) | turns |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| d2_CTL | 1.8 | 11.9 | 8.4 | 7.8 | 27.4 | 42.8 | **10.2** | 18.0 | 13.6 | 89754 |
| d2_RC11 | 1.9 | 8.8 | 8.4 | 7.9 | 26.6 | 46.4 | **10.3** | 18.2 | 10.7 | 90071 |
| d2_T17-RC11 | 2.4 | 7.3 | 8.6 | 7.9 | 21.8 | 52.0 | **11.0** | 18.9 | 9.7 | 89311 |
| d2_T17-RC12 | 2.3 | 7.1 | 8.5 | 7.9 | 21.8 | 52.3 | **10.9** | 18.8 | 9.4 | 89420 |

### By fighter (E+S / no attack) and positioning

| arm | Boxer E+S / no attack | Kickboxer E+S / no attack | Wrestler E+S / no attack | BJJ E+S / no attack | range changes a bout | moves played a bout | swaps a bout (cards) |
|---|---:|---:|---:|---:|---:|---:|---:|
| d2_CTL | 7.4 / 19.4 | 7.0 / 24.8 | 14.7 / 6.7 | 10.1 / 7.0 | 8.61 | 5.09 | 0.00 (0.00) |
| d2_RC11 | 8.4 / 16.5 | 6.7 / 19.9 | 14.7 / 5.2 | 10.3 / 4.1 | 8.54 | 4.75 | 0.00 (0.00) |
| d2_T17-RC11 | 9.1 / 14.6 | 7.7 / 16.6 | 15.2 / 5.5 | 10.8 / 4.5 | 8.47 | 4.48 | 0.00 (0.00) |
| d2_T17-RC12 | 8.9 / 14.1 | 7.6 / 16.0 | 15.1 / 5.4 | 10.7 / 4.5 | 8.54 | 4.64 | 0.00 (0.00) |

### Balance

| arm | release gates | Boxer / Kickboxer / Wrestler / BJJ | beats all three | worst pairing | best fixed plan (worst deck) | L v GREEDY | old dead turns (0-1 attacks) |
|---|---:|---|---|---|---|---:|---:|
| d2_CTL | 9/9 | 47.5 / 52.5 / 51.2 / 48.8 | none | Kickboxer v BJJ 56.8 | (screen: no grid) | 80.3 | 57.2 |
| d2_RC11 | 10/10 | 46.9 / 51.4 / 51.7 / 50.0 | none | Wrestler v Kickboxer 55.8 | BODY/GUARD/rec4 Kickboxer 41.0 | 80.2 | 53.6 |
| d2_T17-RC11 | 10/10 | 48.9 / 50.2 / 51.6 / 49.3 | none | Kickboxer v BJJ 55.2 | BODY/COVER/rec4/READ Kickboxer 47.0 | 76.1 | 48.0 |
| d2_T17-RC12 | 10/10 | 48.8 / 50.0 / 51.7 / 49.5 | none | Wrestler v Kickboxer 55.8 | BODY/COVER/rec4/READ Kickboxer 42.0 | 77.4 | 47.7 |

### Reads and finishes

| arm | Read premium | reads a bout | answers after a Read a bout | answered (any) a bout | feints baited a bout | answer fit share | KO / TKO / SUB / decision | finishes |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| d2_CTL | 12.2 | 4.62 | 4.25 | 15.96 | 0.20 | 96.8 | 39.0 / 3.5 / 12.3 / 45.1 | 54.8 |
| d2_RC11 | 10.6 | 4.54 | 4.18 | 16.01 | 0.23 | 96.7 | 37.9 / 3.6 / 12.3 / 46.0 | 53.8 |
| d2_T17-RC11 | 11.7 | 4.28 | 4.02 | 16.27 | 0.16 | 97.8 | 37.4 / 3.6 / 12.3 / 46.5 | 53.3 |
| d2_T17-RC12 | 13.2 | 4.29 | 4.02 | 16.34 | 0.16 | 97.7 | 37.6 / 3.5 / 12.6 / 46.2 | 53.7 |

### Release gates side by side

| gate | d2_CTL | d2_RC11 | d2_T17-RC11 | d2_T17-RC12 |
|---|---|---|---|---|
| Round 3 reached 60-80% | PASS 68.5 | PASS 68.7 | PASS 68.3 | PASS 68.4 |
| KO+TKO+SUB 45-60% | PASS 54.8 | PASS 53.8 | PASS 53.3 | PASS 53.7 |
| Decision 38-52% | PASS 45.1 | PASS 46.0 | PASS 46.5 | PASS 46.2 |
| Draws <= 2% | PASS 0.1 | PASS 0.1 | PASS 0.2 | PASS 0.1 |
| First-activator decisive share <= 53% | PASS 51.1 | PASS 51.9 | PASS 51.6 | PASS 51.5 |
| Striker-first v grappler-first 47-53% | PASS strikers 50.0 | PASS strikers 48.3 | PASS strikers 49.1 | PASS strikers 48.8 |
| No pairing side > 60% | PASS Kickboxer v BJJ 56.8 | PASS Wrestler v Kickboxer 55.8 | PASS Kickboxer v BJJ 55.2 | PASS Wrestler v Kickboxer 55.8 |
| Fixed plan <= 60% (best plan, worst deck) | n/a not run | PASS Boxer SETUP/FIRST/rec4/READ 32.0; Kickboxer BODY/GUARD/rec4 41.0; Wrestler TD/COVER/rec4 34.0; BJJ SUB/GUARD/rec4 29.0 | PASS Boxer SETUP/FIRST/rec4/READ 36.0; Kickboxer BODY/COVER/rec4/READ 47.0; Wrestler TD/COVER/rec4 36.0; BJJ FEINT/FIRST/rec4/READ 13.0 | PASS Boxer SETUP/FIRST/rec4/READ 31.0; Kickboxer BODY/COVER/rec4/READ 42.0; Wrestler TD/COVER/rec4 40.0; BJJ METER/FIRST/rec4/READ 30.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 62.2 (premium 12.2) | PASS 60.6 (premium 10.6) | PASS 61.7 (premium 11.7) | PASS 63.2 (premium 13.2) |
| LOOKAHEAD v GREEDY >= 65% | PASS 80.3 | PASS 80.2 | PASS 76.1 | PASS 77.4 |
| Each fighter 45-55% | PASS Boxer 47.5, Kickboxer 52.5, Wrestler 51.2, BJJ 48.8 | PASS Boxer 46.9, Kickboxer 51.4, Wrestler 51.7, BJJ 50.0 | PASS Boxer 48.9, Kickboxer 50.2, Wrestler 51.6, BJJ 49.3 | PASS Boxer 48.8, Kickboxer 50.0, Wrestler 51.7, BJJ 49.5 |
| No fighter beats all three | PASS none | PASS none | PASS none | PASS none |
| Finish rate 25-60% | PASS 54.8 | PASS 53.8 | PASS 53.3 | PASS 53.7 |
| Most finishes in rounds 2-3 | PASS 82.0% of finishes | PASS 82.7% of finishes | PASS 79.6% of finishes | PASS 80.3% of finishes |
| First activator 47-53% (score) | PASS 51.1 | PASS 51.9 | PASS 51.6 | PASS 51.5 |
| oracle v NOREAD >= 65 | PASS 67.9 | PASS 69.1 | PASS 66.1 | PASS 67.1 |
| Read premium >= 8 | PASS 12.2 | PASS 10.6 | PASS 11.7 | PASS 13.2 |
| release gates passed | 9/9 | 10/10 | 10/10 | 10/10 |
| READCARD1 bar passed | 6/7 | 7/7 | 7/7 | 7/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| d2_CTL | ok 12.2 | ok 67.9 | X - | ok 47.5 / 52.5 / 51.2 / 48.8 | ok 50.0 | ok 0.1 | ok 54.8 | 6/7 | 9/9 | 80.3 | 68.5 | - | - | - |
| d2_RC11 | ok 10.6 | ok 69.1 | ok 41.0 | ok 46.9 / 51.4 / 51.7 / 50.0 | ok 48.3 | ok 0.1 | ok 53.8 | 7/7 | 10/10 | 80.2 | 68.7 | 10.0 | 2.0 | BODY/GUARD/rec4 Kickboxer 41.0 |
| d2_T17-RC11 | ok 11.7 | ok 66.1 | ok 47.0 | ok 48.9 / 50.2 / 51.6 / 49.3 | ok 49.1 | ok 0.2 | ok 53.3 | 7/7 | 10/10 | 76.1 | 68.3 | 9.0 | 2.0 | BODY/COVER/rec4/READ Kickboxer 47.0 |
| d2_T17-RC12 | ok 13.2 | ok 67.1 | ok 42.0 | ok 48.8 / 50.0 / 51.7 / 49.5 | ok 48.8 | ok 0.1 | ok 53.7 | 7/7 | 10/10 | 77.4 | 68.4 | 9.0 | 2.0 | BODY/COVER/rec4/READ Kickboxer 42.0 |

### Fighters (row v column)

- d2_CTL: Boxer [v Kickboxer 43.7, v Wrestler 48.2, v BJJ 48.2]; Kickboxer [v Boxer 56.3, v Wrestler 46.7, v BJJ 56.8]; Wrestler [v Boxer 51.8, v Kickboxer 53.3, v BJJ 49.8]; BJJ [v Boxer 51.8, v Kickboxer 43.2, v Wrestler 50.2]
- d2_RC11: Boxer [v Kickboxer 44.3, v Wrestler 48.8, v BJJ 44.6]; Kickboxer [v Boxer 55.8, v Wrestler 44.2, v BJJ 55.5]; Wrestler [v Boxer 51.2, v Kickboxer 55.8, v BJJ 49.8]; BJJ [v Boxer 55.4, v Kickboxer 44.5, v Wrestler 50.2]
- d2_T17-RC11: Boxer [v Kickboxer 49.0, v Wrestler 48.7, v BJJ 47.8]; Kickboxer [v Boxer 51.0, v Wrestler 44.8, v BJJ 55.2]; Wrestler [v Boxer 51.3, v Kickboxer 55.2, v BJJ 49.8]; BJJ [v Boxer 52.2, v Kickboxer 44.8, v Wrestler 50.2]
- d2_T17-RC12: Boxer [v Kickboxer 48.8, v Wrestler 49.0, v BJJ 47.5]; Kickboxer [v Boxer 51.2, v Wrestler 44.2, v BJJ 54.5]; Wrestler [v Boxer 51.0, v Kickboxer 55.8, v BJJ 49.8]; BJJ [v Boxer 52.5, v Kickboxer 45.5, v Wrestler 50.2]

#### d2_CTL: the split by group (pairs, LOOKAHEAD v LOOKAHEAD)
| | EMPTY | NOATK | SINGLE | CHOICE1 | CHOICE2 | MULTI | EMPTY+SINGLE | + CHOICE1 (strict) | no attack (EMPTY+NOATK) | turns |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| f BJJ | 1.8 | 5.3 | 8.4 | 8.0 | 22.6 | 54.1 | **10.1** | 18.1 | 7.0 | 24197 |
| f Wrestler | 1.3 | 5.4 | 13.4 | 12.1 | 17.1 | 50.6 | **14.7** | 26.9 | 6.7 | 26134 |
| f Kickboxer | 1.9 | 22.8 | 5.1 | 5.0 | 35.9 | 29.3 | **7.0** | 12.0 | 24.8 | 21206 |
| f Boxer | 2.3 | 17.2 | 5.1 | 4.5 | 38.5 | 32.4 | **7.4** | 11.9 | 19.4 | 18217 |
| o BJJ | 0.0 | 11.1 | 15.0 | 13.7 | 23.1 | 37.1 | **15.0** | 28.7 | 11.1 | 24050 |
| o Wrestler | 1.8 | 6.1 | 6.8 | 6.4 | 38.0 | 41.0 | **8.6** | 15.0 | 7.8 | 26291 |
| o Kickboxer | 4.7 | 15.4 | 6.0 | 5.3 | 20.9 | 47.7 | **10.7** | 16.0 | 20.1 | 21237 |
| o Boxer | 0.7 | 17.2 | 4.9 | 4.7 | 25.2 | 47.3 | **5.6** | 10.3 | 17.9 | 18176 |
| place CLINCH | 0.2 | 20.0 | 0.1 | 14.8 | 25.1 | 39.9 | **0.2** | 15.0 | 20.2 | 1815 |
| place GROUND | 2.1 | 5.6 | 20.9 | 13.8 | 30.9 | 26.7 | **23.0** | 36.8 | 7.7 | 35501 |
| place KNOCKDOWN | 1.3 | 98.7 | 0.0 | 0.0 | 0.0 | 0.0 | **1.3** | 1.3 | 100.0 | 741 |
| place STANDING_CLOSE | 0.2 | 13.0 | 0.0 | 4.3 | 25.8 | 56.6 | **0.3** | 4.6 | 13.2 | 16909 |
| place STANDING_LONG | 2.9 | 75.6 | 0.0 | 0.5 | 21.0 | 0.0 | **2.9** | 3.4 | 78.5 | 3346 |
| place STANDING_MID | 2.2 | 9.0 | 0.5 | 3.3 | 25.6 | 59.3 | **2.7** | 6.0 | 11.3 | 31442 |
| round 1 | 0.1 | 10.7 | 2.9 | 5.3 | 32.3 | 48.8 | **3.0** | 8.2 | 10.8 | 37329 |
| round 2 | 2.0 | 13.7 | 11.0 | 9.2 | 26.4 | 37.6 | **13.0** | 22.3 | 15.7 | 30820 |
| round 3 | 4.4 | 11.3 | 14.2 | 10.0 | 20.1 | 39.9 | **18.6** | 28.6 | 15.8 | 21605 |
| seat 0 | 1.8 | 12.0 | 8.1 | 7.6 | 27.5 | 43.0 | **9.9** | 17.5 | 13.7 | 44876 |
| seat 1 | 1.8 | 11.8 | 8.7 | 7.9 | 27.2 | 42.6 | **10.5** | 18.4 | 13.6 | 44878 |
| fplace bjj_technician CLINCH | 0.0 | 0.4 | 0.0 | 29.4 | 20.1 | 50.1 | **0.0** | 29.4 | 0.4 | 497 |
| fplace bjj_technician GROUND | 2.2 | 2.1 | 15.7 | 8.7 | 19.8 | 51.5 | **18.0** | 26.7 | 4.3 | 12436 |
| fplace bjj_technician KNOCKDOWN | 0.6 | 99.4 | 0.0 | 0.0 | 0.0 | 0.0 | **0.6** | 0.6 | 100.0 | 168 |
| fplace bjj_technician STANDING_CLOSE | 0.6 | 1.2 | 0.1 | 5.1 | 12.9 | 80.1 | **0.7** | 5.8 | 1.8 | 3278 |
| fplace bjj_technician STANDING_LONG | 1.0 | 99.0 | 0.0 | 0.0 | 0.0 | 0.0 | **1.0** | 1.0 | 100.0 | 723 |
| fplace bjj_technician STANDING_MID | 1.7 | 1.3 | 0.9 | 7.5 | 35.0 | 53.6 | **2.6** | 10.1 | 3.0 | 7095 |
| fplace chain_wrestler CLINCH | 0.0 | 0.7 | 0.2 | 12.8 | 22.4 | 63.8 | **0.2** | 13.0 | 0.7 | 553 |
| fplace chain_wrestler GROUND | 1.5 | 4.6 | 28.7 | 18.7 | 21.0 | 25.6 | **30.1** | 48.8 | 6.1 | 11991 |
| fplace chain_wrestler KNOCKDOWN | 1.2 | 98.8 | 0.0 | 0.0 | 0.0 | 0.0 | **1.2** | 1.2 | 100.0 | 171 |
| fplace chain_wrestler STANDING_CLOSE | 0.2 | 1.2 | 0.1 | 7.3 | 13.1 | 78.2 | **0.2** | 7.5 | 1.3 | 5306 |
| fplace chain_wrestler STANDING_LONG | 0.7 | 99.3 | 0.0 | 0.0 | 0.0 | 0.0 | **0.7** | 0.7 | 100.0 | 459 |
| fplace chain_wrestler STANDING_MID | 2.0 | 2.3 | 0.9 | 6.1 | 14.9 | 73.8 | **2.9** | 9.0 | 4.3 | 7654 |
| fplace kickboxer CLINCH | 0.0 | 64.3 | 0.0 | 6.3 | 24.8 | 4.8 | **0.0** | 6.3 | 64.3 | 400 |
| fplace kickboxer GROUND | 2.7 | 9.8 | 19.1 | 14.6 | 53.8 | 0.0 | **21.8** | 36.4 | 12.5 | 5658 |
| fplace kickboxer KNOCKDOWN | 0.5 | 99.5 | 0.0 | 0.0 | 0.0 | 0.0 | **0.5** | 0.5 | 100.0 | 186 |
| fplace kickboxer STANDING_CLOSE | 0.2 | 32.0 | 0.0 | 3.1 | 40.1 | 24.5 | **0.2** | 3.3 | 32.2 | 5055 |
| fplace kickboxer STANDING_LONG | 5.8 | 63.8 | 0.0 | 1.0 | 29.4 | 0.0 | **5.8** | 6.8 | 69.6 | 1334 |
| fplace kickboxer STANDING_MID | 2.0 | 16.0 | 0.1 | 0.3 | 23.9 | 57.7 | **2.1** | 2.3 | 18.0 | 8573 |
| fplace pressure_boxer CLINCH | 0.8 | 27.4 | 0.0 | 7.1 | 36.4 | 28.2 | **0.8** | 7.9 | 28.2 | 365 |
| fplace pressure_boxer GROUND | 2.6 | 11.7 | 17.2 | 13.8 | 54.7 | 0.0 | **19.8** | 33.5 | 14.3 | 5416 |
| fplace pressure_boxer KNOCKDOWN | 2.8 | 97.2 | 0.0 | 0.0 | 0.0 | 0.0 | **2.8** | 2.8 | 100.0 | 216 |
| fplace pressure_boxer STANDING_CLOSE | 0.0 | 14.5 | 0.0 | 0.7 | 37.2 | 47.6 | **0.0** | 0.7 | 14.5 | 3270 |
| fplace pressure_boxer STANDING_LONG | 1.1 | 61.0 | 0.0 | 0.5 | 37.5 | 0.0 | **1.1** | 1.6 | 62.0 | 830 |
| fplace pressure_boxer STANDING_MID | 3.2 | 14.8 | 0.0 | 0.3 | 29.4 | 52.4 | **3.2** | 3.5 | 18.0 | 8120 |

Why hand cards could not be played (fighter|card|reason, count of turns): chain_wrestler|side_control_advance|position 18192; chain_wrestler|ground_pound|position 17383; chain_wrestler|half_guard_pass|position 16616; chain_wrestler|bodylock_throw|position 16344; bjj_technician|rear_naked_choke|position 15768; bjj_technician|take_the_back|position 14796; bjj_technician|triangle_choke|position 13797; bjj_technician|armbar|position 13568; bjj_technician|close_guard|position 12862; bjj_technician|guard_pass|position 12283; kickboxer|pressure_burst|momentum 8813; chain_wrestler|double_leg|position 8365; bjj_technician|clinch_entry|position 8041; chain_wrestler|clinch_entry|position 7512; chain_wrestler|guard_pass|position 7394; pressure_boxer|pressure_burst|momentum 6614; bjj_technician|hip_escape|position 6518; bjj_technician|pull_guard|position 6221; chain_wrestler|chain_drive|momentum 5849; bjj_technician|scissor_sweep|position 5795; chain_wrestler|single_leg|position 5355; kickboxer|teep|position 4481; pressure_boxer|teep|position 4276; bjj_technician|single_leg|position 4230

Useful non-attacks counted (fighter|card|reason): chain_wrestler|study_him|read 12330; kickboxer|study_him|read 12242; bjj_technician|study_him|read 11772; pressure_boxer|study_him|read 10979; pressure_boxer|shoulder_feint|feint 8013; kickboxer|close_distance|range 7698; bjj_technician|hip_escape_basic|position 7476; chain_wrestler|close_distance|range 7123; pressure_boxer|close_distance|range 7030; bjj_technician|close_distance|range 6663; kickboxer|focus|focus 6513; kickboxer|shoulder_feint|feint 6127; chain_wrestler|step_back|range 5828; kickboxer|step_back|range 5414; pressure_boxer|focus|focus 5372; pressure_boxer|reset_distance|range 5158; kickboxer|reset_distance|range 5027; bjj_technician|technical_standup_basic|range 4591; kickboxer|step_in|range 4257; kickboxer|recover_breath|breath 3936; chain_wrestler|recover_breath|breath 3850; bjj_technician|step_back|range 3726; bjj_technician|recover_breath|breath 3650; pressure_boxer|step_back|range 3625

Hand at the turn start by bucket (hand / draw pile / discard / legal basics): MULTI 8.2/10.2/4.8/2.7; CHOICE2 8.1/9.7/5.1/3.0; NOATK 8.2/8.6/5.9/2.0; EMPTY 9.0/7.9/6.1/1.0; CHOICE1 8.8/8.7/5.8/2.2; SINGLE 8.9/7.9/6.4/2.0

Passes: forced 1589, voluntary 3379 of 89754 turns.

The same split on the premium rows by bot: LOOKAHEAD E+S 9.1 no attack 13.2; LOOKAHEAD_NOREAD E+S 2.4 no attack 15.3; LOOKAHEAD_ORACLE E+S 2.2 no attack 14.6; GREEDY E+S 3.2 no attack 23.3

#### d2_RC11: the split by group (pairs, LOOKAHEAD v LOOKAHEAD)
| | EMPTY | NOATK | SINGLE | CHOICE1 | CHOICE2 | MULTI | EMPTY+SINGLE | + CHOICE1 (strict) | no attack (EMPTY+NOATK) | turns |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| f BJJ | 1.7 | 2.3 | 8.6 | 8.5 | 24.9 | 53.9 | **10.3** | 18.8 | 4.1 | 24236 |
| f Wrestler | 1.4 | 3.8 | 13.4 | 12.3 | 18.3 | 50.9 | **14.7** | 27.0 | 5.2 | 26089 |
| f Kickboxer | 2.0 | 17.9 | 4.7 | 4.7 | 32.0 | 38.8 | **6.7** | 11.3 | 19.9 | 21356 |
| f Boxer | 2.8 | 13.7 | 5.6 | 4.5 | 34.4 | 39.0 | **8.4** | 12.9 | 16.5 | 18390 |
| o BJJ | 0.0 | 8.9 | 14.8 | 13.6 | 21.2 | 41.5 | **14.8** | 28.4 | 8.9 | 24078 |
| o Wrestler | 1.9 | 4.9 | 7.0 | 6.4 | 35.9 | 43.9 | **8.9** | 15.4 | 6.8 | 26263 |
| o Kickboxer | 5.0 | 11.5 | 5.8 | 5.9 | 21.4 | 50.5 | **10.7** | 16.7 | 16.4 | 21398 |
| o Boxer | 0.8 | 10.9 | 5.2 | 4.7 | 26.4 | 51.9 | **6.0** | 10.7 | 11.8 | 18332 |
| place CLINCH | 0.1 | 20.5 | 0.0 | 15.1 | 25.6 | 38.8 | **0.1** | 15.2 | 20.6 | 1847 |
| place GROUND | 2.2 | 5.7 | 21.0 | 13.9 | 30.5 | 26.7 | **23.2** | 37.1 | 7.9 | 35403 |
| place KNOCKDOWN | 2.3 | 97.7 | 0.0 | 0.0 | 0.0 | 0.0 | **2.3** | 2.3 | 100.0 | 724 |
| place STANDING_CLOSE | 0.3 | 7.0 | 0.1 | 3.9 | 18.9 | 69.8 | **0.4** | 4.3 | 7.3 | 16544 |
| place STANDING_LONG | 2.8 | 23.7 | 0.0 | 2.5 | 47.2 | 23.7 | **2.8** | 5.4 | 26.5 | 3621 |
| place STANDING_MID | 2.4 | 8.7 | 0.4 | 3.6 | 24.6 | 60.2 | **2.9** | 6.5 | 11.1 | 31932 |
| round 1 | 0.1 | 7.1 | 2.9 | 5.5 | 30.9 | 53.6 | **3.0** | 8.4 | 7.1 | 37393 |
| round 2 | 2.3 | 10.2 | 11.2 | 9.3 | 26.2 | 40.8 | **13.5** | 22.9 | 12.5 | 30892 |
| round 3 | 4.5 | 9.7 | 13.9 | 10.0 | 19.8 | 42.2 | **18.4** | 28.4 | 14.2 | 21786 |
| seat 0 | 1.9 | 8.8 | 8.2 | 7.8 | 26.7 | 46.5 | **10.2** | 18.0 | 10.8 | 45051 |
| seat 1 | 1.9 | 8.7 | 8.6 | 7.9 | 26.5 | 46.4 | **10.5** | 18.4 | 10.6 | 45020 |
| fplace bjj_technician CLINCH | 0.2 | 0.0 | 0.0 | 29.9 | 20.7 | 49.2 | **0.2** | 30.1 | 0.2 | 508 |
| fplace bjj_technician GROUND | 2.2 | 2.1 | 16.2 | 8.7 | 19.7 | 51.2 | **18.4** | 27.0 | 4.3 | 12426 |
| fplace bjj_technician KNOCKDOWN | 0.6 | 99.4 | 0.0 | 0.0 | 0.0 | 0.0 | **0.6** | 0.6 | 100.0 | 154 |
| fplace bjj_technician STANDING_CLOSE | 0.5 | 1.4 | 0.1 | 5.4 | 12.5 | 80.1 | **0.6** | 6.0 | 1.9 | 3254 |
| fplace bjj_technician STANDING_LONG | 0.8 | 3.5 | 0.0 | 9.7 | 86.1 | 0.0 | **0.8** | 10.5 | 4.3 | 631 |
| fplace bjj_technician STANDING_MID | 1.8 | 1.1 | 0.8 | 8.3 | 34.9 | 53.1 | **2.6** | 10.9 | 2.9 | 7263 |
| fplace chain_wrestler CLINCH | 0.0 | 1.5 | 0.0 | 14.7 | 19.7 | 64.1 | **0.0** | 14.7 | 1.5 | 537 |
| fplace chain_wrestler GROUND | 1.5 | 4.7 | 28.5 | 18.5 | 21.1 | 25.8 | **30.0** | 48.4 | 6.2 | 11971 |
| fplace chain_wrestler KNOCKDOWN | 2.4 | 97.6 | 0.0 | 0.0 | 0.0 | 0.0 | **2.4** | 2.4 | 100.0 | 170 |
| fplace chain_wrestler STANDING_CLOSE | 0.2 | 1.3 | 0.2 | 7.6 | 12.7 | 78.0 | **0.4** | 8.0 | 1.5 | 5238 |
| fplace chain_wrestler STANDING_LONG | 0.8 | 10.9 | 0.0 | 3.5 | 71.1 | 13.6 | **0.8** | 4.3 | 11.8 | 485 |
| fplace chain_wrestler STANDING_MID | 2.1 | 1.9 | 0.9 | 6.4 | 14.9 | 74.0 | **2.9** | 9.3 | 3.9 | 7688 |
| fplace kickboxer CLINCH | 0.0 | 60.8 | 0.0 | 7.5 | 27.2 | 4.4 | **0.0** | 7.5 | 60.8 | 452 |
| fplace kickboxer GROUND | 2.3 | 10.5 | 18.0 | 15.3 | 53.9 | 0.0 | **20.4** | 35.7 | 12.8 | 5535 |
| fplace kickboxer KNOCKDOWN | 3.9 | 96.1 | 0.0 | 0.0 | 0.0 | 0.0 | **3.9** | 3.9 | 100.0 | 205 |
| fplace kickboxer STANDING_CLOSE | 0.5 | 15.8 | 0.0 | 1.3 | 24.6 | 57.9 | **0.5** | 1.7 | 16.3 | 5171 |
| fplace kickboxer STANDING_LONG | 5.3 | 32.4 | 0.0 | 0.7 | 27.2 | 34.5 | **5.3** | 6.0 | 37.7 | 1579 |
| fplace kickboxer STANDING_MID | 2.2 | 17.1 | 0.0 | 0.5 | 24.1 | 56.2 | **2.2** | 2.6 | 19.3 | 8414 |
| fplace pressure_boxer CLINCH | 0.3 | 27.1 | 0.0 | 3.7 | 39.4 | 29.4 | **0.3** | 4.0 | 27.4 | 350 |
| fplace pressure_boxer GROUND | 3.4 | 11.5 | 18.7 | 14.2 | 52.2 | 0.0 | **22.1** | 36.3 | 14.9 | 5471 |
| fplace pressure_boxer KNOCKDOWN | 2.1 | 97.9 | 0.0 | 0.0 | 0.0 | 0.0 | **2.1** | 2.1 | 100.0 | 195 |
| fplace pressure_boxer STANDING_CLOSE | 0.0 | 7.7 | 0.0 | 0.3 | 27.4 | 64.5 | **0.0** | 0.3 | 7.7 | 2881 |
| fplace pressure_boxer STANDING_LONG | 1.1 | 29.3 | 0.0 | 0.3 | 42.4 | 26.9 | **1.1** | 1.4 | 30.3 | 926 |
| fplace pressure_boxer STANDING_MID | 3.7 | 12.9 | 0.0 | 0.3 | 25.1 | 58.0 | **3.7** | 4.0 | 16.6 | 8567 |

Why hand cards could not be played (fighter|card|reason, count of turns): chain_wrestler|side_control_advance|position 18161; chain_wrestler|ground_pound|position 17276; chain_wrestler|half_guard_pass|position 16551; chain_wrestler|bodylock_throw|position 16272; bjj_technician|rear_naked_choke|position 15808; bjj_technician|take_the_back|position 14757; bjj_technician|triangle_choke|position 13841; bjj_technician|armbar|position 13633; bjj_technician|close_guard|position 12928; bjj_technician|guard_pass|position 12341; kickboxer|pressure_burst|momentum 8878; chain_wrestler|double_leg|position 8220; bjj_technician|clinch_entry|position 8028; chain_wrestler|guard_pass|position 7401; chain_wrestler|clinch_entry|position 7399; pressure_boxer|pressure_burst|momentum 6553; bjj_technician|hip_escape|position 6504; bjj_technician|pull_guard|position 6229; chain_wrestler|chain_drive|momentum 5833; bjj_technician|scissor_sweep|position 5781; chain_wrestler|single_leg|position 5375; kickboxer|teep|position 4239; bjj_technician|single_leg|position 4186; pressure_boxer|teep|position 4154

Useful non-attacks counted (fighter|card|reason): kickboxer|study_him|read 12473; chain_wrestler|study_him|read 12071; bjj_technician|study_him|read 11418; pressure_boxer|study_him|read 10743; pressure_boxer|shoulder_feint|feint 7971; kickboxer|close_distance|range 7575; bjj_technician|hip_escape_basic|position 7432; pressure_boxer|close_distance|range 7352; chain_wrestler|close_distance|range 7204; bjj_technician|close_distance|range 6841; kickboxer|focus|focus 6656; kickboxer|shoulder_feint|feint 6224; chain_wrestler|step_back|range 5732; kickboxer|step_back|range 5554; pressure_boxer|focus|focus 5361; pressure_boxer|reset_distance|range 5003; kickboxer|reset_distance|range 4964; bjj_technician|technical_standup_basic|range 4575; kickboxer|step_in|range 4302; chain_wrestler|recover_breath|breath 3803; kickboxer|recover_breath|breath 3765; bjj_technician|step_back|range 3708; bjj_technician|recover_breath|breath 3665; pressure_boxer|step_back|range 3221

Hand at the turn start by bucket (hand / draw pile / discard / legal basics): MULTI 8.2/10.1/4.8/2.7; CHOICE2 8.1/9.6/5.1/3.1; NOATK 8.2/8.3/6.1/1.9; EMPTY 8.9/7.7/6.3/1.0; CHOICE1 8.8/8.7/5.9/2.3; SINGLE 8.9/7.9/6.5/2.0

Passes: forced 1722, voluntary 3508 of 90071 turns.

The same split on the premium rows by bot: LOOKAHEAD E+S 9.1 no attack 9.9; LOOKAHEAD_NOREAD E+S 2.3 no attack 11.8; LOOKAHEAD_ORACLE E+S 2.1 no attack 11.1; GREEDY E+S 3.3 no attack 20.4

#### d2_T17-RC11: the split by group (pairs, LOOKAHEAD v LOOKAHEAD)
| | EMPTY | NOATK | SINGLE | CHOICE1 | CHOICE2 | MULTI | EMPTY+SINGLE | + CHOICE1 (strict) | no attack (EMPTY+NOATK) | turns |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| f BJJ | 2.1 | 2.4 | 8.6 | 8.6 | 24.4 | 53.9 | **10.8** | 19.3 | 4.5 | 24156 |
| f Wrestler | 1.6 | 3.9 | 13.6 | 12.2 | 18.3 | 50.4 | **15.2** | 27.4 | 5.5 | 25920 |
| f Kickboxer | 2.7 | 13.9 | 5.0 | 4.6 | 20.8 | 53.0 | **7.7** | 12.3 | 16.6 | 21654 |
| f Boxer | 3.6 | 11.1 | 5.5 | 4.8 | 24.7 | 50.4 | **9.1** | 13.9 | 14.6 | 17581 |
| o BJJ | 0.0 | 7.5 | 14.8 | 13.6 | 18.2 | 45.8 | **14.9** | 28.5 | 7.6 | 23992 |
| o Wrestler | 2.0 | 3.8 | 7.1 | 6.5 | 32.5 | 48.1 | **9.1** | 15.6 | 5.8 | 26125 |
| o Kickboxer | 6.7 | 10.8 | 5.9 | 5.7 | 14.2 | 56.6 | **12.5** | 18.3 | 17.5 | 21712 |
| o Boxer | 1.0 | 7.9 | 5.5 | 4.9 | 20.1 | 60.6 | **6.5** | 11.4 | 8.9 | 17482 |
| place CLINCH | 0.2 | 19.3 | 0.1 | 13.9 | 26.3 | 40.2 | **0.3** | 14.2 | 19.6 | 1861 |
| place GROUND | 2.2 | 5.8 | 21.1 | 14.1 | 30.2 | 26.6 | **23.4** | 37.5 | 8.0 | 35190 |
| place KNOCKDOWN | 1.7 | 98.3 | 0.0 | 0.0 | 0.0 | 0.0 | **1.7** | 1.7 | 100.0 | 725 |
| place STANDING_CLOSE | 0.9 | 3.5 | 0.1 | 3.8 | 13.9 | 77.6 | **1.1** | 4.9 | 4.4 | 16660 |
| place STANDING_LONG | 4.4 | 18.6 | 0.0 | 2.4 | 40.8 | 33.9 | **4.4** | 6.7 | 22.9 | 3601 |
| place STANDING_MID | 3.3 | 7.0 | 0.6 | 3.6 | 14.6 | 70.9 | **3.9** | 7.5 | 10.2 | 31274 |
| round 1 | 0.1 | 5.4 | 2.9 | 5.5 | 25.6 | 60.5 | **3.0** | 8.5 | 5.5 | 37116 |
| round 2 | 3.0 | 8.5 | 11.3 | 9.5 | 20.9 | 46.7 | **14.3** | 23.9 | 11.5 | 30360 |
| round 3 | 5.6 | 9.0 | 14.4 | 9.7 | 16.6 | 44.7 | **19.9** | 29.7 | 14.5 | 21835 |
| seat 0 | 2.4 | 7.2 | 8.5 | 7.7 | 21.9 | 52.3 | **10.9** | 18.6 | 9.5 | 44674 |
| seat 1 | 2.4 | 7.5 | 8.6 | 8.1 | 21.7 | 51.7 | **11.1** | 19.2 | 9.9 | 44637 |
| fplace bjj_technician CLINCH | 0.2 | 0.6 | 0.0 | 28.0 | 21.7 | 49.5 | **0.2** | 28.2 | 0.8 | 521 |
| fplace bjj_technician GROUND | 2.4 | 2.1 | 16.0 | 8.7 | 19.7 | 51.1 | **18.4** | 27.1 | 4.5 | 12374 |
| fplace bjj_technician KNOCKDOWN | 2.0 | 98.0 | 0.0 | 0.0 | 0.0 | 0.0 | **2.0** | 2.0 | 100.0 | 147 |
| fplace bjj_technician STANDING_CLOSE | 0.8 | 1.7 | 0.2 | 5.5 | 12.1 | 79.6 | **1.1** | 6.6 | 2.5 | 3307 |
| fplace bjj_technician STANDING_LONG | 2.5 | 4.0 | 0.0 | 8.5 | 85.0 | 0.0 | **2.5** | 11.0 | 6.5 | 600 |
| fplace bjj_technician STANDING_MID | 2.4 | 1.3 | 1.3 | 8.6 | 33.6 | 52.8 | **3.8** | 12.3 | 3.7 | 7207 |
| fplace chain_wrestler CLINCH | 0.2 | 1.1 | 0.2 | 11.4 | 21.7 | 65.4 | **0.4** | 11.8 | 1.3 | 544 |
| fplace chain_wrestler GROUND | 1.5 | 4.8 | 28.8 | 18.5 | 21.0 | 25.4 | **30.2** | 48.8 | 6.3 | 11919 |
| fplace chain_wrestler KNOCKDOWN | 0.6 | 99.4 | 0.0 | 0.0 | 0.0 | 0.0 | **0.6** | 0.6 | 100.0 | 166 |
| fplace chain_wrestler STANDING_CLOSE | 0.3 | 1.1 | 0.1 | 7.9 | 12.7 | 77.9 | **0.4** | 8.3 | 1.4 | 5199 |
| fplace chain_wrestler STANDING_LONG | 0.6 | 9.0 | 0.0 | 4.7 | 73.8 | 11.9 | **0.6** | 5.3 | 9.6 | 469 |
| fplace chain_wrestler STANDING_MID | 2.8 | 2.2 | 1.2 | 6.1 | 14.5 | 73.2 | **3.9** | 10.0 | 5.0 | 7623 |
| fplace kickboxer CLINCH | 0.2 | 59.8 | 0.0 | 8.5 | 27.0 | 4.5 | **0.2** | 8.8 | 60.0 | 445 |
| fplace kickboxer GROUND | 2.1 | 10.4 | 19.2 | 15.9 | 52.4 | 0.0 | **21.2** | 37.2 | 12.5 | 5559 |
| fplace kickboxer KNOCKDOWN | 0.9 | 99.1 | 0.0 | 0.0 | 0.0 | 0.0 | **0.9** | 0.9 | 100.0 | 214 |
| fplace kickboxer STANDING_CLOSE | 2.0 | 5.1 | 0.2 | 0.7 | 11.1 | 80.9 | **2.1** | 2.9 | 7.1 | 5505 |
| fplace kickboxer STANDING_LONG | 7.9 | 33.1 | 0.0 | 0.4 | 24.0 | 34.6 | **7.9** | 8.3 | 41.0 | 1597 |
| fplace kickboxer STANDING_MID | 2.8 | 13.7 | 0.0 | 0.3 | 5.8 | 77.4 | **2.8** | 3.1 | 16.5 | 8334 |
| fplace pressure_boxer CLINCH | 0.3 | 24.2 | 0.0 | 3.7 | 39.3 | 32.5 | **0.3** | 4.0 | 24.5 | 351 |
| fplace pressure_boxer GROUND | 3.8 | 11.7 | 18.1 | 14.8 | 51.6 | 0.0 | **21.9** | 36.7 | 15.5 | 5338 |
| fplace pressure_boxer KNOCKDOWN | 3.0 | 97.0 | 0.0 | 0.0 | 0.0 | 0.0 | **3.0** | 3.0 | 100.0 | 198 |
| fplace pressure_boxer STANDING_CLOSE | 0.1 | 7.0 | 0.0 | 0.3 | 24.8 | 67.8 | **0.1** | 0.4 | 7.1 | 2649 |
| fplace pressure_boxer STANDING_LONG | 1.4 | 8.0 | 0.0 | 0.6 | 24.6 | 65.3 | **1.4** | 2.0 | 9.4 | 935 |
| fplace pressure_boxer STANDING_MID | 5.0 | 9.6 | 0.0 | 0.3 | 6.9 | 78.2 | **5.0** | 5.3 | 14.6 | 8110 |

Why hand cards could not be played (fighter|card|reason, count of turns): chain_wrestler|side_control_advance|position 17959; chain_wrestler|ground_pound|position 17119; chain_wrestler|half_guard_pass|position 16427; chain_wrestler|bodylock_throw|position 16148; bjj_technician|rear_naked_choke|position 15712; bjj_technician|take_the_back|position 14784; bjj_technician|triangle_choke|position 13784; bjj_technician|armbar|position 13586; bjj_technician|close_guard|position 12796; bjj_technician|guard_pass|position 12257; kickboxer|pressure_burst|momentum 8949; chain_wrestler|double_leg|position 8195; bjj_technician|clinch_entry|position 7968; chain_wrestler|clinch_entry|position 7369; chain_wrestler|guard_pass|position 7307; bjj_technician|hip_escape|position 6491; bjj_technician|pull_guard|position 6244; pressure_boxer|pressure_burst|momentum 6030; chain_wrestler|chain_drive|momentum 5763; bjj_technician|scissor_sweep|position 5752; chain_wrestler|single_leg|position 5395; kickboxer|teep|position 4451; pressure_boxer|teep|position 4257; bjj_technician|single_leg|position 4165

Useful non-attacks counted (fighter|card|reason): kickboxer|study_him|read 12554; chain_wrestler|study_him|read 11896; bjj_technician|study_him|read 11397; pressure_boxer|study_him|read 10651; bjj_technician|hip_escape_basic|position 7412; pressure_boxer|shoulder_feint|feint 7409; kickboxer|close_distance|range 7367; kickboxer|shoulder_feint|feint 7072; chain_wrestler|close_distance|range 7025; pressure_boxer|close_distance|range 6691; bjj_technician|close_distance|range 6656; kickboxer|focus|focus 6344; chain_wrestler|step_back|range 5676; kickboxer|step_back|range 5595; pressure_boxer|focus|focus 4896; kickboxer|reset_distance|range 4678; bjj_technician|technical_standup_basic|range 4571; chain_wrestler|recover_breath|breath 3791; kickboxer|recover_breath|breath 3757; bjj_technician|step_back|range 3744; pressure_boxer|reset_distance|range 3690; bjj_technician|recover_breath|breath 3683; kickboxer|step_in|range 3646; kickboxer|hip_escape_basic|position 3070

Hand at the turn start by bucket (hand / draw pile / discard / legal basics): MULTI 8.2/10.1/4.8/3.0; NOATK 8.4/8.3/6.0/1.8; CHOICE2 8.3/9.7/5.0/3.3; EMPTY 9.0/7.6/6.4/1.0; CHOICE1 8.8/8.7/5.9/2.3; SINGLE 9.0/8.0/6.4/2.0

Passes: forced 2139, voluntary 3447 of 89311 turns.

The same split on the premium rows by bot: LOOKAHEAD E+S 10.2 no attack 9.9; LOOKAHEAD_NOREAD E+S 3.0 no attack 11.8; LOOKAHEAD_ORACLE E+S 2.2 no attack 10.9; GREEDY E+S 3.3 no attack 20.0

#### d2_T17-RC12: the split by group (pairs, LOOKAHEAD v LOOKAHEAD)
| | EMPTY | NOATK | SINGLE | CHOICE1 | CHOICE2 | MULTI | EMPTY+SINGLE | + CHOICE1 (strict) | no attack (EMPTY+NOATK) | turns |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| f BJJ | 2.1 | 2.3 | 8.5 | 8.5 | 24.4 | 54.1 | **10.7** | 19.2 | 4.5 | 24111 |
| f Wrestler | 1.5 | 3.8 | 13.6 | 12.4 | 18.3 | 50.4 | **15.1** | 27.5 | 5.4 | 25944 |
| f Kickboxer | 2.6 | 13.4 | 5.0 | 4.7 | 20.9 | 53.5 | **7.6** | 12.3 | 16.0 | 21670 |
| f Boxer | 3.4 | 10.7 | 5.5 | 4.6 | 24.6 | 51.2 | **8.9** | 13.5 | 14.1 | 17695 |
| o BJJ | 0.0 | 7.5 | 14.9 | 13.6 | 18.0 | 45.9 | **15.0** | 28.6 | 7.6 | 23952 |
| o Wrestler | 2.0 | 3.6 | 7.1 | 6.5 | 32.7 | 48.2 | **9.0** | 15.5 | 5.5 | 26136 |
| o Kickboxer | 6.4 | 10.3 | 5.8 | 5.7 | 14.3 | 57.5 | **12.2** | 17.9 | 16.7 | 21740 |
| o Boxer | 1.0 | 7.8 | 5.4 | 5.0 | 20.0 | 60.8 | **6.4** | 11.4 | 8.8 | 17592 |
| place CLINCH | 0.1 | 19.4 | 0.0 | 13.7 | 26.0 | 40.8 | **0.1** | 13.8 | 19.5 | 1778 |
| place GROUND | 2.3 | 5.7 | 21.0 | 14.1 | 30.2 | 26.6 | **23.4** | 37.5 | 8.1 | 35360 |
| place KNOCKDOWN | 1.4 | 98.6 | 0.0 | 0.0 | 0.0 | 0.0 | **1.4** | 1.4 | 100.0 | 727 |
| place STANDING_CLOSE | 0.9 | 3.8 | 0.1 | 3.8 | 13.9 | 77.5 | **1.0** | 4.8 | 4.7 | 16926 |
| place STANDING_LONG | 4.2 | 16.5 | 0.0 | 2.4 | 41.8 | 35.1 | **4.2** | 6.6 | 20.7 | 3636 |
| place STANDING_MID | 3.0 | 6.5 | 0.6 | 3.7 | 14.5 | 71.7 | **3.6** | 7.3 | 9.6 | 30993 |
| round 1 | 0.1 | 5.2 | 2.9 | 5.5 | 25.5 | 60.9 | **3.0** | 8.5 | 5.2 | 37162 |
| round 2 | 2.8 | 8.3 | 11.3 | 9.5 | 21.0 | 47.1 | **14.0** | 23.6 | 11.1 | 30524 |
| round 3 | 5.6 | 8.7 | 14.4 | 9.8 | 16.7 | 44.9 | **19.9** | 29.7 | 14.3 | 21734 |
| seat 0 | 2.3 | 6.9 | 8.5 | 7.7 | 21.9 | 52.6 | **10.8** | 18.5 | 9.3 | 44725 |
| seat 1 | 2.3 | 7.3 | 8.6 | 8.1 | 21.7 | 52.0 | **10.9** | 19.1 | 9.6 | 44695 |
| fplace bjj_technician CLINCH | 0.2 | 0.4 | 0.0 | 27.7 | 21.6 | 50.1 | **0.2** | 27.9 | 0.6 | 509 |
| fplace bjj_technician GROUND | 2.5 | 2.1 | 15.9 | 8.7 | 19.6 | 51.3 | **18.4** | 27.0 | 4.6 | 12413 |
| fplace bjj_technician KNOCKDOWN | 1.3 | 98.7 | 0.0 | 0.0 | 0.0 | 0.0 | **1.3** | 1.3 | 100.0 | 153 |
| fplace bjj_technician STANDING_CLOSE | 0.8 | 1.6 | 0.2 | 5.4 | 12.2 | 79.7 | **1.0** | 6.4 | 2.5 | 3308 |
| fplace bjj_technician STANDING_LONG | 2.5 | 3.1 | 0.0 | 7.8 | 86.6 | 0.0 | **2.5** | 10.3 | 5.6 | 640 |
| fplace bjj_technician STANDING_MID | 2.1 | 1.0 | 1.2 | 8.6 | 33.6 | 53.4 | **3.3** | 11.9 | 3.1 | 7088 |
| fplace chain_wrestler CLINCH | 0.0 | 1.0 | 0.0 | 11.9 | 22.4 | 64.8 | **0.0** | 11.9 | 1.0 | 522 |
| fplace chain_wrestler GROUND | 1.5 | 4.7 | 28.6 | 18.7 | 21.0 | 25.5 | **30.1** | 48.8 | 6.2 | 11969 |
| fplace chain_wrestler KNOCKDOWN | 0.6 | 99.4 | 0.0 | 0.0 | 0.0 | 0.0 | **0.6** | 0.6 | 100.0 | 171 |
| fplace chain_wrestler STANDING_CLOSE | 0.3 | 1.2 | 0.2 | 7.8 | 12.5 | 78.0 | **0.5** | 8.3 | 1.5 | 5199 |
| fplace chain_wrestler STANDING_LONG | 1.2 | 9.1 | 0.0 | 5.3 | 70.9 | 13.6 | **1.2** | 6.5 | 10.3 | 494 |
| fplace chain_wrestler STANDING_MID | 2.6 | 2.0 | 1.2 | 6.3 | 14.6 | 73.3 | **3.8** | 10.1 | 4.6 | 7589 |
| fplace kickboxer CLINCH | 0.0 | 60.0 | 0.0 | 7.9 | 27.8 | 4.2 | **0.0** | 7.9 | 60.0 | 428 |
| fplace kickboxer GROUND | 2.2 | 10.0 | 19.2 | 16.2 | 52.4 | 0.0 | **21.4** | 37.6 | 12.2 | 5609 |
| fplace kickboxer KNOCKDOWN | 1.0 | 99.0 | 0.0 | 0.0 | 0.0 | 0.0 | **1.0** | 1.0 | 100.0 | 204 |
| fplace kickboxer STANDING_CLOSE | 1.8 | 5.7 | 0.2 | 0.7 | 10.9 | 80.8 | **1.9** | 2.6 | 7.5 | 5729 |
| fplace kickboxer STANDING_LONG | 7.6 | 30.6 | 0.0 | 0.5 | 25.4 | 35.9 | **7.6** | 8.2 | 38.2 | 1530 |
| fplace kickboxer STANDING_MID | 2.7 | 13.2 | 0.0 | 0.2 | 5.6 | 78.2 | **2.7** | 2.9 | 15.9 | 8170 |
| fplace pressure_boxer CLINCH | 0.3 | 25.4 | 0.0 | 2.2 | 36.4 | 35.7 | **0.3** | 2.5 | 25.7 | 319 |
| fplace pressure_boxer GROUND | 3.8 | 11.9 | 18.0 | 14.3 | 52.0 | 0.0 | **21.8** | 36.1 | 15.7 | 5369 |
| fplace pressure_boxer KNOCKDOWN | 2.5 | 97.5 | 0.0 | 0.0 | 0.0 | 0.0 | **2.5** | 2.5 | 100.0 | 199 |
| fplace pressure_boxer STANDING_CLOSE | 0.2 | 7.5 | 0.0 | 0.3 | 24.9 | 67.1 | **0.2** | 0.5 | 7.7 | 2690 |
| fplace pressure_boxer STANDING_LONG | 1.5 | 6.8 | 0.0 | 0.3 | 23.5 | 67.9 | **1.5** | 1.9 | 8.3 | 972 |
| fplace pressure_boxer STANDING_MID | 4.6 | 8.8 | 0.0 | 0.3 | 6.7 | 79.6 | **4.7** | 4.9 | 13.4 | 8146 |

Why hand cards could not be played (fighter|card|reason, count of turns): chain_wrestler|side_control_advance|position 17971; chain_wrestler|ground_pound|position 17161; chain_wrestler|half_guard_pass|position 16466; chain_wrestler|bodylock_throw|position 16195; bjj_technician|rear_naked_choke|position 15688; bjj_technician|take_the_back|position 14739; bjj_technician|triangle_choke|position 13717; bjj_technician|armbar|position 13487; bjj_technician|close_guard|position 12771; bjj_technician|guard_pass|position 12235; kickboxer|pressure_burst|momentum 8898; chain_wrestler|double_leg|position 8225; bjj_technician|clinch_entry|position 7986; chain_wrestler|clinch_entry|position 7408; chain_wrestler|guard_pass|position 7289; bjj_technician|hip_escape|position 6460; bjj_technician|pull_guard|position 6270; pressure_boxer|pressure_burst|momentum 6155; chain_wrestler|chain_drive|momentum 5786; bjj_technician|scissor_sweep|position 5743; chain_wrestler|single_leg|position 5433; kickboxer|teep|position 4524; pressure_boxer|teep|position 4249; bjj_technician|single_leg|position 4173

Useful non-attacks counted (fighter|card|reason): kickboxer|study_him|read 12759; chain_wrestler|study_him|read 11869; bjj_technician|study_him|read 11358; pressure_boxer|study_him|read 10801; pressure_boxer|shoulder_feint|feint 7573; bjj_technician|hip_escape_basic|position 7427; kickboxer|close_distance|range 7225; chain_wrestler|close_distance|range 7036; kickboxer|shoulder_feint|feint 7029; pressure_boxer|close_distance|range 6795; bjj_technician|close_distance|range 6607; kickboxer|focus|focus 6520; kickboxer|step_back|range 5797; chain_wrestler|step_back|range 5657; pressure_boxer|focus|focus 4996; kickboxer|reset_distance|range 4702; bjj_technician|technical_standup_basic|range 4569; kickboxer|recover_breath|breath 3817; chain_wrestler|recover_breath|breath 3806; bjj_technician|step_back|range 3733; pressure_boxer|reset_distance|range 3696; bjj_technician|recover_breath|breath 3668; kickboxer|step_in|range 3569; kickboxer|hip_escape_basic|position 3065

Hand at the turn start by bucket (hand / draw pile / discard / legal basics): MULTI 8.1/10.0/4.8/3.0; CHOICE2 8.3/9.7/5.0/3.4; NOATK 8.4/8.3/6.0/1.8; EMPTY 9.0/7.7/6.3/1.0; CHOICE1 8.8/8.7/5.9/2.3; SINGLE 9.0/8.0/6.4/2.0

Passes: forced 2077, voluntary 3348 of 89420 turns.

The same split on the premium rows by bot: LOOKAHEAD E+S 9.9 no attack 9.6; LOOKAHEAD_NOREAD E+S 3.0 no attack 11.7; LOOKAHEAD_ORACLE E+S 2.3 no attack 10.6; GREEDY E+S 3.1 no attack 19.2
RESULT_ROW d2_CTL E+S 10.2 noattack 13.6 worstF_ES 14.7 gates 9/9 finishes 54.8 premium 12.2 beatsAll none chg 8.61
RESULT_ROW d2_RC11 E+S 10.3 noattack 10.7 worstF_ES 14.7 gates 10/10 finishes 53.8 premium 10.6 beatsAll none chg 8.54
RESULT_ROW d2_T17-RC11 E+S 11.0 noattack 9.7 worstF_ES 15.2 gates 10/10 finishes 53.3 premium 11.7 beatsAll none chg 8.47
RESULT_ROW d2_T17-RC12 E+S 10.9 noattack 9.4 worstF_ES 15.1 gates 10/10 finishes 53.7 premium 13.2 beatsAll none chg 8.54
