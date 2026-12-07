# MMACORE2 result - the MMA Duel v1.1 rules on our engine, measured against their own release gates (S606)

Worker: MMACORE2 console worker, branch `mmacore2`, 7 Dec 2026. Engine: `proto/mmaduel/engine/v11/` (plain ES modules, node
only, no file over 250 lines) beside MMACORE1's v1.0 engine, which is untouched and still runs (`check.mjs` 33/34, its
`run.mjs` = the `v10` ruleset). Kit folders read only.

**Population.** The four Appendix A decks (20 cards each, the shared core of 8 + 12) and the section 11 fighter stats, no fighter
passives (v1.1 lists none). Bots see only public information: tells (ATTACK / NO ATTACK + FAST / STANDARD / SLOW per slot), cards
revealed by a Read or by resolving, the public decklists and piles, the revealed history; never the hand or a hidden slot (check
49, with a peeking mutant that the check catches). LOOKAHEAD = every legal four-slot plan x 3 + 8 determinized samples (1-ply);
as defender it holds a belief over each hidden slot (decklist minus public piles, filtered by tell / timing / where the fight is,
weighted by what this opponent showed under the same tell before) and spends a Read on the slot with the highest value of
knowing (the slot where the answer changes), above a threshold that drops when Reads are capped or the bout is in round 3.
LOOKAHEAD_NOREAD = the same bot that never Reads. Fighter rows: 16 ordered pairings x n=1000 x 2 seed sets = 32,000 bouts a
ruleset (2,000 per ordered pairing, the spec's own sample). Skill / Read rows: 16 pairings x n=100 a bot pair, seats swapped
every other bout. Fixed-plan grid: 85 plans (11 offences x 4 reaction rules x Read-using / Read-ignoring twins, + 8 recover
variants) x 4 decks x n=100 v LOOKAHEAD, then the 14-16 best + LOOKAHEAD + GREEDY at n=400 a deck on fresh seeds. Arms: n=500 x
16. Diagnostic arms (not spec rules): n=250 x 16 + Read / skill rows n=50 x 16.

**Rulesets.** `v10` = MMACORE1's literal rows (re-read, not re-run). `v11` = the v1.1 spec as written (every reading listed
under Spec holes). `v11x` = v11 + MMACORE1's content repairs: strikers carry a Technical Stand-Up, Reset Distance steps either
way (a way back in from LONG), the Wrestler has Half-Guard Pass and a second Ground Pound (a top path), BJJ a second Pull Guard
and Close Guard (a guard path), rounds restart standing.

RESULT: proto/mmaduel/engine/check_v11.mjs -> MMACORE2 CHECK: 35/35
RESULT: v11 gates -> 1/10
RESULT: v11x gates -> 1/10 (v10: 0/9, no Reads to measure)

The 35 checks are spec 18 tests 1-31, 46, 47, 49, 50. Test 48 (save migration) has no save schema in a headless engine; tests
32-45 are career / economy (not built) or the balance gates (measured below, not checked).

## The verdict for the owner

**No - v1.1 does not hold up yet. It fixes two things for real: a knockdown no longer freezes the fight on the mat, so going
first no longer wins (62.6% -> 51%), and the top man can no longer lie on a guy for points (the referee stands them up). But the
rest is where v1.0 was: almost no bout ends early (1 in 100), one bout in five is a draw, half of all turns the fighter has no
card he can play, BJJ loses three in four, and the new hidden layer pays nothing - spending a Read is worth 0 points, and even a
bot that secretly sees every hidden card wins only 50%. That is because the defence is broad (Slip stops any punch, High Guard any
head shot, Sprawl any takedown) and the whole defence is worth only 5-8 points of a bout, so knowing the exact card almost never
changes the right answer (1 window in 7, worth half a damage point). The three changes that matter most (2 and 3 measured as arms;
1 is what the oracle ceiling says must change - only its "bigger payoff" half was tested):**

1. **Make the read decide something.** Narrow answers (each defence stops one family on one target) and a real payoff for a read
   answer. Doubling the stakes of a read answer (an automatic full block + 2 head damage back) only moves the Read from 0 to +2.4
   points: the defence layer itself must be worth far more than its 5-8 points today, or the ? strip is decoration.
2. **More cards a turn and less health.** Two draws a turn halves the idle turns (51% -> 27%) and lifts finishes from 1% to 26%;
   with health at two thirds as well, finishes are 59%, round 3 is reached in 68%, decisions 33%, draws 8% - inside or next to the
   spec's own bands for the first time. But it hands the fight to the strikers (81%), so it needs change 3 with it.
3. **Give the ground game a way to finish.** Zero submissions in all 246,000 bouts run on the spec's rules (with the Chain Lock
   rare in the deck: 0.15%), because the referee stand-up wipes submission progress: 69-88% of all lost progress is the referee rescuing the top man who stalls inside a guard. Stop the
   stand-up while the bottom man is making progress and finish submissions at 3: subs appear (5.7%), BJJ climbs 22 -> 32%, still
   last. The BJJ deck needs its path rebuilt too (it holds 2 armbars and 2 triangles that only work from a closed guard it
   rarely reaches).

