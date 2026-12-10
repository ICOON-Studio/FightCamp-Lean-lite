### Answers, trades, rests, basics (LOOKAHEAD v LOOKAHEAD pairs, n = 4800)

| arm | answers dropped by the hand limit a bout | all cards dropped a bout | answers let go from the row a bout | trades a bout (cards put back a trade) | trade turns with 0 / 1 / 2+ attacks after | longest trade run | rests a bout (+breath) | tie-ups a bout | basics BA / Breathe a bout | first answers a bout | second answers a bout (specialist) |
|---|---:|---:|---:|---|---|---:|---|---:|---|---:|---|
| ar1_CTL-AR | 0.00 | 5.60 | 4.28 | 0.00 (0.00) | 0.0 / 0.0 / 0.0 | 0 | 0.00 (+0.00) | 0.00 | 0.00 / 0.00 / 0.00 / 0.00 | 14.23 | 2.18 (27.2) |

### Per fighter

| arm | Boxer trades / answers dropped / row let go / rests a bout | Kickboxer trades / answers dropped / row let go / rests a bout | Wrestler trades / answers dropped / row let go / rests a bout | BJJ trades / answers dropped / row let go / rests a bout |
|---|---|---|---|---|
| ar1_CTL-AR | 0.00 / 0.00 / 0.63 / 0.00 | 0.00 / 0.00 / 2.85 / 0.00 | 0.00 / 0.00 / 3.08 / 0.00 | 0.00 / 0.00 / 1.99 / 0.00 |

### Finishes by kind, grapplers v strikers

| arm | finishes | head (KO + TKO_KD) | body (TKO_BODY) | legs (TKO_LEGS) | submission | decision | draw | strikers v grapplers (striker wins) | striker mirror: no attack |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-AR | 58.1 | 44.1 | 3.7 | 0.0 | 10.3 | 41.9 | 0.1 | 41.3 | 21.3 |

### The split per place

| arm | STANDING_LONG E+S / no attack (turns) | STANDING_MID E+S / no attack (turns) | STANDING_CLOSE E+S / no attack (turns) | CLINCH E+S / no attack (turns) | GROUND_TOP E+S / no attack (turns) | GROUND_BOTTOM E+S / no attack (turns) | KNOCKED_DOWN E+S / no attack (turns) |
|---|---|---|---|---|---|---|---|
| ar1_CTL-AR | 2.4 / 17.9 (3031) | 2.5 / 10.0 (29472) | 0.9 / 4.9 (21926) | 0.6 / 19.6 (1335) | 32.9 / 1.8 (15274) | 7.3 / 14.6 (17317) | - |

### The split (all turns of the pairs; E+S = forced empty + single option)

| | EMPTY | NOATK | SINGLE | CHOICE1 | CHOICE2 | MULTI | EMPTY+SINGLE | + CHOICE1 (strict) | no attack (EMPTY+NOATK) | turns |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-AR | 1.8 | 7.6 | 6.4 | 6.8 | 20.7 | 56.7 | **8.2** | 15.0 | 9.4 | 89103 |

### By fighter (E+S / no attack)

| arm | Boxer E+S / no attack | Kickboxer E+S / no attack | Wrestler E+S / no attack | BJJ E+S / no attack | range changes a bout | moves played a bout | swaps a bout (cards) |
|---|---:|---:|---:|---:|---:|---:|---:|
| ar1_CTL-AR | 7.1 / 14.0 | 5.9 / 15.7 | 10.1 / 5.5 | 9.1 / 4.7 | 8.53 | 5.09 | 0.00 (0.00) |

### Balance

| arm | release gates | Boxer / Kickboxer / Wrestler / BJJ | beats all three | worst pairing | best fixed plan (worst deck) | L v GREEDY | old dead turns (0-1 attacks) |
|---|---:|---|---|---|---|---:|---:|
| ar1_CTL-AR | 7/10 | 40.0 / 51.3 / 53.9 / 54.8 | none | BJJ v Boxer 71.8 | SETUP/FIRST/rec4/READ Wrestler 55.5 | 82.3 | 43.3 |

### Reads and finishes

