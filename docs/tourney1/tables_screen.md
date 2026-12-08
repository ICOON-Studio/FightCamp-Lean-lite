### Dead turns and the headline numbers (LOOKAHEAD v LOOKAHEAD pairs, n=300 a pairing; premium rows n=50)

| arm | dead turns (0-1 attacks) | a bout | no attack at all | <= 1 card of any kind | standing / clinch | ground | boxer | kickboxer | wrestler | technician | release gates | finishes | Read premium | L v GREEDY |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| v15_CTL | 73.4 | 13.7 | 36.1 | 21.4 | 67.8 | 82.0 | 67.8 | 72.0 | 73.4 | 79.0 | 9/10 | 55.8 | 8.6 | 74.9 |
| v15_JAB | 49.4 | 8.4 | 20.9 | 15.0 | 29.3 | 81.7 | 44.0 | 47.1 | 47.0 | 57.6 | 4/9 | 64.9 | 11.0 | 72.8 |
| v15_SHOT | 63.0 | 12.0 | 31.8 | 20.4 | 45.0 | 83.8 | 70.2 | 71.8 | 53.2 | 60.4 | 6/9 | 51.9 | 9.1 | 69.2 |
| v15_KITJ | 59.6 | 10.7 | 26.2 | 15.4 | 46.4 | 81.7 | 66.5 | 70.6 | 47.4 | 57.8 | 5/9 | 62.3 | 12.6 | 76.4 |
| v15_KITG | 56.6 | 10.6 | 29.1 | 17.7 | 36.0 | 83.4 | 69.2 | 70.6 | 44.2 | 48.2 | 8/9 | 55.9 | 11.9 | 73.3 |
| v15_GROUND | 60.8 | 11.6 | 22.9 | 14.7 | 67.0 | 52.1 | 60.5 | 64.8 | 53.2 | 65.8 | 7/9 | 51.5 | 9.8 | 74.1 |
| v15_UPKICK | 70.0 | 13.1 | 22.1 | 22.0 | 66.7 | 74.6 | 68.4 | 72.1 | 72.7 | 66.5 | 8/9 | 54.9 | 9.1 | 75.3 |
| v15_STAND | 74.6 | 14.4 | 38.8 | 20.5 | 70.4 | 82.8 | 66.7 | 71.3 | 73.4 | 84.6 | 6/9 | 51.6 | 9.8 | 70.8 |
| v15_BAND | 73.8 | 14.3 | 37.0 | 21.9 | 68.6 | 82.1 | 68.8 | 73.0 | 73.4 | 79.2 | 8/9 | 49.4 | 5.4 | 73.2 |
| v15_BANDK | 73.5 | 13.7 | 36.3 | 21.4 | 68.0 | 81.8 | 67.9 | 72.4 | 73.1 | 79.0 | 7/9 | 54.2 | 9.8 | 73.6 |
| v15_FREEREAD | 73.5 | 13.6 | 36.1 | 21.5 | 67.9 | 82.0 | 67.9 | 72.0 | 73.5 | 79.1 | 7/9 | 55.9 | 8.6 | 74.4 |
| v15_RESET | 73.2 | 14.0 | 36.9 | 20.8 | 69.0 | 82.3 | 63.4 | 68.0 | 74.2 | 83.8 | 6/9 | 51.6 | 9.8 | 74.2 |
| v15_UPKICK-BANDK | 69.8 | 13.0 | 22.2 | 22.0 | 66.6 | 74.2 | 68.0 | 72.7 | 71.9 | 66.4 | 7/9 | 54.7 | 10.3 | 75.9 |
| v15_UPKICK-KITG | 54.9 | 10.4 | 13.0 | 19.2 | 35.5 | 77.2 | 69.4 | 70.8 | 47.5 | 38.0 | 9/9 | 53.7 | 12.2 | 73.2 |
| v15_UPKICK-BANDK-KITG | 55.0 | 10.4 | 13.1 | 19.3 | 35.3 | 77.1 | 69.0 | 71.2 | 47.4 | 38.4 | 6/9 | 52.5 | 7.8 | 72.8 |
| v15_UPKICK-BANDK-KITJ | 57.5 | 10.6 | 14.1 | 16.8 | 46.1 | 74.2 | 66.8 | 71.3 | 49.6 | 47.1 | 9/9 | 56.4 | 8.7 | 74.6 |

