# COMEBACK1 tables, v15 + slots 3 (MMA_ROWS=E:/FightCamp/wt_tmp/COMEBACK1 node comeback1/tables_cb.mjs v15_CTL,v15_CBKA,v15_CBKB,v15_CBKU)

### The arms v the control (LOOKAHEAD v LOOKAHEAD pairs for the game and comeback numbers; thresholds A 9, B 11 points, U a zone at half)

| arm | release gates | Read premium | oracle v NOREAD | L v GREEDY (thinking) | best fixed plan (worst deck) | finishes | round 3 | decisions | knockdowns a bout | arms (bouts) | fires (bouts) | fired / armed fighter | lands / KD of fired | armed fighter wins (control: would-arm) | fired: firer wins (turns) | lit, never fired: wins | robbed (bouts) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|
| v15_CTL (as A) | 9/10 | 8.6 | 65.6 | 74.9 | 38.5 | 55.8 | 67.4 | 44.2 | 0.26 | 30.1 | - | - | - | 18.5 | - | - | - |
| v15_CTL (as B) | 9/10 | 8.6 | 65.6 | 74.9 | 38.5 | 55.8 | 67.4 | 44.2 | 0.26 | 17.1 | - | - | - | 14.4 | - | - | - |
| v15_CTL (as U) | 9/10 | 8.6 | 65.6 | 74.9 | 38.5 | 55.8 | 67.4 | 44.2 | 0.26 | 73.7 | - | - | - | 35.8 | - | - | - |
| v15_CBKA | 9/10 | 9.3 | 67.2 | 76.1 | 37.5 | 56.6 | 66.6 | 43.4 | 0.28 | 30.1 | 15.8 | 52.3 | 44.8 / 13.7 | 17.3 | 15.6 | 19.1 | 0.7 |
| v15_CBKB | 9/10 | 9.5 | 67.1 | 75.3 | 36.5 | 56.1 | 67.1 | 43.8 | 0.27 | 17.1 | 8.0 | 46.7 | 43.6 / 15.1 | 15.3 | 14.6 | 16.0 | 0.5 |
| v15_CBKU | 9/10 | 9.5 | 66.7 | 74.9 | 42.0 | 59.0 | 63.9 | 40.8 | 0.28 | 73.7 | 49.4 | 62.5 | 49.7 / 0.0 | 35.3 | 37.5 | 31.5 | 1.1 |

### The release gates side by side

