# MMACORE1 result - the MMA Duel v1.0 fight rules, run as a headless engine (S606)

Worker: MMACORE1 console worker, branch `mmacore1`, 7 Dec 2026. Engine: `proto/mmaduel/engine/` (plain ES modules, node only,
no file over 315 lines). Kit read only; `python -I proto/mmaduel/kit/qa/validate_content.py` still PASS.

**Population.** The 4 starter decks exactly as delivered (Pressure Boxer, Range Kickboxer, Chain Wrestler, BJJ Technician; 20 cards
each), the kit's 50 cards and fighter stats. Bots see only public information (opponent hand and both draw orders hidden).
LOOKAHEAD = 1-ply over every own card sequence this activation (up to 3 cards) x 12 sampled opponent hands; its reaction choice
weighs "answer now" against the best answer to what the attacker could still play (12 samples). GREEDY = best immediate value.
RANDOM = any legal play. Fighter rows: 16 ordered pairings, LOOKAHEAD v LOOKAHEAD, n=200 x 2 seed sets = 6,400 bouts per ruleset.
Fixed-plan grid: 52 plans (11 offences x 4 reaction rules x recover-at-4, plus 8 recover variants) x 4 decks x n=100 v LOOKAHEAD
(the LOOKAHEAD rotates through all 4 decks), then the top plans + each deck's best + LOOKAHEAD and GREEDY baselines at n=400 on
fresh seeds. Skill rows: 16 pairings x n=50 per bot pair, seats swapped. Tuning arms: 6 x 2 rulesets, pairs n=100, skill n=20,
top plans n=100.

**Three rulesets** (every literal reading is listed under Spec holes):
- **literal** - the spec and data as written. This is the one the verdict is on.
- **exits** - literal + two spec-hole repairs: a knockdown does not take the fight to the ground; each round restarts standing at MID.
- **exits+** (diagnostic, not in the spec) - exits + the core Reset Distance card (in every deck) steps either way and is a
  stand-up attempt from the bottom. Run only to see what the fight does once nobody is stuck; still "numbers only" otherwise.

RESULT: proto/mmaduel/engine/check.mjs -> MMACORE CHECK: 33/34
RESULT: best fixed plan -> HEAD/BLOCK/rec4 (head strikes, block-only answers) Range Kickboxer 60.1% (literal, n=400); exits+: SUB/FIRST/rec4 Range Kickboxer 73.9%

The one failing check is T020 (Circle Out): the kit's own card data contradicts the scenario (H10). 8 of the 28 kit scenarios
are career / online / meta systems, not the match engine (T012, T021-T025, T027, T028) and are not counted. The 34 checks = 20
kit scenarios + 7 integer-formula boundary tests (7.1, 9.2, 9.3, 6.2 recovery table across every Cardio x Fatigue) + 7
integration tests (28.2: KO, TKO body / legs, knockdown, the 100-op cap, a full 3-round decision, hand limit, fatigue). T011:
same seed twice and a replay of the recorded command list give identical event logs and final states.

## The verdict for the owner

**No - as written this fight does not hold up. Almost no bout ends early (0-2%), in 6 to 8 of every 10 turns the fighter has no
card he can play, and three of the four starter decks get stuck - at long range with no way back in, or on the mat with no way up
- so a fighter who lands one big kick or one takedown just sits on it and wins on the cards. The "one defence per enemy turn"
rule does stop the trick that broke our card fight (no simple fixed plan beats the thinking bot), but only because defence is
already rare: a defender has no answer in hand for more than half of all attacks, and the one-defence limit decides 1 attack in
100. It needs content, not numbers: every deck a way back from long range and up off the mat, ground cards that connect into a
path (pass -> side control -> mount -> finish), and more playable cards per turn - then measure again. None of the six number
changes the spec names moves a failing bar.**

## Bars (literal ruleset - the verdict)

