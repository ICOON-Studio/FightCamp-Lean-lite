# The cut graph: the ground and the clinch as a map of positions (S596, GRAPPLEMAP2)

Our own cut of GrappleMap (public domain, github.com/Eelis/GrappleMap, file sha256 734c5af0...cfb74e, commit 032c8f9 - see
proto/grapplemap/README.md), in our words and numbers. Their data (pose coordinates, position names, the tag list) stays out
of the repo; `node proto/grapplemap/graph_stats.mjs` re-derives the counts below from the file at
E:/FightCamp/tmp/grapplemap/GrappleMap.txt. The rules: `proto/twohands/core/fight4m_map.mjs` (switch `TUNE.map`).

## 1. The whole database, in numbers (db_stats.txt)
- 601 named positions, 1,485 transitions (7,722 frames), 161 tags (2,312 uses), 23 joints a body.
- 1,065 of the 1,485 transitions end in an UNNAMED pose (a step between two moves): with those, 1,657 nodes.
- Ways out of a node: mean 0.92, median 0, most 14; 854 nodes have none (an unnamed in-between pose with its next step
  missing). Only 38 transitions are marked as going both ways.
- Connected parts (either direction): 212; the largest holds 250 nodes (15%). Strongly connected (you can get back to where
  you were): the largest part is 7 nodes. GrappleMap is a library of moves recorded one by one, not one loop you can play.
- So the cut cannot be "take their graph". It is: sort their positions into our positions by their tags, follow each move
  through the unnamed steps to the next named position (depth 6), and count the ways between OUR positions.

