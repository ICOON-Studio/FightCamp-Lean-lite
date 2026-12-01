# RUNDESIGN1 - the design behind the fight: THE ROAD (S591, 2026-12-02)

What the player does between bouts in Puncher's Chance. This is a design map for the owner to approve. Nothing gets built
from it until two fresh critics score DEPTH 8+ and PLAY 8+ and he has seen it (S534 rule). The fight itself is
`proto/twohands/fight4.html` (the open exchange, v0.591.x) and does not change here.
Result page with the three structures and the choice: `docs/RUNDESIGN1_RESULT.md`. Mock-up of the main screen:
`ops/previews/s591_rundesign1/fight_week.png`.

All numbers on this page come from the fight's own rules and the house bot (one-step bot, both corners). Each row is
4 seeds x 60 bouts = 240 bouts, so one row reads about +-6 points. Harness: `E:/FightCamp/wt_tmp/RUNDESIGN1/rd1_measure.mjs`
(scratch, outside the repo), logs `m_*.log` beside it. The win % for "you" with nothing changed is 52-53 (the side you
start on is alternated).

## 0. What one change between bouts is worth in the next bout (measured, this drives every size below)

| change before the bell | Silk (out-fighter) v Iron | Iron (pressure) v Ghost | Ghost (counter) v Silk |
|---|---|---|---|
| nothing (base) | 53.3 | 52.9 | 52.1 |
| +1 power | 61.7 (+8) | 51.9 (-1) | 62.9 (+11) |
| +1 speed | 66.7 (+13) | 59.2 (+6) | 54.6 (+2) |
| +1 timing | 49.8 (-4) | 55.4 (+3) | 52.9 (+1) |
| +1 defence | 60.8 (+8) | 57.9 (+5) | 56.7 (+5) |
| +1 chin | 62.5 (+9) | 56.3 (+3) | 55.8 (+4) |
| +1 body | 53.3 (0: identical bouts) | 53.8 (+1) | 52.1 (0: identical bouts) |
| +1 cardio | 56.5 (+3) | **68.8 (+16)** | 54.6 (+2) |
| +2 cardio | 57.7 (+4) | **76.7 (+24)** | 56.7 (+5) |
| head at **80%** at the bell | 43.3 (-10) | 45.4 (-8) | 45.0 (-7) |
| head at **60%** at the bell | 23.8 (-30) | 21.9 (-31) | 18.3 (-34) |
| body at 70% at the bell | 50.0 (-3) | 41.3 (-12) | 52.5 (0) |
| stamina at 70% at the bell | 54.2 (+1) | 39.2 (-14) | 46.3 (-6) |
| + Overhand | 63.3 (+10) | (has it) | 57.1 (+5) |
| + Uppercut | **72.9 (+20)** | (has it) | 63.5 (+11) |
| + Left Body Hook | 56.7 (+3) | (has it) | (has it) |
| + Right Hook | 62.9 (+10) | 50.2 (-3) | (has it) |
| + Stiff Jab / + Check Hook | (has them) | 51.7 / 50.8 (-1 / -2) | 53.3 / 51.0 (+1 / -1) |
| - its own style card | Stiff Jab -> **61.3 (+8)**; Check Hook 51.7 (-2) | Overhand 56.3 (+3); Uppercut 43.8 (-9); Body Hook 53.1 (0) | Right Hook 53.1 (+1); Body Hook 53.3 (+1) |
| head 80% + Overhand | 46.7 (-7) | | |
| head 80% + Right Hook / + Body Hook | 43.8 / 42.9 (-10) | | |

What it says:
1. **A raw attribute point is the wrong reward.** It is worth 0 to +16 points and the size depends on the fighter: Iron's
   cardio is worth +16 (+24 for two), Silk's body is worth nothing. A "+1 to an attribute" pick has one right answer per
   fighter and grows a fighter past the balanced table within three picks. Attributes do NOT grow in the run (section 2).
2. **Carried head damage is the strongest lever there is, and it has a cliff.** At 80% it costs 7-10 points; at 60% it
   costs 30-34 and three bouts in four end early. So carried damage is real but floored at 80% (section 2).
3. **A card is a good reward but must be sized per style.** The Uppercut is +20 for the out-fighter (it stops being an
   out-fighter), the Body Hook +3. Iron gains nothing from any new card. Every card offered must be measured for the
   style it is offered to (section 3, the offer table).
