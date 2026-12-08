### Dead turns and the headline numbers (LOOKAHEAD v LOOKAHEAD pairs, n=300 a pairing; premium rows n=50)

| arm | dead turns (0-1 attacks) | a bout | no attack at all | <= 1 card of any kind | standing / clinch | ground | boxer | kickboxer | wrestler | technician | release gates | finishes | Read premium | L v GREEDY |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| v15_T16 | 57.2 | 10.7 | 13.6 | 16.6 | 45.9 | 73.9 | 67.6 | 70.7 | 49.4 | 45.9 | 9/9 | 54.8 | 12.2 | 80.3 |
| v15_T16-BXL | 53.5 | 9.6 | 11.9 | 17.0 | 39.1 | 73.8 | 50.6 | 70.2 | 49.3 | 45.6 | 9/9 | 56.6 | 11.8 | 77.8 |
| v15_T16-BXW | 56.7 | 10.5 | 13.2 | 16.8 | 45.0 | 73.8 | 64.7 | 71.0 | 49.6 | 46.0 | 9/9 | 54.9 | 12.5 | 78.9 |
| v15_T16-KBC | 54.4 | 10.2 | 12.3 | 17.1 | 41.5 | 73.9 | 67.7 | 58.6 | 49.6 | 45.8 | 9/9 | 54.0 | 12.2 | 78.7 |
| v15_T16-KBL | 56.9 | 10.6 | 13.1 | 16.8 | 45.3 | 73.9 | 67.9 | 68.7 | 49.5 | 46.1 | 9/9 | 54.4 | 11.4 | 79.8 |
| v15_T16-SJ | 50.5 | 9.0 | 9.9 | 16.7 | 34.0 | 73.7 | 50.4 | 58.2 | 49.2 | 45.4 | 8/9 | 57.1 | 12.3 | 77.4 |
| v15_T16-SK | 50.9 | 9.2 | 10.6 | 17.4 | 34.9 | 73.8 | 51.0 | 58.6 | 49.5 | 45.5 | 9/9 | 56.3 | 12.4 | 76.1 |
| v15_T16-SKW | 54.0 | 10.0 | 11.9 | 17.2 | 40.7 | 73.9 | 65.0 | 58.9 | 49.9 | 45.9 | 9/9 | 54.2 | 13.5 | 77.8 |

### The release gates side by side

