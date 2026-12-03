# HUDFX STUDY (S596, HUDFX1) - how slick fight and card screens hit, react and keep words off the fighters

Worker study for HUDFX_SCOPE_S596 P1. Public gameplay videos (YouTube, no commentary), 70-90 s cut from each, read frame by
frame with ffmpeg. Nothing of theirs goes into the game: the frames stay in `ops/previews/s596_hudfx/ref/` as notes; the
numbers below are our measurements in our words.

How we measured
- Contact sheets (one frame every 3 s) of each clip: `ref/<game>_sheet.jpg`.
- Bursts of consecutive frames around a hit or a card play (60 fps clips, every frame or every 2nd = 17 / 33 ms a tile):
  `ref/sf6_burst_hit41.jpg`, `ref/snap_burst_play.jpg`, `ref/sts_burst_play2.jpg`, `ref/hs_burst_attack.jpg`, `ref/pc2_burst_fight.jpg`.
- Bar timelines ("kymographs"): one pixel row through each health bar, stacked frame under frame, so a damage chunk shows
  as a coloured block whose height is how long it stays (2 px a frame, red tick = 1 s): `ref/kymo_sf6_40-50s.png`,
  `ref/kymo_sf6_50-60s.png`, `ref/kymo_t8_10-20s.png`, `ref/kymo_und_20-30s.png`.
- Accuracy: a frame is 17 ms at 60 fps, 33 ms at 30 fps. Where a value is read from a single event it says "one hit".
  Light-hit hit-stop could not be isolated in these clips (too short to separate from the animation): marked "not measured".

## Street Fighter 6 (ranked match, 60 fps)
| What | Measured |
|---|---|
| Screen share | life bars top band ~13% of the height (bars 21 px of 720 = 3%), super gauges bottom ~9%; the fight has ~78% |
| Life bar | 340 px of 1280 (27% of the width) each side, the timer between them |
| Damage chunk | a dark-yellow block appears at the bar's end on each hit and GROWS while the combo goes on; it empties in ONE step 0.4-1.1 s after the last hit (kymo 40-50 s: a 9-hit string over 6 s, the chunk held until 1.1 s after the last hit). No slow drain. |
| Low health | under ~25% the whole bar turns bright yellow (kymo 50-60 s) - the bar itself is the warning, no word |
| Hit-stop | heavy body hit (one hit, 41.2 s): the attacker's pose held 10-11 frames = 170-185 ms; lights: not measured |
| Spark | at the contact point only; heavy = an orange-white burst about the size of the hit man's torso, bright for ~6 frames (100 ms), embers for ~300 ms; the spark's colour carries the kind of hit (orange normal, blue/green drive) |
| Words | names and rank in the corners, "COUNTER HIT" / "PUNISH COUNTER" / "REVERSAL" as small slabs at the screen EDGE on the attacker's side (~2% of the height); "FIGHT" / "K.O." big in the centre only at round start / end |
| Off the fighters | every label sits at an edge; nothing is drawn on a body except the spark |

## Tekken 8 (ranked, 60 fps)
| What | Measured |
|---|---|
| Screen share | top band ~13% (bar ~430 px = 34% of the width, ~12 px tall, portraits in the corners); fight ~85% |
| Damage chunk | a bright red "recoverable" block stays beside the yellow bar after a hit and shrinks in steps over 1 s+ (kymo 10-20 s); an orange band marks the latest hit |
| Combo readout | "4 Hit Combo / 31 Damage (20)" at the side edge under the bar, on the attacker's side; gone ~1 s after the combo |
| Hit-stop | a big launcher / KO: 13 near-still frames = ~215 ms (one hit, auto-detected); ordinary hits not isolated |
| Spark | blue / red flash at the fist, fist- to head-sized; the "Heat" burst tints the whole screen for ~0.5 s |
| Words | "Counter" / "Punish" small at the side edge; "K.O." and "ROUND 3" centre only between rounds |

## Undisputed (boxing, full fight, ~59 fps)
| What | Measured |
|---|---|
| Screen share | ONE bottom strip ~10% of the height: names, two thin bars (~280 px = 22% wide, ~8 px tall), the clock; the ring ~90% |
| Bars | no chunk: they sink and refill smoothly in 1-2 s waves (kymo 20-30 s) - they read as stamina, not damage |
| Body map | a small head-and-body silhouette in each bottom corner shows where the man is hurt - the closest thing to the owner's holo fighter (Q-S294-367) |
| Hits | no sparks at all: the hit is the animation, a head snap and the camera; slow-motion replay on a knockdown |
| Words | none during an exchange; round number under the clock |

