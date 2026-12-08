### The arms v the control (LOOKAHEAD v LOOKAHEAD pairs for the game numbers; n in the header of each file)

| arm | release gates | Read premium | oracle v NOREAD | L v GREEDY (thinking) | best fixed plan (worst deck) | finishes | round 3 | decisions | draws | answers a defended turn | turns with 2 answers | second answers a bout (Basic Cover share) | Reads spent a bout | 3rd attack card: thrown a bout / answered / lands | 1st attack card lands | 2nd lands |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|---:|
| v14_CTL | 9/10 | 9.9 | 68.6 | 76.8 | 40.0 | 57.6 | 67.6 | 42.2 | 0.2 | 0.58 | 0.0% | 0.00 (0.0%) | 3.88 | 1.98 / 35.9% / 68.3% | 60.1% | 64.3% |
| v14_A2 | 9/10 | 12.3 | 68.2 | 76.2 | 30.0 | 51.0 | 71.7 | 48.8 | 0.2 | 0.71 | 12.2% | 2.37 (87.0%) | 4.17 | 1.93 / 60.3% / 67.7% | 59.5% | 64.4% |
| v14_A2B1 | 9/10 | 12.4 | 69.7 | 76.9 | 43.0 | 55.3 | 70.0 | 44.5 | 0.1 | 0.61 | 2.9% | 0.54 (64.8%) | 4.03 | 1.96 / 39.4% / 68.2% | 59.3% | 64.7% |
| v14_A2BC | 10/10 | 12.6 | 66.7 | 76.0 | 34.0 | 50.8 | 73.0 | 49.1 | 0.2 | 0.70 | 11.4% | 2.23 (100.0%) | 4.38 | 1.91 / 60.2% / 68.8% | 59.4% | 64.5% |
| v14_A2R | 9/10 | 16.8 | 73.0 | 80.4 | 33.0 | 54.0 | 69.4 | 45.8 | 0.2 | 0.70 | 11.1% | 2.10 (77.9%) | 5.24 | 1.97 / 57.5% / 65.6% | 59.9% | 63.3% |

### The release gates side by side

