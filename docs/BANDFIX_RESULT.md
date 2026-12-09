# BANDFIX (S610) - his hidden Cage Cut says PUSH, not GRAPPLE

The owner, looking at the strip ("? / ATTACK · GRAPPLE"): "why is it shown that it is grapple attack ?"
Cause: TOURNEY1's hint (rules.tellBand 'kind', every rule set from 1.6 on) labels a hidden attack STRIKE (a strike or a feint)
or GRAPPLE (anything else). Cage Cut (kind CAGE, family MOVEMENT, attack_family PUSH; CAGE1, Rules 1.9) is a push onto the
cage, not a grapple - the ? told the player GRAPPLE and a sprawl does not answer it.
Fix (one rule in each home): `kindBand` (proto/mmaduel/engine/v12/view.mjs, read by the page, the bots and RULECHECK1) and
`MDView.kind_band` (the game): STRIKE / FEINT -> STRIKE, family MOVEMENT -> PUSH, else GRAPPLE. The page's label table and HOW TO
PLAY line name PUSH; changelog v0.609.9 (version.mjs + PCText.gd regenerated). Fixtures v18 / v19 / v19kd re-dumped (13 files changed:
bouts where a Cage Cut is planned - the bots read the hint).

## Checks
- RESULT: tests/mmaduel_rules_match_test.gd -> MMADUEL MATCH: 960 bouts, 207578 lines, 0 failures (18699 plan lists checked)
- RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 3835 checks, 0 failures
- RESULT: check_web -> MMAWEB CHECK: 15175/15175
- RESULT: check_kd20 19/19, check_cage1 21/21, check_deadturn2 14/14
- RESULT: check_rulecheck1 -> RULECHECK1: 24/25 (unchanged; every hidden-information property ok, the 1 FAIL is the known G tidy-up list)

## Measured (KD20's instrument, same seeds: 4,800 pairs, premium 2,400, policies, fixed-plan grid, picked plans re-run)
| | LIVE 1.9 before (KD20) | LIVE 1.9 + PUSH | TEST 2.0 before (KD20) | TEST 2.0 + PUSH |
|---|---:|---:|---:|---:|
| release gates | 10/10 | 10/10 | 10/10 | 10/10 |
| READCARD1 bar | 7/7 | 7/7 | 7/7 | 7/7 |
| Read premium | 14.5 | 14.6 | 14.6 | 14.5 |
| fighters B / K / W / BJJ | 49.4 / 49.2 / 52.5 / 49.0 | 49.2 / 49.2 / 52.6 / 49.0 | 49.2 / 50.8 / 51.5 / 48.5 | 49.0 / 50.8 / 51.7 / 48.5 |
| LOOKAHEAD v GREEDY | 76.1 | 75.9 | 77.3 | 77.1 |
| no-attack turns | 9.9 | 10.0 | 9.7 | 9.7 |
| first knockdown's scorer wins | 86.2 | 86.0 | 93.0 | 93.1 |
| finishes | 52.4 | 52.0 | 53.3 | 52.9 |
The Wrestler "beats all three" on 1.9 is this seed set only, as before (CAGE1: none over 9,600). Rows: E:/FightCamp/wt_tmp/BANDFIX/rows.
Open (RULECHECK1 G): PUSH, like HIGH_KICK, still has no specialist answer card - a design question for his designer.
