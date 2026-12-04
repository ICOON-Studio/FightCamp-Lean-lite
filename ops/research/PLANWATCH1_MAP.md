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


## Round 2 (S594, PLANWATCH2) - the fighter answers, the plan leads, the coach's cards change the fight

METHOD (S594, from PLANWATCH1): a plan with a fixed defence per range is solvable. The plan writes the LEADS per range and the
when line; the fighter ANSWERS by his own judgement, scaled by his skill. Feet are the fighter's and the corner's, not the rows'.
Numbers: `docs/PLANWATCH2_RESULT.md`. Greybox: the same three files, every change behind a switch (`PT`; `ROUND2` turns them all on;
`plan4_sim.mjs r2=0` plays the round-1 rules).

### R2.1 What a plan is now
| Part | Round 1 | Round 2 |
|---|---|---|
| A row (Long / Mid / Close) | feet before, punches, feet after, Guard, Feint | the punches, Guard, Feint - what he THROWS there. No feet. |
| Second choice | the same | the same (swaps after two lost exchanges at that range) |
| Defence at a range | a fixed rule (Block where it goes, Slip straights ...) | a HABIT (the same six kinds, or none): he answers with his own look-ahead with probability skill x (1 - tilt), else the habit. tilt 0.2. A habit is what a tired or green fighter falls back on, never a rule. |
| When line | overrides the row's lead and answer | overrides the lead; its answer becomes the habit while it holds |
| Where the fight is | the rows' feet | his style's INSTINCT (out-fighter Long, counter-puncher Mid, pressure fighter Close: he steps in up to two before his row, or steps back out after it) + the corner's calls |

### R2.2 The fighter's skill
Skill (0-1) is now the share of answers he thinks through (fight4's look-ahead on what he is shown and the leader's habits). The rest
he answers with his habit. His leads keep the round-1 rule (skill = the share of leads he takes from the plan; the rest improvised).

### R2.3 The corner
- Distance calls: unchanged (2 a round, 3 exchanges each). With the feet out of the rows the call is the ONLY way the player moves
  the fight: "Get inside!", "Keep him long!", "Mid". While it lasts the call is his instinct's range; a call to Long while he is closer
  makes Step back his habit.
- Reading him: the +Timing read is CUT. Its information form (the corner tells him the kind of the opener coming: his habit becomes the
  right answer to it) is measured, not built into the page.

### R2.4 The coach's cards (the big moments as a deckbuilder)
A moment opens when: he hurts the other man, scores a knockdown or breaks his guard, or wins three exchanges in a row (ATTACK);
the same happens to him, he loses three in a row, or he gasses (DEFENCE); the last exchange of a close round (ROUND). At most 2 a round
for each corner. The watch slows, 3 cards are dealt from the coach's deck (drawn without putting back; the pile is reshuffled when it
runs out), the player plays one (or none). A card lasts THE REST OF THE ROUND, 4 exchanges at least (it runs on into the next round).