The fixed-plan test (the flaw that broke our card fight) is not the problem here: the best dumb plan is 1.4-9.9 points WORSE than
the thinking bot with the same deck in 7 of 8 deck-rulesets (the one exception, BJJ v11, +0.9, is inside the noise); it fails 60%
only because the Wrestler's deck is strong (takedown plans 63-64%). The art edges, the coaches and the archetype rares each move a
fighter by 4 points at most and never move a failing gate (same finding as SYNERGY2B: the effects are too small for the bout).

## Gates and bars, v10 / v11 / v11x

| gate | v10 | v11 | v11x |
|---|---|---|---|
| Round 3 reached 60-80% | FAIL 100.0 | FAIL 99.8 | FAIL 99.8 |
| KO+TKO+SUB 45-60% | FAIL 0.0 | FAIL 0.9 | FAIL 0.8 |
| Decision 38-52% | FAIL 84.5 | FAIL 79.2 | FAIL 78.8 |
| Draws <= 2% | FAIL 15.5 | FAIL 19.9 | FAIL 20.4 |
| First-activator decisive share <= 53% | FAIL 65.0 | PASS 51.3 | PASS 50.4 |
| Striker-first v grappler-first 47-53% | FAIL strikers 60.6 | FAIL strikers 58.2 | FAIL strikers 60.1 |
| No pairing side > 60% | FAIL Kickboxer v Boxer 82.9 | FAIL Wrestler v BJJ 87.6 | FAIL Kickboxer v BJJ 90.9 |
| Fixed plan <= 60% (best plan, worst deck) | FAIL Boxer FEINT/FIRST/rec4 45.9; Kickboxer HEAD/BLOCK/rec4 60.1; Wrestler TD/FIRST/rec4 55.3; BJJ TD/FIRST/rec4 26.1 | FAIL Boxer HEAD/FIRST/rec4 40.0; Kickboxer HEAD/FIRST/rec4/READ 57.4; Wrestler TD/FIRST/rec4/READ 63.0; BJJ TD/BIG/rec4 26.5 | FAIL Boxer SETUP/FIRST/rec4 36.5; Kickboxer LEGS/FIRST/rec4 57.5; Wrestler TD/FIRST/rec4/READ 64.0; BJJ TD/BIG/rec4 23.8 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | n/a n/a (no Reads in v1.0) | FAIL 49.6 (premium -0.4) | FAIL 50.8 (premium 0.8) |
| LOOKAHEAD v GREEDY >= 65% | FAIL 56.3 | FAIL 54.9 | FAIL 55.8 |
| Each fighter 45-55% | FAIL Boxer 46.0, Kickboxer 64.6, Wrestler 58.2, BJJ 31.2 | FAIL Boxer 45.0, Kickboxer 63.2, Wrestler 66.2, BJJ 25.5 | FAIL Boxer 42.7, Kickboxer 67.4, Wrestler 65.0, BJJ 24.9 |
| No fighter beats all three | FAIL Kickboxer | FAIL Wrestler | FAIL Kickboxer |
| Finish rate 25-60% | FAIL 0.0 | FAIL 0.9 | FAIL 0.8 |
| Most finishes in rounds 2-3 | PASS 100.0% of finishes | PASS 97.5% of finishes | PASS 94.6% of finishes |
| First activator 47-53% (score) | FAIL 62.6 | PASS 51.0 | PASS 50.3 |

Release gates passed (section 20 + Read premium + skill premium): v10 0/9, v11 1/10, v11x 1/10

Release gates passed (section 20 + Read premium + skill premium): v10 0/9, v11 1/10, v11x 1/10

## Fighters

### Fighters v11 (LOOKAHEAD v LOOKAHEAD, 32000 bouts; score = wins + half the draws, row v column)

| fighter | overall | v Boxer | v Kickboxer | v Wrestler | v BJJ |
|---|---:|---:|---:|---:|---:|
| Boxer | 45.0 | (50) | 21.6 | 32.2 | 76.2 |
| Kickboxer | 63.2 | 78.4 | (50) | 40.5 | 84.0 |
| Wrestler | 66.2 | 67.8 | 59.5 | (50) | 87.6 |
| BJJ | 25.5 | 23.8 | 16.0 | 12.4 | (50) |

### Fighters v11x (LOOKAHEAD v LOOKAHEAD, 32000 bouts; score = wins + half the draws, row v column)

| fighter | overall | v Boxer | v Kickboxer | v Wrestler | v BJJ |
|---|---:|---:|---:|---:|---:|
| Boxer | 42.7 | (50) | 22.4 | 24.8 | 73.5 |
| Kickboxer | 67.4 | 77.6 | (50) | 51.2 | 90.9 |
| Wrestler | 65.0 | 75.2 | 48.8 | (50) | 86.2 |
| BJJ | 24.9 | 26.5 | 9.1 | 13.8 | (50) |

The BJJ deck loses to every deck in both rulesets (9-27% against each). v11's strongest deck is the Wrestler (beats all three);
v11x's is the Kickboxer.

### Finishes and rounds

