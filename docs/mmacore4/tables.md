## The lever table (each lever = ALL3_SPEC + one rule flag; pairs n=500 x 16, Read / oracle rows n=50 x 16, the 14 best fixed plans + LOOKAHEAD + GREEDY n=200 a deck)

| arm | oracle v NOREAD (bar 65) | Read premium (bar 5) | best fixed plan (bar 60) | best always-Read plan | ? strip bar | Round 3 reached 60-80% | KO+TKO+SUB 45-60% | Decision 38-52% | Draws <= 2% | First-activator decisive share <= 53% | Striker-first v grappler-first 47-53% | No pairing side > 60% | Fixed plan <= 60% (best plan, worst deck) | Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | LOOKAHEAD v GREEDY >= 65% | gates passed |
|---|---:|---:|---:|---|---|---|---|---|---|---|---|---|---|---|---|---:|
| v12 | 53.9 | 1.9 | 62.5 | 62.5 (TD/FIRST/rec4/READ Wrestler) | FAIL | FAIL 99.9 | FAIL 0.5 | FAIL 75.7 | FAIL 23.8 | PASS 50.1 | PASS strikers 47.6 | FAIL Wrestler v Boxer 75.0 | FAIL Boxer LEGS/FIRST/rec4/READ 40.6; Kickboxer MAX/FIRST/rec4/READ 46.8; Wrestler TD/FIRST/rec4/READ 62.5; BJJ TD/FIRST/rec4/READ 32.1 | FAIL 51.9 (premium 1.9) | FAIL 59.3 | 2/10 |
| ALL3_SPEC | 57.1 | 5.8 | 44.3 | 44.3 (TD/FIRST/rec4/READ Wrestler) | FAIL | PASS 78.1 | PASS 48.1 | PASS 41.3 | FAIL 10.5 | PASS 51.9 | FAIL strikers 59.1 | FAIL Boxer v BJJ 67.8 | PASS Boxer HEAD/FIRST/rec4/READ 39.5; Kickboxer HEAD/FIRST/rec4/READ 37.3; Wrestler TD/FIRST/rec4/READ 44.3; BJJ TD/FIRST/rec4 23.0 | PASS 55.8 (premium 5.8) | PASS 69.6 | 7/10 |
| COVERCAP | 58.3 | 2.1 | 51.0 | 51.0 (TD/FIRST/rec4/READ Wrestler) | FAIL | PASS 69.8 | FAIL 60.5 | FAIL 31.8 | FAIL 7.6 | PASS 52.4 | FAIL strikers 60.7 | FAIL Kickboxer v BJJ 64.4 | PASS Boxer SETUP/FIRST/rec4/READ 40.0; Kickboxer SETUP/FIRST/rec4/READ 43.8; Wrestler TD/FIRST/rec4/READ 51.0; BJJ SUB/FIRST/rec4/READ 24.5 | FAIL 52.1 (premium 2.1) | PASS 66.1 | 4/10 |
| COVER1 | 57.8 | 2.1 | 52.0 | 52.0 (HEAD/FIRST/rec4/READ Kickboxer) | FAIL | PASS 67.3 | FAIL 61.4 | FAIL 31.0 | FAIL 7.6 | PASS 51.3 | FAIL strikers 65.5 | FAIL Boxer v BJJ 72.5 | PASS Boxer SETUP/FIRST/rec4/READ 40.5; Kickboxer HEAD/FIRST/rec4/READ 52.0; Wrestler TD/FIRST/rec4/READ 44.3; BJJ TD/FIRST/rec4 20.0 | FAIL 52.1 (premium 2.1) | PASS 66.7 | 4/10 |
| COVERWEAK | 59.8 | 2.5 | 48.0 | 48.0 (SETUP/FIRST/rec4/READ Kickboxer) | FAIL | PASS 70.7 | PASS 58.0 | FAIL 33.9 | FAIL 8.1 | PASS 52.5 | FAIL strikers 63.6 | FAIL Boxer v BJJ 71.1 | PASS Boxer SETUP/FIRST/rec4/READ 44.0; Kickboxer SETUP/FIRST/rec4/READ 48.0; Wrestler TD/FIRST/rec4/READ 44.3; BJJ SUB/FIRST/rec4/READ 24.3 | FAIL 52.5 (premium 2.5) | PASS 66.4 | 5/10 |
| SPECX | 58.1 | 3.9 | 45.5 | 45.5 (TD/FIRST/rec4/READ Wrestler) | FAIL | PASS 79.5 | PASS 47.3 | PASS 42.0 | FAIL 10.7 | PASS 52.3 | FAIL strikers 61.7 | FAIL Boxer v BJJ 69.3 | PASS Boxer HEAD/FIRST/rec4/READ 40.5; Kickboxer HEAD/FIRST/rec4/READ 37.5; Wrestler TD/FIRST/rec4/READ 45.5; BJJ SUB/FIRST/rec4/READ 20.8 | FAIL 53.9 (premium 3.9) | PASS 71.8 | 6/10 |
| MISFIT | 56.6 | 4.4 | 39.3 | 39.3 (TD/FIRST/rec4/READ Wrestler) | FAIL | PASS 78.6 | PASS 47.0 | PASS 42.3 | FAIL 10.7 | PASS 52.9 | FAIL strikers 58.6 | FAIL Boxer v BJJ 67.2 | PASS Boxer HEAD/FIRST/rec4/READ 36.3; Kickboxer HEAD/FIRST/rec4/READ 35.8; Wrestler TD/FIRST/rec4/READ 39.3; BJJ SUB/FIRST/rec4/READ 20.0 | FAIL 54.4 (premium 4.4) | PASS 75.2 | 6/10 |
| READS2 | 61.4 | 6.8 | 56.8 | 56.8 (SETUP/FIRST/rec4/READ Kickboxer) | FAIL | PASS 78.2 | PASS 48.2 | PASS 41.2 | FAIL 10.6 | PASS 51.7 | FAIL strikers 58.8 | FAIL Boxer v BJJ 67.2 | PASS Boxer SUB/FIRST/rec4/READ 47.5; Kickboxer SETUP/FIRST/rec4/READ 56.8; Wrestler SUB/FIRST/rec4/READ 45.3; BJJ SUB/FIRST/rec4/READ 26.3 | PASS 56.8 (premium 6.8) | PASS 70.6 | 7/10 |
| TELLBAND | 52.6 | -0.4 | 41.8 | 41.8 (TD/FIRST/rec4/READ Wrestler) | FAIL | FAIL 83.1 | FAIL 40.8 | PASS 46.6 | FAIL 12.6 | PASS 51.8 | FAIL strikers 54.4 | FAIL Boxer v BJJ 61.8 | PASS Boxer MAX/FIRST/rec4/READ 41.0; Kickboxer MAX/FIRST/rec4/READ 36.5; Wrestler TD/FIRST/rec4/READ 41.8; BJJ TD/FIRST/rec4 25.3 | FAIL 49.6 (premium -0.4) | PASS 69.6 | 4/10 |
| STAKE3 | 59.6 | 7.2 | 46.3 | 46.3 (TD/FIRST/rec4/READ Wrestler) | FAIL | PASS 76.5 | PASS 50.2 | PASS 40.0 | FAIL 9.8 | PASS 51.9 | FAIL strikers 59.6 | FAIL Boxer v BJJ 67.5 | PASS Boxer HEAD/FIRST/rec4/READ 39.3; Kickboxer HEAD/FIRST/rec4/READ 39.8; Wrestler TD/FIRST/rec4/READ 46.3; BJJ TD/FIRST/rec4/READ 23.3 | PASS 57.2 (premium 7.2) | PASS 70.5 | 7/10 |
| TELLHIDE | 60.4 | 4.3 | 43.0 | 43.0 (SETUP/FIRST/rec4/READ Boxer) | FAIL | PASS 73.5 | PASS 53.8 | FAIL 36.3 | FAIL 10.0 | PASS 52.7 | FAIL strikers 62.2 | FAIL Boxer v BJJ 68.8 | PASS Boxer SETUP/FIRST/rec4/READ 43.0; Kickboxer HEAD/FIRST/rec4/READ 38.5; Wrestler TD/FIRST/rec4/READ 42.8; BJJ SUB/FIRST/rec4 24.3 | FAIL 54.3 (premium 4.3) | PASS 66.0 | 5/10 |
| SPECCOUNTER | 60.1 | 6.1 | 40.3 | 40.3 (SETUP/FIRST/rec4/READ Boxer) | FAIL | PASS 71.4 | PASS 56.0 | FAIL 35.0 | FAIL 9.0 | PASS 51.9 | FAIL strikers 67.1 | FAIL Boxer v BJJ 75.0 | PASS Boxer SETUP/FIRST/rec4/READ 40.3; Kickboxer SETUP/FIRST/rec4/READ 38.5; Wrestler TD/FIRST/rec4/READ 37.0; BJJ SUB/FIRST/rec4/READ 16.8 | PASS 56.1 (premium 6.1) | PASS 70.4 | 6/10 |
| MUSTSCORE | 57.8 | 6.3 | 41.8 | 41.8 (TD/FIRST/rec4/READ Wrestler) | FAIL | PASS 78.1 | PASS 48.1 | PASS 47.7 | FAIL 4.1 | PASS 52.2 | FAIL strikers 62.7 | FAIL Boxer v BJJ 69.8 | PASS Boxer HEAD/FIRST/rec4/READ 39.3; Kickboxer HEAD/FIRST/rec4/READ 39.3; Wrestler TD/FIRST/rec4/READ 41.8; BJJ TD/FIRST/rec4/READ 21.8 | PASS 56.3 (premium 6.3) | PASS 68.8 | 7/10 |
| MUSTSCORE_TB | 58.4 | 5.8 | 41.0 | 41.0 (HEAD/FIRST/rec4/READ Kickboxer) | FAIL | PASS 78.1 | PASS 48.1 | PASS 51.7 | PASS 0.1 | PASS 52.0 | FAIL strikers 64.1 | FAIL Boxer v BJJ 70.4 | PASS Boxer HEAD/FIRST/rec4/READ 39.5; Kickboxer HEAD/FIRST/rec4/READ 41.0; Wrestler TD/FIRST/rec4/READ 39.8; BJJ TD/FIRST/rec4/READ 20.3 | PASS 55.8 (premium 5.8) | PASS 68.3 | 8/10 |
| STRIP | 69.5 | 17.5 | 52.0 | 52.0 (HEAD/FIRST/rec4/READ Kickboxer) | PASS | PASS 63.7 | FAIL 64.4 | FAIL 28.3 | FAIL 7.2 | PASS 52.4 | FAIL strikers 74.2 | FAIL Boxer v BJJ 80.0 | PASS Boxer SETUP/FIRST/rec4/READ 45.5; Kickboxer HEAD/FIRST/rec4/READ 52.0; Wrestler SUB/FIRST/rec4/READ 41.3; BJJ SUB/FIRST/rec4/READ 17.8 | PASS 67.5 (premium 17.5) | PASS 74.6 | 5/10 |
| FINAL | 71.3 | 11.7 | 45.3 | 45.3 (TD/FIRST/rec4/READ Wrestler) | PASS | PASS 64.5 | FAIL 60.2 | PASS 39.6 | PASS 0.1 | FAIL 53.5 | PASS strikers 51.1 | PASS Wrestler v Boxer 58.1 | PASS Boxer BODY/FIRST/rec4/READ 43.0; Kickboxer FEINT/FIRST/rec4/READ 40.8; Wrestler TD/FIRST/rec4/READ 45.3; BJJ SUB/FIRST/rec4/READ 29.4 | PASS 61.7 (premium 11.7) | PASS 76.5 | 8/10 |

