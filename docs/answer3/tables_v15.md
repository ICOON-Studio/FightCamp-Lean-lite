# ANSWER3 tables, v15 + slots 3 (n: pairs 300, premium 50, policies 25, grid 25, top 100; rows in E:/FightCamp/wt_tmp/ANSWER2)
# MMA_ROWS=E:/FightCamp/wt_tmp/ANSWER2 node answer2/tables_a2.mjs v15_CTL,v15_A2R,v15_BX1,v15_BX2,v15_BX3,v15_BX4,v15_BX5

### The arms v the control (LOOKAHEAD v LOOKAHEAD pairs for the game numbers; n in the header of each file)

| arm | release gates | Read premium | oracle v NOREAD | L v GREEDY (thinking) | best fixed plan (worst deck) | finishes | round 3 | decisions | draws | answers a defended turn | turns with 2 answers | second answers a bout (Basic Cover share) | Reads spent a bout | 3rd attack card: thrown a bout / answered / lands | 1st attack card lands | 2nd lands |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|---:|
| v15_CTL | 9/10 | 8.6 | 65.6 | 74.9 | 38.5 | 55.8 | 67.4 | 44.2 | 0.1 | 0.62 | 0.0% | 0.00 (0.0%) | 4.05 | 1.44 / 35.2% / 69.1% | 59.6% | 64.8% |
| v15_A2R | 7/10 | 14.4 | 66.6 | 80.8 | 37.5 | 54.0 | 68.2 | 45.9 | 0.1 | 0.70 | 8.5% | 1.60 (51.4%) | 4.94 | 1.40 / 63.1% / 65.7% | 59.6% | 62.7% |
| v15_BX1 | 8/10 | 13.6 | 65.1 | 79.9 | 37.5 | 54.8 | 67.8 | 45.1 | 0.1 | 0.69 | 7.2% | 1.34 (57.7%) | 4.93 | 1.40 / 56.7% / 67.5% | 59.6% | 63.0% |
| v15_BX2 | 9/10 | 10.7 | 62.7 | 78.3 | 46.0 | 56.9 | 65.5 | 43.0 | 0.1 | 0.70 | 8.4% | 1.54 (51.7%) | 4.75 | 1.35 / 62.8% / 66.0% | 59.6% | 62.6% |
| v15_BX3 | 9/10 | 9.7 | 59.5 | 76.8 | 50.0 | 57.5 | 64.3 | 42.4 | 0.1 | 0.68 | 6.6% | 1.19 (60.9%) | 4.71 | 1.34 / 54.7% / 67.8% | 59.4% | 62.9% |
| v15_BX4 | 8/10 | 13.6 | 64.9 | 80.0 | 37.5 | 54.7 | 67.8 | 45.2 | 0.1 | 0.69 | 7.1% | 1.31 (58.9%) | 4.93 | 1.40 / 55.7% / 67.5% | 59.5% | 62.9% |
| v15_BX5 | 7/10 | 14.0 | 66.3 | 80.8 | 37.5 | 54.2 | 68.0 | 45.7 | 0.1 | 0.70 | 8.5% | 1.60 (51.5%) | 4.93 | 1.40 / 63.1% / 65.8% | 59.6% | 62.7% |

### The release gates side by side