| gate | v14_CTL | v14_A2 | v14_A2B1 | v14_A2BC | v14_A2R |
|---|---|---|---|---|---|
| Round 3 reached 60-80% | PASS 67.6 | PASS 71.7 | PASS 70.0 | PASS 73.0 | PASS 69.4 |
| KO+TKO+SUB 45-60% | PASS 57.6 | PASS 51.0 | PASS 55.3 | PASS 50.8 | PASS 54.0 |
| Decision 38-52% | PASS 42.2 | PASS 48.8 | PASS 44.5 | PASS 49.1 | PASS 45.8 |
| Draws <= 2% | PASS 0.2 | PASS 0.2 | PASS 0.1 | PASS 0.2 | PASS 0.2 |
| First-activator decisive share <= 53% | FAIL 54.5 | FAIL 53.3 | FAIL 54.5 | PASS 52.5 | FAIL 53.4 |
| Striker-first v grappler-first 47-53% | PASS strikers 51.4 | PASS strikers 50.2 | PASS strikers 52.2 | PASS strikers 50.2 | PASS strikers 48.1 |
| No pairing side > 60% | PASS Wrestler v BJJ 54.9 | PASS Boxer v Kickboxer 54.2 | PASS Kickboxer v Wrestler 55.3 | PASS Wrestler v Boxer 55.8 | PASS Boxer v Kickboxer 57.7 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer BODY/FIRST/rec4/READ 40.0; Kickboxer FEINT/FIRST/rec4/READ 34.0; Wrestler SUB/FIRST/rec4/READ 29.0; BJJ SUB/FIRST/rec4/READ 30.0 | PASS Boxer BODY/FIRST/rec4 30.0; Kickboxer SETUP/FIRST/rec4/READ 30.0; Wrestler TD/FIRST/rec4/READ 24.0; BJJ TD/FIRST/rec4 27.0 | PASS Boxer BODY/BLOCK/rec4/READ 43.0; Kickboxer SETUP/FIRST/rec4/READ 33.0; Wrestler TD/FIRST/rec4/READ 27.5; BJJ TD/FIRST/rec4/READ 23.0 | PASS Boxer BODY/FIRST/rec4 34.0; Kickboxer HEAD/FIRST/rec4 25.5; Wrestler SUB/FIRST/rec4 28.0; BJJ SUB/FIRST/rec4 25.0 | PASS Boxer BODY/FIRST/rec4/READ 33.0; Kickboxer BODY/FIRST/rec4 26.0; Wrestler SUB/FIRST/rec4/READ 26.0; BJJ SUB/FIRST/rec4/READ 29.5 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 59.9 (premium 9.9) | PASS 62.3 (premium 12.3) | PASS 62.4 (premium 12.4) | PASS 62.6 (premium 12.6) | PASS 66.8 (premium 16.8) |
| LOOKAHEAD v GREEDY >= 65% | PASS 76.8 | PASS 76.2 | PASS 76.9 | PASS 76.0 | PASS 80.4 |
| Each fighter 45-55% | PASS Boxer 50.3, Kickboxer 51.1, Wrestler 51.9, BJJ 46.7 | PASS Boxer 49.9, Kickboxer 50.3, Wrestler 49.5, BJJ 50.2 | PASS Boxer 51.6, Kickboxer 50.6, Wrestler 49.5, BJJ 48.3 | PASS Boxer 49.4, Kickboxer 50.7, Wrestler 50.0, BJJ 49.8 | PASS Boxer 50.9, Kickboxer 47.2, Wrestler 50.7, BJJ 51.2 |
| No fighter beats all three | PASS none | PASS none | PASS none | PASS none | FAIL BJJ |
| Finish rate 25-60% | PASS 57.6 | PASS 51.0 | PASS 55.3 | PASS 50.8 | PASS 54.0 |
| Most finishes in rounds 2-3 | PASS 85.7% of finishes | PASS 86.5% of finishes | PASS 86.8% of finishes | PASS 87.6% of finishes | PASS 86.2% of finishes |
| First activator 47-53% (score) | FAIL 54.5 | FAIL 53.3 | FAIL 54.4 | PASS 52.5 | FAIL 53.3 |
| oracle v NOREAD >= 65 | PASS 68.6 | PASS 68.2 | PASS 69.7 | PASS 66.7 | PASS 73.0 |
| Read premium >= 8 | PASS 9.9 | PASS 12.3 | PASS 12.4 | PASS 12.6 | PASS 16.8 |
| release gates passed | 9/10 | 9/10 | 9/10 | 10/10 | 9/10 |
| READCARD1 bar passed | 7/7 | 7/7 | 7/7 | 7/7 | 7/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| v14_CTL | ok 9.9 | ok 68.6 | ok 40.0 | ok 50.3 / 51.1 / 51.9 / 46.7 | ok 51.4 | ok 0.2 | ok 57.6 | 7/7 | 9/10 | 76.8 | 67.6 | 8.5 | 3.5 | BODY/FIRST/rec4/READ Boxer 40.0 |
| v14_A2 | ok 12.3 | ok 68.2 | ok 30.0 | ok 49.9 / 50.3 / 49.5 / 50.2 | ok 50.2 | ok 0.2 | ok 51.0 | 7/7 | 9/10 | 76.2 | 71.7 | 7.5 | 4.0 | BODY/FIRST/rec4 Boxer 30.0 |
| v14_A2B1 | ok 12.4 | ok 69.7 | ok 43.0 | ok 51.6 / 50.6 / 49.5 / 48.3 | ok 52.2 | ok 0.1 | ok 55.3 | 7/7 | 9/10 | 76.9 | 70.0 | 7.5 | 3.5 | BODY/BLOCK/rec4/READ Boxer 43.0 |
| v14_A2BC | ok 12.6 | ok 66.7 | ok 34.0 | ok 49.4 / 50.7 / 50.0 / 49.8 | ok 50.2 | ok 0.2 | ok 50.8 | 7/7 | 10/10 | 76.0 | 73.0 | 6.5 | 4.5 | BODY/FIRST/rec4 Boxer 34.0 |
| v14_A2R | ok 16.8 | ok 73.0 | ok 33.0 | ok 50.9 / 47.2 / 50.7 / 51.2 | ok 48.1 | ok 0.2 | ok 54.0 | 7/7 | 9/10 | 80.4 | 69.4 | 8.5 | 3.5 | BODY/FIRST/rec4/READ Boxer 33.0 |

