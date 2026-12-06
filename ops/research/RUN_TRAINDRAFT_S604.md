# RUN_TRAINDRAFT_S604 - training as a draft: pick 1 of 3 or skip (page 1 of 9)

Scope: `ops/research/RUNSCOPE_S604.md` row 1. Design only, nothing built. Tags: [ours] measured in a file of ours, [checked] a
source I opened on 6 Dec, [John, unchecked] John's number I could not open, [design] ours, to be probed after LOCK2.

## What he SEES, chooses, how often, what it costs
A scene: the coach he picked for the day stands at the pads; three cards lie on the canvas in front of him. Each card is a
painting of the move or the drill, its name, at most four facts, its own button. Under them one small grey button: SKIP.
- **NEW MOVE** - a punch or an answer card he does not know (e.g. Check Hook). Facts: range, cost, what it beats ("beats a
  slip"), and NEXT a% -> b% against the next man.
- **SHARPEN** - one card he knows, shown as a fork of two (page 3). He picks the card here; the branch on the next screen.
- **+1 STAT** - one attribute one step toward its visible ceiling (bar with a notch). Only the Strength and conditioning coach
  and the Sparring coach deal these (page 2).
- **SKIP** - head +10 (a light day) or +$150 to the purse. The purse pays only for RETRAIN (below) and TAPE.
How often: every coach day of the fight week (2 days, 3 after a dangerous win; page 7) and once after a WIN (the bout reward,
drawn from all four coaches). A run of about 9 bouts gives about 16 offers; the even player takes about 12 (a design guess).
What it costs: the day. A coach day is a day not resting (page 7). Nothing is paid in money except RETRAIN.

## THE RING CAP replaces card removal (a finding, read in the code)
The card fight deals no hand: every move he knows is on the table every exchange (`fight4_rules.mjs` mkF `list`,
`punchesAt` filters only by reach and cooldown) [ours]. A thin deck therefore draws nothing better, so Slay the Spire's
removal (75 gold, +25 a use [checked]) has nothing to thin here. What makes a pick costly instead:
- **8 cards go into the ring.** On the versus page, against the man he can see, he picks which 8 of his known cards he takes.
  The school's starting card always goes (page 4). A card left out costs nothing and comes back next bout.
- Until he knows 9 cards the cap never bites (start = 5: Jab, Body Jab, Cross, Left Hook + the school card).
- **RETRAIN** (the removal's price ladder kept): swap a sharpen branch for its other one: $300, then +$100 each time [design,
  StS's 75/+25 shape].

## The offer lists (boxing; names from the card list, `CARDS` in fight4_rules.mjs)
| coach | NEW MOVE pool | SHARPEN | +1 STAT |
|---|---|---|---|
| Pads | Stiff Jab, Check Hook, Body Cross, Left Body Hook, Right Hook, Uppercut, Overhand; new: Double Jab, Lead Uppercut, Shovel Hook [design, need engine cards] | punches | - |
| Defence | answer cards: Shoulder Roll, Catch, Pull Back, Frame, Pivot, Parry (page 2) | answer cards | defence |
| Strength and conditioning | - | stamina branches only (page 3) | cardio, body, chin, power |
| Sparring | Feint (Brazil start, page 4), the habit read (TAPE+) | - | speed, timing |
The three offers on a day: one of each kind the coach deals, then filled from his pool; a card already known, a card
already sharpened or a stat at its ceiling is never offered. A draft with empty places fills them from the bout-reward pool
(all four coaches) - a rule the overview walk added.

## The numbers
| number | value | source |
|---|---|---|
| offers a draft | 3, skip allowed | StS 1 of 3 or skip [John, unchecked: the fandom page refused us]; NSM's cards-only growth [checked, developer's post] |
| cards to the ring | 8 | [design]; ARTS_SCOPE said 11 for every art; boxing has 11 cards + 3 new, so 11 would never bite |
| starting known cards | 5 | the four BASICS [ours] + the school card (ARTS 5) |
| what +1 attribute is worth | 3-7 win points a bout (one rung) | RUNDESIGN2 s0 [ours] |
| what a new card is worth | 0 to +11 (Overhand for Silk +7 to +11, Right Hook 0 to +1) | RUNDESIGN2 s0 [ours] |
| stat points in a run | = his potential stars, 2-5 | [design], NSM-style ceiling |
| skip | head +10 or $150 | [design] |
| RETRAIN | $300, +$100 each | [design], StS removal shape [checked] |
| wins pay the purse | $250 a win, $500 a belt | [design] |

## What it changes IN THE BOUT, and how he can tell
- A NEW MOVE is a card in his row of the fight screen with a NEW tag for its first bout. The fight log already counts damage
  per card (RUNDESIGN2 s8, `e.p && e.dmg`): the after-bout page prints "Check Hook: 3 landed, 14 damage".
- A +1 STAT moves a number on the cards he already holds (power -> damage via `dmgOf`, defence -> block / slip %, cardio ->
  stamina pool 3 a point). The odds he sees on every card are the proof: "Block 88% (was 85%)".
- How he can tell he chose well: the card he drafted shows up in the "what won it" line (the fight's own cause list,
  `causeOf`). A draft that never fires prints "Body Cross: never in range".

## Menus (S425)
| menu | shows | wired to |
|---|---|---|
| DRAFT (after a coach day / a win) | coach, 3 cards, SKIP | run state: known cards, sharpenings, stats, ceilings; the coach's pool + tier |
| VERSUS (before the bell) | his known cards, 8 lit; the man's cards | the ring cap; F4Career.fighter_of(known) (PROGRESSION_SCOPE b) |
| THE FIGHT | the 8 cards, NEW tag | fight4 newGame's `known` list |
| AFTER THE BOUT | per-card damage, was -> now on stats | fight log damage per card |
| PROFILE (the build) | known cards as a fan, stat bars with ceilings | run state |

## Feedback loops
1. Win -> bout reward pick -> stronger -> win. Cap: the rung rises one attribute a belt (THE ROAD), a pick never adds hit %
   over the card's own edge (PROGRESS bar), stats stop at the ceiling (potential 2-5 a run).
2. More cards -> more answers -> more wins. Cap: 8 go to the ring; past 8 a pick only changes WHICH 8.
3. Skip -> rest -> fewer cards. Self-limiting: a skip pays head +10, smaller than REST's full heal.
One-rep trial: the overview walk (`RUN_OVERVIEW_S604.md`) takes every draft by hand before any sim number is quoted.

## The probe (after LOCK2's port; not run here)
Arms: per offer kind (new card / sharpen / +1 stat), a fighter of each school v the house pool, with and without the pick.
Population: 6 schools x 3 opponent styles x 4 seeds x 120 bouts. Bars: (a) the best fixed plan (grid search, PROGRESS7 method)
gains LESS than the pick's own edge; (b) in a 2,000-run harness with a reading drafter, SKIP is the best pick 10-40% of the
time; (c) no single card is taken in more than 70% of runs (StS's pick rate watch [John, unchecked]).

## What a human would do
New Star Manager grows players only by playing cards on them [checked]; its players complain the supply is luck ("no
training options"). StS offers 1 of 3 after every fight. Ours: the COACH you spend the day with picks the pool, so the
supply is steered, not luck; and the ring cap, not removal, makes a pick cost something because our fight has no draw.

## Risks and avoid
- Risk: +1 stat is the biggest lever (3-7) and beats every card but Overhand-for-Silk: the stat must be rarer (one coach in
  two deals it, ceiling = potential). Probe bar (b) catches it.
- Avoid: paid packs, timers, decay, a random-only supply (John's avoid list, kept). No card of a pick sits on the crit (LOCK1A).
