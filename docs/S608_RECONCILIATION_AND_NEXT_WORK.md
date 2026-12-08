# Puncher's Chance — S608 Reconciliation & Next Work

**Date basis:** 8 December 2026  
**Source of truth:** `PUNCHERS_CHANCE_DESIGN_UPDATE_S608.html` (page v0.608.6; Rules 1.6 LIVE)  
**Purpose:** Reconcile the current build and owner decisions against the previously prepared MMA Duel v1.2 Combat Rebuild specification.

## Executive decision

**Do not implement the previous assistant-created v1.2 rebuild package as written.** It was based on MMACORE1/MMACORE2 and the v1.1 rules. The S608 update records a newer live ruleset (Rules 1.6), a three-place strip, a revised Read system, new ground actions, new knockdown handling, and an owner-approved delivery order. The v1.2 proposal is now a historical design audit, not the current implementation authority.

Keep the current Godot executable and web test page aligned at page v0.608.6 / Rules 1.6. Any rule change must first land in a TEST ruleset, be measured, and move to LIVE only after the owner's approval.

This document is a reconciliation, not a claim that I ran or independently verified the Godot build or its simulations. All numbers below are taken from the S608 report.

## 1. Current product truth from S608

- Product: single-player, one-on-one MMA deckbuilder fight core; four fighters: Pressure Boxer, Range Kickboxer, Chain Wrestler, BJJ Technician.
- Godot `.exe` is the product; the web page is the test bench and the spec the `.exe` copies.
- Page v0.608.6 and `.exe` are reported matched.
- Rules 1.6 are LIVE for new fights and Gauntlet. OLD 1.4 remains available; TEST 1.5 is selectable. The report says changes go to TEST first and LIVE only with owner approval.
- The current stage is to finish the fight core, then scale up fighters, then produce a two-hour `.exe`, then expose it to strangers.
- The gym career is shelved until after fighter scale-up.
- The game is to be judged as a deckbuilder, not by whether it simulates a gym-management loop.

## 2. Current measured state (reported, not independently rerun)

| Measure | Rules 1.4 | Rules 1.6 LIVE | S608 target / bar |
|---|---:|---:|---:|
| Release gates | 9/10 | 10/10 | 10/10 |
| Turns with no attack | 36% | 14% | As low as practical |
| Turns with 0 or 1 attack (“dead” by current report definition) | 73% | 57% | Not yet set |
| Read premium | +10.7 pp | +12.2 pp | At least +8 pp |
| Thinking bot beats greedy | 78% | 80% | At least 65% |
| Fighter win rates | Boxer beats all three | 47–53% | 45–55% |
| Finishes (KO/TKO/tap) | 57% | 55% | 45–60% |

Three critics rated the build 5/10, 6/10 and 6.5/10 overall. Their balance scores were all 5/10; fun scores were 5/10, 6/10 and 6/10. They won 2 of 20 single bouts and 0 of 4 Gauntlet bouts. This means bot balance gates passing does **not** establish player-facing quality or beginner accessibility.

### Evidence discrepancy to resolve

The opening summary says the Read is measured at **+14 points of win rate**, while the measured table lists **+12.2** for Rules 1.6. Keep +12.2 as the table value until the team identifies the +14 sample, matchup set, or metric definition. Do not mix the figures.

## 3. Conflict audit: old v1.2 proposal versus S608