### Balance and feedback loops per arm (LOOKAHEAD v LOOKAHEAD pairs; per bout = both fighters)

| arm | Boxer / Kickboxer / Wrestler / BJJ | strikers v grapplers | max side | beats all three | finish (KO / TKO / SUB) | round 3 | decision | draws | momentum spent | Reads spent | reactions (Basic Cover share) | specialist fits / enemy attack | Read-answered | tie-broken rounds | misfit windows | round-3 passes by the leader / trailer |
|---|---|---:|---|---|---|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|---|
| v12 | 43.9 / 53.6 / 64.9 / 37.6 | 47.6 | Wrestler v Boxer 75.0 | Wrestler | 0.5 (0.5 / 0.0 / 0.0) | 99.9 | 75.7 | 23.8 | 0.06 | 1.31 | 10.7 (82.0) | 31.9 | 0.78 | 0.0 | 0.00 | 0.00 / 0.00 |
| ALL3_SPEC | 57.8 / 51.3 / 51.7 / 39.3 | 59.1 | Boxer v BJJ 67.8 | Boxer | 48.1 (31.4 / 11.6 / 5.1) | 78.1 | 41.3 | 10.5 | 0.10 | 1.39 | 12.3 (88.2) | 20.2 | 0.89 | 0.0 | 0.00 | 0.24 / 0.23 |
| COVERCAP | 57.5 / 53.3 / 48.3 / 41.0 | 60.7 | Kickboxer v BJJ 64.4 | Boxer | 60.5 (36.7 / 16.1 / 7.6) | 69.8 | 31.8 | 7.6 | 0.04 | 1.43 | 7.6 (76.8) | 19.3 | 0.72 | 0.0 | 0.00 | 0.19 / 0.17 |
| COVER1 | 58.6 / 56.9 / 48.6 / 35.9 | 65.5 | Boxer v BJJ 72.5 | Boxer | 61.4 (40.0 / 15.4 / 6.0) | 67.3 | 31.0 | 7.6 | 0.06 | 1.25 | 6.3 (74.3) | 19.7 | 0.69 | 0.0 | 0.00 | 0.17 / 0.17 |
| COVERWEAK | 59.5 / 54.1 / 48.1 / 38.3 | 63.6 | Boxer v BJJ 71.1 | Boxer | 58.0 (37.2 / 14.9 / 5.9) | 70.7 | 33.9 | 8.1 | 0.04 | 1.42 | 7.5 (77.4) | 19.9 | 0.86 | 0.0 | 0.00 | 0.19 / 0.18 |
| SPECX | 58.4 / 53.4 / 51.0 / 37.3 | 61.7 | Boxer v BJJ 69.3 | Boxer | 47.3 (30.3 / 12.6 / 4.4) | 79.5 | 42.0 | 10.7 | 0.09 | 1.70 | 12.4 (84.3) | 19.0 | 1.07 | 0.0 | 0.00 | 0.23 / 0.25 |
| MISFIT | 57.4 / 51.2 / 52.0 / 39.4 | 58.6 | Boxer v BJJ 67.2 | Boxer | 47.0 (25.1 / 17.1 / 4.9) | 78.6 | 42.3 | 10.7 | 0.10 | 1.41 | 12.2 (89.3) | 19.6 | 0.97 | 0.0 | 0.00 | 0.24 / 0.23 |
| READS2 | 56.5 / 52.3 / 51.9 / 39.4 | 58.8 | Boxer v BJJ 67.2 | Boxer | 48.2 (31.6 / 11.4 / 5.2) | 78.2 | 41.2 | 10.6 | 0.09 | 1.63 | 12.3 (87.9) | 20.2 | 1.06 | 0.0 | 0.00 | 0.24 / 0.23 |
| TELLBAND | 54.9 / 49.5 / 52.5 / 43.0 | 54.4 | Boxer v BJJ 61.8 | Boxer | 40.8 (20.8 / 14.3 / 5.7) | 83.1 | 46.6 | 12.6 | 0.05 | 0.05 | 12.8 (83.1) | 20.0 | 0.04 | 0.0 | 0.00 | 0.27 / 0.25 |
| STAKE3 | 57.6 / 51.9 / 51.1 / 39.3 | 59.6 | Boxer v BJJ 67.5 | Boxer | 50.2 (34.2 / 11.0 / 5.1) | 76.5 | 40.0 | 9.8 | 0.09 | 1.36 | 12.2 (88.3) | 20.1 | 0.87 | 0.0 | 0.00 | 0.23 / 0.22 |
| TELLHIDE | 58.0 / 54.2 / 48.1 / 39.7 | 62.2 | Boxer v BJJ 68.8 | Boxer | 53.8 (37.0 / 11.4 / 5.4) | 73.5 | 36.3 | 10.0 | 0.18 | 1.39 | 12.1 (93.5) | 21.0 | 1.03 | 0.0 | 0.00 | 0.21 / 0.22 |
| SPECCOUNTER | 62.5 / 54.5 / 47.7 / 35.3 | 67.1 | Boxer v BJJ 75.0 | Boxer | 56.0 (40.3 / 10.7 / 5.0) | 71.4 | 35.0 | 9.0 | 0.10 | 2.24 | 11.3 (78.6) | 16.6 | 1.33 | 0.0 | 0.00 | 0.22 / 0.23 |
| MUSTSCORE | 59.3 / 53.5 / 50.0 / 37.2 | 62.7 | Boxer v BJJ 69.8 | Boxer | 48.1 (31.4 / 11.6 / 5.1) | 78.1 | 47.7 | 4.1 | 0.10 | 1.39 | 12.3 (88.2) | 20.2 | 0.89 | 21.8 | 0.00 | 0.24 / 0.23 |
| MUSTSCORE_TB | 59.5 / 54.6 / 49.8 / 36.1 | 64.1 | Boxer v BJJ 70.4 | Boxer | 48.1 (31.4 / 11.6 / 5.1) | 78.1 | 51.7 | 0.1 | 0.10 | 1.39 | 12.3 (88.2) | 20.2 | 0.89 | 21.8 | 0.00 | 0.24 / 0.23 |
| STRIP | 63.7 / 60.5 / 43.7 / 32.1 | 74.2 | Boxer v BJJ 80.0 | Boxer | 64.4 (51.6 / 8.8 / 4.0) | 63.7 | 28.3 | 7.2 | 0.15 | 4.37 | 11.0 (81.2) | 16.9 | 2.88 | 0.0 | 0.00 | 0.19 / 0.20 |
| FINAL | 47.8 / 53.4 / 53.4 / 45.5 | 51.1 | Wrestler v Boxer 58.1 | Kickboxer | 60.2 (44.3 / 8.9 / 7.0) | 64.5 | 39.6 | 0.1 | 0.12 | 2.96 | 10.5 (85.8) | 15.1 | 2.01 | 12.3 | 0.00 | 0.22 / 0.19 |