| ruleset | KO | TKO | SUB | decision | draw | finish | round 3 reached | finishes R1 / R2 / R3 | first activator: decisive share / score |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|
| v10 | 0.0 | 0.0 | 0.0 | 84.5 | 15.5 | 0.0 | 100.0 | 0.0 / 100.0 / 0.0 | 65.0 / 62.6 |
| v11 | 0.4 | 0.5 | 0.0 | 79.2 | 19.9 | 0.9 | 99.8 | 2.5 / 21.0 / 76.5 | 51.3 / 51.0 |
| v11x | 0.5 | 0.3 | 0.0 | 78.8 | 20.4 | 0.8 | 99.8 | 5.4 / 22.2 / 72.4 | 50.4 / 50.3 |

KO and TKO only, 0.9%; no submission in the 64,000 v11 / v11x fighter bouts. Draws are high because most rounds score level (10-10
on every card): little lands - a striker resolves about 9 cards a bout and deals 11-13 damage in total, a grappler 1-2, against
18 / 20 / 16.

## The Read premium (the point of v1.1)

### Read premium and the skill rows (seats swapped every other bout; 16 pairings x n=100 a bot pair)

| row (first bot's score) | v10 | v11 | v11x |
|---|---:|---:|---:|
| LOOKAHEAD v LOOKAHEAD_NOREAD | - | 49.6 | 50.8 |
| LOOKAHEAD_ORACLE v LOOKAHEAD_NOREAD | - | 50.2 | 50.0 |
| LOOKAHEAD_ORACLE v LOOKAHEAD | - | 51.8 | - |
| LOOKAHEAD v LOOKAHEAD_NOREACT | - | 57.6 | 55.5 |
| LOOKAHEAD v GREEDY | 56.3 | 54.9 | 55.8 |
| GREEDY v RANDOM | 61.3 | 61.5 | 60.3 |
| LOOKAHEAD v RANDOM | 66.6 | 66.6 | 65.9 |
| LOOKAHEAD v ATTACK_NODEF | - | 60.7 | 59.8 |
| LOOKAHEAD v DEFEND | - | 92.9 | 93.4 |

How to read it: LOOKAHEAD with Reads v the same bot that never Reads = 49.6 / 50.8 (bar: 55). The ORACLE control (a defender that
SEES every hidden card - the most any amount of Reading could buy) = 50.2 / 50.0. The instrument works: the same bot that never
reacts loses 55.5-57.6 to one that does, so reactions are worth 5-8 points and the runner reads that. Information about the
hidden card is worth nothing because it almost never changes the right answer (`probe_read.mjs`, every defender window of 400
bouts): of about 10 windows a bout where the defender has a token and a legal reaction, knowing the card changes the best answer
in 13.8% (v11) / 12.8% (v11x), and then gains 0.49 harm points - 0.66 a bout, under one damage point. The common changes are
"react / do not react" around a Cross or a Jab, not "which answer". LOOKAHEAD v GREEDY 54.9 / 55.8 (bar 65): thinking pays little,
as in v1.0 (56.3).

## Reactions and the feedback loops

### Reactions, Reads and the feedback loops (LOOKAHEAD v LOOKAHEAD rows, per bout = both fighters)

| measure | v11 | v11x |
|---|---:|---:|
| activations with no card committed | 54.7 | 50.8 |
| cards resolved / bout | 16.2 | 17.3 |
| cards that fizzled / bout | 0.27 | 0.36 |
| feint share of cards | 5.0 | 4.7 |
| feints answered (baited) / bout | 0.03 | 0.04 |
| momentum at the final bell (avg, max 3) | 0.18 | 0.11 |
| reactions / bout | 2.53 | 2.54 |
| Reads spent / bout | 1.22 | 1.27 |
| reactions after a Read of that card / bout | 0.55 | 0.60 |
| reaction result FULL / PARTIAL / FAIL | 54.9 / 18.4 / 26.8 | 53.1 / 18.3 / 28.6 |
| blind reactions that did not fit the card (auto FAIL) | 3.6 | 4.7 |
| knockdowns / bout | 0.40 | 0.49 |
| follow-downs / bout | 0.000 | 0.000 |
| knockdown retreats (downed man rose at the end of his turn) / bout | 0.33 | 0.35 |
| takedowns / bout | 1.12 | 1.13 |
| referee stand-ups / bout | 1.00 | 0.77 |
| activations that start on the mat | 21.9 | 20.2 |
| bouts reaching submission progress 1 / 2 / 3 | 13.9 / 4.3 / 0.3 | 25.1 / 4.4 / 0.0 |
| fighters reaching GASSED (fatigue 3) | 0.0 | 0.0 |
| stamina at round ends R1 / R2 / R3 (avg) | 7.0 / 7.8 / 7.8 | 6.9 / 7.6 / 7.7 |
| crits / bout | 0.49 | 0.50 |
| misses / bout | 2.03 | 2.10 |

### What the reactions were spent on (v11, top 12 of 32000 bouts)

slip v cross 16.6; sprawl v single_leg 15.1; high_guard v jab 9.6; high_guard v cross 8.6; slip v jab 5.8; high_guard v roundhouse 5.7; sprawl v double_leg 5.5; underhook_frame v single_leg 4.9; parry v cross 3.6; slip v hook 3.4; high_guard v hook 2.6; underhook_frame v double_leg 2.3

- **Feint -> momentum loop:** feints are 5% of cards, answered 0.03 times a bout; momentum averages 0.1-0.2 at the bell (cap 3,
  -1 a round). The loop never starts, and nothing spends momentum anyway (Spec hole V12).
- **Knockdown -> follow-down -> ground strikes:** 0.40-0.49 knockdowns a bout, 0 follow-downs (no deck holds a Follow Down card),
  and a ground strike cannot knock down (a knockdown needs both standing). The loop is closed by the rules.
- **Referee stand-up -> takedown -> stall:** 1.00 (v11) / 0.77 (v11x) stand-ups a bout, at most a few a bout - bounded, no runaway.
  Its side effect is the submission killer above (V11).
- **Stamina / GASSED:** nobody reaches fatigue 3 (0.0%); stamina sits at 7-8 of 10 at round ends. Recovery 1 a turn would bind
  if fighters acted, but half the turns are idle.

### Cards played (share of the deck's resolved cards) and damage dealt per bout by zone (head / body / legs), v11

- Boxer: jab 16.3, cross 16.3, body_jab 16.2, hook 11.0, shoulder_feint 8.5, teep 7.6; 9.5 cards a bout; damage 6.8 / 4.8 / 0.0
- Kickboxer: low_kick 16.3, teep 14.2, roundhouse 14.0, shoulder_feint 8.7, cross 8.2, jab 8.1; 9.2 cards a bout; damage 5.5 / 4.9 / 2.9
- Wrestler: single_leg 19.1, double_leg 12.7, cross 9.5, jab 9.3, recover_breath 9.0, clinch_entry 8.7; 8.1 cards a bout; damage 1.9 / 0.4 / 0.0
- BJJ: single_leg 13.5, cross 13.3, jab 12.9, pull_guard 10.1, step_in 8.8, recover_breath 8.3; 5.7 cards a bout; damage 1.0 / 0.4 / 0.0

## Best fixed plans

### Best fixed plans (n=400 a deck on fresh seeds; the plan with that deck v LOOKAHEAD across all 4 opponent decks)

**v11**

```
LOOKAHEAD               Boxer 45.9  Kickboxer 64.3  Wrestler 69.3  BJJ 25.6  max 69.3
TD/FIRST/rec4/READ      Boxer 37.0  Kickboxer 53.0  Wrestler 63.0  BJJ 24.0  max 63.0
SUB/BIG/rec4/READ       Boxer 37.1  Kickboxer 51.1  Wrestler 61.6  BJJ 23.0  max 61.6
TD/BIG/rec4             Boxer 38.5  Kickboxer 48.9  Wrestler 60.5  BJJ 26.5  max 60.5
SUB/FIRST/rec4/READ     Boxer 38.1  Kickboxer 54.6  Wrestler 60.4  BJJ 24.4  max 60.4
SUB/BIG/rec4            Boxer 36.1  Kickboxer 49.0  Wrestler 59.5  BJJ 20.5  max 59.5
TD/BIG/rec4/READ        Boxer 35.6  Kickboxer 49.3  Wrestler 58.6  BJJ 21.9  max 58.6
CLINCH/BIG/rec4/READ    Boxer 30.8  Kickboxer 19.8  Wrestler 58.0  BJJ 13.1  max 58.0
TD/BLOCK/rec4           Boxer 28.7  Kickboxer 48.1  Wrestler 57.9  BJJ 20.6  max 57.9
TD/FIRST/rec4           Boxer 39.1  Kickboxer 54.1  Wrestler 57.8  BJJ 24.1  max 57.8
HEAD/FIRST/rec4/READ    Boxer 35.5  Kickboxer 57.4  Wrestler 13.5  BJJ 8.4  max 57.4
HEAD/FIRST/rec4         Boxer 40.0  Kickboxer 57.4  Wrestler 13.6  BJJ 7.2  max 57.4
GREEDY                  Boxer 42.0  Kickboxer 56.0  Wrestler 57.0  BJJ 19.6  max 57.0
TD/BLOCK/rec6           Boxer 30.6  Kickboxer 47.3  Wrestler 55.9  BJJ 20.9  max 55.9
FEINT/FIRST/rec4/READ   Boxer 35.8  Kickboxer 54.6  Wrestler 15.1  BJJ 6.6  max 54.6
COMBO/FIRST/rec4/READ   Boxer 39.8  Kickboxer 27.9  Wrestler 15.8  BJJ 7.2  max 39.8
```

Best plan minus LOOKAHEAD with the same deck: Boxer -5.9, Kickboxer -6.9, Wrestler -6.3, BJJ 0.9

**v11x**

```
LOOKAHEAD               Boxer 42.3  Kickboxer 67.4  Wrestler 66.0  BJJ 25.1  max 67.4
TD/FIRST/rec4/READ      Boxer 33.9  Kickboxer 56.3  Wrestler 64.0  BJJ 21.6  max 64.0
SUB/FIRST/rec4/READ     Boxer 33.8  Kickboxer 56.4  Wrestler 63.0  BJJ 23.0  max 63.0
GREEDY                  Boxer 39.1  Kickboxer 58.4  Wrestler 61.9  BJJ 21.8  max 61.9
CLINCH/FIRST/rec4/READ  Boxer 33.5  Kickboxer 23.4  Wrestler 59.9  BJJ 8.9  max 59.9
TD/BLOCK/rec4/READ      Boxer 33.4  Kickboxer 54.0  Wrestler 59.9  BJJ 18.8  max 59.9
LEGS/FIRST/rec4         Boxer 34.0  Kickboxer 57.5  Wrestler 14.1  BJJ 8.9  max 57.5
SETUP/FIRST/rec4        Boxer 36.5  Kickboxer 57.3  Wrestler 12.9  BJJ 9.5  max 57.3
TD/BLOCK/rec4           Boxer 26.5  Kickboxer 51.5  Wrestler 57.3  BJJ 22.0  max 57.3
FEINT/BIG/rec4          Boxer 36.3  Kickboxer 57.1  Wrestler 14.5  BJJ 7.1  max 57.1
SUB/BLOCK/rec4          Boxer 30.9  Kickboxer 53.5  Wrestler 56.5  BJJ 18.1  max 56.5
SUB/BLOCK/rec4/READ     Boxer 28.4  Kickboxer 52.4  Wrestler 56.0  BJJ 16.9  max 56.0
TD/BIG/rec4             Boxer 32.9  Kickboxer 52.4  Wrestler 56.0  BJJ 23.8  max 56.0
MAX/BIG/rec4/READ       Boxer 34.4  Kickboxer 55.4  Wrestler 12.6  BJJ 7.5  max 55.4
CLINCH/NEVER/rec4       Boxer 27.1  Kickboxer 20.1  Wrestler 55.1  BJJ 8.1  max 55.1
LEGS/FIRST/rec4/READ    Boxer 35.3  Kickboxer 55.0  Wrestler 15.4  BJJ 8.0  max 55.0
HEAD/BLOCK/rec4/READ    Boxer 33.1  Kickboxer 54.4  Wrestler 12.9  BJJ 7.9  max 54.4
LEGS/BIG/rec4           Boxer 32.3  Kickboxer 53.4  Wrestler 13.8  BJJ 9.1  max 53.4
```

Best plan minus LOOKAHEAD with the same deck: Boxer -5.8, Kickboxer -9.9, Wrestler -2.0, BJJ -1.4

Grid averages (85 plans, v11): Read-using plans 27.2% v Read-ignoring 26.5% (+0.7); offences TD 40.8, SUB 41.1, CLINCH 29.8,
HEAD 25.8, MAX 25.7, FEINT 26.5 ... PASSIVE 6.1; reaction rules FIRST 28.5, BIG 26.9, BLOCK 25.6, NEVER 24.8. Grid screens:
`docs/mmacore2/tables.md` and the rows in `E:/FightCamp/wt_tmp/MMACORE2/`.

## Arms - do v1.1's +1 edges, coaches, rares and the exchange-pair initiative move anything?

### Arms (pairs n=500 x 16 pairings, LOOKAHEAD v LOOKAHEAD; one change each)

| ruleset | arm | Boxer | Kickboxer | Wrestler | BJJ | spread | finish | draws | first-activator decisive | strikers v grapplers | max pairing side |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| v11 | BASE (seed set 1) | 44.5 | 63.6 | 66.4 | 25.4 | 41.0 | 0.9 | 19.9 | 51.3 | 58.2 | Wrestler v BJJ 87.4 |
| v11 | PAIR | 45.1 | 62.3 | 67.0 | 25.6 | 41.4 | 0.9 | 20.4 | 50.7 | 57.5 | Wrestler v BJJ 87.8 |
| v11 | EDGES | 44.1 | 62.1 | 67.6 | 26.1 | 41.5 | 0.8 | 20.2 | 52.1 | 56.3 | Wrestler v BJJ 86.7 |
| v11 | COACH | 47.9 | 62.9 | 65.5 | 23.7 | 41.8 | 1.6 | 19.1 | 52.0 | 60.8 | Wrestler v BJJ 88.7 |
| v11 | RARES | 45.3 | 63.2 | 65.4 | 26.0 | 39.4 | 0.9 | 19.9 | 52.6 | 58.5 | Wrestler v BJJ 87.9 |
| v11 | ALL3 | 48.6 | 61.5 | 65.9 | 24.0 | 41.9 | 1.6 | 19.3 | 51.6 | 60.1 | Wrestler v BJJ 87.6 |
| v11x | BASE (seed set 1) | 42.5 | 67.2 | 65.1 | 25.2 | 42.0 | 0.9 | 20.8 | 50.8 | 59.7 | Kickboxer v BJJ 90.3 |
| v11x | PAIR | 44.2 | 67.3 | 64.6 | 23.9 | 43.5 | 0.8 | 20.3 | 49.7 | 61.5 | Kickboxer v BJJ 92.1 |

EDGES = each starter gets its art's edge and gap (section 10: Boxing, Dutch Kickboxing, Freestyle, BJJ); COACH = the matching coach
(9.4: striking +1 first landed strike, wrestling +10 first takedown, BJJ +10 first submission); RARES = each deck carries its
archetype rare (Pressure Wave, Longline Trap, Ride Clock, Chain Lock) for one card; ALL3 = all three; PAIR = initiative alternates
by exchange pair (12.6 item 6). Nothing moves a fighter more than 4.1 points (ALL3, the Boxer) or a failing gate; the first-activator
share already passes without PAIR.

## Diagnostic arms (v11x + one change each - NOT spec rules, run to rank the fixes)

| arm | Boxer / Kickboxer / Wrestler / BJJ | spread | finish (KO / TKO / SUB) | round 3 reached | decision | draws | idle activations | first-act. decisive | strikers v grapplers | Read premium (L v NOREAD) | oracle v NOREAD | L v GREEDY |
|---|---|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| BASE | 42.5 / 67.2 / 65.1 / 25.2 | 42.0 | 0.9 (0.5 / 0.4 / 0.0) | 99.8 | 78.3 | 20.8 | 50.7 | 50.8 | 59.7 | 50.8 | 50.0 | 55.8 |
| DRAW2 | 56.0 / 58.7 / 59.3 / 26.0 | 33.3 | 26.3 (23.8 / 2.5 / 0.0) | 96.3 | 61.0 | 12.7 | 26.9 | 52.3 | 64.8 | 51.7 | 52.6 | 55.3 |
| HP67 | 48.2 / 66.2 / 61.3 / 24.3 | 41.8 | 22.0 (12.8 / 9.2 / 0.0) | 89.6 | 59.9 | 18.1 | 46.6 | 51.7 | 64.4 | 51.2 | 49.3 | 58.6 |
| READ2 | 42.0 / 67.3 / 65.5 / 25.3 | 42.0 | 1.4 (1.0 / 0.4 / 0.0) | 99.6 | 79.5 | 19.1 | 50.7 | 50.5 | 59.3 | 52.4 | 50.1 | 58.9 |
| D2HP | 68.9 / 61.8 / 47.1 / 22.2 | 46.6 | 59.2 (39.5 / 19.7 / 0.0) | 67.7 | 33.0 | 7.8 | 22.8 | 53.3 | 80.7 | 51.2 | 50.9 | 54.9 |
| D2HPR | 71.5 / 60.2 / 46.7 / 21.6 | 50.0 | 60.9 (43.8 / 17.1 / 0.0) | 66.0 | 31.5 | 7.6 | 22.6 | 52.1 | 81.8 | 53.5 | 50.9 | 57.9 |
| STALLBOTH | 43.2 / 67.2 / 62.9 / 26.7 | 40.5 | 0.7 (0.4 / 0.3 / 0.0) | 99.8 | 78.5 | 20.8 | 50.6 | 50.4 | 60.4 | 51.2 | 50.1 | 57.1 |
| SUB3 | 42.4 / 66.5 / 65.6 / 25.5 | 41.0 | 1.0 (0.5 / 0.5 / 0.0) | 99.9 | 78.7 | 20.3 | 50.7 | 50.6 | 58.9 | 51.7 | 50.1 | 57.2 |
| D2HPS | 67.3 / 60.9 / 44.3 / 27.5 | 39.8 | 57.5 (39.1 / 18.2 / 0.3) | 68.9 | 35.4 | 7.0 | 23.8 | 53.8 | 78.2 | 50.6 | 50.3 | 54.5 |
| D2HPS3 | 66.0 / 58.3 / 43.7 / 32.0 | 34.0 | 61.3 (36.3 / 19.3 / 5.7) | 63.8 | 31.6 | 7.1 | 22.9 | 53.0 | 74.3 | 50.2 | 50.3 | 55.0 |

DRAW2 = 2 cards drawn a turn; HP67 = health x 2/3 (12 / 13 / 11); READ2 = a Read followed by a fitting reaction is a FULL success
and hits back 2 head; STALLBOTH = no referee stand-up while the bottom man is making progress; SUB3 = submission at 3. D2HP, D2HPR,
D2HPS, D2HPS3 = the combinations. D2HP reaches round 3 in 68% (band 60-80), finishes 59% (45-60), decisions 33% (38-52), draws 8%
(<= 2) - the first set of numbers near the spec's bands - but strikers win 78-82% of cross matchups. No arm moves the Read premium
past +3.5.

## Spec holes v1.1 (contradictions and missing rules, and the reading chosen)

- **V1** RATTLED / WINDED / LIMPING (v1.0 10.2) are not mentioned in v1.1, which keeps the health pools: carried over (-1 hit score
  at head <= 6, -1 recovery at body <= 10, -1 evade at legs <= 8).
- **V2** v1.0 `attack_accuracy -> hit_bonus`: taken literally the Jab would show 89%, not the 82% of the spec's own 3.8 example.
  Read: hit_bonus = attack_accuracy - 1 (Jab 82, Cross 82, Hook 75 as in 3.8); crit_bonus from the same example (Jab 0, Cross 1,
  Hook 2), the rest by analogy.
- **V3** A hidden four-slot plan is committed before any slot resolves, but later cards depend on earlier outcomes (a Jab after a
  head kick that knocks him down is illegal). Read: a card is committable if it is legal when every earlier card succeeds OR when
  every earlier roll fails; at its slot it is checked again and an illegal card fizzles (no stamina, to discard).
- **V4** "Takedown cards use a visible success chance based on card control, wrestling, power modifier, opponent wrestling and
  defense" gives no formula; nor do pass / submission / escape. Defined: clamp(50 + 6 x (control + Wrestling + pmod(Power) -
  (Wrestling + pmod(Defense))), 15, 90) for takedowns / clinch; Grappling + pmod(Composure) v Grappling + pmod(Defense) for the
  ground; submissions -8 (12.6 item 1).
