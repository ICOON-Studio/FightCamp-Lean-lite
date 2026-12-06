# RUN_BELTS_S604 - the acts, the route and the bosses (page 6 of 9) - round 2 (RUNDESIGN4)

Scope: RUNSCOPE row 6; THE ROAD (RUNDESIGN2_MAP s4) where measured; the owner's "Yes, real belts" (Q-406). Tags as page 1.

## Round 2: what changed and why
| change | answers |
|---|---|
| BOSSES FROM A POOL: 12 bosses, 3 an act, one drawn per act at NEW RUN, all four shown on the map from the start | B whole-run 2, B belts 1, B loop "fixed bosses", task |
| every boss habit is one the BASIC deck cannot answer, with a boss rule that shuts the basic answer, and a red bar: the basic deck v the boss <= 35%, a deck with one key 50%+ | A belts 1, A missing 2, A whole-run 2, task |
| three of the six habit families are LEAD habits (he does it with the lead); every map holds at least two | A belts 2 |
| each boss has TWO habits: the first on the map, the second only through TAPE (or the Sparring day) | B belts 2, A week 3 |
| the Title boss is a rung above the National (+2, not +1) | B belts 3 |
| a lost boss returns as a RIVAL: he keeps his first habit and draws a NEW second habit (from another family), hidden until TAPE | B belts 4 |
| a belt pays ONE thing (a card of three: a trait, or at the Regional the allied school); a belt win pays no bout reward on top | A loop 1 |
| a LOSS pays a 2-card sharpen (the consolation) | A loop 1 |
| THE ROUTE has its own section: three men on the card before a non-boss date, reward and risk printed | B whole-run 7, B 3 missing 2 |
| the run is shorter: 7 wins to the Title in at most 10 dates (was 12) | B whole-run 9, B SPEED |
| the act's other man fights at the boss's rung | task feedback loop |
| the Title boss's trait is drawn at the Title week to answer the player's strongest trait path | A belts 3 |

## What he SEES, chooses, how often, what it costs
THE RUN MAP (a strip on every run screen): four belts left to right (Club, Regional, National, Title), dates as dots, losses as
gloves. Each belt shows its BOSS from the first minute: a painted man, name, flag, style, his first HABIT as one card, his
sharpened card, his trait; a face-down card for the second habit (TAPE turns it). The boss is a man you prepare for.

## The acts
| act | dates in it | rung of the boss and his act-mate | belt pays (one card of three) |
|---|---|---|---|
| Club (your gym's show) | the TUNE-UP (rung -1, no week before it) + the boss | -1 | a trait |
| Regional (England Boxing, London region) | one man + the boss | 0 | a trait or the allied school (page 4) |
| National (England Boxing national championships) | one man + the boss | +1 | a trait |
| Title (the first pro belt: a BBBofC area title) | the boss | +2 | the run is won: the legacy card (page 8) |
Seven wins to the Title, at most 10 dates, 3 losses end the run (a tune-up loss counts half). A rung is one attribute (3-7 win
points) [ours]. Organisations real, fighters fictional; John checks the bodies for the gym's country.

## THE ROUTE (non-boss dates)
Before the act's man (and before a rematch after a loss) THE OFFER deals three men as cards, each with his v-% and his pay:
| man | rung | pays | the act |
|---|---|---|---|
| SAFE | act rung -1 | a 2-card bout reward; head +10 | no step: the date is spent |
| EVEN | act rung | a 3-card bout reward | one step |
| DANGEROUS | act rung +1 | a 3-card bout reward + a THIRD DAY next week | one step |
Printed on each card: v-% now, "pays: 3 cards + 3rd day", "a loss: head 90%, 1 of 3". The SAFE man is a breather that costs a
date (10 dates, 7 wins): the clock is the price. RUNDESIGN2's dangerous man was dead (11 picks in 4,245) when it paid only the
day; here it is a step AND the day - to be measured.

## THE BOSS POOL (12 bosses, six habit families, each family twice)
A boss = his act's rung + a HABIT (forced in the bot's table) + a BOSS RULE (a switch for him alone) + one sharpened card + one
trait + a SECOND habit (hidden). The basic deck = Jab, Body Jab, Cross, Left Hook + Guard, Feint, the six answers.
| family | first habit (shown) | boss rule | why the basic deck fails (code) | keys (two pools at least) | second habit (TAPE) |
|---|---|---|---|---|---|
| THE HOLDER (answer) | clinches every lead at Mid or Close | his clinch costs 1, not 2 | the hold is 80% (60% the second a round); only an Uppercut or Left Body Hook OPENER cuts it (`clinchUp` 25) and no basic card is either; at Long only a reach man lands | Pads: Left Body Hook, Uppercut, Pushing Stiff Jab (to Long, where he cannot hold); S and C: Liver Hook, +1 cardio | blocks low when tired |
| THE LONG MAN (LEAD) | leads with reach straights from Long, then steps back after every combination | his Step Back after a combination is free | no basic card reaches Long without reach ([1,2]); a counter or trade needs a punch that reaches, so his leads are free; on your lead the step in is shown to him | Pads: Long Cross, Pushing Stiff Jab, Measuring Body Jab; Defence: Parry (with a card that reaches); Engine II Walk Him Down | jabs to the body when you step in |
| THE GHOST (answer) | slips every straight, rolls every hook | his counter after a slip takes one weight heavier | all four basics are straights or hooks; slipEnd ends the combination on the first working slip (line 73); a feint gets past once a round (feintCap 1) | Pads: Uppercut, Inside Uppercut, Pawing Jab; Sparring: Feint branches | after two slips in a row, blocks high |
| THE SHELL (answer) | covers up against every lead (both zones, his block % -10) | his guard meter is 10, not 6 | blocked basics chip the guard 1 or 2 (line 349) against a meter of 10 that regains 2 an exchange: about one break a round [design estimate] | Pads: Cross Through, Looping Overhand, Hook on the Guard, Snapping Jab, Lifting Uppercut, Switch Hook; Engine III The Onslaught | trades a Right Hook when his guard breaks |
| THE STORM (LEAD) | steps in and throws three at Close, the third heavy, every exchange | he may step in again after you step back; his heavy drives through a block 10 worse | Step Back (the basic way out at Close) is undone by his second step; a block meets the heavy 10 worse; a basic trade lands but never takes his step in | Pads: Stopping Jab, Pivot Check, Counter Check; Defence: Pull Back, Catch, Shoulder Roll, Frame | gasses: stamina 3 or less by round 3, then holds |
| THE PINNER (LEAD) | pushes you to the ropes (Stiff Jab, steps in), then hooks at Close | on the ropes your block is 10 worse against him | on the ropes Step Back is forbidden (line 274) and only the LEADER may circle (`stepsOf`); the basic defender has no way off | Defence: Pivot, Frame; Pads: Stopping Jab, Counter Check | after a landed hook, steps back to Mid |
| act | boss 1 | boss 2 | boss 3 |
|---|---|---|---|
| Club (-1) | Danny Marsh, pressure - Holder | Lee Okafor, out-fighter - Long Man | Sam Pryce, pressure - Pinner |
| Regional (0) | Tomas Varga, counter - Ghost | Jordan Hale, pressure - Storm | Aziz Rahimi, counter - Shell |
| National (+1) | Kofi Mensah, out-fighter - Long Man | Marek Novak, pressure - Holder | Dev Sharma, counter - Ghost |
| Title (+2) | Rafael Ortega, counter - Shell | Callum Reid, pressure - Storm | Yusuf Demir, pressure - Pinner |
The draw: one boss an act; no family twice in a run; at least two LEAD families (Long Man, Storm, Pinner) on every map. That
leaves dozens of maps where round 1 had one. The gym widens the pool (page 9): a fresh gym starts with bosses 1 and 2 of each
act; the third joins once that act's belt has been won.
THE TITLE BOSS ANSWERS YOUR PATH: at the start of the Title act his trait is set to the counter of the path where the player holds
the most tiers (shown on his card at once): v Body Snatcher "Iron Body" (his body bar +10), v Matador "Cuts the Ring" (your Step
Back against him costs +1), v Engine "Smother" (your third punch at Close is hit -10). A run that spread its traits meets a plain
boss [design].
Every key above is [design] until the probe: a family whose basic-deck bar fails (the basics reach 35% or more) gets a harder
boss rule before it ships; a family no key lifts to 50% is cut.