### Fighter matrices (row v column, score = wins + half the draws)

- v12: Boxer [v Kickboxer 38.4, v Wrestler 24.9, v BJJ 62.4]; Kickboxer [v Boxer 61.6, v Wrestler 35.3, v BJJ 67.6]; Wrestler [v Boxer 75.0, v Kickboxer 64.7, v BJJ 69.7]; BJJ [v Boxer 37.6, v Kickboxer 32.4, v Wrestler 30.3]
- ALL3_SPEC: Boxer [v Kickboxer 56.0, v Wrestler 57.3, v BJJ 67.8]; Kickboxer [v Boxer 44.0, v Wrestler 46.8, v BJJ 64.5]; Wrestler [v Boxer 42.7, v Kickboxer 53.3, v BJJ 60.8]; BJJ [v Boxer 32.3, v Kickboxer 35.5, v Wrestler 39.3]
- COVERCAP: Boxer [v Kickboxer 56.5, v Wrestler 59.8, v BJJ 63.4]; Kickboxer [v Boxer 43.5, v Wrestler 55.1, v BJJ 64.4]; Wrestler [v Boxer 40.2, v Kickboxer 44.9, v BJJ 58.3]; BJJ [v Boxer 36.5, v Kickboxer 35.6, v Wrestler 41.7]
- COVER1: Boxer [v Kickboxer 51.2, v Wrestler 60.6, v BJJ 72.5]; Kickboxer [v Boxer 48.8, v Wrestler 59.9, v BJJ 69.0]; Wrestler [v Boxer 39.4, v Kickboxer 40.2, v BJJ 64.8]; BJJ [v Boxer 27.6, v Kickboxer 31.0, v Wrestler 35.3]
- COVERWEAK: Boxer [v Kickboxer 55.5, v Wrestler 61.4, v BJJ 71.1]; Kickboxer [v Boxer 44.5, v Wrestler 56.5, v BJJ 65.5]; Wrestler [v Boxer 38.6, v Kickboxer 43.5, v BJJ 60.1]; BJJ [v Boxer 28.9, v Kickboxer 34.4, v Wrestler 39.9]
- SPECX: Boxer [v Kickboxer 55.0, v Wrestler 59.1, v BJJ 69.3]; Kickboxer [v Boxer 45.0, v Wrestler 50.0, v BJJ 68.5]; Wrestler [v Boxer 40.9, v Kickboxer 50.0, v BJJ 63.2]; BJJ [v Boxer 30.6, v Kickboxer 31.6, v Wrestler 36.8]
- MISFIT: Boxer [v Kickboxer 57.0, v Wrestler 55.3, v BJJ 67.2]; Kickboxer [v Boxer 43.0, v Wrestler 47.6, v BJJ 64.3]; Wrestler [v Boxer 44.8, v Kickboxer 52.3, v BJJ 60.8]; BJJ [v Boxer 32.9, v Kickboxer 35.6, v Wrestler 39.2]
- READS2: Boxer [v Kickboxer 52.3, v Wrestler 56.4, v BJJ 67.2]; Kickboxer [v Boxer 47.6, v Wrestler 46.9, v BJJ 64.6]; Wrestler [v Boxer 43.6, v Kickboxer 53.0, v BJJ 60.8]; BJJ [v Boxer 32.8, v Kickboxer 35.4, v Wrestler 39.3]
- TELLBAND: Boxer [v Kickboxer 57.5, v Wrestler 50.4, v BJJ 61.8]; Kickboxer [v Boxer 42.5, v Wrestler 46.3, v BJJ 59.4]; Wrestler [v Boxer 49.5, v Kickboxer 53.8, v BJJ 56.8]; BJJ [v Boxer 38.3, v Kickboxer 40.6, v Wrestler 43.3]
- STAKE3: Boxer [v Kickboxer 54.8, v Wrestler 58.4, v BJJ 67.5]; Kickboxer [v Boxer 45.2, v Wrestler 48.3, v BJJ 64.2]; Wrestler [v Boxer 41.6, v Kickboxer 51.7, v BJJ 61.1]; BJJ [v Boxer 32.6, v Kickboxer 35.8, v Wrestler 38.9]
- TELLHIDE: Boxer [v Kickboxer 51.7, v Wrestler 61.3, v BJJ 68.8]; Kickboxer [v Boxer 48.3, v Wrestler 54.5, v BJJ 64.1]; Wrestler [v Boxer 38.7, v Kickboxer 45.5, v BJJ 58.4]; BJJ [v Boxer 31.1, v Kickboxer 35.9, v Wrestler 41.6]
- SPECCOUNTER: Boxer [v Kickboxer 58.1, v Wrestler 67.0, v BJJ 75.0]; Kickboxer [v Boxer 41.9, v Wrestler 55.6, v BJJ 70.7]; Wrestler [v Boxer 33.1, v Kickboxer 44.4, v BJJ 63.3]; BJJ [v Boxer 24.9, v Kickboxer 29.3, v Wrestler 36.7]
- MUSTSCORE: Boxer [v Kickboxer 55.9, v Wrestler 61.4, v BJJ 69.8]; Kickboxer [v Boxer 44.1, v Wrestler 50.9, v BJJ 68.8]; Wrestler [v Boxer 38.6, v Kickboxer 49.1, v BJJ 62.4]; BJJ [v Boxer 30.1, v Kickboxer 31.2, v Wrestler 37.6]
- MUSTSCORE_TB: Boxer [v Kickboxer 55.4, v Wrestler 62.2, v BJJ 70.4]; Kickboxer [v Boxer 44.6, v Wrestler 53.5, v BJJ 70.2]; Wrestler [v Boxer 37.8, v Kickboxer 46.5, v BJJ 64.8]; BJJ [v Boxer 29.6, v Kickboxer 29.8, v Wrestler 35.1]
- STRIP: Boxer [v Kickboxer 50.9, v Wrestler 73.8, v BJJ 80.0]; Kickboxer [v Boxer 49.0, v Wrestler 65.3, v BJJ 77.6]; Wrestler [v Boxer 26.2, v Kickboxer 34.6, v BJJ 63.9]; BJJ [v Boxer 20.0, v Kickboxer 22.4, v Wrestler 36.0]
- FINAL: Boxer [v Kickboxer 44.0, v Wrestler 41.9, v BJJ 55.1]; Kickboxer [v Boxer 56.0, v Wrestler 51.0, v BJJ 56.6]; Wrestler [v Boxer 58.1, v Kickboxer 49.0, v BJJ 56.5]; BJJ [v Boxer 44.9, v Kickboxer 43.4, v Wrestler 43.5]

#### Fixed plans on ALL3_SPEC (n=200 a deck v LOOKAHEAD)

```
LOOKAHEAD               Boxer 58.0  Kickboxer 54.8  Wrestler 45.8  BJJ 44.0  max 58.0
TD/FIRST/rec4/READ      Boxer 28.2  Kickboxer 29.3  Wrestler 44.3  BJJ 21.8  max 44.3
GREEDY                  Boxer 30.8  Kickboxer 33.3  Wrestler 43.0  BJJ 15.5  max 43.0
SUB/FIRST/rec4/READ     Boxer 34.3  Kickboxer 24.3  Wrestler 40.0  BJJ 22.5  max 40.0
HEAD/FIRST/rec4/READ    Boxer 39.5  Kickboxer 37.3  Wrestler 36.8  BJJ 9.3  max 39.5
SUB/FIRST/rec4          Boxer 25.5  Kickboxer 19.8  Wrestler 38.0  BJJ 19.8  max 38.0
TD/FIRST/rec4           Boxer 22.5  Kickboxer 11.5  Wrestler 37.5  BJJ 23.0  max 37.5
SETUP/FIRST/rec4/READ   Boxer 34.5  Kickboxer 35.8  Wrestler 32.0  BJJ 11.3  max 35.8
MAX/FIRST/rec4/READ     Boxer 33.0  Kickboxer 35.3  Wrestler 33.0  BJJ 11.3  max 35.3
CLINCH/FIRST/rec4/READ  Boxer 33.8  Kickboxer 8.8  Wrestler 31.0  BJJ 11.3  max 33.8
SUB/BIG/rec4/READ       Boxer 23.3  Kickboxer 16.0  Wrestler 33.5  BJJ 15.3  max 33.5
TD/BIG/rec4/READ        Boxer 21.3  Kickboxer 19.3  Wrestler 32.8  BJJ 13.3  max 32.8
LEGS/FIRST/rec4/READ    Boxer 32.3  Kickboxer 25.0  Wrestler 11.8  BJJ 9.8  max 32.3
HEAD/FIRST/rec4         Boxer 29.0  Kickboxer 25.3  Wrestler 30.8  BJJ 7.8  max 30.8
TD/BIG/rec4             Boxer 16.5  Kickboxer 12.0  Wrestler 28.0  BJJ 9.5  max 28.0
SUB/BIG/rec4            Boxer 12.8  Kickboxer 11.0  Wrestler 22.5  BJJ 11.0  max 22.5
```

#### Fixed plans on COVERCAP (n=200 a deck v LOOKAHEAD)