- **V5** Contest odds: FULL up to 90 + PARTIAL 20 = 110. Read: PARTIAL = min(20, 100 - FULL).
- **V6** Knockdown: the downed man stands with Technical Stand-Up (1 AP) or "can retreat to standing range" - when, if he has no
  stand-up card? Read: he rises at MID at the end of his own activation (that activation is lost). No starter deck holds a Follow
  Down card and v11's strikers hold no Technical Stand-Up, so 82% of v11's knockdowns end that way (71% in v11x).
- **V7** Whether a 2-AP card shows as one block on the ? strip is not stated. Read: every slot shows its own tell; card
  boundaries stay hidden.
- **V8** A blind reaction that does not fit the card (Sprawl v a Jab, High Guard v a body shot): read as FAIL (card and token
  spent). 3.6-4.7% of reactions.
- **V9** "A 10-8 round requires a knockdown or a score margin of at least 6": read as either one is enough.
- **V10** "Fight decision is the sum of all three judges": the sum decides, equal sums are draws (19.9% of v11 bouts). The
  majority-of-judges result is kept in the rows too.
- **V11 (the biggest)** The referee stand-up "clears submission progress": a top man caught in a guard submission stalls two
  turns and is rescued. 69% (v11x) / 88% (v11) of all lost submission progress goes this way; 0 submissions in every ruleset.
  3.11 and 3.12 contradict each other.
