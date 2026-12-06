# RUN_WEEK_S604 - the fight week: two days, the ring, the price of DOUBLE (page 7 of 9) - round 2 (RUNDESIGN4)

Scope: RUNSCOPE row 7; RUNDESIGN2 3.2 (two days, four coaches) kept where measured. Tags as page 1.

## Round 2: what changed and why
| change | answers |
|---|---|
| HALF is gone; REST takes ONE day (head 100%, the cut healed) and is the only heal - so it no longer competes with a drafting heal | A week 1 (REST dominated by HALF + HALF), B week 2 (merge REST and HALF) |
| DOUBLE is priced in cards, not head: SORE HANDS - his ring is 5, not 6, at the next bell (certain, named before he picks); the 15% knock is gone | A week 2, B week 1, B whole-run 6, A loop 2, task |
| TAPE is a day with no money (the purse is cut), and the only way (with the Sparring day) to turn the boss's second habit | A week 3, B week 3 |
| the ring of 6 is picked on this screen against the next man (the VERSUS screen folded in) | A SPEED |
| YOUR WEEK shows the head at the bell and the ring after the week, not a sum of % changes | B week 4 |
| CORNER TALK (the respec) is a day card once an act | B traits 3 |
| bar: always-DOUBLE within +-4 of always-NORMAL (B) and at least 8 under the reader (A) | A week 4, B 6, task |

## What he SEES, chooses, how often, what it costs
FIGHT WEEK: the gym; two day slots (three after a DANGEROUS win, page 6); the cards to drop in them: the four COACHES (page 2),
REST, TAPE, and once an act CORNER TALK. A coach card has a two-way switch NORMAL / DOUBLE; DOUBLE shows its price on the card:
"SORE HANDS: ring 5 at the next bell". The next man stands at the right; under him the ring strip of 6 he will take in.
Every coach card prints v NEXT and v BOSS for its best offer (page 1). How often: before every bout but the tune-up.

## The day cards
| card | days | does |
|---|---|---|
| COACH, NORMAL | 1 | the coach's draft: 3 cards + BANK (page 1) |
| COACH, DOUBLE | 1 | 3 cards, take 2; SORE HANDS: his ring is 5 at the next bell |
| REST | 1 | head 100%, the cut healed |
| TAPE | 1 | the next man's two habits; in a boss week, the boss's second habit (the face-down card turns) |
| CORNER TALK | 1, once an act | swap the latest trait or move a stat point (page 5) |
Hurt (RUNDESIGN2, kept): a loss leaves head 90%, a stoppage 80%, +10 back each bout; never stacks below 80%.

## Why SORE HANDS is the right price for DOUBLE
Round 1 priced DOUBLE in head: a 15% knock, never stacking, floored at 80, worth about -1 a bout against a second pick worth 0 to
+11; critic A measured always-DOUBLE 3.3 under the reader and over random by 11 (road_lines_a.mjs, 4,000 roads). A card-priced
cost works in the currency the pick pays in: two cards now, one ring slot less at the next bell. It is certain (no dice he cannot
steer) and it is a TIMING choice: DOUBLE before a tune-up or a SAFE man costs little; before a boss it benches a key. So
always-DOUBLE is wrong in boss weeks, and the reader DOUBLEs before the act's other man. If the probe still finds always-DOUBLE
over the bar, the price grows to two bells, not to dice.

## The numbers
| number | value | source |
|---|---|---|
| days a week | 2, 3 after a dangerous win | RUNDESIGN2 3.2 [ours, measured] |
| REST | 1 day, head 100%, cut healed | [design]; critic B |
| hurt | loss 90%, stoppage 80%, +10 a bout | RUNDESIGN2 [ours] |
| head 90% / 80% at the bell | -2 to -10 / -5 to -19 win points | RUNDESIGN2 s0 [ours] |
| DOUBLE | 2 of 3; ring 5 at the next bell | [design]; critic B |
| a ring slot | worth 0 to +11 (what one card is worth) | RUNDESIGN2 s0 [ours] |

## What it changes IN THE BOUT
The days decide what he holds (the drafts), the head he starts with (REST) and what he knows (TAPE). He can tell: the start head
on the fight screen; the new card's NEW tag; TAPE's habits on the man's side; a SORE HANDS bell shows the empty sixth slot in red.
THE AFTER-BOUT REPORT replays the week in one line: "Double on Pads: Check Hook, Stopping Jab - sore hands: Body Jab sat out".

## Menus
| menu | shows | wired to |
|---|---|---|
| FIGHT WEEK | day slots; coach cards with NORMAL / DOUBLE and the price; REST, TAPE, CORNER TALK; the next man; the ring of 6; YOUR WEEK (head at the bell, the ring) | run state; coach tiers; the draft sim |
| DRAFT | page 1, 3 cards + BANK, or 3 take 2 | pools |
| THE FIGHT | head at the bell, TAPE's habits, the red empty slot | fight4 newGame head + `known` |
| AFTER THE BOUT | the week in one line | run log |

## Feedback loops
1. Hurt -> REST -> one draft fewer -> weaker. Cap: REST is one day, the other day still drafts; hurt never stacks; +10 a bout.
2. DOUBLE -> more cards -> wins. Cap: SORE HANDS (ring 5 next bell), the ring of 6, one stat point an act.
3. Dangerous win -> 3 days -> more drafts -> wins. Cap: the third day is the only extra a win carries.
4. TAPE -> the boss's second habit -> the right key. Cap: a day without a draft; the second habit is one situation.

## The probe (after LEVERS1)
Harness: road_lines_a.mjs re-run on road3 (the draft modelled). Bars: always-DOUBLE within +-4 of always-NORMAL AND at least 8
under the reader; rest-when-hurt within +-4 of learn-when-hurt (RUNSCOPE, RUNDESIGN2 read +0.3); the reader rests under 40% of
days; TAPE taken in 30-70% of boss weeks by the reader. One-rep trial: the overview's round 2 walk.

## What a human would do
A boxing camp before a fight is the sparring partners you bring and the rest you take; FM24 sets intensity per player [John]. Ours
makes the day a coach and the coach a draft; the hard week costs what it buys with - your hands.

## Risks and avoid
- A week with BANK + DOUBLE + a bout reward can bring 4-5 cards: the ring of 6 is the brake.
- Avoid: decay, paid timers, money, a day that can only be wrong.