### Policies

| policy (score v LOOKAHEAD, seats swapped) | v14_CTL | v14_A2 | v14_A2B1 | v14_A2BC | v14_A2R |
|---|---:|---:|---:|---:|---:|
| HEAD/NEVER/rec4 | 11.3 | 8.3 | 12.0 | 7.5 | 8.0 |
| GREEDY | 18.4 | 19.3 | 21.8 | 22.8 | 15.5 |
| REACTIVE | 24.6 | 24.6 | 26.5 | 25.8 | 21.9 |
| LOOKAHEAD | 51.4 | 50.5 | 51.1 | 49.8 | 53.3 |
| FARM/FIRST/READ | 2.5 | 3.3 | 3.4 | 3.0 | 2.5 |
| PASSIVE/FIRST/rec4/READ | 1.0 | 0.8 | 0.8 | 1.0 | 1.0 |

### Fighters (row v column)

- v14_CTL: Boxer [v Kickboxer 51.5, v Wrestler 45.8, v BJJ 53.8]; Kickboxer [v Boxer 48.5, v Wrestler 51.7, v BJJ 54.3]; Wrestler [v Boxer 54.2, v Kickboxer 48.3, v BJJ 54.9]; BJJ [v Boxer 46.2, v Kickboxer 45.7, v Wrestler 45.1]
- v14_A2: Boxer [v Kickboxer 54.2, v Wrestler 46.8, v BJJ 48.5]; Kickboxer [v Boxer 45.8, v Wrestler 54.2, v BJJ 51.3]; Wrestler [v Boxer 53.2, v Kickboxer 45.8, v BJJ 49.2]; BJJ [v Boxer 51.5, v Kickboxer 48.7, v Wrestler 50.8]
- v14_A2B1: Boxer [v Kickboxer 54.3, v Wrestler 47.2, v BJJ 54.8]; Kickboxer [v Boxer 45.7, v Wrestler 55.3, v BJJ 51.5]; Wrestler [v Boxer 52.8, v Kickboxer 44.7, v BJJ 50.5]; BJJ [v Boxer 45.2, v Kickboxer 48.5, v Wrestler 49.5]
- v14_A2BC: Boxer [v Kickboxer 51.8, v Wrestler 44.3, v BJJ 51.7]; Kickboxer [v Boxer 48.2, v Wrestler 53.3, v BJJ 51.5]; Wrestler [v Boxer 55.8, v Kickboxer 46.7, v BJJ 47.8]; BJJ [v Boxer 48.3, v Kickboxer 48.5, v Wrestler 52.3]
- v14_A2R: Boxer [v Kickboxer 57.7, v Wrestler 47.0, v BJJ 48.8]; Kickboxer [v Boxer 42.3, v Wrestler 48.5, v BJJ 48.0]; Wrestler [v Boxer 53.0, v Kickboxer 51.5, v BJJ 48.2]; BJJ [v Boxer 51.2, v Kickboxer 52.0, v Wrestler 51.8]

#### Fixed plans on v14_CTL (picked plans re-run on fresh seeds, v LOOKAHEAD)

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

#### Fixed plans on v14_A2 (picked plans re-run on fresh seeds, v LOOKAHEAD)