| bar | number | verdict |
|---|---|---|
| Each fighter 45-55% | Boxer 46.0, Kickboxer 64.6, Wrestler 58.2, BJJ 31.2 | FAIL |
| No fighter beats all three | Kickboxer | FAIL |
| Best fixed plan <= 60% v LOOKAHEAD, every deck | Boxer FEINT/FIRST/rec4 45.9; Kickboxer HEAD/BLOCK/rec4 60.1; Wrestler TD/FIRST/rec4 55.3; BJJ TD/FIRST/rec4 26.1 | FAIL |
| (read) best plan minus LOOKAHEAD with the same deck | Boxer +1.9, Kickboxer -7.0, Wrestler -4.4, BJJ -4.1 | read |
| Finish rate 25-60% | 0.0 | FAIL |
| Most finishes in rounds 2-3 | 100.0% of finishes | PASS |
| Draws < 5% (decision share 84.5) | 15.5 | FAIL |
| First activator 47-53% | 62.6 | FAIL |
| Skill premium LOOKAHEAD >= 65% v GREEDY | 56.3 (GREEDY v RANDOM 61.3, LOOKAHEAD v RANDOM 66.6) | FAIL |
| Striking-first and grappling-first decks >= 40% | striking 55.3, grappling 44.7 | PASS |

Passed 2 of 9 (the rounds 2-3 pass rests on the single finish in 6,400 bouts). With the repairs of exits+ it is 1 of 9:

| bar | number | verdict |
|---|---|---|
| Each fighter 45-55% | Boxer 56.6, Kickboxer 78.2, Wrestler 50.6, BJJ 14.6 | FAIL |
| No fighter beats all three | Kickboxer | FAIL |
| Best fixed plan <= 60% v LOOKAHEAD, every deck | Boxer TD/FIRST/rec4 50.1; Kickboxer SUB/FIRST/rec4 73.9; Wrestler TD/FIRST/rec4 47.6; BJJ TD/FIRST/rec4 16.4 | FAIL |
| (read) best plan minus LOOKAHEAD with the same deck | Boxer -2.1, Kickboxer -3.1, Wrestler -0.9, BJJ +1.0 | read |
| Finish rate 25-60% | 1.7 | FAIL |
| Most finishes in rounds 2-3 | 93.5% of finishes | PASS |
| Draws < 5% (decision share 86.3) | 12.0 | FAIL |
| First activator 47-53% | 53.0 | FAIL |
| Skill premium LOOKAHEAD >= 65% v GREEDY | 56.9 (GREEDY v RANDOM 59.8, LOOKAHEAD v RANDOM 65.6) | FAIL |
| Striking-first and grappling-first decks >= 40% | striking 67.4, grappling 32.6 | FAIL |

