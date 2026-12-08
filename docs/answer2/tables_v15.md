### The arms v the control (LOOKAHEAD v LOOKAHEAD pairs for the game numbers; n in the header of each file)

| arm | release gates | Read premium | oracle v NOREAD | L v GREEDY (thinking) | best fixed plan (worst deck) | finishes | round 3 | decisions | draws | answers a defended turn | turns with 2 answers | second answers a bout (Basic Cover share) | Reads spent a bout | 3rd attack card: thrown a bout / answered / lands | 1st attack card lands | 2nd lands |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|---:|
| v15_CTL | 9/10 | 8.6 | 65.6 | 74.9 | 38.5 | 55.8 | 67.4 | 44.2 | 0.1 | 0.62 | 0.0% | 0.00 (0.0%) | 4.05 | 1.44 / 35.2% / 69.1% | 59.6% | 64.8% |
| v15_A2BC | 7/10 | 8.6 | 65.2 | 77.0 | 37.0 | 51.1 | 70.0 | 48.9 | 0.1 | 0.70 | 7.4% | 1.40 (100.0%) | 4.39 | 1.36 / 62.0% / 69.1% | 59.3% | 64.3% |
| v15_A2R | 7/10 | 14.4 | 66.6 | 80.8 | 37.5 | 54.0 | 68.2 | 45.9 | 0.1 | 0.70 | 8.5% | 1.60 (51.4%) | 4.94 | 1.40 / 63.1% / 65.7% | 59.6% | 62.7% |

### The release gates side by side

| gate | v15_CTL | v15_A2BC | v15_A2R |
|---|---|---|---|
| Round 3 reached 60-80% | PASS 67.4 | PASS 70.0 | PASS 68.2 |
| KO+TKO+SUB 45-60% | PASS 55.8 | PASS 51.1 | PASS 54.0 |
| Decision 38-52% | PASS 44.2 | PASS 48.9 | PASS 45.9 |
| Draws <= 2% | PASS 0.1 | PASS 0.1 | PASS 0.1 |
| First-activator decisive share <= 53% | FAIL 54.2 | FAIL 53.1 | FAIL 53.8 |
| Striker-first v grappler-first 47-53% | PASS strikers 47.3 | FAIL strikers 42.0 | FAIL strikers 43.5 |
| No pairing side > 60% | PASS Wrestler v Boxer 56.0 | FAIL Wrestler v Boxer 62.2 | FAIL Wrestler v Boxer 61.5 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer MAX/GUARD/rec4 31.0; Kickboxer SETUP/FIRST/rec4/READ 36.0; Wrestler TD/COVER/rec4 38.5; BJJ TD/GUARD/rec4 28.0 | PASS Boxer SETUP/FIRST/rec4/READ 24.0; Kickboxer SETUP/FIRST/rec4/READ 36.0; Wrestler METER/FIRST/rec4/READ 37.0; BJJ METER/FIRST/rec4/READ 34.0 | PASS Boxer BODY/COVER/rec4/READ 32.5; Kickboxer SETUP/FIRST/rec4/READ 36.0; Wrestler TD/GUARD/rec4 37.5; BJJ SUB/GUARD/rec4 30.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 58.6 (premium 8.6) | PASS 58.6 (premium 8.6) | PASS 64.4 (premium 14.4) |
| LOOKAHEAD v GREEDY >= 65% | PASS 74.9 | PASS 77.0 | PASS 80.8 |
| Each fighter 45-55% | PASS Boxer 47.5, Kickboxer 49.7, Wrestler 53.1, BJJ 49.6 | FAIL Boxer 43.0, Kickboxer 49.0, Wrestler 55.8, BJJ 52.2 | FAIL Boxer 44.1, Kickboxer 49.4, Wrestler 53.6, BJJ 52.8 |
| No fighter beats all three | FAIL Wrestler | FAIL Wrestler | FAIL BJJ |
| Finish rate 25-60% | PASS 55.8 | PASS 51.1 | PASS 54.0 |
| Most finishes in rounds 2-3 | PASS 81.6% of finishes | PASS 82.7% of finishes | PASS 80.8% of finishes |
| First activator 47-53% (score) | FAIL 54.2 | FAIL 53.1 | FAIL 53.8 |
| oracle v NOREAD >= 65 | PASS 65.6 | PASS 65.2 | PASS 66.6 |
| Read premium >= 8 | PASS 8.6 | PASS 8.6 | PASS 14.4 |
| release gates passed | 9/10 | 7/10 | 7/10 |
| READCARD1 bar passed | 7/7 | 5/7 | 5/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| v15_CTL | ok 8.6 | ok 65.6 | ok 38.5 | ok 47.5 / 49.7 / 53.1 / 49.6 | ok 47.3 | ok 0.1 | ok 55.8 | 7/7 | 9/10 | 74.9 | 67.4 | 8.5 | 4.5 | TD/COVER/rec4 Wrestler 38.5 |
| v15_A2BC | ok 8.6 | ok 65.2 | ok 37.0 | X 43.0 / 49.0 / 55.8 / 52.2 | X 42.0 | ok 0.1 | ok 51.1 | 5/7 | 7/10 | 77.0 | 70.0 | 9.5 | 4.0 | METER/FIRST/rec4/READ Wrestler 37.0 |
| v15_A2R | ok 14.4 | ok 66.6 | ok 37.5 | X 44.1 / 49.4 / 53.6 / 52.8 | X 43.5 | ok 0.1 | ok 54.0 | 5/7 | 7/10 | 80.8 | 68.2 | 8.5 | 4.5 | TD/GUARD/rec4 Wrestler 37.5 |

