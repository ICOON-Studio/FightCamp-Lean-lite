# RUN_COACHES_S604 - coaches are the card pools (page 2 of 9)

Scope: RUNSCOPE row 2. Tags as page 1.

## What he SEES, chooses, how often, what it costs
The FIGHT WEEK scene (page 7): his four coaches stand along the gym wall as portrait cards: Pads, Defence, Strength and
conditioning, Sparring. Each card: name, tier as 1-3 stars, the three kinds he deals (icons), one line "can teach up to
Uppercut" / "raises cardio to 7". He drags a day onto a coach; that coach deals the draft (page 1).
How often: every day of every fight week. Cost: the day. Coaches are not hired in a run: the gym's coaches are the run's
coaches (page 9, the meta).

## The four pools by tier (a coach can't teach above his tier)
| coach | tier 1 (every gym) | tier 2 adds | tier 3 adds |
|---|---|---|---|
| Pads | Stiff Jab, Body Cross, Left Body Hook; sharpen light punches | Check Hook, Right Hook, Double Jab; sharpen medium | Uppercut, Overhand, Lead Uppercut, Shovel Hook; sharpen heavy |
| Defence | Catch, Pull Back; +1 defence to 6 | Shoulder Roll, Frame, Parry; defence to 7 | Pivot; defence to 8; sharpen answer cards |
| Strength and conditioning | cardio, body to 6; stamina branches of light cards | + chin, power to 7 | all four to 8; the Engine family stamp (ARTS 2(2)) |
| Sparring | speed, timing to 6; TAPE+ (two habits of the next man) | Feint (taught), to 7 | to 8; Sparring partner: one habit of the belt boss shown a week early |
The ceiling a coach can reach is ALSO capped by the fighter's own ceiling (his potential, page 1). A tier is the gym's.

## The answer cards (the Defence pool; new, sized at about 1 stamina a round, ARTS's price rule)
| card | what it does | beats | gives up |
|---|---|---|---|
| Catch | a head block that stops a light punch returns 1 stamina | the jabber | nothing v heavy punches |
| Pull Back | a step back at Mid that makes his punch fall short opens a counter window | the man who leads with a straight | costs 2, not 1 |
| Shoulder Roll | his first Roll a round costs 0 | hooks | (same as Philadelphia's edge: not offered to that school) |
| Frame | his clinch holds +10 at Close | the pressure man | not at Mid |
| Pivot | once a round, step back off the ropes (today forbidden on the ropes) | being pinned | costs 2 |
| Parry | a body block against a light punch keeps the lead with him if nothing landed | the body jabber | light punches only |
None sits on the crit or adds hit %. Numbers are [design]: each needs its own probe arm (below).

## The numbers
| number | value | source |
|---|---|---|
| coaches | 4 kinds | John's Pads / Strength / Defence / Sparring [John]; our evening pads already exist in the gym game |
| tiers | 3 (stars) | FM24 1-5 star coaches [John, unchecked: SI's page refused us]; NSM's bronze / silver / gold / black [John, unchecked: not in the thread I opened] |
| tier ceiling | 6 / 7 / 8 an attribute | [design]; the POOL men run 4-8 [ours] |
| a coach teaches up to his tier | rule | MMA Manager [John, unchecked]; ARTS 4.4 (coach grade gates the cards) [ours, design] |
| starting tiers | all 1, the school's home coach 2 | [design] |

## What it changes IN THE BOUT
The coach decides which cards exist to be drafted, so he decides the shape of the hand: a Pads-heavy run throws more
(Overhand, Double Jab), a Defence-heavy run answers better (Catch, Frame), a conditioning run lasts (the stamina numbers on
every card). He can tell in the bout: his row of cards and his answer row look different from the last run's, and the odds
on them say why.

## Menus
| menu | shows | wired to |
|---|---|---|
| FIGHT WEEK | 4 coach cards, the days, REST, TAPE | run state, gym coach tiers (meta save) |
| DRAFT | the coach's portrait over the 3 cards | the coach's pool at his tier |
| GYM (between runs) | the coaches, tier stars, what the next tier opens | meta save, page 9 |
| PROFILE | "trained by" bar: days with each coach | run log |

## Feedback loops
1. Coach day -> cards -> wins -> bout reward -> more cards. Cap: the ring cap 8, the tier ceiling, potential.
2. Tier up (meta) -> wider pools -> easier runs. Cap: a tier adds KINDS (new cards, new attributes) and raises ceilings only up
   to the fighter's own potential, which does not grow with the gym (page 9's bar: run 10 <= run 1 + 10).
3. One coach always -> the same deck every run. Cap: the school's home coach changes with the school; the boss habits
   (page 6) reward cards from at least two pools.

## The probe (after LOCK2)
Bar from RUNSCOPE: two runs from the same start with different coach habits ("Pads first" v "Defence first", each picking by
the printed odds) end with decks that share <= 60% of their cards (Jaccard on known cards + branches). 1,000 runs a pair, 6
schools. Second bar: each answer card on v off, the same man: +2 to +8 against the style it names, within +-3 against the
others (a situational lever, RUNDESIGN2 finding 3). One-rep trial: the overview walk lists the deck at the Title.

## What a human would do
FM rates coaches by stars and lets each run sessions; NSM ties card supply to buildings and coaches [John]. Ours differs in
one way: the coach is chosen every day, so the build is the sum of his days, readable on the profile as "trained by".

## Risks and avoid
- Defence cards are new rules in the fight: each is a LOCK2-era change and must pass the fight's own bars first.
- Avoid: wages inside a run (money is the gym game's job), timers, coaches as gacha.