```
LOOKAHEAD               Boxer 65.0  Kickboxer 50.0  Wrestler 48.5  BJJ 41.5  max 65.0
TD/FIRST/rec4/READ      Boxer 31.8  Kickboxer 24.0  Wrestler 51.0  BJJ 21.5  max 51.0
GREEDY                  Boxer 32.0  Kickboxer 35.3  Wrestler 48.0  BJJ 13.8  max 48.0
SETUP/FIRST/rec4/READ   Boxer 40.0  Kickboxer 43.8  Wrestler 35.8  BJJ 9.5  max 43.8
SUB/FIRST/rec4          Boxer 28.2  Kickboxer 20.5  Wrestler 43.5  BJJ 17.8  max 43.5
HEAD/FIRST/rec4/READ    Boxer 37.0  Kickboxer 43.3  Wrestler 37.5  BJJ 9.8  max 43.3
MAX/FIRST/rec4/READ     Boxer 38.0  Kickboxer 41.8  Wrestler 39.3  BJJ 8.8  max 41.8
TD/FIRST/rec4           Boxer 27.8  Kickboxer 16.0  Wrestler 41.3  BJJ 24.3  max 41.3
SUB/FIRST/rec4/READ     Boxer 31.5  Kickboxer 29.5  Wrestler 40.8  BJJ 24.5  max 40.8
SUB/BIG/rec4            Boxer 27.0  Kickboxer 22.5  Wrestler 38.5  BJJ 20.3  max 38.5
CLINCH/FIRST/rec4/READ  Boxer 38.3  Kickboxer 10.8  Wrestler 32.8  BJJ 9.8  max 38.3
TD/BIG/rec4/READ        Boxer 25.3  Kickboxer 25.3  Wrestler 37.0  BJJ 14.5  max 37.0
LEGS/FIRST/rec4/READ    Boxer 36.5  Kickboxer 27.0  Wrestler 11.8  BJJ 8.8  max 36.5
SUB/BIG/rec4/READ       Boxer 24.3  Kickboxer 25.5  Wrestler 34.8  BJJ 19.0  max 34.8
HEAD/FIRST/rec4         Boxer 29.0  Kickboxer 34.8  Wrestler 33.8  BJJ 7.5  max 34.8
TD/BIG/rec4             Boxer 23.8  Kickboxer 15.3  Wrestler 28.2  BJJ 14.2  max 28.2
```

#### Fixed plans on COVER1 (n=200 a deck v LOOKAHEAD)

```
LOOKAHEAD               Boxer 62.0  Kickboxer 57.0  Wrestler 44.8  BJJ 33.8  max 62.0
HEAD/FIRST/rec4/READ    Boxer 39.0  Kickboxer 52.0  Wrestler 41.0  BJJ 7.5  max 52.0
MAX/FIRST/rec4/READ     Boxer 40.3  Kickboxer 47.5  Wrestler 38.5  BJJ 9.0  max 47.5
TD/FIRST/rec4/READ      Boxer 35.3  Kickboxer 27.5  Wrestler 44.3  BJJ 13.3  max 44.3
SETUP/FIRST/rec4/READ   Boxer 40.5  Kickboxer 43.0  Wrestler 32.8  BJJ 10.5  max 43.0
TD/FIRST/rec4           Boxer 30.3  Kickboxer 23.8  Wrestler 41.5  BJJ 20.0  max 41.5
SUB/BIG/rec4/READ       Boxer 27.5  Kickboxer 23.0  Wrestler 40.8  BJJ 17.0  max 40.8
GREEDY                  Boxer 35.8  Kickboxer 36.0  Wrestler 40.8  BJJ 12.0  max 40.8
HEAD/FIRST/rec4         Boxer 32.5  Kickboxer 39.8  Wrestler 27.3  BJJ 9.5  max 39.8
TD/BIG/rec4/READ        Boxer 28.0  Kickboxer 23.3  Wrestler 38.8  BJJ 17.5  max 38.8
SUB/FIRST/rec4/READ     Boxer 32.5  Kickboxer 27.3  Wrestler 38.3  BJJ 15.5  max 38.3
CLINCH/FIRST/rec4/READ  Boxer 36.0  Kickboxer 6.3  Wrestler 29.0  BJJ 8.5  max 36.0
LEGS/FIRST/rec4/READ    Boxer 31.3  Kickboxer 36.0  Wrestler 10.0  BJJ 5.3  max 36.0
SUB/FIRST/rec4          Boxer 27.5  Kickboxer 27.0  Wrestler 35.0  BJJ 18.0  max 35.0
SUB/BIG/rec4            Boxer 22.3  Kickboxer 22.5  Wrestler 30.0  BJJ 15.5  max 30.0
TD/BIG/rec4             Boxer 23.0  Kickboxer 19.3  Wrestler 29.8  BJJ 16.3  max 29.8
```

#### Fixed plans on COVERWEAK (n=200 a deck v LOOKAHEAD)

```
LOOKAHEAD               Boxer 63.0  Kickboxer 50.7  Wrestler 48.5  BJJ 36.0  max 63.0
SETUP/FIRST/rec4/READ   Boxer 44.0  Kickboxer 48.0  Wrestler 31.3  BJJ 12.3  max 48.0
GREEDY                  Boxer 37.3  Kickboxer 37.3  Wrestler 44.8  BJJ 14.2  max 44.8
TD/FIRST/rec4/READ      Boxer 38.5  Kickboxer 28.5  Wrestler 44.3  BJJ 21.5  max 44.3
MAX/FIRST/rec4/READ     Boxer 36.5  Kickboxer 44.0  Wrestler 37.0  BJJ 11.5  max 44.0
HEAD/FIRST/rec4/READ    Boxer 39.5  Kickboxer 43.8  Wrestler 37.8  BJJ 12.5  max 43.8
SUB/FIRST/rec4          Boxer 31.8  Kickboxer 22.5  Wrestler 42.5  BJJ 24.0  max 42.5
TD/BIG/rec4/READ        Boxer 27.3  Kickboxer 26.0  Wrestler 41.5  BJJ 19.3  max 41.5
LEGS/FIRST/rec4/READ    Boxer 41.3  Kickboxer 28.7  Wrestler 12.5  BJJ 9.0  max 41.3
CLINCH/FIRST/rec4/READ  Boxer 39.5  Kickboxer 9.5  Wrestler 27.0  BJJ 10.0  max 39.5
SUB/FIRST/rec4/READ     Boxer 38.3  Kickboxer 27.0  Wrestler 36.0  BJJ 24.3  max 38.3
TD/FIRST/rec4           Boxer 30.5  Kickboxer 22.8  Wrestler 37.8  BJJ 21.0  max 37.8
SUB/BIG/rec4/READ       Boxer 28.0  Kickboxer 22.5  Wrestler 36.5  BJJ 18.3  max 36.5
HEAD/FIRST/rec4         Boxer 32.8  Kickboxer 35.3  Wrestler 33.5  BJJ 9.8  max 35.3
SUB/BIG/rec4            Boxer 26.5  Kickboxer 21.8  Wrestler 32.3  BJJ 20.5  max 32.3
TD/BIG/rec4             Boxer 27.0  Kickboxer 20.5  Wrestler 27.3  BJJ 12.8  max 27.3
```

#### Fixed plans on SPECX (n=200 a deck v LOOKAHEAD)

```
LOOKAHEAD               Boxer 55.5  Kickboxer 55.3  Wrestler 46.0  BJJ 39.0  max 55.5
TD/FIRST/rec4/READ      Boxer 27.0  Kickboxer 29.0  Wrestler 45.5  BJJ 17.8  max 45.5
HEAD/FIRST/rec4/READ    Boxer 40.5  Kickboxer 37.5  Wrestler 32.8  BJJ 9.5  max 40.5
GREEDY                  Boxer 31.8  Kickboxer 32.0  Wrestler 38.5  BJJ 12.3  max 38.5
SUB/FIRST/rec4          Boxer 25.0  Kickboxer 20.3  Wrestler 36.8  BJJ 16.0  max 36.8
MAX/FIRST/rec4/READ     Boxer 32.5  Kickboxer 36.3  Wrestler 32.8  BJJ 10.5  max 36.3
SETUP/FIRST/rec4/READ   Boxer 34.0  Kickboxer 35.8  Wrestler 30.3  BJJ 9.5  max 35.8
TD/FIRST/rec4           Boxer 18.5  Kickboxer 13.8  Wrestler 35.5  BJJ 19.5  max 35.5
SUB/FIRST/rec4/READ     Boxer 34.5  Kickboxer 25.0  Wrestler 34.5  BJJ 20.8  max 34.5
SUB/BIG/rec4/READ       Boxer 22.5  Kickboxer 14.8  Wrestler 33.0  BJJ 14.8  max 33.0
CLINCH/FIRST/rec4/READ  Boxer 32.0  Kickboxer 9.0  Wrestler 32.5  BJJ 9.8  max 32.5
HEAD/FIRST/rec4         Boxer 25.5  Kickboxer 23.5  Wrestler 32.5  BJJ 9.0  max 32.5
TD/BIG/rec4/READ        Boxer 20.0  Kickboxer 19.3  Wrestler 32.3  BJJ 13.5  max 32.3
LEGS/FIRST/rec4/READ    Boxer 29.8  Kickboxer 26.0  Wrestler 9.8  BJJ 11.0  max 29.8
TD/BIG/rec4             Boxer 15.8  Kickboxer 11.5  Wrestler 23.0  BJJ 9.3  max 23.0
SUB/BIG/rec4            Boxer 14.2  Kickboxer 11.0  Wrestler 23.0  BJJ 11.5  max 23.0
```

