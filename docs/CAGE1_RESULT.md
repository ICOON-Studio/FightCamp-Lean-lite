# CAGE1 result (S609): cage pressure measured - switched off, bites per point, and a cage that comes up - TEST 1.9

Branch `cage1` (not merged). **TEST 1.9 = TEST 1.8 + `rules.cageBite = { land: 1, cramp: 1 }`** (arm L1+E1), written by
`engine/cage1/write_v19.mjs L1+E1`. LIVE 1.6 and rules_v14..v18 / content_v14..v18 unchanged; fighter stats, card damage, health and judge
weights untouched (check_cage1 K1). Every new rule is behind `rules.cageBite` (off without the key; check_cage1 K4, check_deadturn2 on
TEST 1.8 gives its recorded split, 10.2 / 9.9).

## The answer for the owner, in one paragraph
You were right that it barely mattered: on TEST 1.8 the cage came up **0.66 times a bout**, only **4.6% of turns** started with a man on
the cage, and its counter did nothing until 3, which happened in **0.0%** of turns. But switching it off is not free: without it the
strikers fall below the balance band against the grapplers (46.8%, the band is 47-53; the Boxer drops to 47.6%). Making each point bite
(easier to hit, less breath, dearer escapes, dearer answers) changed nothing, because the points almost never came. What works is
giving the cage a source: in TEST 1.9 **a clean shot up close (landed, not stopped) walks him back onto the cage**, and **each point
makes HIS punches and kicks 7% less likely to land** (no room to throw). The cage now comes up **1.8 times a bout** (x2.7), 9.6% of
turns start on it, Pivot Out is played **3 times as often** and a man escapes 36% of the time. **Every gate is kept: 10/10, READCARD1 bar
7/7, Read premium 14.5.** No fighter beats all three over 9,600 bouts. The striker mirror is unchanged: 23.9% no-attack v 23.8%.
Pick TEST 1.9 on the RULES row; LIVE 1.6 is unchanged until you say yes.

## What the cage did on TEST 1.8 (the control, 9,600 bouts)
| | TEST 1.8 | TEST 1.9 |
|---|---:|---:|
| cage events a bout | 0.65 | **1.78** |
| turns starting with a man on the cage | 4.6% | **9.6%** |
| turns pinned (3) | 0.0% | 0.2% |
| Pivot Outs a bout | 0.07 | **0.21** |
| a cage spell ends by escaping (Pivot Out or stepping off) | 30.8% | **36.2%** |
| ...by Pivot Out | 10.9% | 14.2% |
| a cage spell reaches the pin | 0.0% | 2.9% |
| the man on the cage most wins | 42.5% | 40.3% |
| longest run of one man's turns on the cage (max / mean a bout) | 7 / 0.70 | 7 / 1.24 |
| striker mirror (Boxer v Kickboxer) no-attack turns | 23.8% | 23.9% |
| Kickboxer v Boxer / v Wrestler | 52.7 / 43.7 | 51.9 / 43.7 |

