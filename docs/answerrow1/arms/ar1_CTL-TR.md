### Answers, trades, rests, basics (LOOKAHEAD v LOOKAHEAD pairs, n = 4800)

| arm | answers dropped by the hand limit a bout | all cards dropped a bout | answers let go from the row a bout | trades a bout (cards put back a trade) | trade turns with 0 / 1 / 2+ attacks after | longest trade run | rests a bout (+breath) | tie-ups a bout | basics BA / Breathe a bout | first answers a bout | second answers a bout (specialist) |
|---|---:|---:|---:|---|---|---:|---|---:|---|---:|---|
| ar1_CTL-TR | 11.86 | 22.62 | 0.00 | 8.11 (0.88) | 20.1 / 68.4 / 11.5 | 12 | 0.00 (+0.00) | 0.00 | 0.00 / 0.00 / 0.00 / 0.00 | 13.39 | 2.18 (14.4) |

### Per fighter

| arm | Boxer trades / answers dropped / row let go / rests a bout | Kickboxer trades / answers dropped / row let go / rests a bout | Wrestler trades / answers dropped / row let go / rests a bout | BJJ trades / answers dropped / row let go / rests a bout |
|---|---|---|---|---|
| ar1_CTL-TR | 3.46 / 1.72 / 0.00 / 0.00 | 4.12 / 5.11 / 0.00 / 0.00 | 4.78 / 9.40 / 0.00 / 0.00 | 3.85 / 7.49 / 0.00 / 0.00 |

### Finishes by kind, grapplers v strikers

| arm | finishes | head (KO + TKO_KD) | body (TKO_BODY) | legs (TKO_LEGS) | submission | decision | draw | strikers v grapplers (striker wins) | striker mirror: no attack |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-TR | 55.9 | 38.3 | 4.4 | 0.0 | 13.2 | 44.0 | 0.1 | 46.5 | 18.9 |

### The split per place

| arm | STANDING_LONG E+S / no attack (turns) | STANDING_MID E+S / no attack (turns) | STANDING_CLOSE E+S / no attack (turns) | CLINCH E+S / no attack (turns) | GROUND_TOP E+S / no attack (turns) | GROUND_BOTTOM E+S / no attack (turns) | KNOCKED_DOWN E+S / no attack (turns) |
|---|---|---|---|---|---|---|---|
| ar1_CTL-TR | 2.9 / 19.7 (3771) | 1.8 / 7.6 (24198) | 0.7 / 4.0 (19270) | 0.7 / 13.0 (1612) | 25.1 / 1.9 (17511) | 5.0 / 16.1 (19660) | - |

### The split (all turns of the pairs; E+S = forced empty + single option)

| | EMPTY | NOATK | SINGLE | CHOICE1 | CHOICE2 | MULTI | EMPTY+SINGLE | + CHOICE1 (strict) | no attack (EMPTY+NOATK) | turns |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-TR | 1.4 | 7.6 | 5.6 | 6.4 | 18.7 | 60.3 | **7.0** | 13.4 | 9.0 | 86782 |

### By fighter (E+S / no attack)

| arm | Boxer E+S / no attack | Kickboxer E+S / no attack | Wrestler E+S / no attack | BJJ E+S / no attack | range changes a bout | moves played a bout | swaps a bout (cards) |
|---|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-TR | 5.4 / 13.5 | 5.0 / 15.2 | 8.7 / 5.8 | 8.0 / 3.9 | 8.69 | 3.42 | 0.00 (0.00) |

### Balance

| arm | release gates | Boxer / Kickboxer / Wrestler / BJJ | beats all three | worst pairing | best fixed plan (worst deck) | L v GREEDY | old dead turns (0-1 attacks) |
|---|---:|---|---|---|---|---:|---:|
| ar1_CTL-TR | 9/10 | 51.7 / 44.8 / 50.0 / 53.4 | FAIL BJJ | Wrestler v Kickboxer 59.3 | BODY/GUARD/rec4 Kickboxer 43.0 | 76.0 | 39.7 |

### Reads and finishes