#### Fixed plans on MISFIT (n=200 a deck v LOOKAHEAD)

```
LOOKAHEAD               Boxer 55.3  Kickboxer 48.0  Wrestler 48.3  BJJ 41.5  max 55.3
TD/FIRST/rec4/READ      Boxer 29.0  Kickboxer 23.5  Wrestler 39.3  BJJ 18.0  max 39.3
GREEDY                  Boxer 27.8  Kickboxer 25.3  Wrestler 38.5  BJJ 13.8  max 38.5
HEAD/FIRST/rec4/READ    Boxer 36.3  Kickboxer 35.8  Wrestler 32.5  BJJ 8.8  max 36.3
TD/FIRST/rec4           Boxer 18.5  Kickboxer 8.8  Wrestler 35.0  BJJ 15.5  max 35.0
SUB/FIRST/rec4/READ     Boxer 30.3  Kickboxer 19.8  Wrestler 33.3  BJJ 20.0  max 33.3
SUB/BIG/rec4/READ       Boxer 20.0  Kickboxer 14.5  Wrestler 33.3  BJJ 15.5  max 33.3
TD/BIG/rec4/READ        Boxer 22.3  Kickboxer 18.3  Wrestler 32.5  BJJ 14.8  max 32.5
MAX/FIRST/rec4/READ     Boxer 32.3  Kickboxer 31.5  Wrestler 27.0  BJJ 9.0  max 32.3
SETUP/FIRST/rec4/READ   Boxer 31.3  Kickboxer 30.5  Wrestler 29.5  BJJ 11.5  max 31.3
SUB/FIRST/rec4          Boxer 23.0  Kickboxer 13.5  Wrestler 30.0  BJJ 14.8  max 30.0
CLINCH/FIRST/rec4/READ  Boxer 28.5  Kickboxer 5.3  Wrestler 25.5  BJJ 11.3  max 28.5
LEGS/FIRST/rec4/READ    Boxer 28.0  Kickboxer 20.3  Wrestler 12.5  BJJ 9.8  max 28.0
HEAD/FIRST/rec4         Boxer 24.3  Kickboxer 22.3  Wrestler 26.5  BJJ 6.5  max 26.5
TD/BIG/rec4             Boxer 14.2  Kickboxer 14.0  Wrestler 23.3  BJJ 12.5  max 23.3
SUB/BIG/rec4            Boxer 12.5  Kickboxer 11.8  Wrestler 22.0  BJJ 10.5  max 22.0
```

#### Fixed plans on READS2 (n=200 a deck v LOOKAHEAD)

```
LOOKAHEAD               Boxer 57.5  Kickboxer 55.3  Wrestler 49.0  BJJ 44.0  max 57.5
SETUP/FIRST/rec4/READ   Boxer 45.8  Kickboxer 56.8  Wrestler 37.8  BJJ 11.0  max 56.8
SUB/FIRST/rec4/READ     Boxer 47.5  Kickboxer 32.5  Wrestler 45.3  BJJ 26.3  max 47.5
HEAD/FIRST/rec4/READ    Boxer 46.0  Kickboxer 44.3  Wrestler 35.8  BJJ 9.8  max 46.0
TD/FIRST/rec4/READ      Boxer 41.3  Kickboxer 32.5  Wrestler 45.0  BJJ 24.0  max 45.0
MAX/FIRST/rec4/READ     Boxer 44.0  Kickboxer 41.5  Wrestler 36.3  BJJ 10.3  max 44.0
GREEDY                  Boxer 31.8  Kickboxer 34.3  Wrestler 43.0  BJJ 16.5  max 43.0
LEGS/FIRST/rec4/READ    Boxer 42.0  Kickboxer 27.0  Wrestler 15.8  BJJ 8.3  max 42.0
CLINCH/FIRST/rec4/READ  Boxer 39.3  Kickboxer 12.0  Wrestler 32.5  BJJ 12.3  max 39.3
SUB/FIRST/rec4          Boxer 24.0  Kickboxer 19.5  Wrestler 37.8  BJJ 20.3  max 37.8
TD/FIRST/rec4           Boxer 22.8  Kickboxer 11.5  Wrestler 36.0  BJJ 23.3  max 36.0
SUB/BIG/rec4/READ       Boxer 26.8  Kickboxer 18.8  Wrestler 35.0  BJJ 16.5  max 35.0
TD/BIG/rec4/READ        Boxer 25.0  Kickboxer 23.5  Wrestler 33.8  BJJ 13.8  max 33.8
HEAD/FIRST/rec4         Boxer 26.5  Kickboxer 25.8  Wrestler 32.8  BJJ 8.5  max 32.8
TD/BIG/rec4             Boxer 13.5  Kickboxer 13.0  Wrestler 28.0  BJJ 10.3  max 28.0
SUB/BIG/rec4            Boxer 12.3  Kickboxer 10.5  Wrestler 23.3  BJJ 11.3  max 23.3
```

#### Fixed plans on TELLBAND (n=200 a deck v LOOKAHEAD)

```
LOOKAHEAD               Boxer 60.8  Kickboxer 51.0  Wrestler 48.8  BJJ 43.3  max 60.8
TD/FIRST/rec4/READ      Boxer 35.5  Kickboxer 25.8  Wrestler 41.8  BJJ 19.8  max 41.8
MAX/FIRST/rec4/READ     Boxer 41.0  Kickboxer 36.5  Wrestler 34.5  BJJ 11.0  max 41.0
HEAD/FIRST/rec4/READ    Boxer 40.8  Kickboxer 36.5  Wrestler 35.5  BJJ 7.2  max 40.8
GREEDY                  Boxer 38.3  Kickboxer 31.5  Wrestler 40.3  BJJ 15.5  max 40.3
SUB/FIRST/rec4/READ     Boxer 39.0  Kickboxer 25.5  Wrestler 37.5  BJJ 23.3  max 39.0
SETUP/FIRST/rec4/READ   Boxer 38.8  Kickboxer 33.0  Wrestler 30.0  BJJ 8.8  max 38.8
TD/FIRST/rec4           Boxer 23.5  Kickboxer 13.3  Wrestler 38.0  BJJ 25.3  max 38.0
CLINCH/FIRST/rec4/READ  Boxer 33.0  Kickboxer 8.0  Wrestler 37.0  BJJ 9.0  max 37.0
LEGS/FIRST/rec4/READ    Boxer 36.3  Kickboxer 25.0  Wrestler 8.0  BJJ 8.5  max 36.3
SUB/FIRST/rec4          Boxer 32.0  Kickboxer 16.5  Wrestler 36.0  BJJ 20.5  max 36.0
SUB/BIG/rec4/READ       Boxer 24.5  Kickboxer 14.8  Wrestler 35.3  BJJ 17.3  max 35.3
TD/BIG/rec4/READ        Boxer 25.8  Kickboxer 15.3  Wrestler 34.8  BJJ 14.5  max 34.8
HEAD/FIRST/rec4         Boxer 30.5  Kickboxer 29.5  Wrestler 29.8  BJJ 7.2  max 30.5
TD/BIG/rec4             Boxer 22.5  Kickboxer 10.0  Wrestler 27.3  BJJ 10.5  max 27.3
SUB/BIG/rec4            Boxer 13.0  Kickboxer 11.3  Wrestler 27.0  BJJ 11.5  max 27.0
```

#### Fixed plans on STAKE3 (n=200 a deck v LOOKAHEAD)

```
LOOKAHEAD               Boxer 58.5  Kickboxer 54.0  Wrestler 45.0  BJJ 44.5  max 58.5
TD/FIRST/rec4/READ      Boxer 30.5  Kickboxer 32.0  Wrestler 46.3  BJJ 23.3  max 46.3
GREEDY                  Boxer 28.0  Kickboxer 32.5  Wrestler 41.0  BJJ 15.5  max 41.0
HEAD/FIRST/rec4/READ    Boxer 39.3  Kickboxer 39.8  Wrestler 35.3  BJJ 8.5  max 39.8
SUB/FIRST/rec4/READ     Boxer 37.3  Kickboxer 28.5  Wrestler 39.5  BJJ 23.0  max 39.5
SETUP/FIRST/rec4/READ   Boxer 35.0  Kickboxer 39.3  Wrestler 32.3  BJJ 11.8  max 39.3
MAX/FIRST/rec4/READ     Boxer 33.8  Kickboxer 37.5  Wrestler 32.8  BJJ 12.3  max 37.5
SUB/FIRST/rec4          Boxer 24.0  Kickboxer 18.8  Wrestler 36.5  BJJ 19.8  max 36.5
CLINCH/FIRST/rec4/READ  Boxer 36.3  Kickboxer 10.3  Wrestler 34.0  BJJ 13.8  max 36.3
TD/FIRST/rec4           Boxer 18.8  Kickboxer 10.5  Wrestler 35.8  BJJ 23.0  max 35.8
SUB/BIG/rec4/READ       Boxer 23.5  Kickboxer 16.0  Wrestler 34.0  BJJ 16.3  max 34.0
TD/BIG/rec4/READ        Boxer 21.8  Kickboxer 20.5  Wrestler 33.0  BJJ 13.8  max 33.0
LEGS/FIRST/rec4/READ    Boxer 32.8  Kickboxer 27.3  Wrestler 13.5  BJJ 10.3  max 32.8
HEAD/FIRST/rec4         Boxer 26.3  Kickboxer 24.3  Wrestler 30.3  BJJ 7.8  max 30.3
TD/BIG/rec4             Boxer 15.0  Kickboxer 11.0  Wrestler 28.0  BJJ 9.5  max 28.0
SUB/BIG/rec4            Boxer 11.0  Kickboxer 9.5  Wrestler 21.5  BJJ 11.0  max 21.5
```

