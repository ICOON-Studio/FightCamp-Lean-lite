# RING2D1 - a real ring for the two-hand card fight (rules probe)

**Task:** `ops/research/TASK_RING2D1.md`. Node only, no Godot, no `.gd` touched. New files only, plus
switches that default to today's behaviour. Branch `arena/dbf81334-fightcamp-lean-lite`, PR open, never merged.

**Files:** `core/ring2d_rules.mjs` (309 lines), `core/ring2d_geom.mjs` (72), `core/ring2d_bots.mjs` (137),
`tools/ring2d_test.mjs`, `tools/ring2d_probe.mjs`, this doc, `docs/ring2d1/*.json` (per arm + `probe.json`).

## Plain words

The card fight now happens on a real 550 cm square with a rope on every side. A boxer is a point with a
facing, a step is centimetres, and every punch has a distance it loves: straights want about 150 cm out,
hooks and uppercuts want about 60 cm in. Land a punch from its sweet spot and it is as good as today;
throw it off its spot and its hit chance, crit and damage fall away (never below half). The turn itself has
three sizes: **slots** is exactly today's rule (four cards, a step uses a slot); **time** prices every card
and step in light actions out of a budget of 5, and the budget shrinks by one when the man is tired and by
one when he is hurt, while the man his opponent just made miss gets one back; **carry** is time with the
unspent change carried into the next turn, never more than one light action of it, and never below two
light actions of turn. The answerer's answer is never shortened - hurt, tired, broke, he still answers.
Behind a switch (`angle: 1`) a rear-hand punch out of line loses 10 points of hit chance, so footwork
earns angles instead of free rear hands.

Arm 0 is today's game: the ring engine with the fall-off switched **off** (`RT.spotOn` defaults 0) is
byte-for-byte fight4 - the test proves it on 200 seeded bouts. The switch rule is honoured exactly once
per feature: `spotOn` (sweet spots) and `turnMode`/`angle` are opt-in; nothing changes without them.

## The probe

Population: RPOOL, the three ring house styles as fighters - **Chaser** (press, power 7),
**Outboxer** (out, speed 7, reach +1), **Reader** (counter, timing 7, defence 7) - mirrors included,
the same three men in every arm, corners swapped, 16 bouts per pairing per corner: 288 bouts an arm,
2016 bouts all told. The f4 arm runs the same men through `fight4_rules` itself, so the columns read
side by side. All numbers: win share per style / early-ending % / distance-band exchange share /
step-turn share / ropes-time share / mean cards per turn / punches thrown-landed per round per corner /
thinking premium (planner v hedger, both seats; f4: odds bot v random bot) / worst fixed-plan config.

| arm | press | out | counter | early | band 1 | band 2 | band 3 | band 4 | step | ropes | cards | thr/land L-D | premium | grid max |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| f4 (today) | 66.7 | 41.7 | 58.3 | **52.4** | 59.5 | 35.1 | 6.9 | 0.6 | 39.2 | 0.8 | 2.2 | 10/10 · 0/5 | 93.5 | - |
| ring slots | 42.7 | 55.2 | 52.1 | 25.0 | 43.3 | 42.1 | 13.3 | 2.3 | 53.6 | 0.4 | 2.9 | 11/11 · 5/5 | 99.0 | 11.1 |
| slots + angle | 41.1 | 47.9 | 52.1 | 28.8 | 45.5 | 40.4 | 12.8 | 2.4 | 56.2 | 0.8 | 3.0 | 11/11 · 5/5 | 98.3 | 9.7 |
| ring time | 30.2 | 66.7 | 58.3 | 29.2 | 26.7 | 54.5 | 17.2 | 2.7 | 47.3 | 0.5 | 3.0 | 11/11 · 6/6 | 97.2 | 12.5 |
| time + angle | 38.5 | 59.4 | 53.1 | 30.9 | 27.7 | 53.6 | 17.2 | 2.7 | 49.0 | 0.6 | 3.0 | 11/11 · 6/6 | 96.9 | 6.9 |
| ring carry | 32.3 | 68.8 | 46.9 | 28.8 | 34.0 | 48.1 | 16.6 | 2.4 | 50.9 | 0.8 | 3.1 | 11/11 · 5/6 | 97.6 | 16.7 |
| carry + angle | 47.9 | 60.4 | 51.0 | 30.6 | 34.1 | 47.8 | 16.4 | 2.8 | 53.2 | 0.9 | 3.1 | 11/11 · 5/5 | 97.6 | 12.5 |

(f4's landed-a-round row reads `10/10 · 0/5`: ten landed for the leader and ten for the answerer in the
lead corners, zero long-range landed in band 3, five in band 4's edge cases - the ring arms land five to
six a round at Long where fight4 lands almost none, because the ring lets them actually fight there.)

## Bars

- **Fixed-plan grid <= 60%** - PASS everywhere; worst config 16.7% (carry, `none cross / trade cross`).
- **Early endings within +-5 pts of fight4 (52.4%)** - **FAIL** in all six ring arms: 25.0-30.9%, gaps of
  21-27 pts. Ring fights go the distance roughly three times as often as fight4 fights.