## 2. Our positions (15, the brief's cap 25)
| place | our positions |
|---|---|
| on the feet | Standing (ranges Close / Mid / Long, revision 4 unchanged) |
| the clinch | Even tie-up, Underhook, Double unders (revision 4's ties 0 / 1 / 2, unchanged) |
| the ground | Guard, Half Guard, Side Control, Mount, Back, Turtle (each with a top man and a bottom man) |
| holds | Triangle (from Guard, bottom), Arm Lock (Side / Mount, top), Rear Choke (Back), Front Choke (Turtle), Guillotine (a stuffed shot) |

How their positions sorted into ours (named positions per our position): guard 213, half 86, side 71, back 42, clinch 34,
shot 28 (a takedown in progress: our Takedown card), standing 27, mount 24, turtle 23; 53 carry no tag of ours (leg-lock
and inverted positions).

## 3. The ways between our positions that GrappleMap records (ways followed through unnamed steps)
guard->half 9, half->guard 9, guard->side 8, clinch->standing 6, side->guard 5, turtle->back 5, half->side 4, guard->clinch 4,
guard->mount 4, side->back 3, guard->back 3, side->half 3, clinch->guard 3, stand->clinch 3, half->shot 3, side->mount 2,
mount->guard 2, back->guard 2, half->turtle 2, guard->stand 2, clinch->shot 2, stand->shot 2, stand->guard 2, and 18 more
with 1 each (mount->standing, back->turtle, turtle->side, half->mount ...). Submissions by where they start: from guard 14
(omoplata 6, triangle 3, armbar 2, arm triangle 1 ...), side 7, back 5, half 3, turtle 2, clinch / shot 3.
Every way of our map (section 4) has a GrappleMap way behind it, except two that are ours: Stand Up from Turtle / Half (the
top man lets him up - not a grappling move) and Turn In from the Back ending with him on top (GrappleMap's back escapes end in
guard or turtle; ours gives the escape a reward).

## 4. The ways (the card in your hand is a way out of where you are)
(Round 5: this table is generated from `WAYS` by `node ops/research/s596_grapplemap/gen_table.mjs --write` - one source; the
hand-typed round-2 table with its stale numbers is gone.)

<!-- GEN:WAYS -->
| place | who | card | ends in | odds (card + place) | stamina | in the hand from | points | his counter (where it lands) |
|---|---|---|---|---|---|---|---|---|
| Guard | top | Pass | Half Guard (crit: Side Control) | 48 | 2 | - | 1 | Knee Shield (stays) |
| Guard | top | Stand Up | on the feet | 95 -15 | 2 | - | 0 | Up Kick (stays) |
| Guard | bottom | Triangle | a hold | 51 -9 | 2 | jiu-jitsu 5+ | 0 | Stack -> Side Control |
| Guard | bottom | Reverse | Guard (he ends on top) (crit: Mount) | 44 | 2 | jiu-jitsu 5+ | 2 | Base Out -> Half Guard |
| Guard | bottom | Get Up | on the feet | 55 +8 | 2 | - | 0 | Drag Down (stays) |
| Guard | bottom | Frame | Guard | 72 | 1 | - | 0 | Flatten (stays) |
| Half Guard | top | Pass | Side Control (crit: Mount) | 48 -4 | 2 | - | 1 | Underhook -> Guard |
| Half Guard | top | Mount | Mount | 50 -8 | 2 | jiu-jitsu 6+ | 2 | Knee In -> Guard |
| Half Guard | top | Stand Up | on the feet | 95 -8 | 2 | - | 0 | Up Kick (stays) |
| Half Guard | bottom | Recover Guard | Guard | 52 | 2 | - | 0 | Crossface -> Side Control |
| Half Guard | bottom | Reverse | Half Guard (he ends on top) | 44 -6 | 2 | wrestling or jiu-jitsu 6+ | 2 | Whizzer -> Side Control |
| Half Guard | bottom | Frame | Half Guard | 72 | 1 | - | 0 | Flatten (stays) |
| Side Control | top | Mount | Mount | 50 | 2 | - | 2 | Knee In -> Half Guard |
| Side Control | top | Arm Lock | a hold | 48 | 2 | - | 0 | Hide the Arm -> Half Guard |
| Side Control | bottom | Recover Guard | Half Guard (crit: Guard) | 52 -6 | 2 | - | 0 | Crossface (stays) |
| Side Control | bottom | Get Up | on the feet | 55 -10, then 60 + 5 x wrestling gap (a miss: he gives his back) | 2 | every man | 0 | Drag Down (stays) |
| Side Control | bottom | Frame | Side Control | 72 | 1 | - | 0 | Flatten (stays) |
| Mount | top | Arm Lock | a hold | 48 +10 | 2 | - | 0 | Hide the Arm (stays) |
| Mount | top | Take the Back | Back | 46 -10 | 2 | - | 0 | Elbow Escape -> Half Guard |
| Guard | bottom | Kimura | a hold | 40 -12 | 2 | jiu-jitsu 6+ | 0 | Hide the Arm -> Half Guard |
| Half Guard | bottom | Kimura | a hold | 40 | 2 | jiu-jitsu 6+ | 0 | Hide the Arm -> Side Control |
| Side Control | bottom | Kimura | a hold | 40 -10 | 2 | jiu-jitsu 7+ | 0 | Hide the Arm (stays) |
| Side Control | top | Knee on Belly | Knee on Belly | 52 -12 | 2 | - | 1 | Shrimp Out -> Half Guard |
| Knee on Belly | top | Mount | Mount | 50 +4 | 2 | - | 2 | Knee In -> Half Guard |
| Knee on Belly | top | Arm Lock | a hold | 48 +10 | 2 | - | 0 | Hide the Arm -> Side Control |
| Knee on Belly | bottom | Recover Guard | Half Guard | 52 -4 | 2 | - | 0 | Crossface -> Side Control |
| Knee on Belly | bottom | Frame | Knee on Belly | 72 | 1 | - | 0 | Flatten (stays) |
| Mount | bottom | Bridge | Guard (he ends on top) | 40 | 2 | - | 2 | Post (stays) |
| Mount | bottom | Recover Guard | Half Guard | 52 -10 | 2 | - | 0 | Crossface (stays) |
| Mount | bottom | Frame | Mount | 72 | 1 | - | 0 | Flatten (stays) |
| Back | top | Rear Choke | a hold | 52 | 2 | - | 0 | Hand Fight (stays) |
| Back | top | Mount | Mount | 50 | 2 | - | 0 | Turn In -> Guard |
| Back | top | Arm Lock | a hold | 48 -4 | 2 | - | 0 | Hide the Arm (stays) |
| Back | bottom | Turn In | Guard (he ends on top) | 48 -8 | 2 | - | 1 | Hooks In (stays) |
| Back | bottom | Frame | Back | 72 | 1 | - | 0 | Flatten (stays) |
| Half Guard | top | Arm Lock | a hold | 48 -6 | 2 | - | 0 | Hide the Arm (stays) |
| Knee on Belly | top | Take the Back | Back | 46 -4 | 2 | - | 2 | Face Him -> Half Guard |
| Guard | top | Break Grips | Guard (his Triangle / Kimura -20, your Pass +10 next exchange) | 70 | 1 | - | 0 | Hand Fight (stays) |
| Knee on Belly | bottom | Push the Knee | Side Control | 75 | 1 | - | 0 | Drive the Knee (stays) |

Generated 2026-12-03 by ops/research/s596_grapplemap/gen_table.mjs from WAYS with round 5 on (39 ways). Not in any hand: Get Up from Half Guard (bottom, round 5); Take the Back from Side Control (top, round 5); Take the Back from Half Guard (switch mapTbHalf off); Get Up from Knee on Belly (bottom, round 5); Arm Triangle from Mount (top, round 5); Reverse from Knee on Belly (switch mapKobRev off); Get Up from Back (bottom, round 5).
A counter costs 1 + its stop chance / 30 stamina (rounded down); a counter that fails gives the way +15 and a way that moves lands as a crit (a hold does not). Beside the counter he may Defend (1 stamina, 15 weaker v a shown way that moves, no move, no crit on a miss). Odds add 5 x the skill gap of the card's skill.
Break Grips is in the hand only over a guard player (jiu-jitsu 6+); a won Pass out of the Guard throws a free Ground Punch only when the man underneath has a guard game (jiu-jitsu 5+). Two quiet exchanges in Guard (the top man works, the man underneath leads nothing) score the top man 1.
A way that works may be followed by one strike: the strike must be legal in the place you START (it is checked before the way is rolled) and counts against that place's limit; it is thrown from the new place.
A way that fails on its own dice keeps the lead only if it is a way that moves you (not a hold, Frame, Stand Up or Get Up); one stopped by his counter gives him the lead.
The Arm Drag's miss gives the leader's GRAPPLE card +10 (a strike gets nothing).
<!-- /GEN:WAYS -->

Strikes on the ground stay cards, usable where the place allows them (GrappleMap has no strikes: 0 transitions tagged with
one). Strikes by place: Guard: Ground Punch, Body Shot (hit -8, damage x0.7, 1 a combination); Half Guard: Ground Punch, Body Shot, Elbow (hit -4, damage x0.85, 1 a combination); Side Control: Ground Punch, Body Shot, Elbow (hit 0, damage x0.9, 1 a combination); Mount: Ground Punch, Elbow (hit 10, damage x1.35, 2 a combination); Back: Ground Punch (hit 8, damage x1.2, 2 a combination); Turtle: Ground Punch, Body Shot (hit 4, damage x1, 2 a combination).

Holds score 1 when put on (revision 4's holdPt). A hold is a race as in revision 4 (Squeeze to lock 4 taps; it slips a lock each
exchange it is not squeezed; Escape / Stack / Defend answer it).

### Standing and the clinch (revision 4, unchanged - the ways in and out of the ground)
Takedown (Standing -> Guard, crit Side; Close / Mid), Shoot under (an answer), Pull Guard (Standing or clinch -> he is on
his back in Guard), Catch the leg (an answer to a kick -> Guard), Tie up (an answer -> Even tie-up), Pummel (tie +1), Trip
(clinch -> Guard), Body Lock (Double unders -> Side), Frame Off (clinch -> Standing), the referee's break (clinch 3
exchanges), the stuffed shot (Sprawl: knee / choke = Guillotine / spin behind -> Side / up), the follow-down after a
knockdown (-> Side). With the 35 ground ways and the 5 hold answers (Squeeze, Hold and Hit, Escape, Stack, Defend):
about 57 ways in all (the brief's cap 80).

## 5. The rule (the owner's "if they interact")
- Your hand on the ground is the ways out of the place you are in, as top or bottom man, dealt by your skill: a jiu-jitsu
  6+ man sees Take the Back from Side and Mount from Half; a wrestler 5+ sees Turtle Up; 6+ sees Get Up from under Side /
  Half / the Back. Every man has 2+ ways in every place (checked for all four fighters, fight4m_mapcheck.mjs).
- A way ends in a new place, which deals the next hand: moves chain by the map, not by a combo table. A way that works may be
  followed by one strike, thrown from the new place; the strike must be legal in the place you START and counts against its
  limit (Mount from Side, then Elbow: yes; Pass from Guard, then Elbow: no - no Elbow in Guard).
- One strike a combination in Guard, Half and Side; two from Mount, Back and Turtle (strike numbers by place: Guard -8 /
  x0.7 up to Mount +10 / x1.35). The top man advances to hit harder.
- A way and its answer meet as today: shown, answered (Defend), odds on the card. A way that MOVES you and fails on its
  own dice keeps the lead (a failed hold, Frame, Stand Up or Get Up gives it away); one stopped by his counter gives him the lead.
- Stand Up from Guard is a way like the others: 15 harder than its card and 1 stamina dearer (2), his Defend can stop it, and a failed one opens his
  scramble (he attacks as you posture up).
- Points for the judges by way: a pass 1, Mount or the Back 2, a reversal (sweep, bridge) 2, Turn In 1, an escape 0.
- Revision 4's critic rules stay: control scores only with work; a hold is a race; the clinch lasts (3 exchanges).

## 6. Feedback loops and their caps
Place -> ways -> next place. Caps: stamina on every way (1-2) and on holding the top (2 an exchange); the referee stands them
up after 5 quiet exchanges; the round bell; a way back to a place he already stood in this time on the ground costs +1 (a
chain cannot loop). One-rep trial: E:/FightCamp/wt_tmp/GRAPPLEMAP2/trial_log1.txt (anvil v vine, read by hand).

## 7. Today's cards and states on the map
| fight4m (revision 4) | on the map |
|---|---|
| rung Guard / Side / Mount | Guard / Side Control / Mount (+ Half Guard, Back, Turtle new) |
| Pass (+1 rung) | Pass: Guard -> Half (crit Side), Half -> Side (crit Mount) |
| Arm Lock (top, Side / Mount) | Arm Lock from Side and Mount |
| Stand Up (top, Guard) | Stand Up from Guard (harder, meets Defend), Half, Turtle |
| Triangle, Reverse (bottom, Guard) | the same, from Guard; Reverse also from Half (a wrestler or jiu-jitsu 6+) |
| Get Up (bottom: to Guard from Side / Mount, up from Guard) | Get Up = to the feet only (Guard, Half / Side / Back for a wrestler 6+, Turtle); back to Guard = Recover Guard |
| Frame | Frame, in every bottom place |
| Ground Punch, Body Shot, Elbow, Punch from Below | by place (section 4) |
| the hold race, Squeeze / Hold and Hit / Escape / Stack / Defend | unchanged; Rear Choke and Front Choke are new holds |
| the clinch ties 0-2 | Even tie-up / Underhook / Double unders, unchanged |

What we have that GrappleMap lacks: strikes on the ground, stamina, the referee, judges' points, knockouts, the hold as a race.
What GrappleMap has that we lack: open guards (butterfly, spider, x-guard...), leg locks, north-south and knee on belly,
the omoplata / arm triangle / darce, the crucifix, standing back control, the half-way steps of a takedown (single leg,
double leg chains). None is needed for a first MMA fight; the omoplata (6 ways from guard) is the first to add if the guard
needs a second submission.

## 8. Round 4 (S596, GRAPPLEMAP4): what changed on the map
- **The Turtle is cut** (`mapNoTurtle`): it held 1.1% of ground time after every lever of round 3. No way leads into it (Turtle
  Up is gone from Side and Knee on Belly; the sprawler's Go Behind lands in Side; an escaped Rear Choke turns in to Guard with the
  escaper on top; a Frame crit under the Back turns him to Half). The place stays in the table, unreached.
- **Get Up from Side and from Knee on Belly is a two-step stand-up for every man** (it was wrestling 6+): the card is step one
  (to his knees; Side -10, Knee on Belly +10 on the card's 55); step two rolls 60 + 5 x (his wrestling - the top man's): a miss
  and he gives his back - the top man is on the Back and scores 2. GrappleMap's side -> turtle -> back road, folded into one card.
- **A third way where one climbs**: the Arm Lock from Half (top, -6; Hide the Arm holds; a failed one drops to Guard) and Take
  the Back from Knee on Belly (top, -4; Face Him -> Half). Also the **Arm Lock from the Back** (-4; a failed one: he turns in, on
  top in Guard) and the **Arm Triangle from Mount** (a new hold card, 46; Hand Fight; escaped -> Half, failed -> Half). GrappleMap
  records each (armbar from back 5 ways, arm triangle from mount / side).
- **Mount from the Back and the Back from Mount score nothing** (`mapDomPts0`): a change between two dominant places is not a
  new place won (BJJ scoring). Without it the top man farmed Back -> Mount -> Back for 2 points each.
- **The Arm Drag** (`mapDrag`, the clinch): the submission man's answer (jiu-jitsu 6+) when the leader reaches for the ties
  (Pummel, Trip, Body Lock) or holds them (any lead while he has a tie): 45 + 5 x (his jiu-jitsu - the leader's wrestling); it
  works -> they are on the ground, he is on the Back, 2 points and his lead; it misses -> the leader's card gets +10. The clinch
  was where the wrestler out-scored the submission man 8-10 points to 4 a bout.
- Tried and left OFF: the Reverse from under Knee on Belly (`mapKobRev`: the top man stopped using Knee on Belly, 3.1% -> 0.6%
  of ground time) and the level-1 bot's striker-safe ways (`BOT.strikerSafe`: no effect on Hands / Blade v Vine).

## 9. Round 5 (S596, GRAPPLEMAP5): the critics' shared core (MMACRIT5 A1-A5, B2-B6)
Every change is a switch in `MAP_R5` (fight4m_map.mjs), applied by the sim's `map=1` over `MAP_TUNE`; `r4=1` drops them (round 4 is
the control arm, reproduced exactly). Section 4's table is generated from `WAYS` (gen_table.mjs). Measured: docs/GRAPPLEMAP5_RESULT.md.
- **The Guard is a fight**: a won Pass out of a guard player's Guard throws a free Ground Punch; two quiet exchanges in Guard (the top
  man works, the man underneath leads nothing - a strike from underneath counts as work) score the top man 1; **Break Grips** (Guard
  top, over a jiu-jitsu 6+ man, 1 stamina, 70 base, skill against skill): his Triangle / Kimura -20 and your Pass +10 for two exchanges (it covers his
  next lead); his answer Hand Fight.
