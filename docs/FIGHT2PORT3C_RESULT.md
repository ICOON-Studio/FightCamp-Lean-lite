# FIGHT2PORT3C - the two men play the new fight (S621)

In the .exe the two men now PLAY the new fight in our 3D cage: they punch, kick, knee, slip, shoot, throw, pass, mount, sweep, try armbars, get
up, get knocked down and knocked out, as the rules decided. The number, the bar and the hit come when the glove or the foot arrives. The 3D
decides nothing. No new take, no keyed pose, no new layer in scripts/fight3d (METHOD FIGHTPLAYER2): what has no take is below, in plain words.
**The owner closes it by playing the .exe** (the old fight still opens over the title: leave it, then PUNCHER'S CHANCE - THE NEW FIGHT).

## What he will see instead (the gaps)
1. **Punches on the ground: nobody swings.** The man on top holds still and the number shows on the other man. This is the biggest one: in the
   kickboxer v wrestler film the last 25 seconds are a still mount. Elbows, knees and kicks from the ground: the same.
2. **The clinch: they do not hold each other.** They stand at close range. Dirty boxing is a lead hook, a snap-down is words only.
3. **Overhand and superman punch** are a rear hook (no leap). **Elbow** standing is a rear hook. **Flying knee** is a short knee from the floor.
   **Question mark kick** is a plain head kick.
4. **Sprawl:** the man who shot ends up underneath by the guard pull's fall. **Trip** is the body lock throw. **Single leg, mat return, cradle**
   are the double leg. **A caught kick** is the double leg by the man who caught it.
5. **A stopped takedown or tie-up:** they stay where they stand, with the stamp. A stopped pass or sweep: the place is held.
6. **Back control:** taken from underneath, or left, the men settle into the new place in about a second; no real move.
7. **A knockdown into the guard** is a cut (his head stays on the side he fell to).
8. **Low kick:** the kick is right, the man hit does not buckle. **Front kick:** the foot stops a hand short of the belly. **Roundhouse:** the take
   lands at his guard, though the rules hit the ribs (the burst is on the foot, the number on the ribs).
9. **Words only:** feint, shin check (his guard), stance switch, level change, rubber guard, a stumble, a shove (they walk apart), the tap.
10. Triangle and rear choke play only where we own them (triangle: from guard underneath; choke: from the back); elsewhere the place is held.

## How it is built
| File | Lines | What it is |
|---|---|---|
| scripts/fight3d/md/F2Beats.gd | 428 | pure: one event of the log -> the beats; CARDS, EVENTS, GROUND_GAP, STAND_IN, gaps() |
| scripts/ui/fight2/F2Ring.gd | 322 | when: see / strike / move / place / finished hand the beats on and return at the contact |
| scripts/ui/fight2/F2Play.gd | 414 | how (new): a punch, a kick, the ground, a stand-up, the fall, the winner, the ground lens |
| scripts/ui/fight2/F2Show.gd | +1 line | tells the ring every event (a hold, a counter and the bell had no call of their own) |
| tests/fight2_beats_test.gd | 225 | the red test |
| tools/fight2_film.gd | 117 | films a whole bout, writes a list of contacts (picture numbers) |

**Not in the brief's OWNS:** F2Play.gd (new, the 500-line rule) and the one line in F2Show.gd.

Found on the films and fixed here, none of it in scripts/fight3d:
- a kick's own contact was read 2-3 pictures late (its foot goes on travelling): the hit now comes when the foot is at the height of what it hits;
- the men jumped 1.7 m and turned when a takedown began: they close in first, and the mat is turned to the line they stood on;
- the ground lens flew through the men on a pass and on a sweep: it now walks round them, always from outside, both heads clear of the panel;
- after the ground a man stood up out of his old knockout pose: what he stood in before is cleared;
- a knocked-out man got back up and the winner did nothing: he stays down, the winner has his moment;
- a bout whose first card walks him to the fence gave a script error (the player had no plan yet);
- a sweep from guard to guard had no move; leaving back control swapped the men or lifted one into the air.
- SPEED 1.5x / 2x now speeds the men too, and each sound plays once, on the contact.

Corrections to the brief's map: Let him up / Tear free use the stand-up of both men (stand_away leaves one lying, the rules have both up);
the scissor sweep starts part-way in (the recording grips for 3 s first: about 4 s instead of 6); liver shot needs no gap (it IS the left body hook).

## The map as built
On the ground every strike holds the place, and a move plays by what the rules say happened (pass, sweep, hip escape ...), not by its card.
| Card | Kind | Take | Gap |
|---|---|---|---|
| jab | punch | jab |  |
| cross | punch | cross |  |
| lead-hook | punch | lead_hook |  |
| body-hook | punch | body_hook |  |
| liver-shot | punch | body_hook |  |
| uppercut | punch | rear_uppercut |  |
| overhand | punch | rear_hook | no overhand take in the 3D fight: a rear hook |
| superman-punch | punch | rear_hook | no leaping punch take: he steps in with a rear hook |
| dirty-boxing | punch | lead_hook | no punch from the clinch: a lead hook at close range |
| low-kick | kick | md_low_kick | the kick is its own take; the man hit does not buckle (no leg-hit take) |
| teep | kick | md_teep |  |
| roundhouse | kick | md_roundhouse |  |
| head-kick | kick | md_head_kick |  |
| question-mark-kick | kick | md_head_kick | no low-then-high kick take: a plain head kick |
| short-knee | kick | md_knee_short |  |
| flying-knee | kick | md_knee_short | no flying knee take: a short knee from the floor |
| elbow | punch | rear_hook | no elbow take in the 3D fight: a rear hook |
| ground-and-pound | kick | md_knee_short | on the ground only: the place is held |
| double-leg | takedown | double_leg |  |
| single-leg | takedown | double_leg | no single leg finish: the double leg |
| mat-return | takedown | double_leg | no lift and slam: the double leg |
| cradle | takedown | double_leg | no cradle: the double leg, then side control |
| trip | takedown | bodylock_throw | no trip: the body lock throw |
| pull-guard | takedown | pull_guard |  |
| body-lock | clinch | clinch | no take of two men tied up: they stand at close range |
| thai-clinch | clinch | clinch | no take of two men tied up: they stand at close range |
| pass | ground | guard_pass | its snap-down on the feet has no take: caption only |
| back-take | ground | take_the_back | only from on top; from underneath the men blend to the back; on the feet no take of two men tied up: they stand at close range |
| armbar | ground | armbar | from guard underneath and from mount; anywhere else the place is held; on the feet no take of two men tied up: they stand at close range |
| triangle | ground | triangle_choke | from guard underneath; anywhere else the place is held |
| choke | ground | rear_naked_choke | from the back; anywhere else the place is held |
| squeeze | clinch | - | no squeeze: the place is held; on the feet no take of two men tied up: they stand at close range |
| slip | answer | slip |  |
| high-guard | answer | block |  |
| check | answer | block | no shin check take: his guard |
| lean-back | answer | pull |  |
| counter-right | answer | slip |  |
| post-and-frame | answer | block | no framing take: his guard |
| hip-escape | answer | pull | his slide back to guard is its own take; a caught kick is a step back, then the double leg |
| sprawl | answer | - | no sprawl: the man who shot ends up underneath by the guard pull's fall |
| underhook | answer | block | no underhook take: caption only (a stopped knee meets his guard) |
| shoulder-feint | feint | - | no feint take: caption only |
| breathe-behind-the-jab | setup | - |  |
| one-two | setup | - |  |
| pour-it-on | setup | - |  |
| switch-stance | setup | - | no stance switch take: caption only |
| kick-off-the-jab | setup | - |  |
| conditioned-shins | setup | - |  |
| grind | setup | - |  |
| level-change | setup | - | no level change take: caption only |
| cage-pressure | setup | - |  |
| heavy-hips | setup | - |  |
| angle | setup | - |  |
| patience | setup | - |  |
| rubber-guard | setup | - | no rubber guard: caption only |
| switch-the-attack | setup | - |  |
| deep-breath | setup | - |  |
| read-him | setup | - |  |
| second-wind | setup | - |  |
| corner-advice | setup | - |  |
| old-trick | setup | - |  |

Ground moves (GrappleMap ids): double leg 2016+1038, body lock throw 1751, guard pull 1293, guard to side 976, side to mount 735, back from on
top 634, sweep 1359, hip escape 989, stand-up 940, armbar 693 (guard) / 1059 (mount), triangle 1032, choke 1237.

## Films and sheets (docs/fight2port3c, the game's own camera, every sheet opened)
| File | Checked |
|---|---|
| before.jpg | FIGHT2PORT3B: two men who never move |
| film_kick_v_wres.mp4 | whole bout, you Kickboxer, him Wrestler, seed 21 (71 s) |
| film_bjj_v_wres.mp4 | whole bout, you BJJ, him Wrestler, seed 21 (131 s) |
| strikes_*.jpg | all 29 standing strikes of three bouts, 5 pictures before to 10 after: landed ones are on him at 0 except the front kick, the missed one misses |
| takedowns.jpg, takedown_kick_v_wres.jpg | on the feet to on the mat at real speed, no jump of place or side |
| ground_moves.jpg, sweep_and_stand_up.jpg | passes, mount, hip escape, armbars, sweep, stand-up: both men in the picture |
| holds_shadows.jpg | guard, side control, mount close up: the shadow touches the body in all eight |
| knockdowns_*.jpg | four knockdowns fall on their own punch, then guard; two knockouts stay down, the winner celebrates |
| more_moves_1..3.jpg | a deck made to play the rest: mat return, guard sweep, back control, knee, slip, counter, clinch range, trip, the fence |

The two films and the strike / takedown / knockdown sheets were filmed just before the last three small fixes (the fence error, the guard-to-guard
sweep, leaving back control); none of those happens in these bouts. more_moves_1 and 3 were filmed after them.
Seen, not fixed (PC3D / RopeFade, not this task): a piece of chain-link or a dark post shows at the edge of the picture for a moment as the lens turns.

Also run on the hidden desktop, no script error: a bout at 2x speed (26 picks, 38 s), the same bout again after the knockout, leaving in the middle of an
exchange and on the ground, a new bout after it, leaving to the title.
**Not checked:** how it sounds (the tools run without audio); triangle, choke from the back, armbar from mount and the caught kick on film; the .exe itself
(not exported).

## Tests
Red first: "FAIL the beat list exists: res://scripts/fight3d/md/F2Beats.gd", 1 check, 1 failure. Five mutants, each caught: a slip under a hook (1
failure), a covered hit read as clean (2), the wrong man on top (17), a later punch's knockdown taken (1), a push that leaves the range (75).
The test plays 48 bot bouts and compares where the beats have the men with the rules after every choice.
tests/fight2_beats_test.gd and fight2_screen_test are not in tools/run_tests.sh (not an owned file): whoever merges adds both for 05:00.

RESULT: tests/fight2_beats_test.gd -> FIGHT2 BEATS: 13201 checks, 0 failures
RESULT: tests/fight2_screen_test.gd -> FIGHT2 SCREEN: 2516 checks, 0 failures (unchanged)
RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 3898 checks, 0 failures
RESULT: tests/fight2_rules_test.gd -> FIGHT2 RULES: 31 checks, 0 wrong
RESULT: tests/fight2_view_match_test.gd -> FIGHT2 VIEW: 16 bouts, 342 states, 1620 card views, 4596 log lines, 0 failures
RESULT: tests/md_beatlist_test.gd -> MD BEATLIST: 128 bouts, 31400 lines, 6717 beats, 0 failures
RESULT: tests/palette_guard_test.gd -> PALETTE_GUARD files=523 exempt=43 raw=347 over=0 new=0 shrunk=2
RESULT: tests/file_limits_test.gd -> FILE_LIMITS failures=1 (RED, not from this task: scripts/freeplay/FreeBoxer.gd, as on the base commit)

FIGHT2PORT3C DONE