| gate | v15_CTL (as A) | v15_CBKA | v15_CBKB | v15_CBKU |
|---|---|---|---|---|
| Round 3 reached 60-80% | PASS 67.4 | PASS 66.6 | PASS 67.1 | PASS 63.9 |
| KO+TKO+SUB 45-60% | PASS 55.8 | PASS 56.6 | PASS 56.1 | PASS 59.0 |
| Decision 38-52% | PASS 44.2 | PASS 43.4 | PASS 43.8 | PASS 40.8 |
| Draws <= 2% | PASS 0.1 | PASS 0.1 | PASS 0.1 | PASS 0.1 |
| First-activator decisive share <= 53% | FAIL 54.2 | FAIL 53.7 | FAIL 54.0 | FAIL 54.2 |
| Striker-first v grappler-first 47-53% | PASS strikers 47.3 | PASS strikers 48.2 | PASS strikers 47.3 | PASS strikers 52.2 |
| No pairing side > 60% | PASS Wrestler v Boxer 56.0 | PASS Wrestler v Boxer 54.7 | PASS Wrestler v Boxer 55.5 | PASS Boxer v Kickboxer 56.3 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer MAX/GUARD/rec4 31.0; Kickboxer SETUP/FIRST/rec4/READ 36.0; Wrestler TD/COVER/rec4 38.5; BJJ TD/GUARD/rec4 28.0 | PASS Boxer SETUP/FIRST/rec4/READ 35.0; Kickboxer SETUP/FIRST/rec4/READ 36.0; Wrestler TD/COVER/rec4 37.5; BJJ TD/GUARD/rec4 27.0 | PASS Boxer MAX/GUARD/rec4 31.0; Kickboxer SETUP/FIRST/rec4/READ 36.0; Wrestler TD/COVER/rec4 36.5; BJJ TD/GUARD/rec4 29.0 | PASS Boxer BODY/COVER/rec4/READ 42.0; Kickboxer SETUP/FIRST/rec4/READ 35.0; Wrestler TD/GUARD/rec4 34.5; BJJ METER/FIRST/rec4/READ 30.5 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 58.6 (premium 8.6) | PASS 59.3 (premium 9.3) | PASS 59.5 (premium 9.5) | PASS 59.5 (premium 9.5) |
| LOOKAHEAD v GREEDY >= 65% | PASS 74.9 | PASS 76.1 | PASS 75.3 | PASS 74.9 |
| Each fighter 45-55% | PASS Boxer 47.5, Kickboxer 49.7, Wrestler 53.1, BJJ 49.6 | PASS Boxer 48.1, Kickboxer 50.1, Wrestler 52.2, BJJ 49.6 | PASS Boxer 47.8, Kickboxer 49.5, Wrestler 52.9, BJJ 49.9 | PASS Boxer 53.0, Kickboxer 49.3, Wrestler 50.4, BJJ 47.4 |
| No fighter beats all three | FAIL Wrestler | FAIL Wrestler | FAIL Wrestler | FAIL Boxer |
| Finish rate 25-60% | PASS 55.8 | PASS 56.6 | PASS 56.1 | PASS 59.0 |
| Most finishes in rounds 2-3 | PASS 81.6% of finishes | PASS 81.1% of finishes | PASS 81.5% of finishes | PASS 78.2% of finishes |
| First activator 47-53% (score) | FAIL 54.2 | FAIL 53.7 | FAIL 54.0 | FAIL 54.2 |
| oracle v NOREAD >= 65 | PASS 65.6 | PASS 67.2 | PASS 67.1 | PASS 66.7 |
| Read premium >= 8 | PASS 8.6 | PASS 9.3 | PASS 9.5 | PASS 9.5 |
| release gates passed | 9/10 | 9/10 | 9/10 | 9/10 |
| READCARD1 bar passed | 7/7 | 7/7 | 7/7 | 7/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| v15_CTL (as A) | ok 8.6 | ok 65.6 | ok 38.5 | ok 47.5 / 49.7 / 53.1 / 49.6 | ok 47.3 | ok 0.1 | ok 55.8 | 7/7 | 9/10 | 74.9 | 67.4 | 8.5 | 4.5 | TD/COVER/rec4 Wrestler 38.5 |
| v15_CBKA | ok 9.3 | ok 67.2 | ok 37.5 | ok 48.1 / 50.1 / 52.2 / 49.6 | ok 48.2 | ok 0.1 | ok 56.6 | 7/7 | 9/10 | 76.1 | 66.6 | 8.5 | 4.5 | TD/COVER/rec4 Wrestler 37.5 |
| v15_CBKB | ok 9.5 | ok 67.1 | ok 36.5 | ok 47.8 / 49.5 / 52.9 / 49.9 | ok 47.3 | ok 0.1 | ok 56.1 | 7/7 | 9/10 | 75.3 | 67.1 | 8.5 | 4.5 | TD/COVER/rec4 Wrestler 36.5 |
| v15_CBKU | ok 9.5 | ok 66.7 | ok 42.0 | ok 53.0 / 49.3 / 50.4 / 47.4 | ok 52.2 | ok 0.1 | ok 59.0 | 7/7 | 9/10 | 74.9 | 63.9 | 9.5 | 4.5 | BODY/COVER/rec4/READ Boxer 42.0 |

### Policies

| policy (score v LOOKAHEAD, seats swapped) | v15_CTL (as A) | v15_CBKA | v15_CBKB | v15_CBKU |
|---|---:|---:|---:|---:|
| HEAD/NEVER/rec4 | 12.3 | 10.8 | 11.5 | 10.8 |
| GREEDY | 27.3 | 26.5 | 26.5 | 27.8 |
| REACTIVE | 31.9 | 31.1 | 31.9 | 30.9 |
| LOOKAHEAD | 50.1 | 48.1 | 49.1 | 48.6 |
| FARM/FIRST/READ | 4.8 | 4.8 | 4.8 | 4.4 |
| PASSIVE/FIRST/rec4/READ | 1.3 | 1.3 | 1.3 | 1.3 |

### Fighters (row v column)