| gate | v15_CTL | v15_A2R | v15_BX1 | v15_BX2 | v15_BX3 | v15_BX4 | v15_BX5 |
|---|---|---|---|---|---|---|---|
| Round 3 reached 60-80% | PASS 67.4 | PASS 68.2 | PASS 67.8 | PASS 65.5 | PASS 64.3 | PASS 67.8 | PASS 68.0 |
| KO+TKO+SUB 45-60% | PASS 55.8 | PASS 54.0 | PASS 54.8 | PASS 56.9 | PASS 57.5 | PASS 54.7 | PASS 54.2 |
| Decision 38-52% | PASS 44.2 | PASS 45.9 | PASS 45.1 | PASS 43.0 | PASS 42.4 | PASS 45.2 | PASS 45.7 |
| Draws <= 2% | PASS 0.1 | PASS 0.1 | PASS 0.1 | PASS 0.1 | PASS 0.1 | PASS 0.1 | PASS 0.1 |
| First-activator decisive share <= 53% | FAIL 54.2 | FAIL 53.8 | FAIL 53.6 | FAIL 53.7 | FAIL 53.2 | FAIL 53.8 | FAIL 53.8 |
| Striker-first v grappler-first 47-53% | PASS strikers 47.3 | FAIL strikers 43.5 | FAIL strikers 45.9 | PASS strikers 48.7 | PASS strikers 51.8 | FAIL strikers 45.9 | FAIL strikers 44.0 |
| No pairing side > 60% | PASS Wrestler v Boxer 56.0 | FAIL Wrestler v Boxer 61.5 | PASS BJJ v Kickboxer 54.8 | PASS BJJ v Kickboxer 54.8 | PASS Boxer v Kickboxer 60.0 | PASS BJJ v Kickboxer 54.8 | FAIL Wrestler v Boxer 60.3 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer MAX/GUARD/rec4 31.0; Kickboxer SETUP/FIRST/rec4/READ 36.0; Wrestler TD/COVER/rec4 38.5; BJJ TD/GUARD/rec4 28.0 | PASS Boxer BODY/COVER/rec4/READ 32.5; Kickboxer SETUP/FIRST/rec4/READ 36.0; Wrestler TD/GUARD/rec4 37.5; BJJ SUB/GUARD/rec4 30.0 | PASS Boxer BODY/COVER/rec4/READ 35.0; Kickboxer SETUP/FIRST/rec4/READ 36.0; Wrestler TD/GUARD/rec4 37.5; BJJ SUB/GUARD/rec4 30.0 | PASS Boxer BODY/COVER/rec4/READ 46.0; Kickboxer FEINT/FIRST/rec4/READ 28.0; Wrestler TD/GUARD/rec4 37.5; BJJ SUB/FIRST/rec4 24.0 | PASS Boxer BODY/COVER/rec4/READ 50.0; Kickboxer FEINT/FIRST/rec4/READ 28.0; Wrestler TD/FIRST/rec4 38.0; BJJ TD/FIRST/rec4 22.0 | PASS Boxer BODY/COVER/rec4/READ 35.0; Kickboxer SETUP/FIRST/rec4/READ 36.0; Wrestler TD/GUARD/rec4 37.5; BJJ SUB/GUARD/rec4 30.0 | PASS Boxer BODY/COVER/rec4/READ 32.5; Kickboxer SETUP/FIRST/rec4/READ 36.0; Wrestler TD/GUARD/rec4 37.5; BJJ SUB/GUARD/rec4 30.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 58.6 (premium 8.6) | PASS 64.4 (premium 14.4) | PASS 63.6 (premium 13.6) | PASS 60.7 (premium 10.7) | PASS 59.7 (premium 9.7) | PASS 63.6 (premium 13.6) | PASS 64.0 (premium 14.0) |
| LOOKAHEAD v GREEDY >= 65% | PASS 74.9 | PASS 80.8 | PASS 79.9 | PASS 78.3 | PASS 76.8 | PASS 80.0 | PASS 80.8 |
| Each fighter 45-55% | PASS Boxer 47.5, Kickboxer 49.7, Wrestler 53.1, BJJ 49.6 | FAIL Boxer 44.1, Kickboxer 49.4, Wrestler 53.6, BJJ 52.8 | PASS Boxer 47.5, Kickboxer 48.4, Wrestler 51.8, BJJ 52.3 | PASS Boxer 51.4, Kickboxer 47.3, Wrestler 50.3, BJJ 51.0 | FAIL Boxer 56.6, Kickboxer 45.3, Wrestler 48.3, BJJ 49.9 | PASS Boxer 47.6, Kickboxer 48.3, Wrestler 51.7, BJJ 52.3 | FAIL Boxer 44.9, Kickboxer 49.1, Wrestler 53.3, BJJ 52.7 |
| No fighter beats all three | FAIL Wrestler | FAIL BJJ | FAIL BJJ | FAIL Boxer | FAIL Boxer | FAIL BJJ | FAIL BJJ |
| Finish rate 25-60% | PASS 55.8 | PASS 54.0 | PASS 54.8 | PASS 56.9 | PASS 57.5 | PASS 54.7 | PASS 54.2 |
| Most finishes in rounds 2-3 | PASS 81.6% of finishes | PASS 80.8% of finishes | PASS 80.5% of finishes | PASS 79.1% of finishes | PASS 78.2% of finishes | PASS 80.3% of finishes | PASS 80.7% of finishes |
| First activator 47-53% (score) | FAIL 54.2 | FAIL 53.8 | FAIL 53.6 | FAIL 53.7 | FAIL 53.2 | FAIL 53.8 | FAIL 53.8 |
| oracle v NOREAD >= 65 | PASS 65.6 | PASS 66.6 | PASS 65.1 | FAIL 62.7 | FAIL 59.5 | FAIL 64.9 | PASS 66.3 |
| Read premium >= 8 | PASS 8.6 | PASS 14.4 | PASS 13.6 | PASS 10.7 | PASS 9.7 | PASS 13.6 | PASS 14.0 |
| release gates passed | 9/10 | 7/10 | 8/10 | 9/10 | 9/10 | 8/10 | 7/10 |
| READCARD1 bar passed | 7/7 | 5/7 | 6/7 | 6/7 | 5/7 | 5/7 | 5/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| v15_CTL | ok 8.6 | ok 65.6 | ok 38.5 | ok 47.5 / 49.7 / 53.1 / 49.6 | ok 47.3 | ok 0.1 | ok 55.8 | 7/7 | 9/10 | 74.9 | 67.4 | 8.5 | 4.5 | TD/COVER/rec4 Wrestler 38.5 |
| v15_A2R | ok 14.4 | ok 66.6 | ok 37.5 | X 44.1 / 49.4 / 53.6 / 52.8 | X 43.5 | ok 0.1 | ok 54.0 | 5/7 | 7/10 | 80.8 | 68.2 | 8.5 | 4.5 | TD/GUARD/rec4 Wrestler 37.5 |
| v15_BX1 | ok 13.6 | ok 65.1 | ok 37.5 | ok 47.5 / 48.4 / 51.8 / 52.3 | X 45.9 | ok 0.1 | ok 54.8 | 6/7 | 8/10 | 79.9 | 67.8 | 8.5 | 4.5 | TD/GUARD/rec4 Wrestler 37.5 |
| v15_BX2 | ok 10.7 | X 62.7 | ok 46.0 | ok 51.4 / 47.3 / 50.3 / 51.0 | ok 48.7 | ok 0.1 | ok 56.9 | 6/7 | 9/10 | 78.3 | 65.5 | 8.5 | 4.5 | BODY/COVER/rec4/READ Boxer 46.0 |
| v15_BX3 | ok 9.7 | X 59.5 | ok 50.0 | X 56.6 / 45.3 / 48.3 / 49.9 | ok 51.8 | ok 0.1 | ok 57.5 | 5/7 | 9/10 | 76.8 | 64.3 | 8.5 | 4.5 | BODY/COVER/rec4/READ Boxer 50.0 |
| v15_BX4 | ok 13.6 | X 64.9 | ok 37.5 | ok 47.6 / 48.3 / 51.7 / 52.3 | X 45.9 | ok 0.1 | ok 54.7 | 5/7 | 8/10 | 80.0 | 67.8 | 8.5 | 4.5 | TD/GUARD/rec4 Wrestler 37.5 |
| v15_BX5 | ok 14.0 | ok 66.3 | ok 37.5 | X 44.9 / 49.1 / 53.3 / 52.7 | X 44.0 | ok 0.1 | ok 54.2 | 5/7 | 7/10 | 80.8 | 68.0 | 8.5 | 4.5 | TD/GUARD/rec4 Wrestler 37.5 |

