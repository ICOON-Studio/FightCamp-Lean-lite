# RUN_BELTS_S604 - the acts: belts as gates, the belt fight is the boss (page 6 of 9)

Scope: RUNSCOPE row 6; THE ROAD (RUNDESIGN2_MAP s4) kept where measured; the owner's "Yes, real belts" (Q-406). Tags as page 1.

## What he SEES, chooses, how often, what it costs
THE RUN MAP: a road of four belts left to right (Club, Regional, National, Title), the fight dates as dots, his losses as
gloves. Each belt shows the BOSS: a painted man, name, style, and his HABIT as one card ("blocks high every time"), plus one
of his sharpened cards and one trait. Before a belt fight he sees all of it - the boss is a man you prepare for.
What he chooses: when to take the belt fight (the OFFER of RUNDESIGN2 3.1 holds the boss as its third card once the act's
wins are in), and the fight week against him. Cost: a loss to a boss counts as a loss; the boss comes back as a RIVAL.

## The acts (THE ROAD's numbers kept)
| act | wins in the act (the last is the boss) | rung | the boss | his habit (one) | beaten by (two pools at least) | belt pays |
|---|---|---|---|---|---|---|
| Club (your gym's show) | 1 | -1 | **Danny Marsh**, pressure | steps in and leads with a Left Body Hook every exchange | Stopping Jab, Pull Back, Frame, Pivot Check | trait 1 + a draft at the next tier of one coach |
| Regional (England Boxing, London region) | 2 | 0 | **Tomas Varga**, counter | slips the first straight of every combination | Hook into the Slip, Pawing Jab, Double Jab | trait 2 + the allied school (page 4) |
| National (England Boxing national championships) | 1 | +1 | **Kofi Mensah**, out-fighter | steps back from every hook | Hook off the Jab, Long Cross, Measuring Body Jab, Light Feet | trait 3 + a stat point past one ceiling |
| Title (the first pro belt: a BBBofC area title) | 1 | +1 | **Rafael Ortega**, the wall | blocks where the first punch goes (S588's always-block) | Switch Hook, Under the Guard, Cross Through, Lifting Uppercut | the run is won: the legacy pick (page 9) |
THE FIRST BELL (RUNDESIGN2 s4, no week before it) is a club TUNE-UP: a win pays the bout reward draft and no step, a
loss counts half. Five act wins in all, three losses end it (a tune-up loss counts half), twelve fight dates [ours, RUNDESIGN2 s4].
Names are fictional; the bodies are real (product rule: organisations real, fighters fictional) and are to be checked by John
for the gym's country [design].

## The numbers
| number | value | source |
|---|---|---|
| acts / wins | Club 1, Regional 2, National 1, Title 1 | RUNDESIGN2 s4 [ours, measured road]; the boss is the last win of each act [design] |
| rungs | -1 / 0 / +1 / +1 attribute | [ours]; one rung = 3-7 win points |
| losses / dates | 3 / 12 | [ours] |
| an even player to the Title | 30-40% (reader 38.2%, rest-when-hurt 35.4%) | RUNDESIGN2 s5 [ours, before the draft] |
| a boss = rung + a habit + 1 sharpen + 1 trait | | [design] |
| StS bosses on fixed floors | floor 16 / 33 / 50 of 17-floor acts | [checked] slaythespire.wiki.gg Map_Generation |

## What it changes IN THE BOUT
The boss plays his habit every time (the bot's answer table forced for that one situation). A man who brought the branch
that beats it sees the cause line fire ("Switch Hook: he blocked low, the head punch got through"). A man who did not
brings his best guess. A drilled habit alone was measured as no brake (RUNDESIGN2 finding 1: 0 to 6 points) [ours] - here it
is not a brake but a TARGET, and the brake is his rung + his sharpened card + his trait.

## Menus
| menu | shows | wired to |
|---|---|---|
| RUN MAP (top strip on every run screen) | belts, dots, gloves, the boss cards | run state |
| THE OFFER | the boss as the third man once the wins are in | the opponent maker + boss table |
| VERSUS | his habit card beside your branch chips | boss table |
| THE FIGHT | the boss's habit forced, his trait chip | fight4 bot answer table, per-fighter traits |
| BELT NIGHT | the belt, the trait pick, the pay | page 5, page 4, page 1 |

## Feedback loops
1. Belt -> better pool -> stronger -> next belt. Cap: each belt raises the rung one attribute; the next boss's habit is beaten
   by a different set of branches, so the pool bought at one belt is not the key to the next.
2. Losing to a boss -> the RIVAL returns -> the same habit again -> a prepared win. Self-limiting (the rematch is the point).
3. A build that beats every habit -> the Title every run. Cap: four habits need four different answers; the ring cap 8 makes
   carrying every key a choice.

## The probe (after LOCK2)
THE ROAD's bars re-run with the draft: an even player (the reader) reaches the Title 30-40%; no fixed strategy more than 4
over random (the bar RUNDESIGN2 failed by 9-11 - the draft is meant to widen the gap between a habit and a read: a fixed
"always Pads" or "always the first card" drafter must sit under the reader by 8 or more). Boss bar: v each boss, the run's
deck WITH a beating branch wins 10-20 more than without. Harness: `ops/research/roadcrit2/road2.mjs` extended (after LOCK2).

## What a human would do
StS puts the boss on a fixed floor and shows him at the top of the map. Ours shows the habit too: the act becomes a
preparation, which is what a boxing camp is.

## Risks and avoid
- RUNDESIGN2's dead option (the dangerous man, 11 picks in 4,245) is still dead until its reward is worth a rung; here the
  dangerous win pays the 4th trait slot (page 5) - to be measured.
- Avoid: a boss whose habit only one card beats (a lock-and-key); belts sold or skipped.
