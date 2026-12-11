# ARTDECKS1 full instrument - the eight fighters, full decks, round 2 + the real meters (S616, run on the laptop Impact)

KD20's instrument via artdecks1/run_ad.mjs --arm ON, label ad_ON_r2m: pairs 6,400, premium 9,600, policies 9,600, the
fixed-plan grid 20,600, the top 19 plans re-run 15,200 (rows on the laptop, C:/FightCamp/rows); tables:
`MMA_FIGHTERS=fighter_muay_thai,fighter_judo,fighter_karate,fighter_sambo node kd20/tables_k20.mjs ad_ON_r2m`.

| gate | result |
|---|---|
| Round 3 reached 60-80% | PASS 71.1 |
| KO+TKO+SUB 45-60% | PASS 54.3 |
| Decision 38-52% | PASS 45.7 |
| Draws <= 2% | PASS 0.1 |
| First-activator decisive share <= 53% | PASS 51.4 |
| Striker-first v grappler-first 47-53% | PASS 51.8 |
| No pairing side > 60% | FAIL Boxer v Sambo 80.0 |
| Fixed plan <= 60% (best plan, worst deck) | PASS - every deck 25-43 (Karate SETUP/FIRST/rec4/READ 43.0, Thai 40, Judo 35, Sambo 32) |
| Read premium >= 5 | PASS 12.3 (TEST 2.1 control 11.4) |
| LOOKAHEAD v GREEDY >= 65% | PASS 77.4 |
| oracle v NOREAD >= 65 | PASS 66.1 |
| Each fighter 45-55% | FAIL Boxer 55.7, Kickboxer 47.0, Wrestler 49.0, BJJ 43.1, Muay Thai 44.1, Judo 57.1, Karate 55.1, Sambo 48.8 |
| No fighter beats all seven | PASS none |
| release gates | 9/10, READCARD1 bar 6/7 |

Fighters (row v column, both seats): Boxer [Kickboxer 52.0, Wrestler 52.0, BJJ 49.5, Thai 70.0, Judo 53.0, Karate 39.0, Sambo 80.0];
Kickboxer [Boxer 48.0, Wrestler 45.0, BJJ 47.0, Thai 62.3, Judo 38.5, Karate 35.0, Sambo 50.5]; Wrestler [Boxer 48.0, Kickboxer
55.0, BJJ 40.8, Thai 57.0, Judo 34.5, Karate 64.5, Sambo 42.5]; BJJ [Boxer 50.5, Kickboxer 53.0, Wrestler 59.3, Thai 34.5, Judo
34.0, Karate 29.5, Sambo 34.0]; Muay Thai [Boxer 30.0, Kickboxer 37.8, Wrestler 43.0, BJJ 65.5, Judo 47.5, Karate 24.0, Sambo
55.0]; Judo [Boxer 47.0, Kickboxer 61.5, Wrestler 65.5, BJJ 66.0, Thai 52.5, Karate 66.5, Sambo 47.8]; Karate [Boxer 61.0,
Kickboxer 65.0, Wrestler 35.5, BJJ 70.5, Thai 76.0, Judo 33.5, Sambo 49.5]; Sambo [Boxer 20.0, Kickboxer 49.5, Wrestler 57.5,
BJJ 66.0, Thai 45.0, Judo 52.3, Karate 50.5].
Other: finishes 54.3 (KO 45.0 / SUB 6.0 / TKO body 3.3), KD 0.23 a bout, first-KD scorer wins 92.6, turns with no attack 12.4,
E+S 2.1, cage events 2.09 a bout.
Known table gaps (cosmetic): "By matchup", the E+S-by-fighter and cage rows still name only the old four (fixed name lists).

READ: the four decks add depth without a fixed-plan farm (best fixed plan 43% at worst) and the Read premium rises; the
spread of matchups is wide - 8 pairings above 65 (Boxer v Sambo 80, Karate v Thai 76, Karate v BJJ 70.5, Boxer v Thai 70)
and BJJ / Thai under 45, Judo over 55. Both re-size rounds are spent: next is the critics (DEPTH 7), then his board.
