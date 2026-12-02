# FEINT1 - the Feint card in the new fight (S593, Claude in session; the worker launch was refused by the permission check)

Owner (S593): "where is the feint card ?". Built in `proto/twohands/core/fight4_rules.mjs` (TUNE `feint`, `feintCost`,
`feintOpen`, `feintPen`, `feintCap`; `feintBeat()`), `fight4_bots.mjs` (feint plans; the defender's look-ahead GUESSES a
feint from `feintRate` - his feints / his leads of 2+ - it never sees the flag), `fight4_habits.mjs` (habit `feinter`).
With no tune the sim is byte-identical (`fight4_sim.mjs n=10 seed=30 level=1 lines=0`, diff = the seconds only);
`fight4_check.mjs` -> `FIGHT4_CHECK ok=105 bad=0`. Commit 9882fb86a.

## The rule
A plan of two or more punches may open with a FEINT: the first card is SHOWN as that punch (the answer is picked against
it) but not thrown; it costs 1 stamina instead of the punch. Against it:
- a Slip or Roll BITES: variant A (`feintOpen 1`) - the punches after it meet no defence; variant B (`feintOpen 2`) - his
  slip / roll stays but at -15 against them;
- a Block holds (the feint cost him 1 and a slot); a Trade or a Clinch goes on as usual.
`feintCap 1` = one feint a round for each man.

## One-rep trial (seed 30, Silk v Iron, `ops/research/s593_feint/trial.txt`)
"Silk's Body Jab was a FEINT: Iron did not bite" (Block high) -> the Check Hook is blocked as usual; "Silk's Body Jab was
a FEINT: Iron's slip goes on empty air" -> the Stiff Jab lands. Both bots feint (10 feints in two bouts).

## Numbers (level-1 bot; habits n=80 seed 30, sims n=30 seeds 30 / 31; files `ops/research/s593_feint/`)
| tune | readLine habit | feinter habit | styles s30 (Silk/Iron/Ghost) | styles s31 | early |
|---|---|---|---|---|---|
| none (main) | **53** (Silk v Iron 64) | 45 | 48 / 46 / 56 | 64 / 42 / 44 | 31-34 |
| A, no cap | 25 (a trap) | 40 | 53 / 48 / 48 | 56 / 48 / 47 | 30-31 |
| A, cap 1 | 42 | 50 | 45 / 48 / 58 | 57 / 48 / 46 | 28-30 |
| B, no cap | 26 (a trap) | 43 | 57 / 47 / 46 | 59 / 43 / 48 | 36-38 |
| **B, cap 1** | **44** | **48** | **49 / 53 / 48** | **51 / 51 / 48** | 40-41 |
B cap 1, seed 30: pairings 48 / 50 / 53; fixed lines 0-10% (combo 10%).

## Verdict
**B with one feint a round** (`feint:1,feintOpen:2,feintCap:1`) meets the bar: the man who always reads the first punch
falls 53 -> 44, always feinting is not a new hole (48), styles 48-53 on both seeds, pairings 48-53. Early endings 40-41%
sit on the bar's top edge (25-40) - watch it. Without the cap a feint is too strong: always reading becomes a 25% trap.
NOT turned ON yet: the page (`fight4.html`, owned by ANSWERPICS1) cannot show a feint or let the player play one; ON
together with the page wiring (FIGHT4CLEAR1 / CARDHUD1). Before that, per the 8/8 rule: two fresh critics on it.

Card text for the page (plain, owner S582): **Feint** - "Show a punch, throw nothing. If he slips or rolls, your next
punches are -15 to slip. Once a round. Costs 1 stamina." The answer cards need nothing new: the feint looks like a punch.

## His clinch ruling (same session, `ops/research/s593_clinch/`)
"the guy who clinch should not have the lead" = `clinchLead:0` (the leader keeps it). Alone: Silk 48-64 -> 58-72, Iron
42-50 -> 36-40 (4 runs, both bots). Cause, measured: with no lead in it nobody clinches (1.5 -> 0.3 a bout) and every
clinch gave BOTH men +2 stamina - Iron (cardio 4) lived on that refill. Tried with feint B: Iron 37-43; + iron.cardio 5:
Iron 55 but Ghost 41-45; + the clincher's own breather (clinchNoBack 2, clinchBack 3): 35-62, noise. Next: a 4-seed,
n=60 study of a counterweight before it goes ON (CLINCHLEAD1).

FEINT1 DONE
