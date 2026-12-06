# Dola's "MMA Duel - Master Design Spec v0.1" read against Puncher's Chance (S606, 7 Dec 2026)

Source: C:\Users\user\Dola\chats\2026-12-07\new-chat\MMA Duel - Master Design Spec v0.1.md (674 lines, the owner's chat with
Dola). Read whole by Claude. A from-scratch PvP card game (ranked, MMR, season pass, packs), not briefed with our game.

## Verdict
A clean document, a different game. Fit to ours about 4/10; three ideas worth taking, two rule holes, most of the back half
(ranked, server, season pass, packs, dust, D1/D7 targets) is free-to-play live service and does not apply to a single-player
Steam gym game.

## Take
1. DEFENCE IS A CARD YOU MUST HOLD AND PAY FOR, AND A BLOCK NEVER WINS THE TURN. Its Guard is a reaction card from a 5-card
   hand (Cover Up 0, Shell 1 + rests a turn); turn order is fixed, so blocking saves damage and takes nothing. Our block is a
   free answer always on offer and it steals the lead - QFORMAT1 + LOCK3 found exactly that is the dominant answer (blind block
   73-77%; LOCK3 blockLead 2 = "a block saves the damage, not the exchange" drops the fixed plan 71.7 -> 61.5, 58.8 with the
   bot's zone switch). Next LOCK round: blockLead 2 + a block that costs (stamina or a guard card that rests).
2. RANGE TRACK + CONTROL for MMA later (striking / clinch / ground, one shared position, control = +1 stamina, round points,
   finishes). The simplest MMA shape seen so far; goes to ARTS_SCOPE_S601 as the reference for "MMA as their sum". Not before
   the boxing fight is locked.
3. GAUNTLET WITH A CORNER TEAM: 8 fights, a rival, a boss with a rule twist, a champion; relics are staff (Cutman +HP,
   Analyst sees the hand once a round, Strength Coach +power on clean hits). Fits RUNDESIGN (4 fixed bosses, Q-427) and the
   money ask (Q-428): staff you hire = the run's relics.
Also: a finish-rate band (20-30% of bouts) and a hard cap on keywords (10, each on 3+ cards, one sentence each).

## Do not take
- "No dice": the owner asked for hit %, crit and odds on every option (S586). Keep the odds, keep them shown.
- PvP ranked, server authority, season pass, packs, dust crafting, retention metrics: not our game.
- Its balance bands (fighter 45-55%) would have passed our broken builds twice (S600): a pass also needs the grid search for
  the best fixed plan. Its doc has no such test.

## Holes in it (if it were built)
- KO needs "Control at Striking or Clinch", but Striking has no Control (3.2) - KO only works in the clinch; the Boxer's
  "Check Hook KO at Striking" can never fire.
- A contest uses the contester's highest Base "revealed this exchange": the player who acts first moves against power 1, so
  any Base 2+ move always wins - initiative decides range.
- Hand draws back to only 2 a turn with reactions held from it: very few choices a turn; "Feint" is just +2 power.
- Wound and Staggered are two names for one card; "implementation-ready" numbers have no simulation behind them.

# v1.0 "MASTER_DESIGN_SPEC" + Coding Starter Kit (second read, S606)
Owner: "who gives a shit about the gym we are doing a deckbuilder now" - judged as a deckbuilder only.
Files: C:\Users\user\Downloads\MASTER_DESIGN_SPEC.md (1706 lines; the .docx and the kit's copy are the same text),
MMA_Duel_Coding_Starter_Kit_v1.0.zip (unpacked to scratch, not into the repo: 26 JSON data files, 10 schemas, validator,
28 acceptance scenarios, backlog, agent handoff). Its validator ran clean: 50 cards, 4 fighters, 4 legal decks, 26 handlers.
It is a spec + data, no engine and no simulation: every number is a guess (it says so).

## Verdict: 7.5/10 as a deckbuilder design on paper - far better than v0.1, the best rules base we have been handed
- It fixes OUR core flaw by construction: the defender gets ONE Reaction Token per enemy activation (3 AP of attacks, one
  answer), defence cards are cards in hand that cost stamina, an unanswered attack just lands. Our fight's free block on
  every lead (QFORMAT1 / LOCK3: 72-77% for one fixed plan) cannot happen there. The choice is WHEN to spend the one answer.
- Head 18 / body 20 / legs 16 health zones = a natural fit for click-the-body. RATTLED / WINDED / LIMPING thresholds.
- Range LONG/MID/CLOSE + clinch control + 6 ground positions with a transition graph and an exit from every state = his
  ground ask (escapes as step sequences) in card form. Submissions as a 0-3 threat track.
- AP 3 + stamina 10 + momentum 3 + fatigue 6: four clocks, each with a clear job. Cooldown zone = our resting cards.
- Three judges with different taste (striker / grappler / balanced) = his "judges with taste".
- Career Circuit = 8-fight roguelite run (map nodes, shop, medical, coach perks, injuries, ascension) = RUNDESIGN.
  Fight Camp (17.3) = the gym as a horizontal hub (training room, film room, coaching corner) - more choices, never stats.
- Data-first: every card a JSON record, a closed list of 26 effect handlers, unknown effects rejected at load.

## Risks (only a simulation settles them)
- Offence-heavy: 3 AP v one answer; at Head 18 and 2-3 damage a punch, early KO may dominate (its own target: most fights go
  late). Stamina recovery (1-3 an activation) is the brake - unmeasured.
- Fully deterministic, results shown: the reaction pick can become a table lookup; the read lives only in the hidden hand
  and the feint (BAIT_REACTION_WINDOW). The owner asked for odds on every option: show the margin (full / partial / fail).
- First-activator edge with alternating activations (it alternates per round; still measure).
- Its balance targets have no fixed-plan grid search (our S600 lesson): add ours before trusting any pass.
- Scope: online, ranked, social, 8 fighters, 100+ cards. The MVP block (Training Lab, Quick Fight, Career Circuit, 4 fighters,
  50 cards, save/load) is the right size; the rest is later.

## What we would keep from our fight on top of it
The ? strip as the enemy's intent (his next activation half-hidden, uncovered by reads), click-the-body to aim zones, the
4-slot boards, our odds panel and no-glow look rules, Fight4's art and films.

## Proposed next step (Claude's call, pending his scope answer)
MMACORE1: build its combat kernel headless in JS beside our core (proto/), load the kit's JSON as is, play the 4 starter
decks bot v bot + our fixed-plan grid search; bars: fighter 45-55, best fixed plan <= 60%, finish rate and round of finish
reported. 2-3 days for a worker. Then he decides whether it replaces the Fight4 core.