- v15_CTL (as A): Boxer [v Kickboxer 47.2, v Wrestler 44.0, v BJJ 49.0]; Kickboxer [v Boxer 52.8, v Wrestler 46.0, v BJJ 50.0]; Wrestler [v Boxer 56.0, v Kickboxer 54.0, v BJJ 52.4]; BJJ [v Boxer 51.0, v Kickboxer 50.0, v Wrestler 47.6]
- v15_CBKA: Boxer [v Kickboxer 47.8, v Wrestler 45.3, v BJJ 49.2]; Kickboxer [v Boxer 52.2, v Wrestler 48.5, v BJJ 49.8]; Wrestler [v Boxer 54.7, v Kickboxer 51.5, v BJJ 52.8]; BJJ [v Boxer 50.8, v Kickboxer 50.2, v Wrestler 47.3]
- v15_CBKB: Boxer [v Kickboxer 47.8, v Wrestler 44.5, v BJJ 48.8]; Kickboxer [v Boxer 52.2, v Wrestler 46.5, v BJJ 49.2]; Wrestler [v Boxer 55.5, v Kickboxer 53.5, v BJJ 52.4]; BJJ [v Boxer 51.2, v Kickboxer 50.8, v Wrestler 47.6]
- v15_CBKU: Boxer [v Kickboxer 56.3, v Wrestler 50.5, v BJJ 55.2]; Kickboxer [v Boxer 43.8, v Wrestler 50.9, v BJJ 52.3]; Wrestler [v Boxer 49.5, v Kickboxer 49.1, v BJJ 52.9]; BJJ [v Boxer 44.8, v Kickboxer 47.7, v Wrestler 47.1]

### Sandbag plans (grid, n=25 a deck; score v LOOKAHEAD)

- v15_CTL (as A) HEAD/FIRST/rec4: pressure_boxer 28.0 (fired 0.0), kickboxer 16.0 (fired 0.0), chain_wrestler 20.0 (fired 0.0), bjj_technician 8.0 (fired 0.0)
- v15_CBKA SANDBAG/FIRST: pressure_boxer 8.0 (fired 16.0), kickboxer 0.0 (fired 16.0), chain_wrestler 2.0 (fired 40.0), bjj_technician 0.0 (fired 52.0)
- v15_CBKA SANDBAG/LOOK: pressure_boxer 4.0 (fired 16.0), kickboxer 4.0 (fired 4.0), chain_wrestler 12.0 (fired 36.0), bjj_technician 12.0 (fired 28.0)
- v15_CBKA HEAD/FIRST/rec4: pressure_boxer 20.0 (fired 12.0), kickboxer 16.0 (fired 12.0), chain_wrestler 24.0 (fired 20.0), bjj_technician 8.0 (fired 44.0)
- v15_CBKB SANDBAG/FIRST: pressure_boxer 8.0 (fired 16.0), kickboxer 0.0 (fired 8.0), chain_wrestler 2.0 (fired 32.0), bjj_technician 0.0 (fired 44.0)
- v15_CBKB SANDBAG/LOOK: pressure_boxer 0.0 (fired 8.0), kickboxer 0.0 (fired 4.0), chain_wrestler 8.0 (fired 32.0), bjj_technician 12.0 (fired 24.0)
- v15_CBKB HEAD/FIRST/rec4: pressure_boxer 20.0 (fired 4.0), kickboxer 12.0 (fired 8.0), chain_wrestler 20.0 (fired 12.0), bjj_technician 8.0 (fired 40.0)
- v15_CBKU SANDBAG/FIRST: pressure_boxer 8.0 (fired 40.0), kickboxer 4.0 (fired 40.0), chain_wrestler 2.0 (fired 56.0), bjj_technician 0.0 (fired 60.0)
- v15_CBKU SANDBAG/LOOK: pressure_boxer 16.0 (fired 28.0), kickboxer 4.0 (fired 16.0), chain_wrestler 12.0 (fired 36.0), bjj_technician 16.0 (fired 20.0)
- v15_CBKU HEAD/FIRST/rec4: pressure_boxer 26.0 (fired 48.0), kickboxer 16.0 (fired 44.0), chain_wrestler 28.0 (fired 48.0), bjj_technician 8.0 (fired 60.0)

### When it arms / fires (share of armed fighters by round of arming; of fired chances by round)

