# GRAPPLEMAP3 - the map of positions, round 3 (S596): counter-ways built, then measured

Worker: second start, after the main session's REDIRECT (MMACRIT4 A and B: "the defender's ground answers are a lookup").
Kept from the first worker's uncommitted edits: the switchable Take the Back from Half (`mapTbHalf`, off), the skill bonus /
extra price hooks (`XB`, `XC`, off), the "after the way" hit hook (`mapChainHit`, off), the sim's `tune=w.<way>/<place>/<role>:<mod>`.
Everything new is behind `MAP_TUNE` keys; `TUNE.map` stays 0 by default (revision 4 is the control arm).
Runs: `ops/research/s596_grapplemap/r3/` - `base_*` (first worker, the GRAPPLEMAP2 map, n=15), `g1_*` / `g2_*` (structure,
n=30), `final2_*` (the final map, n=30), `final_*` (the same with "Turtle gives the lead away" on and the standing habits),
`rev4_*` (revision 4, map off, n=30). n=30 = 60 bouts a pairing a seed; 4 seeds (41-44); both bot levels.

## 1. What was built (the REDIRECT's list, in order) and its effect
1. **Counter-ways** (`mapCounter`, A1 / B1). Every way has one named answer for the other man (`CW` in fight4m_map.mjs: Mount <-
   Knee In -> Half; Recover Guard <- Crossface; Triangle <- Stack -> Side; Pass <- Knee Shield; Arm Lock <- Hide the Arm; Rear
   Choke <- Hand Fight; Bridge <- Post; Take the Back <- Face Him / Elbow Escape; ... 21 names). It is his Defend with a name and
   a place: it stops the way at Defend's odds, and if it stops it he moves there (`counterMove` -> `enter()`); if it misses, the
   way gets +10. Ground answers are now: the shown way's counter / Block high / Block low / Trade / none. Defend is offered only
   when the first card shown is a strike with a card hidden behind it (you cannot name a counter to a way you cannot see; picked
   4% when offered). Effect: counters are a choice, not a reflex - picked 45-95% of the times offered (Flatten 53%, Hide the Arm
   59%, Stack 80%, Crossface 81%, Knee In 87%), stopping the way 26-75% of the times picked; 1.3 counters a bout move a man, 0.7
   hold him. **Side effect found by ablation:** counters on both sides moved the Wrestler v Sub man pairing 61% -> 68% (level 1,
   3 seeds): the top man's counters walked him forward (Stack -> Side, Hide the Arm -> Half) while the bottom man's mostly held
   him. Fix kept: `mapCwTopStay` - the top man's counter holds him where he is, except the Stack (the critic's named one).
2. **Every ending lands on the map** (`mapHoldLand`, A2). Hold escapes / stacks / slips / loosened-to-0 go through `holdGone`
   (Triangle / Kimura -> Side, escaper on top; Arm Lock -> Half; Rear Choke -> Turtle; Front Choke -> Guard, escaper on top);
   a failed hold through `holdFailed` (Arm Lock from Side -> Half, from Mount / Knee on Belly -> Side; Rear Choke -> Side; Front
   Choke -> Guard, flipped); a Frame crit through `frameCrit` (Mount -> Half, Back -> Turtle, Side / Knee on Belly -> Half, Turtle
   / Half -> Guard). All call `enter()`, so the +1 revisit price sees them.
3. **Side pushes you on** (`mapRepeat` 10, B2): a second strike from the same place is -10 to hit; Mount and Knee on Belly keep
   their bonus. **Knee on Belly** added as a place (`mapKob`): from Side top, strikes +6 x1.1, Mount from it +4, Arm Lock +10.
   Effect: Mount from Side fell from 90% of Side-top tries to 27%; Knee on Belly took 70% (first cut 80%; Knee on Belly -8, then
   Arm Lock +10 from it). Without Knee on Belly the Wrestler v Sub man probe was 2 points lower (65.5 v 67.8, noise +-5).
