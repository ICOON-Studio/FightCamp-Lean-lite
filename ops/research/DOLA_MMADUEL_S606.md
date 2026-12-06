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
