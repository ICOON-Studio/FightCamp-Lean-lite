# MMACRIT1 - critic B (design and play): the fight with kicks, wrestling and submissions

Read: the map, three bouts exchange by exchange (seed 41; logs E:/FightCamp/wt_tmp/MMACRIT1/b_*.txt), fight4.html's
markup, the s590 ring frames. One bout a pairing is a play read, not a measurement.

## 1. BALANCE RISK: 6 / 10
The line I would try first: **the kicker at Mid/Long throws the Head Kick alone, steps back when pressed, and Trades
every answer.** The head kick was 37% of the kicker's standing
leads against the wrestler and ended the bout. The wrestler's answer (shoot under the kick, +15) does not stop it:
`shootUnder` resolves AFTER the strike, so he shot under it twice and ate a 23-point crit both times, the second a
knockout. Second risk: **Trade** is the top answer (15-38% in each bout) in every place, so the reads (Check, Catch,
Sprawl) are rarely worth their stamina.

## 2. Scores
| part | DEPTH | PLAY |
|---|---|---|
| Kicks | 7 | 7 |
| Clinch | 5 | 5 |
| Ground + submissions | 6 | 6 |
| The whole | 7 | 6 |
| Speed (a beat) | 7: 8-12 s, 3-5 clicks, 5-6 min a bout | |
| First five minutes | 4: twelve answers standing; he learns one way to play, not which answer does what | |

Kicks: range becomes a real fight (the kicker hunts Long, the boxer walks him to Close, Step in jams). But no low kick
was Checked and one kick was Caught in three bouts. The clinch is a punching room with worse punches: no Trip or Step Out
by choice; the referee ended four clinches of five. The ground holds the best idea (a hold the man caught can see
tighten), but the race never happened: Triangle at lock 1, one CRIT squeeze (+2 locks), tap. Before it the bottom man led
Punch from Below (2 damage) five times in a row.

Longest thought: shoot under a strike I see at Close; Step in v Step back against a kicker at Mid; Escape v Defend; Pass
v hit from Guard. Clicked blind (dead): Trade in the clinch, Block head on the ground, Punch from Below, Ground Punch v
Elbow (same job), a boxer's Teep.

## 3. Options per place
- **Standing** - near-useless: Check (never needed), Catch (kickers just stop body kicks). Too many answers, not too few.
- **Clinch** - missing: the fight for the inside ties (underhooks). That IS the clinch: who holds the ties decides whose
  knees and trips work. Useless: the 5-worse punches as leads, Trade.
- **Ground** - missing: the bottom man's "tie him up" (close the guard, stop his punches, costs the stall point) and the
  top man's "posture up" (break the tie, open the punches). Useless as a lead: Punch from Below; Elbow v Ground Punch is
  one card twice.
- **Hold** - missing: a style answer: the wrestler stacks out with his wrestling, so two skills meet.

## 4. THE CHANGES THAT TAKE IT TO 10/10
1. **The shot goes FIRST under a kick** (problem: the wrestler's answer to the kicker eats the kick). A shot that works
   means the kick does not land; a shot that fails means the kick lands with the wrong-read crit. Under a punch, keep
   today's order.
2. **A squeeze adds one lock, always; a CRIT squeeze drains 2 more stamina instead of a second lock** (problem: the hold
   ends in one roll). Tap needs three squeezes he sees coming.
3. **Answers shown only where they can matter** (problem: 12 answers standing, first five minutes): Check only against a
   shown low kick, Catch only against a body kick or teep, Sprawl only when the leader has cards still hidden or shows
   GRAPPLE; Block, Slip, Step, Trade, nothing always. Five or six buttons a beat.
4. **The clinch gets one meter: the ties, 0 to 2** (problem: the clinch is a weaker punching room). Pummel is a lead and
   an answer; with the ties a man's knees and Trip get +15, without them -15; Step Out is free with the ties.
5. **The ground's bottom man leads with a decision, not filler**: Punch from Below becomes answer-only (a Trade);
   add Close the guard (1 stamina: his punches -20 next exchange, counts as quiet, the stall point applies after 2).
6. **Wrestler's hold answer: Stack him** (wrestling v jiu-jitsu, 2 stamina; it works: lock back to 0, he stays under).
7. **Trade costs +1 stamina in the clinch and on the ground** (the safe default that empties the reads); merge Elbow and
   Ground Punch on the ground.
8. **Check why a 3-card combination threw two Head Kicks** (kicker v wrestler, R1.3: Body Jab, Cross, Head Kick CRIT,
   Head Kick HIT from "Body Jab and 2 more", with the kick-ends-the-combination rule on). Critic A should trace it.

## 5. How the places should LOOK on today's screen
Under the ring, a **place strip**: Standing -> Clinch -> Ground, the lit tile gold; beside it Guard / Side / Mount, the
live rung red, "on top: You / Him" at the right. One painting per place, rung and hold. In a hold the shown-card band
becomes **the lock track**: 1 - 2 - TAP squares filling red, the next glowing, beside it the squeeze chance, both
staminas, exchanges to the bell. Answer cards say what happens either way. Nothing on or beside the fighters. Drawn:
`ops/research/mmacrit1/B_10.png` (from B_10.html).

MMACRIT1-B DONE