- **V12** Momentum still has no use: no card spends it (v1.0 H8 carries). A reacted feint and a referee stand-up give it.
- **V13** Ground Pound: the kit allows SIDE_CONTROL / MOUNT; the spec's own combo line (6, Chain Wrestling) plays it after Guard
  Pass (HALF_GUARD). Read: HALF_GUARD, SIDE_CONTROL, MOUNT.
- **V14** Hand limit: v1.1 is silent; v1.0's 7 kept. Hands fill with reactions (only one can be spent per enemy turn): hands of
  5-6 reactions at full stamina are common, which is most of the idle turns.
- **V15** Reaction score: 4.3 gives the margin formula but not the score. Defined: strength + the stat of its kind (Defense for
  blocks, Speed for Slip / Parry, Wrestling for Sprawl / Underhook, Grappling for Hip Escape) + pmod(Defense); blocks are now
  contested (FULL = the v1.0 block value, PARTIAL = its partial value).
- **V16** Perfect Window: "lands in the next two slots" v "expires after the next activation" (6 and 3.7). Read: the next strike
  that lands, until the end of the owner's next activation.
- **V17** Chop Down's text is unfinished ("reduce ... by 1 AP? No: ..."). Read: -2 hit score on the opponent's next activation.
- **V18** Appendix A lists "Hip Escape" and "Hip Escape Reaction"; the kit has one Hip Escape (a reaction). Read: the own-turn
  Hip Escape is defined from the kit's Shrimp Escape.
