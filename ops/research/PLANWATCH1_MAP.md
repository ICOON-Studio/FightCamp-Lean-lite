# PLANWATCH1 - the plan per range, the watched fight, the corner's distance calls, the big moments (S594)

The owner's idea (2 Dec): "the player selects from a pool of actions the plan for each distance long,medium,short with the cards
we have , then the 3d fight shows the fight , player can call from corner distance change limited times each round and when
critical things happen during the fight we show some things from the card game and let some short action played as
deckbuilder from the coach." On balance: "i guess in pve you can cheat for the bot if it is we cant balance it and itis too
weak" - answered here by SCOUTING (both corners see the other's recent plans), not by a hidden cheat.

Engine: fight4 (`proto/twohands/core/fight4_rules.mjs`) decides every exchange unchanged. The plan layer only chooses fight4's
own options (setLead / setAnswer / react) for a side: `proto/twohands/core/plan4_rules.mjs`. Numbers: `docs/PLANWATCH1_RESULT.md`.

## 1. What a plan is

A plan is three ROWS - Long, Mid, Close - and ONE "when" line. The page shows the three ranges as three strips; each strip takes
cards from the fighter's own hand (the cards fight4 already has: Jab, Body Jab, Cross, Hook, and his style's three).

| Part of a row | What the player sets | What it is in fight4 |
|---|---|---|
| Lead (first choice) | feet before (stay / step in / two steps in / step back), up to 3 punch cards in order, feet after (stay / step back), Guard on or off, Feint on or off | one `setLead` plan: `mv`, `combo`, `guard`, `feint` (the same limits: 2 moves, 4 cards in all, Guard with 2 punches at most) |
| Lead (second choice, optional) | the same | thrown instead of the first once the first has LOST two exchanges in a row at that range (he is reading it); swaps back the same way |
| Defence there | one of six: Block where it goes / Hands high / Slip straights, roll hooks / Step back / Fire back / Tie him up | the `setAnswer` option that kind picks for the punch he is SHOWN (never the hidden ones) |

The ONE "when" line (the old game's PlanLines, "When she presses -> Step back"), overriding the row while it is true:

| When | Do (pick one) |
|---|---|
| he is hurt | Finish him (step in, heaviest three, fire back) / Go to the body |
| I am hurt | Tie him up / Get out (jab and step back, step back) / Cover (hands high, breathe) |
| he presses (stepped in on his last lead) | Step back / Fire back / Tie him up |

The reaction windows of fight4 (counter, hurt, press) are played by the fighter's instinct (counter when he can pay, cover when
hurt, press when it leaves him 2 stamina) unless the when line or a coach card says otherwise.

Plan space (leads the page offers at Long / Mid / Close, `menuOf`): Silk 542 / 970 / 955, Iron 236 / 910 / 1,309, Ghost
134 / 530 / 787 (fewer at Long for Iron and Ghost: their punches need a step). With the defence, the second choice and the when line that is far past
anything to enumerate - the greybox hill-climbs it.

## 2. How the fighter follows it

- His SKILL (0-1, default 0.85) is the share of decisions he takes from the plan. The rest he IMPROVISES: a random one- or
  two-punch lead that reaches, a random answer that is not "take it". Skill is the fighter's ring IQ: a career stat that the
  gym raises (sparring, the coach), and a reason a smart veteran is worth more than a strong novice.
- He reads the range he is at when he must decide, so a step by the other man changes which row he is on.
- He ADJUSTS like a real fighter: once an opener of one kind (head straight, head hook, body ...) has come at him twice in a round,
  half the time he answers it the right way (slip the straight, roll the hook, block the body) whatever his plan says. Both
  corners have this. It is the "opponents adjust" rule of S396 (PlanRead.adjust) without a hidden number: a line thrown again
  and again stops working, and the plan's SECOND CHOICE is the answer to that.
- READS (PlanRead, S396): a planned exchange won puts him one read up, a planned exchange lost one down, at most 2 either way, back
  to 0 at the corner. Each read is +1 Timing (fight4: +3 crit a point) for the rest of the round. The page shows it as a small
  "reading him" pip on the fighter's bar.

## 3. The corner's distance calls

- N = 2 calls a round, each lasts K = 3 exchanges. Two buttons on the watch screen: **Get inside!** (to Close) and **Keep him
  long!** (to Long); a third, **Mid**, for the out-fighter's work range. The other corner has the same.
- What a call does: while it lasts, his lead adds the steps to that range (in before the punches, or back after them) and throws
  that range's row; his defence becomes Step back when the call is "long" and he is closer, and never Step back when the call is
  "inside". Each step is a movement card in fight4: it costs 1 stamina and the other man sees the feet.
- So a call is never free (stamina, and a step in walks onto his punches) and never the whole fight (6 of 30 exchanges at most,
  and the other corner can call back).

## 4. The big moments (a coach card play)

Which windows of fight4 become a moment (checked after every exchange):

| Moment | Trigger | Hand drawn from |
|---|---|---|
| He is in trouble | his head or body newly hurt, a knockdown scored, his guard newly broken | the attack cards |
| I am in trouble | the same, on my man | the defence cards |
| Steal the round | the last exchange of a round that is within 2 points | the round cards |