### The release gates side by side

| gate | v15_CTL | v15_JAB | v15_SHOT | v15_KITJ | v15_KITG | v15_GROUND | v15_UPKICK | v15_STAND | v15_BAND | v15_BANDK | v15_FREEREAD | v15_RESET | v15_UPKICK-BANDK | v15_UPKICK-KITG | v15_UPKICK-BANDK-KITG | v15_UPKICK-BANDK-KITJ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Round 3 reached 60-80% | PASS 67.4 | FAIL 57.2 | PASS 70.0 | PASS 63.0 | PASS 68.3 | PASS 70.6 | PASS 68.0 | PASS 72.8 | PASS 72.0 | PASS 67.6 | PASS 66.9 | PASS 70.8 | PASS 67.9 | PASS 69.1 | PASS 70.0 | PASS 66.8 |
| KO+TKO+SUB 45-60% | PASS 55.8 | FAIL 64.9 | PASS 51.9 | FAIL 62.3 | PASS 55.9 | PASS 51.5 | PASS 54.9 | PASS 51.6 | PASS 49.4 | PASS 54.2 | PASS 55.9 | PASS 51.6 | PASS 54.7 | PASS 53.7 | PASS 52.5 | PASS 56.4 |
| Decision 38-52% | PASS 44.2 | FAIL 35.0 | PASS 48.1 | FAIL 37.6 | PASS 44.0 | PASS 48.4 | PASS 45.0 | PASS 48.3 | PASS 50.6 | PASS 45.8 | PASS 44.0 | PASS 48.2 | PASS 45.3 | PASS 46.2 | PASS 47.4 | PASS 43.5 |
| Draws <= 2% | PASS 0.1 | PASS 0.0 | PASS 0.0 | PASS 0.1 | PASS 0.1 | PASS 0.1 | PASS 0.1 | PASS 0.1 | PASS 0.1 | PASS 0.0 | PASS 0.1 | PASS 0.1 | PASS 0.0 | PASS 0.1 | PASS 0.1 | PASS 0.1 |
| First-activator decisive share <= 53% | FAIL 54.2 | PASS 51.7 | FAIL 53.8 | PASS 51.9 | FAIL 53.2 | PASS 53.0 | PASS 52.6 | FAIL 53.7 | FAIL 53.6 | FAIL 53.5 | FAIL 54.8 | FAIL 53.8 | PASS 52.7 | PASS 52.7 | FAIL 53.4 | PASS 52.8 |
| Striker-first v grappler-first 47-53% | PASS strikers 47.3 | FAIL strikers 61.9 | FAIL strikers 41.3 | FAIL strikers 58.8 | PASS strikers 49.5 | FAIL strikers 46.8 | FAIL strikers 46.5 | FAIL strikers 64.3 | PASS strikers 50.0 | FAIL strikers 45.0 | FAIL strikers 46.5 | FAIL strikers 57.9 | FAIL strikers 43.5 | PASS strikers 48.7 | FAIL strikers 44.6 | PASS strikers 50.0 |
| No pairing side > 60% | PASS Wrestler v Boxer 56.0 | FAIL Boxer v BJJ 63.8 | FAIL Wrestler v Kickboxer 63.5 | FAIL Kickboxer v Wrestler 63.0 | PASS Wrestler v BJJ 55.8 | FAIL Wrestler v BJJ 65.4 | PASS Wrestler v Boxer 59.3 | FAIL Kickboxer v BJJ 85.8 | PASS Wrestler v BJJ 57.0 | PASS Wrestler v Kickboxer 58.7 | PASS Wrestler v Boxer 58.3 | FAIL Kickboxer v BJJ 66.3 | FAIL Wrestler v Kickboxer 64.7 | PASS Wrestler v Boxer 59.0 | FAIL Wrestler v Kickboxer 61.7 | PASS Kickboxer v BJJ 56.3 |
| Fixed plan <= 60% (best plan, worst deck) | PASS Boxer MAX/GUARD/rec4 31.0; Kickboxer SETUP/FIRST/rec4/READ 36.0; Wrestler TD/COVER/rec4 38.5; BJJ TD/GUARD/rec4 28.0 | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run | n/a not run |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | PASS 58.6 (premium 8.6) | PASS 61.0 (premium 11.0) | PASS 59.1 (premium 9.1) | PASS 62.6 (premium 12.6) | PASS 61.9 (premium 11.9) | PASS 59.8 (premium 9.8) | PASS 59.1 (premium 9.1) | PASS 59.8 (premium 9.8) | PASS 55.4 (premium 5.4) | PASS 59.8 (premium 9.8) | PASS 58.6 (premium 8.6) | PASS 59.8 (premium 9.8) | PASS 60.3 (premium 10.3) | PASS 62.2 (premium 12.2) | PASS 57.8 (premium 7.8) | PASS 58.7 (premium 8.7) |
| LOOKAHEAD v GREEDY >= 65% | PASS 74.9 | PASS 72.8 | PASS 69.2 | PASS 76.4 | PASS 73.3 | PASS 74.1 | PASS 75.3 | PASS 70.8 | PASS 73.2 | PASS 73.6 | PASS 74.4 | PASS 74.2 | PASS 75.9 | PASS 73.2 | PASS 72.8 | PASS 74.6 |
| Each fighter 45-55% | PASS Boxer 47.5, Kickboxer 49.7, Wrestler 53.1, BJJ 49.6 | FAIL Boxer 59.0, Kickboxer 52.8, Wrestler 46.5, BJJ 41.6 | FAIL Boxer 45.2, Kickboxer 46.1, Wrestler 57.6, BJJ 51.1 | FAIL Boxer 52.5, Kickboxer 56.4, Wrestler 47.8, BJJ 43.4 | PASS Boxer 47.3, Kickboxer 52.3, Wrestler 52.3, BJJ 48.2 | FAIL Boxer 46.2, Kickboxer 50.5, Wrestler 58.9, BJJ 44.3 | PASS Boxer 46.5, Kickboxer 50.0, Wrestler 53.8, BJJ 49.7 | FAIL Boxer 55.6, Kickboxer 58.7, Wrestler 53.1, BJJ 32.6 | PASS Boxer 53.0, Kickboxer 47.0, Wrestler 53.1, BJJ 46.9 | PASS Boxer 46.2, Kickboxer 48.8, Wrestler 53.6, BJJ 51.4 | PASS Boxer 46.6, Kickboxer 50.0, Wrestler 53.2, BJJ 50.2 | FAIL Boxer 51.8, Kickboxer 56.1, Wrestler 52.6, BJJ 39.5 | FAIL Boxer 46.4, Kickboxer 47.1, Wrestler 55.2, BJJ 51.3 | PASS Boxer 46.8, Kickboxer 51.9, Wrestler 53.6, BJJ 47.7 | FAIL Boxer 46.1, Kickboxer 48.5, Wrestler 56.9, BJJ 48.5 | PASS Boxer 48.9, Kickboxer 51.1, Wrestler 52.9, BJJ 47.1 |
| No fighter beats all three | FAIL Wrestler | FAIL Boxer | FAIL Wrestler | FAIL Kickboxer | FAIL Kickboxer | FAIL Wrestler | FAIL Wrestler | FAIL Wrestler | FAIL Boxer | FAIL BJJ | FAIL Wrestler | FAIL Kickboxer | FAIL Wrestler | FAIL Kickboxer | FAIL Wrestler | FAIL Wrestler |
| Finish rate 25-60% | PASS 55.8 | FAIL 64.9 | PASS 51.9 | FAIL 62.3 | PASS 55.9 | PASS 51.5 | PASS 54.9 | PASS 51.6 | PASS 49.4 | PASS 54.2 | PASS 55.9 | PASS 51.6 | PASS 54.7 | PASS 53.7 | PASS 52.5 | PASS 56.4 |
| Most finishes in rounds 2-3 | PASS 81.6% of finishes | PASS 74.5% of finishes | PASS 81.9% of finishes | PASS 83.2% of finishes | PASS 83.8% of finishes | PASS 81.6% of finishes | PASS 81.6% of finishes | PASS 82.7% of finishes | PASS 81.6% of finishes | PASS 80.6% of finishes | PASS 81.7% of finishes | PASS 80.1% of finishes | PASS 81.1% of finishes | PASS 83.1% of finishes | PASS 82.2% of finishes | PASS 82.1% of finishes |
| First activator 47-53% (score) | FAIL 54.2 | PASS 51.7 | FAIL 53.8 | PASS 51.9 | FAIL 53.2 | PASS 53.0 | PASS 52.6 | FAIL 53.7 | FAIL 53.6 | FAIL 53.5 | FAIL 54.8 | FAIL 53.8 | PASS 52.7 | PASS 52.7 | FAIL 53.4 | PASS 52.8 |
| oracle v NOREAD >= 65 | PASS 65.6 | PASS 65.7 | FAIL 62.9 | PASS 66.6 | PASS 65.3 | PASS 66.5 | PASS 66.6 | FAIL 64.9 | FAIL 64.6 | PASS 65.1 | PASS 65.9 | FAIL 63.9 | PASS 65.9 | PASS 65.9 | FAIL 63.7 | PASS 65.8 |
| Read premium >= 8 | PASS 8.6 | PASS 11.0 | PASS 9.1 | PASS 12.6 | PASS 11.9 | PASS 9.8 | PASS 9.1 | PASS 9.8 | FAIL 5.4 | PASS 9.8 | PASS 8.6 | PASS 9.8 | PASS 10.3 | PASS 12.2 | FAIL 7.8 | PASS 8.7 |
| release gates passed | 9/10 | 4/9 | 6/9 | 5/9 | 8/9 | 7/9 | 8/9 | 6/9 | 8/9 | 7/9 | 7/9 | 6/9 | 7/9 | 9/9 | 6/9 | 9/9 |
| READCARD1 bar passed | 7/7 | 3/7 | 3/7 | 3/7 | 6/7 | 4/7 | 5/7 | 3/7 | 4/7 | 5/7 | 5/7 | 3/7 | 4/7 | 6/7 | 2/7 | 6/7 |

