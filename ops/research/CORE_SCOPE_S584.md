# CORE_SCOPE_S584 - the fight a player can read: fewer rules, all of them on the table (plan for the owner's approval)

## Why (the verdict this plan follows)
- The owner, S584, on the fight page: "i click fight and it stuck"; "why did you created an attack+guard card ? what
  happened to the card combination ?"; then: "how much do you rate the rules of the tabletop games i gave you earlier and
  how much do you rate your rules?" - and a third rulebook to check (Cage Match).
- Ratings (RULEBOOKS_S583.md, CAGEMATCH_S584.md): Boxing: the Game 8, Cage Match 7.5, MMA Combat Card Game 6.5, OURS 5.5.
- Measured on ours (S583, S584): about 5% of bouts end early on the default bot; the out-fighter wins 38% on the stronger
  bot; 46 tuning switches; EIGHT damage bonuses are ON and printed on no card (open +1, walked onto +2, open body +2, head
  after body +2, read wrong +2, counter +4, broken guard x1.5, heavy hands +1); two styles could only be balanced by adding
  another rule each session (S582 reach, S583 punch-then-guard, S584 two more candidates).
- The three tabletop games share what ours lacks: the result of a turn is read from the two cards shown, in a second.
THE METHOD WAS WRONG: I balanced by adding a rule a session and measured the bots, not what a player can read.

## What stays (the owner's own ideas - none of the three games has them)
1. Two cards in one beat, and their order decides the beat (step then punch, punch then guard, slip then punch).
2. Left and right hands: the hand that punches is not the hand that guards.
3. Distance on the ring line (Close / Mid / Long), the ropes.
4. Both plan in secret; you see the kind of ONE of his beats before you commit your cards.

## What changes (each with where it comes from)
A. WHAT BEATS WHAT, IN VIEW (Cage Match's grid, Boxing: the Game's triangle). One small table on the page, the same words
   on the cards: a guard stops the punches of its side; a faster punch lands first; a read (slip, roll) beats its kind of
   punch and loses to the other; a feint beats a read and a guard set for it; a step in loses to a punch thrown at him.
   Every bonus that is not in that table or printed on a card is CUT or FOLDED into a card's own number.