**How to read the fixed-plan bar.** It fails on the raw number because the Kickboxer deck is simply the strongest deck (it beats
all three others), so any plan played with it wins often. The line under it is the real test of the S604 flaw: the best fixed
plan with a deck MINUS the thinking bot with the same deck against the same opponents. That is negative for 3 of 4 decks in both
rulesets (-0.9 to -7.0 points; the one positive each time - Boxer +1.9 literal, BJJ +1.0 exits+ - is inside n=400 noise). So, unlike our Fight4 core (one fixed plan 72-77%), no dumb
plan beats thinking here - but thinking also earns only 1-3 points over the best dumb plan, and LOOKAHEAD beats GREEDY only
56-57% (57.5% with 24 samples instead of 12, so it is not the bot's sample size).

## Fighters (LOOKAHEAD v LOOKAHEAD, 6,400 bouts a ruleset; score = wins + half the draws, row v column)

Literal:

| fighter | overall | v Boxer | v Kickboxer | v Wrestler | v BJJ |
|---|---:|---:|---:|---:|---:|
| Boxer | 46.0 | (50) | 17.1 | 45.9 | 70.9 |
| Kickboxer | 64.6 | 82.9 | (50) | 52.4 | 73.2 |
| Wrestler | 58.2 | 54.1 | 47.6 | (50) | 81.1 |
| BJJ | 31.2 | 29.1 | 26.8 | 18.9 | (50) |


exits+:

| fighter | overall | v Boxer | v Kickboxer | v Wrestler | v BJJ |
|---|---:|---:|---:|---:|---:|
| Boxer | 56.6 | (50) | 12.4 | 66.8 | 97.1 |
| Kickboxer | 78.2 | 87.6 | (50) | 76.5 | 98.6 |
| Wrestler | 50.6 | 33.2 | 23.5 | (50) | 95.8 |
| BJJ | 14.6 | 2.9 | 1.4 | 4.2 | (50) |


Striking-first decks (Boxer, Kickboxer) win 55.3% literal / 67.4% exits+; grappling-first decks (Wrestler, BJJ) 44.7% / 32.6%.
The BJJ deck cannot reach any of its own submissions (H7) and loses to everyone.

## Finishes, rounds, first activator

| ruleset | KO | TKO body | TKO legs | submission | decision | draw | finish rate | finishes R1 / R2 / R3 | first activator |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|
| literal | 0.0 | 0.0 | 0.0 | 0.0 | 84.5 | 15.5 | 0.0 (1 bout in 6,400) | - | 62.6 |
| exits | 1.4 | 0.0 | 0.0 | 0.0 | 87.5 | 11.0 | 1.4 | 7.7 / 28.6 / 63.7 | 54.9 |
| exits+ | 1.7 | 0.0 | 0.0 | 0.0 | 86.3 | 12.0 | 1.7 | 6.5 / 29.9 / 63.6 | 53.0 |

Finishing activations (exits+): R3.3 14%, R3.1 13%, R3.7 11%, R3.2 10% of the few finishes. Literal first-activator 62.6% (Kickboxer
first 79.0%, Wrestler first 74.5%): the first to land a knockdown or a takedown freezes the bout - e.g. the Kickboxer opens with a
5-damage head kick (Spinning Kick signature) -> knockdown -> the fight goes to the mat where neither striker has a card -> frozen
to the final bell (H3). Draws are high because most rounds score 0-0 or equal (10-10 rounds).

## Turns, stamina, fatigue (the feedback loops)

| ruleset | turns with no card played | turns that start on the mat | knockdowns / bout | takedowns / bout | stamina at round ends (R1, R2, R3, of 10) | fatigue at round ends | fatigue-6 share | spiral share of finishes |
|---|---:|---:|---:|---:|---|---|---:|---:|
| literal | 82.4% | 58.6% | 0.24 | 0.77 | 9.57, 9.74, 9.79 | 0.00 | 0% | - (no finishes) |
| exits | 64.7% | 27.0% | 0.50 | 1.50 | 9.38, 9.35, 9.32 | 0.00 | 0% | 33% |
| exits+ | 59.3% | 22.5% | 0.56 | 1.67 | 9.00, 9.06, 9.01 | 0.00 | 0% | 33% |

Idle-turn probe (exits+, 200 LOOKAHEAD bouts, 4,771 turns): 2,819 ended with no card played; in only 99 of them (2%) was any
attack, takedown or ground card legal. The idleness is the content (situational cards, 1 draw a turn, ranges / positions the deck
cannot leave), not the bot. Stamina never binds (9-10 of 10 at every round end), so the fatigue loop never starts (0 bouts reach
fatigue 6; the cap is never tested) and the recovery numbers do not matter (arm REC1 moves nothing). Momentum is inert: no card in
the pool spends it (H8). The damage spiral (RATTLED / WINDED / LIMPING -> finish within 2 turns) is 1 in 3 of the rare finishes.

## Reactions - does the ONE token matter?

| ruleset | reactable attacks / bout | defender had an answer AND the token | answer but token already spent | no legal answer in hand |
|---|---:|---:|---:|---:|
| literal | 5.4 | 42.0% | **0.9%** | 57.1% |
| exits+ | 11.6 | 45.4% | **1.1%** | 53.5% |

(probe_token.mjs, 400 LOOKAHEAD bouts each). Reactions actually played per bout: 0.66 literal / 1.87 exits+. What they were
spent on (exits+): high_guard 54.9%, slip 20.1%, sprawl 10.0%, parry 6.2%, hip_escape 5.3%, check_kick 3.5%; against jab 34.8%,
cross 20.9%, single_leg 10.0%, dirty_boxing 7.2%. AP the attacker still had when the token was spent: 2 AP 44.7%, 1 AP 32.6%, 0 AP
22.7%. Feints: bots never discard a reaction to a feint (feint answers 0%). Two tokens instead of one (arm TOK2) changes nothing
(0.677 v 0.676 reactions a bout). The fixed-plan grid says the same: the reaction rule "spend it on the first attack you can
answer" is the best rule (exits+ average 34.9% v NEVER 26.6%, BIG 30.2%, BLOCK 33.0%) - saving the token is not a real decision.
Blocks are never contested, so High Guard (3 + Defense) erases a jab or cross outright; body kicks (Teep, Spinning Back Kick) have
no answer anywhere in the pool (H13).

## Cards played and damage by zone (exits+)

No card is above 70% of its deck's plays (largest: Jab 35.5% of the BJJ deck's plays). Top plays - Boxer: jab 17.6, body_jab 8.8,
cross 8.6, low_kick 8.6, reset_distance 8.6; Kickboxer: jab 17.2, body_jab 8.5, cross 8.5, low_kick 8.4, single_leg 8.2; Wrestler:
jab 22.9, cross 11.1, sig_chain_shot 10.9, recover_breath 10.7, single_leg 10.4; BJJ: jab 35.5, cross 17.5, single_leg 16.8,
recover_breath 14.2. Damage dealt per bout (head / body / legs): Boxer 5.5 / 8.7 / 2.2, Kickboxer 10.5 / 4.3 / 2.4, Wrestler
4.4 / 0.9 / 0.0, BJJ 2.5 / 0.3 / 0.0 - against 18 / 20 / 16 health. Literal is lower still (Kickboxer 4.4 / 1.4 / 0.9).