#### Fixed plans on TELLHIDE (n=200 a deck v LOOKAHEAD)

```
LOOKAHEAD               Boxer 60.3  Kickboxer 48.5  Wrestler 47.0  BJJ 38.0  max 60.3
SETUP/FIRST/rec4/READ   Boxer 43.0  Kickboxer 38.0  Wrestler 24.8  BJJ 11.0  max 43.0
TD/FIRST/rec4/READ      Boxer 41.3  Kickboxer 25.5  Wrestler 42.8  BJJ 20.5  max 42.8
HEAD/FIRST/rec4/READ    Boxer 42.8  Kickboxer 38.5  Wrestler 33.8  BJJ 13.3  max 42.8
GREEDY                  Boxer 36.8  Kickboxer 37.0  Wrestler 41.0  BJJ 14.0  max 41.0
MAX/FIRST/rec4/READ     Boxer 40.5  Kickboxer 33.5  Wrestler 39.8  BJJ 10.3  max 40.5
CLINCH/FIRST/rec4/READ  Boxer 37.5  Kickboxer 8.3  Wrestler 38.8  BJJ 10.8  max 38.8
SUB/FIRST/rec4          Boxer 29.0  Kickboxer 18.3  Wrestler 38.0  BJJ 24.3  max 38.0
SUB/FIRST/rec4/READ     Boxer 34.5  Kickboxer 27.3  Wrestler 36.3  BJJ 21.0  max 36.3
TD/BIG/rec4/READ        Boxer 28.7  Kickboxer 13.5  Wrestler 36.3  BJJ 13.0  max 36.3
LEGS/FIRST/rec4/READ    Boxer 34.5  Kickboxer 24.8  Wrestler 10.8  BJJ 7.8  max 34.5
SUB/BIG/rec4/READ       Boxer 25.8  Kickboxer 13.8  Wrestler 33.0  BJJ 16.0  max 33.0
TD/FIRST/rec4           Boxer 27.8  Kickboxer 14.8  Wrestler 30.8  BJJ 19.5  max 30.8
HEAD/FIRST/rec4         Boxer 30.0  Kickboxer 28.5  Wrestler 30.5  BJJ 10.0  max 30.5
TD/BIG/rec4             Boxer 23.3  Kickboxer 9.5  Wrestler 20.3  BJJ 9.8  max 23.3
SUB/BIG/rec4            Boxer 18.0  Kickboxer 8.8  Wrestler 18.5  BJJ 10.0  max 18.5
```

#### Fixed plans on SPECCOUNTER (n=200 a deck v LOOKAHEAD)

```
LOOKAHEAD               Boxer 62.7  Kickboxer 57.8  Wrestler 47.5  BJJ 33.3  max 62.7
SETUP/FIRST/rec4/READ   Boxer 40.3  Kickboxer 38.5  Wrestler 25.0  BJJ 8.0  max 40.3
MAX/FIRST/rec4/READ     Boxer 38.0  Kickboxer 34.8  Wrestler 28.0  BJJ 7.2  max 38.0
HEAD/FIRST/rec4/READ    Boxer 38.0  Kickboxer 35.5  Wrestler 32.5  BJJ 6.0  max 38.0
GREEDY                  Boxer 37.3  Kickboxer 33.0  Wrestler 33.8  BJJ 12.3  max 37.3
TD/FIRST/rec4/READ      Boxer 28.5  Kickboxer 23.0  Wrestler 37.0  BJJ 14.8  max 37.0
SUB/FIRST/rec4          Boxer 29.0  Kickboxer 19.0  Wrestler 36.3  BJJ 15.5  max 36.3
SUB/FIRST/rec4/READ     Boxer 35.0  Kickboxer 22.3  Wrestler 31.0  BJJ 16.8  max 35.0
TD/FIRST/rec4           Boxer 22.3  Kickboxer 13.5  Wrestler 33.3  BJJ 16.5  max 33.3
LEGS/FIRST/rec4/READ    Boxer 33.0  Kickboxer 20.0  Wrestler 9.0  BJJ 7.5  max 33.0
TD/BIG/rec4/READ        Boxer 26.5  Kickboxer 18.3  Wrestler 29.5  BJJ 13.3  max 29.5
CLINCH/FIRST/rec4/READ  Boxer 27.3  Kickboxer 7.2  Wrestler 28.7  BJJ 9.0  max 28.7
SUB/BIG/rec4/READ       Boxer 24.0  Kickboxer 15.3  Wrestler 27.5  BJJ 10.8  max 27.5
HEAD/FIRST/rec4         Boxer 27.3  Kickboxer 27.0  Wrestler 23.5  BJJ 6.5  max 27.3
TD/BIG/rec4             Boxer 17.0  Kickboxer 10.0  Wrestler 22.5  BJJ 10.3  max 22.5
SUB/BIG/rec4            Boxer 20.5  Kickboxer 12.0  Wrestler 19.3  BJJ 8.8  max 20.5
```

#### Fixed plans on MUSTSCORE (n=200 a deck v LOOKAHEAD)

```
LOOKAHEAD               Boxer 58.0  Kickboxer 58.3  Wrestler 42.0  BJJ 41.8  max 58.3
TD/FIRST/rec4/READ      Boxer 28.7  Kickboxer 33.0  Wrestler 41.8  BJJ 21.8  max 41.8
GREEDY                  Boxer 32.0  Kickboxer 33.5  Wrestler 39.8  BJJ 14.8  max 39.8
HEAD/FIRST/rec4/READ    Boxer 39.3  Kickboxer 39.3  Wrestler 35.3  BJJ 8.3  max 39.3
SUB/FIRST/rec4/READ     Boxer 34.5  Kickboxer 26.8  Wrestler 37.8  BJJ 19.0  max 37.8
MAX/FIRST/rec4/READ     Boxer 32.5  Kickboxer 37.8  Wrestler 28.5  BJJ 11.5  max 37.8
SETUP/FIRST/rec4/READ   Boxer 34.3  Kickboxer 37.5  Wrestler 33.5  BJJ 11.0  max 37.5
SUB/FIRST/rec4          Boxer 26.8  Kickboxer 20.0  Wrestler 37.0  BJJ 16.0  max 37.0
CLINCH/FIRST/rec4/READ  Boxer 36.3  Kickboxer 11.5  Wrestler 29.5  BJJ 10.3  max 36.3
TD/FIRST/rec4           Boxer 23.0  Kickboxer 13.3  Wrestler 35.0  BJJ 18.5  max 35.0
LEGS/FIRST/rec4/READ    Boxer 35.0  Kickboxer 28.7  Wrestler 12.5  BJJ 7.8  max 35.0
SUB/BIG/rec4/READ       Boxer 25.0  Kickboxer 18.3  Wrestler 32.8  BJJ 14.8  max 32.8
TD/BIG/rec4/READ        Boxer 22.8  Kickboxer 20.3  Wrestler 30.5  BJJ 12.3  max 30.5
HEAD/FIRST/rec4         Boxer 30.0  Kickboxer 25.3  Wrestler 28.5  BJJ 7.8  max 30.0
TD/BIG/rec4             Boxer 17.0  Kickboxer 14.0  Wrestler 27.3  BJJ 8.3  max 27.3
SUB/BIG/rec4            Boxer 13.8  Kickboxer 11.3  Wrestler 21.0  BJJ 9.0  max 21.0
```

#### Fixed plans on MUSTSCORE_TB (n=200 a deck v LOOKAHEAD)

