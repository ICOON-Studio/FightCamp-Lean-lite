# MMACRIT5 - Critic A (code-checked): the map after GRAPPLEMAP4

Ran (E:/FightCamp/wt_tmp/MMACRIT5): check ok=192 bad=0,
mapcheck ok=105 bad=0; sim n=15 map=1 seeds 41 and 42, revision 4 seed 41; two lines of my own, 120 bouts each v the level-1 bot.

## 1. BALANCE RISK: 7 / 10 - no solved line, one style ahead
- **My lines lose.** "Climb and pound" (Pass, Mount by the shortest road, then Elbow + Ground Punch from Mount every lead; every shown
  way countered) **47.5%**. "Shell and reflex" (underneath always Recover Guard / Triangle, always the counter, the Arm Drag, Escape)
  **45.4%** (Vine 30%).
- **The skew:** Vine 55.0% / 58.9% (seeds 41 / 42), Blade 47.2% / 41.1%, Hands v Vine 41.7% / 30.0%. Revision 4: Vine 46.1%, Anvil v Vine
  71.7%. The map fixed Anvil v Vine (46.7 / 50.0) and overshot: the Triangle from Guard (picked 48% when offered, works 60%, 88 of 187
  holds) plus Guard being where the ground lives.
- **Next line:** Hands stepping back from every Pull Guard, Stand Up / Get Up on every ground lead.

## 2. DEPTH (map / revision 4)
| | map | rev 4 |
|---|---|---|
| clinch | 5 | 5 |
| ground as a map | 6.5 | 5 |
| submissions | 6 | 5 |
| whole MMA fight | 6.5 | 6 |
A real gain, under 7 because: (a) **a place you sit in**: Guard +
Guard-in-a-hold = 47-49% of ground time, 0.95-0.98 ways won a ground run, 33-41% of runs win none, 3+ ways in 6% (24 of 386);
(b) **counters are a reflex**: Crossface 84-87% picked, Shrimp Out 90-92%, Knee In 82-87%, Post 82-96%; Defend v a hidden way 3.5%;
(c) the clinch gained only the Arm Drag; Pummel is picked 2.4-2.8% of offers.

## 3. The page v the code
1. **Stand Up from Guard "25 harder"**: code **-15** (+1 stamina).
2. CUT_GRAPH s4 stale: Mount from Half **-8** (page -14), Stand Up from Half **-8** (-15), Arm Lock from Mount **+10** (flat), Take the
   Back from Mount **-4** (flat), Get Up from Side still "wrestling 6+, -20".
3. **"A way that works may be followed by a strike from the new place"**: the strike must also be legal in the OLD place (`planLegal`
   runs before the move) and counts against the old place's limit. Pass -> Elbow and Mount -> two strikes are impossible.
4. **"A way that fails on its own dice keeps the lead"**: only ways that move you. A failed Get Up, Stand Up, Frame or hold gives it away.
5. **Arm Drag miss "+10 to his card"**: grapple cards only; v a Knee led while holding a tie the miss gives nothing.
6. Dead code still wired: six Turtle ways, `mapCwFrame`, `mapTbHalf`, `mapKobRev`, `mapFailTurtle`.
7. "2+ ways everywhere": Frame is withheld while framed, so under the Back the submission man can hold one way (Turn In).

## 4. Dead and weak ways (seeds 41 + 42)
- **Get Up from the Back** (0 of 2 work), **from Knee on Belly** (never picked), **from Half** (1%): keep Get Up from Guard and Side only.
- **Take the Back from Side** 1% (jiu-jitsu 6+ on top = Vine only): drop it; the Back comes from Mount, Knee on Belly, a failed Get Up.
- **Arm Triangle** 1 hold in 360 bouts, **Arm Lock from Side** 2.6%, **from Half** 5.7%: a failed one drops you a place, so nobody tries.
  One top hold per place (Mount: Arm Lock, Back: Rear Choke) with a real reward.
- **Recover Guard from Half** works 22%: the commonest bottom way fails 4 in 5 - a stamina tax. Raise to ~40%.
- **Knee on Belly** (3% of ground time, all three top ways 18-38%): make it the striking place (+1 strike) or cut it.
Risk: a cut can leave a one-card place; rerun mapcheck after each.

## 5. To reach 10/10 (most important first)
1. **Break the Guard sink**: a won Pass also gives a free strike; 2 quiet exchanges in Guard with no way tried by the bottom man give the
   top man a control point. Target: Guard under 35% of ground time, 3+ way runs over 15%.
2. **Counters cost what they stop**: cost 1 + stop chance / 30 (a 70% stop costs 3); a failed counter gives the way +15 and a crit.
   Target: no counter over 75% picked.
3. **Vine back to 50%**: Triangle 51 -> 46; a won Stack lands in Side with a free Ground Punch. Bar: Hands v Vine 40-60% over 4 seeds.
4. **One source for the numbers**: generate the CUT_GRAPH table from `WAYS`, and fix items 3-5 of section 3 in code or words.
5. **Cut the dead ways** (section 4) and the Turtle code.
6. **A map for the clinch**: Even / Underhook / Double unders each with three named ways and counters; Pummel stops being a 2% card.
7. **Three outcomes on every way card** (works / his named counter and where it lands / misses, with who leads) (the code knows them).

## 6. My 10/10 picture
`ops/research/mmacrit5/A_10.png`: Side Control. The map from less to more control, visited places +1, my ways as blue arrows (odds,
points), his as red dashed arrows labelled with my counter, the chain as pills. Each card shows all three outcomes.

MMACRIT5-A DONE