At most 1 moment a round for each corner (2-3 a bout measured; see the result). The watch slows, three coach cards come up (dealt
from the coach's deck for that kind of moment), the player plays ONE; it overrides the plan for 1-2 exchanges.

| Card | Kind | For its exchanges |
|---|---|---|
| Finish him | attack | step in, heaviest three punches; answer by firing back |
| Go to the body | attack | body punches first, then one to the head; block where it goes |
| Stay patient | attack | jab-cross with the guard up; block where it goes |
| Make him miss | attack | jab and step back; slip straights, roll hooks |
| Tie him up | defence | jab and step back; clinch |
| Get on your bike | defence | jab and step back; step back |
| Fire back | defence | heaviest three; fire back (1 exchange) |
| Cover and breathe | defence | take a breath; hands high |
| Steal the round | round | the three punches that score most; fire back (1 exchange) |
| Hold on to it | round | jab and step back; clinch |
| One clean shot | round | jab-cross with the guard up; slip / roll |

Where the cards come from: the COACH's deck. A coach brings his cards (a defensive coach has Tie him up and Cover; a pressure coach
has Finish him and Go to the body); camp and the coach's level add and upgrade cards. This is where the deckbuilder lives: the
deck is built between bouts, the hand is played in the bout, 2-3 times. The greybox deals 3 from all four cards of the kind.

## 5. Scouting (both ways)

- Before a bout both corners see a SCOUTING REPORT: the other man's plans in his last 3 bouts (what he threw at each range, his
  defences, his when line), read right with the scout's skill (0.5 a poor camp, 0.8 a good one; a misread shows a plan he did
  not use).
- The opponent's camp builds its plan against the report: from the plans its camp can write, the one that does best against
  what the report says. That is the PvE difficulty: who you meet (his attributes, his camp's plans, his scout's skill), never a
  hidden cheat. The player sees the same kind of report on the opponent, so the game is a visible guessing war, not a rigged one.
- Caps: the report covers the last 3 bouts only, skill under 1.

## 6. Why it failed before, and the answer here

| Failure | Where | The answer |
|---|---|---|
| Plans that did not differ (15 of 34 with a flat target bias; two exact clones) | G68_FIGHT_PLAN_DIFFERENTIATION | A plan here is the cards thrown and the answers given at each range - two plans that differ throw different punches. Measured: the spread between the best, a coach's sensible and a random plan (result, table a). |
| The corner instruction that did nothing (a modifier on preferred_range nobody could see work) | U37_DIGEST | A call moves the feet with fight4's own movement cards (seen on the screen, paid in stamina), and it is measured with and without (table d). |
| The plan's edge was only worth its own exchange: 16 points, target 30 (good 59.0 / none 45.8 / bad 42.8) | PlanRead.gd, STRUCTURE_DESIGN_S395 5.3 | Reads that stack inside a round (+1 Timing a read, cap 2, reset at the corner); the opponent adjusts to a line used twice; the second choice per range. Measured: table a, with and without reads. |
| Plans sat on sliders the player could not see in the fight | old FightCamp, plans_corner.md | The watched fight shows the row in use ("Long: stiff jab - cross") and each read pip; the scouting report shows his last plans. |
| One plan that wins everything | - | Table b: the climbed plan against the whole field, and the field again with the climbed plans in it. |

## 7. Feedback loops (and their caps)

| Loop | Feeds | Cap | Measured |
|---|---|---|---|
| Reads stack | won exchange -> read -> +crit -> won exchange | 2 reads, reset each round; the other man adjusts after 2 of the same opener | longest run of won exchanges (result) |
| Scouting | he counters your habit, you change, he counters the change | last 3 bouts only, skill < 1 | settles or cycles (table c) |
| Distance calls | a call puts the fight at your range, you win there, it stays | 2 calls a round, 3 exchanges each, the other corner calls too | table d |
| Big moments | a hurt opens a moment, a good card hurts him more, more moments | 1 a round a corner | moments a bout (table e) |

## 8. Menus it appears on (to wire when it is built)

| Menu | Shows | Wired to |
|---|---|---|
| Fight week / camp: THE PLAN | three range strips with the fighter's cards, the defence chips, the when line, the scouting report on him | the plan object the bout reads |
| Scouting report (in the plan screen) | his last 3 plans, read with your scout's skill | the opponent's plan history |
| The watch (3D or 2D) | the row in use, read pips, the two call buttons with what is left | the call (N, K) |
| The big moment | the slowed picture, three coach cards | the coach's deck |
| Between rounds | change one row (the old "corner changes one arrow a round") and the corner pick fight4 already has | the plan |
| The coach's page / camp | his deck of coach cards and how camp adds to it | the deck |

## 9. Open questions (with a recommendation each; the numbers: docs/PLANWATCH1_RESULT.md)

1. Who answers in the exchange, the plan or the fighter? -> the fighter (fight4's look-ahead, scaled by skill); the plan keeps the
   leads, the when line and at most a defensive habit. A fixed defence rule per range made Silk's and Ghost's best plans solvable (75%).
2. Do the feet stay in the rows? -> no: the rows say what he throws at each range; where the fight is belongs to his instinct and the
   corner's calls (with the feet in the rows a call is worth -3 points).
3. Reads (+1 Timing a read) -> cut (worth 0); if wanted on screen, make it information, not crit.
4. The big moments -> cards that last the rest of the round, 2 moments a round, and cards with an effect fight4 has (stamina, head,
   a sure clinch) so the coach's deck is a real deckbuilder (1-2 exchange choice cards measured at +2.5 points a bout: filler).
5. Scouting -> keep both ways, measure again once no plan dominates.
6. PvE difficulty -> opponents are plan followers with skill and a camp, never the house bot (it beats any plan 80%+), never a cheat.