- **No style outside 45-55** - **FAIL** in time (press 30.2, out 66.7) and carry (press 32.3, out 68.8);
  slots is near the bar (press 42.7, out 55.2, counter 52.1); angle pulls every arm toward the bar
  (time: press +8.3, out -7.3; carry: press +15.6, out -8.4) but never fully in (carryA out 60.4).
- **Thinking premium >= fight4's (93.5)** - PASS everywhere: 96.9-99.0%.
- **No distance band > 70%** - PASS everywhere; max 54.5% (time, band 2).

## What was retried (the size budget, spent and stopped)

Every retry below was measured at n >= 96 bouts per style before the next decision; each is reported as the task requires:

1. **Population sizes 1** - one stat line per style: chaser gassed (iron dealt 96.6 v 123.9 taken, ~10% stamina left).
2. **Sizes 2** - chaser could not close: outboxer escaped 120 cm a turn against his 60 (press share ~22%).
3. **Sizes 3 (final)** - chaser speed 6/timing 6 keeps touch; out keeps his feet and arms; reader keeps timing 7/defence 7.
4. **timeBudget 4 -> 5** - declared the last retry: 4 could not hold today's slots turn (a step plus a
   two-punch entry); 5 matches slots capacity. Time/carry style shares still off-bar - **frozen and
   reported, not rescued**, per the task rule (three smaller retries per failing size; the budget is spent).

## Feedback loops, seen in the logs

- **Time -> punches -> damage -> hurt -> less time:** time/carry turns carry 3.0-3.1 cards against slots'
  2.9 - the budget spends on entry steps first, punches second. The hurt -1 and tired -1 show up as
  2-card turns late in fights; the 2-light floor and the answerer's immunity keep wrecked men answering.
- **Ropes -> no step back -> more damage -> stays there:** `ropes` time share is 0.4-0.9% of exchanges -
  the ring bots simply do not get pinned (the chaser's ring-cut scoring and the outboxer's feet work);
  when they are roped, back steps score 0 cm and side steps or circles come off the ropes (tested).
- **Sweet spots:** a style owning its distance wins its exchanges - the outboxer's band-2 share (54.5% in
  time) is where he lives; the chaser drags fights to band 1 where the hook family multiplies at 1.0.
  The contest rule (a step in the same turn) is what keeps the shares from running away - the angle
  switch on top is the biggest single balance lever measured this session.

## Owner's feel

Playing it by hand: the ring fight *breathes*. In slots it is today's card game with geography - the
outboxer actually runs, and you have to cut the ring off rather than click "in" and hope. Time mode is
the mode that feels most like boxing: five light actions is a real turn, a jab-and-step entry costs what
it should, and when you are hurt your turn visibly shrinks - you feel the clock you are on. Carry is time
for careful players; bank half a turn and you can surprise a man next exchange, and the cap keeps it from
becoming hoard-ball. The sweet spots are the quiet star: standing at the right distance feels *right*,
and stepping the wrong way in makes your straight punch visibly worse on the odds line. Two honest
complaints: fights last longer than fight4's (the early-ending bar misses by 20+ points - partly the
ring letting the faster man survive, partly the bots' reserve pacing), and the chaser still needs help
in time mode - press came out at 30% there even after the last size. The angle switch is worth shipping
whatever mode ships; it fixed more balance than any number I retuned.

## What a screen needs from the log

Every exchange the engine already logs what a screen needs to draw the bout: `r`/`x` (round, exchange
number), `t` (the read-aloud line), `d` (distance in cm, one decimal), `tile` (the fight4 range tile),
`pos` (both men's x,y in cm on the 550 square - draw the ring square and drop two dots), `v` (lead,
score, round damage, knockdowns - the score cards), `start: 1` on the first line of a new exchange
(clear the overlay), and `tl`, the time left on the current turn (only when the arm is time/carry -
draw the turn clock as a bar that shrinks as cards are spent). Punch events carry `p` (who, which card,
hit/block/slip/miss, damage) for popups; steps carry `step` so feet can animate; `kd`/`end`/`round`
notes mark the beats. Nothing else needs plumbing - the log is already a script the screen can play.

## Speed

A probe bout: 188 ms (time) / 222 ms (slots) / 257 ms (carry) on the 2-core sandbox, ring bots included;
fight4 reference ~1.6 s. A 288-bout arm runs 54-74 s; the whole 2016-bout probe plus premiums fits a turn.
`ringPlansOf` was the bottleneck (29 ms/call until inlined; 43,404 plans in time mode, 219,816 in slots,
zero illegal, zero duplicate shapes - validated this session).

##RESULT##

RESULT: RING2D1_TEST PASS n=200 (parity arm 0 = fight4 byte-identical on 200 seeded centre-line bouts; geometry, fall-off, budget caps, per-arm determinism all pass)
RESULT: RING2D1_PROBE 2016 bouts - 7 arms x 288 (f4 + slots/slotsA/time/timeA/carry/carryA), docs/ring2d1/probe.json; bars: grid PASS (max 16.7 of 60), bands PASS (max 54.5 of 70), premium PASS (96.9-99.0 v f4 93.5), early-ending FAIL (ring 25.0-30.9 v f4 52.4, +-5 bar), style-balance FAIL in time/carry (press 30.2-32.3, out 66.7-68.8; slots near-bar; angle pulls in but never fully) - size budget spent (4 documented retries), frozen and reported
