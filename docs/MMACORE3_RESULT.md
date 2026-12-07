# MMACORE3 result - the MMA Duel v1.2 content repair on our engine: its 11 machine gates, the 18 holes, the same bouts (S606)

Worker: MMACORE3 console worker, branch `mmacore3` (worktree E:/FightCamp/wt/mmacore1), 7 Dec 2026. Engine: `proto/mmaduel/engine/v12/`
(plain ES modules, node only, no file over 290 lines) beside MMACORE2's `v11/` and MMACORE1's v1.0 engine, both untouched (check.mjs
33/34 and check_v11.mjs 35/35 as before). Kit folders read only. The six global numbers of patch section 0 are v11's, unchanged.

**Population.** The same four fighters (section 11 stats, no passives) with the v1.2 starter decks (22-24 cards; listed under Content
I defined), the same bots as MMACORE2 (LOOKAHEAD 1-ply over every legal plan, GREEDY, RANDOM, the fixed-plan grid, ORACLE / NOREACT
controls) plus REACTIVE (patch 9 policy 3), and the same seeds: pairs 16 ordered pairings x n=1000 x 2 seed sets = 32,000 bouts;
Read / skill rows 16 x n=100 a bot pair; fixed-plan grid 85 plans x 4 decks x n=100, then the 14 best + LOOKAHEAD + GREEDY at n=400 a
deck on fresh seeds; the four policies 16 x n=50 each v LOOKAHEAD; arms 16 x n=500 + Read rows 16 x n=50. About 249,000 bouts in all.

**Rulesets.** `v10` = MMACORE1's literal rows, `v11` = MMACORE2's as-written rows (both re-read, not re-run). `v12` = v11 + every
rule of the patch sections 1-9 (exact positions, basic actions, the reaction matrix, contested blocks, finish routes, LIMPING,
CAGE_PRESSURE, momentum spenders, the anti-stall / anti-farm rule, bot information parity), every reading listed under Patch holes.
The arms (NARROW, D2HP, SUBFIX and their pairs) are run on v12 after its content gates passed (patch section 0).

RESULT: validate_v12.mjs -> 11/11 (v12; v11 1/11, v10 1/11)
RESULT: check_v12.mjs -> MMACORE3 CHECK: 33/33
RESULT: v12 release gates -> 2/10 (v11 1/10, v10 0/9); best arm v12 + ALL3_SPEC 7/10

## The verdict for the owner

**As a content contract, yes: v1.2 holds. All 11 of its machine checks pass (the old v1.0 and v1.1 content fail 10 of 11). Nobody
can get stuck any more: every fighter always has a legal move, a way up off the mat and a way back in from long range. The ground has
real positions you climb one at a time, the BJJ can reach every submission in his deck, and each of the 18 holes we found in v1.0 now
has a rule and a passing test. But as a fight, no, not as written: on the same bouts it passes 2 of 10 release gates (v1.1: 1).
Almost nothing ends early (finishes 0.5%), one bout in four is a draw, there are 8 submissions in 32,000 bouts, and the hidden ? strip
still pays almost nothing (a Read is worth 1.9 points, and a bot that secretly sees every card wins only 54%). The reason is new: the
always-available Basic Cover now takes 82% of all reactions. The defender answers with the same weak block whatever the card, so
knowing the card still rarely changes the answer. Balance did improve: BJJ 25 -> 38%, strikers v grapplers 58 -> 48 (inside the
band for the first time). The new cage, momentum and limping systems are live but tiny in play (momentum spent 0.06 a bout, cage
pressure 3 never reached, LIMPING in 1 bout in 100).**

**The three changes that matter most, each measured as an arm on v12. All three together pass 7 of the 10 release gates:**

1. **Narrow answers, and a Read that pays only when you answer it with the right card (NARROW + payoff for specialist cards only).**
   Each defence card answers one family on one target. A Read followed by a fitting specialist card is a sure block that hits back 2.
   The payoff must NOT apply to Basic Cover: with it (ALL3), the dumb rule "always Read the first attack and answer it" beats the
   thinking bot by 12-15 points (69%). That is the same flaw that broke our card fight. With no payoff at all (ALL3_NOSTAKE), no fixed
   plan comes near (14-20 points below thinking), but the Read pays nothing (+1.9). With the payoff for specialist cards only
   (ALL3_SPEC), the Read pays +5.8 (bar 5), every fixed plan stays below the thinking bot (the best is 44%), and LOOKAHEAD v GREEDY is
   70% (bar 65). The oracle ceiling is still 57% (bar 65). A Read is worth something now, but not yet a lot.
2. **Two draws a turn and two-thirds health (D2HP).** Finishes 0.5 -> 43%, round 3 reached 82%, decisions 45%. Together with the other
   two: finishes 48%, round 3 78%, decisions 41%, all three inside the spec's bands. The cost: the Boxer climbs to 58-64% and beats the
   BJJ 68-82%. Health is one of the six frozen numbers, so this one is your call (section 0 allows one number at a time now that the
   content gates pass).
3. **Let the ground finish (SUBFIX).** No referee stand-up while the bottom man is making progress, and a submission finishes at 3.
   Submissions 0.03 -> 2.8% alone and 5% with the other two. BJJ 38 -> 41%. With D2HP the worst pairing side drops 82 -> 67%.

Still failing with all three (ALL3_SPEC): draws 10.5% (bar 2: judges score most rounds level, and the judge weights are frozen),
strikers 59% v grapplers (bar 47-53) and Boxer v BJJ 68% (bar 60).

## The 11 machine gates (patch section 10), v10 / v11 / v12

`node proto/mmaduel/engine/validate_v12.mjs` (full output `docs/mmacore3/validate.txt`, cases in `validate.json`). Each gate
asks the engine's own legality and resolution functions (`v12/vmodel.mjs`, `v12/vmodel_v10.mjs`), never a copy of the rules. The
control reads worse: v10 and v11 fail 10 of 11. The arms do not change a gate (ALL3: 11/11, `validate_ALL3.txt`).

