# RUN_SIGNATURE_S604 - corner traits: three paths of three tiers (page 5 of 9) - round 2 (RUNDESIGN4)

Scope: RUNSCOPE row 5. Tags as page 1.

## Round 2: what changed and why
| change | answers |
|---|---|
| The Pull Counter no longer needs the Pull Back card: the trait turns `backCounter` on for him (up to a Cross) | A traits 1, A code check (Matador III needed a card and a switch that are off) |
| Make Him Miss = his counter window takes punches one weight heavier (`counterW` +1); round 1's "one more card" is not a rule the window has (it takes ONE reaction) | A traits 2 |
| tiers I and II each change a DECISION (or are worth about 2 stamina a round), each with a chip | A traits 3, B traits 2 |
| the school-edge exclusions are dropped: no edge equals a trait now (page 4), so the offer is predictable | B traits 1 |
| one respec an act: swap the latest trait for another of its tier, priced in a day (CORNER TALK, page 7) | B traits 3, B 3 missing 5 |
| the tier III bar (a reader gains +3 v the wind-up) extended to the ghost bot | B traits 4 |
| "the read is the counter" for tier III kept | A traits 4 |
| Engine III renamed The Onslaught (round 1's "The Storm" is now a boss habit family, page 6) | naming |

## What he SEES, chooses, how often, what it costs
BELT NIGHT, after a belt (page 6): the corner, his coach holding the belt; three cards on the ring apron in path colours (green Body
Snatcher, blue Matador, red Engine), tier I / II / III, one icon line. He takes ONE (a belt pays one thing; at the Regional belt
one of the three is the allied school, page 4). Which three: the next tier of each path he started, filled with tier I of the
others. How often: three belt nights before the Title (Club, Regional, National) = 3 slots at most. Cost: the cards not taken.

## The nine traits
| path | I (a decision) | II (a decision) | III (the signature: once a round, a visible wind-up) |
|---|---|---|---|
| Body Snatcher | **Body Tax**: every body punch of his that lands takes 1 stamina (today only the pressure man's body crit drains) - aim low | **Sit Down on It**: on a tired man (3 or less) his low block stops these body punches 15 worse - tire him, then dig | **The Liver Shot**: wind-up = he dips the left shoulder; a Left Body Hook that drains 2 and, landed on a man at half body or less, takes his next lead; a blocked one gives up the lead |
| Matador | **Light Feet**: once a round his Step Back cannot fail (today it rolls, `backP`) - pick the moment | **Make Him Miss**: his counter window takes punches one weight heavier (counterW 2 -> 3: Overhand, Uppercut) - slip for the big one | **The Pull Counter**: wind-up = he leans back; when his Step Back at Mid makes a punch fall short, his counter window opens (his own `backCounter`, up to a Cross) and a Cross there lands +2; a man who has seen it twice steps in instead (it can be read) |
| Engine | **Second Wind**: once a round his BANK (the press window's breath) gives +3, not +1 - press or breathe | **Walk Him Down**: his Step In costs 0 when the man is on the ropes - pin him | **The Onslaught**: wind-up = he plants his feet; a three-punch combination at Close whose third punch costs 0; a miss with all three gives up the lead |
All sizes [design]. The tier III is ARTS's "Signature with a wind-up" (SYNERGY1 G): one a round, a threat that teaches reading; at
most two once-a-bout cards (ARTS's Yi Xian cap). None sits on the crit or adds hit %.

## CORNER TALK (the respec)
Once an act, a fight-week day may be CORNER TALK instead of a coach: swap his latest trait for another of the SAME tier he could
have been offered, or move one stat point to another attribute under its ceiling. Cost: the day (one draft fewer). It keeps the
paths honest once a boss shows what he answers (critic B).

## The numbers
| number | value | source |
|---|---|---|
| paths x tiers | 3 x 3 | MT2 champions [John, unchecked] |
| slots | 3 (one a belt; 2 if he takes the allied school) | [design]; RUNSCOPE "3-5, small on purpose" |
| a trait's size | a decision, or about 2 stamina a round; under +6 v the field | [design], both critics; ARTS price rule raised |
| respec | one an act, costs a day | [design], critic B |

## What it changes IN THE BOUT
Each trait is a chip in the ring corner that lights when it fires ("Body Tax: -1 stamina"), never on the fighters (owner S562).
The signature card is gold in his row once a round and shows its wind-up to the other man - the house bot and the ghost bot read
it too. THE AFTER-BOUT REPORT counts each trait's firings and what they did.

## Menus
| menu | shows | wired to |
|---|---|---|
| BELT NIGHT | the belt, 3 cards in path colours (one may be the allied school) | run state: traits, path tiers; the trait table |
| FIGHT WEEK | CORNER TALK card once an act | run state |
| THE FIGHT | trait chips, the gold signature card, the wind-up icon | fight4: per-fighter traits (a trait hook: needed) |
| AFTER THE BOUT | firings per trait | the fight log |
| PROFILE | the slots, the path bar I-II-III | run state |
| GHOST CARD | his traits as coloured pips | ghost save (page 8) |

## Feedback loops
1. Trait -> wins -> next belt -> next tier. Cap: three belts = three slots; the tier III is once a round, visible, and read.
2. One path every run -> one build. Cap: the bosses come from a pool (page 6), each family answered by different paths.
3. Signature -> read -> answered. Self-limiting by design.
4. Respec -> always the right trait. Cap: once an act, and it costs a draft.

## The probe (after LEVERS1)
No trait over +6 v the field (on v off, the same fighter, 3 styles x 4 seeds x 240 bouts); two paths reach the Title within 5
points of each other (2,000 runs a path, a reading drafter); tier III: the reading house bot AND the ghost bot that have seen the
wind-up gain +3 or more against it. Unit test per trait: red on today's TUNE.

## What a human would do
StS hands a relic after each boss; Monster Train picks a champion path. Ours: one trait a belt, small enough to read, each one a
choice the player makes in the ring rather than a number he never sees.

## Risks and avoid
- Chips crowd the screen: they sit in the ring corner (owner S562).
- Avoid: crit, plain hit %, a trait that stacks with the same kind, any trait sold.
