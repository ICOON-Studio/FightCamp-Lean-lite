# DECKPICK1 - the deck grows between bouts (Puncher's Chance)

Owner Q-S294-435 "Yes, build them": after a bout pick 1 of 3 cards, paid removal, a gauntlet run on the fight page.
Worktree `E:/FightCamp/wt/deckpick1`, branch `deckpick1`. No engine rule file (v12 / v13 / v14) was edited: every bout of a run
is the v14 engine loop unchanged (check R9: a run bout with the stock deck gives the same event log as v12 runMatch).

## Verdict for the owner (plain)
**Picking matters, and it does not run away - but only when you also cut cards.** A good player who cuts his weakest cards and
only takes real upgrades wins **8 points more** of his bouts than one who never picks (57% v 49%), and **15 more** than one who
picks at random (42%). His win rate holds along the run (bout 8 is 5 points below bout 1 against the harder ladder), and the four
fighters end within 7 points of each other. Taking cards without cutting does nothing (47% v 49%): most cards in today's pool are
about as good as the starter's, so the deck gets better mainly by getting rid of cards. To make the PICK itself matter, the
rewards must be real upgrades - sharper rares, the style signature cards (SIGNATURE1) and the guard pool (GUARDPOOL1) are where
that comes from.

## RESULT lines
- RESULT: check_run.mjs -> DECKPICK1 CHECK: 11/11
- RESULT: GREEDY v NEVER -> -1.6 points of run wins; bout 8 - bout 1 -> -21.3 points (GREEDY); the good picker (THIN: cuts + takes only upgrades) v NEVER -> +8.1 points; bout 8 - bout 1 -> -5.0 points
- RESULT: stills -> 9 in docs/deckpick1, opened
- RESULT: web/check_web.mjs -> MMAWEB CHECK: 4357/4357 (logs equal to runMatch 16/16 - the single bout unchanged; check_web imports none of the files this task touched)
- RESULT: check_v14.mjs -> READCARD1 CHECK: 12/13 - K9 FAILS ONLY because its measurement table `E:/FightCamp/wt_tmp/READCARD1/top_FINAL14.jsonl` is no longer on disk (the folder holds only `tmp/`; rebuilding it is the full v14 grid, `sh v14/final14.sh B`). No v14 file was touched by this task; K0-K8, K10-K12 pass (K12: v13 unchanged).

## The run rules (data: `proto/mmaduel/engine/run/run_rules.json`, every key described once in `keys`)
| rule | value | why |
|---|---|---|
| bouts | 8 | the brief |
| offer after a win | pick 1 of 3, or skip for $35 | all five designers; StS2 |
| offer after a loss | 1 of 2, one answers what beat you (a reaction to the attack family that did him most damage) | Fable's design; 220 of 240 loss offers had one |
| pity | every 3rd offer shows a rare | StS2's rare pity, simplified to a fixed timer |
| other slots | weights common 70 / uncommon 22 / rare 8; his own style's cards x3 | the pool is mostly shared cards: x3 keeps offers in style |
| deck size | 15-26, at most 2 copies of a card | the designers' range; v12's copy rule |
| purse | win $100, loss $40 | money for cutting |
| removal | $50, +$25 each time, one a stop | StS2's 75 +25 scaled to our purses; $75 first cut measured +6.8, $50 +8.1 |
| starter | 16 plain cards per fighter (one copy of key attacks, spare guards) | a deckbuilder starter: room to grow and to cut. Cutting the v14 stock deck down to its best 16 made every addition a loss (first trial: GREEDY -6.6) |
| library | 27 shared cards + each art's own (boxer 6, kickboxer 12, wrestler 13, BJJ 13); a card with an `art` field joins its art | "a card the fighter could never play is never offered": plus a reach rule (below) |
| not offered | Second Wind | **engine fault, reported, not patched**: the v14 bout throws when the LOOKAHEAD bot plans it ("card twice" / "not in hand", 21 of 48 probe bouts). Its RECYCLE returns a card the planner already used; it is in no stock deck, so the v14 checks never met it. For the rules workers. |
| ladder | the 3 other fighters in turn; extras shown as chips: none, none, +1 health, +1 health, +1 health +1 breath, +2 health +1 breath, +2/+1/+1 Read, +2/+1/+1 Read | "health" = + to head, body and legs |