4. **Learning while hurt costs the next bout, pays the later ones.** Head 80% + Overhand = 46.7 against Rest = 53.3 for
   the next bout, then +10 for every bout after it. That is the decision the week is built on.
5. Side findings for the fight work (not acted on here): Silk wins MORE without his Stiff Jab (+8): the bot plays it
   badly or the card is weak. The body attribute changes nothing for two of the three styles.

## 1. The loop, one bout to the next

```
  +-----------------+      +-------------------+      +------------------+
  |  THE ROAD       | ---> |  THE OFFER        | ---> |  FIGHT WEEK      |
  |  rung, record,  |      |  pick 1 of 3 men  |      |  pick 1 of 3     |
  |  losses left    |      |  (safe/even/risky)|      |  week cards      |
  +-----------------+      +-------------------+      +------------------+
          ^                                                   |
          |                                                   v
  +-----------------+      +-------------------+      +------------------+
  |  AFTER THE BOUT | <--- |  THE FIGHT        | <--- |  (hand full?     |
  |  rank earned,   |      |  fight4: 3 rounds,|      |   pick what the  |
  |  what you carry,|      |  corner between   |      |   new card       |
  |  his habits that|      |  rounds           |      |   replaces)      |
  |  beat you       |      +-------------------+      +------------------+
  +-----------------+
     | 2 wins on a rung -> BELT NIGHT (pick 1 of 2 sharpened cards) -> next rung
     | title won -> ROAD WON;  3 losses -> ROAD OVER   (both -> THE RECORD BOOK: what unlocks)
```

## 2. What a fighter IS between bouts

- **Style and attributes: fixed for the road.** You pick a fighter at the start (Silk, Iron, Ghost today; more fighters
  of each style unlock, each with its own attribute spread, measured on the style table before it ships). His seven
  attributes (power, speed, timing, defence, chin, body, cardio; Silk also has reach) never change during a road. Why:
  section 0, point 1. The brief said six attributes; the code has seven, and body does nothing for two styles today.