```
LOOKAHEAD               Boxer 60.0  Kickboxer 47.0  Wrestler 55.0  BJJ 51.0  max 60.0
BODY/FIRST/rec4         Boxer 30.0  Kickboxer 22.0  Wrestler 11.5  BJJ 3.0  max 30.0
SETUP/FIRST/rec4/READ   Boxer 23.0  Kickboxer 30.0  Wrestler 16.5  BJJ 4.0  max 30.0
GREEDY                  Boxer 23.0  Kickboxer 18.0  Wrestler 30.0  BJJ 10.0  max 30.0
BODY/BLOCK/rec6         Boxer 29.0  Kickboxer 16.0  Wrestler 5.0  BJJ 5.0  max 29.0
TD/FIRST/rec4           Boxer 19.0  Kickboxer 5.0  Wrestler 23.0  BJJ 27.0  max 27.0
SUB/FIRST/rec4          Boxer 10.0  Kickboxer 9.0  Wrestler 21.0  BJJ 27.0  max 27.0
BODY/BIG/rec4           Boxer 26.0  Kickboxer 18.0  Wrestler 4.0  BJJ 4.0  max 26.0
TD/FIRST/rec4/READ      Boxer 11.0  Kickboxer 7.0  Wrestler 24.0  BJJ 20.0  max 24.0
BODY/BLOCK/rec0         Boxer 24.0  Kickboxer 16.0  Wrestler 5.5  BJJ 3.0  max 24.0
HEAD/FIRST/rec4         Boxer 17.0  Kickboxer 19.0  Wrestler 14.0  BJJ 17.0  max 19.0
HEAD/FIRST/rec4/READ    Boxer 16.0  Kickboxer 17.0  Wrestler 17.5  BJJ 11.0  max 17.5
TD/BLOCK/rec4/READ      Boxer 12.0  Kickboxer 9.0  Wrestler 16.0  BJJ 9.0  max 16.0
TD/BLOCK/rec6           Boxer 8.0  Kickboxer 5.0  Wrestler 15.0  BJJ 11.0  max 15.0
COMBO/FIRST/rec4/READ   Boxer 12.0  Kickboxer 7.0  Wrestler 15.0  BJJ 9.0  max 15.0
MAX/FIRST/rec4          Boxer 15.0  Kickboxer 14.0  Wrestler 14.0  BJJ 9.5  max 15.0
FARM/FIRST/READ         Boxer 0.5  Kickboxer 5.0  Wrestler 7.5  BJJ 1.5  max 7.5
PASSIVE/FIRST/rec4/READ Boxer 1.5  Kickboxer 0.0  Wrestler 4.0  BJJ 1.0  max 4.0
FARM/BLOCK/READ         Boxer 1.5  Kickboxer 0.5  Wrestler 1.0  BJJ 0.5  max 1.5
```

#### Fixed plans on v14_A2B1 (picked plans re-run on fresh seeds, v LOOKAHEAD)

