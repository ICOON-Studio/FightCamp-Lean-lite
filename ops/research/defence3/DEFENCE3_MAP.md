# DEFENCE3 - defence by body part, round 3 (design map, S597)

His idea: one defence vocabulary, aimed at a body part, that rewards a read and makes a hedge cost something.
Round 3 answers DEFENCE2's two critics (A: DEPTH 6 / BALANCE 6; B: DEPTH 5 / BALANCE 6). Probe-only: nothing here is in the game.
Numbers: docs/DEFENCE3_RESULT.md. Scratch code: ops/research/defence3/scratch.patch (vs proto/twohands/core, today's rules, genTie 1).

## What changed from round 2 (each a TUNE switch in the scratch copy, all 0 = today)
| Switch | Rule | Why (critic) |
|---|---|---|
| (cut) Guard face | The leader's Guard card stays today's single cover. No HIGH / LOW / COVER face, no face counter in the bot (a seed replays the same bout). | A + B: the face stopped 0.01-0.12 punches a bout |
| ansCover 1 | COVER is an answer: every zone at block % - coverPen (10 today; 15 in the candidate set SETc15) | round 2, kept |
| rhythmBlock 1 | a feint bites a HIGH / LOW on the faked punch's zone (off rhythm: -15 on his blocks and slips for the rest of the exchange) | round 2, kept |
| catchBlk 1 | CATCH: a HIGH / LOW that BLOCKS his last punch, or a heavy one, opens a light-punch counter window (once a exchange). COVER, a wrong-zone block, the leader's guard and a block that is off rhythm never open it. | A1: the exact read had no payoff of its own |
| coverStep 10 | COVER leaks by length: coverPen on punch 1, +10 on punch 2, +20 on punch 3 (the hurt-window cover uses the same numbers: one word, one meaning) | A2: the answer to a 1-card and a 3-card lead must differ |
| coverGen 1 | under genTie, each COVER (answer or hurt-window) gives the leader +1 ring generalship: a close round goes to the man who was not shelling | B1: a price inside the scoring, not only in stop % |
| feintLine 1 | the feint bites only the answer it fooled: a faked straight bites SLIP, a faked hook bites ROLL, a faked punch bites the block on its own zone. A roll v a faked jab is not bitten. | A5 / B3: every answer has one clear way to be wrong |
| Kick deck: mergeCheck 0 | CHECK is its own answer | round 2 K2 |
| Kick deck: checkOwn 1 | only a CHECK hurts the kicker's shin; COVER v a leg kick resolves 'blocked' | B: COVER did CHECK's job |
| Kick deck: checkAll 1 | CHECK always offered standing (its own stop % on the button) | A6 |
| Kick deck: kickRhythm 15 | off rhythm on the kick deck: a fake (strike shown as a shot) that drew a sprawl / knee / shoot puts his next defence at -15 (the fake is one card, so the bite carries into his next answer) | B4: the same vocabulary in every ruleset |
| Kick deck bot fix (in the bot) | chooseAnswer tries an answer only in the guessed combinations that offer it (filter the look-ahead through the real answers). The rules gate is untouched. | A / B: the mergeCheck 0 crash, 3 of 6 bouts on the untouched files |

## The vocabulary after round 3
| Word | Stops | Pays back | Way to be wrong | Price |
|---|---|---|---|---|
| HIGH | head at his full block % (70 + 3 x defence) | CATCH: blocks the last (or a heavy) punch -> a light counter | the body is open; a faked head punch puts him off rhythm and takes the catch away | 1 stamina |
| LOW | body at his full block % | CATCH, the same | head open; a faked body punch | 1 stamina |
| COVER | every zone at block % - 15, -25, -35 by punch slot (candidate SETc15) | nothing | never bitten by a feint, never catches | 1 stamina; +1 generalship to the leader each time |
| SLIP | straights | counter window (today) | a hook; a faked straight | slip cost |
| ROLL | hooks | counter window (today) | a straight; a faked hook | slip cost |
| CHECK (kick deck) | leg kicks at checkP (48 + 5 x kick) | hurts the kicker's shin (checkBack 3) | everything else | 1 stamina |

## Shown numbers (each real choice shows its numbers)
- Every answer button shows its stop % per slot of the shown combination, e.g. HIGH "82 / 0 / 82" on jab-body-cross,
  COVER "67 / 57 / 47" (coverPen 15, +10 a slot). Hidden cards show the weight only, so COVER shows its leak by slot.
- HIGH / LOW carry a counter badge (the punch icon + "counter" when the read catches); COVER shows "+1 ring to him" in its tooltip.
- After a feint bit: the bitten buttons show -15 (fx.js icon, no sentence, S593).
- Kick deck: CHECK always on the row with "legs 63%" and a shin icon (it hurts his leg).
- Not built this round (decided item 7): the read panel on the holo, his feint rate by slot and his head:body split after each
  opener, this fight only. Its menu row is below.

## Feedback loops (one-rep trials first, results in the result page)
- CATCH -> more counters -> the bots read zones harder -> more zone blocks -> more catches. Cap: light punches only, one window a
  exchange, no catch when off rhythm. Trial: always-HIGH with every switch on.
- COVER -> generalship to the leader -> he wins close rounds -> the coverer must open up. Cap: +1 a COVER; genTie only breaks ties.
- Feint -> off rhythm -> easier hits -> more feints. Cap: feintCap 1 a round + feint stamina; always-feint under 50.
- Zone habit -> the bots' habit memory (hab.see) aims at the open zone. Cap: the memory window; habit edges 42-58.

## Menu table (every place it appears and what it is wired to)
| Place | Web prototype (proto/twohands) | .exe (scripts/ui/fight4, rules scripts/rules/fight4) | Wired to |
|---|---|---|---|
| Answer buttons | fight4_hud.js: blockhigh / blocklow -> HIGH / LOW with counter badge; NEW cover button with its per-slot stop % | Fight4Answer.gd (Block high / low sub-buttons :91-96; add Cover) | setAnswer {t:'block',zone} / {t:'cover'}; odds(..., {slot}) stop % per slot |
| CATCH counter window | the existing counter window (react 'counter' / 'stay') | Fight4Hud.gd counter window | advance(): catchBlk -> openWindow(o,'counter') light punches |
| COVER's price | tooltip on COVER: "+1 ring to him"; the round card shows ring generalship (CARDS2) | Fight4Hud.gd tooltip panel; round card | finish(): cur.covers -> F[k].genR |
| Off-rhythm mark | fx.js effect + -15 on the bitten buttons | Fight4Hud.gd | cur.feintPen; stat feint_bit / feint_bitB |
| Odds tooltips | our styled hover panel (S596), numbers first | Fight4Hud.gd tooltip panel | odds(): stop / hit / crit per zone and slot |
| Leader's Guard card | unchanged (today's single cover) | Fight4Hand.gd unchanged | plan.guard = 1 |
| Read panel (LATER, not this round) | holo: feint rate by slot, head:body after each opener, this fight | Fight4Holo.gd | G.hab[k].fs<i>, h.follow (already kept) |
| Agent / watch pages | agent4.html, watch4.html: "high guard / low guard / cover / check" | - | /api/f4 answer schema gains {t:'cover'} |
| Narrator | narrate4.js: "covers up", "catches it and fires back", "caught off rhythm" | narrator port | the same events |
| Kick deck (MMA) | fight4m page: CHECK always shown standing; COVER | MMA screen (when ported) | answers(): block legs with checkAll; odds(): checkOwn |
| Rules port | - | F4Rules.gd, F4Core.gd, F4Feint.gd, F4Bot.gd, F4Data.gd (TUNE ansCover / rhythmBlock / catchBlk / coverStep / coverGen / feintLine) | JS and GD must match (re-dump + match tests) |
| Golden path | - | fight4_screen_test: one HIGH that catches, one COVER on a 3-card lead, one feint read wrong | end to end |

