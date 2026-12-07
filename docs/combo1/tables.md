### COMBO1 bar (files: E:/FightCamp/wt_tmp/COMBO1)

| arm | release gates (>= 9) | Read premium (>= 8) | oracle (>= 65) | best fixed plan (<= 60) | each fighter 45-55 | strikers v grapplers 47-53 | finishes 45-60 | draws <= 2 | L v GREEDY (> V14) | COUNT used | LINK used | BCAST used | plans changed (>= 20) | best combo plan | damage R1 / R2 / R3 |
|---|---:|---:|---:|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| LINKF | ok 9/10 | ok 9.6 | ok 68.2 | ok 36.6 BODY/FIRST/rec4/READ (Boxer) | ok 51.8 / 50.8 / 51.3 / 46.0 | ok 52.7 | ok 58.4 | ok 0.2 | ok 78.5 | - | ok 56.9 | - | X 3.4 | COUNT/FIRST/rec4/READ 26.5 | 10.1 / 5.8 / 4.4 |
| V14 | ok 9/10 | ok 10.1 | ok 68.9 | ok 40.0 BODY/FIRST/rec4/READ (Boxer) | ok 50.7 / 50.6 / 52.5 / 46.2 | ok 51.3 | ok 56.3 | ok 0.2 | 76.6 | - | - | - | - | COUNT/FIRST/rec4/READ 29.0 | 9.8 / 5.7 / 4.2 |

### Combo events per bout (LOOKAHEAD v LOOKAHEAD, both fighters)

| arm | count charged a bout | count fired | links fired (both landed) | link buffs applied | link "open" downgrades | feint broadcasts | blocked neighbours paid | COUNT used by Boxer / Kickboxer / Wrestler / BJJ | LINK used by ... | BCAST used by ... |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|
| LINKF | 0.00 | 0.00 | 0.83 | 1.25 | 0.00 | 0.00 | 0.00 | 0.0 / 0.0 / 0.0 / 0.0 | 43.0 / 7.0 / 24.0 / 58.9 | 0.0 / 0.0 / 0.0 / 0.0 |
| V14 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.0 / 0.0 / 0.0 / 0.0 | 0.0 / 0.0 / 0.0 / 0.0 | 0.0 / 0.0 / 0.0 / 0.0 |

### Release gates side by side

| gate | LINKF | V14 |
|---|---|---|
| Round 3 reached 60-80% | PASS 66.8 | PASS 67.9 |
| KO+TKO+SUB 45-60% | PASS 58.4 | PASS 56.3 |
| Decision 38-52% | PASS 41.4 | PASS 43.5 |
| Draws <= 2% | PASS 0.2 | PASS 0.2 |
| First-activator decisive share <= 53% | FAIL 53.8 | FAIL 54.0 |
| Striker-first v grappler-first 47-53% | PASS strikers 52.7 | PASS strikers 51.3 |
| No pairing side > 60% | PASS Boxer v BJJ 56.5 | PASS Boxer v BJJ 56.7 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer BODY/FIRST/rec4/READ 36.6; Kickboxer BODY/FIRST/rec4/READ 26.1; Wrestler TD/FIRST/rec4 27.5; BJJ SUB/FIRST/rec4/READ 24.3 | PASS Boxer BODY/FIRST/rec4/READ 40.0; Kickboxer HEAD/FIRST/rec4/READ 30.0; Wrestler HEAD/FIRST/rec4/READ 31.5; BJJ TD/FIRST/rec4/READ 27.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 59.6 (premium 9.6) | PASS 60.1 (premium 10.1) |
| LOOKAHEAD v GREEDY >= 65% | PASS 78.5 | PASS 76.6 |
| Each fighter 45-55% | PASS Boxer 51.8, Kickboxer 50.8, Wrestler 51.3, BJJ 46.0 | PASS Boxer 50.7, Kickboxer 50.6, Wrestler 52.5, BJJ 46.2 |
| No fighter beats all three | PASS none | PASS none |
| Finish rate 25-60% | PASS 58.4 | PASS 56.3 |
| Most finishes in rounds 2-3 | PASS 85.5% of finishes | PASS 85.3% of finishes |
| First activator 47-53% (score) | FAIL 53.8 | FAIL 54.0 |
| oracle v NOREAD >= 65 | PASS 68.2 | PASS 68.9 |
| Read premium >= 8 | PASS 9.6 | PASS 10.1 |
| release gates passed | 9/10 | 9/10 |
| READCARD1 bar passed | 7/7 | 7/7 |