## Best fixed plans (n=400, fresh seeds; plan with that deck v LOOKAHEAD across all 4 opponent decks)

Literal (LOOKAHEAD and GREEDY rows = the bot with the same deck, same opponents):

```
LOOKAHEAD              Boxer 44.0  Kickboxer 67.1  Wrestler 59.6  BJJ 30.3  max 67.1
HEAD/BLOCK/rec4        Boxer 41.0  Kickboxer 60.1  Wrestler 9.5  BJJ 7.9  max 60.1
FEINT/FIRST/rec4       Boxer 45.9  Kickboxer 59.5  Wrestler 16.3  BJJ 13.1  max 59.5
GREEDY                 Boxer 41.1  Kickboxer 59.4  Wrestler 50.0  BJJ 29.9  max 59.4
TD/BLOCK/rec0          Boxer 42.0  Kickboxer 58.5  Wrestler 51.7  BJJ 24.3  max 58.5
SETUP/FIRST/rec4       Boxer 40.4  Kickboxer 57.9  Wrestler 14.1  BJJ 11.3  max 57.9
SETUP/NEVER/rec4       Boxer 37.0  Kickboxer 57.9  Wrestler 6.3  BJJ 4.8  max 57.9
HEAD/FIRST/rec4        Boxer 43.9  Kickboxer 57.6  Wrestler 16.4  BJJ 14.4  max 57.6
TD/FIRST/rec4          Boxer 41.8  Kickboxer 55.4  Wrestler 55.3  BJJ 26.1  max 55.4
BODY/BLOCK/rec0        Boxer 43.0  Kickboxer 53.8  Wrestler 13.4  BJJ 10.8  max 53.8
```

exits+:

```
LOOKAHEAD              Boxer 52.3  Kickboxer 77.0  Wrestler 48.5  BJJ 15.4  max 77.0
SUB/FIRST/rec4         Boxer 49.9  Kickboxer 73.9  Wrestler 46.3  BJJ 13.5  max 73.9
TD/BLOCK/rec0          Boxer 44.0  Kickboxer 71.3  Wrestler 43.0  BJJ 9.8  max 71.3
GREEDY                 Boxer 44.8  Kickboxer 71.1  Wrestler 44.3  BJJ 11.5  max 71.1
TD/FIRST/rec4          Boxer 50.1  Kickboxer 70.4  Wrestler 47.6  BJJ 16.4  max 70.4
LEGS/BIG/rec4          Boxer 38.3  Kickboxer 65.1  Wrestler 11.3  BJJ 8.3  max 65.1
COMBO/FIRST/rec4       Boxer 48.9  Kickboxer 64.8  Wrestler 14.2  BJJ 12.9  max 64.8
SUB/BIG/rec4           Boxer 40.0  Kickboxer 64.0  Wrestler 42.5  BJJ 11.3  max 64.0
```

Plan names: offence / reaction rule / recover when stamina below N. HEAD/BODY/LEGS/MAX = highest-damage strike to that zone;
TD = takedown on sight, then advance or ground strikes; SUB = submission > advance > takedown; COMBO = cheap strikes then a
finisher; FEINT / SETUP = that card first, then MAX; PASSIVE = never attack. Reaction rules: NEVER, FIRST (first legal answer),
BIG (only 4+ damage or a takedown / ground / submission), BLOCK (blocks only). The 52-plan screens are in
`docs/mmacore1/grid_literal.txt` and `grid_exitsplus.txt`. Offence averages (exits+): TD 41.9, SUB 41.4, LEGS 33.0, SETUP 32.8 ...
PASSIVE 0.1 - "take him down and lie there" is the strongest simple idea (H3, H7).

## Tuning arms (one number each, the levers the spec names)

