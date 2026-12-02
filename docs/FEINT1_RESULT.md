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

## CLINCH2 - the clinch redesigned (owner: "THEN YOU HAVE NOT DESIGN THE MECHANISM CORRECTLY")
He was right: the clinch's only reward was the lead, so with his ruling it was a dead card (0.2 a bout) and the balance had
rested on a side effect (both men +2 stamina, which Iron lived on). Redesign = what holding is in boxing, a SURVIVAL move:
it stops his combination, the referee breaks them at Mid, ONLY the man who held gets his breath (clinchNoBack 2,
clinchBack 3) and clears his head (clinchHead N), the leader keeps the lead (clinchLead 0, his ruling), and holding has a
price - the referee warns at the 2nd hold of a round and takes a POINT at the 3rd (holdWarn 3). The bot prices a lost
point (BOT.ded 15). Commit 49a2ee0a6; no-tune sim identical, check 105 ok.
Study (feint B cap 1 in every run, n=60 a pairing, seeds 30-33, `ops/research/s593_clinch/study/`), Silk / Iron / Ghost:
| | s30 | s31 | s32 | s33 | clinches a bout |
|---|---|---|---|---|---|
| feint only, old clinch | 52/54/44 | 52/51/47 | 59/45/46 | 48/51/51 | 1.5 |
| his ruling alone | 56/42/51 | 51/43/55 | 63/44/44 | 54/45/51 | 0.2 |
| **CLINCH2, head 4** | **53/48/49** | **57/43/50** | **57/51/42** | **51/51/48** | **1.7** |
| CLINCH2, head 6 | 60/42/48 | 60/42/48 | 59/42/49 | 51/50/48 | 2.7 |
| CLINCH2, head 8 | 53/47/50 | 63/38/49 | 55/51/44 | 58/48/45 | 4.0 |
| head 6, warning at the 1st, point at the 2nd | 58/40/53 | 62/43/46 | 61/42/46 | 50/52/48 | 2.1 |
CLINCH2 head 4: pairings 47-62 (Silk v Iron 62 on s31; the feint-only base has 60), fixed lines 9-11% (base 12),
early 27-37%. CHOSEN: `clinchLead:0, clinchNoBack:2, clinchBack:3, clinchHead:4, holdWarn:3` with the feint
`feint:1, feintOpen:2, feintCap:1`. Goes ON with the page wiring (the page and version.js are ANSWERPICS1's today): the
referee's warning and point need an effect (fx.js), the feint a card.