B. SEVEN BASICS FOR EVERYONE (Cage Match). Jab, Cross, Hook, Body shot, Guard, Slip, Step. A style = three loud cards of
   its own and one trait (the out-fighter's reach, the pressure fighter's walk-in, the counter-puncher's counter), not a
   different deck of basics. Fewer cards in front of the player: about seven, never thirteen.
C. MOMENTUM (Cage Match's focus, Boxing: the Game's tokens). A jab that lands or is blocked, and a clean block, earn 1;
   heavy punches and a style's loud cards SPEND it. It replaces the cooldown pile, the idle stamina rules and the "bare
   punch" penalty with one visible counter - and it is why you throw the light punch.
D. A BLOCK THAT ANSWERS (both games). A beat where you only block is not dead: it earns momentum (C) or the first punch of
   your next beat is faster. No more beats where nothing happens.
E. HURT SHOWS (Cage Match's marked tracks). Past a mark on the head bar your punches are one speed slower; past a mark on
   the body bar every step costs more. This is the ONE "connected mechanic"; rocked / legs / tired / the 1-2 are retired.
F. FINISHES. A knockdown every style can score (the landed counter, or a heavy punch on a punching man), target: 25-40%
   of bouts end before the last bell.

## Phases (each ends on something the owner can see; nothing new goes ON in core2 meanwhile)
P0. THE CUT LIST - one page: every rule and number of core2 today, marked KEEP / FOLD INTO A CARD / CUT, with the reason.
    The owner approves the list (board question). Half a session.
P1. GREYBOX core3 (proto/twohands/core/core3_rules.mjs + bots; core2 untouched and still playable): A-F as plain rules.
    Read per PAIRING with core2_why's read-out, both bots, 4+ seeds. Bars: every pairing 40-60, every style 42-58, 25-40%
    stoppages, a random line under 10%, under 35% of punches blocked, no beat in ten with nothing happening.
P2. THE PAGE - the same screen as v0.584.2 (beats built from cards, one of his beats shown), plus the what-beats-what
    table in view, a momentum counter by each name, and each beat's result as ONE line that names the two cards.
    Played in Edge at his window sizes before he sees it (core2_page_play.py, core2_page_random.py).
P3. TWO FRESH CRITICS (one code-checked) at 8 on depth and 8 on play, each drawing their 10/10; then his play.

## P0 - THE CUT LIST (draft, S584; from proto/twohands/core/core2_rules.mjs as it runs today)
| # | Rule in the fight today | Printed anywhere? | Verdict | What it becomes |
|---|---|---|---|---|
| 1 | Two cards in a beat; the order decides it (step-punch, punch-step, guard-punch, punch-guard, slip-punch) | Rules panel, beat tooltip | KEEP | the heart of the game (yours) |
| 2 | The hand that punches is not the hand that guards (a guard on a punch becomes the free hand) | Rules panel | KEEP | and made whole: a guard held from an earlier beat also opens on the side of the punching hand (measured S584) |
| 3 | A guard alone in a beat holds to the end of the exchange | guard tooltip | KEEP | with rule 2 |
| 4 | Guard bar (6): each blocked punch takes some; at 0 the guard breaks | the bar | KEEP | the bar stays |
| 5 | A broken guard: the next clean punch does x1.5 | nowhere | CUT | being open is the price |
| 6 | Guard comes back 3 an exchange, +2 more if you threw nothing | nowhere | FOLD | one number: 3 |
| 7 | A punch thrown alone leaves you open: his punches +1 | Rules panel | CUT | momentum is the reason to combine |
| 8 | Stepping in onto his punch: +2 | Step In tooltip | KEEP | a row of the table: a punch beats a step in |
| 9 | Body punches +2 while his High Guard is up and the body is not covered | High Guard tooltip | CUT | the body is simply open |
| 10 | The head after the body: +2 on the next head punch | nowhere | CUT | a style's combo card instead |
| 11 | A Slip or Roll set for the wrong kind of punch: that punch +2 | read tooltip | KEEP | a row of the table |
| 12 | A read that makes his punch miss, then your punch: +4, one speed slower | read tooltip | KEEP | and it is the knockdown (F) |
| 13 | The faster punch lands first; a landed faster punch cancels his slow one | Rules panel | KEEP | a row of the table |
| 14 | A heavy punch that misses costs you 2 guard | nowhere | CUT | |
| 15 | Power 8 or more: heavy punches +1 | nowhere | CUT | nobody has power 8 |
| 16 | Body damage also takes stamina (a third of it) | nowhere | FOLD | "hurt shows" (E): past the mark on the body bar every step costs more |
| 17 | One stamina pool; +3 back an exchange, +2 more if you threw nothing, +6 between rounds | the bar | FOLD | +3 an exchange, +6 a round; the idle bonus goes |
| 18 | Heavy punches rest 1-2 exchanges after use (the cooldown pile) | "Resting" line | CUT | heavy punches cost momentum (C) |
| 19 | A hand of 7 from a 12-card style deck, plus two steps and four guards always there (13 cards in view) | the hand | CHANGE | 7 basics always there + 3 cards of your style |
| 20 | Long arms: straight punches reach one tile further | the reach number | KEEP | the out-fighter's trait, printed on him |
| 21 | Walk In: a step behind a high guard for that beat | its tooltip | KEEP | the pressure fighter's loud card |
| 22 | Feint: his Slip or Roll is used up on it; only together with a step | its tooltip | KEEP | a row of the table |
| 23 | The ropes; Circle Out moves you a tile off them | its tooltip | KEEP | Circle Out turns him (measured S584) as the out-fighter's card |
| 24 | 3 rounds of 6 exchanges, 10-9 by damage, a knockout at 0 | Rules panel | KEEP | plus the knockdown, 10-8 (F) |
| 25 | You see the kind of ONE of his beats | step 2 | KEEP | yours |
| 26 | Eleven switches that are OFF (rocked, legs, tired, the 1-2, the liver, caught on the way out and five more) | - | RETIRE | only the knockdown and the jab that stops a step in are carried into core3 |
Count: 25 live rules -> 14 kept as they are, 3 folded into something visible, 7 cut, 1 changed (S585 recount of the table above: rows 5, 7, 9, 10, 14, 15, 18 are cut, rows 6, 16, 17 folded; S584 wrote '4 folded, 6 cut'). Of the eight damage
bonuses that are ON, three stay (8, 11, 12) and each is a row of the table.

## Kept as evidence, not switched on (S584 sweeps, 8 seeds a bot, ops/research/s584_core2)
| rule (core2 switch) | stronger bot S / I / G | default bot S / I / G | bouts ending early |
|---|---|---|---|
| today | 38 / 61 / 52 (4 seeds) | 42 / 55 / 52 | 15% / 5% |
| the punching hand guards nothing against a cross, hook or heavy punch (handsBusy 1, busyVs 1) | 47 / 54 / 49 | 55 / 46 / 49 | 27% / 17% |
| a jab stops a man stepping in, even on his guard (jabStop 2) | 47 / 53 / 50 | 56 / 46 / 48 | 6% / 4% |
| Circle Out on the ropes turns him (pivot 1, 4 seeds) | 46 / 53 / 52 | 56 / 46 / 48 | 10% / 5% |
The first one is rule 2 of "What stays" taken seriously, fixes the weak style AND triples the finishes: it goes into core3
as a base rule. The other two are candidates for the out-fighter's own cards.

## Feedback loops
- Momentum earned by landing feeds heavier punches, which feed more landing: cap = a maximum of 3 held, spent on use.
- Hurt (E) makes a man slower, which gets him hit more: cap = one step per bar, never stacked, and the knockdown rule ends
  the round before it snowballs.
- A block that earns momentum feeds more blocking: cap = 1 a beat, and the guard meter still breaks.
- One-rep trial before any full probe: 60 bouts on the default bot, read by hand with core2_why's read-out.

## Not in this scope
The career, kicks, the league, the 3D fight, online play. FightCamp stays parked (fight first).