Naming note: the kick deck already has a "Catch" answer (catching a body kick). The boxing reward is shown as the counter badge,
not as a new word, so the player never meets two meanings of "catch".

## Probe rows (full tables: docs/DEFENCE3_RESULT.md; raw: probe_rows.jsonl; pooled: agg.txt)
4 seeds a row; base 240 bouts, habit / think 480; each value +/- its 95% range.
| Row | Today (genTie 1) | Candidate SETc15 |
|---|---|---|
| Styles silk / iron / ghost | 41.3 / 54.4 / 54.4 (+/-7.7) | 50.0 / 47.5 / 52.5 (+/-7.7) |
| Worst pairing | ghost v silk 66.3 +/-10.4 | silk v iron 57.5 +/-10.8 |
| Early endings | 36.3 +/-6.1 | 32.5 +/-5.9 |
| always COVER (early) | - | 47.9 +/-4.5 (8.5) |
| always HIGH / LOW | 21.7 / 6.3 (240) | 25.6 / 4.2 (SET, 480) |
| block the shown zone | 41.7 (240) | 25.8 (SET) |
| always feint / never feint | 52.9 / 51.4 | 50.4 / 51.1 (SET) |
| two-step v one-step | 55.6 +/-4.4 | 53.8 +/-4.5 |
| reading v guessing (the guesser) | 24.4 +/-3.8 | 31.0 +/-4.1 (SET) |
Single switches on D2: generalship price alone takes always-COVER 59.8 -> 48.1 on the same bouts; the leak alone gives the best
styles (worst 55.0); CATCH alone keeps always-HIGH at 19.2. Kick deck: CHECK 1.1-2.2% of standing answers (bar 10%+) - fails.