| Card | What it does in fight4 | Size (CC) |
|---|---|---|
| Breathe | +3 stamina now and +1 every exchange it runs | st 3, stEx 1 |
| Clear his head | +8 head now (never over his max) | head 8 |
| Rub the ribs | +8 body now | body 8 |
| Move your feet | +2 Speed (hit +6, Step back +6) | spd 2 |
| Pick your shots | +3 Timing (crit +9) | tim 3 |
| Sit down on it | +2 Power (damage, crit damage) | pow 2 |
| Tighten up | +2 Defence (block +6, slip +8) | def 2 |
| Hands up | his guard mended now (broken -> full) and +1 Defence | - |
| Tie him up | his holds this round forgotten (the referee's count starts again); Tie him up becomes his habit | - |
| Go downstairs | his leads go to the body first | - |
| Go get him | his leads step in and throw the heaviest three; Fire back becomes his habit | - |
| Jab and move | his leads are jab and step back; Step back becomes his habit | - |

The deck: the coach owns these 12 and takes 8 into a bout (the build between bouts: training a card in = a camp's choice). Measured with
all 12 in the deck; which 8 a deck should hold is the result's card table.

### R2.5 Menus (where it appears, what it is wired to)
| Screen | Shows | Wired to |
|---|---|---|
| Plan (pre-fight) | three range strips of card slots + Guard / Feint toggles, a HABIT chip per range, the when line | plan.rows[*].a / b / def, plan.when |
| Watch (fight) | the 3D fight; the call buttons (2 a round); a moment = slow-down + 3 coach cards | P.act (calls), hooks.moment -> playCard |
| Corner (between rounds) | fight4's corner pick (unchanged) + the cards still running | TUNE.corner, P.ov |
| Coach deck (between bouts) | the 12 cards, 8 picked | side.deck |
| Fighter profile | Skill (answers thought through), the habit he falls back on | side.skill |

### R2.6 Feedback loops (caps)
- Skill x plan: a skilled fighter wins more, wins pay for training, training raises skill. Cap: the ladder's opponents rise too.
  Measured: the same climbed plan at skill 0.5 / 0.7 / 0.85 / 1.0 wins 45 / 55 / 62 / 60%.
- Coach cards: a card that heals keeps him in the fight and more moments come. Cap: 2 moments a round a corner. Measured 4.5-4.7 a bout.
- Scouting: both corners see the other's last 3 plans; it does not cycle and mostly settles once one side's plan dominates.
- Calls: 2 a round; never the whole fight (a call used well is worth 5-10 points over a bout).

### R2.7 Verdict of the probe (details in the result)
Not solved any more for Ghost and Iron (best 54-55% v the field), still for Silk (65.5%: body jab first, check hook at Mid - a fight4
matter, the feint is not it). The plan premium FELL to ~6 points (target 30): the plan's lever was its fixed defence. The coach's cards
(+11 best v worst over a bout) and the calls used well (+7.5) carry the player's decisions in the fight now. Not built until the owner
answers the open questions of the result.

## Round 3 (S596, PLANWATCH3) - the plan carries a young fighter, the corner works the bout

METHOD (S594 / S595): a plan with a fixed defence per range is solvable; a fighter who answers everything himself leaves the plan ~6
points. So the plan weighs most for a fighter who does not yet think for himself, and the player's skill in the bout lives in the corner.
Numbers: `docs/PLANWATCH3_RESULT.md`. Greybox: the same three files, round 3 behind switches (`ROUND3`; `plan4_sim.mjs r3=0` = round 2).

### R3.1 What a plan is worth by the fighter's experience
His leads follow the plan 85% at every skill (a novice is drilled on the script). His answers: his own look-ahead with probability
skill x (1 - tilt), else his row's habit; the tilt falls as he matures: **tilt = 0.2 + (0.9 - skill)**.

| Skill (experience) | Answers he thinks through | Plan premium (climbed - random) | Spread of plans (true SD) | Solved? (best plan v the field) |
|---|---|---|---|---|
| 0.4 (first amateur bouts) | 12% | 21 | 11.2 | - |
| 0.5 (novice) | 20% | **23.5** | 10.7 | yes, 65-71% |
| 0.6 | 30% | 16 | 9.7 | - |
| 0.75 (seasoned amateur) | 49% | 14 | 6.3 | yes, 65-70% |
| 0.9 (pro) | 72% | **9.8** | 4.7 | no, 58-61% |

Skill is the profile's "Experience" (answers he thinks through). It rises with bouts and sparring; it tops out at 0.9.
The novice floor: below ~0.85 a plan can be written against a habit-heavy field (a scouting AI corner answers it: a repeated plan loses
17 points once read). The plan's best mix depends on the OPPONENT (premium per pairing -2 to +42 at 0.5), not on his stat line (a stat
point moves the best plan less than re-climbing on other seeds: item 5).

### R3.2 The corner as the game
- The coach's moments: **one attack + one defence moment a round** (and the close round's last exchange); the "he gasses" trigger is gone.
  3.5 moments a bout at every skill. Deck of 8 (the top 8 by value when dealt): Breathe, Move your feet, Hands up, Clear his head, Go
  downstairs, Pick your shots, Tighten up, Sit down on it. Cut: Jab and move (old and remade), Tie him up, Go get him, Rub the ribs.
  Open: the 8 are within 4 points of each other when dealt, so the choice in a hand is flat - cards whose worth depends on the moment
  are the next design step (result, open question 3).
