### Dead turns and the headline numbers (LOOKAHEAD v LOOKAHEAD pairs, n=300 a pairing; premium rows n=50)

| arm | dead turns (0-1 attacks) | a bout | no attack at all | <= 1 card of any kind | standing / clinch | ground | boxer | kickboxer | wrestler | technician | release gates | finishes | Read premium | L v GREEDY |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| v15_RUL | 73.3 | 13.4 | 35.6 | 21.5 | 67.7 | 81.9 | 67.5 | 71.7 | 73.8 | 78.5 | 9/10 | 56.9 | 10.7 | 78.3 |
| v15_UPKICK-BANDK-KITJ-RUL | 57.1 | 10.4 | 13.6 | 16.8 | 45.5 | 74.0 | 66.7 | 70.8 | 49.7 | 46.2 | 9/10 | 57.1 | 9.9 | 78.5 |
| v15_UPKICK-BANDK-KITJ-RULNF | 57.2 | 10.7 | 13.6 | 16.6 | 45.9 | 73.9 | 67.6 | 70.7 | 49.4 | 45.9 | 10/10 | 54.8 | 12.2 | 80.3 |

### The release gates side by side

| gate | v15_RUL | v15_UPKICK-BANDK-KITJ-RUL | v15_UPKICK-BANDK-KITJ-RULNF |
|---|---|---|---|
| Round 3 reached 60-80% | PASS 65.5 | PASS 65.3 | PASS 68.5 |
| KO+TKO+SUB 45-60% | PASS 56.9 | PASS 57.1 | PASS 54.8 |
| Decision 38-52% | PASS 43.0 | PASS 42.8 | PASS 45.1 |
| Draws <= 2% | PASS 0.1 | PASS 0.1 | PASS 0.1 |
| First-activator decisive share <= 53% | FAIL 53.7 | PASS 51.3 | PASS 51.1 |
| Striker-first v grappler-first 47-53% | PASS strikers 48.7 | FAIL strikers 54.5 | PASS strikers 50.0 |
| No pairing side > 60% | PASS BJJ v Kickboxer 54.8 | PASS Boxer v Wrestler 58.3 | PASS Kickboxer v BJJ 56.8 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer BODY/COVER/rec4/READ 46.0; Kickboxer FEINT/FIRST/rec4/READ 28.0; Wrestler TD/GUARD/rec4 37.5; BJJ SUB/FIRST/rec4 24.0 | PASS Boxer BODY/COVER/rec4/READ 48.0; Kickboxer BODY/GUARD/rec4 42.5; Wrestler TD/COVER/rec4 36.0; BJJ TD/FIRST/rec4 13.0 | PASS Boxer SETUP/FIRST/rec4/READ 27.0; Kickboxer SETUP/FIRST/rec4/READ 44.0; Wrestler TD/COVER/rec4 36.0; BJJ METER/FIRST/rec4/READ 20.0 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 60.7 (premium 10.7) | PASS 59.9 (premium 9.9) | PASS 62.2 (premium 12.2) |
| LOOKAHEAD v GREEDY >= 65% | PASS 78.3 | PASS 78.5 | PASS 80.3 |
| Each fighter 45-55% | PASS Boxer 51.4, Kickboxer 47.3, Wrestler 50.3, BJJ 51.0 | PASS Boxer 53.9, Kickboxer 50.6, Wrestler 48.7, BJJ 46.8 | PASS Boxer 47.5, Kickboxer 52.5, Wrestler 51.2, BJJ 48.8 |
| No fighter beats all three | FAIL Boxer | FAIL Boxer | PASS none |
| Finish rate 25-60% | PASS 56.9 | PASS 57.1 | PASS 54.8 |
| Most finishes in rounds 2-3 | PASS 79.1% of finishes | PASS 79.2% of finishes | PASS 82.0% of finishes |
| First activator 47-53% (score) | FAIL 53.7 | PASS 51.3 | PASS 51.1 |
| oracle v NOREAD >= 65 | FAIL 62.7 | FAIL 63.7 | PASS 67.9 |
| Read premium >= 8 | PASS 10.7 | PASS 9.9 | PASS 12.2 |
| release gates passed | 9/10 | 9/10 | 10/10 |
| READCARD1 bar passed | 6/7 | 5/7 | 7/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| v15_RUL | ok 10.7 | X 62.7 | ok 46.0 | ok 51.4 / 47.3 / 50.3 / 51.0 | ok 48.7 | ok 0.1 | ok 56.9 | 6/7 | 9/10 | 78.3 | 65.5 | 8.5 | 4.5 | BODY/COVER/rec4/READ Boxer 46.0 |
| v15_UPKICK-BANDK-KITJ-RUL | ok 9.9 | X 63.7 | ok 48.0 | ok 53.9 / 50.6 / 48.7 / 46.8 | X 54.5 | ok 0.1 | ok 57.1 | 5/7 | 9/10 | 78.5 | 65.3 | 10.0 | 2.0 | BODY/COVER/rec4/READ Boxer 48.0 |
| v15_UPKICK-BANDK-KITJ-RULNF | ok 12.2 | ok 67.9 | ok 44.0 | ok 47.5 / 52.5 / 51.2 / 48.8 | ok 50.0 | ok 0.1 | ok 54.8 | 7/7 | 10/10 | 80.3 | 68.5 | 10.0 | 2.0 | SETUP/FIRST/rec4/READ Kickboxer 44.0 |

### Fighters (row v column)

- v15_RUL: Boxer [v Kickboxer 51.8, v Wrestler 51.8, v BJJ 52.0]; Kickboxer [v Boxer 48.2, v Wrestler 45.8, v BJJ 45.2]; Wrestler [v Boxer 48.2, v Kickboxer 54.2, v BJJ 48.8]; BJJ [v Boxer 48.0, v Kickboxer 54.8, v Wrestler 51.2]
- v15_UPKICK-BANDK-KITJ-RUL: Boxer [v Kickboxer 51.1, v Wrestler 58.3, v BJJ 56.0]; Kickboxer [v Boxer 48.9, v Wrestler 46.7, v BJJ 56.8]; Wrestler [v Boxer 41.7, v Kickboxer 53.3, v BJJ 49.8]; BJJ [v Boxer 44.0, v Kickboxer 43.2, v Wrestler 50.2]
- v15_UPKICK-BANDK-KITJ-RULNF: Boxer [v Kickboxer 43.7, v Wrestler 48.2, v BJJ 48.2]; Kickboxer [v Boxer 56.3, v Wrestler 46.7, v BJJ 56.8]; Wrestler [v Boxer 51.8, v Kickboxer 53.3, v BJJ 49.8]; BJJ [v Boxer 51.8, v Kickboxer 43.2, v Wrestler 50.2]
RESULT_ROW v15_RUL gates 9/10 dead 73.3 noattack 35.6 finishes 56.9 premium 10.7 thinking 78.3
RESULT_ROW v15_UPKICK-BANDK-KITJ-RUL gates 9/10 dead 57.1 noattack 13.6 finishes 57.1 premium 9.9 thinking 78.5
RESULT_ROW v15_UPKICK-BANDK-KITJ-RULNF gates 10/10 dead 57.2 noattack 13.6 finishes 54.8 premium 12.2 thinking 80.3