- v15_CTL (as A): armed in R1/R2/R3 38.8 / 38.2 / 23.0; any fighter behind by the rule wins 18.5
- v15_CTL (as B): armed in R1/R2/R3 27.8 / 40.3 / 31.9; any fighter behind by the rule wins 14.4
- v15_CTL (as U): armed in R1/R2/R3 40.1 / 39.1 / 20.8; any fighter behind by the rule wins 35.8
- v15_CBKA: armed in R1/R2/R3 38.8 / 38.2 / 23.0; fired in R1/R2/R3 35.7 / 42.1 / 22.2; landed-and-won 33.7, fired-not-landed won 12.7; any fighter behind by the rule wins 17.3
- v15_CBKB: armed in R1/R2/R3 27.8 / 40.3 / 31.9; fired in R1/R2/R3 24.0 / 44.6 / 31.3; landed-and-won 39.7, fired-not-landed won 10.2; any fighter behind by the rule wins 15.3
- v15_CBKU: armed in R1/R2/R3 41.6 / 38.5 / 19.9; fired in R1/R2/R3 37.0 / 42.9 / 20.1; landed-and-won 51.1, fired-not-landed won 24.0; any fighter behind by the rule wins 35.3

#### Fixed plans on v15_CTL (as A) (picked plans re-run on fresh seeds, v LOOKAHEAD)

```
LOOKAHEAD               Boxer 49.0  Kickboxer 45.0  Wrestler 57.0  BJJ 44.5  max 57.0
TD/COVER/rec4           Boxer 23.0  Kickboxer 12.0  Wrestler 38.5  BJJ 17.5  max 38.5
SETUP/FIRST/rec4/READ   Boxer 29.0  Kickboxer 36.0  Wrestler 15.5  BJJ 1.0  max 36.0
TD/GUARD/rec4           Boxer 23.0  Kickboxer 15.0  Wrestler 35.5  BJJ 28.0  max 35.5
TD/FIRST/rec4           Boxer 21.0  Kickboxer 10.0  Wrestler 34.0  BJJ 23.0  max 34.0
MAX/GUARD/rec4          Boxer 31.0  Kickboxer 22.0  Wrestler 18.0  BJJ 9.0  max 31.0
MAX/COVER/rec4          Boxer 30.0  Kickboxer 29.0  Wrestler 27.0  BJJ 10.5  max 30.0
MAX/FIRST/rec4/READ     Boxer 23.0  Kickboxer 26.0  Wrestler 29.0  BJJ 15.0  max 29.0
GREEDY                  Boxer 22.0  Kickboxer 29.0  Wrestler 29.0  BJJ 12.0  max 29.0
HEAD/GUARD/rec4/READ    Boxer 24.0  Kickboxer 27.0  Wrestler 28.0  BJJ 14.0  max 28.0
BODY/FIRST/rec4/READ    Boxer 27.0  Kickboxer 23.0  Wrestler 15.0  BJJ 6.0  max 27.0
FEINT/FIRST/rec4/READ   Boxer 19.0  Kickboxer 26.5  Wrestler 25.0  BJJ 5.5  max 26.5
MAX/FIRST/rec4          Boxer 12.0  Kickboxer 18.5  Wrestler 26.0  BJJ 13.0  max 26.0
METER/FIRST/rec4        Boxer 19.0  Kickboxer 0.0  Wrestler 25.0  BJJ 24.5  max 25.0
MAX/BIG/rec4/READ       Boxer 14.0  Kickboxer 20.0  Wrestler 19.0  BJJ 3.0  max 20.0
BODY/NEVER/rec4         Boxer 18.0  Kickboxer 17.5  Wrestler 6.5  BJJ 3.0  max 18.0
FARM/FIRST/READ         Boxer 1.0  Kickboxer 4.5  Wrestler 8.5  BJJ 1.5  max 8.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 4.5  BJJ 1.0  max 4.5
FARM/BLOCK/READ         Boxer 0.0  Kickboxer 0.5  Wrestler 1.0  BJJ 0.0  max 1.0
```

#### Fixed plans on v15_CBKA (picked plans re-run on fresh seeds, v LOOKAHEAD)

