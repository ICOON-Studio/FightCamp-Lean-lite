# COMEBACK1 tables, v14 + slots 3 (MMA_ROWS=E:/FightCamp/wt_tmp/COMEBACK1 node comeback1/tables_cb.mjs v14_CTL,v14_CBKA)

### The arms v the control (LOOKAHEAD v LOOKAHEAD pairs for the game and comeback numbers; thresholds A 9, B 11 points, U a zone at half)

| arm | release gates | Read premium | oracle v NOREAD | L v GREEDY (thinking) | best fixed plan (worst deck) | finishes | round 3 | decisions | knockdowns a bout | arms (bouts) | fires (bouts) | fired / armed fighter | lands / KD of fired | armed fighter wins (control: would-arm) | fired: firer wins (turns) | lit, never fired: wins | robbed (bouts) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|
| v14_CTL (as A) | 9/10 | 9.9 | 68.6 | 76.8 | 40.0 | 57.6 | 67.6 | 42.2 | 0.25 | 35.3 | - | - | - | 20.2 | - | - | - |
| v14_CTL (as B) | 9/10 | 9.9 | 68.6 | 76.8 | 40.0 | 57.6 | 67.6 | 42.2 | 0.25 | 20.9 | - | - | - | 15.5 | - | - | - |
| v14_CTL (as U) | 9/10 | 9.9 | 68.6 | 76.8 | 40.0 | 57.6 | 67.6 | 42.2 | 0.25 | 81.6 | - | - | - | 36.4 | - | - | - |
| v14_CBKA | 9/10 | 10.6 | 68.8 | 76.8 | 41.0 | 59.5 | 65.1 | 40.3 | 0.29 | 35.3 | 21.0 | 59.5 | 44.3 / 21.2 | 19.8 | 17.5 | 23.2 | 1.5 |

### The release gates side by side

| gate | v14_CTL (as A) | v14_CBKA |
|---|---|---|
| Round 3 reached 60-80% | PASS 67.6 | PASS 65.1 |
| KO+TKO+SUB 45-60% | PASS 57.6 | PASS 59.5 |
| Decision 38-52% | PASS 42.2 | PASS 40.3 |
| Draws <= 2% | PASS 0.2 | PASS 0.2 |
| First-activator decisive share <= 53% | FAIL 54.5 | FAIL 54.3 |
| Striker-first v grappler-first 47-53% | PASS strikers 51.4 | PASS strikers 52.5 |
| No pairing side > 60% | PASS Wrestler v BJJ 54.9 | PASS Wrestler v BJJ 54.9 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer BODY/FIRST/rec4/READ 40.0; Kickboxer FEINT/FIRST/rec4/READ 34.0; Wrestler SUB/FIRST/rec4/READ 29.0; BJJ SUB/FIRST/rec4/READ 30.0 | PASS Boxer BODY/FIRST/rec4/READ 41.0; Kickboxer BODY/FIRST/rec4/READ 29.0; Wrestler SUB/FIRST/rec4/READ 28.0; BJJ SUB/FIRST/rec4/READ 31.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 59.9 (premium 9.9) | PASS 60.6 (premium 10.6) |
| LOOKAHEAD v GREEDY >= 65% | PASS 76.8 | PASS 76.8 |
| Each fighter 45-55% | PASS Boxer 50.3, Kickboxer 51.1, Wrestler 51.9, BJJ 46.7 | PASS Boxer 51.0, Kickboxer 51.6, Wrestler 50.6, BJJ 46.9 |
| No fighter beats all three | PASS none | PASS none |
| Finish rate 25-60% | PASS 57.6 | PASS 59.5 |
| Most finishes in rounds 2-3 | PASS 85.7% of finishes | PASS 85.3% of finishes |
| First activator 47-53% (score) | FAIL 54.5 | FAIL 54.3 |
| oracle v NOREAD >= 65 | PASS 68.6 | PASS 68.8 |
| Read premium >= 8 | PASS 9.9 | PASS 10.6 |
| release gates passed | 9/10 | 9/10 |
| READCARD1 bar passed | 7/7 | 7/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| v14_CTL (as A) | ok 9.9 | ok 68.6 | ok 40.0 | ok 50.3 / 51.1 / 51.9 / 46.7 | ok 51.4 | ok 0.2 | ok 57.6 | 7/7 | 9/10 | 76.8 | 67.6 | 8.5 | 3.5 | BODY/FIRST/rec4/READ Boxer 40.0 |
| v14_CBKA | ok 10.6 | ok 68.8 | ok 41.0 | ok 51.0 / 51.6 / 50.6 / 46.9 | ok 52.5 | ok 0.2 | ok 59.5 | 7/7 | 9/10 | 76.8 | 65.1 | 8.5 | 3.5 | BODY/FIRST/rec4/READ Boxer 41.0 |

### Policies

