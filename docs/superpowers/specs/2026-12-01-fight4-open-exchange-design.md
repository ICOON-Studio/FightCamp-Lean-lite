# fight4 - the open exchange (design, S587)

Source: `ops/research/FIGHT_SCOPE_S586.md` (the plan the owner approved, Q-S294-362 "yes build") and the mock
`docs/mockups/s586/fight4_mock.png`. His words decide ties: "the issue is not its a guess the issue is there nothing to
react to other step back to save helath or stamina"; "i want to see critical damage ,crit chance, etc"; "depth and ease
of access". Numbers below are the greybox's starting values (`proto/twohands/core/fight4_rules.mjs`, `TUNE` and `CARDS`);
the measured table at the bottom replaces them when a round moves one. Research it follows: CARDREF1 (the two reference
games nearest to ours make the defender answer a card he can SEE and hang the bout on the lead), LUCK_SKILL_S585 (the
hidden pick is the whole fight), S579 (showing everything with nothing uncertain is solved), GENRE1 first pass (facts
to reason from, unequal risks).

## 1. The bout
- 3 rounds of 10 exchanges. One exchange = one man LEADS (builds a combination), the other ANSWERS what he sees, the dice
  are rolled punch by punch in view, at most ONE reaction window opens, then the lead is settled for the next exchange.
- Ring: 9 tiles in a line, the men start 3 apart (Long) with three tiles behind each. Ranges: 1 Close, 2 Mid, 3 Long, 4 out of reach.
  A man on the last tile has the ropes behind him.