### Policies

| policy (score v LOOKAHEAD, seats swapped) | v15_CTL | v15_A2R | v15_BX1 | v15_BX2 | v15_BX3 | v15_BX4 | v15_BX5 |
|---|---:|---:|---:|---:|---:|---:|---:|
| HEAD/NEVER/rec4 | 12.3 | 10.0 | 11.5 | 11.3 | 12.8 | 11.5 | 10.3 |
| GREEDY | 27.3 | 25.5 | 26.0 | 27.5 | 28.7 | 25.8 | 25.5 |
| REACTIVE | 31.9 | 25.8 | 26.3 | 28.0 | 28.7 | 26.5 | 25.8 |
| LOOKAHEAD | 50.1 | 50.7 | 51.1 | 50.5 | 50.7 | 50.6 | 50.2 |
| FARM/FIRST/READ | 4.8 | 4.8 | 4.8 | 4.5 | 4.5 | 4.8 | 4.8 |
| PASSIVE/FIRST/rec4/READ | 1.3 | 1.3 | 1.3 | 1.3 | 1.3 | 1.3 | 1.3 |

### Fighters (row v column)

- v15_CTL: Boxer [v Kickboxer 47.2, v Wrestler 44.0, v BJJ 49.0]; Kickboxer [v Boxer 52.8, v Wrestler 46.0, v BJJ 50.0]; Wrestler [v Boxer 56.0, v Kickboxer 54.0, v BJJ 52.4]; BJJ [v Boxer 51.0, v Kickboxer 50.0, v Wrestler 47.6]
- v15_A2R: Boxer [v Kickboxer 43.3, v Wrestler 38.5, v BJJ 44.7]; Kickboxer [v Boxer 56.7, v Wrestler 45.8, v BJJ 45.2]; Wrestler [v Boxer 61.5, v Kickboxer 54.2, v BJJ 48.8]; BJJ [v Boxer 55.3, v Kickboxer 54.8, v Wrestler 51.2]
- v15_BX1: Boxer [v Kickboxer 47.5, v Wrestler 45.7, v BJJ 47.0]; Kickboxer [v Boxer 52.5, v Wrestler 45.8, v BJJ 45.2]; Wrestler [v Boxer 54.3, v Kickboxer 54.2, v BJJ 48.8]; BJJ [v Boxer 53.0, v Kickboxer 54.8, v Wrestler 51.2]
- v15_BX2: Boxer [v Kickboxer 51.8, v Wrestler 51.8, v BJJ 52.0]; Kickboxer [v Boxer 48.2, v Wrestler 45.8, v BJJ 45.2]; Wrestler [v Boxer 48.2, v Kickboxer 54.2, v BJJ 48.8]; BJJ [v Boxer 48.0, v Kickboxer 54.8, v Wrestler 51.2]
- v15_BX3: Boxer [v Kickboxer 60.0, v Wrestler 59.8, v BJJ 56.5]; Kickboxer [v Boxer 40.0, v Wrestler 45.8, v BJJ 45.2]; Wrestler [v Boxer 40.2, v Kickboxer 54.2, v BJJ 48.8]; BJJ [v Boxer 43.5, v Kickboxer 54.8, v Wrestler 51.2]
- v15_BX4: Boxer [v Kickboxer 47.8, v Wrestler 46.0, v BJJ 46.7]; Kickboxer [v Boxer 52.3, v Wrestler 45.8, v BJJ 45.2]; Wrestler [v Boxer 54.0, v Kickboxer 54.2, v BJJ 48.8]; BJJ [v Boxer 53.3, v Kickboxer 54.8, v Wrestler 51.2]
- v15_BX5: Boxer [v Kickboxer 44.7, v Wrestler 39.7, v BJJ 45.3]; Kickboxer [v Boxer 55.3, v Wrestler 45.8, v BJJ 45.2]; Wrestler [v Boxer 60.3, v Kickboxer 54.2, v BJJ 48.8]; BJJ [v Boxer 54.7, v Kickboxer 54.8, v Wrestler 51.2]