Reach rule (`run.mjs reach / playable`): a card is offered only if one of its starting positions can be reached with his deck +
the basics + the card itself, counting what the other three fighters' decks can do to him (e.g. Ground Pound needs a top position:
never for the boxer, yes for the wrestler - check R3).

## How it was measured
- Bouts: v14 (`loadV14()`), LOOKAHEAD in both seats, the opponent's extras put on before the first turn (`run.mjs applyBoosters`).
- Card values for the pickers (`run/measure.mjs value`, n=300 a card): win gain of one more copy on the starter, the same seeds and
  opponents with and without it, minus the fighter's median card (one baseline sample shifted whole columns: wrestler all +,
  BJJ all -). Files `run/value_<fighter>.json`, `run/worth_v14.json`. Still noisy (about +-4 points a card).
- Pickers (`run/pickers.mjs`): GREEDY takes the best-valued card if it beats his median card (a 2nd copy counts half), never cuts;
  RANDOM takes any offered card; NEVER skips every pick; THIN cuts his lowest-valued card whenever he can pay, and takes a card
  only if it beats that card.
- 160 runs a picker (40 a fighter), the same run seeds for every picker, 1,280 bouts a row. Rows in `E:/FightCamp/wt_tmp/DECKPICK1`
  (r3_a GREEDY+NEVER, r3_b RANDOM, r4_thin THIN at $50). GREEDY / NEVER / RANDOM never cut, so the removal price does not touch them.
- One-rep trial first (`measure.mjs trial`, one run a picker, full reward log read): it showed the stock decks filled the 26 cap after
  2-3 picks and THIN never cut (an inverted test) - both fixed before any counted row.

## The picker table (win % of the run's bouts)
| picker | run wins | by bout 1-8 | bout 8 - bout 1 | boxer / kickboxer / wrestler / BJJ | skips | cuts a run | deck at end |
|---|---|---|---|---|---|---|---|
| GREEDY | 47.1 | 57.5 / 43.1 / 48.8 / 51.9 / 43.8 / 51.9 / 43.8 / 36.3 | -21.3 | 47.5 / 44.7 / 48.8 / 47.5 (spread 4.1) | 15.7% | 0.00 | 21.9 |
| NEVER | 48.8 | 57.5 / 47.5 / 55.6 / 56.3 / 43.1 / 48.1 / 42.5 / 39.4 | -18.1 | 51.6 / 51.6 / 46.9 / 45.0 (spread 6.6) | 100.0% | 0.00 | 16.0 |
| RANDOM | 41.4 | 57.5 / 38.1 / 45.6 / 45.6 / 38.8 / 45.6 / 34.4 / 25.6 | -31.9 | 45.3 / 42.2 / 41.6 / 36.6 (spread 8.8) | 0.0% | 0.00 | 23.0 |
| THIN | 56.9 | 57.5 / 45.6 / 53.1 / 62.5 / 61.9 / 58.8 / 63.1 / 52.5 | -5.0 | 58.1 / 53.1 / 60.0 / 56.3 (spread 6.9) | 7.6% | 4.72 | 17.7 |

Card pick shares (taken / offers that show it, cards shown 20+ times): GREEDY chain_lock 93% of 29, pull_guard 93% of 28, double_leg 88% of 25, triangle_choke 88% of 25;
THIN chain_lock 100% of 31, pull_guard 97% of 31, double_leg 82% of 28, armbar 80% of 30; RANDOM chain_lock 66% of 32, teep 56% of 27, parry 51% of 151. Full table: `docs/deckpick1/table.json`.

