# MMACRIT2 - Critic B (design and play): the revised fight with kicks, wrestling and submissions

Read: the map (Revision 1), three seed-41 bouts exchange by exchange, one n=15 seed=42 run of all four (files in
E:/FightCamp/wt_tmp/MMACRIT2/), today's screen and the HUD he picked. fight4m_check ok=121 bad=0 before and after.

## 1. BALANCE RISK: 5 / 10
Wrestler v kicker is **76.7%** in the n=15 run; the kicker wins **38.9%** overall, the wrestler 57.8%. The cause shows in
the rules: a shown kick is the best moment to shoot (+15, and the shot goes first), and the kicker has no answer of his own
to a shot. The line I would try: **wrestler, answer every shown kick with Shoot under it, every punch with Slip, lead with
Jab + Takedown hidden behind it.**

## 2. DEPTH / PLAY (fun) - speed 6, first five minutes 5
| part | depth | play |
|---|---|---|
| Kicks | 7 | 7 |
| Clinch | 6 | 5 |
| Ground and submissions | 7 on paper | 5 |
| Whole | 6.5 | 6 |

The three bouts felt like **boxing with a few kicks in it**: standing 63-90% of exchanges, the wrestler never led a
takedown, wrestler v submission man ended in an uppercut knockout after one 3-exchange ground stint. **No hold in three bouts**; in the wider run 0.42 holds a bout, 0.08 taps, and
the caught man's Escape and Stack are 0.6% and 0.7% of all answers. The hold race is the best idea on the map and the
player meets it once every two or three fights.

Thought about longest: clinch against a shown hook; step in against a shown Head Kick; shoot or slip against Jab + 2
hidden. Clicked without thinking: Slip against "Jab and 2 more", Trade at Close, Block against a clinch knee.
Dead in the logs: Sweep (6% of bottom leads), Stand Up for the top man, Step Out (3%), Pummel as an answer (0.8%), Roll
against a kicker (0 of 42), Trip (5%).

A shown lone Head Kick is a free read (movement beat it 3 of 4 times in bout 1).

Three different men to face? The kicker yes. The wrestler and the submission man no - they box.

## 3. Options missing / useless
- Standing, missing: **a kicker's answer to a shot** (knee the shot); **a level change** (a fake shot that wastes his Sprawl).
- Clinch, missing: **the wrestler's Body Lock** (takedown with ties); a boxer's clinch card (uppercut was cut, so the boxer
  has nothing of his own there). Useless: Step Out as a lead; Pummel as an answer.
- Ground, useless: Sweep; Stand Up. Missing: **a hold window after a failed Pass or Get Up**.
- Hold, missing: **chain to a second hold** (arm lock -> triangle) for the holder, so the holder has a read too.

## 4. THE CHANGES THAT TAKE IT TO 10/10 (most important first)
1. **A hold window, like the stuffed-shot window.** When a Pass, Get Up or Sweep fails, the other man gets a window: Arm
   Lock / Triangle / Let it go, at the normal odds. Holds 0.42 a bout -> target 1.2; taps
   stay 15-25% of stoppages.
2. **Each style's bot plays its plan, and it is measured.** Wrestler: at least one takedown try a round; submission man: at
   least one hold a bout; kicker: 35%+ of his leads hold a kick. Gate: time in each man's own place, by pairing.
3. **Knee the shot (kicker answer, 2 stamina, kick v wrestling, shown against Takedown and Shoot under it).** Lands: 8 head,
   shot stopped, kicker leads. Solves wrestler v kicker 77%. Target 45-55%.
4. **A shown kick shows "KICK - high or low?", not which one.** Step in, Roll and Block low become a real read.
5. **Body Lock (wrestler clinch lead, needs 1 tie, takedown to Side at 50 + 5 x wrestling gap + 10 a tie).** The wrestler gets a
   clinch game; Pummel gets a reason. Cut Step Out as a lead: leaving happens at the break or by Step back.
6. **Cut Sweep and Stand Up.** A won Frame offers Get Up or Reverse (the old sweep) on the next lead.
7. **Holder's chain:** after a stopped squeeze the holder may switch hold (lock back to 1, new hold, the caught man's Defend
   wasted).
8. **First five minutes:** the first bout of a career is standing only; the clinch opens in bout 2, the ground in bout 3,
   each with one coach line. Never more than five answer buttons on screen; the rest behind "more".
9. **Speed:** answers default to the last one used in that place; one click to repeat. Target 6 seconds a beat.

## 5. How the places should LOOK (picture: ops/research/mmacrit2/B_10.png)
- A **place strip** under the score: STANDING > CLINCH > a GUARD / SIDE / MOUNT ladder, lit in the top man's colour with
  its points. Clinch ties as pips under each plate. The camera says the place (side, close, high over the mat).
- **A hold is its own panel**: three lock blocks and TAP, the next one pulsing; what he shows and its odds; both staminas
  as one race with this squeeze's cost striped. Nothing on or beside the fighters.

MMACRIT2-B DONE