#### Fixed plans on v15_CTL (picked plans re-run on fresh seeds, v LOOKAHEAD)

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

#### Fixed plans on v15_A2R (picked plans re-run on fresh seeds, v LOOKAHEAD)

```
LOOKAHEAD               Boxer 45.0  Kickboxer 51.0  Wrestler 64.0  BJJ 45.5  max 64.0
TD/GUARD/rec4           Boxer 19.0  Kickboxer 18.0  Wrestler 37.5  BJJ 20.0  max 37.5
SETUP/FIRST/rec4/READ   Boxer 23.0  Kickboxer 36.0  Wrestler 15.5  BJJ 1.0  max 36.0
TD/COVER/rec4           Boxer 20.0  Kickboxer 13.0  Wrestler 35.0  BJJ 16.0  max 35.0
BODY/COVER/rec4/READ    Boxer 32.5  Kickboxer 24.5  Wrestler 13.0  BJJ 1.5  max 32.5
FEINT/FIRST/rec4/READ   Boxer 17.0  Kickboxer 30.0  Wrestler 27.0  BJJ 5.5  max 30.0
SUB/GUARD/rec4          Boxer 14.0  Kickboxer 14.0  Wrestler 29.0  BJJ 30.0  max 30.0
BODY/FIRST/rec4/READ    Boxer 29.0  Kickboxer 19.0  Wrestler 16.0  BJJ 6.0  max 29.0
MAX/FIRST/rec4/READ     Boxer 19.0  Kickboxer 20.0  Wrestler 28.0  BJJ 11.0  max 28.0
TD/BIG/rec4/READ        Boxer 10.0  Kickboxer 12.0  Wrestler 24.0  BJJ 12.0  max 24.0
MAX/GUARD/rec4          Boxer 24.0  Kickboxer 23.0  Wrestler 16.5  BJJ 8.0  max 24.0
METER/FIRST/rec4        Boxer 19.0  Kickboxer 0.0  Wrestler 21.0  BJJ 23.0  max 23.0
BODY/FIRST/rec4         Boxer 23.0  Kickboxer 15.0  Wrestler 14.5  BJJ 3.0  max 23.0
GREEDY                  Boxer 21.0  Kickboxer 19.0  Wrestler 23.0  BJJ 13.0  max 23.0
MAX/BIG/rec4/READ       Boxer 12.0  Kickboxer 15.0  Wrestler 21.0  BJJ 4.0  max 21.0
MAX/FIRST/rec4          Boxer 9.5  Kickboxer 16.0  Wrestler 20.0  BJJ 12.5  max 20.0
HEAD/FIRST/rec4         Boxer 17.0  Kickboxer 20.0  Wrestler 14.0  BJJ 7.0  max 20.0
FARM/FIRST/READ         Boxer 1.0  Kickboxer 4.5  Wrestler 8.5  BJJ 1.5  max 8.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 4.5  BJJ 1.0  max 4.5
FARM/BLOCK/READ         Boxer 0.0  Kickboxer 0.5  Wrestler 1.0  BJJ 0.0  max 1.0
```

