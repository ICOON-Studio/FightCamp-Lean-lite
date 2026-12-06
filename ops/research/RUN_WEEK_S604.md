# RUN_WEEK_S604 - the fight week folded into the draft (page 7 of 9)

Scope: RUNSCOPE row 7; RUNDESIGN2 3.2 (two days, four cards) kept where measured. Tags as page 1.

## What he SEES, chooses, how often, what it costs
FIGHT WEEK: the gym, two day slots at the bottom (three after a dangerous win), and the cards to drop in them: the four
COACHES (page 2), REST (takes both days), TAPE (one day). On a coach card he sets the INTENSITY with a three-way switch:
HALF / NORMAL / DOUBLE, and the injury chance shows on the card itself. The next man stands at the right with his camp.
Every card prints NEXT a% -> b% (RUNDESIGN2's fitted table, extended by the probes). The bottom strip sums YOUR WEEK.
How often: before every bout. Cost: the days.

## The day cards
| card | days | does |
|---|---|---|
| COACH (one of four) | 1 | the coach's draft (page 1), at the intensity set |
| REST | 2 | head 100%, the cut healed (RUNDESIGN2, kept) |
| TAPE | 1 | his camp's drill off this bout + two habits shown (RUNDESIGN2, kept); $100 from the purse if the Sparring coach is tier 1 |
| (SPAR is now the Sparring coach's day) | 1 | the old SPAR's +1 for one bout becomes a +1 STAT offer toward the ceiling |

## Intensity (FM24's Half / Normal / Double without the decay)
| intensity | the draft | after the day |
|---|---|---|
| HALF | 2 offers | head +10 |
| NORMAL | 3 offers | - |
| DOUBLE | 3 offers, take 2 | a KNOCK at 15%: head 90% at the next bell (as CUT EYE: never stacks, floor 80) |
FM24's Half / Normal / Double individual intensity [John, unchecked: SI's manual refused us]. No stat decay: Punch Club 2's
developers dropped it after feedback [checked, gamingbolt interview] (John's "strong moves spend a resource training refills"
was NOT in that interview: dropped from our page).

## The numbers
| number | value | source |
|---|---|---|
| days a week | 2, 3 after a dangerous win | RUNDESIGN2 3.2 [ours, measured] |
| REST | both days, head 100% | [ours] |
| hurt | loss 90%, stoppage 80%, +10 a bout | [ours] |
| head 90% / 80% at the bell | -2 to -10 / -5 to -19 win points | RUNDESIGN2 s0 [ours] |
| DOUBLE's knock | 15% | [design]: 15% x (-2 to -10) ~ -1 a bout v a second pick worth 0 to +11 |
| HALF's heal | +10 | [design] = a tune-up's heal |

## What it changes IN THE BOUT
The days decide what he holds (the drafts), the head he starts with (REST, HALF, a KNOCK) and what he knows of the man
(TAPE). He can tell: the start head shows on the fight screen; the new card has its NEW tag; TAPE's habits sit on the man's
side. The after-bout page replays the week: "Double on Pads: Check Hook, Pivot Check - knocked: no".

## Menus
| menu | shows | wired to |
|---|---|---|
| FIGHT WEEK | day slots, 4 coach cards + REST + TAPE, intensity switch, injury %, NEXT %, YOUR WEEK | run state; coach tiers; the fitted table |
| DRAFT | as page 1, 2 or 3 offers by intensity | pools |
| THE FIGHT | head at the bell, TAPE's habits | fight4 newGame head (RUNDESIGN2 s8: needed) |
| AFTER THE BOUT | the week replayed | run log |

## Feedback loops
1. Hurt -> rest -> no draft -> weaker. Cap: hurt never stacks, +10 a bout, HALF heals +10 while still drafting 2 (RUNDESIGN2's
   rest share bar, under 40% for the even player).
2. DOUBLE -> more cards -> wins. Cap: the knock (15%), the ring cap 8, the ceilings.
3. Win dangerous -> 3 days -> more drafts -> wins. Cap: the third day is the only thing a win carries (RUNDESIGN2, kept).

## The probe (after LOCK2)
RUNSCOPE's bar kept: rest-when-hurt within +-4 of learn-when-hurt (RUNDESIGN2 read +0.3). New bars: always-DOUBLE within +-4
of always-NORMAL (else the knock is mispriced); the even player rests under 40% of days. Harness: road2.mjs with the draft.
One-rep trial: the overview's weeks by hand.

## What a human would do
FM24 sets intensity per player; Undisputed's camp is a few activities and a recovery [John]. Ours makes the day a coach and
the coach a draft, so the week is the build, not a schedule.

## Risks and avoid
- A week of 2 drafts + a win reward can bloat the hand; the ring cap 8 is the brake (page 1).
- Avoid: decay, paid timers, a day that can only be wrong.