### Fighters (row v column)

- LINKF: Boxer [v Kickboxer 53.7, v Wrestler 47.2, v BJJ 56.5]; Kickboxer [v Boxer 46.3, v Wrestler 52.6, v BJJ 54.4]; Wrestler [v Boxer 52.8, v Kickboxer 47.4, v BJJ 55.0]; BJJ [v Boxer 43.5, v Kickboxer 45.6, v Wrestler 45.0]
- V14: Boxer [v Kickboxer 52.3, v Wrestler 44.0, v BJJ 56.7]; Kickboxer [v Boxer 47.7, v Wrestler 50.7, v BJJ 54.0]; Wrestler [v Boxer 56.0, v Kickboxer 49.3, v BJJ 54.7]; BJJ [v Boxer 43.3, v Kickboxer 46.0, v Wrestler 45.3]

#### Fixed plans on LINKF (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 48.9  Kickboxer 48.5  Wrestler 49.8  BJJ 45.6  max 49.8
BODY/FIRST/rec4/READ    Boxer 36.6  Kickboxer 26.1  Wrestler 11.5  BJJ 7.1  max 36.6
BODY/FIRST/rec4         Boxer 32.0  Kickboxer 24.0  Wrestler 11.1  BJJ 6.8  max 32.0
BODY/BLOCK/rec4         Boxer 31.3  Kickboxer 20.3  Wrestler 5.9  BJJ 2.3  max 31.3
BODY/BLOCK/rec6         Boxer 31.0  Kickboxer 19.4  Wrestler 5.5  BJJ 2.8  max 31.0
BODY/NEVER/rec4         Boxer 30.5  Kickboxer 21.0  Wrestler 5.5  BJJ 2.5  max 30.5
GREEDY                  Boxer 29.0  Kickboxer 25.0  Wrestler 25.8  BJJ 12.9  max 29.0
TD/FIRST/rec4           Boxer 16.3  Kickboxer 8.0  Wrestler 27.5  BJJ 19.6  max 27.5
SUB/FIRST/rec4/READ     Boxer 20.0  Kickboxer 11.5  Wrestler 27.4  BJJ 24.3  max 27.4
COUNT/FIRST/rec4/READ   Boxer 19.6  Kickboxer 17.6  Wrestler 26.5  BJJ 14.8  max 26.5
SETUP/FIRST/rec4/READ   Boxer 26.0  Kickboxer 22.8  Wrestler 9.8  BJJ 1.5  max 26.0
BODY/BIG/rec4/READ      Boxer 26.0  Kickboxer 19.8  Wrestler 6.3  BJJ 3.0  max 26.0
LINK/FIRST/rec4/READ    Boxer 25.9  Kickboxer 18.5  Wrestler 21.0  BJJ 20.5  max 25.9
MAX/FIRST/rec4/READ     Boxer 24.0  Kickboxer 25.3  Wrestler 20.8  BJJ 9.0  max 25.3
HEAD/FIRST/rec4/READ    Boxer 19.8  Kickboxer 21.8  Wrestler 23.4  BJJ 8.3  max 23.4
COMBO/FIRST/rec4/READ   Boxer 22.0  Kickboxer 4.5  Wrestler 21.5  BJJ 8.8  max 22.0
HEAD/FIRST/rec4         Boxer 19.0  Kickboxer 20.0  Wrestler 21.5  BJJ 9.0  max 21.5
BCAST/BLOCK/rec4        Boxer 11.8  Kickboxer 10.3  Wrestler 7.4  BJJ 3.3  max 11.8
FARM/FIRST/READ         Boxer 0.9  Kickboxer 5.5  Wrestler 7.8  BJJ 1.4  max 7.8
PASSIVE/FIRST/rec4/READ Boxer 0.4  Kickboxer 0.3  Wrestler 2.5  BJJ 0.8  max 2.5
```

#### Fixed plans on V14 (v LOOKAHEAD)

```
LOOKAHEAD               Boxer 50.0  Kickboxer 47.0  Wrestler 49.0  BJJ 43.0  max 50.0
BODY/FIRST/rec4/READ    Boxer 40.0  Kickboxer 21.0  Wrestler 12.0  BJJ 6.5  max 40.0
BODY/FIRST/rec4         Boxer 36.0  Kickboxer 24.0  Wrestler 9.0  BJJ 2.0  max 36.0
HEAD/FIRST/rec4/READ    Boxer 14.0  Kickboxer 30.0  Wrestler 31.5  BJJ 10.5  max 31.5
TD/FIRST/rec4/READ      Boxer 14.0  Kickboxer 6.0  Wrestler 31.0  BJJ 27.0  max 31.0
SETUP/FIRST/rec4/READ   Boxer 31.0  Kickboxer 28.0  Wrestler 8.5  BJJ 5.5  max 31.0
GREEDY                  Boxer 19.0  Kickboxer 31.0  Wrestler 30.0  BJJ 16.0  max 31.0
COUNT/FIRST/rec4/READ   Boxer 27.0  Kickboxer 11.0  Wrestler 29.0  BJJ 11.5  max 29.0
CLINCH/FIRST/rec4/READ  Boxer 27.0  Kickboxer 7.5  Wrestler 23.0  BJJ 6.0  max 27.0
FEINT/FIRST/rec4/READ   Boxer 19.0  Kickboxer 26.0  Wrestler 24.0  BJJ 9.5  max 26.0
SUB/FIRST/rec4/READ     Boxer 21.0  Kickboxer 14.0  Wrestler 21.0  BJJ 23.0  max 23.0
LINK/FIRST/rec4/READ    Boxer 19.0  Kickboxer 23.0  Wrestler 21.0  BJJ 20.0  max 23.0
MAX/FIRST/rec4/READ     Boxer 18.0  Kickboxer 21.0  Wrestler 17.0  BJJ 17.0  max 21.0
LINK/FIRST/rec4         Boxer 18.0  Kickboxer 21.0  Wrestler 17.0  BJJ 10.0  max 21.0
COUNT/FIRST/rec4        Boxer 14.0  Kickboxer 14.0  Wrestler 18.0  BJJ 14.5  max 18.0
BCAST/FIRST/rec4/READ   Boxer 18.0  Kickboxer 12.0  Wrestler 9.5  BJJ 13.5  max 18.0
LINK/BLOCK/rec4         Boxer 15.0  Kickboxer 9.0  Wrestler 11.0  BJJ 8.0  max 15.0
COUNT/BLOCK/rec4        Boxer 15.0  Kickboxer 11.0  Wrestler 9.0  BJJ 4.0  max 15.0
BCAST/FIRST/rec4        Boxer 15.0  Kickboxer 8.0  Wrestler 11.0  BJJ 12.0  max 15.0
BCAST/BLOCK/rec4        Boxer 13.0  Kickboxer 7.0  Wrestler 7.0  BJJ 4.0  max 13.0
FARM/FIRST/READ         Boxer 1.0  Kickboxer 1.0  Wrestler 9.5  BJJ 1.5  max 9.5
PASSIVE/FIRST/rec4/READ Boxer 0.5  Kickboxer 0.0  Wrestler 2.0  BJJ 2.0  max 2.0
```
RESULT_ROW LINKF gates 9/10 bar 7/7 LvG 78.5 changed 3.4
RESULT_ROW V14 gates 9/10 bar 7/7 LvG 76.6 changed -
### The whole fixed grid on LINK: v12 85 + farm 2 + the 9 combo plans, n=100 a deck (96 plans, v LOOKAHEAD), every plan

```
BODY/FIRST/rec4/READ    Boxer 37.0  Kickboxer 28.0  Wrestler 8.5  BJJ 4.5  max 37.0
SETUP/FIRST/rec4/READ   Boxer 36.0  Kickboxer 24.0  Wrestler 15.5  BJJ 2.5  max 36.0
SUB/FIRST/rec4/READ     Boxer 16.0  Kickboxer 11.0  Wrestler 35.0  BJJ 24.5  max 35.0
BODY/FIRST/rec4         Boxer 34.0  Kickboxer 20.0  Wrestler 11.0  BJJ 3.0  max 34.0
TD/FIRST/rec4           Boxer 17.0  Kickboxer 3.0  Wrestler 31.5  BJJ 7.0  max 31.5
COMBO/FIRST/rec4/READ   Boxer 24.0  Kickboxer 5.0  Wrestler 31.0  BJJ 9.0  max 31.0
LINK/FIRST/rec4/READ    Boxer 30.0  Kickboxer 12.0  Wrestler 20.0  BJJ 23.0  max 30.0
BODY/BLOCK/rec6         Boxer 29.0  Kickboxer 11.0  Wrestler 8.0  BJJ 3.0  max 29.0
BODY/BLOCK/rec4         Boxer 28.0  Kickboxer 19.0  Wrestler 4.0  BJJ 3.0  max 28.0
HEAD/FIRST/rec4         Boxer 27.0  Kickboxer 20.0  Wrestler 19.0  BJJ 6.0  max 27.0
HEAD/FIRST/rec4/READ    Boxer 23.0  Kickboxer 27.0  Wrestler 19.0  BJJ 9.0  max 27.0
MAX/FIRST/rec4/READ     Boxer 12.0  Kickboxer 19.0  Wrestler 26.0  BJJ 10.0  max 26.0
BODY/NEVER/rec4         Boxer 24.0  Kickboxer 26.0  Wrestler 4.0  BJJ 2.0  max 26.0
BODY/BIG/rec4/READ      Boxer 26.0  Kickboxer 23.0  Wrestler 6.0  BJJ 3.5  max 26.0
FEINT/BIG/rec4/READ     Boxer 16.0  Kickboxer 26.0  Wrestler 17.0  BJJ 6.0  max 26.0
BODY/BLOCK/rec4/READ    Boxer 25.0  Kickboxer 25.0  Wrestler 6.5  BJJ 3.0  max 25.0
BODY/BLOCK/rec0         Boxer 25.0  Kickboxer 19.0  Wrestler 5.5  BJJ 1.0  max 25.0
BODY/BIG/rec4           Boxer 24.0  Kickboxer 16.0  Wrestler 8.0  BJJ 0.0  max 24.0
TD/BIG/rec4             Boxer 14.0  Kickboxer 3.0  Wrestler 24.0  BJJ 13.0  max 24.0
FEINT/FIRST/rec4        Boxer 18.0  Kickboxer 22.5  Wrestler 24.0  BJJ 8.5  max 24.0
SUB/FIRST/rec4          Boxer 18.0  Kickboxer 15.0  Wrestler 19.0  BJJ 22.5  max 22.5
LINK/FIRST/rec4         Boxer 22.5  Kickboxer 17.0  Wrestler 15.0  BJJ 18.0  max 22.5
MAX/BLOCK/rec4          Boxer 22.0  Kickboxer 8.0  Wrestler 14.0  BJJ 5.5  max 22.0
CLINCH/FIRST/rec4       Boxer 22.0  Kickboxer 3.0  Wrestler 17.0  BJJ 2.5  max 22.0
FEINT/FIRST/rec4/READ   Boxer 22.0  Kickboxer 21.0  Wrestler 21.5  BJJ 11.0  max 22.0
MAX/BLOCK/rec4/READ     Boxer 15.0  Kickboxer 21.0  Wrestler 14.0  BJJ 3.0  max 21.0
TD/FIRST/rec4/READ      Boxer 17.0  Kickboxer 13.0  Wrestler 20.0  BJJ 21.0  max 21.0
CLINCH/FIRST/rec4/READ  Boxer 20.0  Kickboxer 7.0  Wrestler 21.0  BJJ 6.0  max 21.0
FEINT/BIG/rec4          Boxer 21.0  Kickboxer 11.0  Wrestler 10.0  BJJ 2.0  max 21.0
COUNT/FIRST/rec4/READ   Boxer 20.0  Kickboxer 15.5  Wrestler 21.0  BJJ 19.0  max 21.0
BCAST/BLOCK/rec4        Boxer 21.0  Kickboxer 9.0  Wrestler 11.5  BJJ 6.0  max 21.0
COUNT/FIRST/rec4        Boxer 18.0  Kickboxer 9.0  Wrestler 20.5  BJJ 17.5  max 20.5
MAX/BIG/rec4/READ       Boxer 19.0  Kickboxer 20.0  Wrestler 19.5  BJJ 3.0  max 20.0
HEAD/BIG/rec4/READ      Boxer 14.0  Kickboxer 15.0  Wrestler 20.0  BJJ 2.0  max 20.0
TD/BLOCK/rec4/READ      Boxer 20.0  Kickboxer 5.0  Wrestler 18.0  BJJ 18.0  max 20.0
SUB/BIG/rec4            Boxer 11.0  Kickboxer 8.0  Wrestler 20.0  BJJ 14.0  max 20.0
SUB/BLOCK/rec4/READ     Boxer 17.0  Kickboxer 6.0  Wrestler 20.0  BJJ 18.0  max 20.0
SETUP/BIG/rec4/READ     Boxer 16.0  Kickboxer 20.0  Wrestler 15.0  BJJ 1.5  max 20.0
TD/BLOCK/rec0           Boxer 13.0  Kickboxer 6.0  Wrestler 20.0  BJJ 8.0  max 20.0
BCAST/FIRST/rec4/READ   Boxer 20.0  Kickboxer 15.0  Wrestler 13.0  BJJ 5.0  max 20.0
MAX/FIRST/rec4          Boxer 19.0  Kickboxer 18.0  Wrestler 18.0  BJJ 7.0  max 19.0
HEAD/BIG/rec4           Boxer 19.0  Kickboxer 13.0  Wrestler 19.0  BJJ 5.0  max 19.0
LEGS/FIRST/rec4/READ    Boxer 19.0  Kickboxer 10.0  Wrestler 12.0  BJJ 9.0  max 19.0
TD/NEVER/rec4           Boxer 11.0  Kickboxer 7.0  Wrestler 19.0  BJJ 11.0  max 19.0
TD/BIG/rec4/READ        Boxer 15.0  Kickboxer 13.0  Wrestler 19.0  BJJ 9.5  max 19.0
HEAD/BLOCK/rec4         Boxer 15.0  Kickboxer 18.0  Wrestler 12.0  BJJ 5.0  max 18.0
LEGS/FIRST/rec4         Boxer 18.0  Kickboxer 10.0  Wrestler 7.0  BJJ 5.0  max 18.0
SUB/NEVER/rec4          Boxer 18.0  Kickboxer 6.0  Wrestler 15.0  BJJ 9.0  max 18.0
SUB/BIG/rec4/READ       Boxer 12.0  Kickboxer 6.0  Wrestler 18.0  BJJ 10.0  max 18.0
SUB/BLOCK/rec4          Boxer 16.0  Kickboxer 10.0  Wrestler 18.0  BJJ 10.0  max 18.0
COMBO/FIRST/rec4        Boxer 18.0  Kickboxer 6.0  Wrestler 18.0  BJJ 13.0  max 18.0
COMBO/BIG/rec4/READ     Boxer 18.0  Kickboxer 2.0  Wrestler 17.0  BJJ 1.0  max 18.0
FEINT/BLOCK/rec4/READ   Boxer 18.0  Kickboxer 18.0  Wrestler 16.0  BJJ 0.0  max 18.0
TD/BLOCK/rec6           Boxer 18.0  Kickboxer 5.0  Wrestler 15.0  BJJ 15.0  max 18.0
HEAD/BLOCK/rec6         Boxer 16.0  Kickboxer 18.0  Wrestler 15.0  BJJ 5.0  max 18.0
LINK/BLOCK/rec4         Boxer 18.0  Kickboxer 13.0  Wrestler 10.0  BJJ 11.0  max 18.0
BCAST/FIRST/rec4        Boxer 18.0  Kickboxer 9.0  Wrestler 5.5  BJJ 9.0  max 18.0
TD/BLOCK/rec4           Boxer 4.0  Kickboxer 4.0  Wrestler 17.0  BJJ 13.0  max 17.0
CLINCH/BLOCK/rec4/READ  Boxer 17.0  Kickboxer 0.0  Wrestler 9.0  BJJ 3.0  max 17.0
COMBO/BIG/rec4          Boxer 16.0  Kickboxer 3.0  Wrestler 15.0  BJJ 0.0  max 16.0
CLINCH/NEVER/rec4       Boxer 16.0  Kickboxer 5.0  Wrestler 10.0  BJJ 2.0  max 16.0
FEINT/BLOCK/rec4        Boxer 16.0  Kickboxer 13.0  Wrestler 7.0  BJJ 1.0  max 16.0
SETUP/BLOCK/rec4        Boxer 16.0  Kickboxer 4.0  Wrestler 8.0  BJJ 0.5  max 16.0
MAX/BLOCK/rec0          Boxer 11.0  Kickboxer 16.0  Wrestler 9.0  BJJ 2.0  max 16.0
HEAD/BLOCK/rec0         Boxer 11.5  Kickboxer 16.0  Wrestler 9.0  BJJ 7.0  max 16.0
MAX/NEVER/rec4          Boxer 15.0  Kickboxer 10.0  Wrestler 12.0  BJJ 6.0  max 15.0
MAX/BIG/rec4            Boxer 15.0  Kickboxer 15.0  Wrestler 15.0  BJJ 2.0  max 15.0
COMBO/BLOCK/rec4        Boxer 15.0  Kickboxer 4.0  Wrestler 12.0  BJJ 2.0  max 15.0
FEINT/NEVER/rec4        Boxer 11.0  Kickboxer 13.0  Wrestler 15.0  BJJ 1.0  max 15.0
MAX/BLOCK/rec6          Boxer 14.5  Kickboxer 13.0  Wrestler 14.0  BJJ 4.0  max 14.5
HEAD/BLOCK/rec4/READ    Boxer 14.0  Kickboxer 11.0  Wrestler 10.0  BJJ 5.0  max 14.0
LEGS/NEVER/rec4         Boxer 14.0  Kickboxer 4.0  Wrestler 5.0  BJJ 2.0  max 14.0
LEGS/BIG/rec4/READ      Boxer 14.0  Kickboxer 6.0  Wrestler 4.0  BJJ 4.0  max 14.0
LEGS/BLOCK/rec4/READ    Boxer 14.0  Kickboxer 11.0  Wrestler 5.0  BJJ 3.0  max 14.0
COMBO/NEVER/rec4        Boxer 14.0  Kickboxer 5.0  Wrestler 8.0  BJJ 1.0  max 14.0
COUNT/BLOCK/rec4        Boxer 8.5  Kickboxer 7.0  Wrestler 12.0  BJJ 14.0  max 14.0
CLINCH/BIG/rec4/READ    Boxer 13.0  Kickboxer 3.0  Wrestler 10.0  BJJ 0.0  max 13.0
SETUP/FIRST/rec4        Boxer 13.0  Kickboxer 6.0  Wrestler 4.0  BJJ 2.0  max 13.0
SETUP/BIG/rec4          Boxer 13.0  Kickboxer 2.5  Wrestler 5.5  BJJ 1.0  max 13.0
COMBO/BLOCK/rec4/READ   Boxer 12.0  Kickboxer 3.0  Wrestler 11.0  BJJ 2.0  max 12.0
SETUP/BLOCK/rec4/READ   Boxer 12.0  Kickboxer 9.0  Wrestler 0.5  BJJ 0.0  max 12.0
LEGS/BIG/rec4           Boxer 11.0  Kickboxer 8.0  Wrestler 6.0  BJJ 7.0  max 11.0
LEGS/BLOCK/rec4         Boxer 11.0  Kickboxer 6.0  Wrestler 3.0  BJJ 2.0  max 11.0
CLINCH/BIG/rec4         Boxer 11.0  Kickboxer 5.0  Wrestler 8.0  BJJ 2.0  max 11.0
SETUP/NEVER/rec4        Boxer 10.0  Kickboxer 8.0  Wrestler 4.0  BJJ 0.0  max 10.0
FARM/FIRST/READ         Boxer 0.0  Kickboxer 10.0  Wrestler 4.5  BJJ 1.5  max 10.0
HEAD/NEVER/rec4         Boxer 9.0  Kickboxer 3.0  Wrestler 8.0  BJJ 4.0  max 9.0
CLINCH/BLOCK/rec4       Boxer 8.0  Kickboxer 1.0  Wrestler 8.0  BJJ 1.5  max 8.0
PASSIVE/FIRST/rec4/READ Boxer 0.0  Kickboxer 0.0  Wrestler 4.5  BJJ 0.5  max 4.5
PASSIVE/FIRST/rec4      Boxer 0.0  Kickboxer 0.0  Wrestler 1.5  BJJ 0.5  max 1.5
PASSIVE/BIG/rec4        Boxer 0.0  Kickboxer 0.0  Wrestler 1.5  BJJ 0.0  max 1.5
FARM/BLOCK/READ         Boxer 0.0  Kickboxer 1.5  Wrestler 1.0  BJJ 0.5  max 1.5
PASSIVE/NEVER/rec4      Boxer 0.0  Kickboxer 0.0  Wrestler 1.0  BJJ 0.5  max 1.0
PASSIVE/BIG/rec4/READ   Boxer 0.0  Kickboxer 0.0  Wrestler 0.5  BJJ 0.0  max 0.5
PASSIVE/BLOCK/rec4/READ Boxer 0.0  Kickboxer 0.0  Wrestler 0.5  BJJ 0.0  max 0.5
PASSIVE/BLOCK/rec4      Boxer 0.0  Kickboxer 0.0  Wrestler 0.0  BJJ 0.0  max 0.0
```