#### Fixed plans on v15_BX1 (picked plans re-run on fresh seeds, v LOOKAHEAD)

```
LOOKAHEAD               Boxer 50.0  Kickboxer 50.0  Wrestler 62.0  BJJ 44.5  max 62.0
TD/GUARD/rec4           Boxer 25.0  Kickboxer 18.0  Wrestler 37.5  BJJ 20.0  max 37.5
SETUP/FIRST/rec4/READ   Boxer 26.0  Kickboxer 36.0  Wrestler 15.5  BJJ 1.0  max 36.0
TD/COVER/rec4           Boxer 22.0  Kickboxer 13.0  Wrestler 35.0  BJJ 16.0  max 35.0
BODY/COVER/rec4/READ    Boxer 35.0  Kickboxer 24.5  Wrestler 13.0  BJJ 1.5  max 35.0
FEINT/FIRST/rec4/READ   Boxer 20.0  Kickboxer 30.0  Wrestler 27.0  BJJ 5.5  max 30.0
SUB/GUARD/rec4          Boxer 16.0  Kickboxer 14.0  Wrestler 29.0  BJJ 30.0  max 30.0
MAX/GUARD/rec4          Boxer 29.0  Kickboxer 23.0  Wrestler 16.5  BJJ 8.0  max 29.0
BODY/FIRST/rec4/READ    Boxer 29.0  Kickboxer 19.0  Wrestler 16.0  BJJ 6.0  max 29.0
MAX/FIRST/rec4/READ     Boxer 19.0  Kickboxer 20.0  Wrestler 28.0  BJJ 11.0  max 28.0
BODY/FIRST/rec4         Boxer 25.0  Kickboxer 15.0  Wrestler 14.5  BJJ 3.0  max 25.0
TD/BIG/rec4/READ        Boxer 12.0  Kickboxer 12.0  Wrestler 24.0  BJJ 12.0  max 24.0
METER/FIRST/rec4        Boxer 20.0  Kickboxer 0.0  Wrestler 21.0  BJJ 23.0  max 23.0
HEAD/GUARD/rec4         Boxer 10.0  Kickboxer 13.0  Wrestler 23.0  BJJ 8.0  max 23.0
GREEDY                  Boxer 23.0  Kickboxer 19.0  Wrestler 23.0  BJJ 13.0  max 23.0
MAX/BIG/rec4/READ       Boxer 15.0  Kickboxer 15.0  Wrestler 21.0  BJJ 4.0  max 21.0
MAX/FIRST/rec4          Boxer 9.0  Kickboxer 16.0  Wrestler 20.0  BJJ 12.5  max 20.0
FARM/FIRST/READ         Boxer 1.0  Kickboxer 4.5  Wrestler 8.5  BJJ 1.5  max 8.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 4.5  BJJ 1.0  max 4.5
FARM/BLOCK/READ         Boxer 0.0  Kickboxer 0.5  Wrestler 1.0  BJJ 0.0  max 1.0
```

