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

## 4. The ways (35 on the ground; the card in your hand is a way out of where you are)
| place | who | card | ends in | odds (card + place) | in the hand from | points |
|---|---|---|---|---|---|---|
| Guard | top | Pass | Half Guard (crit: Side Control) | 48 | - | 1 |
| Guard | top | Stand Up | on the feet | 95 -25 | - | 0 |
| Guard | bottom | Triangle | a hold | 51 | jiu-jitsu 5+ | 0 |
| Guard | bottom | Reverse | he ends on top in Guard (crit: Mount) | 44 | jiu-jitsu 5+ | 2 |
| Guard | bottom | Get Up | on the feet | 55 +8 | - | 0 |
| Guard | bottom | Frame | Guard | 72 | - | 0 |
| Half Guard | top | Pass | Side Control (crit: Mount) | 48 -4 | - | 1 |
| Half Guard | top | Mount | Mount | 50 -14 | jiu-jitsu 6+ | 2 |
| Half Guard | top | Stand Up | on the feet | 95 -15 | - | 0 |
| Half Guard | bottom | Recover Guard | Guard | 52 | - | 0 |
| Half Guard | bottom | Reverse | he ends on top in Half Guard | 44 -6 | wrestling or jiu-jitsu 6+ | 2 |
| Half Guard | bottom | Get Up | on the feet | 55 -8 | wrestling 6+ | 0 |
| Half Guard | bottom | Frame | Half Guard | 72 | - | 0 |
| Side Control | top | Mount | Mount | 50 | - | 2 |
| Side Control | top | Take the Back | Back | 46 -8 | jiu-jitsu 6+ | 2 |
| Side Control | top | Arm Lock | a hold | 48 | - | 0 |
| Side Control | bottom | Recover Guard | Half Guard (crit: Guard) | 52 -6 | - | 0 |
| Side Control | bottom | Turtle Up | Turtle | 60 | wrestling 5+ | 0 |
| Side Control | bottom | Get Up | on the feet | 55 -20 | wrestling 6+ | 0 |
| Side Control | bottom | Frame | Side Control | 72 | - | 0 |
| Mount | top | Arm Lock | a hold | 48 | - | 0 |
| Mount | top | Take the Back | Back | 46 | - | 2 |
| Mount | bottom | Bridge | he ends on top in Guard | 40 | - | 2 |
| Mount | bottom | Recover Guard | Half Guard | 52 -10 | - | 0 |
| Mount | bottom | Frame | Mount | 72 | - | 0 |
| Back | top | Rear Choke | a hold | 52 | - | 0 |
| Back | top | Mount | Mount | 50 | - | 2 |
| Back | bottom | Turn In | he ends on top in Guard | 48 -8 | - | 1 |
| Back | bottom | Get Up | on the feet | 55 -18 | wrestling 6+ | 0 |
| Back | bottom | Frame | Back | 72 | - | 0 |
| Turtle | top | Take the Back | Back | 46 +8 | - | 2 |
| Turtle | top | Front Choke | a hold | 44 | jiu-jitsu 5+ | 0 |
| Turtle | top | Stand Up | on the feet | 95 | - | 0 |
| Turtle | bottom | Get Up | on the feet | 55 +4 | - | 0 |
| Turtle | bottom | Sit to Guard | Guard | 62 | - | 0 |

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
  followed by one strike from the new place (Mount, then Elbow).
- One strike a combination in Guard, Half and Side; two from Mount, Back and Turtle (strike numbers by place: Guard -8 /
  x0.7 up to Mount +10 / x1.35). The top man advances to hit harder.
- A way and its answer meet as today: shown, answered (Defend), odds on the card. A way that fails on its own dice keeps the
  lead; one stopped by his Defend gives him the lead.
- Stand Up from Guard is a way like the others: 25 harder than its card, his Defend can stop it, and a failed one opens his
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