| arm | Read premium | reads a bout | answers after a Read a bout | answered (any) a bout | feints baited a bout | answer fit share | KO / TKO / SUB / decision | finishes |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| ar1_CTL-TR | 11.8 | 3.78 | 3.61 | 15.56 | 0.12 | 97.8 | 38.3 / 4.4 / 13.2 / 44.0 | 55.9 |

### Release gates side by side

| gate | ar1_CTL-TR |
|---|---|
| Round 3 reached 60-80% | PASS 64.0 |
| KO+TKO+SUB 45-60% | PASS 55.9 |
| Decision 38-52% | PASS 44.0 |
| Draws <= 2% | PASS 0.1 |
| First-activator decisive share <= 53% | PASS 52.4 |
| Striker-first v grappler-first 47-53% | FAIL strikers 46.5 |
| No pairing side > 60% | PASS Wrestler v Kickboxer 59.3 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer SETUP/FIRST/rec4/READ 38.0; Kickboxer BODY/GUARD/rec4 43.0; Wrestler TD/FIRST/rec4/READ 41.0; BJJ METER/FIRST/rec4/READ 32.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 61.8 (premium 11.8) |
| LOOKAHEAD v GREEDY >= 65% | PASS 76.0 |
| Each fighter 45-55% | FAIL Boxer 51.7, Kickboxer 44.8, Wrestler 50.0, BJJ 53.4 |
| No fighter beats all three | FAIL BJJ |
| Finish rate 25-60% | PASS 55.9 |
| Most finishes in rounds 2-3 | PASS 79.3% of finishes |
| First activator 47-53% (score) | PASS 52.4 |
| oracle v NOREAD >= 65 | FAIL 62.6 |
| Read premium >= 8 | PASS 11.8 |
| release gates passed | 9/10 |
| READCARD1 bar passed | 4/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| ar1_CTL-TR | ok 11.8 | X 62.6 | ok 43.0 | X 51.7 / 44.8 / 50.0 / 53.4 | X 46.5 | ok 0.1 | ok 55.9 | 4/7 | 9/10 | 76.0 | 64.0 | 11.0 | 5.0 | BODY/GUARD/rec4 Kickboxer 43.0 |

### The knockdown

| arm | gates | finishes | KO+TKO_KD | KD a bout | first-KD scorer wins | trailer-KD (1+ behind) wins (n) | trailer-KD (5+ behind) wins (n) | 9+ behind wins (n) | swing bouts | robbed |
|---|---:|---:|---:|---:|---:|---|---|---|---:|---:|
| ar1_CTL-TR | 9/10 | 55.9 | 38.3 | 0.22 | 88.0 | 74.0 (231) | 58.5 (82) | 18.8 (1397) | 1.0 | - |


| arm | KD a bout | bouts with a KD | bouts with 2+ KD | one man down 2+ | first scorer drops him again | KD by round 1 / 2 / 3 | re-dropped the same round | downed man lands back before the bell | downed man drops the scorer later | most down in a bout | ahead and dropped: still won (n) | 5+ ahead and dropped: still won (n) |
|---|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|---|---|
| ar1_CTL-TR | 0.22 | 19.9 | 2.4 | 1.8 | 9.1 | 71.5 / 19.5 / 9.0 | 6.2 | 32.6 | 2.8 | 3 | 25.6 (234) | 41.5 (82) |

### Fighters (row v column)

- ar1_CTL-TR: Boxer [v Kickboxer 57.2, v Wrestler 57.0, v BJJ 42.8]; Kickboxer [v Boxer 42.8, v Wrestler 40.7, v BJJ 45.7]; Wrestler [v Boxer 43.0, v Kickboxer 59.3, v BJJ 47.8]; BJJ [v Boxer 57.2, v Kickboxer 54.3, v Wrestler 52.3]

RESULT: ar1_CTL-TR -> gates 9/10, bar 4/7, E+S 7.0, no attack 9.0, old dead 39.7, premium 11.8, finishes 55.9, fighters 51.7/44.8/50.0/53.4, strikers v grapplers 46.5, beats all three BJJ, answers dropped 11.86, row let go 0.00, trades 8.11, 2nd answers 2.18 (specialist 14.4)