### The READCARD1 bar

| arm | Read premium >= 8 | oracle v NOREAD >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers 47-53 | draws <= 2 | finishes 45-60 | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |
|---|---|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| v15_CTL | ok 8.6 | ok 65.6 | ok 38.5 | ok 47.5 / 49.7 / 53.1 / 49.6 | ok 47.3 | ok 0.1 | ok 55.8 | 7/7 | 9/10 | 74.9 | 67.4 | 8.5 | 4.5 | TD/COVER/rec4 Wrestler 38.5 |
| v15_JAB | ok 11.0 | ok 65.7 | X - | X 59.0 / 52.8 / 46.5 / 41.6 | X 61.9 | ok 0.0 | X 64.9 | 3/7 | 4/9 | 72.8 | 57.2 | - | - | - |
| v15_SHOT | ok 9.1 | X 62.9 | X - | X 45.2 / 46.1 / 57.6 / 51.1 | X 41.3 | ok 0.0 | ok 51.9 | 3/7 | 6/9 | 69.2 | 70.0 | - | - | - |
| v15_KITJ | ok 12.6 | ok 66.6 | X - | X 52.5 / 56.4 / 47.8 / 43.4 | X 58.8 | ok 0.1 | X 62.3 | 3/7 | 5/9 | 76.4 | 63.0 | - | - | - |
| v15_KITG | ok 11.9 | ok 65.3 | X - | ok 47.3 / 52.3 / 52.3 / 48.2 | ok 49.5 | ok 0.1 | ok 55.9 | 6/7 | 8/9 | 73.3 | 68.3 | - | - | - |
| v15_GROUND | ok 9.8 | ok 66.5 | X - | X 46.2 / 50.5 / 58.9 / 44.3 | X 46.8 | ok 0.1 | ok 51.5 | 4/7 | 7/9 | 74.1 | 70.6 | - | - | - |
| v15_UPKICK | ok 9.1 | ok 66.6 | X - | ok 46.5 / 50.0 / 53.8 / 49.7 | X 46.5 | ok 0.1 | ok 54.9 | 5/7 | 8/9 | 75.3 | 68.0 | - | - | - |
| v15_STAND | ok 9.8 | X 64.9 | X - | X 55.6 / 58.7 / 53.1 / 32.6 | X 64.3 | ok 0.1 | ok 51.6 | 3/7 | 6/9 | 70.8 | 72.8 | - | - | - |
| v15_BAND | X 5.4 | X 64.6 | X - | ok 53.0 / 47.0 / 53.1 / 46.9 | ok 50.0 | ok 0.1 | ok 49.4 | 4/7 | 8/9 | 73.2 | 72.0 | - | - | - |
| v15_BANDK | ok 9.8 | ok 65.1 | X - | ok 46.2 / 48.8 / 53.6 / 51.4 | X 45.0 | ok 0.0 | ok 54.2 | 5/7 | 7/9 | 73.6 | 67.6 | - | - | - |
| v15_FREEREAD | ok 8.6 | ok 65.9 | X - | ok 46.6 / 50.0 / 53.2 / 50.2 | X 46.5 | ok 0.1 | ok 55.9 | 5/7 | 7/9 | 74.4 | 66.9 | - | - | - |
| v15_RESET | ok 9.8 | X 63.9 | X - | X 51.8 / 56.1 / 52.6 / 39.5 | X 57.9 | ok 0.1 | ok 51.6 | 3/7 | 6/9 | 74.2 | 70.8 | - | - | - |
| v15_UPKICK-BANDK | ok 10.3 | ok 65.9 | X - | X 46.4 / 47.1 / 55.2 / 51.3 | X 43.5 | ok 0.0 | ok 54.7 | 4/7 | 7/9 | 75.9 | 67.9 | - | - | - |
| v15_UPKICK-KITG | ok 12.2 | ok 65.9 | X - | ok 46.8 / 51.9 / 53.6 / 47.7 | ok 48.7 | ok 0.1 | ok 53.7 | 6/7 | 9/9 | 73.2 | 69.1 | - | - | - |
| v15_UPKICK-BANDK-KITG | X 7.8 | X 63.7 | X - | X 46.1 / 48.5 / 56.9 / 48.5 | X 44.6 | ok 0.1 | ok 52.5 | 2/7 | 6/9 | 72.8 | 70.0 | - | - | - |
| v15_UPKICK-BANDK-KITJ | ok 8.7 | ok 65.8 | X - | ok 48.9 / 51.1 / 52.9 / 47.1 | ok 50.0 | ok 0.1 | ok 56.4 | 6/7 | 9/9 | 74.6 | 66.8 | - | - | - |