## What it changes IN THE BOUT
The boss plays his first habit every time and his second in its situation. A man who brought a key sees its cause line fire
("Pushing Stiff Jab: Okafor is on the ropes"); a man who did not meets the boss rule. THE AFTER-BOUT REPORT opens with the
habit line: "Varga slipped your straights 11 times; your Uppercut got through 4".

## Menus
| menu | shows | wired to |
|---|---|---|
| RUN MAP (strip on every run screen) | belts, dots, gloves, four boss cards with habit 1 and a face-down habit 2 | run state; the boss pool + the draw |
| THE OFFER | three men (SAFE / EVEN / DANGEROUS) with v-%, pay, risk | the opponent maker |
| FIGHT WEEK | the boss card beside the ring of 6 | boss table |
| THE FIGHT | his habits forced, his boss-rule chip, his trait chip | fight4 bot answer table, per-fighter switches |
| BELT NIGHT | the belt, three cards (page 5, page 4) | run state |
| AFTER THE BOUT | the habit line first | fight log + boss table |

## Feedback loops
1. Belt -> stronger -> next belt. Cap: a belt pays one card; each act's boss is of a different family, so the key bought for one is
   rarely the key to the next; the Title boss is +2.
2. Win -> bout reward -> win (the runaway, critic A). Cap: belts pay no bout reward on top; a loss pays a 2-card sharpen, so a loss
   is not a dead week; the ring of 6.
3. Loss to a boss -> RIVAL with a new second habit -> a new read, not a repeat. Self-limiting.
4. Boss pool shown from the start -> drafting only for the boss -> the next man gets easy. Cap: v NEXT and v BOSS on every card
   (page 1); the act's man at the boss's rung.
5. Known pool -> a wiki answer per family. Cap: two habits, the second hidden; a family's keys are 4-6 cards across two pools, so
   the answer is a kind, not a card.

## The probe (after LEVERS1)
Per family, the boss bar: the basic deck (5 cards, the school card in) v the boss <= 35%; the same deck + one named key >= 50%
(critic A). Run bars (road3, the draft modelled): the reader reaches the Title 30-40%; no fixed strategy within 8 of the reader;
two runs of the same school share <= 60% of the drafted slots (critic B). Route: the dangerous man is taken 15-40% by the reader.

## What a human would do
StS puts the act boss at the top of the map from the first floor and draws him from a small pool per act; ours shows his habit
too, so the act is a camp - which is what a boxing camp is.

## Risks and avoid
- Six boss rules are six switches in the fight: each is a per-fighter TUNE override, passing the fight's bars first.
- Avoid: a boss only one card beats (lock and key); belts sold or skipped.
