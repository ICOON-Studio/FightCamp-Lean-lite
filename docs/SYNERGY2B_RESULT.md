# SYNERGY2B - a real answer for Picked Apart, Dead Arm and Cut Off the Ring (S603, node only; table: docs/synergy2b/table.md)

## Verdict

**SYNERGY2B FAILED: no answer reaches the +5 bar on both bot levels, because the effects themselves cost the victim almost nothing
when they bite.** Cancelling an effect at the moment it bites (the "none" arm) moves the victim's win chance by only -4.1 to +4.1
points (each within about 1.5 standard errors of 0), even when the effect lasts the whole round. An answer cannot win back more
than the effect takes away unless the answer is a gift in its own right. The control shows the instrument works: 25 head damage
at the same moment reads **+17.7 ±5.9** win points.

| effect | best answer tried | premium, free choice lv1 / lv2 | premium, always answering lv1 / lv2 | effect's own cost lv1 / lv2 | what the answer does win, in the exchange |
|---|---|---|---|---|---|
| Cut Off the Ring | Side Step (a 55% + speed read: made = he punches air, counter window, the lead, he is turned onto the ropes) | +1.0 / +3.4 (tables turn), +3.2 / -0.7 (lasts the round) | -1.1 / **+6.0**; +4.9 / -2.8 | -2.8 / -2.1; +2.5 / -4.1 | lead after it 56 -> **69-70%** (lv2), net damage +1 to +2 |
| Picked Apart | Step In (the same read; made = jammed, counter window, the lead) | -2.8 / +1.0, +0.5 / -3.8 | -1.9 / +1.3, +0.9 / -0.3 | +0.7 / +4.1, +3.7 / +1.7 | lead +1 to +5, net damage +1 to +1.3 |
| Dead Arm | One-handed: lead hand +30 hit / +30 crit, clinch +20 (and with fxDur the hold ends it) | -0.7 / +1.0, -0.8 / +2.7 | - (a passive bonus: free = using it) | +2.8 / -0.7, +1.9 / -0.7 | lead after it 54 -> **62%**, net damage +2 to +2.5 |

**Reading (Claude):** the answers work INSIDE THE EXCHANGE. They win the lead (Side Step forced: 54-56% -> 69-70% at lv2), turn the
net damage of that exchange by 1 to 2.5 points, and the house bot finds them by itself 18-43% of the time. But one exchange's 1-2.5
damage is worth 1-2 win points: the control puts 25 damage at about 18, so about 0.7 points for each point of damage. The bar needs
about 7 damage of swing from one answer. These three effects, at the SYNERGY2A sizes that pass every other bar, take away about 0-2
damage of value, so their answers can't be worth 5. This is the effects' SIZE, not a missing answer. Round 4 tested whether
lasting longer fixes it: the effect held for the whole round unless answered, and its cost stayed at noise. The house bot
plays around a lost Step Back, a lost block on beats 2-3, or two lost rear cards at almost no cost.

**What is next (needs the owner: scope / taste):** either (a) make each effect bite about three times harder (for example Picked
Apart = "lower guard for 1 round" literally: his blocks -N for the round; Dead Arm = the rear hand gone until answered; Cut Off =
his punches +crit on the ropes). A bigger effect then needs a new size probe for early endings and the fixed-plan search. Or (b)
judge an answer on the EXCHANGE it lives in (lead, net damage, the bot finds it), where these answers already pay, and keep
the 5-point bout bar for mechanics that last a bout. Suggested board question: "The three effects barely hurt (cancelling one
changes a bout by under 4%), so no answer can pay 5%. Make the effects hit about 3x harder, or judge answers on the exchange they
win?" - options "Hit harder|Judge on the exchange".

Steps 3 and 4 of the brief (every SYNERGY2A bar again with the answer on, then all three with the stances O / L / S) were **NOT RUN**:
step 2's premium failed for every design. Running them would only size answers that don't pay. A dash in the table is "not run",
never a pass.