| Area | Previous v1.2 proposal | S608 current decision/state | Required action |
|---|---|---|---|
| Source ruleset | Rebuild v1.1 content and rules | Rules 1.6 LIVE | Retire v1.2 as implementation authority; rebase all changes on Rules 1.6 |
| Strip / slots | Four hidden commitment slots | Owner ruling: strip of 3 places / 3 points; fourth place cut | Do not implement four-slot UI or timing assumptions unless current source code proves a separate four-slot internal concept |
| AP | Previous proposal froze 3 AP | Owner explicitly describes 3 points in the strip ruling | Verify terminology against `rules_v16.json`; don't assume AP equals strip places |
| Read | Previous proposal: reveal one slot, specialist reaction, proposed bonus rules | 1.6: `?` gives STRIKE/GRAPPLE tell; Read reveals exact card, enables sure counter/caught feint and a second answer; boxer combo-link fix | Preserve 1.6. Do not replace with old v1.2 Read rules |
| Reactions | New narrow reaction matrix and one token framework | Owner ruling: one answer per opponent turn, second answer after a Read | Inspect 1.6 compatibility, Read flow and Boxer fairness before changing reaction matrix |
| Dead-turn recovery | Universal basic actions, including extra basic strikes | 1.6 already has Strike From Guard for all; Basic Jab for Wrestler/BJJ; global free Jab was rejected because strikers reached 62% | Do not add old universal Basic Straight / Ground Pound blindly; use controlled experiments on current 1.6 |
| Ground graph | Explicit states and many universal escape/strike actions | 1.6 already adds Strike From Guard; ground HUD and rendered transitions exist | Reuse exact-state graph/reachability validation, but reconcile each edge with current `content_v16.json` and `rulings.json` |
| Knockdown | Old v1.2 proposal assumed prior v1.1 flow | New knockdown comeback rules are being measured: downed fighter rises with less breath, loses two strip places / a Read, head easier to hurt this round; scorer gains Momentum and a Read; three knockdowns in a round = TKO | Treat as TEST / under measurement until the owner approves a variant; don't overwrite with old rules |
| Finish/submission | Old v1.2 included threshold-4 content control and threshold-3 candidate | S608 says 1.6 finishes 55%; does not provide submission split or exact threshold in this update | Read `rules_v16.json` and the relevant result report before proposing any submission changes |
| Career | Previous v1.2 handoff retained six-fight career, bosses, Fight Camp economy | Gym career shelved; approved next stage is fighter scale-up | Do not build Career/Fight Camp/Boss economy in current sprint |
| Fighter progression | Previous spec included account, camp and career systems | Next approved work: trained moves become cards, upgrades, real belts, six fighting schools by origin | Scope the fighter scale-up only; defer broader meta systems |
| Art | Prior spec did not encode latest production restrictions | Owner: original art only; no generated art / no Ludo; no glow and no text/markers near fighters | Add these as production acceptance constraints |
| UI feedback | Previous rules audit covered refusal/fizzle reasons | S608 says every no-effect/refusal/fizzle/empty result explains why; range sentence and end-of-fight explanation still to judge | Preserve existing fixes; add remaining clarity work |

## 4. What to keep from the previous v1.2 work

These are reusable engineering ideas, not rules to copy verbatim:

1. Exact source-state and destination-state identifiers for every position card.
2. A directed-graph reachability validator that detects dead card sources, unreachable finish cards and forced-idle states.
3. Machine-readable attack/reaction compatibility coverage, but regenerated from current Rules 1.6 data.
4. Effect/status producer-consumer validation (no declared but unused status, tag, or resource consumer).
5. Deterministic replay and hidden-information tests proving the bot/log cannot inspect the opponent's hidden card, hand or draw order.
6. Regression tests for every refused card, fizzle and empty result explaining its cause.

Do **not** directly port these old v1.2 decisions:

- Four-slot commitment model.
- Universal free Basic Jab / Basic Straight / Basic Ground Pound package.
- The old Read reward and reaction economy.
- Old referee stand-up/submission assumptions.
- Threshold-3 submission change without a current 1.6 test arm.
- Six-fight career, bosses, coach and Fight Camp systems in this sprint.
- Any balance values frozen from v1.1 as if they were current Rules 1.6 values.

## 5. Current top problem: dead turns

Rules 1.6 has reduced no-attack turns from 36% to 14%, but 57% of turns still have zero or one attack. The report identifies three interacting causes:

- Most cards cover only one or two ranges.
- Range changes frequently due to movement, clinch, takedowns and stand-ups.
- The hand is seven random cards, with no way to exchange cards that do not fit.

A Range Kickboxer at CLOSE is reported dead 79% of turns. A free Jab for every fighter was tried and made strikers win 62%, so that is not an acceptable global fix.

### Required next measurement

Do not treat every one-attack turn as automatically bad. The owner explicitly asks whether one good attack plus a setup card is an acceptable turn. Split the old “dead turn” metric into:

- **Forced empty:** zero legal attack and zero useful non-attack/basic action.
- **Single-option:** exactly one legal attack and no useful setup / reposition / defence option.
- **Single-attack choice:** one attack but multiple meaningful setup, movement, resource, feint, or defensive choices.
- **Multi-attack choice:** two or more legal attacks, with meaningful target or sequence choice.