| policy (score v LOOKAHEAD, seats swapped) | v14_CTL (as A) | v14_CBKA |
|---|---:|---:|
| HEAD/NEVER/rec4 | 11.3 | 10.8 |
| GREEDY | 18.4 | 17.9 |
| REACTIVE | 24.6 | 23.5 |
| LOOKAHEAD | 51.4 | 52.1 |
| FARM/FIRST/READ | 2.5 | 2.5 |
| PASSIVE/FIRST/rec4/READ | 1.0 | 1.0 |

### Fighters (row v column)

- v14_CTL (as A): Boxer [v Kickboxer 51.5, v Wrestler 45.8, v BJJ 53.8]; Kickboxer [v Boxer 48.5, v Wrestler 51.7, v BJJ 54.3]; Wrestler [v Boxer 54.2, v Kickboxer 48.3, v BJJ 54.9]; BJJ [v Boxer 46.2, v Kickboxer 45.7, v Wrestler 45.1]
- v14_CBKA: Boxer [v Kickboxer 52.5, v Wrestler 48.2, v BJJ 53.2]; Kickboxer [v Boxer 47.5, v Wrestler 54.3, v BJJ 54.5]; Wrestler [v Boxer 51.8, v Kickboxer 45.7, v BJJ 54.9]; BJJ [v Boxer 46.8, v Kickboxer 45.5, v Wrestler 45.1]

### Sandbag plans (grid, n=25 a deck; score v LOOKAHEAD)

- v14_CTL (as A) HEAD/FIRST/rec4: pressure_boxer 20.0 (fired 0.0), kickboxer 4.0 (fired 0.0), chain_wrestler 16.0 (fired 0.0), bjj_technician 4.0 (fired 0.0)
- v14_CBKA SANDBAG/FIRST: pressure_boxer 4.0 (fired 28.0), kickboxer 4.0 (fired 44.0), chain_wrestler 2.0 (fired 36.0), bjj_technician 0.0 (fired 52.0)
- v14_CBKA SANDBAG/LOOK: pressure_boxer 8.0 (fired 28.0), kickboxer 8.0 (fired 36.0), chain_wrestler 0.0 (fired 32.0), bjj_technician 0.0 (fired 48.0)
- v14_CBKA HEAD/FIRST/rec4: pressure_boxer 24.0 (fired 16.0), kickboxer 8.0 (fired 32.0), chain_wrestler 20.0 (fired 44.0), bjj_technician 8.0 (fired 44.0)

### When it arms / fires (share of armed fighters by round of arming; of fired chances by round)

- v14_CTL (as A): armed in R1/R2/R3 43.4 / 37.1 / 19.5; any fighter behind by the rule wins 20.2
- v14_CTL (as B): armed in R1/R2/R3 33.7 / 41.6 / 24.7; any fighter behind by the rule wins 15.5
- v14_CTL (as U): armed in R1/R2/R3 44.6 / 37.0 / 18.4; any fighter behind by the rule wins 36.4
- v14_CBKA: armed in R1/R2/R3 43.5 / 37.1 / 19.4; fired in R1/R2/R3 41.9 / 38.0 / 20.1; landed-and-won 33.6, fired-not-landed won 13.1; any fighter behind by the rule wins 19.8

#### Fixed plans on v14_CTL (as A) (picked plans re-run on fresh seeds, v LOOKAHEAD)

```
LOOKAHEAD               Boxer 46.0  Kickboxer 51.0  Wrestler 54.0  BJJ 49.0  max 54.0
BODY/FIRST/rec4/READ    Boxer 40.0  Kickboxer 25.0  Wrestler 16.0  BJJ 6.0  max 40.0
BODY/BLOCK/rec4/READ    Boxer 37.0  Kickboxer 14.0  Wrestler 3.5  BJJ 6.0  max 37.0
FEINT/FIRST/rec4/READ   Boxer 25.0  Kickboxer 34.0  Wrestler 19.0  BJJ 4.5  max 34.0
BODY/FIRST/rec4         Boxer 32.0  Kickboxer 24.0  Wrestler 15.5  BJJ 6.0  max 32.0
GREEDY                  Boxer 26.0  Kickboxer 29.0  Wrestler 32.0  BJJ 15.5  max 32.0
SUB/FIRST/rec4/READ     Boxer 14.0  Kickboxer 10.0  Wrestler 29.0  BJJ 30.0  max 30.0
FEINT/FIRST/rec4        Boxer 27.0  Kickboxer 26.0  Wrestler 17.0  BJJ 11.5  max 27.0
TD/FIRST/rec4           Boxer 15.0  Kickboxer 7.0  Wrestler 26.0  BJJ 20.0  max 26.0
HEAD/FIRST/rec4/READ    Boxer 20.0  Kickboxer 24.0  Wrestler 20.5  BJJ 8.0  max 24.0
MAX/FIRST/rec4/READ     Boxer 23.0  Kickboxer 24.0  Wrestler 22.0  BJJ 12.0  max 24.0
SUB/FIRST/rec4          Boxer 21.0  Kickboxer 8.0  Wrestler 23.0  BJJ 19.0  max 23.0
COMBO/FIRST/rec4/READ   Boxer 20.0  Kickboxer 4.0  Wrestler 21.0  BJJ 8.5  max 21.0
BODY/BIG/rec4/READ      Boxer 21.0  Kickboxer 15.0  Wrestler 10.0  BJJ 2.5  max 21.0
MAX/FIRST/rec4          Boxer 21.0  Kickboxer 17.0  Wrestler 18.0  BJJ 9.5  max 21.0
SUB/BLOCK/rec4          Boxer 9.0  Kickboxer 7.0  Wrestler 19.0  BJJ 15.0  max 19.0
FARM/FIRST/READ         Boxer 1.5  Kickboxer 6.0  Wrestler 8.5  BJJ 1.0  max 8.5
PASSIVE/FIRST/rec4/READ Boxer 1.5  Kickboxer 0.0  Wrestler 3.5  BJJ 1.0  max 3.5
FARM/BLOCK/READ         Boxer 0.0  Kickboxer 0.5  Wrestler 1.0  BJJ 0.0  max 1.0
```