```
LOOKAHEAD               Boxer 48.0  Kickboxer 47.0  Wrestler 55.0  BJJ 44.5  max 55.0
TD/COVER/rec4           Boxer 24.0  Kickboxer 10.0  Wrestler 37.5  BJJ 16.5  max 37.5
TD/GUARD/rec4           Boxer 23.0  Kickboxer 17.0  Wrestler 36.5  BJJ 27.0  max 36.5
SETUP/FIRST/rec4/READ   Boxer 35.0  Kickboxer 36.0  Wrestler 15.5  BJJ 1.0  max 36.0
TD/FIRST/rec4           Boxer 20.0  Kickboxer 7.0  Wrestler 35.0  BJJ 23.0  max 35.0
MAX/COVER/rec4          Boxer 32.0  Kickboxer 29.0  Wrestler 24.0  BJJ 11.5  max 32.0
MAX/GUARD/rec4          Boxer 31.0  Kickboxer 21.0  Wrestler 18.0  BJJ 11.0  max 31.0
GREEDY                  Boxer 21.0  Kickboxer 24.0  Wrestler 29.0  BJJ 12.0  max 29.0
MAX/FIRST/rec4/READ     Boxer 26.0  Kickboxer 24.0  Wrestler 28.0  BJJ 15.0  max 28.0
HEAD/GUARD/rec4/READ    Boxer 22.0  Kickboxer 27.0  Wrestler 28.0  BJJ 17.0  max 28.0
FEINT/FIRST/rec4/READ   Boxer 20.0  Kickboxer 27.5  Wrestler 24.0  BJJ 5.5  max 27.5
MAX/FIRST/rec4          Boxer 10.0  Kickboxer 16.5  Wrestler 27.0  BJJ 15.0  max 27.0
BODY/FIRST/rec4/READ    Boxer 27.0  Kickboxer 24.0  Wrestler 15.0  BJJ 6.0  max 27.0
METER/FIRST/rec4        Boxer 19.0  Kickboxer 0.0  Wrestler 25.0  BJJ 26.5  max 26.5
MAX/BLOCK/rec4/READ     Boxer 17.0  Kickboxer 23.0  Wrestler 17.0  BJJ 4.0  max 23.0
TD/BIG/rec4/READ        Boxer 10.0  Kickboxer 9.0  Wrestler 21.0  BJJ 13.0  max 21.0
FARM/FIRST/READ         Boxer 1.0  Kickboxer 4.5  Wrestler 8.5  BJJ 1.5  max 8.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 4.5  BJJ 1.0  max 4.5
FARM/BLOCK/READ         Boxer 0.0  Kickboxer 0.5  Wrestler 1.0  BJJ 0.0  max 1.0
```

#### Fixed plans on v15_CBKB (picked plans re-run on fresh seeds, v LOOKAHEAD)

```
LOOKAHEAD               Boxer 49.0  Kickboxer 44.0  Wrestler 57.0  BJJ 45.5  max 57.0
TD/COVER/rec4           Boxer 22.0  Kickboxer 12.0  Wrestler 36.5  BJJ 18.5  max 36.5
SETUP/FIRST/rec4/READ   Boxer 30.0  Kickboxer 36.0  Wrestler 15.5  BJJ 1.0  max 36.0
TD/GUARD/rec4           Boxer 24.0  Kickboxer 15.0  Wrestler 35.5  BJJ 29.0  max 35.5
TD/FIRST/rec4           Boxer 19.0  Kickboxer 9.0  Wrestler 34.0  BJJ 23.0  max 34.0
MAX/GUARD/rec4          Boxer 31.0  Kickboxer 22.0  Wrestler 18.0  BJJ 10.0  max 31.0
MAX/COVER/rec4          Boxer 31.0  Kickboxer 30.0  Wrestler 26.0  BJJ 10.5  max 31.0
MAX/FIRST/rec4/READ     Boxer 23.0  Kickboxer 25.0  Wrestler 28.0  BJJ 16.0  max 28.0
HEAD/GUARD/rec4         Boxer 10.0  Kickboxer 20.0  Wrestler 28.0  BJJ 14.0  max 28.0
GREEDY                  Boxer 21.0  Kickboxer 27.0  Wrestler 28.0  BJJ 13.0  max 28.0
FEINT/FIRST/rec4/READ   Boxer 19.0  Kickboxer 27.5  Wrestler 25.0  BJJ 5.5  max 27.5
BODY/FIRST/rec4/READ    Boxer 27.0  Kickboxer 24.0  Wrestler 15.0  BJJ 6.0  max 27.0
MAX/FIRST/rec4          Boxer 11.0  Kickboxer 17.5  Wrestler 27.0  BJJ 13.0  max 27.0
BODY/FIRST/rec4         Boxer 27.0  Kickboxer 23.0  Wrestler 15.5  BJJ 4.0  max 27.0
METER/FIRST/rec4        Boxer 19.0  Kickboxer 0.0  Wrestler 25.0  BJJ 26.5  max 26.5
MAX/BIG/rec4/READ       Boxer 15.0  Kickboxer 19.0  Wrestler 19.0  BJJ 4.0  max 19.0
BODY/NEVER/rec4         Boxer 18.0  Kickboxer 16.5  Wrestler 6.5  BJJ 3.0  max 18.0
FARM/FIRST/READ         Boxer 1.0  Kickboxer 4.5  Wrestler 8.5  BJJ 1.5  max 8.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 4.5  BJJ 1.0  max 4.5
FARM/BLOCK/READ         Boxer 0.0  Kickboxer 0.5  Wrestler 1.0  BJJ 0.0  max 1.0
```