- **V19** Second Wind lets the player choose the card; the engine returns the highest-value non-reaction card.
- **V20** GASSED never happens (fatigue 3 reached by 0.0% of fighters): the stamina brake of 12.6 item 7 does not bind while half
  the turns are idle.

## Content I defined

Kit v1.0 numbers wherever a kit card exists (`src` in `content_v11.json` names it). Cards the kit lacks:

- **Pull Guard** (`pull_guard`, PULL_GUARD, 1 AP / 1 stamina, control 2): : from CLOSE or the clinch, puller goes to the bottom of CLOSED_GUARD; control 2 (Grappling) v the opponent Wrestling
- **Follow Down** (`follow_down`, FOLLOW, 1 AP / 1 stamina, control 3): (3.10): only over a knocked-down man; contested, control 3 (Grappling)
- **Hip Escape** (`hip_escape`, ESCAPE, 2 AP / 2 stamina, control 2): from kit shrimp_escape (the own-turn escape; the kit hip_escape is the reaction)
- **Second Wind** (`second_wind`, SPECIAL, 1 AP / 1 stamina): (6): return the best non-exhaust card from discard to hand, RECYCLED until next round
- **Read the Tape** (`read_the_tape`, SPECIAL, 1 AP / 1 stamina): (6): after the 2nd landed attack this activation draw 2; bonus draws capped at 2 an activation
- **Perfect Window** (`perfect_window`, SPECIAL, 1 AP / 1 stamina): (6, 3.7): next strike that LANDS is a crit; gone at the end of the next own activation
- **Pressure Wave** (`pressure_wave`, SPECIAL, 1 AP / 1 stamina): (6): this activation, after 2 landed punches the next punch +2 hit score +1 damage
- **Perfect Read** (`perfect_read`, SPECIAL, 1 AP / 1 stamina): (6): this round, after a Read + a FULL reaction, a reaction returns from discard to hand (once)
- **Longline Trap** (`longline_trap`, SPECIAL, 1 AP / 1 stamina): (6): this activation, a landed Teep gives the next kick +1 hit score (the +1 range part is read as nothing)
- **Rib Tax** (`rib_tax`, SPECIAL, 1 AP / 1 stamina): (6): this round, once 3 body damage is dealt, the opponent recovers 1 less next activation
- **Ride Clock** (`ride_clock`, SPECIAL, 1 AP / 1 stamina): (6): this activation, a successful takedown gives one free advance attempt (once a fight)
- **Chain Lock** (`chain_lock`, SPECIAL, 1 AP / 1 stamina): (6): this round, the first successful submission progress adds +1 more
- **Chop Down** (`chop_down`, SPECIAL, 1 AP / 1 stamina): (6, text says "next movement card ... -1 AP? No"): after 2 landed leg attacks this activation, opponent -2 hit score next activation
- **Switch Stance** (`switch_stance`, SPECIAL, 1 AP / 1 stamina): (6): this activation, a strike then a grapple card (or back) makes the next card cost 1 stamina less
- **Frame & Circle** (`frame_and_circle`, REACTION, 0 AP / 0 stamina): (12.6 item 4): Speed-based entry defence; FULL also moves the fight one step away
- **Intercept Teep** (`intercept_teep`, REACTION, 0 AP / 0 stamina): (12.6 item 4): at LONG / MID, FULL stops the entry and lands 2 body
- **Reset Distance (either way)** (`reset_distance_flex`, MOVE, 1 AP / 0 stamina): v11x ONLY (MMACORE1 exits+): the core Reset Distance steps one range either way; its "zone" is the direction