For each activation, log: range, position, hand composition, legal attacks, legal useful non-attacks, legal basic actions, card draw state, why each card is illegal, and whether a pass was forced or voluntary. Report this split by fighter, opponent, range, position, round and player/bot.

### TEST-only experiment order

Run each arm independently against Rules 1.6 LIVE baseline, using common seeds, same bots, seat swaps and unchanged fighter stats / damage / health / judges:

1. **Multi-range cards:** test a small number of cards that work at two ranges (e.g. lead jab LONG/MID; step-in strike MID/CLOSE where realistic). Measure legality and win-rate movement by fighter.
2. **Hand exchange:** test a limited discard-and-redraw option for cards that are currently unusable. The exact cost and limit are not yet owner-decided; test explicit alternatives and record the choice. Never make it a free unlimited redraw.
3. **Range as cost:** test a one-range-out-of-band attack with an explicit extra stamina cost and hit penalty. Expose both penalties before commitment. No attack should work from an anatomically nonsensical range.
4. **Two striking range bands:** only if the first three arms fail. This is a larger rules change; compare transition frequency and tactical choice, not only idle rate.
5. Test the best individual lever and the best pairwise combination. Only then create a TEST candidate for owner review.

Do not change all four levers simultaneously. A successful candidate must reduce forced-empty turns without recreating striker dominance or removing meaningful positioning decisions.

## 6. Read / hidden information — preserve and explain

S608 says every `?` now reveals `STRIKE` or `GRAPPLE`; a Read then reveals the exact card. The Read can produce a sure counter, catch a feint, and grant a second answer that turn. A Boxer-specific fix adds a link to the Boxer combo chain when a Read is made against him. The report gives +12.2 percentage points in the measured table (with the +14 discrepancy noted above).

Required checks before any redesign:

- New player can explain what the tell reveals and what remains hidden.
- Read reveals only the selected hidden card; no opponent hand/draw-order leakage.
- The second answer is exactly once per opponent turn after a successful Read, not an unlimited chain.
- A Read against a feint has a deterministic and visible resolution.
- Boxer combo-link compensation is not exploitable or a hidden exception that makes the rule hard to learn.
- Measure Read premium, number of reads, correct-read rate, reaction value, feint bait rate, and player understanding separately.

The report already says the Read is numerically strong but asks whether the STRIKE/GRAPPLE flag makes it feel pointless to new players. This is a usability test, not a reason to remove the flag.

## 7. Knockdown comeback — still a test, not a locked rule

The current S608 report describes the test model:

- Downed fighter rises with less breath and two fewer strip places.
- Downed fighter's head is easier to hurt for the rest of the round.
- Downed fighter loses a Read.
- Scoring fighter gains Momentum and a Read.
- Three knockdowns in a round cause TKO.

The existing puncher's-chance rule is reported safe with all gates held, but rare: clean knockdown in roughly 1/50 bouts, and the trailing fighter wins no more often than without it. It robbed a clear winner in only 1/140 bouts. Four variants are currently being measured, with and without puncher's chance.

Do not call the comeback mechanic successful based only on low robbery rate. For each variant report: clean knockdown rate, second-knockdown rate, comeback win rate when behind, upset rate when ahead, TKO rate, round, fighter matchup, and whether the losing fighter's decisions after rising are meaningful. Only move a variant from TEST to LIVE with owner approval.

## 8. Clarity and onboarding work already approved

Keep these as explicit release tasks:

- Range sentence each turn, e.g. “You are at MID. Your cards reach: Jab, Cross.”
- End-of-fight explanation: why the player lost, including what beat them (takedowns, range, target pressure, submissions, etc.) and what defensive/tool coverage their deck had.
- Hand visible on screen; one click to play a card.
- Empty opponent turns resolve automatically.
- Skippable intro and round cards; target around four clicks per turn (current reported average 6.6).
- First bout against simpler bot; three-step coach on turn 1; difficulty setting.
- Every refusal, fizzle or no-effect result must explain why.
- Keep hidden card identity out of combat log / debug UI shown to player.

Critics won only 2/20 single bouts and 0/4 Gauntlet bouts. Treat beginner accessibility as a measured issue, not just a tutorial copywriting task. Test first-bout completion, player win rate, number of illegal attempts, hint usage, and whether players can explain why an action was refused.