#### Fixed plans on v15_CBKU (picked plans re-run on fresh seeds, v LOOKAHEAD)

```
LOOKAHEAD               Boxer 54.0  Kickboxer 44.0  Wrestler 58.0  BJJ 44.5  max 58.0
BODY/COVER/rec4/READ    Boxer 42.0  Kickboxer 27.0  Wrestler 17.0  BJJ 3.5  max 42.0
SETUP/FIRST/rec4/READ   Boxer 39.0  Kickboxer 35.0  Wrestler 15.5  BJJ 1.0  max 39.0
BODY/FIRST/rec4/READ    Boxer 39.0  Kickboxer 21.0  Wrestler 15.0  BJJ 6.0  max 39.0
BODY/GUARD/rec4/READ    Boxer 37.0  Kickboxer 31.0  Wrestler 12.0  BJJ 4.0  max 37.0
TD/GUARD/rec4           Boxer 24.0  Kickboxer 15.0  Wrestler 34.5  BJJ 26.0  max 34.5
TD/COVER/rec4           Boxer 28.0  Kickboxer 12.0  Wrestler 32.5  BJJ 17.5  max 32.5
METER/FIRST/rec4/READ   Boxer 31.0  Kickboxer 1.0  Wrestler 29.0  BJJ 30.5  max 31.0
BODY/COVER/rec4         Boxer 31.0  Kickboxer 29.0  Wrestler 15.5  BJJ 5.5  max 31.0
FEINT/FIRST/rec4        Boxer 31.0  Kickboxer 24.0  Wrestler 15.0  BJJ 11.0  max 31.0
MAX/COVER/rec4          Boxer 31.0  Kickboxer 30.0  Wrestler 29.0  BJJ 9.5  max 31.0
GREEDY                  Boxer 31.0  Kickboxer 22.0  Wrestler 28.0  BJJ 13.0  max 31.0
TD/FIRST/rec4           Boxer 23.0  Kickboxer 11.0  Wrestler 30.0  BJJ 21.0  max 30.0
FEINT/FIRST/rec4/READ   Boxer 28.0  Kickboxer 29.0  Wrestler 23.0  BJJ 5.5  max 29.0
BODY/FIRST/rec4         Boxer 29.0  Kickboxer 20.0  Wrestler 14.5  BJJ 3.0  max 29.0
BODY/BLOCK/rec4/READ    Boxer 24.0  Kickboxer 22.0  Wrestler 3.0  BJJ 4.0  max 24.0
MAX/GUARD/rec4          Boxer 22.0  Kickboxer 22.0  Wrestler 19.0  BJJ 11.0  max 22.0
FARM/FIRST/READ         Boxer 1.5  Kickboxer 4.5  Wrestler 9.5  BJJ 1.5  max 9.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 4.5  BJJ 1.0  max 4.5
FARM/BLOCK/READ         Boxer 0.0  Kickboxer 0.5  Wrestler 1.0  BJJ 0.0  max 1.0
```
RESULT_ROW v15_CTL (as A) gates 9/10 arms 30.1 fires - turns - robbed - finishes 55.8 premium 8.6 thinking 74.9
RESULT_ROW v15_CTL (as B) gates 9/10 arms 17.1 fires - turns - robbed - finishes 55.8 premium 8.6 thinking 74.9
RESULT_ROW v15_CTL (as U) gates 9/10 arms 73.7 fires - turns - robbed - finishes 55.8 premium 8.6 thinking 74.9
RESULT_ROW v15_CBKA gates 9/10 arms 30.1 fires 15.8 turns 15.6 robbed 0.7 finishes 56.6 premium 9.3 thinking 76.1
RESULT_ROW v15_CBKB gates 9/10 arms 17.1 fires 8.0 turns 14.6 robbed 0.5 finishes 56.1 premium 9.5 thinking 75.3
RESULT_ROW v15_CBKU gates 9/10 arms 73.7 fires 49.4 turns 37.5 robbed 1.1 finishes 59.0 premium 9.5 thinking 74.9