## Punch Club 2: Fast Forward (48 fps)
| What | Measured |
|---|---|
| Fight | auto-resolved, small pixel men in a big room; two bars above the men; the ring is ~25% of the screen |
| Planning | a separate full-screen window between rounds (skills grid, buffs, FIGHT! button) - the plan and the fight never share a screen |
| Words | "FIGHT!" painted big over the fighters at the start (we must not do that) |

## Slay the Spire (60 fps)
| What | Measured |
|---|---|
| Layout | hand fanned at the bottom (~23% of the height), energy orb left, End Turn right, intents over the enemies |
| Card play | release -> the card jumps up to above the hand in ~170 ms; the damage number appears on the enemy ~170 ms after release; the card then leaves to the discard (sts_burst_play2: tiles 21-26) |
| Damage number | big red numeral about the enemy's head size, rises and fades in ~600 ms, status words ("Vulnerable") float beside it - ON the creature (we do not copy this) |
| Hit | a short slash flash and the enemy shakes; no hit-stop to speak of |

## Monster Train (~60 fps)
| What | Measured |
|---|---|
| Layout | hand fan bottom, ember (energy) gem bottom-left, floors of the train stacked in the middle |
| Hover | the card grows in place, keyword boxes open beside it (never over it) |
| Damage | numbers on the units; "VICTORY!" banner centred after the fight with the score list in a scroll |

## Marvel Snap (60 fps)
| What | Measured |
|---|---|
| Card to board | from the hand the card rises and grows to ~45% of the screen height in ~200 ms, holds the reveal ~200 ms, then shrinks into its slot in ~400 ms with a flare on landing and the power number pulsing (snap_burst_play, 33 ms tiles) - ~0.8 s in all for a reveal |
| Words on the board | almost none: numbers in hexes, cost and power on every card; "TURN 4/6" / "FINAL TURN!" as a centre banner only at a turn change |

## Hearthstone (30 fps)
| What | Measured |
|---|---|
| Attack | the minion lifts, lunges at its target and slams back; a damage splat with the number sits on the TARGET for ~1 s; the board shakes on big hits |
| Hover | the full card shown big at the side of the board |
| Words | "Your Turn" banner at the turn change; otherwise numbers on the pieces |

## Hades (30 fps)
| What | Measured |
|---|---|
| HUD | life bar bottom-left, ~12% of the width, with "88 / 125" beside it; boons as small icons left; money bottom-right; the play field ~95% |
| Hits | white flash on the struck enemy, small damage numbers, a short freeze and a screen shake on a big hit; every effect is drawn in the same painted-glow style (one art direction) |

## What we take (and what we do not)
1. THE RING GETS THE SCREEN. The fighting games keep 78-90% for the fight and put the HUD in thin bands. Ours is ~45% today.
   Target: the ring 70%+ of 1920x1080, the hand tray <= 26% of the height, everything else in the ring's corners.
2. SMALL METERS WITH NUMBERS. Undisputed's corner body silhouette + Hades' "88 / 125" beside a short bar = the owner's
   holo fighter: a small see-through figure in the corner colour, the HEAD number on the head, the BODY number on the body,
   STAMINA and GUARD as numbers under it. No long bars.
3. THE DAMAGE CHUNK (SF6): the hit part of a meter turns white/yellow and holds while the exchange plays, then empties in
   one snap ~500 ms after the last hit, while the number rolls down. A hurt man's meter changes colour (SF6's yellow bar).
4. HIT-STOP BY WEIGHT: jab 50 ms, straight / hook 80-100 ms, crit or knockdown 170-200 ms (SF6 heavy 170-185 ms,
   Tekken big hit ~215 ms) + a 6-8% punch-in on the crit.
5. SPARK AT THE CONTACT POINT, sized by weight: jab = fist-sized white flash; power = head-sized; crit = torso-sized
   burst with embers ~300 ms. One colour for "his punch landed on you" (red), one for "yours landed" (blue/white), gold
   only for a crit.
6. WORDS AT THE EDGE, NEVER ON THE MEN (SF6 / Tekken): an event is a small slab at the screen edge on the side of the man
   who did it ("CRIT", "COUNTER"); big centre words only at round start / end. We do NOT copy Slay the Spire / Hearthstone,
   which put numbers on the creatures - our numbers land on the holo meter instead.
7. CARD MOTION: hand -> slot 250-350 ms ease-out with a lift (Snap's 800 ms reveal is too slow for 10 exchanges a round);
   his cards flip in 300 ms when he throws; a played card thumps (scale 1.06 -> 1.0, 120 ms).
8. ONE ART DIRECTION FOR EVERY EFFECT (Hades): the hit layer, the moments and the HUD share one palette and one shape
   language. The mock-ups (HUDFX1) offer three; the owner picks one.
9. THE PLAN AND THE FIGHT SHARE ONE SCREEN (unlike Punch Club 2's separate planning window): the hand slides away while
   the exchange plays and comes back with the result - no empty screen between them.
