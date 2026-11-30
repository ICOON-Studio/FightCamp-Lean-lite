# CUTLIST_S585 - the cut list for the owner's OK, and what the cuts do (measured)

Owner, S585, on the plan CORE_SCOPE_S584.md: "Yes, do the cut list". This page is that list (phase P0), checked line by
line against the code that runs today (`proto/twohands/core/core2_rules.mjs`), with two measurements beside it.

## The list in three lines
- KEPT (14): two cards in a beat and their order · left and right hands · a guard alone holds for the exchange · the
  guard bar and the guard break · a punch at a man stepping in +2 · a Slip or Roll set for the wrong punch +2 · the
  counter +4 · the faster punch lands first and stops a heavy one · long arms · Walk In · the Feint · the ropes and
  Circle Out · 3 rounds of 6 exchanges scored 10-9 · you see the kind of one of his beats.
- CUT (7): the broken guard x1.5 · a punch thrown alone leaves you open (+1 to him) · body punches +2 behind a high
  guard · the head after the body +2 · a missed heavy punch costs guard · heavy hands +1 · the resting pile for heavy
  punches. Folded into one visible thing (3): the two "you threw nothing" bonuses (guard, stamina) are gone - one number
  each; body damage draining stamina becomes a MARK on the body bar (past it, every step costs 1 more).