## 9. Fighter scale-up scope after the fight is locked

The approved next system is not the old gym career. It is the fighter scale-up:

- Trained moves become cards.
- Fighter upgrades.
- Real belts.
- Six fighting schools by origin.

The report does not yet define the detailed unlock tables, currency costs, card power caps, or the progression economy. Do not invent those as implementation facts. The next design task after fight lock should specify these systems, then get owner approval before coding. Preserve competitive fairness within single-player difficulty modes: progression should create build variety, not simply inflate all stats without counterplay.

## 10. Production and visual constraints

- Godot `.exe` and web test page must stay version-matched.
- Current page version is v0.608.6; Rules 1.6 is LIVE.
- Owner wants original art only; no generated art and no Ludo assets.
- MMA presentation: open-finger 4 oz gloves, bare feet, trunks; fighter-specific glove colours.
- No glow anywhere; no text or markers on or near the fighters on the stage.
- Continue fixing waiting motion and ground transitions using before/after film or stills. The S608 report says 15 of 16 standing animation pieces and 15 of the first 30 total pieces exist; don't describe animation as complete.

## 11. Source-of-truth and version rules

1. `rules_v16.json` + `content_v16.json` + `rulings.json` are the current rules/data authority according to S608.
2. Godot code under `scripts/rules/mmaduel` is the product implementation; page code under `proto/mmaduel/web` is the test bench / reference. Keep them matched.
3. Existing v1.2 assistant-created package is superseded for implementation. Mine only the reusable validators and test concepts listed in §4.
4. Rule change path: TEST ruleset -> automated/bot measurements -> owner playtest -> owner approval -> LIVE ruleset -> update `.exe` and page together.
5. Do not label a mechanic “balanced” from bot win rates alone. Require critic/player fun and depth scores >=7, and fun only after actual play, as the owner ruled.

## 12. Developer instructions — copy/paste

> Treat `PUNCHERS_CHANCE_DESIGN_UPDATE_S608.html` and the current repository's `rules_v16.json`, `content_v16.json`, and `rulings.json` as the authority. Rules 1.6 are LIVE. Do not implement the old assistant-created v1.2 combat rebuild wholesale; it is based on v1.1 and conflicts with current owner decisions (three-place strip, current Read/second-answer system, knockdown TEST rules, and current product sequence).
>
> First task: complete the dead-turn instrumentation and run the four TEST-only design arms separately: (1) multi-range cards, (2) limited hand exchange, (3) range-as-cost, (4) two striking range bands. Keep fighter stats, card damage, health and judge weights unchanged. Use common seeds, same bots, seat swaps and report by fighter/range/position. Split forced-empty, single-option, single-attack-choice and multi-attack-choice turns. Do not count every one-attack turn as dead without evaluating its other meaningful choices.
>
> Preserve Rules 1.6's Read and second-answer rulings. Do not alter LIVE. Resolve the +14 versus +12.2 Read-premium discrepancy from the source run metadata. Keep the four knockdown variants in TEST until measured and approved. Maintain the Godot `.exe` and web page in sync. After the fight reaches the owner's 7/10 depth and fun bar, work on fighter scale-up (trained moves as cards, upgrades, belts and six schools by origin). Gym career remains shelved.
>
> Deliver: exact commits, ruleset IDs, seed sets, sample sizes, per-arm metrics, fighter win rates, finish splits, dead-turn taxonomy, Read metrics, player usability results, before/after captures, and a list of changes awaiting owner approval. Do not make any unapproved rule live.

## 13. Missing evidence needed for a deeper audit

The S608 HTML references but does not embed these underlying files:

- `docs/review608/SUMMARY.md`
- `docs/TOURNEY1_RESULT.md` and `docs/TOURNEY1B_RESULT.md`
- `docs/ANSWER2_RESULT.md` and `docs/ANSWER3_RESULT.md`
- `docs/COMEBACK1_RESULT.md`
- `docs/REVIEWFIX1_RESULT.md`
- `ops/research/DESIGNREV1_COMPARE.md`
- Current `rules_v16.json`, `content_v16.json`, and `rulings.json`

This reconciliation does not invent their contents. For a card-by-card rules audit, these files and the current source are required.