#### Fixed plans on v15_BX2 (picked plans re-run on fresh seeds, v LOOKAHEAD)

```
LOOKAHEAD               Boxer 49.0  Kickboxer 49.0  Wrestler 60.0  BJJ 46.5  max 60.0
BODY/COVER/rec4/READ    Boxer 46.0  Kickboxer 25.5  Wrestler 13.0  BJJ 1.5  max 46.0
BODY/FIRST/rec4/READ    Boxer 40.0  Kickboxer 18.0  Wrestler 16.0  BJJ 6.0  max 40.0
TD/GUARD/rec4           Boxer 26.0  Kickboxer 18.0  Wrestler 37.5  BJJ 20.0  max 37.5
TD/COVER/rec4           Boxer 28.0  Kickboxer 13.0  Wrestler 35.0  BJJ 16.0  max 35.0
BODY/GUARD/rec4/READ    Boxer 35.0  Kickboxer 25.0  Wrestler 13.0  BJJ 3.0  max 35.0
BODY/FIRST/rec4         Boxer 30.0  Kickboxer 15.0  Wrestler 14.5  BJJ 3.0  max 30.0
GREEDY                  Boxer 29.0  Kickboxer 19.0  Wrestler 23.0  BJJ 13.0  max 29.0
MAX/FIRST/rec4/READ     Boxer 23.0  Kickboxer 18.0  Wrestler 28.0  BJJ 11.0  max 28.0
FEINT/FIRST/rec4/READ   Boxer 22.0  Kickboxer 28.0  Wrestler 27.0  BJJ 5.5  max 28.0
METER/FIRST/rec4        Boxer 26.0  Kickboxer 0.0  Wrestler 21.0  BJJ 23.0  max 26.0
MAX/GUARD/rec4          Boxer 25.0  Kickboxer 23.0  Wrestler 16.5  BJJ 8.0  max 25.0
SUB/FIRST/rec4          Boxer 21.0  Kickboxer 11.5  Wrestler 24.5  BJJ 24.0  max 24.5
TD/BIG/rec4/READ        Boxer 13.0  Kickboxer 12.0  Wrestler 24.0  BJJ 12.0  max 24.0
BODY/NEVER/rec4         Boxer 24.0  Kickboxer 12.0  Wrestler 7.5  BJJ 2.0  max 24.0
MAX/FIRST/rec4          Boxer 14.5  Kickboxer 16.0  Wrestler 20.0  BJJ 12.5  max 20.0
FARM/FIRST/READ         Boxer 0.5  Kickboxer 4.5  Wrestler 8.5  BJJ 1.5  max 8.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 4.5  BJJ 1.0  max 4.5
FARM/BLOCK/READ         Boxer 0.0  Kickboxer 0.5  Wrestler 1.0  BJJ 0.0  max 1.0
```

#### Fixed plans on v15_BX3 (picked plans re-run on fresh seeds, v LOOKAHEAD)