## The arms (TEST 1.8 + one cage lever each; 4,800 bouts LOOKAHEAD v LOOKAHEAD, 16 pairings x 300, seat swaps; premium 2,400)
| arm | what | cage events / bout | turns on the cage | gates | fighters (Boxer / Kickboxer / Wrestler / BJJ) | beats all three | Read premium | finishes | striker mirror no-attack |
|---|---|---:|---:|---|---|---|---:|---:|---:|
| CTL | TEST 1.8 | 0.66 | 4.6 | 9/9 | 48.8 / 50.0 / 51.7 / 49.5 | none (x2: **Wrestler**) | 13.2 | 53.7 | 22.9 (x2: 23.8) |
| OFF | rules.cage false | 0 | 0 | **8/9** (strikers v grapplers **46.8**) | 47.6 / 49.2 / 52.1 / 51.0 | none | 13.0 | 53.3 | 21.6 |
| A1 | +1 to hit on him a point | 0.68 | 4.7 | 9/9 | 49.5 / 49.6 / 51.2 / 49.7 | none | 12.4 | 53.8 | 24.1 |
| B1 | 1 less breath back a point | 0.69 | 4.8 | 9/9 | 49.4 / 50.4 / 51.0 / 49.3 | none | 12.4 | 53.3 | 25.8 |
| C1 | his step back +1 breath a point | 0.66 | 4.8 | 9/9 | 49.6 / 49.2 / 51.5 / 49.7 | none | 13.4 | 53.4 | 24.1 |
| D1 | answers +1 breath at 2+ | 0.66 | 4.6 | 9/9 | 48.6 / 50.1 / 51.7 / 49.6 | none | 13.2 | 53.5 | 23.2 |
| A1+L1 | A1 + a clean close shot pushes (+1) | 1.98 | 10.1 | (premium cut) | 52.4 / 51.5 / 49.3 / 46.8 | none | - | 54.6 | **25.0** |
| A1+L1+W10 | + the bots value a point 1.0 | 2.22 | 11.0 | (pairs only) | | | | | **26.4** |
| L1 | the push alone | 1.82 | 10.0 | 9/9 | 49.0 / 49.4 / 52.5 / 49.2 | **Wrestler** | 14.2 | 53.0 | 23.5 |
| L1+C1 | push + dearer step back | (stopped) | | | | | | | **25.9** |
| **L1+E1** | **push + CRAMP (his strikes -1 a point)** | **1.77** | **9.7** | **10/10** (full) | 49.4 / 49.2 / 52.5 / 49.0 | Wrestler on seed set 1 only; **none over 9,600** | **14.5** | 52.4 | 23.3 (x2: 23.9) |

One-rep trials (50 bouts Boxer v Kickboxer) for all 22 arms tried, including CUT (a won Cage Cut +2), A2, C2, D1A and the pairs:
`docs/cage1/onerep.txt`. All tables: `docs/cage1/tables.md`.

- **The four bites of the brief (A1, B1, C1, D1) fail on "changes the bout"**: each keeps every gate and changes nothing. The counter
  passes 1 in almost no bout (0.66 cage events), so a price per point has almost nothing to act on. D1 (from 2 points) fired 0.02
  times a bout.
- **OFF fails a gate** (strikers v grapplers 46.8). The cage is a small edge the strikers use against the grapplers; removing it costs
  the Boxer 1.2 points. So "ignore it" is not neutral.
- **Own arm 1, LAND (the data: 0.66 cage events, the pin ~0%)**: a clean shot at CLOSE or in the clinch walks the man hit onto the cage
  (+1, or turns it onto him if the striker was the one on it). This is the arm that changes the bout (x2.7 cage events).