- **His hand: grows and changes.** Today a hand is 7 or 8 cards (4 basics + the style's 2-3 + the Guard). CAP: 8 cards.
  - GETS one: the LEARN week card, or a loss to a man with a card you lack (section 3).
  - LOSES one: only by his choice - when the hand is full, a new card REPLACES one (the Jab and the Guard cannot go).
    A HURT HAND (section below) takes no card away; it makes one dearer.
  - IMPROVES one: the BELT NIGHT after each rung. A sharpened card changes WHAT it does, not only its numbers
    (S578 critic: +damage on every card breaks the level-0 table). The first three sharpenings, each to be measured:
    Sharp Jab (a landed Jab keeps the lead), Heavy Cross (crit +5 at full reach), Tight Guard (the Guard goes with 3
    punches, not 2). Each card is sharpened once at most.
  - Answers (Block high / low, Slip, Roll, Step back, Trade, Clinch) and moves (step in, step back) are the same for
    every man and never change: they are the fight's grammar, not loot.
- **His hurt: carries, with a floor.** After a bout his head comes back to **80%** at the next bell if it ended under
  80%; body and stamina come back full. The carried hurt has a NAME and a picture (CUT EYE for the head) so the player
  sees why he starts lower. REST clears it to 100%. Never below 80%: at 60% the next bout is lost three times in four
  (section 0, point 2). A bout he won by stopping the other man, or with his head above 80%, carries nothing.
  - HURT HAND (after a bout in which he was knocked down twice): his heaviest punch costs 1 more stamina next bout. One
    rest clears it. NOT in the first slice (it needs a new rule switch measured first).

## 3. The decisions between bouts (each changes something the player SEES in the next fight)

### 3.1 THE OFFER - who you fight (pick 1 of 3)
| option | the man | what a win does | what changes in the next fight |
|---|---|---|---|
| TUNE-UP | a style of your choice, one attribute -1, one habit shown | 1 step on the rung, no belt-night progress | an easier man; his habit is printed on his side |
| EVEN | the rung's man, two habits, one shown | 1 step on the rung | the rung's standard bout |
| DANGEROUS | the rung's man +1 to one attribute, habits unknown | finishes the rung at once (skips its second bout) | a harder man you know nothing about; one bout less to carry hurt through |
A man who beat you comes back as the EVEN offer of your next bout as a RIVAL (Dola's rival idea): you know every habit
he showed you, he knows yours (he leads with what beat you).

### 3.2 FIGHT WEEK - how you prepare (pick 1 of 3 week cards)
Three cards are dealt each week from five; REST is always one of them when you carry a hurt.
| week card | does | what changes in the next fight (measured where a bot can measure it) |
|---|---|---|
| LEARN <card> | a new card joins the hand (pick what it replaces if full) | the card is in your hand from the first exchange; +3 to +10 a bout for the style it is offered to |
| REST | head 100% at the bell, the named hurt healed | +7 to +10 against carrying head 80% |
| STUDY HIS TAPE | two more of his habits shown before the bell and on his side of the fight screen | his habits are printed; worth what the player reads from them (a bot cannot measure it; PLAY critics judge it) |
| CONDITIONING | your stamina starts the bout +2 over the tank (gone after round 1) | the stamina bar starts above full; measured before it ships, bar under +8 for every style |
| SPARRING (with a man of his style) | his first lead of every round is shown one exchange early | the lead card of his round is face up; measured on the habits tool before it ships |

### 3.3 HAND FULL - what goes (pick 1 of up to 6)
Any card but the Jab and the Guard. In the fight, the card that went is simply not in the hand.

### 3.4 BELT NIGHT - after a rung (pick 1 of 2 sharpened cards), section 2.

### 3.5 THE CORNER - between rounds (exists, fight4 v0.590.3): LEGS +4 stamina, BODY +5, HEAD +5. Unchanged here.

Cut on purpose (they change nothing the player sees in the fight, or they break the table): "+1 to an attribute"
(section 0), money to spend, the weight cut, a coach you hire, an age.

### The offer table - which card each style may LEARN (rule: worth 3-10 points to that style, never more than REST)
| style | may learn | out (and why) |
|---|---|---|
| out-fighter (Silk) | Overhand (+10), Right Hook (+10), Left Body Hook (+3) | Uppercut (+20: he stops being an out-fighter) |
| counter-puncher (Ghost) | Overhand (+5), Stiff Jab (+1, a weak offer) | Uppercut (+11: a hair over the bar - measure again at 120 bouts a seed) |
| pressure (Iron) | none of today's cards help (-3 to -1) | the pressure fighter's road needs his own offers: a CONDITIONING card (his cardio is worth +16 a point) or a sharpening; to be sized |

## 4. The opponents

- **How the next one is chosen:** the OFFER (3.1). Each rung has its pool: a style (one of three), the rung's attribute
  level (Club -1 to one attribute, Regional = the pool fighters as they are, National +1 to one attribute, Title +1 to
  two), and 1-3 HABITS from `fight4_habits.mjs` (block first, trader, back away, read the line, saver, body first...)
  that he follows at a stated rate. Names are invented (never a real fighter).
- **What the player knows before the bell:** his style, his record, his rung, and the habits SHOWN (one on the EVEN man,
  one on the TUNE-UP man, none on the DANGEROUS man, all of them on a RIVAL; STUDY HIS TAPE adds two). The fight
  screen already has "what you know about him": the shown habits are printed there in the same words.
- **Why habits and not bigger numbers:** the depth of fight4 is the read (S586 METHOD). A harder rung adds one
  attribute point (+3 to +16, section 0) and one hidden habit, so the step up is a harder READ, not only a bigger man.

## 5. The end

- **Won:** win the TITLE bout (the 7th bout on a clean road: Club 2, Regional 2, National 2, Title 1).
- **Lost:** the third loss ends the road. A loss does not move you down the rung: you fight on the same rung again.
- **Kept after a road (won or lost) - the RECORD BOOK:** your best road, belts won, rivals beaten. UNLOCKS: a road
  won unlocks the next fighter of that style (a different attribute spread), new week cards (CONDITIONING, SPARRING)
  and a HARDER ROAD (opponents +1 to one attribute on every rung). Never kept: cards, hurt, sharpenings. The fighter
  never starts a road stronger than the balanced table (the S578 critic line: the table at level 0 must stay true).
- **Why he starts again:** a road is about an hour, the man who beat him is named in the book, there is a fighter or a
  road he has not won, and every road deals different offers.

## 6. Kicks, wrestling and submissions (if TASK_FIGHT4MMA0 succeeds)

**As a ROAD that is earned, not as a card inside a boxing road.** The KICKBOXING road opens after the first boxing title;
the MIXED road (wrestling, submissions) after a title on the kickboxing road. Why:
1. Each rule set is balanced on its own table (FIGHT4MMA0 builds the mixed table separately). A kick learned in a
   boxing road would be a boxer breaking the rules of his own bout, and a cross-rule-set table nobody has measured.
2. It is the strongest "why start again" the game has: a new road is a new set of cards to read on the other man.
3. Inside the MIXED road the same week cards work: LEARN a takedown defence, STUDY HIS TAPE on a wrestler. The camp is
   the same screen; the offer pool changes.
A second fighter (a stable) was considered and left: it is FightCamp's game, and it doubles the balance to keep.

## 7. Every screen and what it is wired to

| screen | shows | wired to |
|---|---|---|
| NEW ROAD | the fighters you may take (locked ones grey, with what unlocks them), the road you may take | the fighter pool (`POOL`), the record book save |
| THE ROAD | the rungs as dots (won gold, lost red, now pulsing), record, losses left | road state: rung, bouts, losses |
| THE OFFER | three men as cards: painting, name, style, record, what a win does, one known habit | opponent maker (rung level, style, habits), rival list |
| FIGHT WEEK (mock-up) | you (hurt named), three week cards, the next man, your hand with its open slot | week deck, hurt carry, hand, his shown habits |
| WHAT GOES | your hand as cards, the new card above them | hand (cap 8; Jab and Guard locked) |
| THE FIGHT | fight4.html as today | fighter (`P.cards` = the hand, `P.a`), starting head %, his habits in "what you know about him", the opponent's `BOT` habit switches |
| AFTER THE BOUT | the result, rank earned (the rung dot fills), was -> now for the head, the habits of his that beat you (now known for a rematch) | road state, hurt carry, rival list |
| BELT NIGHT | two sharpened cards to pick from | hand, sharpening table |
| THE RECORD BOOK | road won or lost, what unlocked, rivals | the save across roads |

Every decision screen is a scene with choice cards (S544-S546): a painting, a name, at most four plain facts, its own
button, the rest in a tooltip. After a click the player lands where the change lives (the hand with the NEW card marked,
the head bar at 100% after REST).

## 8. First playable slice (one session to build)

A three-bout road: Club, Club, Regional final; two losses end it.
- road.html wrapping fight4.html: THE ROAD + THE OFFER (three men) + FIGHT WEEK (LEARN / REST / STUDY HIS TAPE) + AFTER
  THE BOUT; the road state in the browser's local storage; fight4.html reads the fighter (hand, start head %) and the
  opponent (style, attributes, habit switches, shown habits) from the URL.
- Carried head at 80%, REST to 100%. The offer table of section 3 (Silk: Overhand, Right Hook, Body Hook; Ghost:
  Overhand, Stiff Jab; Iron: REST and TAPE only until his own offers are sized).
- Club bouts as fight4's full 3 x 10 (3 x 6 was measured: styles 47 / 51 / 53 in the bar but only 9% end early against
  31% at 3 x 10 - short amateur bouts wait for a decision of their own).
- The measure that closes the slice: a road bot that picks its week cards by a rule of thumb wins the road at least 10
  points more often than one that picks at random (the CHOICE PREMIUM; the S585 thinking-premium idea applied to the
  run). If it does not, the week does not matter and the map goes back to the critics.

## Feedback loops (owner S541 rule)

| loop | feeds | feeds back? | brake and cap |
|---|---|---|---|
| WINNING FEEDS WINNING | a win moves you up a rung; a rung gives one belt-night sharpening | yes, weakly | the week pick comes win or lose (no reward for the win itself); each rung's man is +1 attribute (+3 to +16, section 0) against at most +10 a card; hand cap 8, one sharpening per card, three a road |
| LOSING FEEDS LOSING | a loss leaves a hurt (head 80%: -7 to -10 next bout) | yes | floor: never below 80% (60% would be -30); REST is always dealt when hurt; a loss does not drop the rung; three losses to end, so one bad bout is not the end of a session |
| THE WAR | a long bout leaves both hurt -> REST -> no new card -> the next rung is harder | yes | the DANGEROUS offer skips a bout (one less to carry hurt through); a stoppage win carries nothing |
| CARD COUNT | more cards -> slower reads (8 wide today) | yes | cap 8, a new card REPLACES one; the offer table keeps each card under REST's value |
| THE RIVAL | a loss -> he comes back knowing your habits -> another loss | yes | you know all of his habits too; a rival appears once per road per man |

One-rep trial (by hand, real numbers): `docs/RUNDESIGN1_RESULT.md`, section 2.