```
LOOKAHEAD               Boxer 55.0  Kickboxer 54.0  Wrestler 52.0  BJJ 48.0  max 55.0
BODY/BLOCK/rec4/READ    Boxer 43.0  Kickboxer 13.0  Wrestler 5.0  BJJ 4.0  max 43.0
BODY/FIRST/rec4/READ    Boxer 36.0  Kickboxer 24.0  Wrestler 16.0  BJJ 7.0  max 36.0
SETUP/FIRST/rec4/READ   Boxer 33.0  Kickboxer 33.0  Wrestler 16.5  BJJ 4.0  max 33.0
BODY/FIRST/rec4         Boxer 29.0  Kickboxer 25.0  Wrestler 11.5  BJJ 4.0  max 29.0
TD/FIRST/rec4/READ      Boxer 15.0  Kickboxer 7.0  Wrestler 27.5  BJJ 23.0  max 27.5
COMBO/FIRST/rec4/READ   Boxer 17.0  Kickboxer 5.0  Wrestler 27.0  BJJ 8.0  max 27.0
HEAD/FIRST/rec4/READ    Boxer 16.0  Kickboxer 26.5  Wrestler 19.5  BJJ 11.0  max 26.5
FEINT/FIRST/rec4/READ   Boxer 26.0  Kickboxer 24.0  Wrestler 17.5  BJJ 9.0  max 26.0
GREEDY                  Boxer 23.0  Kickboxer 26.0  Wrestler 26.0  BJJ 11.0  max 26.0
BODY/BIG/rec4/READ      Boxer 20.0  Kickboxer 20.0  Wrestler 10.0  BJJ 3.0  max 20.0
HEAD/FIRST/rec4         Boxer 19.0  Kickboxer 18.0  Wrestler 14.0  BJJ 16.0  max 19.0
MAX/FIRST/rec4          Boxer 17.0  Kickboxer 18.0  Wrestler 16.0  BJJ 11.5  max 18.0
MAX/BLOCK/rec4          Boxer 9.0  Kickboxer 16.0  Wrestler 12.0  BJJ 6.0  max 16.0
TD/BLOCK/rec4/READ      Boxer 16.0  Kickboxer 8.0  Wrestler 12.0  BJJ 11.0  max 16.0
LEGS/BLOCK/rec4/READ    Boxer 11.0  Kickboxer 6.0  Wrestler 3.5  BJJ 4.0  max 11.0
FARM/FIRST/READ         Boxer 0.5  Kickboxer 3.5  Wrestler 7.5  BJJ 1.0  max 7.5
PASSIVE/FIRST/rec4/READ Boxer 1.5  Kickboxer 0.0  Wrestler 3.5  BJJ 1.0  max 3.5
FARM/BLOCK/READ         Boxer 0.5  Kickboxer 0.5  Wrestler 1.0  BJJ 0.5  max 1.0
```

#### Fixed plans on v14_A2BC (picked plans re-run on fresh seeds, v LOOKAHEAD)

```
LOOKAHEAD               Boxer 52.0  Kickboxer 50.0  Wrestler 50.0  BJJ 44.0  max 52.0
BODY/FIRST/rec4         Boxer 34.0  Kickboxer 23.0  Wrestler 12.5  BJJ 3.0  max 34.0
BODY/FIRST/rec4/READ    Boxer 33.0  Kickboxer 25.0  Wrestler 15.5  BJJ 7.0  max 33.0
GREEDY                  Boxer 21.0  Kickboxer 21.0  Wrestler 29.0  BJJ 12.0  max 29.0
BODY/BLOCK/rec4/READ    Boxer 28.0  Kickboxer 12.0  Wrestler 4.0  BJJ 5.0  max 28.0
SUB/FIRST/rec4          Boxer 10.0  Kickboxer 9.0  Wrestler 28.0  BJJ 25.0  max 28.0
BODY/BIG/rec4           Boxer 27.0  Kickboxer 19.0  Wrestler 4.0  BJJ 4.0  max 27.0
TD/FIRST/rec4           Boxer 21.0  Kickboxer 6.0  Wrestler 26.0  BJJ 24.0  max 26.0
TD/FIRST/rec4/READ      Boxer 12.0  Kickboxer 6.0  Wrestler 26.0  BJJ 22.0  max 26.0
HEAD/FIRST/rec4         Boxer 18.0  Kickboxer 25.5  Wrestler 20.0  BJJ 15.0  max 25.5
MAX/FIRST/rec4/READ     Boxer 16.0  Kickboxer 16.0  Wrestler 21.0  BJJ 8.0  max 21.0
CLINCH/FIRST/rec4       Boxer 17.0  Kickboxer 3.0  Wrestler 20.0  BJJ 6.5  max 20.0
COMBO/FIRST/rec4/READ   Boxer 14.0  Kickboxer 7.0  Wrestler 18.0  BJJ 10.0  max 18.0
HEAD/FIRST/rec4/READ    Boxer 18.0  Kickboxer 11.0  Wrestler 15.5  BJJ 12.0  max 18.0
MAX/BIG/rec4/READ       Boxer 10.0  Kickboxer 15.0  Wrestler 16.0  BJJ 5.0  max 16.0
HEAD/BIG/rec4           Boxer 11.0  Kickboxer 13.0  Wrestler 4.0  BJJ 4.0  max 13.0
FARM/FIRST/READ         Boxer 0.5  Kickboxer 6.5  Wrestler 6.5  BJJ 1.5  max 6.5
PASSIVE/FIRST/rec4/READ Boxer 1.5  Kickboxer 0.0  Wrestler 4.5  BJJ 2.0  max 4.5
FARM/BLOCK/READ         Boxer 0.5  Kickboxer 0.5  Wrestler 1.0  BJJ 0.5  max 1.0
```