```
LOOKAHEAD               Boxer 58.3  Kickboxer 58.3  Wrestler 40.5  BJJ 40.0  max 58.3
HEAD/FIRST/rec4/READ    Boxer 39.5  Kickboxer 41.0  Wrestler 34.5  BJJ 9.0  max 41.0
TD/FIRST/rec4/READ      Boxer 29.3  Kickboxer 33.5  Wrestler 39.8  BJJ 20.3  max 39.8
GREEDY                  Boxer 32.5  Kickboxer 34.5  Wrestler 39.5  BJJ 15.5  max 39.5
MAX/FIRST/rec4/READ     Boxer 32.5  Kickboxer 38.8  Wrestler 27.5  BJJ 11.5  max 38.8
SETUP/FIRST/rec4/READ   Boxer 35.0  Kickboxer 38.3  Wrestler 32.8  BJJ 10.5  max 38.3
SUB/FIRST/rec4/READ     Boxer 35.0  Kickboxer 28.0  Wrestler 37.0  BJJ 18.0  max 37.0
LEGS/FIRST/rec4/READ    Boxer 35.8  Kickboxer 30.0  Wrestler 14.0  BJJ 8.3  max 35.8
CLINCH/FIRST/rec4/READ  Boxer 35.5  Kickboxer 12.0  Wrestler 27.5  BJJ 11.0  max 35.5
SUB/FIRST/rec4          Boxer 27.3  Kickboxer 21.3  Wrestler 35.0  BJJ 14.8  max 35.0
TD/FIRST/rec4           Boxer 24.0  Kickboxer 12.0  Wrestler 35.0  BJJ 17.0  max 35.0
SUB/BIG/rec4/READ       Boxer 25.0  Kickboxer 19.0  Wrestler 34.0  BJJ 14.0  max 34.0
HEAD/FIRST/rec4         Boxer 30.0  Kickboxer 26.0  Wrestler 28.0  BJJ 7.5  max 30.0
TD/BIG/rec4/READ        Boxer 23.0  Kickboxer 21.5  Wrestler 29.5  BJJ 11.5  max 29.5
TD/BIG/rec4             Boxer 17.5  Kickboxer 15.5  Wrestler 25.5  BJJ 7.2  max 25.5
SUB/BIG/rec4            Boxer 13.8  Kickboxer 11.5  Wrestler 19.3  BJJ 8.5  max 19.3
```

#### Fixed plans on STRIP (n=200 a deck v LOOKAHEAD)

```
LOOKAHEAD               Boxer 59.5  Kickboxer 60.3  Wrestler 43.3  BJJ 30.0  max 60.3
HEAD/FIRST/rec4/READ    Boxer 38.5  Kickboxer 52.0  Wrestler 25.5  BJJ 7.2  max 52.0
SETUP/FIRST/rec4/READ   Boxer 45.5  Kickboxer 48.3  Wrestler 23.5  BJJ 7.8  max 48.3
MAX/FIRST/rec4/READ     Boxer 41.8  Kickboxer 43.8  Wrestler 24.3  BJJ 8.5  max 43.8
SUB/FIRST/rec4/READ     Boxer 42.0  Kickboxer 31.0  Wrestler 41.3  BJJ 17.8  max 42.0
GREEDY                  Boxer 26.5  Kickboxer 39.3  Wrestler 25.8  BJJ 10.8  max 39.3
TD/FIRST/rec4/READ      Boxer 33.5  Kickboxer 33.5  Wrestler 39.0  BJJ 16.0  max 39.0
LEGS/FIRST/rec4/READ    Boxer 36.3  Kickboxer 27.8  Wrestler 8.8  BJJ 6.5  max 36.3
CLINCH/FIRST/rec4/READ  Boxer 35.8  Kickboxer 10.8  Wrestler 25.3  BJJ 5.8  max 35.8
SUB/FIRST/rec4          Boxer 22.8  Kickboxer 11.5  Wrestler 28.0  BJJ 13.3  max 28.0
SUB/BIG/rec4/READ       Boxer 25.0  Kickboxer 18.8  Wrestler 25.5  BJJ 11.3  max 25.5
TD/BIG/rec4/READ        Boxer 23.0  Kickboxer 20.0  Wrestler 25.5  BJJ 12.5  max 25.5
HEAD/FIRST/rec4         Boxer 23.8  Kickboxer 21.8  Wrestler 18.8  BJJ 6.5  max 23.8
TD/FIRST/rec4           Boxer 18.0  Kickboxer 10.8  Wrestler 20.0  BJJ 14.2  max 20.0
TD/BIG/rec4             Boxer 16.5  Kickboxer 5.3  Wrestler 13.3  BJJ 6.3  max 16.5
SUB/BIG/rec4            Boxer 13.0  Kickboxer 8.5  Wrestler 14.2  BJJ 9.5  max 14.2
```

#### Fixed plans on FINAL (n=200 a deck v LOOKAHEAD)

```
LOOKAHEAD               Boxer 51.7  Kickboxer 50.5  Wrestler 52.9  BJJ 48.5  max 52.9
TD/FIRST/rec4/READ      Boxer 24.8  Kickboxer 24.5  Wrestler 45.3  BJJ 26.4  max 45.3
BODY/FIRST/rec4/READ    Boxer 43.0  Kickboxer 38.8  Wrestler 16.3  BJJ 7.2  max 43.0
SUB/FIRST/rec4/READ     Boxer 24.3  Kickboxer 22.5  Wrestler 42.5  BJJ 29.4  max 42.5
FEINT/FIRST/rec4/READ   Boxer 31.3  Kickboxer 40.8  Wrestler 35.3  BJJ 11.0  max 40.8
SETUP/FIRST/rec4/READ   Boxer 30.5  Kickboxer 40.8  Wrestler 34.4  BJJ 9.6  max 40.8
MAX/FIRST/rec4/READ     Boxer 27.5  Kickboxer 38.5  Wrestler 38.0  BJJ 13.3  max 38.5
HEAD/FIRST/rec4/READ    Boxer 30.3  Kickboxer 37.3  Wrestler 35.6  BJJ 12.9  max 37.3
CLINCH/FIRST/rec4/READ  Boxer 25.5  Kickboxer 8.8  Wrestler 36.9  BJJ 6.8  max 36.9
COMBO/FIRST/rec4/READ   Boxer 25.9  Kickboxer 13.8  Wrestler 33.5  BJJ 9.9  max 33.5
BODY/FIRST/rec4         Boxer 32.0  Kickboxer 22.0  Wrestler 8.9  BJJ 5.5  max 32.0
SUB/BIG/rec4/READ       Boxer 12.0  Kickboxer 11.9  Wrestler 27.8  BJJ 15.5  max 27.8
MAX/BIG/rec4/READ       Boxer 15.8  Kickboxer 27.0  Wrestler 22.9  BJJ 6.5  max 27.0
FEINT/BIG/rec4/READ     Boxer 21.3  Kickboxer 26.5  Wrestler 24.8  BJJ 7.4  max 26.5
HEAD/BIG/rec4/READ      Boxer 13.8  Kickboxer 25.5  Wrestler 21.5  BJJ 5.9  max 25.5
GREEDY                  Boxer 23.5  Kickboxer 24.5  Wrestler 21.6  BJJ 11.4  max 24.5
```

## Release gates side by side: v12 / ALL3_SPEC / FINAL (the brief's balance bars below the ten)

| gate | v12 | ALL3_SPEC | FINAL |
|---|---|---|---|
| Round 3 reached 60-80% | FAIL 99.9 | PASS 78.1 | PASS 64.5 |
| KO+TKO+SUB 45-60% | FAIL 0.5 | PASS 48.1 | FAIL 60.2 |
| Decision 38-52% | FAIL 75.7 | PASS 41.3 | PASS 39.6 |
| Draws <= 2% | FAIL 23.8 | FAIL 10.5 | PASS 0.1 |
| First-activator decisive share <= 53% | PASS 50.1 | PASS 51.9 | FAIL 53.5 |
| Striker-first v grappler-first 47-53% | PASS strikers 47.6 | FAIL strikers 59.1 | PASS strikers 51.1 |
| No pairing side > 60% | FAIL Wrestler v Boxer 75.0 | FAIL Boxer v BJJ 67.8 | PASS Wrestler v Boxer 58.1 |
| Fixed plan <= 60% (best plan, worst deck) | FAIL Boxer LEGS/FIRST/rec4/READ 40.6; Kickboxer MAX/FIRST/rec4/READ 46.8; Wrestler TD/FIRST/rec4/READ 62.5; BJJ TD/FIRST/rec4/READ 32.1 | PASS Boxer HEAD/FIRST/rec4/READ 39.5; Kickboxer HEAD/FIRST/rec4/READ 37.3; Wrestler TD/FIRST/rec4/READ 44.3; BJJ TD/FIRST/rec4 23.0 | PASS Boxer BODY/FIRST/rec4/READ 43.0; Kickboxer FEINT/FIRST/rec4/READ 40.8; Wrestler TD/FIRST/rec4/READ 45.3; BJJ SUB/FIRST/rec4/READ 29.4 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | FAIL 51.9 (premium 1.9) | PASS 55.8 (premium 5.8) | PASS 61.7 (premium 11.7) |
| LOOKAHEAD v GREEDY >= 65% | FAIL 59.3 | PASS 69.6 | PASS 76.5 |
| Each fighter 45-55% | FAIL Boxer 43.9, Kickboxer 53.6, Wrestler 64.9, BJJ 37.6 | FAIL Boxer 57.8, Kickboxer 51.3, Wrestler 51.7, BJJ 39.3 | PASS Boxer 47.8, Kickboxer 53.4, Wrestler 53.4, BJJ 45.5 |
| No fighter beats all three | FAIL Wrestler | FAIL Boxer | FAIL Kickboxer |
| Finish rate 25-60% | FAIL 0.5 | PASS 48.1 | FAIL 60.2 |
| Most finishes in rounds 2-3 | PASS 99.4% of finishes | PASS 90.2% of finishes | PASS 84.4% of finishes |
| First activator 47-53% (score) | PASS 50.1 | PASS 51.7 | FAIL 53.5 |
| oracle v NOREAD >= 65 | FAIL 53.9 | FAIL 57.1 | PASS 71.3 |