### Policies

| policy (score v LOOKAHEAD, seats swapped) | v15_CTL | v15_A2BC | v15_A2R |
|---|---:|---:|---:|
| HEAD/NEVER/rec4 | 12.3 | 7.8 | 10.0 |
| GREEDY | 27.3 | 25.3 | 25.5 |
| REACTIVE | 31.9 | 28.9 | 25.8 |
| LOOKAHEAD | 50.1 | 48.0 | 50.7 |
| FARM/FIRST/READ | 4.8 | 4.9 | 4.8 |
| PASSIVE/FIRST/rec4/READ | 1.3 | 1.3 | 1.3 |

### Fighters (row v column)

- v15_CTL: Boxer [v Kickboxer 47.2, v Wrestler 44.0, v BJJ 49.0]; Kickboxer [v Boxer 52.8, v Wrestler 46.0, v BJJ 50.0]; Wrestler [v Boxer 56.0, v Kickboxer 54.0, v BJJ 52.4]; BJJ [v Boxer 51.0, v Kickboxer 50.0, v Wrestler 47.6]
- v15_A2BC: Boxer [v Kickboxer 43.7, v Wrestler 37.8, v BJJ 40.7]; Kickboxer [v Boxer 56.3, v Wrestler 43.7, v BJJ 46.0]; Wrestler [v Boxer 62.2, v Kickboxer 56.3, v BJJ 54.7]; BJJ [v Boxer 59.3, v Kickboxer 54.0, v Wrestler 45.3]
- v15_A2R: Boxer [v Kickboxer 43.3, v Wrestler 38.5, v BJJ 44.7]; Kickboxer [v Boxer 56.7, v Wrestler 45.8, v BJJ 45.2]; Wrestler [v Boxer 61.5, v Kickboxer 54.2, v BJJ 48.8]; BJJ [v Boxer 55.3, v Kickboxer 54.8, v Wrestler 51.2]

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

#### Fixed plans on v15_A2BC (picked plans re-run on fresh seeds, v LOOKAHEAD)

```
LOOKAHEAD               Boxer 39.0  Kickboxer 43.0  Wrestler 60.0  BJJ 50.0  max 60.0
GREEDY                  Boxer 23.0  Kickboxer 26.0  Wrestler 46.0  BJJ 11.0  max 46.0
METER/FIRST/rec4/READ   Boxer 14.0  Kickboxer 1.0  Wrestler 37.0  BJJ 34.0  max 37.0
TD/COVER/rec4           Boxer 15.0  Kickboxer 10.0  Wrestler 36.5  BJJ 29.0  max 36.5
SETUP/FIRST/rec4/READ   Boxer 24.0  Kickboxer 36.0  Wrestler 18.5  BJJ 2.0  max 36.0
TD/FIRST/rec4/READ      Boxer 14.0  Kickboxer 10.0  Wrestler 34.0  BJJ 20.0  max 34.0
SUB/GUARD/rec4          Boxer 12.0  Kickboxer 14.0  Wrestler 33.5  BJJ 33.0  max 33.5
SUB/FIRST/rec4/READ     Boxer 12.0  Kickboxer 14.0  Wrestler 31.0  BJJ 28.0  max 31.0
SUB/FIRST/rec4          Boxer 15.0  Kickboxer 15.0  Wrestler 30.0  BJJ 22.0  max 30.0
MAX/FIRST/rec4/READ     Boxer 18.0  Kickboxer 13.0  Wrestler 29.0  BJJ 6.5  max 29.0
TD/GUARD/rec4           Boxer 18.5  Kickboxer 17.0  Wrestler 28.5  BJJ 24.0  max 28.5
BODY/FIRST/rec4         Boxer 24.0  Kickboxer 18.0  Wrestler 14.0  BJJ 2.0  max 24.0
CLINCH/FIRST/rec4/READ  Boxer 23.0  Kickboxer 3.0  Wrestler 23.0  BJJ 8.5  max 23.0
BODY/COVER/rec4         Boxer 23.0  Kickboxer 21.5  Wrestler 16.5  BJJ 10.5  max 23.0
MAX/GUARD/rec4          Boxer 16.0  Kickboxer 23.0  Wrestler 20.0  BJJ 12.0  max 23.0
BODY/FIRST/rec4/READ    Boxer 22.0  Kickboxer 21.0  Wrestler 15.5  BJJ 7.5  max 22.0
TD/BIG/rec4/READ        Boxer 9.0  Kickboxer 11.0  Wrestler 21.0  BJJ 12.0  max 21.0
COMBO/FIRST/rec4/READ   Boxer 17.0  Kickboxer 8.0  Wrestler 21.0  BJJ 10.0  max 21.0
FARM/FIRST/READ         Boxer 0.5  Kickboxer 8.5  Wrestler 9.5  BJJ 4.0  max 9.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 4.0  BJJ 1.0  max 4.0
FARM/BLOCK/READ         Boxer 0.0  Kickboxer 0.0  Wrestler 1.0  BJJ 0.0  max 1.0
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
RESULT_ROW v15_CTL gates 9/10 finishes 55.8 premium 8.6 thinking 74.9
RESULT_ROW v15_A2BC gates 7/10 finishes 51.1 premium 8.6 thinking 77.0
RESULT_ROW v15_A2R gates 7/10 finishes 54.0 premium 14.4 thinking 80.8
