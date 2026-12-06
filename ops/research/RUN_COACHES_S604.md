# RUN_COACHES_S604 - coaches are the card pools (page 2 of 9) - round 2 (RUNDESIGN4)

Scope: RUNSCOPE row 2. Tags as page 1.

## Round 2: what changed and why
| change | answers |
|---|---|
| a tier adds KINDS only (cards, sharpens, attributes he may raise); ceilings come from the fighter's potential, never the tier | B coaches 1, A loop 3, B loop "gym tiers" |
| each coach has a SIGNATURE DAY: one of his three cards is always of his own kind | B coaches 2 |
| Parry flipped to a real lever: a block that stops a light punch opens his counter window | A coaches 1, A code check (Parry was a no-op: blockKeep 0) |
| Pull Back said for what it is: the switch `backCounter 1` turned on for its owner | A coaches 2, A code check |
| Catch refunds on a blocked MEDIUM or HEAVY punch (was light: never mattered) | A coaches 3, B coaches 3, both dead offers |
| Shoulder Roll changed: his Roll also covers a Cross (was: first Roll free = the USA edge, the same effect twice) | A code check |
| the coach card shows "3 of 7 left to teach" | B coaches 4 |
| "trained by" on the profile kept | A coaches 4 |

## What he SEES, chooses, how often, what it costs
FIGHT WEEK (page 7): four coaches along the gym wall as portrait cards: Pads, Defence, Strength and conditioning, Sparring.
Each card: name, tier as 1-3 stars, the kinds he deals (icons), "3 of 7 left to teach", and his signature day in one line.
He drags a day onto a coach; that coach deals the draft (page 1). How often: every coach day. Cost: the day.
Coaches are not hired in a run: the gym's coaches are the run's coaches (page 9).

## The four pools by tier (a tier adds kinds; potential sets ceilings)
| coach | tier 1 (every gym) | tier 2 adds | tier 3 adds | signature day (one card of three is always this) |
|---|---|---|---|---|
| Pads | Stiff Jab, Body Cross, Left Body Hook; sharpen light punches | Check Hook, Right Hook; sharpen medium | Uppercut, Overhand; sharpen heavy (later: Double Jab, Lead Uppercut, Shovel Hook) | a SHARPEN |
| Defence | Catch, Pull Back; +1 defence | Shoulder Roll, Frame, Parry | Pivot; sharpen answer cards | an ANSWER card |
| Strength and conditioning | +1 cardio, +1 body; stamina branches | +1 chin, +1 power | the Engine stamp (ARTS 2(2)) | a GAP step (half his school gap closed, page 4) or, with no gap, a stamina branch |
| Sparring | +1 speed, +1 timing; TAPE+ | Feint branches (page 4) | the belt boss's SECOND habit a week early | TAPE+ (the next man's two habits; in a boss week the boss's second habit) |
Ceilings: each attribute's ceiling is the fighter's own (his potential, set at NEW RUN) - a gym tier never raises it.

## The answer cards (Defence; each a slot in the ring, page 1)
| card | what it does [design, sized at about 1-2 stamina a round] | the code it uses | beats | gives up |
|---|---|---|---|---|
| Catch | a head block that stops a MEDIUM or HEAVY punch returns 1 stamina | blockTax / stamina [code] | the Storm (page 6) | nothing v light punches |
| Pull Back | his Step Back that makes the punch fall short opens his counter window (light punches) | `TUNE.backCounter 1` for him only - built, switched off for everyone [code line 400] | the man who leads from Mid / steps in | a slot |
| Shoulder Roll | his Roll also covers a Cross (at his block % - 10), not only hooks | the roll branch of `odds` | the Storm, the cross puncher | a straight that is not a Cross is still "moved into it" |
| Frame | his clinch holds +10 at Close | `clinchP` | the Storm, the Pinner | not at Mid |
| Pivot | once a round, Step Back off the ropes (today forbidden there) | `answers` needs !onRopes [code line 274] | the Pinner | costs 2 |
| Parry | a head block that stops a LIGHT punch opens his counter window (light punches) - today only a slip or roll does | the counter window after a slip [code line 400] | the jabber, the Long Man | light punches only |
None sits on the crit or adds hit %. Every number is [design]: each card has its own probe arm (below) and a unit test that goes red
on today's TUNE (the card changes the `odds` / `answers` output in its named situation and nowhere else: critic A whole-run 3).

## The numbers
| number | value | source |
|---|---|---|
| coaches | 4 kinds | John's Pads / Strength / Defence / Sparring [John] |
| tiers | 3 (stars) | FM24 star coaches [John, unchecked] |
| a coach teaches up to his tier | rule | MMA Manager [John, unchecked]; ARTS 4.4 [ours, design] |
| ceilings | the fighter's potential only | [design]; critic B |
| starting tiers | all 1, the school's home coach 2 | [design] |

## What it changes IN THE BOUT
The coach decides which cards exist to be drafted, so he shapes the ring: a Pads run throws more, a Defence run answers better,
a conditioning run lasts. How he can tell: the after-bout report names each card's coach ("Pull Back - Defence: 2 counters,
9 damage"); the profile's "trained by" bar sums the run.

## Menus
| menu | shows | wired to |
|---|---|---|
| FIGHT WEEK | 4 coach cards (tier, left to teach, signature), the days, REST, TAPE | run state, gym coach tiers (meta save) |
| DRAFT | the coach's portrait over the 3 cards | the coach's pool at his tier |
| GYM (between runs) | the coaches, tier stars, what the next tier opens | meta save, page 9 |
| PROFILE | "trained by": days with each coach | run log |
| AFTER THE BOUT | the coach beside each card's line | run log + fight log |

## Feedback loops
1. Coach day -> cards -> wins -> bout reward -> more cards. Cap: the ring of 6, one stat point an act, potential.
2. Tier up (meta) -> wider pools -> easier runs. Cap: a tier adds kinds, never ceilings (page 9 bar: run 10 <= run 1 + 10).
3. One coach always -> the same deck every run. Cap: the bosses come from a pool (page 6) and their keys sit in at least two
   pools; the signature days make each coach a different question.

## The probe (after LEVERS1)
Deck spread: "Pads first" v "Defence first", each picking by the printed numbers, share <= 60% of the drafted slots (1,000 runs a
pair, 6 schools). Each answer card on v off, the same man: +2 to +8 against the style it names, within +-3 against the others.

## What a human would do
FM rates coaches by stars and lets each run sessions; NSM ties card supply to buildings and coaches [John]. Ours: the coach is
chosen every day, so the build is the sum of his days, readable on the profile.

## Risks and avoid
- Each answer card is a rule in the fight: it must pass the fight's own bars (LOCK3 / LEVERS1) before it ships.
- Avoid: wages inside a run, timers, coaches as gacha.