Release gates passed: v12 2/10, ALL3_SPEC 7/10, FINAL 8/10
RESULT_RELEASE 8/10

### The 85-plan fixed grid on FINAL (n=100 a deck v LOOKAHEAD; the 20 best by their best deck)

```
SUB/FIRST/rec4/READ     Boxer 20.0  Kickboxer 24.0  Wrestler 46.0  BJJ 29.0  max 46.0
FEINT/FIRST/rec4/READ   Boxer 30.0  Kickboxer 46.0  Wrestler 29.0  BJJ 14.0  max 46.0
BODY/FIRST/rec4/READ    Boxer 43.0  Kickboxer 42.0  Wrestler 18.0  BJJ 8.0  max 43.0
MAX/FIRST/rec4/READ     Boxer 32.0  Kickboxer 42.0  Wrestler 38.0  BJJ 9.5  max 42.0
HEAD/FIRST/rec4/READ    Boxer 29.0  Kickboxer 41.5  Wrestler 38.0  BJJ 12.0  max 41.5
TD/FIRST/rec4/READ      Boxer 15.0  Kickboxer 31.0  Wrestler 41.0  BJJ 24.0  max 41.0
SETUP/FIRST/rec4/READ   Boxer 25.0  Kickboxer 38.0  Wrestler 38.0  BJJ 9.0  max 38.0
BODY/FIRST/rec4         Boxer 36.0  Kickboxer 26.0  Wrestler 10.5  BJJ 4.0  max 36.0
COMBO/FIRST/rec4/READ   Boxer 23.0  Kickboxer 13.0  Wrestler 35.0  BJJ 11.5  max 35.0
SUB/BIG/rec4/READ       Boxer 11.0  Kickboxer 11.0  Wrestler 34.0  BJJ 13.0  max 34.0
HEAD/BIG/rec4/READ      Boxer 13.0  Kickboxer 32.0  Wrestler 21.5  BJJ 6.5  max 32.0
FEINT/BIG/rec4/READ     Boxer 17.0  Kickboxer 32.0  Wrestler 29.0  BJJ 9.5  max 32.0
MAX/BIG/rec4/READ       Boxer 17.0  Kickboxer 31.0  Wrestler 23.0  BJJ 4.0  max 31.0
CLINCH/FIRST/rec4/READ  Boxer 28.0  Kickboxer 8.0  Wrestler 31.0  BJJ 7.0  max 31.0
BODY/BLOCK/rec6         Boxer 31.0  Kickboxer 17.0  Wrestler 3.0  BJJ 2.0  max 31.0
BODY/BIG/rec4/READ      Boxer 30.0  Kickboxer 30.0  Wrestler 10.5  BJJ 2.5  max 30.0
LEGS/FIRST/rec4/READ    Boxer 30.0  Kickboxer 25.5  Wrestler 12.0  BJJ 7.0  max 30.0
SETUP/BIG/rec4/READ     Boxer 16.0  Kickboxer 23.0  Wrestler 29.0  BJJ 4.0  max 29.0
BODY/BLOCK/rec0         Boxer 29.0  Kickboxer 21.0  Wrestler 8.0  BJJ 3.0  max 29.0
BODY/BIG/rec4           Boxer 27.0  Kickboxer 19.0  Wrestler 7.5  BJJ 2.0  max 27.0
```

Grid averages (85 plans): Read-using 16.9 v Read-ignoring 10.6; reaction rules FIRST 18.7, BIG 12.7, BLOCK 10.8, NEVER 8.7

### The best plans re-run on fresh seeds on FINAL (n=400 a deck v LOOKAHEAD; 14 best of the grid + the best always-Read-first plans + LOOKAHEAD + GREEDY)

```
LOOKAHEAD               Boxer 51.7  Kickboxer 50.5  Wrestler 52.9  BJJ 48.5  max 52.9
TD/FIRST/rec4/READ      Boxer 24.8  Kickboxer 24.5  Wrestler 45.3  BJJ 26.4  max 45.3
BODY/FIRST/rec4/READ    Boxer 43.0  Kickboxer 38.8  Wrestler 16.3  BJJ 7.2  max 43.0
SUB/FIRST/rec4/READ     Boxer 24.3  Kickboxer 22.5  Wrestler 42.5  BJJ 29.4  max 42.5
FEINT/FIRST/rec4/READ   Boxer 31.3  Kickboxer 40.8  Wrestler 35.3  BJJ 11.0  max 40.8
SETUP/FIRST/rec4/READ   Boxer 30.5  Kickboxer 40.8  Wrestler 34.4  BJJ 9.6  max 40.8
MAX/FIRST/rec4/READ     Boxer 27.5  Kickboxer 38.5  Wrestler 38.0  BJJ 13.3  max 38.5
HEAD/FIRST/rec4/READ    Boxer 30.3  Kickboxer 37.3  Wrestler 35.6  BJJ 12.9  max 37.3
CLINCH/FIRST/rec4/READ  Boxer 25.5  Kickboxer 8.8  Wrestler 36.9  BJJ 6.8  max 36.9
COMBO/FIRST/rec4/READ   Boxer 25.9  Kickboxer 13.8  Wrestler 33.5  BJJ 9.9  max 33.5
BODY/FIRST/rec4         Boxer 32.0  Kickboxer 22.0  Wrestler 8.9  BJJ 5.5  max 32.0
SUB/BIG/rec4/READ       Boxer 12.0  Kickboxer 11.9  Wrestler 27.8  BJJ 15.5  max 27.8
MAX/BIG/rec4/READ       Boxer 15.8  Kickboxer 27.0  Wrestler 22.9  BJJ 6.5  max 27.0
FEINT/BIG/rec4/READ     Boxer 21.3  Kickboxer 26.5  Wrestler 24.8  BJJ 7.4  max 26.5
HEAD/BIG/rec4/READ      Boxer 13.8  Kickboxer 25.5  Wrestler 21.5  BJJ 5.9  max 25.5
GREEDY                  Boxer 23.5  Kickboxer 24.5  Wrestler 21.6  BJJ 11.4  max 24.5
```

Best plan minus LOOKAHEAD with the same deck: Boxer BODY/FIRST/rec4/READ -8.7; Kickboxer FEINT/FIRST/rec4/READ -9.8; Wrestler TD/FIRST/rec4/READ -7.6; BJJ SUB/FIRST/rec4/READ -19.1

### The four policies of patch 9 on ALL3_SPEC (each v LOOKAHEAD, seats swapped, 16 pairings x n=50; numbers for the policy's seat)

| policy | score v LOOKAHEAD | reactions a bout (Basic Cover) | specialist answers a bout | Reads a bout | Read-answered a bout | ground progress a bout | sub attempts a bout | momentum spent a bout |
|---|---:|---|---:|---:|---:|---:|---:|---:|
| HEAD/NEVER/rec4 | 15.1 | 0.00 (0.00) | 0.00 | 0.00 | 0.00 | 0.65 | 0.00 | 0.01 |
| GREEDY | 29.4 | 6.96 (4.14) | 2.83 | 0.00 | 0.00 | 0.77 | 0.00 | 0.06 |
| REACTIVE | 33.3 | 6.14 (5.50) | 0.65 | 0.00 | 0.00 | 0.74 | 0.00 | 0.07 |
| LOOKAHEAD | 45.4 | 6.16 (5.45) | 0.71 | 0.67 | 0.44 | 0.89 | 0.41 | 0.06 |

### The four policies of patch 9 on FINAL (each v LOOKAHEAD, seats swapped, 16 pairings x n=50; numbers for the policy's seat)

| policy | score v LOOKAHEAD | reactions a bout (Basic Cover) | specialist answers a bout | Reads a bout | Read-answered a bout | ground progress a bout | sub attempts a bout | momentum spent a bout |
|---|---:|---|---:|---:|---:|---:|---:|---:|
| HEAD/NEVER/rec4 | 9.8 | 0.00 (0.00) | 0.00 | 0.00 | 0.00 | 0.57 | 0.00 | 0.01 |
| GREEDY | 19.4 | 6.32 (3.33) | 2.99 | 0.00 | 0.00 | 0.77 | 0.00 | 0.08 |
| REACTIVE | 26.8 | 5.06 (4.61) | 0.45 | 0.00 | 0.00 | 0.80 | 0.00 | 0.10 |
| LOOKAHEAD | 49.7 | 5.41 (4.63) | 0.78 | 1.48 | 1.01 | 0.98 | 0.50 | 0.06 |

### Skill rows on FINAL (seats swapped, 16 pairings x n=50)

| row (first bot's score) | FINAL |
|---|---:|
| LOOKAHEAD v LOOKAHEAD_NOREAD | 61.7 |
| LOOKAHEAD_ORACLE v LOOKAHEAD_NOREAD | 71.3 |
| LOOKAHEAD v GREEDY | 76.5 |
| LOOKAHEAD_ORACLE v LOOKAHEAD | 62.3 |
| LOOKAHEAD v LOOKAHEAD_NOREACT | 79.9 |
| GREEDY v RANDOM | 69.1 |
| LOOKAHEAD v RANDOM | 89.9 |