| ruleset | arm | bars passed | fighter spread (max-min) | best fixed plan (worst deck) | finish | draws | first activator | LOOKAHEAD v GREEDY | striking / grappling |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| literal | BASE | 2/9 | 34.3 | 61.5 | 0.1 | 16.3 | 62.0 | 52.8 | 55.7 / 44.3 |
| literal | A3 | 1/9 | 36.6 | 63.5 | 0.0 | 13.9 | 62.7 | 52.2 | 56.5 / 43.5 |
| literal | H22 | 1/9 | 34.1 | 60.5 | 0.0 | 16.1 | 61.9 | 53.0 | 55.6 / 44.4 |
| literal | REC1 | 2/9 | 34.3 | 61.5 | 0.1 | 16.3 | 62.0 | 52.7 | 55.7 / 44.3 |
| literal | TOK2 | 2/9 | 34.4 | 62.0 | 0.1 | 16.3 | 62.0 | 52.8 | 55.7 / 44.3 |
| literal | JTD4 | 2/9 | 32.4 | 61.0 | 0.1 | 15.4 | 61.0 | 52.3 | 53.9 / 46.1 |
| literal | MOM2 | 2/9 | 34.4 | 61.5 | 0.1 | 16.5 | 62.0 | 52.8 | 55.8 / 44.2 |
| exitsplus | BASE | 1/9 | 63.5 | 74.5 | 1.9 | 11.3 | 53.1 | 58.4 | 67.9 / 32.1 |
| exitsplus | A3 | 2/9 | 61.2 | 78.0 | 1.1 | 12.7 | 52.8 | 53.9 | 67.3 / 32.7 |
| exitsplus | H22 | 0/9 | 63.0 | 75.0 | 0.0 | 11.4 | 53.3 | 58.9 | 67.6 / 32.4 |
| exitsplus | REC1 | 2/9 | 63.6 | 74.5 | 1.9 | 11.4 | 53.0 | 58.4 | 67.9 / 32.1 |
| exitsplus | TOK2 | 1/9 | 63.6 | 74.5 | 1.9 | 11.1 | 53.1 | 58.4 | 67.9 / 32.1 |
| exitsplus | JTD4 | 2/9 | 62.4 | 72.0 | 2.0 | 11.2 | 52.6 | 57.8 | 65.6 / 34.4 |
| exitsplus | MOM2 | 1/9 | 63.8 | 73.5 | 1.9 | 11.4 | 53.1 | 58.8 | 68.1 / 31.9 |

A3 = 3 activations a round (spec 4.1), H22 = Head 22, REC1 = +1 stamina recovery, TOK2 = 2 reaction tokens for the defender,
JTD4 = takedown weight 4 for all three judges, MOM2 = momentum gain 2. **No arm moves a failing bar into its band.** JTD4 nudges
grappling decks up 1.8-2.3 points and the fixed-plan worst deck down 0.5-2.5; A3 shortens bouts and lowers the skill premium;
H22 removes the few KOs (exits+ finish 1.9 -> 0.0); REC1, TOK2 and MOM2 change nothing because stamina, the second token and
momentum never bind. The levers are numbers; the failures are content.

## Spec holes (contradictions and missing rules, and the reading chosen)

- **H1** The four fighter passives use effect type ADD_TEMP_COST_MODIFIER, which the effect catalog does not list. Implemented
  natively as passive rules (not rejected, since passives are fighter data, not cards).
- **H2** check_kick's counter payload (DEAL_DAMAGE) lacks the catalog's required attack_accuracy. Loaded with a warning; it is
  unreactable so it does not matter.
- **H3 No exit from the mat for strikers.** A knockdown takes a standing fight to OPEN_GUARD (10.3), a takedown likewise, but
  the Boxer and Kickboxer decks hold no ground card at all (no stand-up, no escape, no ground strike), and the round break does
  not reset position (5.5 lists what it keeps, not position). Read literally: the fight freezes on the mat to the final bell.
  Contradicts 8.5 ("every fighter has at least one legal route"). Repaired in arm exits.
- **H4 No way back from LONG.** Teep and Reset Distance push the fight to LONG; only the Kickboxer deck has Step In. At LONG
  the Boxer, Wrestler and BJJ decks have no legal attack and no way to close. Repaired only in the diagnostic exits+.
- **H5** Clinch and ranges: cards with valid_ranges are not barred from the clinch in the data. Read: the clinch is a standing
  state at CLOSE, so jab / cross / single-leg are legal there and Reset Distance leaves the clinch for free - which makes Break
  the Clinch (a contested card) strictly worse than Reset Distance.