- **Counters cost what they stop**: 1 + stop / 30 stamina (rounded down); a failed counter gives the way +15, and a way that moves lands
  as a crit (not Frame, Break Grips or a hold). Beside the counter, a plain **Defend** (1 stamina, 15 weaker against a shown way that moves; a hold is not weakened).
- **The hold**: Defend names the **arm** or the **neck**; the wrong one stops nothing. The holder may **Switch** once a hold (Triangle,
  Rear Choke -> Arm Lock; the Kimura -> Triangle in Guard), lock kept, tightened +1 if it works.
- **The guard player's door has a price**: Pull Guard at Close or Mid against a Sprawl or Knee the Shot is stopped 50% (he lands under
  Side); Triangle -9, Kimura from Guard -12 (fewer holds, Escape unchanged); a Triangle / Kimura from Guard that fails on its own dice
  opens the guard (the top man in Half); a won Stack lands in Side with a free Ground Punch.
- **Style bottoms**: the kicker's **Up Kick** (Guard bottom, a lead: his Get Up +20 the next exchange); the boxer's **Punch from Below**
  as a lead (the top man's Pass -15 the next exchange). Leading either counts as work underneath.
- **Dead ways cut**: Get Up from the Back / Knee on Belly / Half, Take the Back from Side, the Arm Triangle. **Push the Knee** (under
  Knee on Belly -> Side, 75, 1 stamina; his answer Drive the Knee). Take the Back from Mount -6 and Knee on Belly from Side -4 more
  (each was picked over 70% in its place once its neighbour was cut).
- The words fixed against the code (MMACRIT5 A s3): a strike after a way must be legal where you start; only a way that moves keeps
  the lead when it fails on its own dice; Stand Up from Guard is -15 and costs 2; the Arm Drag's +10 is for grapple cards only.