```
LOOKAHEAD               Boxer 58.0  Kickboxer 46.0  Wrestler 56.0  BJJ 46.5  max 58.0
BODY/COVER/rec4/READ    Boxer 50.0  Kickboxer 25.5  Wrestler 13.0  BJJ 1.5  max 50.0
BODY/FIRST/rec4/READ    Boxer 44.0  Kickboxer 18.0  Wrestler 16.0  BJJ 6.0  max 44.0
TD/GUARD/rec4           Boxer 40.0  Kickboxer 18.0  Wrestler 37.5  BJJ 20.0  max 40.0
TD/FIRST/rec4           Boxer 28.0  Kickboxer 10.0  Wrestler 38.0  BJJ 22.0  max 38.0
GREEDY                  Boxer 36.0  Kickboxer 19.0  Wrestler 23.0  BJJ 13.0  max 36.0
TD/COVER/rec4           Boxer 35.0  Kickboxer 13.0  Wrestler 35.0  BJJ 16.0  max 35.0
MAX/GUARD/rec4          Boxer 32.0  Kickboxer 23.0  Wrestler 16.5  BJJ 8.0  max 32.0
FEINT/FIRST/rec4/READ   Boxer 25.0  Kickboxer 28.0  Wrestler 27.0  BJJ 5.5  max 28.0
MAX/FIRST/rec4/READ     Boxer 24.0  Kickboxer 18.0  Wrestler 28.0  BJJ 11.0  max 28.0
TD/FIRST/rec4/READ      Boxer 25.0  Kickboxer 12.0  Wrestler 28.0  BJJ 19.0  max 28.0
SUB/BLOCK/rec4          Boxer 26.0  Kickboxer 10.0  Wrestler 20.0  BJJ 22.0  max 26.0
BODY/BLOCK/rec4/READ    Boxer 26.0  Kickboxer 16.0  Wrestler 4.0  BJJ 5.0  max 26.0
HEAD/FIRST/rec4         Boxer 24.0  Kickboxer 20.0  Wrestler 14.0  BJJ 7.0  max 24.0
HEAD/GUARD/rec4         Boxer 19.5  Kickboxer 13.0  Wrestler 23.0  BJJ 8.0  max 23.0
TD/BLOCK/rec6           Boxer 21.0  Kickboxer 6.5  Wrestler 22.0  BJJ 9.0  max 22.0
FARM/FIRST/READ         Boxer 0.5  Kickboxer 4.5  Wrestler 8.5  BJJ 1.5  max 8.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 4.5  BJJ 1.0  max 4.5
FARM/BLOCK/READ         Boxer 0.0  Kickboxer 0.5  Wrestler 1.0  BJJ 0.0  max 1.0
```

#### Fixed plans on v15_BX4 (picked plans re-run on fresh seeds, v LOOKAHEAD)

```
LOOKAHEAD               Boxer 48.0  Kickboxer 50.0  Wrestler 62.0  BJJ 44.5  max 62.0
TD/GUARD/rec4           Boxer 23.0  Kickboxer 18.0  Wrestler 37.5  BJJ 20.0  max 37.5
SETUP/FIRST/rec4/READ   Boxer 27.0  Kickboxer 36.0  Wrestler 15.5  BJJ 1.0  max 36.0
TD/COVER/rec4           Boxer 22.0  Kickboxer 13.0  Wrestler 35.0  BJJ 16.0  max 35.0
BODY/COVER/rec4/READ    Boxer 35.0  Kickboxer 24.5  Wrestler 13.0  BJJ 1.5  max 35.0
FEINT/FIRST/rec4/READ   Boxer 21.0  Kickboxer 30.0  Wrestler 27.0  BJJ 5.5  max 30.0
MAX/GUARD/rec4          Boxer 30.0  Kickboxer 23.0  Wrestler 16.5  BJJ 8.0  max 30.0
SUB/GUARD/rec4          Boxer 15.0  Kickboxer 14.0  Wrestler 29.0  BJJ 30.0  max 30.0
BODY/FIRST/rec4/READ    Boxer 29.0  Kickboxer 19.0  Wrestler 16.0  BJJ 6.0  max 29.0
MAX/FIRST/rec4/READ     Boxer 19.0  Kickboxer 20.0  Wrestler 28.0  BJJ 11.0  max 28.0
BODY/FIRST/rec4         Boxer 25.0  Kickboxer 15.0  Wrestler 14.5  BJJ 3.0  max 25.0
TD/BIG/rec4/READ        Boxer 12.0  Kickboxer 12.0  Wrestler 24.0  BJJ 12.0  max 24.0
METER/FIRST/rec4        Boxer 21.0  Kickboxer 0.0  Wrestler 21.0  BJJ 23.0  max 23.0
HEAD/GUARD/rec4         Boxer 10.0  Kickboxer 13.0  Wrestler 23.0  BJJ 8.0  max 23.0
GREEDY                  Boxer 23.0  Kickboxer 19.0  Wrestler 23.0  BJJ 13.0  max 23.0
MAX/FIRST/rec4          Boxer 10.0  Kickboxer 16.0  Wrestler 20.0  BJJ 12.5  max 20.0
FARM/FIRST/READ         Boxer 1.0  Kickboxer 4.5  Wrestler 8.5  BJJ 1.5  max 8.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 4.5  BJJ 1.0  max 4.5
FARM/BLOCK/READ         Boxer 0.0  Kickboxer 0.5  Wrestler 1.0  BJJ 0.0  max 1.0
```

