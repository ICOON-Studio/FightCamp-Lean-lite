# MMACRIT6 - critic A (code-checked): the map, round 5

I read map sections 13-14, CUT_GRAPH.md, and the map, rules, bots and data code. I ran:
- the checks: 192/0 and 133/0;
- the sim at n=15, `map=1`, seeds 41 and 42, and seed 41 with `r4=1` (round 4);
- two fixed lines and two probes (`E:/FightCamp/wt_tmp/MMACRIT6/a_break.mjs`, `a_grips.mjs`).

No fun score.

## 1. BALANCE RISK: 5 / 10
No single line solves the map. My two lines each played 144 bouts against the level-1 bot:
- **Climber** (always take the next place up and strike): wins 42.0%.
- **Puller** (Pull Guard, then a Triangle every lead): wins 41.0%.

The risk is in the pairings:
- **Vine (the submission man) wins 62.2% and 59.4%.**
- **Hands v Vine is 23-27%.** Round 4 gave 41.7% on the same seed, so round 5 made the striker's ground game worse.

The line I would break it with: Vine pulls guard, then leads a Triangle every time.
- A failed Triangle still scores him 1 point (`botTry`).
- Every Pass the striker tries that does not work opens a scramble. The scramble's hold lands nearly every time: 0.33 of 0.33 tries a bout, and 0.49 of 0.53 in the climber run.

## 2. DEPTH (round 5 / round 4)
| | round 5 | round 4 |
|---|---|---|
| Clinch | 6 | 6 |
| Ground as a map | 6 | 5.5 |
| Submissions | 6 | 5 |
| The whole fight | 6 | 5.5 |

What improved:
- Counters are now a choice: picked 9-80% of offers (round 4: 40-100%).
- Defend is picked 13% (round 4: 3.5%).
- Arm or neck, plus the Switch, is a real guess.

What did not change:
- **Ways won in one ground run: 0.95, the same as round 4.** 37% of runs win none.
- **The Guard holds 39-44% of ground time.**
- **Escape takes 71% of hold answers.** It ignores arm or neck, so the new read gets skipped.

## 3. Where the code and the page differ
1. **Break Grips' "his Triangle / Kimura -20" can never apply.**
   - A won Break Grips keeps the gripper's lead. The effect ends after the next exchange, which is the gripper's lead too.
   - Probe: in 200 of 200 won grips, the top man led next.
   - Only "Pass +10" is real.
2. **Break Grips plays at 50%, not 70.** The card compares each man's best skill (Hands 4 v Vine 8), and Hand Fight stops it 73%.
3. **A failed counter turns every success into a crit, Frame included.** The page says this only for ways that move. A failed Flatten lets Frame move him a whole place (Mount -> Half). Seed 42: Flatten stopped 4%, and Frame from under the Back worked 95%.
4. **Defend's -15 hits every shown way that is not a hold,** and only the hold-answer Stack throws the free punch.
5. **Punch from Below's "Pass -15" seldom fires:** a landed one keeps the boxer's lead (14 Pass leads in 96 bouts).
6. **Not on the page:**
   - `botTry`: every failed Triangle, Kimura or Reverse from underneath scores 1. That is worth more than the new quiet-guard point (0.08-0.18 a bout).
   - On the map, "Reverse only after a won Frame" is skipped.
7. **The scramble after a failed Pass gives the man underneath +30:** Vine v Hands is 95%.

## 4. Dead or one-way parts
- **Knee on Belly, top:** the Arm Lock works 0%; Take the Back is 65-72% of tries and works 19-25%. Fix: Arm Lock +10, Take the Back -4 off. Risk: it becomes the only climb, so cut Mount's 2 points after Knee on Belly.
- **Mount, top:** Take the Back is 71% of tries. Fix: bring back the Arm Triangle as a neck hold, so the arm/neck read exists on top too.
- **Side Control, top:** Knee on Belly is 70%, the Arm Lock 1-3%. Fix: allow the Arm Lock only after a strike landed this exchange.
- **Mount, bottom:** Recover Guard 6%, works 0%: cut it.
- **Dead counters:** Post (0 of 2), Base Out and Drive the Knee (stop 0%). Run each on its own skill.

## 5. THE CHANGES THAT TAKE IT TO 10/10 (most important first)
1. **Cap the scramble and drop `botTry`.**
   - The scramble hold becomes base + 5 x skill gap, at most 60, with no +30.
   - A failed hold try scores only when it moved him.
   - This fixes Hands v Vine at 23-27%.
2. **Make round-5 effects last until the other man's next lead.** Show each as a chip on the screen. This brings Break Grips' -20 back to life.
3. **Only a way that moves crits after a failed counter.**
4. **Escape must read the hold.**
   - Escape arm / Escape neck; the wrong one is -15.
   - The right Defend takes one lock off.
5. **A grips race inside the Guard (0-3, shown):**
   - His Frame and hold tries add grips; each grip gives his holds +5.
   - Break Grips and a new **Posture Up** (72%, his holds -15) take grips off.
   - This gives the Guard a decision every exchange, and gives the striker a way to stay on top without passing.
6. **Pay for chains.** A second way won in one ground run gives +10 to the next.
   - Target: 1.5 ways won a run.
   - Target: runs with no way won under 25%.
7. **Fix the dead ways in section 4.**
8. **Rewrite section 14 to match the code:** Break Grips 50, the scope of Defend -15, the Stack punch, `botTry`.

## 6. My 10/10 picture
`ops/research/mmacrit6/A_10.png`: Hands on top in Vine's Guard, with round-5 numbers. The map is on the left, his ways and the grips meter on the right, my hand of ways at the bottom. Nothing is drawn near the fighters.

MMACRIT6-A DONE
