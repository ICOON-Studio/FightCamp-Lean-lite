# GRAPPLEMAP2 result (S596) - the ground as a map of positions, cut from GrappleMap

The owner, 3 Dec: "maybe this can help for structuring card moves https://eel.is/GrappleMap/index.html", "maybe if they are interact".
Built: the ground and its submissions as six places with a top and a bottom man; your hand on the ground is the ways out of
the place you are in, dealt by your skill; a way ends in a new place that deals the next hand. Switch `TUNE.map` (OFF by
default: revision 4 stays the control arm; the sim's `map=1` turns it on with its preset `MAP_TUNE`). No page, no export,
no boxing rule touched.

## Verdict in one paragraph
The map WORKS as a structure and fixes what revision 4 could not: holds went from 0.7-0.8 a bout to 1.3-1.4 (bar 1.0+ now met on
every bot), the ground is a chain (2.3 steps a trip down, bar 2-5), every man has 2+ live ways in every place he reaches,
and the own-place misses fell from 6-7 cells to 4. It does NOT pass more balance bars than revision 4: early endings fell to
22% (bar 25-40, revision 4 had 31%), the wrestler beats the submission man 63% (revision 4 in range), and the smarter bot
(level 2) makes the wrestler too strong (61%). In four places one way takes most of the tries (Mount from Side 90%). So: keep
it OFF in the rules for now, put it in front of the critics (brief written), and fix the four items under "next" before the
owner sees it on a page. My view (not measured): it reads far more like a real ground game than three rungs.

## 1. The whole GrappleMap database (step 1) - `ops/research/s596_grapplemap/db_stats.txt`
601 named positions, 1,485 transitions (7,722 frames), 161 tags. 1,065 transitions end in an unnamed in-between pose (1,657
nodes with them). Ways out of a node: mean 0.92, median 0, most 14; 854 dead ends. Largest connected part 250 nodes (15%);
largest part you can get back around in: 7 nodes. It is a library of moves recorded one by one, not a playable loop - so the cut
sorts their positions into ours by tags and follows each move through the unnamed steps (460 ways, 304 inside one of our
positions, 32 submissions). No strike anywhere in it. Licence: public domain (re-read). Their data stays out of the repo.
Tool: `node proto/grapplemap/graph_stats.mjs`.

## 2. The cut graph (step 2) - `ops/research/s596_grapplemap/CUT_GRAPH.md`
15 positions (Standing; 3 clinch ties; Guard, Half Guard, Side Control, Mount, Back, Turtle; holds) - cap 25. 35 ground ways +
revision 4's standing / clinch ways and hold answers = about 57 (cap 80). Every ground way has a GrappleMap way behind it but
two of ours. Today's cards mapped onto it (CUT_GRAPH section 7). We have that it lacks: strikes on the ground, stamina, a
referee, judges, knockouts, the hold as a race. It has that we lack: open guards, leg locks, north-south, the omoplata (6 ways
from guard - the first to add), the crucifix, takedown chains.

## 3. The rule (step 3) - `proto/twohands/core/fight4m_map.mjs` (69 lines) + hooks in rules / bots / sim
Hand = the ways of your place and role, by skill (jiu-jitsu 6+ sees Take the Back from Side and Mount from Half; wrestling
5+ Turtle Up, 6+ Get Up from under Side / Half / Back). A way that works moves you and may be followed by one strike from the
new place (one strike a combination in Guard / Half / Side, two from Mount / Back / Turtle; strike odds and damage by place).
Points by way (pass 1, Mount / Back / reversal 2). A way that fails on its own dice keeps the lead; one stopped by his Defend
gives him the lead. Stand Up from Guard is 25 harder, meets Defend, and a failed one opens his scramble. Nine new cards (map
only). Revision 4's fixes kept: control scores only with work, a hold is a race, the clinch lasts.
Caps on the loops: stamina on every way, the referee's stand-up, the bell, +1 cost to go back to a place already visited.

## 4. The probe (step 4) - 4 seeds (41-44), n = 30 a pairing a seed (360 bouts), habits 30 / lines 15; both bots and level 1 without planning; revision 4's own files re-read by the same tool
Files: `ops/research/s596_grapplemap/{l1_map,l1_map_plan0,l2_map}_seed4*.txt`; tool `node ops/research/s596_grapplemap/agg.mjs <files>`
(4-seed means). Revision 4: `ops/research/s596_fight4m4/{l1,l1_plan0,l2}_seed4*.txt`.

| bar | map, bot level 1 | revision 4, level 1 | map, level 1 no planning | revision 4, same | map, level 2 | revision 4, level 2 |
|---|---|---|---|---|---|---|
| styles 42-58 | PASS 51.2 / 47.3 / 54.0 / 47.6 | PASS 47.8 / 46.3 / 57.1 / 48.8 | PASS 50.7 / 43.8 / 56.2 / 49.3 | **MISS** 52.1 / 43.7 / 58.9 / 45.3 | **MISS** 51.1 / 44.8 / 61.2 / 42.9 | PASS 51.6 / 45.6 / 54.4 / 48.4 |
| pairings 40-60 | **MISS** hands v blade 60.4, anvil v vine 62.9 | PASS all in | **MISS** hands v blade 60.4, anvil v vine 60.4 | **MISS** hands v blade 60.6, blade v anvil 39.4, anvil v vine 61.7 | **MISS** hands v blade 60.4, blade v anvil 37.9, anvil v vine 62.9 | **MISS** anvil v vine 61.7 |
| own place 40+ | **MISS** hands>anvil 33.1, hands>vine 29.6, blade>anvil 37.3, blade>vine 28.8 | **MISS** hands>anvil 36.8, hands>vine 37.2, blade>anvil 37.8, blade>vine 36.1, vine>blade 35.6, vine>anvil 36.0 | **MISS** hands>anvil 34.4, hands>vine 30.1, blade>anvil 36.4, blade>vine 29.2, vine>anvil 39.9 | **MISS** vine>hands 34.3, blade>anvil 38.4, blade>vine 36.0, vine>blade 31.9, vine>anvil 25.5 | **MISS** hands>anvil 35.4, hands>vine 32.9, blade>anvil 35.5, blade>vine 28.8 | **MISS** hands>anvil 39.6, hands>vine 39.0, vine>hands 36.7, blade>anvil 38.3, blade>vine 35.9, vine>blade 35.3, vine>anvil 35.6 |
| early endings 25-40 | **MISS** 22.2 | PASS 31.0 | **MISS** 24.2 | PASS 34.0 | **MISS** 22.5 | PASS 31.9 |
| taps 15-25% of stoppages | **MISS** 27.6 | **MISS** 27.2 | **MISS** 25.3 | PASS 21.2 | PASS 23.6 | **MISS** 27.5 |
| holds 1.0+ a bout | PASS 1.4 | **MISS** 0.8 | PASS 1.4 | **MISS** 0.7 | PASS 1.3 | **MISS** 0.7 |
| no habit or line over 60 in a pairing | **MISS** habit shoot 38.8, habit teep 75.0, habit grind 67.5, line kicklow 23.4, line locker 17.5, line toprider 49.2 | **MISS** habit shoot 40.8, habit teep 69.6, habit grind 59.6, line kicklow 25.0, line locker 21.7, line toprider 55.8 | **MISS** habit shoot 37.9, habit teep 73.4, habit grind 70.0, line kicklow 23.4, line locker 15.8, line toprider 61.7 | **MISS** habit shoot 37.5, habit teep 70.4, habit grind 65.4, line kicklow 25.9, line locker 20.0, line toprider 60.8 | **MISS** habit shoot 39.2, habit teep 65.4, habit grind 61.7, line kicklow 30.0, line locker 20.0, line toprider 51.6 | **MISS** habit shoot 45.0, habit teep 73.3, habit grind 57.1, line kicklow 35.0, line locker 28.4, line toprider 48.3 |
| no dead place (read 1: share of tries) | **MISS** no way takes over 60% of the ways tried in its place: half T: pass 65.2% of tries (works 42.1%); mount T: tback 65.7% of tries (works 36.8%); side B: rguard 75.4% of tries (works 34.3%); side T: mnt 90.0% of tries (works 30.8%) | n/a (no map) | **MISS** no way takes over 60% of the ways tried in its place: half T: pass 63.7% of tries (works 42.4%); mount T: tback 69.3% of tries (works 41.6%); side B: rguard 74.5% of tries (works 36.6%); side T: mnt 90.6% of tries (works 28.4%) | n/a | **MISS** no way takes over 60% of the ways tried in its place: back T: mnt 61.4% of tries (works 43.0%); half T: pass 62.7% of tries (works 42.4%); side B: rguard 72.0% of tries (works 36.3%); side T: mnt 92.5% of tries (works 33.3%) | n/a |
| no dead place (read 2: works over 60%) | **MISS** no way out WORKS over 60% of the time (Frame not counted: it stays in the place; ways under 5% of the tries not counted): back T: mnt works 64.0% (48.4% of tries); guard B: esc works 72.6% (5.8% of tries) | n/a (no map) | PASS no way out WORKS over 60% of the time (Frame not counted: it stays in the place; ways under 5% of the tries not counted): none | n/a | **MISS** no way out WORKS over 60% of the time (Frame not counted: it stays in the place; ways under 5% of the tries not counted): guard B: esc works 63.2% (6.4% of tries) | n/a |
| 2+ live ways in every place reached | PASS all | n/a (no map) | PASS all | n/a | PASS all | n/a |
| ground chain 2-5 | PASS 2.3 (ways won inside a run 0.9) | n/a (no map) | PASS 2.3 (ways won inside a run 0.9) | n/a | PASS 2.3 (ways won inside a run 0.9) | n/a |

Balance bars passed (the first 7 rows): map 2 / 2 / 2 (level 1 / no planning / level 2), revision 4 3 / 2 / 2. The map's own 4 bars: 2 / 3 / 2 of 4 (live ways and the chain pass everywhere; one way takes most of the tries in four places).

Styles at level 1 (hands / blade / anvil / vine): map 51.2 / 47.3 / 54.0 / 47.6; level 2: 51.1 / 44.8 / 61.2 / 42.9.
Pairings at level 1: hands v blade 60.4, hands v anvil 51.3, hands v vine 41.9, blade v anvil 49.8, blade v vine 52.5, anvil v vine 62.9.
Where the ground time goes (level 1, share of ground exchanges): Guard 35.5 (+15.8 in a hold), Side 30.9, Half 10.0, Mount 5.5,
Back 1.3, Turtle 0.2. Cards under 3% of offered: Front Choke 0 (Turtle is almost never reached), Pummel 2.5, Knee the Shot 0.2
(revision 4 had the same two).

### The ways in each place (level 1, 4-seed mean)
| place, role | ways tried a seed | each way: % of the tries / works % / picked % of offered |
|---|---|---|
| guard, bottom | 1164 | gsub 49.1 / 53.7 / 83.3; frame 15.1 / 61.6 / 22.8; esc 5.8 / 72.6 / 7.8; sweep 4.6 / 63.3 / 7.8 |
| guard, top | 557 | pass 53.8 / 40.6 / 47.6; rise 46.1 / 49.4 / 38.6 |
| side, bottom | 549 | rguard 75.4 / 34.3 / 75.9; frame 19.8 / 68.6 / 20.9; turtle 4.7 / 27.4 / 6.8; esc 0.2 / 50 / 1.5 |
| side, top | 268 | mnt 90 / 30.8 / 37.8; tback 4.6 / 53.3 / 43.4; tsub 4.5 / 42.6 / 1.9 |
| half, bottom | 204 | rguard 50.3 / 33.2 / 53; sweep 28.2 / 46.7 / 58.1; frame 17.1 / 62.3 / 18.9; esc 0.1 / 25 / 1.1 |
| half, top | 175 | pass 65.2 / 42.1 / 66.8; rise 24.1 / 54.3 / 20.6; mnt 10.8 / 48.4 / 48.1 |
| mount, top | 88 | tback 65.7 / 36.8 / 50.1; tsub 29.8 / 33.2 / 22.8 |
| mount, bottom | 75 | frame 48.5 / 50.1 / 57.9; bridge 35.4 / 24.4 / 36.1; rguard 16.1 / 25.2 / 16.5 |
| back, top | 20 | mnt 48.4 / 64 / 38.8; rnc 42.8 / 53.9 / 32.6 |
| back, bottom | 18 | turnin 57.8 / 26.7 / 59.8; frame 42.2 / 67.9 / 50.6 |
| turtle, bottom | 3 | sitg 87.5 / 58.3 / 87.5; esc 12.5 / 0 / 12.5 |
| turtle, top | 1 | tback 50 / 0 / 25; rise 0 / 0 / 0; fchoke 0 / 0 / 0 |

## 5. What is still not right (most important first) - the next round
1. Early endings 22% (bar 25-40): ground strikes from the bottom places hit too soft and the map keeps men moving instead of
   hitting. Try: Side Control x1.0 damage and +4 to hit, and the strike after a won way at +5.
2. Side Control top: Mount takes 90% of the tries (works 31%). Arm Lock from Side is picked 2% of offered: raise it toward 52 or
   make Mount from Side cost 3. Under Side, Recover Guard is 75% - Turtle Up (27% works) needs a reason (a wrestler's Get Up from Turtle +4 is already there; raise Turtle Up to 66).
3. The wrestler v the submission man 63% (and anvil 61% at level 2): the wrestler's top game on the map has no answer from a
   submission man who cannot reach Guard. Give Recover Guard from Side +6 for jiu-jitsu 7+.
4. Own place: a striker under a grappler still wins under 35% of his own exchanges (4 cells) - the same in revision 4.
5. Turtle and the Back are barely reached (0.2% / 1.3%): Take the Back needs a cheaper road (from Half for jiu-jitsu 7+).
6. Teep habit (65-75 worst cell) and grind habit: standing, also over 60 in revision 4 - not the map's.

## 6. Critics (step 5)
Not launched by this worker: `ops/research/MMACRIT4_BRIEF.md` is ready for the main session (two fresh critics, CRITIC_PACK
first, balance + depth only, no fun score, bar 7, each draws its 10/10 of the ground screen). Critic scores: none yet.

## 7. Can GrappleMap drive our ground pictures? (step 6) - `ops/research/s596_grapplemap/ANIMATION_NOTE.md`
Yes as the motion source, not in under an hour, so no render was made. GrappleMap stores 23 joint POSITIONS a body (both men),
~5 keys a move; our MetaHuman rig needs rotations: a bone map, an aim solver, a scale fit, mat placement and in-betweens - about a
day for the first move, then about an hour a move. Recommended: 2D card pictures first (render2d.mjs already draws them),
the 3D retarget only once the owner has played the map and kept it. MetaHuman only, never MPFB.

## 8. Checks
- `node proto/twohands/core/fight4m_check.mjs` -> FIGHT4M_CHECK ok=192 bad=0 (map off, revision 4 unchanged)
- `node proto/twohands/core/fight4_check.mjs` -> FIGHT4_CHECK ok=128 bad=0 (boxing untouched)
- `node proto/twohands/core/fight4m_mapcheck.mjs` -> FIGHT4M_MAPCHECK ok=74 bad=0 (new: the hand by place and skill, 2+ ways for every man in every place, a won way moves and scores and a strike follows, a failed way keeps the lead, a Defend takes it, the flip, the +1 revisit cost, Stand Up and Defend, a Rear Choke hold). Two mutants (no lead keep, no chain) were each caught.
- The sim with map off gives the same output as before the hooks (diff empty).

## Files
New: proto/twohands/core/fight4m_map.mjs, fight4m_mapcheck.mjs, proto/grapplemap/graph_stats.mjs,
ops/research/s596_grapplemap/ (db_stats.txt, CUT_GRAPH.md, ANIMATION_NOTE.md, agg.mjs, 12 probe tables), ops/research/MMACRIT4_BRIEF.md.
Changed: fight4m_data.mjs (9 map cards, switches), fight4m_rules.mjs, fight4m_bots.mjs, fight4m_sim.mjs (all behind TUNE.map),
ops/research/FIGHT4MMA_MAP_S591.md (section 13 "Map of positions").

GRAPPLEMAP2 DONE
