# MMACRIT5 - critic B (design, as a player reads it): the map of positions, round 4

Lived: seed 41 Wrestler v Sub man, Boxer v Wrestler, Kicker v Sub man, plus Wrestler v Sub man seeds 42-45 (logs:
E:/FightCamp/wt_tmp/MMACRIT5/b_*.txt). Pair check (map on, n=15, seeds 41 / 42): Boxer v Sub man 40 / 43%, Kicker v Sub man
53 / 60%, Wrestler v Sub man 50 / 57%, Boxer v Wrestler 40 / 43%. No fun score: nobody has played it.

## The bouts as I lived them
**Wrestler v Sub man (sub, R1.9).** Thought longest: answering his Triangle (Stack, Defend or nothing); Escape or Defend at
lock 2 of 4; on top in Side, Knee on Belly or Mount. Clicked without thinking: his Pull Guard (I am at Close, only a step back
stops it); every Squeeze as holder (100%); Stand Up from his Guard (Pass picked 0 of 11 offered in five bouts).
**Kicker v Sub man (sub, R1.6).** Leg catch -> Guard -> Kimura -> three Squeezes -> tap. One decision (Escape or Defend) and
with jiu-jitsu 4 both lose.
Dead: Pass v the guard player, the Turtle node, Hold and Hit (0 of 12).

**Chain or sit?** Under a sub man's Guard you SIT: he attacks a hold, you race it. On top after an escape it is a CHAIN, each
place a new hand - that part reads like jiu-jitsu. About a third of ground time is a hold race.

## 1. BALANCE RISK: 6 / 10
Bots stay near even, but a player finds the sub man's line in a minute: Pull Guard at Close every lead, Kimura or Triangle on
the first ground turn, Squeeze every turn. Against jiu-jitsu 3-4 the hold has no working answer. I would break it with that
line, a human Sub man v the Boxer and the Kicker.

## 2. DEPTH
| | map (round 4) | revision 4 (no map), my estimate |
|---|---|---|
| Clinch | 6 (the Arm Drag is a real read) | 5 |
| Ground as a map | 6 | 4 |
| Submissions | 5 | 4.5 |
| Whole MMA fight | 6 | 5 |

What holds the ground at 6: the top man leads a STRIKE with the way hidden behind it ("Ground Punch and 1 more"), so the bottom
man Blocks, and the named counter-way - the map's best idea - comes up about twice a bout. Inside a hold neither man has a
second choice.

## 3. Ways missing, useless, and what each changes
- **Guard top v a guard player:** missing **Break Grips** (1 stamina, ~70: his Triangle / Kimura -20 next turn, Pass +10).
 
- **Holder:** missing **Switch** (Kimura / Triangle / Rear Choke -> Arm Lock, lock kept); the caught man's Defend names arm or
  neck.
- **Under Knee on Belly:** one obvious way (Recover Guard 81%). Add **Push the Knee -> Side** (safe, ~75).
- **Striker bottoms:** Kicker and Boxer have the same thin hand. Kicker **Up Kick** lead (damage, Get Up +20 next turn); Boxer
  **Punch from Below** lead (his Pass -15).
- **Useless:** the Turtle node (unreached, off the screen), Hold and Hit (fold into Switch or cut).

## 4. THE CHANGES THAT TAKE IT TO 10/10 (most important first)
1. **On the ground a led way is always shown; only a strike may hide.** Solves: counter-ways dodged.
2. **Switch in a hold; Defend names arm or neck.** Solves: one obvious click a side in the race.
3. **Pull Guard at Close meets a read:** Sprawl or Knee stops it at 50%, a stopped pull lands under Side. Solves: the sub
   man's free door to his best place.
4. **Break Grips for the Guard top man.** Solves: Pass dead, Stand Up on autopilot.
5. **Style bottoms** (Up Kick, Punch from Below) and **Hand Fight** for a jiu-jitsu 3-4 man in a hold (Escape -15 now, his
   next Squeeze -20). Solves: a caught striker has no decision.
6. **Push the Knee** under Knee on Belly. Solves: one way at 81%.
7. **The map replaces the range strip on the ground:** places as nodes, lit where you are, +1 on places visited, your ways
   blue arrows, his red dashes, this time down as pills, the referee's count beside them; a **"He threatens"** panel with his
   ways and your named counter with odds; each card names its end place on the art. No rung numbers, nothing on the fighters.
8. **GrappleMap's stick figures stay OFF the card face:** at card size the tangled line-bodies do not read and their white
   paper clashes with the painted cards. Use them as the pose source for our repainted card art and as a looping figure on hover.
9. **First five minutes:** the first ground bout stays on Guard / Half / Side; other places appear the first time reached.
   One click repeats the last way used in that place.
10. **Logs and results name the place** ("Side Control", not "r1"), so a replay reads as a chain.

## 5. My 10/10
`ops/research/mmacrit5/B_10.html` -> `B_10.png`: the Sub man under Side Control, his lead; the map strip, the "he threatens"
panel, five ways with end place, odds, cost and his counter (Hold Tight - bank a breath, give the lead - is my proposed fifth).

MMACRIT5-B DONE