| gate | v15_T16 | v15_T16-BXL | v15_T16-BXW | v15_T16-KBC | v15_T16-KBL | v15_T16-SJ | v15_T16-SK | v15_T16-SKW |
|---|---|---|---|---|---|---|---|---|
| Round 3 reached 60-80% | PASS 68.5 | PASS 64.0 | PASS 67.2 | PASS 69.3 | PASS 68.8 | PASS 63.2 | PASS 64.6 | PASS 68.1 |
| KO+TKO+SUB 45-60% | PASS 54.8 | PASS 56.6 | PASS 54.9 | PASS 54.0 | PASS 54.4 | PASS 57.1 | PASS 56.3 | PASS 54.2 |
| Decision 38-52% | PASS 45.1 | PASS 43.4 | PASS 45.0 | PASS 45.8 | PASS 45.4 | PASS 42.7 | PASS 43.6 | PASS 45.6 |
| Draws <= 2% | PASS 0.1 | PASS 0.1 | PASS 0.1 | PASS 0.2 | PASS 0.1 | PASS 0.1 | PASS 0.1 | PASS 0.1 |
| First-activator decisive share <= 53% | PASS 51.1 | PASS 50.9 | PASS 51.3 | PASS 50.9 | PASS 51.5 | PASS 50.3 | PASS 51.3 | PASS 51.1 |
| Striker-first v grappler-first 47-53% | PASS strikers 50.0 | PASS strikers 51.7 | PASS strikers 50.1 | PASS strikers 50.1 | PASS strikers 50.1 | PASS strikers 50.3 | PASS strikers 51.9 | PASS strikers 50.3 |
| No pairing side > 60% | PASS Kickboxer v BJJ 56.8 | PASS Kickboxer v BJJ 56.8 | PASS Kickboxer v BJJ 56.8 | PASS Kickboxer v Boxer 57.7 | PASS Kickboxer v BJJ 58.0 | FAIL Boxer v Kickboxer 60.6 | PASS Kickboxer v BJJ 56.3 | PASS Kickboxer v BJJ 56.3 |
| Fixed plan <= 60% (best plan, worst deck) | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 62.2 (premium 12.2) | PASS 61.8 (premium 11.8) | PASS 62.5 (premium 12.5) | PASS 62.2 (premium 12.2) | PASS 61.4 (premium 11.4) | PASS 62.3 (premium 12.3) | PASS 62.4 (premium 12.4) | PASS 63.5 (premium 13.5) |
| LOOKAHEAD v GREEDY >= 65% | PASS 80.3 | PASS 77.8 | PASS 78.9 | PASS 78.7 | PASS 79.8 | PASS 77.4 | PASS 76.1 | PASS 77.8 |
| Each fighter 45-55% | PASS Boxer 47.5, Kickboxer 52.5, Wrestler 51.2, BJJ 48.8 | PASS Boxer 52.5, Kickboxer 49.3, Wrestler 50.5, BJJ 47.8 | PASS Boxer 48.9, Kickboxer 51.2, Wrestler 51.0, BJJ 48.9 | PASS Boxer 47.2, Kickboxer 53.0, Wrestler 50.9, BJJ 48.9 | PASS Boxer 47.6, Kickboxer 52.6, Wrestler 51.4, BJJ 48.5 | PASS Boxer 53.5, Kickboxer 46.8, Wrestler 51.2, BJJ 48.4 | PASS Boxer 52.4, Kickboxer 49.6, Wrestler 50.1, BJJ 47.9 | PASS Boxer 48.5, Kickboxer 51.8, Wrestler 50.7, BJJ 49.0 |
| No fighter beats all three | PASS none | FAIL Boxer | PASS none | PASS none | PASS none | FAIL Boxer | FAIL Boxer | PASS none |
| Finish rate 25-60% | PASS 54.8 | PASS 56.6 | PASS 54.9 | PASS 54.0 | PASS 54.4 | PASS 57.1 | PASS 56.3 | PASS 54.2 |
| Most finishes in rounds 2-3 | PASS 82.0% of finishes | PASS 74.7% of finishes | PASS 79.8% of finishes | PASS 81.8% of finishes | PASS 82.0% of finishes | PASS 74.8% of finishes | PASS 74.6% of finishes | PASS 80.0% of finishes |
| First activator 47-53% (score) | PASS 51.1 | PASS 50.9 | PASS 51.3 | PASS 50.9 | PASS 51.4 | PASS 50.3 | PASS 51.3 | PASS 51.1 |
| oracle v NOREAD >= 65 | PASS 67.9 | PASS 66.8 | PASS 67.8 | PASS 68.6 | PASS 68.5 | PASS 66.4 | PASS 67.6 | PASS 68.5 |
| Read premium >= 8 | PASS 12.2 | PASS 11.8 | PASS 12.5 | PASS 12.2 | PASS 11.4 | PASS 12.3 | PASS 12.4 | PASS 13.5 |
| release gates passed | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 8/9 | 9/9 | 9/9 |
| READCARD1 bar passed | 6/7 | 6/7 | 6/7 | 6/7 | 6/7 | 6/7 | 6/7 | 6/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| v15_T16 | ok 12.2 | ok 67.9 | X - | ok 47.5 / 52.5 / 51.2 / 48.8 | ok 50.0 | ok 0.1 | ok 54.8 | 6/7 | 9/9 | 80.3 | 68.5 | - | - | - |
| v15_T16-BXL | ok 11.8 | ok 66.8 | X - | ok 52.5 / 49.3 / 50.5 / 47.8 | ok 51.7 | ok 0.1 | ok 56.6 | 6/7 | 9/9 | 77.8 | 64.0 | - | - | - |
| v15_T16-BXW | ok 12.5 | ok 67.8 | X - | ok 48.9 / 51.2 / 51.0 / 48.9 | ok 50.1 | ok 0.1 | ok 54.9 | 6/7 | 9/9 | 78.9 | 67.2 | - | - | - |
| v15_T16-KBC | ok 12.2 | ok 68.6 | X - | ok 47.2 / 53.0 / 50.9 / 48.9 | ok 50.1 | ok 0.2 | ok 54.0 | 6/7 | 9/9 | 78.7 | 69.3 | - | - | - |
| v15_T16-KBL | ok 11.4 | ok 68.5 | X - | ok 47.6 / 52.6 / 51.4 / 48.5 | ok 50.1 | ok 0.1 | ok 54.4 | 6/7 | 9/9 | 79.8 | 68.8 | - | - | - |
| v15_T16-SJ | ok 12.3 | ok 66.4 | X - | ok 53.5 / 46.8 / 51.2 / 48.4 | ok 50.3 | ok 0.1 | ok 57.1 | 6/7 | 8/9 | 77.4 | 63.2 | - | - | - |
| v15_T16-SK | ok 12.4 | ok 67.6 | X - | ok 52.4 / 49.6 / 50.1 / 47.9 | ok 51.9 | ok 0.1 | ok 56.3 | 6/7 | 9/9 | 76.1 | 64.6 | - | - | - |
| v15_T16-SKW | ok 13.5 | ok 68.5 | X - | ok 48.5 / 51.8 / 50.7 / 49.0 | ok 50.3 | ok 0.1 | ok 54.2 | 6/7 | 9/9 | 77.8 | 68.1 | - | - | - |