- Distance calls: **no rule a page can teach pays** (five rules, -5 to +1.4). Proposed: the free calls go; the range becomes two coach
  cards ("Get inside", "Keep him long") played at a moment (result, open question 4). Not decided until measured and approved.
- The between-rounds corner of fight4 is unchanged (outside this probe).

### R3.3 Menus (where it appears, what it is wired to) - updated
| Screen | Shows | Wired to |
|---|---|---|
| Plan (pre-fight) | three range strips of card slots + Guard / Feint, a HABIT chip per range, the when line; a "how much he leans on it" bar from his Experience | plan.rows[*].a / b / def, plan.when; tiltOf(skill) |
| Watch (fight) | the 3D fight; a moment = slow-down + 3 coach cards from the 8 (1 attack + 1 defence a round) | hooks.moment -> playCard; PT.momAtk / momDef |
| Corner (between rounds) | fight4's corner pick (unchanged) + the cards still running | TUNE.corner, P.ov |
| Coach deck (between bouts) | the 8 cards (the 12 + the remade one shown, 8 picked) | side.deck / DECK8 |
| Fighter profile | Experience (answers thought through), the habit he falls back on, how much the plan carries him | side.skill, tiltOf |
| Scouting (before a bout) | the other corner's last 3 plans as read | the scout tables |
| Distance call buttons | REMOVED as free calls (proposal) | - |

### R3.4 Feedback loops (caps)
- Experience x plan: bouts raise skill, the plan's weight falls 23.5 -> 9.8. Cap: skill 0.9. The cards fade too (best - worst 9.4 at 0.5,
  2.3 at 0.9 on 13 cards; any card v none +6.2 / +3.9 on the 8) - a veteran's bout has few decisions left: open question 6.
- Habit x scouting: scouted, a novice's repeated plan loses 17, a mixer 12. Cap: the when line and the cards change the habit mid-bout.
- Coach cards: capped 1 + 1 a round; a heal no longer brings a moment.

### R3.5 Cut for good
The flat tilt; improvised leads scaled by skill; the gassed trigger; Jab and move (both forms), Tie him up, Go get him, Rub the ribs as
cards; distance calls by a rule; "re-plan because he trained" as the tycoon loop (the plan fits the opponent, not the stats).


## Round 4 (S596, PLANWATCH4) - the field scouts, over a career

Numbers: `docs/PLANWATCH4_RESULT.md`. Greybox: `ROUND4` in `plan4_rules.mjs` (`scoutPick`, `careerRun`; `scout`, `scoutN`, `scoutS`,
`scoutFrom`, `scoutBlind`), `plan4_sim.mjs mode=ctable | career | ctrial`. Runs: `ops/research/s596_plan4d/`.