| gate (patch 10) | v10 | v11 | v12 | v12 detail |
|---|---|---|---|---|
| Soft-lock | FAIL (29: Boxer at STANDING MID; Boxer at STANDING LONG; ...) | FAIL (41: Boxer at STANDING MID; Boxer at OVER_DOWNED; ...) | PASS | 145 reachable states; with no legal attack / move / position card in the whole deck either (Recover Breath and setups do not count): none; at 0 stamina no basic action at: STANDING MID, OVER_DOWNED, KNOCKED_DOWN, OPEN_GUARD_TOP, OPEN_GUARD_BOTTOM, CLOSED_GUARD_TOP, CLOSED_GUARD_BOTTOM, STANDING CLOSE, HALF_GUARD_BOTTOM, HALF_GUARD_TOP, SIDE_CONTROL_BOTTOM, SIDE_CONTROL_TOP, MOUNT_BOTTOM, MOUNT_TOP, BACK_CONTROL_BOTTO |
| Starter range coverage | FAIL (4: Boxer: no Step In fallback at LONG; Kickboxer: no Step In fallback at LONG; ...) | FAIL (4: Boxer: no Step In fallback at LONG; Kickboxer: no Step In fallback at LONG; ...) | PASS | Boxer attacks 10, LONG actions 6, anti-entry 2, range cards 4; Kickboxer attacks 9, LONG actions 6, anti-entry 2, range cards 3; Wrestler attacks 8, LONG actions 3, anti-entry 1, range cards 3; BJJ attacks 6, LONG actions 2, anti-entry 1, range cards 2 |
| Ground escape | FAIL (17: Boxer at OPEN_GUARD_BOTTOM; Boxer at CLOSED_GUARD_BOTTOM; ...) | FAIL (12: Boxer at OPEN_GUARD_BOTTOM; Boxer at CLOSED_GUARD_BOTTOM; ...) | PASS |  |
| Ground offense | FAIL (18: Boxer at OPEN_GUARD_TOP; Boxer at CLOSED_GUARD_TOP; ...) | FAIL (17: Boxer at OPEN_GUARD_TOP; Boxer at CLOSED_GUARD_TOP; ...) | PASS | a disengage also legal at: Wrestler BACK_CONTROL |
| Position reachability | FAIL (3: BJJ sig_triangle; BJJ armbar; ...) | PASS | PASS | reached: BJJ armbar@CLOSED_GUARD_BOTTOM, BJJ armbar@MOUNT_TOP, BJJ triangle_choke@CLOSED_GUARD_BOTTOM, BJJ rear_naked_choke@BACK_CONTROL_TOP |
| Finish reachability | FAIL (2: Wrestler: strikes from side control / mount top: none; BJJ: submissions legal somewhere reachable: none) | FAIL (1: Wrestler: strikes from side control / mount top: none) | PASS | Boxer head 3 / body 4 / setup 3; Kickboxer legs 1 / body kicks 3; Wrestler strikes from side control / mount top: ground_pound,ground_strike_basic; BJJ submissions legal somewhere reachable: armbar,triangle_choke,rear_naked_choke |
| Reaction coverage | FAIL (65: Boxer v STRIKE:HEAD@HEAD STANDING MID; Boxer v STRIKE:BODY@BODY STANDING MID; ...) | FAIL (83: Boxer v PUNCH:HEAD@HEAD STANDING MID; Boxer v PUNCH:BODY@BODY STANDING MID; ...) | PASS | 4802 attack cases; unanswered by a universal response 0 kinds; unanswered by the defender's own reaction cards 50 kinds (POSITION_ADVANCE 26, PUSH 4, GROUND_STRIKE@HEAD 6, ARM_SUB 5, NECK_SUB 5, CLINCH_ENTRY 4) |
| Block contest | FAIL (62: high_guard v jab@HEAD (Boxer v Boxer); high_guard v cross@HEAD (Boxer v Boxer); ...) | FAIL (2: high_guard v cross@HEAD (BJJ v Wrestler); high_guard v cross@HEAD (BJJ v BJJ)) | PASS | highest chance a reaction alone cancels an attack: high_guard 90, slip 80, sprawl 90, parry 80, body_shell 90, underhook_frame 80, check_kick 90, step_out 90, basic_cover 70, ground_cover 90, arm_defence 60, chin_tuck 50, hip_escape_reaction 70 |
| Inert systems | FAIL (2: Momentum (producer: gain on 3+ damage / passives, feint; consumer: none); Cage edge (PUSH_TO_CAGE) (producer: none; consumer: none)) | FAIL (2: Momentum (producer: baited feint + referee stand-up; consumer: none); CAGE_PRESSURE (producer: none; consumer: none)) | PASS | Momentum live; CAGE_PRESSURE live; LIMPING live; RATTLED live; WINDED live; EXPOSED live; OFF_BALANCE live; GASSED (fatigue) live; effect handlers live; teep -> CAGE_PRESSURE live; cage_cut -> CAGE_PRESSURE live; low_kick -> LIMPING live |
| Stall exploit | FAIL (2: passive top at SIDE_CONTROL: never stood up (no referee rule); passive top scores 2 dominant-control points in 2 activations) | FAIL (1: the same edge OPEN_GUARD_TOP -> HALF_GUARD_TOP scored twice in one ground sequence (2 advance points)) | PASS | passive top stood up after his activation 2; edge farm: pass 1, bottom recovers to OPEN_GUARD_TOP, re-pass total 1; takedown -> stand away -> takedown scores 2 takedowns (2 judge points each; each is contested) |
| Bot fairness | PASS | FAIL (3: LOOKAHEAD commit changed when only hidden information changed; LOOKAHEAD commit changed when only hidden information changed; ...) | PASS | LOOKAHEAD 75/75 decisions unchanged; GREEDY 75/75 decisions unchanged; REACTIVE 75/75 decisions unchanged; FIXED 75/75 decisions unchanged; FIXED_READ 75/75 decisions unchanged |
| **passed** | **1/11** | **1/11** | **11/11** | |