- **Every bite that costs the man on the cage breath or defence (A1, B1, C1) makes the striker mirror worse** when paired with LAND
  (25.0-25.9 v 23.8): `cage1/diag_c1.mjs` puts the extra no-attack turns at MID for both men - harder exchanges, then no breath for any
  strike (DEADTURN2's "what is left: breath"), not the pin.
- **Own arm 2, CRAMP (the data: the breath-costing bites raise the mirror's no-attack)**: the point takes 7% off HIS hit chance instead -
  it costs no breath, so it adds no dead turns, and it makes the way out matter: Pivot Out is played 3x as often and escapes rise 31 ->
  36%. LAND + CRAMP = TEST 1.9.
- **The Wrestler-beats-all line**: on seed set 1, L1+E1 had the Wrestler at 50.8 / 58.0 / 51.0. A second 4,800-bout seed set gives 48.8
  v the Boxer; over 9,600 bouts he is 49.8 / 56.3 / 52.0 - not all three. TEST 1.8 itself, over its own 9,600, has the Wrestler at
  51.4 / 56.3 / 50.5 (beats all three by a hair). TEST 1.9 is the better of the two on this bar. (`cage1/fmat_c1.mjs`)

## TEST 1.9 against the bars (full instrument: policies n=25, the whole fixed-plan grid n=25 a deck = 10,300 bouts, the picked plans on fresh seeds n=100 = 8,400)
| bar | TEST 1.8 | TEST 1.9 | |
|---|---:|---:|---|
| release gates | 10/10 (DEADTURN2) | **10/10** | pass |
| READCARD1 bar | 7/7 (DEADTURN2) | **7/7** | pass |
| best fixed plan, worst deck <= 60 | 42.0 | 46.0 (Kickboxer BODY/GUARD/rec4); Boxer 29, Wrestler 40, BJJ 27 | pass |
| no fighter beats all three | Wrestler over 9,600 (51.4 / 56.3 / 50.5) | none over 9,600 (49.8 / 56.3 / 52.0) | pass |
| Read premium >= 8 | 13.2 | **14.5** | pass |
| finishes 45-60; KO / TKO / SUB / decision | 53.7; 37.6 / 3.5 / 12.6 / 46.2 | 52.4; 36.9 / 3.7 / 11.9 / 47.5 | pass |
| striker mirror not worse | 23.8 (9,600) | 23.9 (9,600) | pass (equal) |
| no-attack turns < 10% (DEADTURN2) | 9.4 | 9.9 | pass, thin (as TEST 1.8's own 9.9 in check_deadturn2) |
| changes the bout | - | cage x2.7, on-the-cage turns x2.1, Pivot Out x3, the man on the cage most wins 42.5 -> 40.3 | yes |

## Feedback loops (the brief's two)
- Pressure -> easier hits / more damage -> a knockdown resets it: TEST 1.9's bite is the other way round (he hits less), so there is no
  snowball by damage; LAND can feed itself (a clean close shot keeps him there), capped at 3, and the pin is reached in 2.9% of spells.
  **No pin loop**: the longest run of one man's turns on the cage is 7 in both sets (max of 12 a bout), mean 1.24 a bout; check_cage1 K5
  holds it at <= 8.
- Pressure -> he cannot escape -> more pressure: Pivot Out 0.21 a bout (x3), 36% of spells end by escaping, 14% by Pivot Out; the ground,
  the bell and knockdowns end the rest.

## On screen (VISUAL; all opened, 1920x1080, bounds clean, no glow, nothing near the fighters)
- Page (`?rules=v19`, pick screen: TEST 1.9, v0.609.4): `docs/cage1/cage1_v19_web.png` (HE IS ON THE CAGE 1/3, chip ON THE CAGE 1/3),
  `cage1tip_v19_web.png` + `cage3tip_v19_web.png` (the CAGE hover at 1 and at 3: "The man with his back on the cage, 0 to 3. Each point:
  his punches and kicks are 7% less likely to land. At 3 he cannot step back. Pivot Out (only on the cage) takes it all off." / "Cage Cut
  adds 1, a clean Teep 1, a clean shot up close 1. ..."), `cut_v19_web.png` (Cage Cut: "push him on the cage: cage pressure +1 - each
  point: his punches and kicks are 7% less likely to land"). `docs/cage1/shots_web.py`.
- Game: `docs/cage1/cage1_v19_godot.png`, `cage1tip_v19_godot.png`, `cage3tip_v19_godot.png` (YOU ARE ON THE CAGE 3/3), `cut_v19_godot.png`
  (`docs/cage1/stills_c1.gd` on the hidden desktop; report `stills_c1_godot.json`: bad [], over []). The men are missing from the ring in
  the game's stills, as in DEADTURN2's - the fighter frames are MMAGEAR1C's (not touched here).
- The words follow the rule set being played (`words.mjs setCageRules` from `loader.mjs`; the game: `MDCage.words_r` from
  `MDContent.load_content`), so TEST 1.8 and LIVE 1.6 say what their cage does: "It does nothing until 3".
- **The wrong hover text is fixed on every set**: it said "Cage Cut cards need it" - it is Pivot Out that needs it.
- The CAGE chip itself (hud.mjs / PCHud.gd, HUDTOP1's) already shows the points (ON THE CAGE n/3) and its hover key res:CAGE: not edited.

## Results
- RESULT: check_cage1 -> 21/21 passed (TEST 1.9, 160 bouts: cage events 1.66 a bout, 8.7% of turns on the cage, Pivot Outs 0.17, longest run 4)
- RESULT: check_web -> MMAWEB CHECK: 15175/15175
- RESULT: check_web (WEB_RULES=v16) -> MMAWEB CHECK: 16574/16574 (rules v16)
- RESULT: check_deadturn2 -> 14/14 passed (TEST 1.8 unchanged: E+S 10.2, no attack 9.9)
- RESULT: check_rulecheck1 -> RULECHECK1: 24/25 (the same 24/25 and 13 flow findings on main)
- RESULT: check_tourney1 -> TOURNEY1 CHECK: 31/31
- RESULT: mmaduel_rules_match_test -> MMADUEL MATCH: 896 bouts, 191942 lines, 0 failures (17524 plan lists checked) - incl. the new v19 set (64 bouts, 145 cage events, 28 Pivot Outs)
- RESULT: mmaduel_bots_match_test -> MMADUEL BOTS MATCH: 320 bouts, 61151 lines, 0 failures
- RESULT: mmaduel_screen_test -> MMADUEL SCREEN: 3842 checks, 0 failures (5 "Lambda capture freed" lines, the known baseline)
- RESULT: mmaduel_data_sync_test -> MMADUEL DATA SYNC: 75 files, 0 different (v19 copies + rulings on v19 + cageBite only on v19)
- RESULT: golden_path_test -> GOLDEN_PATH failures=0

## Changes awaiting his approval
1. TEST 1.9 on the pick screen and in the game: "a clean shot up close walks him onto the cage; each point makes his punches and kicks 7%
   less likely to land". LIVE 1.6 is unchanged until he says yes.
2. If he takes it to LIVE: it carries TEST 1.8 (the off-range price) and TEST 1.7 (the two kit cards) with it.
3. Not done: the cage is still not a thing the player picks on purpose often (Pivot Out 0.21 a bout). The next lever would be a card
   that uses the cage (a short hook "+1 on the cage") - a content change outside this brief.

## Files
engine/cage1/ (bite = the rule, arms_c1, load_c1, run_c1 = DEADTURN2's runner + the cage counters cg_c1, tables_c1, fmat_c1, diag_c1,
measure_c1.sh, write_v19), engine/check_cage1.mjs, rules_v19.json / content_v19.json (+ assets/data copies), engine/v12/odds.mjs /
state.mjs / resolve.mjs / sim.mjs (hooks, off without rules.cageBite), web/words.mjs, web/loader.mjs, web/version.mjs (0.609.4),
scripts/rules/mmaduel/MDCage.gd (the port) + hooks in MDOdds / MDState / MDResolve / MDSlot / MDSim / MDContent (RULESETS v19),
scripts/ui/mmaduel/PCWords.gd + PCTips.gd (2 lines each: the cage words), PCText.gd (regenerated), tests/mmaduel_data_sync_test.gd,
tests/mmaduel_rules_match_test.gd + tests/fixtures/mmaduel/v19*.json (dump/dump_fixtures.mjs --sets v19 --n 4), docs/cage1/.
Outside OWNS, kept small and necessary: v12/state.mjs, resolve.mjs, sim.mjs (the hooks), PCWords.gd, PCTips.gd, dump_fixtures.mjs,
mmaduel_rules_match_test.gd. Rows (not in git): E:/FightCamp/wt_tmp/CAGE1/rows.