- Ends: head or body bar at 0 (knockout / body shot), three knockdowns, or the judges: the judges SCORE CLEAN PUNCHES BY
  WEIGHT (S588: a light punch 1, a medium punch 2, a heavy punch 3, a crit one more): the round goes 10-9 to the man
  with more points, 10-8 with a knockdown more; level on rounds = more damage over the bout. (S587 counted every clean
  punch as 1: the out-fighter's way to win, but a man who only blocked beat the pressure fighter 80-95% on the cards.
  Weight scoring keeps the out-fighter's way and is the flattest table measured: ops/research/FIGHT4BAL_S588.md.)

## 2. The boxer (every attribute is a number on a card)
| attribute | what it changes |
|---|---|
| Power | damage: light +0/+1, medium and heavy more (`(Power - 4) x weight / 4`, rounded down); crit damage +5% a point over 5 |
| Speed | hit % +3 a point over HIS Speed; who leads in round 1 and after a clinch; step back % (46 + 3 a point) |
| Timing | crit % +3 a point over 5 |
| Defence | block % (70 + 3 a point), slip and roll % (30 + 4 a point) |
| Chin | crit % against him -2 a point over 5; head bar 110 + 2 a point; holds a knockdown at 12% a point |
| Body | body bar 55 + 2 a point |
| Cardio | stamina 10 + 3 a point; 2 a point back between rounds |
Bars: Head, Body, Stamina, Guard (6). HURT marks at half of Head and half of Body.
Stamina: +1 back each exchange (none when the body is hurt), 2 x Cardio between rounds. TIRED at 3 or less: his hit % -15.
(Measured S587: with a small flat tank the heavy hitter did a third more damage for the same stamina and won 60-70%.)
Guard: +2 back each exchange, full each round.

## 3. The punches (base numbers; the card shows them against THIS man as he stands now)
| punch | costs | weight | reach | damage | hit % | crit % | line / target |
|---|---|---|---|---|---|---|---|
| Jab | 1 | light | Close, Mid | 3 | 84 | 5 | straight / head |
| Body Jab | 1 | light | Close, Mid | 2 | 84 | 5 | straight / body |
| Cross | 2 | medium | Close, Mid | 5 | 74 | 10 | straight / head |
| Left Hook | 2 | medium | Close | 7 | 70 | 15 | hook / head |
| Stiff Jab (out-fighter) | 1 | light | Close, Mid | 3 | 80 | 5 | straight / head; lands = he is pushed back a tile |
| Check Hook (out-fighter) | 2 | medium | Close, Mid | 6 | 70 | 15 | hook / head: his answer to a man who slips his straight punches |
| Overhand (pressure) | 3 | heavy | Close, Mid | 9 | 62 | 20 | hook / head |
| Uppercut (pressure) | 3 | heavy | Close | 9 | 66 | 20 | up / head: cannot be slipped or rolled |
| Left Body Hook (pressure, counter) | 2 | medium | Close | 5 | 72 | 15 | hook / body |
| Right Hook (counter) | 2 | medium | Close | 7 | 70 | 15 | hook / head |
Crit damage: x1.5 light, x1.75 medium, x2 heavy. A blocked punch takes 1 / 2 / 4 off his guard.

## 4. The lead
Round 1: the faster man (level: better Timing). It carries over between rounds. After every exchange, the first line
that is true decides, and the result strip says which:
1. a knockdown - the man who scored it;
2. a critical hit - the man who landed the last one;
3. the answer made him miss and countered - the countering man;
4. a clinch that held - the faster man;
5. the out-fighter's jab landed in a trade (his signature) - the out-fighter;
6. the leader missed a heavy punch (missed, slipped or short; a blocked one does not count) - the other man;
7. the leader landed a clean punch - he keeps it;
8. the leader threw nothing (he took a breath or only stepped) - the other man;
9. every punch was blocked or slipped, or the trade punch landed - the other man;
10. otherwise (he fell short of a man who stepped back, plain misses) - the leader keeps it.

## 5. The leader's turn
One step (1 stamina: in, back, or CIRCLE OUT off the ropes - the two men change sides) or none, then a combination of up
to 3 different punches that reach from where he then stands, paid punch by punch as they are thrown (a punch that is
never thrown costs nothing). No step and no punch = a BREATH: +4 stamina, the lead goes over.
He sees the row of the other man's answers so far, as percentages, and builds against the favourite: a body punch under
a high block, a hook into the slip, straight punches after the man who steps back, a body punch first to raise the crit
of the head punch behind it.

## 6. The answer (the defender sees the FIRST punch and HOW MANY follow, never which)
| answer | costs | what it does, with its own payoff | its risk |
|---|---|---|---|
| Block high / low | 1 | every punch to that target is stopped at block %; each stopped punch costs HIM 1 more stamina; stop them all and you lead | a punch to the other target comes through; each block wears the guard; a guard at 0 is BROKEN for the rest of the combination (his crit +10) |
| Slip / Roll | 1 | every straight punch (slip) or hook and overhand (roll) misses at slip %; the first one you make miss opens COUNTER (a light or medium punch of yours) | the other line lands +2 damage and his crit +10; the uppercut ignores both |
| Step back | 1 | at step back % you are a tile further before the first punch: what does not reach falls short | he keeps the lead; you give ground towards the ropes (on the ropes: no step back, his crit +10); if it fails you have no defence |
| Trade (one of your punches) | the punch | after his first punch you throw yours (before his second if yours is as fast or faster); land it and his combination stops there; a crit takes the lead | his punches come undefended at crit +15 |
| Clinch (Close or Mid) | 2 | at 80% you tie him up: the combination ends, both get 2 stamina back, the referee breaks to Mid. At Close you smother the first punch too; at Mid you must come through it | at Mid his first punch comes undefended; if the clinch fails, so do the rest |
| Take it | 0 | nothing (a man with no stamina) | - |

## 7. The reaction window (at most one a combination; one click, numbers shown)
- HE MISSED (your slip or roll worked): COUNTER NOW with a light or medium punch at crit +15 (the counter-puncher +20) -
  his combination ends and you lead - or STAY covered and keep slipping what follows.
- YOU ARE HURT (a crit landed, or a punch took you under a HURT mark, and more punches are coming): COVER UP (both
  targets blocked at block % -10, costs 1), CLINCH (as above), FIRE BACK (a trade from here), or keep your answer.
- HE IS OPEN (the leader's window, after his last punch: the guard broke, the punch took him under a HURT mark, or the
  last punch was a crit): PRESS - one more punch, costs 1 more stamina, undefended, crit +10 - or BANK IT (+1 stamina).

## 8. The dice
Each punch: if the answer covers it, the defender's roll first (1-100 against block % or slip %); if it comes through,
the attacker's roll: at or under crit % = CRIT, at or under hit % = HIT, over = MISS. Every roll is printed beside its
chance in the result strip ("rolled 31 under 82%"). Hit % is kept within 5-95, crit % within 0-60.
HIT % = the punch's base + 3 a point of Speed over his - 15 when the attacker is tired.
CRIT % = the punch's base + 3 a point of Timing over 5 - 2 a point of his Chin over 5, plus every named part that is true:
| part | crit |
|---|---|
| behind a landed jab in the same combination (the one-two) | +10 |
| a head punch after a landed body punch in the same combination | +10 |
| the counter after a slip or roll | +15 (counter-puncher +20) |
| the target is HURT (head punch on a hurt head, body punch on a hurt body) | +10 |
| he has no stamina | +10 |
| he has the ropes behind him | +10 |
| he is punching (a trade) | +15 |
| his guard is broken | +10 |
| he slipped or rolled the wrong way | +10 |
| the press | +10 |
A crit also does something: it takes the lead; a medium or heavy crit on a head that is HURT after the punch is the
KNOCKDOWN unless his chin holds (a roll in view at 12% a point of Chin: Chin 5 holds 60%, Chin 7 84%). A knockdown ends
the exchange, makes the round 10-8, three end the bout; for the rest of that round he is up and covered (no +10 for
the hurt head). The pressure fighter's body crit takes 3 stamina.

## 9. The three styles (numbers and one signature each)
| | Silk, out-fighter | Iron, pressure fighter | Ghost, counter-puncher |
|---|---|---|---|
| Power / Speed / Timing / Defence / Chin / Body / Cardio | 5 / 8 / 7 / 6 / 6 / 5 / 7 | 8 / 5 / 5 / 6 / 7 / 7 / 4 | 5 / 7 / 7 / 8 / 6 / 5 / 6 |
| own punches | Stiff Jab, Check Hook | Overhand, Uppercut, Left Body Hook | Right Hook, Left Body Hook |
| in his numbers | long arms: his straight punches reach one tile further | the hardest punches and crits | the best block, slip and crit |
| signature | THE JAB WINS THE LEAD: his jab landing in a trade takes it | WALKS THROUGH: when he blocks a punch he ends the exchange one tile closer; his body crits take 3 stamina | THE COUNTER: +20 crit, not +15 |

## 10. The screen (the mock is the layout; P3)
Top: the two men's bars and state tags (HURT, TIRED, ROPES), the ring picture, the range and WHO HAS THE LEAD.
Middle: the combination row - when you answer, his first punch as a card (hit, damage, crit, crit damage; hover = the
parts) and the hidden ones as "?"; beside it WHAT YOU KNOW ABOUT HIM (what he throws after this punch, his stamina in
punches, your own answers as he sees them). When you lead: your punch cards with the same four numbers and his answers
so far. Below: the answer cards (one per answer, the variants as a toggle on the card), each with one big number, its
payoff lines (+) and its risk lines (-), and its stamina cost. A reaction window replaces the answer row with two to
four cards over the frozen picture of the moment. Bottom: the result strip of the last exchange, one tile a punch with
the roll and the chance, the last tile says who leads now and which line of section 4 gave it.

## Feedback loops (carried from the scope page, with the caps as built)
- Lead -> attack -> land -> keep the lead. Caps: every punch costs stamina and a tired man loses 15 hit %; a missed
  heavy punch, a full block, a slip-and-counter, a crit in a trade and a breath all hand it over.
- Crit -> hurt -> +10 on the hurt target -> knockdown. Caps: after a knockdown the +10 is off for the round; three end
  it; Chin lowers every crit against him.
- Block is safe -> everybody blocks. Caps: only one target is covered; the guard wears and breaks (+10, the press); a
  blocked punch still scores nothing for the blocker on the cards.
- Step back is free safety. Caps: the leader keeps the lead, the ropes come nearer, 30% of the time it fails outright.
- Clinch to rest. Caps: 2 stamina for 2 back (he gets 2 as well), 1 time in 5 it fails, the lead goes to the faster man.
- One-rep trial before any full round (60 bouts, one seed, a logged bout read by hand).

## Bars (from the scope page; the greybox must meet them before the page is built)
Styles 42-58%, pairings 40-60% on both bots, 4+ seeds each; fixed lines under 10%; the odds-weighing bot beats random-
legal 90%+; the two-step thinker beats the one-step one 70-85%; no single roll changes the winner in more than 15% of
bouts; crits 3-6 a bout a man; knockdowns 0.3-0.8 a bout; 25-40% of bouts end early; 8-10 exchanges a round.

## Not in this version (said so the builder does not add them)
The Feint as a card (the first punch IS the feint: what follows it is hidden); momentum; any hidden simultaneous pick;
the run between fights.

## Measured (S587, greybox as committed; `sh ops/research/s587_fight4/round.sh base`, 4 seeds x 180 bouts a bot)
| bar | target | one-step bot | two-step bot |
|---|---|---|---|
| styles Silk / Iron / Ghost | 42-58% | 52 / 44 / 55 | 56 / 45 / 49 |
| pairings Silk v Iron / Silk v Ghost / Iron v Ghost | 40-60% | 57 / 48 / 44 | 58 / 55 / 48 |
| fixed lines (random, block, slip, back, trade, clinch, same combination, body) | under 10% | 8 / 0 / 3 / 1 / 3 / 0 / 2 / 2 | - |
| the odds bot beats random-legal | 90%+ | 92% | - |
| bouts ending early | 25-40% | 28% | 33% |
| crits a man a bout | 3-6 | 4.7 | 4.7 |
| knockdowns a bout | 0.3-0.8 | 0.6 | 0.6 |
| draws | - | 0.2% | 0% |
| ONE ROLL: its best outcome against its worst, 40 fresh continuations each | 15 points | 15 on average (24 rolls, one seed; the instrument's own noise is about 9); half the bout or more in 1 roll of 24 | - |
| the two-step thinker beats the one-step one | 70-85% | **55% - OUT** | |
| answers used | each one a real option | block 30, slip 29, trade 18, roll 15, clinch 5, **step back 3** | 28 / 29 / 17 / 17 / 6 / 4 |
OUT, and why: (1) THE THINKING PREMIUM 55%. The two-step bot only models the other man one level deeper; it does not look
further ahead in TIME (stamina, range, wearing the guard, setting up the hurt head), which is where planning should pay
in an open game. Next: a bot that plays the next exchange too, then read the bar again; if it still reads 55% the rules
give planning too little and a rule must change (candidates: stamina that carries more between exchanges, a guard that
stays worn). (2) STEP BACK 3% and CLINCH 5% of answers: both work as written but pay less than a block; they need their
own payoff raised (step back: a free counter-step or stamina back when he falls short; clinch: measured at cost 2).
What the measuring changed from the first draft is written into the sections above (the judges count punches, Cardio,
the chin roll on the knockdown, no heavy counter, the clinch at Close, the Check Hook, 3 x 10 on 9 tiles).