### Fighters (row v column)

- v15_CTL: Boxer [v Kickboxer 47.2, v Wrestler 44.0, v BJJ 49.0]; Kickboxer [v Boxer 52.8, v Wrestler 46.0, v BJJ 50.0]; Wrestler [v Boxer 56.0, v Kickboxer 54.0, v BJJ 52.4]; BJJ [v Boxer 51.0, v Kickboxer 50.0, v Wrestler 47.6]
- v15_JAB: Boxer [v Kickboxer 62.0, v Wrestler 60.3, v BJJ 63.8]; Kickboxer [v Boxer 38.0, v Wrestler 63.3, v BJJ 60.0]; Wrestler [v Boxer 39.7, v Kickboxer 36.7, v BJJ 59.6]; BJJ [v Boxer 36.2, v Kickboxer 40.0, v Wrestler 40.4]
- v15_SHOT: Boxer [v Kickboxer 47.2, v Wrestler 37.7, v BJJ 46.0]; Kickboxer [v Boxer 52.8, v Wrestler 36.5, v BJJ 45.2]; Wrestler [v Boxer 62.3, v Kickboxer 63.5, v BJJ 54.4]; BJJ [v Boxer 54.0, v Kickboxer 54.8, v Wrestler 45.6]
- v15_KITJ: Boxer [v Kickboxer 47.2, v Wrestler 55.5, v BJJ 57.2]; Kickboxer [v Boxer 52.8, v Wrestler 63.0, v BJJ 59.7]; Wrestler [v Boxer 44.5, v Kickboxer 37.0, v BJJ 59.6]; BJJ [v Boxer 42.8, v Kickboxer 40.3, v Wrestler 40.4]
- v15_KITG: Boxer [v Kickboxer 47.2, v Wrestler 44.7, v BJJ 47.2]; Kickboxer [v Boxer 52.8, v Wrestler 51.8, v BJJ 54.3]; Wrestler [v Boxer 55.3, v Kickboxer 48.2, v BJJ 55.8]; BJJ [v Boxer 52.8, v Kickboxer 45.7, v Wrestler 44.3]
- v15_GROUND: Boxer [v Kickboxer 47.2, v Wrestler 38.3, v BJJ 49.4]; Kickboxer [v Boxer 52.8, v Wrestler 41.3, v BJJ 58.0]; Wrestler [v Boxer 61.7, v Kickboxer 58.7, v BJJ 65.4]; BJJ [v Boxer 50.6, v Kickboxer 42.0, v Wrestler 34.6]
- v15_UPKICK: Boxer [v Kickboxer 47.2, v Wrestler 40.7, v BJJ 48.2]; Kickboxer [v Boxer 52.8, v Wrestler 46.8, v BJJ 50.3]; Wrestler [v Boxer 59.3, v Kickboxer 53.2, v BJJ 52.8]; BJJ [v Boxer 51.8, v Kickboxer 49.7, v Wrestler 47.3]
- v15_STAND: Boxer [v Kickboxer 47.2, v Wrestler 44.0, v BJJ 81.2]; Kickboxer [v Boxer 52.8, v Wrestler 46.0, v BJJ 85.8]; Wrestler [v Boxer 56.0, v Kickboxer 54.0, v BJJ 52.4]; BJJ [v Boxer 18.8, v Kickboxer 14.2, v Wrestler 47.6]
- v15_BAND: Boxer [v Kickboxer 56.8, v Wrestler 50.3, v BJJ 55.0]; Kickboxer [v Boxer 43.3, v Wrestler 44.3, v BJJ 50.3]; Wrestler [v Boxer 49.7, v Kickboxer 55.7, v BJJ 57.0]; BJJ [v Boxer 45.0, v Kickboxer 49.7, v Wrestler 43.0]
- v15_BANDK: Boxer [v Kickboxer 45.8, v Wrestler 44.0, v BJJ 45.0]; Kickboxer [v Boxer 54.2, v Wrestler 41.3, v BJJ 49.7]; Wrestler [v Boxer 56.0, v Kickboxer 58.7, v BJJ 49.7]; BJJ [v Boxer 55.0, v Kickboxer 50.3, v Wrestler 50.3]
- v15_FREEREAD: Boxer [v Kickboxer 46.2, v Wrestler 41.7, v BJJ 48.5]; Kickboxer [v Boxer 53.8, v Wrestler 47.5, v BJJ 48.5]; Wrestler [v Boxer 58.3, v Kickboxer 52.5, v BJJ 52.1]; BJJ [v Boxer 51.5, v Kickboxer 51.5, v Wrestler 47.9]
- v15_RESET: Boxer [v Kickboxer 46.8, v Wrestler 49.5, v BJJ 60.8]; Kickboxer [v Boxer 53.2, v Wrestler 54.8, v BJJ 66.3]; Wrestler [v Boxer 50.5, v Kickboxer 45.2, v BJJ 64.8]; BJJ [v Boxer 39.2, v Kickboxer 33.7, v Wrestler 35.3]
- v15_UPKICK-BANDK: Boxer [v Kickboxer 45.8, v Wrestler 45.3, v BJJ 44.3]; Kickboxer [v Boxer 54.2, v Wrestler 35.3, v BJJ 49.0]; Wrestler [v Boxer 54.7, v Kickboxer 64.7, v BJJ 51.5]; BJJ [v Boxer 55.7, v Kickboxer 51.0, v Wrestler 48.5]
- v15_UPKICK-KITG: Boxer [v Kickboxer 47.2, v Wrestler 41.0, v BJJ 48.8]; Kickboxer [v Boxer 52.8, v Wrestler 50.5, v BJJ 54.3]; Wrestler [v Boxer 59.0, v Kickboxer 49.5, v BJJ 55.9]; BJJ [v Boxer 51.2, v Kickboxer 45.7, v Wrestler 44.1]
- v15_UPKICK-BANDK-KITG: Boxer [v Kickboxer 45.8, v Wrestler 43.3, v BJJ 45.2]; Kickboxer [v Boxer 54.2, v Wrestler 38.3, v BJJ 51.7]; Wrestler [v Boxer 56.7, v Kickboxer 61.7, v BJJ 59.3]; BJJ [v Boxer 54.8, v Kickboxer 48.3, v Wrestler 40.7]
- v15_UPKICK-BANDK-KITJ: Boxer [v Kickboxer 45.8, v Wrestler 49.5, v BJJ 50.2]; Kickboxer [v Boxer 54.2, v Wrestler 44.2, v BJJ 56.3]; Wrestler [v Boxer 50.5, v Kickboxer 55.8, v BJJ 55.1]; BJJ [v Boxer 49.8, v Kickboxer 43.8, v Wrestler 44.9]
RESULT_ROW v15_CTL gates 9/10 dead 73.4 noattack 36.1 finishes 55.8 premium 8.6 thinking 74.9
RESULT_ROW v15_JAB gates 4/9 dead 49.4 noattack 20.9 finishes 64.9 premium 11.0 thinking 72.8
RESULT_ROW v15_SHOT gates 6/9 dead 63.0 noattack 31.8 finishes 51.9 premium 9.1 thinking 69.2
RESULT_ROW v15_KITJ gates 5/9 dead 59.6 noattack 26.2 finishes 62.3 premium 12.6 thinking 76.4
RESULT_ROW v15_KITG gates 8/9 dead 56.6 noattack 29.1 finishes 55.9 premium 11.9 thinking 73.3
RESULT_ROW v15_GROUND gates 7/9 dead 60.8 noattack 22.9 finishes 51.5 premium 9.8 thinking 74.1
RESULT_ROW v15_UPKICK gates 8/9 dead 70.0 noattack 22.1 finishes 54.9 premium 9.1 thinking 75.3
RESULT_ROW v15_STAND gates 6/9 dead 74.6 noattack 38.8 finishes 51.6 premium 9.8 thinking 70.8
RESULT_ROW v15_BAND gates 8/9 dead 73.8 noattack 37.0 finishes 49.4 premium 5.4 thinking 73.2
RESULT_ROW v15_BANDK gates 7/9 dead 73.5 noattack 36.3 finishes 54.2 premium 9.8 thinking 73.6
RESULT_ROW v15_FREEREAD gates 7/9 dead 73.5 noattack 36.1 finishes 55.9 premium 8.6 thinking 74.4
RESULT_ROW v15_RESET gates 6/9 dead 73.2 noattack 36.9 finishes 51.6 premium 9.8 thinking 74.2
RESULT_ROW v15_UPKICK-BANDK gates 7/9 dead 69.8 noattack 22.2 finishes 54.7 premium 10.3 thinking 75.9
RESULT_ROW v15_UPKICK-KITG gates 9/9 dead 54.9 noattack 13.0 finishes 53.7 premium 12.2 thinking 73.2
RESULT_ROW v15_UPKICK-BANDK-KITG gates 6/9 dead 55.0 noattack 13.1 finishes 52.5 premium 7.8 thinking 72.8
RESULT_ROW v15_UPKICK-BANDK-KITJ gates 9/9 dead 57.5 noattack 14.1 finishes 56.4 premium 8.7 thinking 74.6