## The bars
| bar | result | pass |
|---|---|---|
| picking well beats never picking by 8-20 points | THIN +8.1; GREEDY (add only) -1.6; RANDOM -7.3 | YES for the cutting picker, NO for add-only |
| the good picker does not climb out of control (bout 8 within 15 of bout 1) | THIN -5.0, GREEDY -21.3 (falls, never climbs) | YES - nothing runs away; the ladder is if anything a little steep for add-only decks |
| no card taken in more than 40% of the offers that show it | THIN: 21 of 49 cards over 40% (Chain Lock 100%) | NO - see below |
| the four fighters' run results within 10 points | THIN spread 6.9, GREEDY 4.1, NEVER 6.6, RANDOM 8.8 | YES |

The pick-share bar fails, and it cannot pass for any bot as measured: a value picker always takes its top-ranked card when it is
shown (Chain Lock is the BJJ's only own rare, so it sits in most of his pity offers next to commons), and even the RANDOM picker
takes a card in a 2-card loss offer 50% of the time. The useful reading: **the BJJ's Chain Lock, Pull Guard, Double Leg (wrestler)
and Step Out (everyone) are taken whenever offered** - candidates for "too good or too lonely". The bar should be read on the owner's
own picks or on 3-card win offers only.

## Feedback loops (the brief's)
- Win -> card -> stronger deck -> more wins: GREEDY by bout 57.5 / 43.1 / 48.8 / 51.9 / 43.8 / 51.9 / 43.8 / 36.3 - it does not climb; one pick a
  bout, deck max 26, the ladder's extras rise.
- Cut -> thinner deck -> best cards drawn more -> wins -> money -> more cuts: THIN by bout 57.5 / 45.6 / 53.1 / 62.5 / 61.9 / 58.8 / 63.1 / 52.5, about
  4.7 cuts a run, deck ends at 17.7 (min 15). Capped by the price step (+$25) and one cut a stop.

## The page (proto/mmaduel/web, v0.606.7)
`?gauntlet=boxer` or THE GAUNTLET button on the pick screen. Files: `gauntlet.mjs` (scenes, the run, a Duel with the run deck and
his extras), `gauntlet.css`; hooks: play.mjs (start takes a prepared Duel and names; the end of a bout goes to the reward scene;
the hover panel asks gauntlet.mjs for its keys), screens.mjs (the button), version.mjs (changelog line). Stills:
`python proto/mmaduel/web/shots_gauntlet.py docs/deckpick1 <url>` (headless Edge, checks nothing past the frame and no card under
the bottom bar: all 0).

| still | shows |
|---|---|
| 1_gauntlet_pick.png | choose your fighter; the ladder of 8 with his extras as chips |
| 2_reward.png / 2b_reward_hover.png | the reward scene (a loss: 1 of 2, one tagged ANSWERS HIS HEAD KICK), skip +$35, CUT A CARD price; our hover panel |
| 3_deck_new.png | the deck after a pick: the new card tagged NEW (a plain tag, no glow), "16 -> 17 cards" |
| 4a_cut_choose.png / 4b_cut_done.png | the cut: click a card ($50, next $75), then "CUT BODY JAB for $50 · 17 -> 16 cards · $115 -> $65" |
| 5_loss_answer.png | another loss offer with its answer card |
| 6_run_end.png | the run's end: 8 results, deck 16 -> 23, taken / cut, money left |
| 7_gauntlet_bout.png | a gauntlet bout: the ladder name on the board, the single-bout screen unchanged |

## Decisions I made (no questions asked)
Starter decks of 16 plain cards (the stock deck would hit the 26 cap at once); the library as data (shared + per art); Second Wind
kept out of offers until the engine fault is fixed; removal $50 +$25; offers in style x3; the ladder's extras softened after the
first counted round (bout 8 had +3 health +2 breath and fell 25 points). The card values the bots use are noisy; a sharper GREEDY
needs n of 1,000+ a card or rewards that are clear upgrades - the second is the design answer.

## Files
`proto/mmaduel/engine/run/` (run.mjs, run_rules.json, pickers.mjs, play_run.mjs, measure.mjs, table.mjs, worth_v14.json,
value_*.json), `proto/mmaduel/engine/check_run.mjs`, `proto/mmaduel/web/` (gauntlet.mjs, gauntlet.css, shots_gauntlet.py + hooks in
play.mjs, screens.mjs, version.mjs), `docs/deckpick1/`.

DECKPICK1 DONE