- **H6** guard_pass has no top-only flag in the data (14.2 says TOP); Armbar's "BOTTOM in CLOSED_GUARD or TOP in MOUNT" is only
  in the table text. Read: a GROUND_CONTROL card without BOTTOM_ONLY is a top card; submissions from guards are bottom cards,
  from side control / mount / back top cards.
- **H7 The starter decks cannot walk the position graph.** Wrestler: takedown -> Guard Pass -> HALF_GUARD, then no Half-Guard
  Pass, so Ground and Pound (side control / mount) and Advance to Mount are dead cards. BJJ: no Close Guard, so Triangle and the
  signature Guard Trap's best use never happen; Armbar needs mount, Rear Naked Choke needs the back - both unreachable. Result:
  0 submissions in all 176,000 bouts of this run.
- **H8** Momentum does nothing: no card in the 50 has a momentum_cost. The Boxer's passive (gain momentum) is inert.
- **H9** Hip Escape prints no full-success amount. Read from T009: a full escape cancels the attempt and lowers the threat by 2;
  partial = the attempt lands, then -1.
- **H10** T020 has fighter_a play Circle Out while fighter_b is pinned; Circle Out's data requires the player to be the pinned
  one (and 8.5 says the same). The scenario and the data disagree; the check fails on purpose.
- **H11** The cage edge is inert: no card in the pool sets PUSH_TO_CAGE, so nobody is ever pinned and Circle Out is never legal.
- **H12** LIMPING's "+1 stamina for requires_explosive_footwork movement" applies to no card (no card has the flag).
- **H13** Body kicks (Teep, Spinning Back Kick) have no reaction anywhere in the pool (High Guard = head; Slip / Parry = punches;
  Check Kick = legs).
- **H14** High Guard prints a partial_value, but blocks are never contested (9.3), so it is never used.
- **H15** Feint answer: the defender spends the token and discards a reaction card without paying its stamina (it does not
  resolve). EXPOSED from the feint lasts to the end of the next activation that starts after it - i.e. only the feinting turn.
- **H16** Underhook's partial result (attacker's clinch control -1) does nothing against a clinch entry, because the entrant
  never controls a new clinch (8.2).
- **H17** Not stated, chosen: a submission threat clears on any position change or stand-up; a takedown from the clinch is legal
  with single / double leg; Sprawl's partial result lets the takedown through and adds 1 fatigue to the shooter (5.7 partial =
  only the partial effect).
- **H18** Contest when the defender does not react: the action always succeeds (9.4) - so Focus, Range Trap and the accuracy
  numbers only matter against Slip / Parry, the few opposed reactions.

## Files

- Engine: `content.mjs` (loader, rejects unknown effect types, deck validation), `state.mjs`, `rules.mjs` (legality,
  activation, round break), `effects.mjs` (card play 9.1, strikes, reactions, contests, positions, submissions), `judges.mjs`,
  `match.mjs` (driver, command recording / replay), `bots.mjs`, `plans.mjs` (the 52 fixed plans), `stats.mjs`, `run.mjs`,
  `report.mjs`, `bars.mjs`, `check.mjs`, probes `probe_idle.mjs`, `probe_token.mjs`.
- Run: `node proto/mmaduel/engine/run.mjs pairs|grid|top|premium|trial --rules literal|exits|exitsplus [--n N]`; arms with env
  `MMA_ARM='{"tokens":2}'`. Raw rows (150 MB, one JSON row per bout) are outside the repo in
  `E:\FightCamp\wt_tmp\MMACORE1\rows\` (set `MMA_ROWS` to write there); every row is reproducible from its seed. The summaries the
  tables above come from are in `docs/mmacore1/*.txt`, the one-rep trial (one bout per bot pairing, full event log, read before
  any n=200 row) in `docs/mmacore1/trial_one_rep.txt`.

## Notes from the run

- Decided without asking: the verdict is on the literal rules; two extra rulesets were added because the literal fight freezes
  and would hide everything else. exits+ is a diagnostic I made up, labelled as such, never a proposal.
- The PC watchdog read RED (memory 94-96%, the owner's game open) when the first two batches started; they were short node jobs
  (under 3 minutes) but should have waited. Every later batch waited for GREEN / AMBER and ran one node process at a time.

MMACORE1 DONE