- CHANGED (1) + what it brings: the 12-card deck and its draw go. Everyone holds the same seven basics (Jab, Cross,
  Left Hook, Body Jab, Guard, Slip, Step) plus the cards of his style, all of them every exchange, each punch once an
  exchange. NEW with it (the plan's C, E, F): MOMENTUM, the two HURT marks, the KNOCKDOWN.

S584 told him "4 folded, 6 cut": a miscount of its own table. The table has 7 cut and 3 folded (25 = 14 + 7 + 3 + 1).

## Two things in the list that touch what he asked for before (his call)
1. THE FOUR GUARD CARDS BECOME TWO. S582 he asked "why i have only right hand up option ?" and got Right Hand Up, Left
   Hand Up, Right Elbow In beside High and Low. In core3 a Guard is High or Low; put on a punch it is the FREE hand by
   itself (your right punches, your left is up). Alone, a side guard was always worse than High Guard, so nothing a
   player would pick is lost - but it is his idea being folded, so it is asked.
2. EACH PUNCH ONCE AN EXCHANGE. One Jab card, one Cross card: a line of four beats needs four different punches (the
   out-fighter's Stiff Jab is his second jab). The old deck let the out-fighter hold three jabs.

## Measurement 1 - the cuts ALONE, on today's fight (core2, 4 seeds a bot, 80 to 120 bouts a style and seed)
| what | stronger bot Silk / Iron / Ghost | default bot | bouts ending early |
|---|---|---|---|
| today | 38 / 61 / 52 OUT | 42 / 55 / 52 | 15% / 5% |
| the 7 cuts + 3 folds, nothing new | 23 / 72 / 55 OUT | 35 / 62 / 54 OUT | 2% / 2% |
| the same + the punching hand guards nothing against power punches | 39 / 58 / 53 OUT | 54 / 46 / 50 | 9% / 5% |
Reading: the hidden bonuses were holding the out-fighter up and making the few finishes there are. Cutting them and
adding nothing makes the fight WORSE (the out-fighter wins 18% against the pressure fighter on the stronger bot). So the
cut list cannot be shipped into core2 by itself: the new parts have to carry the fight. That is core3.
Files: ops/research/s584_core2/silk_*_bare_0_openBody_0_*.txt; `python ops/research/s584_core2/table.py bare_0`.

## Measurement 2 - core3 (the cuts + the seven basics + momentum + the hurt marks + the knockdown)
Bars set by the plan (P1): every style 42-58, every pairing 40-60, 25-40% of bouts ending early, under 35% of punches
blocked, under one beat in ten with nothing happening. Four seeds a bot, 120-180 bouts a run; core2 today for comparison.
| what | stronger bot Silk / Iron / Ghost | pairings S v I, S v G, I v G | default bot | pairings | ending early | draws |
|---|---|---|---|---|---|---|
| core2 today | 38 / 61 / 52 OUT | 24 / 42 / 48 | 42 / 55 / 52 | 43 / 39 / 56 | 15% / 5% | - |
| core3 first build (1 momentum at the start) | 54 / 45 / 52 | 56 / 52 / 45 | 55 / 41 / 53 OUT | 59 / 52 / 42 | 42% / 34% | 9% / 10% |
| core3 as it stands: 2 momentum at the start, the remembering bot (8 seeds a bot) | 53 / 47 / 50 | 56 / 50 / 51 | 53 / 46 / 51 | 59 / 47 / 52 | 45% / 34% | 11% / 13% |
AGAINST THE BARS: styles and pairings IN on both bots (Silk v Iron is the widest, 59 on the default bot); punches
blocked IN (23-24%); a random line IN (0-1%). OUT: bouts ending early on the stronger bot (45%, bar 40; 34% on the
default bot), beats with nothing happening (10-11%, bar under 10). No bar was set for draws: 11-13% is high.
THE FLOOR LINES (a line that never thinks, against the bot; default bot, 135 bouts a run): random 0%, step-in-and-punch
0%, rush 0%, counters only 7%, and "hold the guard, throw one punch" 2% - but only since the bot REMEMBERS. Before that
the same line won 41-63% (mean 51%) while the style table looked perfect: the bot never punished one predictable punch.
A hand-written answer (body jab, then slip his punch) beat that line 100%, so the hole was the bot, not the rules; the
bot now expects a repeat (`BOT.memory`: one guess in six is his last line, three in six once he has played it twice).
With the memory off the older runs reproduce to the digit (`tune=bot.memory:0`).
Candidates that did NOT help (all 4 seeds a bot; `python ops/research/s585_core3/table.py`):
- three knockdowns to win instead of two: balance the same (56 / 44 / 50, 54 / 46 / 51) but only 11% / 8% of bouts end early.
- momentum scarcer (1 an exchange): the pressure fighter drops to 39 on the default bot (he needs it for his heavy punches).
- the hurt marks OFF: 52 / 46 / 52 and 54 / 42 / 54 - no measurable difference from ON. They cost one rule and change
  nothing the bots can feel; kept in the try-out only as something the player SEES, and named to the owner as a cut candidate.
- Walk In cheaper (2 stamina): helps on the stronger bot only (52 / 54 / 45), not on the default one (56 / 41 / 53).
- Walk In cheaper AND the heavy punches at 1 momentum: the pressure fighter beats the counter-puncher 61 / 60, 53% / 44% early. OUT.
- the pressure fighter's cardio 5: no change (52 / 46 / 52, 56 / 42 / 52).
- a level bout goes to the man who did more damage: draws 0-1% but the pressure fighter 41 / 39 (he wins by knockdowns,
  not by volume: in Silk v Iron the out-fighter wins the rounds 40 to 13 and the bout only 55-45). OUT - draws stay 9-11%.
Other reads (stronger bot / default bot): knockdowns 1.4 / 1.3 a bout (four in five from a counter), punches blocked
23% / 24% (core2: 43%), beats with nothing happening 10% / 11-12% (bar: under 10 - at the line), exchanges begun with no
momentum 13% / 12%.
What the read-out per pairing says (`core3_why.mjs`, default bot): the men win in different ways. The out-fighter throws
27 punches a bout to the pressure fighter's 20 and wins on the cards; the pressure fighter wins by knockdowns. His heavy
punches rarely land (Overhand 0.5 of 2.9 thrown a bout, Uppercut 0.1): they are stopped by a faster punch or fall short.
That is the weakest part of core3 today - his loud cards are not his finishers, the Slip-and-counter is everyone's.

## What core3 is, rule by rule (proto/twohands/core/core3_rules.mjs - core2 is untouched and still the page he plays)
THE TABLE - every bonus in the fight is one of these five rows, and the page will show the table:
1. A guard stops the punches of its side. The hand that punches guards nothing against a cross, a hook or a heavy punch.
2. The faster punch lands first; a faster punch that lands stops his heavy one.
3. A Slip beats straight punches, a Roll beats hooks: he misses, and your punch behind it is a COUNTER (+4). Set for
   the wrong kind, his punch lands +2.
4. A Feint uses up his Slip or Roll.
5. A punch thrown at a man stepping in lands +2.
MOMENTUM (0 to 3, shown by each name; you start with 1): a Jab, Body Jab or Stiff Jab that lands or is blocked earns 1;
a punch you block earns 1; at most 2 an exchange. Left Hook, Right Hook, Left Body Hook cost 1; Overhand and Uppercut
cost 2. You plan with the momentum you hold when the exchange starts.
HURT SHOWS: head bar under half - your punches are one speed slower; body bar under half - every step costs 1 more.
THE KNOCKDOWN: a counter to the head that is not a jab, or a heavy punch that lands on a man who is punching. The round
ends at once, 10-8. Two knockdowns win the bout.
STYLES: out-fighter - long arms; Stiff Jab (stops a man stepping in, landed or blocked), Circle Out (on the ropes it
turns him), Feint. Pressure fighter - Walk In (a step behind a high guard); Overhand, Uppercut, Left Body Hook.
Counter-puncher - his counter lands +2 more; Roll, Right Hook, Left Body Hook.

## Tools
`node proto/twohands/core/core3_sim.mjs n=30 seed=410 reveal=1 show=one [N=200] [tune=...]` ·
`node proto/twohands/core/core3_why.mjs n=20 seed=420 N=200` (per pairing) ·
`sh ops/research/s585_core3/run_round.sh "<cand> <cand>" 5` then `python ops/research/s585_core3/table.py`.