#### Fixed plans on v14_A2R (picked plans re-run on fresh seeds, v LOOKAHEAD)

```
LOOKAHEAD               Boxer 52.0  Kickboxer 43.0  Wrestler 58.0  BJJ 53.0  max 58.0
BODY/FIRST/rec4/READ    Boxer 33.0  Kickboxer 22.0  Wrestler 14.5  BJJ 6.0  max 33.0
BODY/FIRST/rec4         Boxer 32.0  Kickboxer 26.0  Wrestler 13.5  BJJ 5.0  max 32.0
SUB/FIRST/rec4/READ     Boxer 13.0  Kickboxer 9.0  Wrestler 26.0  BJJ 29.5  max 29.5
BODY/BIG/rec4           Boxer 28.0  Kickboxer 16.0  Wrestler 4.0  BJJ 4.0  max 28.0
BODY/BLOCK/rec4/READ    Boxer 26.5  Kickboxer 14.0  Wrestler 3.5  BJJ 6.0  max 26.5
GREEDY                  Boxer 21.0  Kickboxer 19.0  Wrestler 25.5  BJJ 16.0  max 25.5
BODY/BLOCK/rec0         Boxer 25.0  Kickboxer 13.0  Wrestler 7.5  BJJ 2.0  max 25.0
CLINCH/FIRST/rec4/READ  Boxer 12.0  Kickboxer 4.0  Wrestler 25.0  BJJ 8.0  max 25.0
HEAD/FIRST/rec4         Boxer 23.0  Kickboxer 19.0  Wrestler 13.0  BJJ 12.5  max 23.0
MAX/FIRST/rec4/READ     Boxer 18.0  Kickboxer 19.0  Wrestler 22.0  BJJ 8.0  max 22.0
SUB/FIRST/rec4          Boxer 16.0  Kickboxer 7.0  Wrestler 17.0  BJJ 22.0  max 22.0
HEAD/FIRST/rec4/READ    Boxer 16.0  Kickboxer 20.0  Wrestler 18.5  BJJ 7.0  max 20.0
BODY/BIG/rec4/READ      Boxer 18.0  Kickboxer 15.0  Wrestler 10.0  BJJ 2.5  max 18.0
COMBO/FIRST/rec4/READ   Boxer 12.0  Kickboxer 2.0  Wrestler 16.0  BJJ 8.5  max 16.0
MAX/BIG/rec4            Boxer 11.0  Kickboxer 8.0  Wrestler 8.5  BJJ 4.0  max 11.0
FARM/FIRST/READ         Boxer 1.5  Kickboxer 6.0  Wrestler 8.5  BJJ 1.0  max 8.5
PASSIVE/FIRST/rec4/READ Boxer 1.5  Kickboxer 0.0  Wrestler 3.5  BJJ 1.0  max 3.5
FARM/BLOCK/READ         Boxer 0.0  Kickboxer 0.5  Wrestler 1.0  BJJ 0.0  max 1.0
```
RESULT_ROW v14_CTL gates 9/10 finishes 57.6 premium 9.9 thinking 76.8
RESULT_ROW v14_A2 gates 9/10 finishes 51.0 premium 12.3 thinking 76.2
RESULT_ROW v14_A2B1 gates 9/10 finishes 55.3 premium 12.4 thinking 76.9
RESULT_ROW v14_A2BC gates 10/10 finishes 50.8 premium 12.6 thinking 76.0
RESULT_ROW v14_A2R gates 9/10 finishes 54.0 premium 16.8 thinking 80.4