How each gate is asked: (1) BFS over every reachable (range, position, knockdown, CAGE_PRESSURE, LIMPING) state of all 16 pairings,
each deck card and basic action resolved on its success and fail projection plus the knockdown / LIMPING / referee / round-break
edges; a state fails if a fighter has no legal basic action with an empty hand. (2) Step In from LONG with an empty hand; 2+
standing attacks at MID / CLOSE. (3)/(4) each starter in each of the six BOTTOM / TOP nodes. (5) each submission source position,
reached by the starter's own actions alone. (6) the patch-6 route per starter. (7) every attack (fighter, family, target, range,
position) in every reachable state against the defender's universal answers, and apart against his own cards. (8) every reaction x
every attack it answers x every stat line x 14 places: the chance the reaction alone cancels it. (9) producer + consumer for each
resource / status / effect handler, and a resolver probe for each card that shows a status. (10) a passive top man, an edge re-taken,
the takedown loop. (11) 75 decisions per bot (25 commits, 25 Reads, 25 reactions) re-asked with only hidden information changed (the
opponent's hand / deck, the own draw order, the RNG, the unrevealed plan cards); a peeking mutant is caught (check P8).

## The 18 holes of MMACORE1 (patch section 12)

| hole (MMACORE1) | chosen interpretation | code / data location | failing example (before) | corrected rule (v12) | regression test |
|---|---|---|---|---|---|
| H1 passives use ADD_TEMP_COST_MODIFIER, not in the catalog | v1.1 has no fighter passives; every effect_id must be a handler the engine has | `v12/content.mjs` checkCard / EFFECTS | v1.0 loaded 4 passives with an uncatalogued effect type | an unknown effect_id is rejected at load; no passive field | check_v12 H1 |
| H2 Check Kick's counter payload has no attack_accuracy | the counter is a fixed number on the reaction, unreactable | `content_v12.json` check_kick.reaction.counter; `v12/resolve.mjs` strike() | v1.0 loaded it with a warning | a FULL Check Kick that lets no damage through deals 1 to the kicker's legs | H2 |
| H3 no exit from the mat for strikers | basic Technical Stand-Up (KNOCKED_DOWN + every _BOTTOM) and basic Hip Escape (every _BOTTOM) | `content_v12.json` technical_standup_basic, hip_escape_basic | v10 / v11: Boxer at OPEN_GUARD_BOTTOM has no legal card (validator gate 3 FAIL) | both basics, 1 AP / 1 stamina, contested | H3 + gate 3 |
| H4 no way back from LONG | basic Step In | step_in_basic | v10: Wrestler / BJJ at LONG have no legal card | Step In 1 AP / 0 stamina, LONG -> MID | H4 + gate 2 |
| H5 Reset Distance leaves the clinch for free (Break the Clinch worse) | the clinch is CLOSE; leaving it is a contested break; Reset Distance is standing only | reset_distance.source_positions = [STANDING]; step_back.clinch_break | v11: Reset Distance from the clinch, uncontested | Step Back from the clinch = control 1 + Wrestling + pmod(Speed) v Wrestling + pmod(Defense) | H5 |
| H6 guard_pass has no top flag; Armbar BY_POS only in text | exact source_positions on every card | guard_pass [OPEN_GUARD_TOP, CLOSED_GUARD_TOP]; armbar [CLOSED_GUARD_BOTTOM, MOUNT_TOP] | v10 inferred the side from tags | legality = the fighter-relative position is in source_positions | H6 |
| H7 the starter decks cannot walk the graph | Wrestler: Half-Guard Pass, Mount Advance, 2nd Ground Pound, Stand Away; BJJ: 2 Pull Guard, Close Guard, Scissor Sweep, Take the Back, Rear Naked Choke | `content_v12.json` decks.v12 | v11: Wrestler never reaches side control / mount (gate 6 FAIL); v10 BJJ reaches no submission (gate 5 FAIL) | every submission source and the ground-and-pound nodes reachable by their own starter | H7 + gates 5, 6 |
| H8 momentum does nothing | Pressure Burst (+2 hit score) and Chain Drive (+2 control) spend 1 | pressure_burst, chain_drive; `v12/resolve.mjs` special() | v11: no card spends momentum (gate 9 FAIL) | 0 AP, one slot, once an activation | H8, P5 |
| H9 Hip Escape prints no full-success amount | FULL cancels an advance; against a submission it takes 1 progress off | `v12/resolve.mjs` control() | v1.0 card text | as stated | H9 |
| H10 T020: Circle Out played by the presser | the cage escape belongs to the fighter under pressure | pivot_out.requires_status = [CAGE_PRESSURE] on himself | check.mjs T020 fails (kit data v the scenario) | Pivot Out legal only for the pressured fighter | H10 |
| H11 the cage edge is inert | CAGE_PRESSURE 0-3 on the fighter at the cage: a landed, unblocked Teep or a Cage Cut +1; at 3 no retreat; Pivot Out clears; reset on the ground, a knockdown, the round break | `v12/state.mjs` addCage; `v12/odds.mjs` placeOK | v10 / v11: no producer (gate 9 FAIL) | as stated | H11 |
| H12 LIMPING's +1 stamina flag is on no card | LIMPING at legs <= half: every retreat costs +1 stamina, evasions -1; low kicks are the route | `v12/odds.mjs` staCost / reactionScore; `v12/state.mjs` limping | v1.0: the footwork flag on no card | as stated, logged when set | H12 |
| H13 body kicks have no reaction | Body Shell, Step-Out (own family), Check Kick and High Guard weakly, Basic Cover | body_shell, step_out | v10 / v11: Teep / Spinning Back Kick unanswered by any deck card | answers per family (patch 4) | H13 + gate 7 |
| H14 High Guard's partial value never used | every reaction is contested; FAIL never below 10 | `v12/odds.mjs` contestOdds | v10: blocks uncontested (gate 8 FAIL); v11: FAIL 0 at FULL 80+, so High Guard cancels a 2-damage Cross for certain (gate 8 FAIL) | FULL 10-90, PARTIAL up to 20, FAIL >= 10 | H14 + gate 8 |
| H15 a feint answer is spent without stamina; EXPOSED duration | reactions cost 0 stamina anyway (one value); EXPOSED = +1 to the feinter's next strike this activation (v1.1 4.4) | `v12/resolve.mjs` FEINT | v1.0 text | as stated | H15 |
| H16 Underhook's partial does nothing against an entry | a PARTIAL against any control attack = -2 control (-12 points) | `v12/resolve.mjs` control() | v1.0: partial = clinch control -1, inert on entry | as stated | H16 |
| H17 not stated: sub threat on a position change; takedown from the clinch; Sprawl partial | sub progress clears on any position change or stand-up; Single Leg from STANDING or CLINCH, Double Leg STANDING only; Sprawl PARTIAL = -2 control and +1 fatigue to the shooter | content + `v12/resolve.mjs` | v1.0 silent | as stated | H17 |
| H18 an unreacted action always succeeds | v1.1 rolls every action (hit chance / control chance) | `v12/odds.mjs` hitChance / ctrlChance | v10: an unreacted Jab always lands | as stated | H18 |

Every test is in `proto/mmaduel/engine/check_v12.mjs` (H1-H18 and the patch-rule tests P1-P15); all 33 pass (`docs/mmacore3/check_v12.txt`).

## Release gates side by side

## Release gates side by side (v10 = MMACORE1 literal rows, v11 = MMACORE2 as written, v12 = this run; same seeds and bots)

| gate | v10 | v11 | v12 |
|---|---|---|---|
| Round 3 reached 60-80% | FAIL 100.0 | FAIL 99.8 | FAIL 99.9 |
| KO+TKO+SUB 45-60% | FAIL 0.0 | FAIL 0.9 | FAIL 0.5 |
| Decision 38-52% | FAIL 84.5 | FAIL 79.2 | FAIL 75.7 |
| Draws <= 2% | FAIL 15.5 | FAIL 19.9 | FAIL 23.8 |
| First-activator decisive share <= 53% | FAIL 65.0 | PASS 51.3 | PASS 50.1 |
| Striker-first v grappler-first 47-53% | FAIL strikers 60.6 | FAIL strikers 58.2 | PASS strikers 47.6 |
| No pairing side > 60% | FAIL Kickboxer v Boxer 82.9 | FAIL Wrestler v BJJ 87.6 | FAIL Wrestler v Boxer 75.0 |
| Fixed plan <= 60% (best plan, worst deck) | FAIL Boxer FEINT/FIRST/rec4 45.9; Kickboxer HEAD/BLOCK/rec4 60.1; Wrestler TD/FIRST/rec4 55.3; BJJ TD/FIRST/rec4 26.1 | FAIL Boxer HEAD/FIRST/rec4 40.0; Kickboxer HEAD/FIRST/rec4/READ 57.4; Wrestler TD/FIRST/rec4/READ 63.0; BJJ TD/BIG/rec4 26.5 | FAIL Boxer LEGS/FIRST/rec4/READ 40.6; Kickboxer MAX/FIRST/rec4/READ 46.8; Wrestler TD/FIRST/rec4/READ 62.5; BJJ TD/FIRST/rec4/READ 32.1 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | n/a n/a (no Reads in v1.0) | FAIL 49.6 (premium -0.4) | FAIL 51.9 (premium 1.9) |
| LOOKAHEAD v GREEDY >= 65% | FAIL 56.3 | FAIL 54.9 | FAIL 59.3 |
| Each fighter 45-55% | FAIL Boxer 46.0, Kickboxer 64.6, Wrestler 58.2, BJJ 31.2 | FAIL Boxer 45.0, Kickboxer 63.2, Wrestler 66.2, BJJ 25.5 | FAIL Boxer 43.9, Kickboxer 53.6, Wrestler 64.9, BJJ 37.6 |
| No fighter beats all three | FAIL Kickboxer | FAIL Wrestler | FAIL Wrestler |
| Finish rate 25-60% | FAIL 0.0 | FAIL 0.9 | FAIL 0.5 |
| Most finishes in rounds 2-3 | PASS 100.0% of finishes | PASS 97.5% of finishes | PASS 99.4% of finishes |
| First activator 47-53% (score) | FAIL 62.6 | PASS 51.0 | PASS 50.1 |

Release gates passed: v10 0/9, v11 1/10, v12 2/10


### Finishes and rounds

| ruleset | KO | TKO | SUB | decision | draw | finish | round 3 reached | finishes R1 / R2 / R3 | first activator: decisive share / score |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|
| v10 | 0.0 | 0.0 | 0.0 | 84.5 | 15.5 | 0.0 | 100.0 | 0.0 / 100.0 / 0.0 | 65.0 / 62.6 |
| v11 | 0.4 | 0.5 | 0.0 | 79.2 | 19.9 | 0.9 | 99.8 | 2.5 / 21.0 / 76.5 | 51.3 / 51.0 |
| v12 | 0.5 | 0.0 | 0.0 | 75.7 | 23.8 | 0.5 | 99.9 | 0.6 / 14.9 / 84.5 | 50.1 / 50.1 |

### Fighters v12 (LOOKAHEAD v LOOKAHEAD, 32000 bouts; score = wins + half the draws, row v column)

| fighter | overall | v Boxer | v Kickboxer | v Wrestler | v BJJ |
|---|---:|---:|---:|---:|---:|
| Boxer | 43.9 | (50) | 38.4 | 24.9 | 62.4 |
| Kickboxer | 53.6 | 61.6 | (50) | 35.3 | 67.6 |
| Wrestler | 64.9 | 75.0 | 64.7 | (50) | 69.7 |
| BJJ | 37.6 | 37.6 | 32.4 | 30.3 | (50) |

### Read premium, oracle ceiling and the skill rows (seats swapped every other bout; 16 pairings x n=100 a bot pair)

| row (first bot's score) | v10 | v11 | v12 |
|---|---:|---:|---:|
| LOOKAHEAD v LOOKAHEAD_NOREAD | - | 49.6 | 51.9 |
| LOOKAHEAD_ORACLE v LOOKAHEAD_NOREAD | - | 50.2 | 53.9 |
| LOOKAHEAD_ORACLE v LOOKAHEAD | - | 51.8 | 53.9 |
| LOOKAHEAD v LOOKAHEAD_NOREACT | - | 57.6 | 66.8 |
| LOOKAHEAD v GREEDY | 56.3 | 54.9 | 59.3 |
| GREEDY v RANDOM | 61.3 | 61.5 | 62.7 |
| LOOKAHEAD v RANDOM | 66.6 | 66.6 | 72.4 |
| LOOKAHEAD v ATTACK_NODEF | - | 60.7 | 72.7 |
| LOOKAHEAD v DEFEND | - | 92.9 | 93.8 |

## Arms (patch section 0: numbers only after the content gates - they passed, 11/11, before any arm ran)

### Arms on v12 (pairs n=500 x 16, LOOKAHEAD v LOOKAHEAD; Read rows n=50 x 16) beside v10 / v11 / v12

| ruleset / arm | Boxer / Kickboxer / Wrestler / BJJ | finish (KO / TKO / SUB) | round 3 | decision | draws | first-act. decisive | strikers v grapplers | max side | Read premium | oracle v NOREAD | L v GREEDY | gates of 9 |
|---|---|---|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|
| v10 | 46.0 / 64.6 / 58.2 / 31.2 | 0.0 (0.0 / 0.0 / 0.0) | 100.0 | 84.5 | 15.5 | 65.0 | 60.6 | Kickboxer v Boxer 82.9 | - | - | 56.3 | 0 |
| v11 | 45.0 / 63.2 / 66.2 / 25.5 | 0.9 (0.4 / 0.5 / 0.0) | 99.8 | 79.2 | 19.9 | 51.3 | 58.2 | Wrestler v BJJ 87.6 | -0.4 | 50.2 | 54.9 | 1 |
| v12 (as written) | 43.9 / 53.6 / 64.9 / 37.6 | 0.5 (0.5 / 0.0 / 0.0) | 99.9 | 75.7 | 23.8 | 50.1 | 47.6 | Wrestler v Boxer 75.0 | 1.9 | 53.9 | 59.3 | 2 |
| v12 + NARROW | 40.3 / 54.9 / 66.0 / 38.7 | 0.8 (0.7 / 0.0 / 0.1) | 99.8 | 75.6 | 23.6 | 50.8 | 45.3 | Wrestler v Boxer 77.3 | 7.4 | 72.3 | 64.7 | 2 |
| v12 + D2HP | 64.2 / 50.4 / 53.8 / 31.6 | 43.0 (32.1 / 10.7 / 0.2) | 82.3 | 45.0 | 12.0 | 51.9 | 64.6 | Boxer v BJJ 81.8 | 1.7 | 52.6 | 65.4 | 3 |
| v12 + SUBFIX | 43.0 / 51.9 / 63.9 / 41.2 | 3.4 (0.6 / 0.0 / 2.8) | 98.7 | 73.3 | 23.4 | 50.2 | 44.9 | Wrestler v Boxer 74.8 | 1.4 | 54.9 | 60.5 | 1 |
| v12 + NARROW_D2HP | 59.0 / 53.9 / 54.3 / 32.8 | 47.2 (36.6 / 10.4 / 0.2) | 79.4 | 41.9 | 11.0 | 51.4 | 62.9 | Boxer v BJJ 77.3 | 10.3 | 72.7 | 69.6 | 6 |
| v12 + NARROW_SUBFIX | 39.2 / 54.5 / 65.1 / 41.2 | 3.2 (0.8 / 0.1 / 2.4) | 98.7 | 74.2 | 22.6 | 50.8 | 43.7 | Wrestler v Boxer 77.8 | 7.6 | 72.3 | 64.8 | 2 |
| v12 + D2HP_SUBFIX | 57.7 / 47.9 / 52.9 / 41.5 | 44.9 (28.8 / 10.2 / 5.8) | 79.5 | 43.6 | 11.6 | 52.1 | 55.6 | Boxer v BJJ 66.6 | 1.7 | 53.3 | 64.8 | 3 |
| v12 + ALL3 | 56.0 / 50.7 / 52.7 / 40.6 | 49.5 (35.0 / 9.5 / 4.9) | 77.1 | 40.5 | 10.1 | 52.3 | 56.7 | Boxer v BJJ 66.3 | 9.1 | 74.1 | 70.9 | 6 |
| v12 + ALL3_NOSTAKE | 57.9 / 50.8 / 50.5 / 40.9 | 45.6 (27.2 / 12.8 / 5.5) | 79.4 | 43.1 | 11.4 | 52.0 | 58.7 | Boxer v BJJ 69.3 | 1.9 | 54.3 | 67.7 | 5 |
| v12 + ALL3_SPEC | 57.8 / 51.3 / 51.7 / 39.3 | 48.1 (31.4 / 11.6 / 5.1) | 78.1 | 41.3 | 10.5 | 51.9 | 59.1 | Boxer v BJJ 67.8 | 5.8 | 57.1 | 69.6 | 6 |

(oracle in an arm with a Read payoff = the oracle that also spends its Reads on the slot it answers, arm_oracle_* rows; gates of 9 = the release gates computable without a fixed-plan grid: round 3, finishes, decisions, draws, first activator, strikers v grapplers, max side, Read premium, L v GREEDY)

NARROW = each specialist reaction answers only its first family; Basic Cover stays universal; a Read followed by a fitting reaction is a
sure FULL that hits back 2 head (MMACORE2's READ2). D2HP = 2 draws a turn, health x 2/3 (12 / 13 / 11). SUBFIX = no referee stand-up
while the bottom man is making progress, submissions finish at 3. ALL3 = all three; ALL3_NOSTAKE = all three with no Read payoff;
ALL3_SPEC = all three with the Read payoff for a fitting specialist card only (never Basic Cover; check P15).

### Fixed plans on v12 + ALL3 (the 14 best v12 plans + LOOKAHEAD + GREEDY, n=200 a deck, v LOOKAHEAD)

```
MAX/FIRST/rec4/READ     Boxer 69.0  Kickboxer 63.5  Wrestler 56.3  BJJ 24.3  max 69.0
CLINCH/FIRST/rec4/READ  Boxer 66.8  Kickboxer 19.8  Wrestler 50.0  BJJ 23.5  max 66.8
SUB/FIRST/rec4/READ     Boxer 66.0  Kickboxer 46.5  Wrestler 55.3  BJJ 36.8  max 66.0
HEAD/FIRST/rec4/READ    Boxer 65.8  Kickboxer 65.5  Wrestler 59.8  BJJ 24.8  max 65.8
SETUP/FIRST/rec4/READ   Boxer 64.3  Kickboxer 64.5  Wrestler 62.0  BJJ 20.5  max 64.5
LEGS/FIRST/rec4/READ    Boxer 61.0  Kickboxer 35.8  Wrestler 23.8  BJJ 20.3  max 61.0
TD/FIRST/rec4/READ      Boxer 60.5  Kickboxer 44.8  Wrestler 59.8  BJJ 31.0  max 60.5
LOOKAHEAD               Boxer 54.5  Kickboxer 53.3  Wrestler 49.0  BJJ 41.3  max 54.5
TD/BIG/rec4/READ        Boxer 45.8  Kickboxer 27.8  Wrestler 43.0  BJJ 27.0  max 45.8
SUB/BIG/rec4/READ       Boxer 42.3  Kickboxer 28.2  Wrestler 42.3  BJJ 22.3  max 42.3
GREEDY                  Boxer 28.2  Kickboxer 32.3  Wrestler 38.5  BJJ 14.0  max 38.5
TD/FIRST/rec4           Boxer 24.3  Kickboxer 15.8  Wrestler 36.0  BJJ 19.8  max 36.0
HEAD/FIRST/rec4         Boxer 22.5  Kickboxer 20.0  Wrestler 35.0  BJJ 8.0  max 35.0
SUB/FIRST/rec4          Boxer 25.5  Kickboxer 15.8  Wrestler 32.0  BJJ 22.5  max 32.0
SUB/BIG/rec4            Boxer 17.3  Kickboxer 7.5  Wrestler 24.5  BJJ 14.0  max 24.5
TD/BIG/rec4             Boxer 16.3  Kickboxer 11.8  Wrestler 21.5  BJJ 12.8  max 21.5
```

Fixed plan <= 60%: FAIL; best plan minus LOOKAHEAD with the same deck: Boxer 14.5, Kickboxer 12.3, Wrestler 13.0, BJJ -4.5

### Fixed plans on v12 + ALL3_NOSTAKE (the 14 best v12 plans + LOOKAHEAD + GREEDY, n=200 a deck, v LOOKAHEAD)

```
LOOKAHEAD               Boxer 57.5  Kickboxer 54.0  Wrestler 55.5  BJJ 38.0  max 57.5
MAX/FIRST/rec4/READ     Boxer 40.5  Kickboxer 32.5  Wrestler 38.8  BJJ 8.5  max 40.5
LEGS/FIRST/rec4/READ    Boxer 40.0  Kickboxer 15.8  Wrestler 13.3  BJJ 6.5  max 40.0
TD/FIRST/rec4           Boxer 31.3  Kickboxer 17.8  Wrestler 39.5  BJJ 24.0  max 39.5
GREEDY                  Boxer 39.5  Kickboxer 32.0  Wrestler 39.5  BJJ 11.8  max 39.5
SUB/FIRST/rec4/READ     Boxer 39.0  Kickboxer 24.0  Wrestler 34.5  BJJ 22.0  max 39.0
TD/FIRST/rec4/READ      Boxer 25.5  Kickboxer 18.8  Wrestler 38.8  BJJ 19.0  max 38.8
CLINCH/FIRST/rec4/READ  Boxer 36.8  Kickboxer 7.5  Wrestler 32.5  BJJ 13.0  max 36.8
HEAD/FIRST/rec4         Boxer 36.8  Kickboxer 30.8  Wrestler 29.0  BJJ 11.3  max 36.8
SUB/FIRST/rec4          Boxer 35.8  Kickboxer 22.0  Wrestler 33.8  BJJ 22.8  max 35.8
HEAD/FIRST/rec4/READ    Boxer 34.8  Kickboxer 29.8  Wrestler 35.8  BJJ 14.2  max 35.8
SETUP/FIRST/rec4/READ   Boxer 34.8  Kickboxer 34.5  Wrestler 30.5  BJJ 9.8  max 34.8
TD/BIG/rec4/READ        Boxer 30.3  Kickboxer 17.5  Wrestler 28.7  BJJ 14.5  max 30.3
SUB/BIG/rec4            Boxer 22.3  Kickboxer 13.8  Wrestler 30.3  BJJ 16.5  max 30.3
SUB/BIG/rec4/READ       Boxer 28.7  Kickboxer 15.8  Wrestler 24.8  BJJ 21.3  max 28.7
TD/BIG/rec4             Boxer 27.8  Kickboxer 13.8  Wrestler 27.0  BJJ 13.8  max 27.8
```

Fixed plan <= 60%: PASS; best plan minus LOOKAHEAD with the same deck: Boxer -17.0, Kickboxer -19.5, Wrestler -16.0, BJJ -14.0

### Fixed plans on v12 + ALL3_SPEC (the 14 best v12 plans + LOOKAHEAD + GREEDY, n=200 a deck, v LOOKAHEAD)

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

Fixed plan <= 60%: PASS; best plan minus LOOKAHEAD with the same deck: Boxer -18.5, Kickboxer -17.5, Wrestler -1.5, BJJ -21.0


## The four policies of patch 9 (action quality)

### The four policies of patch 9 (each v LOOKAHEAD, seats swapped, 16 pairings x n=50; action quality of the policy's seat)

| policy | score v LOOKAHEAD | card legal at commit | pass / no attack legal / chose no attack / attack | reaction chances a bout (fit) | reactions a bout (Basic Cover) | Reads | ground progress / sweeps a bout | sub attempts / KDs a bout | AP used of 3 / fizzled AP a bout | stamina at start / momentum spent a bout |
|---|---:|---:|---|---|---|---:|---|---|---|---|
| HEAD/NEVER/rec4 | 24.8 | 70.9 | 2.9 / 35.9 / 15.0 / 46.0 | 7.8 (95.2) | 0.00 (0.00) | 0.00 | 0.52 / 0.00 | 0.00 / 0.08 | 2.14 / 1.63 | 7.5 / 0.02 |
| GREEDY | 40.8 | 48.4 | 18.6 / 28.7 / 0.2 / 52.4 | 5.9 (94.2) | 5.88 (3.50) | 0.00 | 0.63 / 0.00 | 0.00 / 0.11 | 1.73 / 1.31 | 7.8 / 0.05 |
| REACTIVE | 44.8 | 48.4 | 18.3 / 28.6 / 0.3 / 52.7 | 6.7 (94.7) | 4.95 (4.08) | 0.00 | 0.67 / 0.00 | 0.00 / 0.09 | 1.74 / 1.27 | 7.8 / 0.05 |
| LOOKAHEAD | 52.1 | 69.6 | 15.4 / 30.7 / 1.6 / 52.4 | 7.1 (95.0) | 5.34 (4.36) | 0.64 | 0.69 / 0.07 | 0.23 / 0.09 | 1.65 / 0.96 | 7.8 / 0.04 |

How to read it: the fixed dumb plan (head shots, never react) wins 25%; GREEDY 41, REACTIVE 45 (the blind tell/history defence is
worth 4 points over GREEDY), LOOKAHEAD 52 against itself. The thinking bot does choose differently, but mostly by WHEN: it reacts as
often (5.3 a bout, 4.4 of them Basic Cover), spends 0.64 Reads, wastes less (0.96 fizzled AP a bout v 1.3-1.6), makes the only
submission attempts (0.23 a bout) and sweeps (0.07). Every policy meets 95% of enemy attacks with a fitting answer available -
Basic Cover - which is why the reaction choice carries so little skill.

### Activations by class (patch 1.2), v12 LOOKAHEAD v LOOKAHEAD

| class | share |
|---|---:|
| forced_idle | 0.0 |
| voluntary_pass | 15.3 |
| no_attack | 30.2 |
| chose_no_attack | 1.5 |
| attack | 52.9 |
| (plan of basic actions only) | 29.2 |

no_attack = no attack was legal (on the bottom with no submission, at LONG with nothing that reaches); voluntary_pass = an empty plan
with legal actions; forced_idle = no legal card and no legal basic action (0.0%: only at 0 stamina, Patch hole P2). 29% of the
plans are basic actions only.

## Feedback loops

| measure (400 LOOKAHEAD v LOOKAHEAD bouts, full logs) | v12 | v12 + NARROW_D2HP | v12 + ALL3 |
|---|---:|---:|---:|
| momentum spent / bout | 0.07 | 0.12 | 0.11 |
| hit rate, strikes after Pressure Burst / all other strikes | 73.7 / 70.7 (19 burst strikes) | 84.8 / 69.7 (33 burst strikes) | 81.5 / 70.3 (27 burst strikes) |
| control success after Chain Drive / other control | 50.0 / 62.3 (2 tries) | 50.0 / 61.6 (2 tries) | 100.0 / 60.1 (2 tries) |
| activations starting under CAGE_PRESSURE 1+ / at 3 | 3.4 / 0.0 | 5.1 / 0.0 | 5.0 / 0.0 |
| cage pressure events / bout | 0.83 | 0.98 | 0.95 |
| Pivot Outs / bout | 0.22 | 0.14 | 0.13 |
| movement-only activations | 22.7 | 8.9 | 8.4 |
| movement-only answered by movement-only (ping-pong) | 8.8 | 1.4 | 1.2 |
| voluntary passes | 15.6 | 8.5 | 8.1 |
| forced idle | 0.0 | 1.3 | 1.2 |
| no-attack activations (no attack legal) | 30.4 | 15.6 | 15.6 |
| edge repeats (not scored) / bout | 0.00 | 0.01 | 0.01 |
| referee stand-ups / bout | 0.47 | 0.50 | 0.28 |
| Stand Away / bout | 0.13 | 0.17 | 0.17 |
| takedowns / bout | 0.97 | 1.20 | 1.13 |
| takedowns right after a stand-up or Stand Away (same round) / bout | 0.12 | 0.16 | 0.12 |
| LIMPING set / bout | 0.01 | 0.06 | 0.06 |

- **CAGE_PRESSURE** (cap 3, an escape for each fighter): 3-5% of activations start under pressure, none at 3. Bounded - and inert in play.
- **Momentum spenders** (cap 3, once an activation, -1 a round): 0.07-0.11 spent a bout. The +2 printed hit score lifts the hit rate
  of the burst strike 70.7 -> 73.7% (v12, 19 strikes) / 70.3 -> 81.5% (ALL3, 27 strikes); too rare to move a bout.
- **Basic actions** (always legal): no runaway loop - once each per activation - but a movement loop exists: 23% of v12 activations
  are movement only and 9% answer movement with movement (the Kickboxer steps back, the Boxer closes: Step Back is 34% of the
  Kickboxer's plays, Close Distance 19% of the Boxer's). It shrinks to 8% / 1% when two cards are drawn a turn (ALL3).
- **Stall rule:** referee stand-ups 0.46 a bout (v11 1.00); edges re-taken in one ground sequence 0.01 a bout and never scored.

### Reactions, Reads and the feedback loops (LOOKAHEAD v LOOKAHEAD rows, per bout = both fighters)

| measure | v11 | v12 |
|---|---:|---:|
| activations with no card committed | 54.7 | 15.3 |
| cards resolved / bout | 16.2 | 33.8 |
| cards that fizzled / bout | 0.27 | 1.80 |
| feints answered (baited) / bout | 0.03 | 0.11 |
| reactions / bout | 2.53 | 10.67 |
| Reads spent / bout | 1.22 | 1.31 |
| reactions after a Read of that card / bout | 0.55 | 0.78 |
| reaction result FULL / PARTIAL / FAIL | 54.9 / 18.4 / 26.8 | 42.4 / 19.3 / 38.3 |
| reactions that did not fit the card (auto FAIL) | 3.6 | 0.3 |
| knockdowns / bout | 0.40 | 0.19 |
| follow-downs / bout | 0.000 | 0.001 |
| takedowns / bout | 1.12 | 1.02 |
| referee stand-ups / bout | 1.00 | 0.46 |
| activations that start on the mat | 21.9 | 21.5 |
| bouts reaching submission progress 1 / 2 / 3 | 13.9 / 4.3 / 0.3 | 22.5 / 5.6 / 0.7 |
| momentum at the final bell (avg) | 0.18 | 0.08 |
| fighters reaching GASSED (fatigue 3) | 0.0 | 0.1 |
| Basic Cover share of reactions | - | 82.0 |
| enemy attacks met with the token and a fitting answer (any / own card) | - | 95.2 / 31.9 |
| meaningful ground progress events / bout | - | 1.40 |
| sweeps / bout | - | 0.14 |
| submission attempts / bout | - | 0.51 |
| stand-ups by the bottom man / bout | - | 0.75 |
| momentum spent / bout | - | 0.06 |
| activations starting at CAGE_PRESSURE 3 | - | 0.0 |
| cage pressure events / bout | - | 0.85 |
| Pivot Outs / bout | - | 0.24 |
| LIMPING set / bout | - | 0.01 |
| edge repeats (not scored) / bout | - | 0.01 |
| Stand Away / bout | - | 0.14 |

### What the reactions were spent on (v12, top 14)

basic_cover v ground_strike_basic 21.2; basic_cover v jab 9.7; basic_cover v teep 6.8; basic_cover v cross 6.3; basic_cover v roundhouse 5.5; basic_cover v body_jab 4.6; basic_cover v pull_guard 4.4; basic_cover v single_leg 4.4; basic_cover v low_kick 3.4; basic_cover v hook 3.1; basic_cover v double_leg 2.7; basic_cover v spinning_back_kick 2.5; basic_cover v clinch_entry 2.0; high_guard v jab 1.9

### Cards played (share of the fighter's resolved cards, basics included) and damage dealt per bout by zone (head / body / legs), v12

- Boxer: close_distance 19.4, step_back 12.9, body_jab 7.8, jab 7.6, cross 7.6, hook 7.5, technical_standup_basic 6.0, hip_escape_basic 4.1; 18.0 cards a bout; damage 6.5 / 3.4 / 0.0
- Kickboxer: step_back 34.4, roundhouse 8.3, teep 8.1, low_kick 8.0, technical_standup_basic 4.9, hip_escape_basic 4.4, recover_breath 4.2, jab 4.1; 17.9 cards a bout; damage 5.1 / 3.6 / 2.2
- Wrestler: ground_strike_basic 20.1, step_back 18.1, single_leg 8.2, double_leg 7.9, close_distance 7.4, recover_breath 4.2, cross 4.0, jab 4.0; 16.3 cards a bout; damage 4.0 / 0.2 / 0.0
- BJJ: close_distance 31.5, pull_guard 9.0, ground_strike_basic 7.3, hip_escape_basic 4.5, recover_breath 4.5, cross 4.4, single_leg 4.3, jab 4.3; 15.5 cards a bout; damage 1.2 / 0.2 / 0.0

### Best fixed plans v12 (n=400 a deck on fresh seeds; the plan with that deck v LOOKAHEAD across all 4 opponent decks)

```
LOOKAHEAD               Boxer 44.5  Kickboxer 57.1  Wrestler 63.6  BJJ 40.0  max 63.6
TD/FIRST/rec4/READ      Boxer 36.8  Kickboxer 45.3  Wrestler 62.5  BJJ 32.1  max 62.5
GREEDY                  Boxer 38.4  Kickboxer 46.6  Wrestler 60.4  BJJ 21.0  max 60.4
SUB/FIRST/rec4/READ     Boxer 37.3  Kickboxer 45.8  Wrestler 59.6  BJJ 30.3  max 59.6
TD/FIRST/rec4           Boxer 32.4  Kickboxer 40.6  Wrestler 58.9  BJJ 28.5  max 58.9
SUB/FIRST/rec4          Boxer 37.5  Kickboxer 41.6  Wrestler 55.8  BJJ 31.1  max 55.8
CLINCH/FIRST/rec4/READ  Boxer 34.3  Kickboxer 17.6  Wrestler 53.8  BJJ 16.4  max 53.8
TD/BIG/rec4/READ        Boxer 33.0  Kickboxer 34.5  Wrestler 53.1  BJJ 20.5  max 53.1
SUB/BIG/rec4/READ       Boxer 30.0  Kickboxer 35.8  Wrestler 52.0  BJJ 25.3  max 52.0
HEAD/FIRST/rec4         Boxer 33.8  Kickboxer 40.4  Wrestler 50.1  BJJ 17.3  max 50.1
TD/BIG/rec4             Boxer 27.0  Kickboxer 35.5  Wrestler 49.6  BJJ 22.1  max 49.6
MAX/FIRST/rec4/READ     Boxer 38.8  Kickboxer 46.8  Wrestler 48.3  BJJ 17.6  max 48.3
HEAD/FIRST/rec4/READ    Boxer 33.5  Kickboxer 46.6  Wrestler 48.1  BJJ 16.9  max 48.1
SETUP/FIRST/rec4/READ   Boxer 38.9  Kickboxer 43.5  Wrestler 47.8  BJJ 19.4  max 47.8
SUB/BIG/rec4            Boxer 24.5  Kickboxer 36.3  Wrestler 46.4  BJJ 25.5  max 46.4
LEGS/FIRST/rec4/READ    Boxer 40.6  Kickboxer 40.4  Wrestler 21.8  BJJ 15.3  max 40.6
```

Best plan minus LOOKAHEAD with the same deck: Boxer -3.9, Kickboxer -10.4, Wrestler -1.1, BJJ -7.9

Grid averages (85 plans): Read-using 26.8 v Read-ignoring 24.8; reaction rules FIRST 31.6, BIG 25.0, BLOCK 23.0, NEVER 21.4

## Content I defined

Every card has the patch-2 fields (exact source_positions, legal_ranges, control_side, destination_position_on_success / _on_failure,
attack_family per target, response_tags with a strength modifier per family, requires_status / applies_status, effect_id, cost_ap /
cost_stamina / cost_momentum); the loader rejects a card missing one or naming a generic GROUND / TOP / BOTTOM (check P6). Positions
are fighter-relative: STANDING, CLINCH, KNOCKED_DOWN, OVER_DOWNED and the twelve paired ground states. **Reaction stamina: 0** - the one
authoritative value is v1.1 4.3's prose ("reactions cost 0"); every reaction record now says cost_stamina 0 (check P10).

New (basic = rules-level, never in a deck, once each per activation, never discarded):

- **Step In (basic)** (`step_in_basic`, MOVE, basic, 1 AP / 0 stamina): from STANDING at LONG. BASIC (1.1): LONG -> MID
- **Close Distance** (`close_distance`, MOVE, basic, 1 AP / 1 stamina): from STANDING at MID. BASIC (1.1): MID -> CLOSE
- **Technical Stand-Up (basic)** (`technical_standup_basic`, STANDUP, basic, 1 AP / 1 stamina): from KNOCKED_DOWN, OPEN_GUARD_BOTTOM, CLOSED_GUARD_BOTTOM, HALF_GUARD_BOTTOM, SIDE_CONTROL_BOTTOM, MOUNT_BOTTOM, BACK_CONTROL_BOTTOM -> STANDING. BASIC (1.1): contested; success = standing at CLOSE
- **Hip Escape (basic)** (`hip_escape_basic`, ESCAPE, basic, 1 AP / 1 stamina): from OPEN_GUARD_BOTTOM, CLOSED_GUARD_BOTTOM, HALF_GUARD_BOTTOM, SIDE_CONTROL_BOTTOM, MOUNT_BOTTOM, BACK_CONTROL_BOTTOM -> OPEN_GUARD>CLOSED_GUARD, CLOSED_GUARD>OPEN_GUARD, HALF_GUARD>OPEN_GUARD, SIDE_CONTROL>HALF_GUARD, MOUNT>HALF_GUARD, BACK_CONTROL>SIDE_CONTROL. BASIC (1.1): the 2.1 bottom edge from each node
- **Basic Ground Strike** (`ground_strike_basic`, STRIKE, basic, 1 AP / 1 stamina): from OPEN_GUARD_TOP, CLOSED_GUARD_TOP, HALF_GUARD_TOP, SIDE_CONTROL_TOP, MOUNT_TOP, BACK_CONTROL_TOP; family GROUND_STRIKE. BASIC (1.1): low damage (2; 1 for Power 2), answered by ground defence
- **Basic Cover** (`basic_cover`, REACTION, basic, 0 AP / 0 stamina): from STANDING, CLINCH, KNOCKED_DOWN, OVER_DOWNED, OPEN_GUARD_TOP, CLOSED_GUARD_TOP, HALF_GUARD_TOP, SIDE_CONTROL_TOP, MOUNT_TOP, BACK_CONTROL_TOP, OPEN_GUARD_BOTTOM, CLOSED_GUARD_BOTTOM, HALF_GUARD_BOTTOM, SIDE_CONTROL_BOTTOM, MOUNT_BOTTOM, BACK_CONTROL_BOTTOM; answers HIGH_PUNCH, BODY_PUNCH, HIGH_KICK, BODY_KICK, LOW_KICK, TAKEDOWN, CLINCH_ENTRY, PUSH, GROUND_STRIKE, POSITION_ADVANCE, ARM_SUB, NECK_SUB, LEG_SUB. BASIC (1.1, 4 rule 1): weak universal reaction, strength 0, blocks 1 (+Defense bonus); the reaction token, no card
- **Step Back** (`step_back`, MOVE, basic, 1 AP / 0 stamina): from STANDING, CLINCH at CLOSE. DEFINED BASIC (P1): CLOSE -> MID; from the clinch a contested break (control 1, Wrestling) to CLOSE
- **Pivot Out** (`pivot_out`, MOVE, basic, 1 AP / 1 stamina): from STANDING, CLINCH. DEFINED BASIC (7): the cage escape every fighter has; clears CAGE_PRESSURE on himself
- **Follow Down** (`follow_down_basic`, FOLLOW, basic, 1 AP / 1 stamina): from OVER_DOWNED -> OPEN_GUARD_TOP; family POSITION_ADVANCE. DEFINED BASIC (6.2 "add a follow-down decision"): contested, control 2 (Grappling)
- **Body Shell** (`body_shell`, REACTION, 0 AP / 0 stamina): from STANDING, CLINCH; answers BODY_PUNCH, BODY_KICK. DEFINED (v1.2 4)
- **Step-Out** (`step_out`, REACTION, 0 AP / 0 stamina): from STANDING; answers BODY_KICK, HIGH_KICK, LOW_KICK (-1). DEFINED (v1.2 4)
- **Ground Cover** (`ground_cover`, REACTION, 0 AP / 0 stamina): from OPEN_GUARD_BOTTOM, CLOSED_GUARD_BOTTOM, HALF_GUARD_BOTTOM, SIDE_CONTROL_BOTTOM, MOUNT_BOTTOM, BACK_CONTROL_BOTTOM; answers GROUND_STRIKE. DEFINED (v1.2 4)
- **Chin Tuck** (`chin_tuck`, REACTION, 0 AP / 0 stamina): from OPEN_GUARD_TOP, CLOSED_GUARD_TOP, HALF_GUARD_TOP, SIDE_CONTROL_TOP, MOUNT_TOP, BACK_CONTROL_TOP, OPEN_GUARD_BOTTOM, CLOSED_GUARD_BOTTOM, HALF_GUARD_BOTTOM, SIDE_CONTROL_BOTTOM, MOUNT_BOTTOM, BACK_CONTROL_BOTTOM; answers NECK_SUB, ARM_SUB (-2). DEFINED (v1.2 4)
- **Hide the Arm** (`arm_defence`, REACTION, 0 AP / 0 stamina): from OPEN_GUARD_TOP, CLOSED_GUARD_TOP, HALF_GUARD_TOP, SIDE_CONTROL_TOP, MOUNT_TOP, BACK_CONTROL_TOP, OPEN_GUARD_BOTTOM, CLOSED_GUARD_BOTTOM, HALF_GUARD_BOTTOM, SIDE_CONTROL_BOTTOM, MOUNT_BOTTOM, BACK_CONTROL_BOTTOM; answers ARM_SUB, NECK_SUB (-2). DEFINED (v1.2 4)
- **Take the Back** (`take_the_back`, GROUND, 2 AP / 2 stamina): from MOUNT_TOP -> BACK_CONTROL_TOP; family POSITION_ADVANCE. DEFINED (2.1, 2.3 BJJ back-take edge)
- **Rear Naked Choke** (`rear_naked_choke`, SUB, 2 AP / 3 stamina): from BACK_CONTROL_TOP; family NECK_SUB. DEFINED (2.2): BACK_CONTROL_TOP only
- **Scissor Sweep** (`scissor_sweep`, GROUND, 2 AP / 2 stamina): from CLOSED_GUARD_BOTTOM -> MOUNT_TOP; family POSITION_ADVANCE. DEFINED (2.3 BJJ: a sweep that reaches a top route)
- **Stand Away** (`stand_away`, DISENGAGE, 1 AP / 0 stamina): from OPEN_GUARD_TOP, CLOSED_GUARD_TOP, HALF_GUARD_TOP, SIDE_CONTROL_TOP, MOUNT_TOP, BACK_CONTROL_TOP -> STANDING. DEFINED (2.3 Wrestler: a legal disengage choice): uncontested, both up at CLOSE
- **Cage Cut** (`cage_cut`, CAGE, 1 AP / 1 stamina): from STANDING at MID/CLOSE; family PUSH. DEFINED (7): contested (Speed + Power v Speed + Defense); success = CLOSE and +1 CAGE_PRESSURE on the opponent
- **Pressure Burst** (`pressure_burst`, MOMENTUM, 0 AP / 0 stamina / 1 momentum): from STANDING, CLINCH, OPEN_GUARD_TOP, CLOSED_GUARD_TOP, HALF_GUARD_TOP, SIDE_CONTROL_TOP, MOUNT_TOP, BACK_CONTROL_TOP. DEFINED (7): spend 1 Momentum; the next strike this activation +2 hit score, once; 0 AP, one slot
- **Chain Drive** (`chain_drive`, MOMENTUM, 0 AP / 0 stamina / 1 momentum): from STANDING, CLINCH, OPEN_GUARD_TOP, CLOSED_GUARD_TOP, HALF_GUARD_TOP, SIDE_CONTROL_TOP, MOUNT_TOP, BACK_CONTROL_TOP. DEFINED (7): spend 1 Momentum; the next takedown or positional advance this activation +2 control, once; 0 AP, one slot

Kit / v11 cards with exact positions (all of them; the notable ones): Pull Guard -> CLOSED_GUARD_BOTTOM; Guard Pass from OPEN_GUARD_TOP
or CLOSED_GUARD_TOP -> HALF_GUARD_TOP; Half-Guard Pass HALF -> SIDE_CONTROL_TOP; Mount Advance (kit side_control_advance) SIDE_CONTROL ->
MOUNT_TOP; Armbar from CLOSED_GUARD_BOTTOM or MOUNT_TOP; Triangle from CLOSED_GUARD_BOTTOM; Hip Escape card HALF -> OPEN, SIDE -> HALF,
MOUNT -> HALF, BACK -> SIDE (bottom); Bridge Escape MOUNT_BOTTOM -> CLOSED_GUARD_TOP; Single Leg from STANDING or CLINCH, Double Leg
STANDING only; Teep adds CAGE_PRESSURE when it lands unblocked; Low Kick shows LIMPING.
- `reset_distance`: kit reset_distance (leaves the clinch to CLOSE); v12 H5: no longer leaves the clinch for free (the clinch is left by the contested Step Back)
Reactions by family: High Guard HIGH_PUNCH / HIGH_KICK, BODY_PUNCH / BODY_KICK -2, LOW_KICK -3; Slip HIGH_PUNCH; Parry HIGH_PUNCH,
BODY_PUNCH -1; Check Kick LOW_KICK, BODY_KICK -2; Sprawl TAKEDOWN; Underhook Frame CLINCH_ENTRY / PUSH, TAKEDOWN -1; Hip Escape
Reaction POSITION_ADVANCE, ARM_SUB / NECK_SUB -1, GROUND_STRIKE -2. Follow Down and Reset Distance (either way) are no longer cards.

Decks (v12):

- fighter_pressure_boxer: jab, cross, high_guard, slip, reset_distance, step_in, sprawl, recover_breath, hook, body_jab, shoulder_feint, focus, parry, hook, body_jab, jab, cross, teep, body_shell, underhook_frame, pressure_burst, cage_cut, ground_cover
- fighter_kickboxer: jab, cross, high_guard, slip, reset_distance, step_in, sprawl, recover_breath, low_kick, roundhouse, teep, spinning_back_kick, check_kick, teep, low_kick, roundhouse, focus, shoulder_feint, step_out, underhook_frame, pressure_burst, ground_cover
- fighter_chain_wrestler: jab, cross, high_guard, slip, reset_distance, step_in, sprawl, recover_breath, single_leg, double_leg, clinch_entry, guard_pass, ground_pound, half_guard_pass, single_leg, double_leg, bodylock_throw, side_control_advance, ground_pound, arm_defence, chain_drive, stand_away, cage_cut, chin_tuck
- fighter_bjj_technician: jab, cross, high_guard, slip, reset_distance, step_in, sprawl, recover_breath, clinch_entry, single_leg, pull_guard, armbar, hip_escape, pull_guard, scissor_sweep, triangle_choke, armbar, guard_pass, triangle_choke, hip_escape_reaction, close_guard, take_the_back, rear_naked_choke

## Patch holes (v1.2 against v1.1 or itself, and the reading chosen)

- **P1 (the biggest content hole) The six basic actions leave STANDING CLOSE and the CLINCH with no basic action.** Step In is LONG only,
  Close Distance MID only, the rest are ground / knockdown actions, Basic Cover is a reaction. As written, a fighter at CLOSE or in the
  clinch with no usable card is soft-locked - the patch's own gate 1 fails on its own list. Defined: **Step Back** (basic, 1 AP / 0
  stamina): CLOSE -> MID, and from the clinch a contested break. Also defined so the patch's other rules have an actor: **Pivot Out**
  (the cage escape "each fighter has", 7) and **Follow Down** (the "follow-down decision" of 6.2) as basic actions.
- **P2 Basic actions that cost 1 stamina are illegal at 0 stamina**, and recovery can be 0 (Fatigue 5, or Fatigue 3 + WINDED). At 0
  stamina only Step In (LONG) and Step Back (CLOSE) cost nothing, so a fighter on his back at 0 stamina has no legal action
  (validator: "at 0 stamina no basic action at" 17 positions). Measured: forced idle 0.0% in v12 (every one of the few cases at 0
  stamina, check P2), 1.2% under ALL3 (two draws a turn spend more stamina; loop probe). The patch's "forced_idle == 0" needs a 0-cost basic or a
  stamina floor; not added (that would be a stamina-rule change, frozen by section 0).
- **P3 Basic Cover is "compatible attack family" (1.1), "compatible strikes" (4 rule 1), but gate 7 wants zero attack cases without
  a universal answer** - takedowns and submissions included. Read as universal over every family, weak (strength 0, blocks 1).
  Consequence, measured: Basic Cover is 82% of all reactions; the specialist cards are used 1 time in 5 (see the verdict).
- **P4 Section 8 lists "submission progress increasing" as meaningful, but counts "top-fighter activations"**: does the bottom man's
  triangle stop the referee? Read literally (the top man's own progress), so the referee still stands up a top man caught in a
  triangle and wipes the progress (MMACORE2's V11 stays: 8 submissions in 32,000 v12 bouts). The SUBFIX arm is the other reading.
- **P5 Contest odds: v1.1 4.3 gives FULL up to 90 + PARTIAL 20, so FAIL is 0 at FULL 80+** and a partial block of 2 cancels a
  2-damage strike for certain - an unconditional stop, which gate 8 forbids. v12: FAIL never below 10 (the mirror of the 10
  floor on FULL). v11 fails gate 8 on this (High Guard v a BJJ Cross).
- **P6 Basic Hip Escape "toward OPEN_GUARD or HALF_GUARD" (1.1) v the bottom edges of 2.1** (OPEN -> CLOSED, CLOSED -> OPEN, BACK ->
  SIDE). Followed 2.1: from OPEN_GUARD_BOTTOM it re-guards to CLOSED, from CLOSED it opens, from the back it turns to side control.
- **P7 6.2 calls ground-and-pound a "TKO route", but head health 0 is a KO** (6.2 again). Kept KO.
- **P8 Momentum generation is frozen (section 0) but the two spenders need momentum.** Only a baited feint and a referee stand-up make
  it, so Pressure Burst / Chain Drive are live but rare: 0.06 spent a bout (v12), 0.11 (ALL3). The inert gate passes; the system
  does not matter in play.
- **P9 The cage track never reaches 3** (0.0% of activations start at CAGE_PRESSURE 3, 3-5% at 1+): a landed unblocked Teep or a Cage
  Cut adds 1, and Step Back / Pivot Out / the ground / a knockdown / the round break take it away. Live, inert in play.
- **P10 Knockdown stand-up "contested" - against what?** Defined: against 2 (the count); the downed man who fails still rises at MID at
  the end of his activation (v11's V6). 53% of basic stand-ups from a knockdown succeed (check P11).
- **P11 "Clinch entry / throw" (4) v Sprawl answering takedowns**: the Bodylock Throw is read as CLINCH_ENTRY (Underhook, Frame,
  Basic Cover), not TAKEDOWN.
- **P12 Second Wind (7, optional) has the name of v1.1's Second Wind card** (return a card from discard). Not added.
- **P13 Patch 9 forbids "future RNG values" to bots**: MMACORE2's LOOKAHEAD dealt its imagined opponent hands from the hidden order of
  the real cards, so its decision changed when only that order changed (validator gate 11 on v11: 71/75). No information is gained
  on average, but the decision was not a function of public information. v12 deals its samples from a canonical order (75/75).
- **P14 Every TOP node needs "an advance, a ground strike or a deliberate disengage" (2.1)**: the Basic Ground Strike covers every top
  node; Stand Away (Wrestler card) is the disengage. Its loop (takedown -> Stand Away -> takedown, 2 judge points a takedown) is
  bounded by the contested takedown: 0.12 takedowns a bout follow a stand-up or a Stand Away in the same round.

## Files

- `proto/mmaduel/engine/content_v12.json` (generated by `v12/make_content.mjs` from content_v11.json), `v12/content.mjs` (loader,
  the patch-2 field contract), `v12/state.mjs` (fighter-relative positions, CAGE_PRESSURE, LIMPING, the scored-edge record),
  `v12/odds.mjs` (exact legality, the one probability module), `v12/resolve.mjs`, `v12/turn.mjs` (basic actions in the plan, the
  stall rule, the activation classes), `v12/sim.mjs` / `v12/bots.mjs` / `v12/plans.mjs` (the v11 bots + basics + REACTIVE + the
  canonical sample), `v12/stats.mjs`, `v12/run.mjs`, `v12/tables.mjs`, `v12/probe_loops.mjs`; the validator
  `validate_v12.mjs` + `v12/vmodel.mjs`, `v12/vmodel_v10.mjs`, `v12/vgates.mjs`, `v12/vgates2.mjs`; `check_v12.mjs`.
- Run: `node proto/mmaduel/engine/v12/run.mjs trial|pairs|grid|top|premium|policies --rules v12 [--n N] [--seeds S] [--arm '{json}']`,
  then `node proto/mmaduel/engine/v12/tables.mjs`. Rows (one JSON line a bout) in `E:/FightCamp/wt_tmp/MMACORE3/`; every row
  reproducible from its seed.
- `docs/mmacore3/`: `tables.md` (every table), `validate.txt` / `validate.json` / `validate_ALL3.txt`, `loops_*.json`, and the
  one-rep trial `trial_v12.txt` (one bout per bot pairing, full event log - read before any counted row).

## Notes from the run

- Decided without asking: v12 = v11 + the patch as written, every reading listed above; the six numbers frozen; the arms only after
  the content gates passed. Three defined basics (Step Back, Pivot Out, Follow Down) close holes in the patch's own list (P1).
- The one-rep trial was read first (BJJ v Wrestler and Kickboxer v Boxer in full): Basic Cover, the hip escape -> triangle route,
  Chain Drive -> double leg and the referee stand-up all fire as written. The validator then caught the FAIL-0 contest odds (P5)
  before any counted row.
- The first grid batch crashed at bout 19,600 on a leftover v1.1 field (`c.positions` in the CLINCH offence) and its seeds carried an
  extra "undefined" key; both fixed, grid and top re-run in full on MMACORE2's seeds. The first, partial top run was overwritten.
- ALL3_NOSTAKE and ALL3_SPEC are my diagnostic arms (not in the brief), added once the ALL3 fixed-plan rows showed the always-Read
  exploit; the switch is the rule flag `stakesSpecOnly` (check P15). The fixed-plan rows on the arms use the 14 best v12 plans.
- The NARROW arms' oracle row was re-run with an oracle that also spends its Reads (arm_oracle_* rows): the plain oracle never Reads,
  so under a Read payoff it is not a ceiling (it scored 53 below the Read-using bot's 57).
- PC: the watchdog read GREEN (43-46 C, RAM 62-68%) before every batch (logged in the lane files). Two lanes, never more than 2 of my
  node processes - except one 1-second smoke run of the loop probe that overlapped both lanes (3 processes for about 1 s).

MMACORE3 DONE