4. **A second submission** (`mapKim`, B3 / A3): the Kimura from Guard (-4), Half (0) and Side (-10, jiu-jitsu 7+). Holds now
   split Kimura 176 / Triangle 169 / Arm Lock 23 / Rear Choke 3 (one seed) - the Triangle is no longer 97% of holds. **Escape
   base 76 -> 64** on the map: taps 0.05 -> 0.09-0.13 a bout (A's target ~0.1), 34-42% of stoppages.
5. **Turtle reachable** (A4 / B5): the sprawler's Go Behind off a stuffed shot lands on the Turtle (`mapTurtleSpin`; but the bot
   chose it 0 times - stuffed shots are 2% of shots), Turtle Up for every man from Side and Knee on Belly (no wrestling 5 gate),
   a failed Get Up from Side / Half / Knee on Belly leaves you turtled (`mapFailTurtle`), Get Up from the Turtle +12 (the
   striker's road up: Side -> Turtle -> feet). Effect: Turtle 0.3% -> 1.1-1.2% of ground exchanges; Turtle Up is 24-27% of the
   bottom man's tries in Side / Knee on Belly. "The Turtle gives the lead to the top man" (`mapTurtleLead`) was tried and
   switched OFF: Turtle fell to 0.5-0.6%, the Back to 1.0% (the bottom man stopped turtling).
6. **Stand Up costs 2** (`mapRiseCost`, A6); Stand Up from Guard -25 -> -15 and from Half -15 -> -8 so the guard top man keeps
   two live ways (Pass 64 / Stand Up 36 of tries; was Pass 71+ at -25). **Bot** (`MAP_BOT`): a wrestler never pulls guard on a
   striker (`noPullWr`); one lock from the tap the holder Squeezes (`sqz3`). Also Mount from Half -14 -> -8, Arm Lock from Mount
   +10, Take the Back from Mount -4 (spread Mount top: Take the Back 66 / Arm Lock 34, was 70 / 25).
7. Measurement fix: Squeeze was counted as a "way" in the MAP lines (A3.9); it no longer is.
8. No effect, left OFF: `mapCwFrame` (Up Kick / Knee Shield also frame him - identical results), Stack landing in place or Half
   (`mapStackTo`: 66.9 / 66.9 v 67.8), Stand Up from Guard -35 (66.7 v 67.8 L1, 66.1 v 66.4 L2).

## 2. The bars - the final map v revision 4 (n=30, 4 seeds; level 1 / level 2)
| bar | map final (L1 / L2) | revision 4 (L1 / L2) | GRAPPLEMAP2 map (first worker, n=15) | pass? |
|---|---|---|---|---|
| early endings 25-40% | 27.4 / 27.7 | 31.0 / 31.9 | 22.4 / 21.5 | yes |
| style 45-55: Hands | 47.3 / 49.2 | 47.8 / 51.6 | 55.8 / 55.8 | yes |
| Blade | 47.7 / 48.0 | 46.3 / 45.6 | 47.6 / 43.4 | yes |
| Anvil (wrestler) | **58.5 / 59.4** | 57.1 / 54.4 | 53.9 / 58.9 | no |
| Vine (sub man) | 46.5 / **43.4** | 48.8 / 48.4 | 42.7 / 42.0 | L2 no |
| pair 40-60: Hands v Blade | **60.8** / 59.6 | 59.0 / 58.5 | 65.0 / 63.4 | L1 no (standing, A7) |
| Hands v Anvil | 44.4 / 40.8 | 41.7 / 52.1 | 54.2 / 50.4 | yes |
| Hands v Vine | **36.7** / 47.1 | 42.7 / 44.2 | 48.3 / 53.8 | L1 no |
| Blade v Anvil | 50.6 / 49.0 | 46.8 / 46.5 | 48.3 / 40.0 | yes |
| Blade v Vine | 53.4 / 54.6 | 51.1 / 49.0 | 59.6 / 53.4 | yes |
| Anvil v Vine | **70.4 / 67.9** | 59.8 / 61.7 | 64.2 / 67.1 | no |
| no way over 70% of tries in its place | Half top Pass 77, Knee on Belly top Mount 73, Side top Knee on Belly 70, Turtle bottom Sit to Guard 71, Turtle top Take the Back 77 (26 tries) | - | Mount from Side 90 + 3 more | no (5 cells, was 4) |
| Turtle 3%+ of ground time | **1.2 / 1.1** | - | 0.3 | no |
| Back 3%+ | **1.1 / 1.0** | - | 1.3 / 1.5 | no |
| holds 1.0+ a bout | 1.3 / 1.2 | 0.8 / 0.7 | 1.4 / 1.3 | yes |
| chain 2-5 | 2.4 / 2.4 | - | 2.3 / 2.3 | yes |
| own-place cells under 35%: fewer than 4 | 3 (Hands>Anvil 33, Hands>Vine 29, Blade>Vine 29) / 2 | - | - | yes |
| standing habits under 60 | teep 43-51, grind 35-49 (L1); teep 48-50, grind 42-49 (L2) | - | - | yes |

## 3. Where it stops (brief step 3: no forced tune)
- **Wrestler v Sub man 68-70% cannot reach 60 from the ground.** Every ground lever I could pull moved it inside the noise
  (probe = level 1, Anvil v Vine only, 3 seeds, 180 bouts, +-5): no counters 61.1, current 65.8-67.8, no Knee on Belly 65.5,
  no repeat price 68.3, Escape 76 72.5 / 58 62.2, Stand Up -35 66.7, Stack in place 66.9, top-man counters all hold 62.2. In
  that pairing the Wrestler scores 8-9 points a bout in the clinch and 7-9 standing, the Sub man 4 and 5-7; on the ground they
  are level (Wrestler on top 6.2-6.4 v Sub man underneath, in holds and on top 5.0-5.3). It is a clinch / standing issue, like Boxer v Kicker
  (A7). Taking it further on the ground would break the hold-race bar (taps) or the early-ending bar. Revision 4 has it at 60-62.
- **Turtle and the Back stay under 3%** (1.1-1.2% / 1.0-1.1%). Turtle Up is chosen (a quarter of the bottom man's tries in Side),
  but the man leaves it the next exchange (Sit to Guard 71%, Get Up 29%) and the top man gets 26 tries there in 2,880 bouts. Making
  him stay (giving the top man the lead) made the bottom man stop turtling. To reach 3% the Turtle needs a reason to stay in it
  (a turtle-only way that scores or rests) or the cut: **the cut is my recommendation for the next round** - fold the Turtle into
  "Get Up from Side" (a two-step stand-up with a Back risk) and let the Back be reached from Mount and Side only. Not done here:
  the brief asked for numbers first.
- **Ways over 70%**: Half top (Pass 77) and Knee on Belly top (Mount 73) are the climbing ways; a third way in each (Knee Slice to
  Side? Arm Lock from Half?) is the structural fix - each is one row in `WAYS` and one in `CW`.
- Hands v Vine 36.7 at level 1 (47.1 at level 2): the level-1 bot's striker on his back keeps trying Recover Guard into the Sub
  man's Kimura. Not chased.

## 4. Critics' points taken (MMACRIT4 A / B 10/10 lists)
A1 / B1 answers are ways: built (section 1.1). A2 every ending on the map: built (1.2). A3 hold race 64 + second guard hold: built
(1.4). A4 / B5 reach Turtle and the Back: built, not reached (section 3). A5 / B6 the card shows the map: the screen paragraph is
in FIGHT4MMA_MAP_S591.md section 13.1 (no page built - not allowed here). A6 Stand Up costs 2: built. A7 Boxer v Kicker: reported,
60.8 / 59.6 (standing; no single ground change moves it). A8 n >= 30: every table here. B2 Side pushes you on + Knee on Belly:
built. B3 Kimura: built. B4 Pin as a card (Heavy Pressure): NOT built - Knee on Belly does the pin's job as a place. B7 bot:
built. A's code notes 3.2-3.5: Frame crit and hold endings now named places (3.2, 3.3); the strike after a way is still counted
from the place you start in (3.4, unchanged); 3.9 Squeeze no longer counted as a way.

## 5. Regression
`node proto/twohands/core/fight4m_check.mjs` ok=192 bad=0; `fight4m_mapcheck.mjs` ok=97 bad=0 (23 new: counters offered / not
Defend, Knee In lands Half, Stack lands Side, Defend only v a hidden way, the miss bonus, an escaped Triangle on the visit list,
Kimura gates, Knee on Belly, the repeat price, Stand Up 2, Frame crit -> Half, stuffed shot -> Turtle); `fight4_check.mjs` ok=134 bad=0.
fight4m_rules.mjs is 432 lines (limit 500), fight4m_map.mjs 116, fight4m_bots.mjs 317.

## Section 13
The measured map table (place, ways, share of tries, works %, each counter and where it lands) and the ground-screen paragraph:
`ops/research/FIGHT4MMA_MAP_S591.md` section 13.1.

GRAPPLEMAP3 DONE