## Prior research followed
docs/SYNERGY2A_RESULT.md (its verdict: no paying answer; the probe, population and runner reused), docs/synergy2a/table.md (the
passing sizes fxCoGap 2, fxDaN 4, fxPkN 2), memory feedback_reactions_and_odds_s586 (something visible to react to, numbers on every
option: each answer shows its %), feedback_bars_must_search_s600 (no hand-made pass: the premium is a paired branch measure with its
SE and a control that must read a real swing).

## Why the instrument changed from SYNERGY2A
SYNERGY2A compared whole bouts. A victim meets a bitten exchange only 0.2-0.6 times a bout, so a whole-bout win % dilutes any answer
2-5 times. SYNERGY2B branches AT THE MOMENT: house odds bots (both men the same level, lv1 and lv2) play SYNERGY2A's population
until an effect bites. Cut Off and Picked Apart branch at his answer to the bitten lead, Dead Arm at the start of the dead
exchange. The state is copied and played out 6 times in each mode with the same dice (paired), on 48 moments a row:
- none: the effect cancelled;
- deny: he has no answer = ignoring it;
- free: the house bot may take the answer by its own look-ahead;
- force: he always answers.

SE = the paired standard error over the moments.

## The rounds (every switch default 0; docs/synergy2b/round1..4)
1. Round 1: Side Step / Step In = -hit on the first punch, a miss = his lead. Forced, it LOST 7-8 points at lv1: he gives up a
   block (70% + 3 x defence, about 88%) for a small minus, and the rest of the combination comes in.
2. Round 2: Side Step / Step In become a DICE READ like a Slip (coSide / pkIn + 3 x (speed - 5) % against the first punch). Made = a
   slip's counter window and the lead; Side Step also turns him onto the ropes. Caught = +cWrong crit. Dead Arm one-handed
   30 / 30 / 20. All premiums within noise.
3. Round 3: + THE TABLES TURN (coTurn: a made Side Step fires Cut Off on him; pkTurn: a made Step In takes his jab cards next
   exchange), + the stake coCrit 15. Also the "none" arm, which showed the effect's own cost is about 0.
4. Round 4: fxDur 10. Every effect lasts the round unless answered (a made read ends it; a hold that holds ends Dead Arm; Cut
   Off ends off the ropes). The cost stays at noise.

## In the code (all default 0 = SYNERGY2A byte for byte)
TUNE (proto/twohands/core/fight4_rules.mjs): `pkIn, pkCover, daLead, daCrit, daClinch, coSide, coTurn, pkTurn, coCrit, fxDur`.
The code is in core/fight4_synergy.mjs (the SYNERGY2B block): fxAnswers (the Side Step / Step In cards), fxAnswer, fxStop (the
read's %), fxOdds, fxClinchP, fxBanWhy, and fxDur in biting / fxLead / fxFinish / fxClinch. G.fxDeny is a probe-only field. Nothing
is ON. Nothing in Godot or the page.

## RESULT lines
RESULT: node proto/twohands/tools/synergy2b/identity.mjs -> SYNERGY2B_IDENTITY ok n=4 (80 seeded bouts: PDCOFLS, off, PDC sized, PDC+pay sized - hash-equal to synergy2a)
RESULT: node proto/twohands/tools/synergy2b/answer_check.mjs -> SYNERGY2B_ANSWER_CHECK ok=45 bad=0
RESULT: node proto/twohands/core/fight4_check.mjs -> FIGHT4_CHECK ok=179 bad=0
RESULT: node proto/twohands/tools/synergy1b_test.mjs -> SYNERGY1B_TEST PASS n=329
RESULT: node proto/twohands/tools/synergy2a/stance_check.mjs -> SYNERGY2A_STANCE_CHECK ok=37 bad=0
RESULT: answer premium probe (24 rows, 4 designs x 3 effects x 2 levels) -> no design >= 5 on both levels; control +17.7 ±5.9

SYNERGY2B FAILED: the three effects cost the victim under ~4 win points even lasting a round, so no answer can pay +5 over ignoring; the answers do pay in the exchange (lead up to +15, net damage +1..+2.5) - the owner's call: make the effects hit about 3x harder, or judge answers on the exchange