#### Fixed plans on v15_BX5 (picked plans re-run on fresh seeds, v LOOKAHEAD)

```
LOOKAHEAD               Boxer 46.0  Kickboxer 51.0  Wrestler 63.0  BJJ 45.5  max 63.0
TD/GUARD/rec4           Boxer 19.0  Kickboxer 18.0  Wrestler 37.5  BJJ 20.0  max 37.5
SETUP/FIRST/rec4/READ   Boxer 23.0  Kickboxer 36.0  Wrestler 15.5  BJJ 1.0  max 36.0
TD/COVER/rec4           Boxer 19.0  Kickboxer 13.0  Wrestler 35.0  BJJ 16.0  max 35.0
BODY/COVER/rec4/READ    Boxer 32.5  Kickboxer 24.5  Wrestler 13.0  BJJ 1.5  max 32.5
FEINT/FIRST/rec4/READ   Boxer 18.0  Kickboxer 30.0  Wrestler 27.0  BJJ 5.5  max 30.0
SUB/GUARD/rec4          Boxer 13.0  Kickboxer 14.0  Wrestler 29.0  BJJ 30.0  max 30.0
BODY/FIRST/rec4/READ    Boxer 29.0  Kickboxer 19.0  Wrestler 16.0  BJJ 6.0  max 29.0
TD/FIRST/rec4/READ      Boxer 11.0  Kickboxer 13.0  Wrestler 29.0  BJJ 20.0  max 29.0
MAX/FIRST/rec4/READ     Boxer 20.0  Kickboxer 20.0  Wrestler 28.0  BJJ 11.0  max 28.0
TD/BIG/rec4/READ        Boxer 10.0  Kickboxer 12.0  Wrestler 24.0  BJJ 12.0  max 24.0
MAX/GUARD/rec4          Boxer 24.0  Kickboxer 23.0  Wrestler 16.5  BJJ 8.0  max 24.0
METER/FIRST/rec4        Boxer 20.0  Kickboxer 0.0  Wrestler 21.0  BJJ 23.0  max 23.0
BODY/FIRST/rec4         Boxer 23.0  Kickboxer 15.0  Wrestler 14.5  BJJ 3.0  max 23.0
GREEDY                  Boxer 21.0  Kickboxer 19.0  Wrestler 23.0  BJJ 13.0  max 23.0
MAX/BIG/rec4/READ       Boxer 12.0  Kickboxer 15.0  Wrestler 21.0  BJJ 4.0  max 21.0
MAX/FIRST/rec4          Boxer 10.0  Kickboxer 16.0  Wrestler 20.0  BJJ 12.5  max 20.0
FARM/FIRST/READ         Boxer 1.0  Kickboxer 4.5  Wrestler 8.5  BJJ 1.5  max 8.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 4.5  BJJ 1.0  max 4.5
FARM/BLOCK/READ         Boxer 0.0  Kickboxer 0.5  Wrestler 1.0  BJJ 0.0  max 1.0
```
RESULT_ROW v15_CTL gates 9/10 finishes 55.8 premium 8.6 thinking 74.9
RESULT_ROW v15_A2R gates 7/10 finishes 54.0 premium 14.4 thinking 80.8
RESULT_ROW v15_BX1 gates 8/10 finishes 54.8 premium 13.6 thinking 79.9
RESULT_ROW v15_BX2 gates 9/10 finishes 56.9 premium 10.7 thinking 78.3
RESULT_ROW v15_BX3 gates 9/10 finishes 57.5 premium 9.7 thinking 76.8
RESULT_ROW v15_BX4 gates 8/10 finishes 54.7 premium 13.6 thinking 80.0
RESULT_ROW v15_BX5 gates 7/10 finishes 54.2 premium 14.0 thinking 80.8