### Fighters (row v column)

- v15_T16: Boxer [v Kickboxer 43.7, v Wrestler 48.2, v BJJ 48.2]; Kickboxer [v Boxer 56.3, v Wrestler 46.7, v BJJ 56.8]; Wrestler [v Boxer 51.8, v Kickboxer 53.3, v BJJ 49.8]; BJJ [v Boxer 51.8, v Kickboxer 43.2, v Wrestler 50.2]
- v15_T16-BXL: Boxer [v Kickboxer 56.3, v Wrestler 51.3, v BJJ 52.2]; Kickboxer [v Boxer 43.7, v Wrestler 46.7, v BJJ 56.8]; Wrestler [v Boxer 48.7, v Kickboxer 53.3, v BJJ 49.8]; BJJ [v Boxer 47.8, v Kickboxer 43.2, v Wrestler 50.2]
- v15_T16-BXW: Boxer [v Kickboxer 48.8, v Wrestler 49.2, v BJJ 47.7]; Kickboxer [v Boxer 51.2, v Wrestler 46.7, v BJJ 56.8]; Wrestler [v Boxer 50.8, v Kickboxer 53.3, v BJJ 49.8]; BJJ [v Boxer 52.3, v Kickboxer 43.2, v Wrestler 50.2]
- v15_T16-KBC: Boxer [v Kickboxer 42.3, v Wrestler 48.2, v BJJ 48.2]; Kickboxer [v Boxer 57.7, v Wrestler 47.9, v BJJ 56.3]; Wrestler [v Boxer 51.8, v Kickboxer 52.1, v BJJ 49.8]; BJJ [v Boxer 51.8, v Kickboxer 43.7, v Wrestler 50.2]
- v15_T16-KBL: Boxer [v Kickboxer 43.9, v Wrestler 48.2, v BJJ 48.2]; Kickboxer [v Boxer 56.1, v Wrestler 46.2, v BJJ 58.0]; Wrestler [v Boxer 51.8, v Kickboxer 53.8, v BJJ 49.8]; BJJ [v Boxer 51.8, v Kickboxer 42.0, v Wrestler 50.2]
- v15_T16-SJ: Boxer [v Kickboxer 60.6, v Wrestler 51.3, v BJJ 52.2]; Kickboxer [v Boxer 39.4, v Wrestler 43.5, v BJJ 54.3]; Wrestler [v Boxer 48.7, v Kickboxer 56.5, v BJJ 49.8]; BJJ [v Boxer 47.8, v Kickboxer 45.7, v Wrestler 50.2]
- v15_T16-SK: Boxer [v Kickboxer 55.9, v Wrestler 51.3, v BJJ 52.2]; Kickboxer [v Boxer 44.1, v Wrestler 47.9, v BJJ 56.3]; Wrestler [v Boxer 48.7, v Kickboxer 52.1, v BJJ 49.8]; BJJ [v Boxer 47.8, v Kickboxer 43.7, v Wrestler 50.2]
- v15_T16-SKW: Boxer [v Kickboxer 47.0, v Wrestler 49.2, v BJJ 47.7]; Kickboxer [v Boxer 53.0, v Wrestler 47.9, v BJJ 56.3]; Wrestler [v Boxer 50.8, v Kickboxer 52.1, v BJJ 49.8]; BJJ [v Boxer 52.3, v Kickboxer 43.7, v Wrestler 50.2]
RESULT_ROW v15_T16 gates 9/9 dead 57.2 noattack 13.6 finishes 54.8 premium 12.2 thinking 80.3
RESULT_ROW v15_T16-BXL gates 9/9 dead 53.5 noattack 11.9 finishes 56.6 premium 11.8 thinking 77.8
RESULT_ROW v15_T16-BXW gates 9/9 dead 56.7 noattack 13.2 finishes 54.9 premium 12.5 thinking 78.9
RESULT_ROW v15_T16-KBC gates 9/9 dead 54.4 noattack 12.3 finishes 54.0 premium 12.2 thinking 78.7
RESULT_ROW v15_T16-KBL gates 9/9 dead 56.9 noattack 13.1 finishes 54.4 premium 11.4 thinking 79.8
RESULT_ROW v15_T16-SJ gates 8/9 dead 50.5 noattack 9.9 finishes 57.1 premium 12.3 thinking 77.4
RESULT_ROW v15_T16-SK gates 9/9 dead 50.9 noattack 10.6 finishes 56.3 premium 12.4 thinking 76.1
RESULT_ROW v15_T16-SKW gates 9/9 dead 54.0 noattack 11.9 finishes 54.2 premium 13.5 thinking 77.8