#### Fixed plans on v14_CBKA (picked plans re-run on fresh seeds, v LOOKAHEAD)

```
LOOKAHEAD               Boxer 45.0  Kickboxer 54.0  Wrestler 54.0  BJJ 49.0  max 54.0
BODY/FIRST/rec4/READ    Boxer 41.0  Kickboxer 29.0  Wrestler 18.0  BJJ 6.0  max 41.0
BODY/BLOCK/rec4/READ    Boxer 35.0  Kickboxer 14.0  Wrestler 3.5  BJJ 7.0  max 35.0
BODY/FIRST/rec4         Boxer 32.0  Kickboxer 24.0  Wrestler 15.5  BJJ 5.0  max 32.0
GREEDY                  Boxer 23.0  Kickboxer 24.0  Wrestler 32.0  BJJ 18.5  max 32.0
SUB/FIRST/rec4/READ     Boxer 17.0  Kickboxer 10.0  Wrestler 28.0  BJJ 31.0  max 31.0
SETUP/FIRST/rec4/READ   Boxer 27.0  Kickboxer 28.5  Wrestler 16.5  BJJ 1.5  max 28.5
MAX/FIRST/rec4/READ     Boxer 25.0  Kickboxer 28.0  Wrestler 22.0  BJJ 10.0  max 28.0
TD/FIRST/rec4           Boxer 17.0  Kickboxer 9.0  Wrestler 27.0  BJJ 24.0  max 27.0
FEINT/FIRST/rec4        Boxer 27.0  Kickboxer 25.0  Wrestler 18.0  BJJ 13.5  max 27.0
HEAD/FIRST/rec4/READ    Boxer 22.0  Kickboxer 25.0  Wrestler 17.5  BJJ 10.0  max 25.0
SUB/FIRST/rec4          Boxer 16.0  Kickboxer 10.0  Wrestler 22.0  BJJ 24.0  max 24.0
COMBO/FIRST/rec4/READ   Boxer 21.0  Kickboxer 6.0  Wrestler 20.0  BJJ 8.5  max 21.0
MAX/FIRST/rec4          Boxer 21.0  Kickboxer 14.0  Wrestler 19.0  BJJ 11.5  max 21.0
BODY/BIG/rec4/READ      Boxer 20.0  Kickboxer 11.0  Wrestler 10.0  BJJ 3.5  max 20.0
FEINT/BIG/rec4          Boxer 16.0  Kickboxer 13.0  Wrestler 15.0  BJJ 7.0  max 16.0
FARM/FIRST/READ         Boxer 1.5  Kickboxer 6.0  Wrestler 8.5  BJJ 1.0  max 8.5
PASSIVE/FIRST/rec4/READ Boxer 1.5  Kickboxer 0.0  Wrestler 3.5  BJJ 1.0  max 3.5
FARM/BLOCK/READ         Boxer 0.0  Kickboxer 0.5  Wrestler 1.0  BJJ 0.0  max 1.0
```
RESULT_ROW v14_CTL (as A) gates 9/10 arms 35.3 fires - turns - robbed - finishes 57.6 premium 9.9 thinking 76.8
RESULT_ROW v14_CTL (as B) gates 9/10 arms 20.9 fires - turns - robbed - finishes 57.6 premium 9.9 thinking 76.8
RESULT_ROW v14_CTL (as U) gates 9/10 arms 81.6 fires - turns - robbed - finishes 57.6 premium 9.9 thinking 76.8
RESULT_ROW v14_CBKA gates 9/10 arms 35.3 fires 21.0 turns 17.5 robbed 1.5 finishes 59.5 premium 10.6 thinking 76.8