| arm | Read premium | reads a bout | answers after a Read a bout | answered (any) a bout | feints baited a bout | answer fit share | KO / TKO / SUB / decision | finishes |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| ar1_CTL-AR | 18.6 | 5.04 | 4.71 | 16.41 | 0.14 | 97.8 | 44.1 / 3.7 / 10.3 / 41.9 | 58.1 |

### Release gates side by side

| gate | ar1_CTL-AR |
|---|---|
| Round 3 reached 60-80% | PASS 68.9 |
| KO+TKO+SUB 45-60% | PASS 58.1 |
| Decision 38-52% | PASS 41.9 |
| Draws <= 2% | PASS 0.1 |
| First-activator decisive share <= 53% | FAIL 53.5 |
| Striker-first v grappler-first 47-53% | FAIL strikers 41.3 |
| No pairing side > 60% | FAIL BJJ v Boxer 71.8 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer SETUP/FIRST/rec4/READ 29.5; Kickboxer BODY/COVER/rec4/READ 50.0; Wrestler SETUP/FIRST/rec4/READ 55.5; BJJ FARM/FIRST/READ 34.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 68.6 (premium 18.6) |
| LOOKAHEAD v GREEDY >= 65% | PASS 82.3 |
| Each fighter 45-55% | FAIL Boxer 40.0, Kickboxer 51.3, Wrestler 53.9, BJJ 54.8 |
| No fighter beats all three | PASS none |
| Finish rate 25-60% | PASS 58.1 |
| Most finishes in rounds 2-3 | PASS 82.3% of finishes |
| First activator 47-53% (score) | FAIL 53.5 |
| oracle v NOREAD >= 65 | PASS 72.9 |
| Read premium >= 8 | PASS 18.6 |
| release gates passed | 7/10 |
| READCARD1 bar passed | 5/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| ar1_CTL-AR | ok 18.6 | ok 72.9 | ok 55.5 | X 40.0 / 51.3 / 53.9 / 54.8 | X 41.3 | ok 0.1 | ok 58.1 | 5/7 | 7/10 | 82.3 | 68.9 | 48.0 | 4.5 | SETUP/FIRST/rec4/READ Wrestler 55.5 |

### The knockdown

| arm | gates | finishes | KO+TKO_KD | KD a bout | first-KD scorer wins | trailer-KD (1+ behind) wins (n) | trailer-KD (5+ behind) wins (n) | 9+ behind wins (n) | swing bouts | robbed |
|---|---:|---:|---:|---:|---:|---|---|---|---:|---:|
| ar1_CTL-AR | 7/10 | 58.1 | 44.1 | 0.21 | 84.6 | 68.7 (214) | 60.5 (76) | 19.6 (1300) | 1.0 | - |


| arm | KD a bout | bouts with a KD | bouts with 2+ KD | one man down 2+ | first scorer drops him again | KD by round 1 / 2 / 3 | re-dropped the same round | downed man lands back before the bell | downed man drops the scorer later | most down in a bout | ahead and dropped: still won (n) | 5+ ahead and dropped: still won (n) |
|---|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|---|---|
| ar1_CTL-AR | 0.21 | 18.7 | 2.2 | 1.7 | 8.7 | 74.7 / 15.8 / 9.5 | 6.2 | 37.6 | 3.1 | 3 | 31.2 (215) | 39.5 (76) |

### Fighters (row v column)

- ar1_CTL-AR: Boxer [v Kickboxer 41.3, v Wrestler 40.7, v BJJ 28.2]; Kickboxer [v Boxer 58.8, v Wrestler 42.3, v BJJ 54.2]; Wrestler [v Boxer 59.3, v Kickboxer 57.7, v BJJ 48.7]; BJJ [v Boxer 71.8, v Kickboxer 45.8, v Wrestler 51.3]

RESULT: ar1_CTL-AR -> gates 7/10, bar 5/7, E+S 8.2, no attack 9.4, old dead 43.3, premium 18.6, finishes 58.1, fighters 40.0/51.3/53.9/54.8, strikers v grapplers 41.3, beats all three none, answers dropped 0.00, row let go 4.28, trades 0.00, 2nd answers 2.18 (specialist 27.2)