Kit cards changed by the v1.1 text:

- `hook`: kit hook (its +1 v EXPOSED dropped: EXPOSED is now the feinter's buff, 4.4)
- `ground_pound`: kit ground_pound; HALF_GUARD added (spec 6 combo line Double Leg -> Guard Pass -> Ground Pound)
- `shoulder_feint`: kit feint, v1.1 4.4 rules (no draw)
- `reset_distance`: kit reset_distance (leaves the clinch to CLOSE)
- `high_guard`: kit high_guard; contested now (4.3), strength 3 defined
- `underhook_frame`: kit underhook; also v takedowns (8.2 lists it as a counter to shots) - defined
- `hip_escape_reaction`: kit hip_escape (the reaction)
- `guard_pass`: kit guard_pass (a top card, H6)
- `armbar`: kit armbar (BOTTOM in CLOSED_GUARD, TOP in MOUNT)
- `bridge_escape`: kit bridge_escape (swaps top)
- `technical_standup`: kit technical_standup at the v1.1 cost 1 AP / 1 stamina (3.10); from a knockdown it always works

## Files

- `proto/mmaduel/engine/content_v11.json` (cards, fighters, the v11 / v11x decks), `v11/content.mjs` (loader, deck rules),
  `v11/state.mjs`, `v11/odds.mjs` (legality, the visible odds 3.7 / 4.3, the defined grappling chances), `v11/resolve.mjs`
  (slot resolution, reactions, feints, knockdown, grappling, submissions, specials), `v11/turn.mjs` (activation, hidden commit,
  Read / reaction window, referee, round break, record / replay), `v11/judges.mjs`, `v11/view.mjs` (what a defender may see),
  `v11/sim.mjs` + `v11/bots.mjs` + `v11/plans.mjs` (bots and the fixed plans), `v11/stats.mjs`, `v11/run.mjs`,
  `v11/report.mjs`, `v11/tables.mjs`, `v11/diag.mjs`, probes `v11/probe_read.mjs`, `v11/probe_sub.mjs`; `check_v11.mjs`.
- Run: `node proto/mmaduel/engine/v11/run.mjs trial|pairs|grid|top|premium --rules v11|v11x [--n N] [--seeds S] [--arm '{json}']`;
  then `node proto/mmaduel/engine/v11/tables.mjs`. Rows (one JSON line a bout) in `E:/FightCamp/wt_tmp/MMACORE2/`;
  every row reproducible from its seed. ~330 MB, 319,200 bouts in all.
- `docs/mmacore2/`: `tables.md` (every table above), `diag_arms.md`, `probes.md`, the one-rep trials `trial_v11.txt` and
  `trial_v11x.txt` (one bout per bot pairing, full event log - read before any n=200 row).

## Notes from the run

- Decided without asking: v11 is measured as written with every reading listed; v11x adds only MMACORE1's content repairs; the
  diagnostic arms are mine, labelled, never a proposal of rules. The ORACLE and NOREACT bots are control arms (the oracle peeks on
  purpose; it never plays in a real row).
- The one-rep trial was read before the n=1000 rows: it caught a bad hand-limit discard (it threw away the BJJ's submissions) and
  a stamina price that kept the bots idle at full tank; both fixed before any counted row. It also showed the knockdown retreat
  at LONG stranded strikers; it is MID now (V6).
- The PC watchdog read GREEN (45-47 C, RAM 61-74%) before the batches; two short control batches (under a minute each) started
  on a GREEN reading taken 5-8 minutes earlier. Never more than 2 node processes.
- Bot strength caveat: LOOKAHEAD is 1-ply; LOOKAHEAD v GREEDY is 55%, the same as MMACORE1's bot on v1.0 (56%). The Read
  verdict does not depend on it: the oracle row is a ceiling no bot can beat.

MMACORE2 DONE