### R4.1 The career
15 bouts against opponents of random styles. Every AI corner reads the player's last 3 bouts (right 4 times in 5) and writes the plan of
its camp that beats that report best. With no report it writes its best plan in general (the climbed meta), or in the second field
any plan of its camp (round 3's field). The player's corner either repeats its best plan, plays its best plan for the opponent's style
("mix by style"), picks one of its top 3 at random, or reads the scout (plays what beats the answer it expects).

| Skill | Best single plan over a career (bar 60) | Mixing pays (mix by style - repeat, bar 10 at 0.5) | Plan premium (bar 20+ at 0.5, under 10 at 0.9) |
|---|---|---|---|
| 0.5 | **52-53 PASS** (66 without scouting, round-3 field) | **7.4-7.6 FAIL** (Silk -0.4, Iron 12.5, Ghost 10.7) | **21-22 PASS** |
| 0.75 | **54-55 PASS** (upper bound 60.0, on the line) | 4.3-4.4 | 19 |
| 0.9 | 54 | 2.4-2.5 | **9.1-9.2 PASS** |

No scout setting passes bar B (memory 1 / 2 / 3 / 5, strength 0.6 / 0.8 / 1.0, scouting only from bout 6 or 11: 5.6 to 8.7).
Why: a scout's answer is not specific. On fresh bouts, the plan written against your plan beats it no more than his camp's best plan
in general does (Silk 36 v 38, Iron 29 v 27, Ghost 37 v 37). There is nothing to dodge, so changing plan buys little. Silk's best plan
is his best against two of the three styles, so his "mixer" is a repeater.

### R4.2 What it means for the design
- A solved novice plan is answered by a field that writes its best plan, with or without scouting (bar A passes either way). Scouting
  matters only against a field that does not know the player (round 3's field: a repeated plan 66 -> 53 once scouted).
- Reading the other camp (the "Scouting (before a bout)" screen) is worth 7-9 points at 0.5 and 2-4 at 0.9 - below the bar. It needs
  answers that are specific (an answer that beats ONE plan and pays for it against the others) before it can carry a screen.
- Silk's body jab: worth 10-16 points of Silk's career win chance even when scouted (a fight4 balance item).

### R4.3 Feedback loops (caps)
- Repeat -> scouted -> answered -> change plan: the scout reads at most 3 bouts (memory 1-5 measured: bar B moves 1.1 at most); one
  answer a bout. The loop is weak, not runaway: being found out costs the repeater about as much as the mixer.


## Round 5 (S596, PLANWATCH5) - the habit is a bet, the scout prepares an answer

Numbers: `docs/PLANWATCH5_RESULT.md`. Greybox: `ROUND5` in `plan4_rules.mjs` (`bet`, `DEFS5`, `betDef`, `answerPlan`), `plan4_sim.mjs`
modes `spec`, `atable` (`aw=climb`), `fold=1`, `ans=climb`; `r5=0` = the round-4 rules. Runs: `ops/research/s596_plan5/`.

### R5.1 What a plan's defence is now
Each range carries a HABIT the fighter is drilled on and commits to before the punch comes: **Block low, Block high, Slip** (right v a
straight, he moves into a hook), **Roll** (right v a hook, he moves into a straight), Step back, Fire back, Tie him up. "Block where it
goes" and "slip straights, roll hooks" are gone from the plan: they read the punch, so they were right against every plan and no answer
could be specific (round 4: specificity 0.2). His own look-ahead still reads the punch for skill x (1 - tilt) of his answers, so the bet
weighs most for a green fighter and fades as he matures (bets alone: specificity 5.2 at skill 0.5, 1.6 at 0.75, -0.6 at 0.9).

### R5.2 The scout prepares an answer
A camp that has read a plan **prepares a plan against it**: from its best plan in general (and a first draft where each range's habit
bets on the read range's opener and each lead opens into the read habit's hole), it works the plan against that one plan only (a short
climb in the greybox; in the game, the AI corner's camp week). The answer is a bet: strong against the plan read, weaker against the
player's other plans.

| Skill | Specificity (answer v my plan - his best plan v my plan; bar 8) | The bet's price (my other plans v the answer - v his best plan) |
|---|---|---|
| 0.5 | **10.0 PASS** (the plan he plays by style 21.3); bets alone 5.2; round 4 0.2 | 9.1 |
| 0.75 | -0.4 (two tables, reads about 3 low) | 8.1 |
| 0.9 | -2.6 (two tables) | 3.9 |

### R5.3 The career (every AI corner scouts and prepares)
| Skill | Best single plan (bar 60) | Mix by style - repeat (bar 10 at 0.5) | Reads the scout - repeat | Plan premium (21 at 0.5, under 10 at 0.9) |
|---|---|---|---|---|
| 0.5 | **45.2 PASS** | **11.3 PASS** (Silk 8.7, Iron 20.1, Ghost 5.2) | 28.9 | 16.7 (unscouted 22.4): below 21 |
| 0.75 | **55.4 PASS** | 3.9 | 9.6 | 14.1 |
| 0.9 | 51.2 | 1.5 | -2.1 | 12.4: over 10 |

Without the prepared answer (bets only) at 0.5 a single Silk plan is solved again (63.9) and mixing pays 6.0: the bet needs the answer.

### R5.4 Menus (where it appears, what it is wired to) - changed rows
| Screen | Shows | Wired to |
|---|---|---|
| Plan (pre-fight) | per range: the lead cards + ONE habit chip of 7 (Block low / Block high / Slip / Roll / Step back / Fire back / Tie him up) | plan.rows[*].def (DEFS5) |
| Scouting (before a bout) | the other camp's last plans AND what they have seen of yours (your last 3); the player guesses the answer they prepared | scoutPick / answerPlan; the reader corner |
| Fighter profile | how much he leans on his habits (Experience) - the bet's weight | tiltOf(skill) |

### R5.5 Feedback loops (caps)
- Scout reads -> prepares an answer -> the player changes plan -> scout reads again: memory 3 bouts, one answer a bout; read right 4 in 5.
  Measured at 0.5: memory 1 / 3 / 5 and strength 0.6 / 0.8 / 1.0 give mixing 9.5-16.2: the loop pays, it does not run away.
- Experience x bet: specificity 10 at 0.5, gone by 0.75 (the look-ahead answers most punches); reading pays 29 -> 10 -> -2.

### R5.6 Open
The premium sits low at 0.5 (16.7) and high at 0.9 (12.4); Ghost's plans matter least (premium 8.1 at 0.5) and Ghost's career is the
weakest (33 by style); Silk's body jab still tops the meta. (PLANWATCH6, below: the tilt cannot fix the 0.5 end; the 0.9 end passes on
today's rules.)

### R5.7 The tilt by experience under round 5 (round 6, PLANWATCH6)
Numbers: `docs/PLANWATCH6_RESULT.md`; runs `ops/research/s596_plan6/`. **The line stays round 3's, now pinned in `ROUND5`: tilt = 0.2 + (0.9 -
skill): 0.6 at skill 0.5, 0.35 at 0.75, 0.2 at 0.9 and above** (`tilt: 0.2, tiltK: 1`).
Measured on round 5's plans and answers, re-played under today's fight rules (CARDS2 on), each arm beside a control at this line:
| Skill | Tilt | Plan premium (mix by style - random, scouted) | Read |
|---|---|---|---|
| 0.5 | 0.4 / **0.6** / 0.85 | 17.5 / **16.1** / 13.0 | inside the measurement's noise (+-2-4): the tilt does not move it |
| 0.75 | **0.35** | **18.5** | |
| 0.9 | **0.2** / 0.05 | **6.2** / 20.0 | a lighter habit makes the plan worth MORE to a veteran: the prepared answer stops biting |
Why: since round 5 the habit is a bet, so leaning on it adds luck to a good and a random plan alike; the novice's plan is worth what his
LEADS are worth (85% scripted at every skill). More tilt only sharpens the camp's prepared answer (its cost against the player's other
plans 8 -> 11 -> 16 at tilt 0.4 / 0.6 / 0.85). The novice target (19-23) needs another lever: the follow share by experience, or the
strength of the AI camp's preparation (the career's difficulty).

### R5.8 The scouting screen (Decided S596: both camps' last 3)
Before a bout, beside the opponent card, two strips of three plan cards each, newest first:
- **THEIRS - their last 3 plans** (one card a bout: the opponent's name, the result, the three ranges' lead icons and habit chips).
- **YOURS AS THEY SAW IT - your last 3 plans** (the same cards for your fighter: what their camp has on you).
- One line under the strips: how long their camp had (weeks since the booking) and whether it has watched you (a scouted mark on each of
  your cards they saw). No guess is made for the player: reading which answer they prepared from your last 3 is his decision (worth ~30
  points over a career for a novice, about nothing for a veteran - R5.3).
- Wired to: the career history (`careerRun` hist: his plan index and the opponent's per bout), `scoutPick` (what their camp reads: the
  last 3, right 4 in 5), the plan page (the player picks or writes his plan after this screen). Hover a card: the plan's three rows.
