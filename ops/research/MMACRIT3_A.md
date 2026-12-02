# MMACRIT3 - critic A (code-checked): the revised MMA fight (map rev. 3)

Read: the map whole, `fight4m_rules.mjs`, `fight4m_data.mjs`, `fight4m_bots.mjs`, the sim, the measured tables of `docs/FIGHT4MMA3_RESULT.md`.
Runs (E:/FightCamp/wt_tmp/MMACRIT3/): check **ok=162 bad=0**; sim n=15 seeds 41/42 (180 bouts each); my two lines (`break.mjs`); an answer-button count; the sim with the bot's plan bonus off (`bot.plan:0`).

## 1. BALANCE RISK: 7 / 10
No solved line found. My two lines, each the first thing a player tries:
- **pullsub** (Sub man: Jab + Pull Guard every standing lead, Triangle every bottom lead - a failed one scores 1 and keeps his Guard): **45.8%** of 120 (50.0 / 41.7) v the bot's own Sub man **55.4%** on the same seeds. More taps (36 of 120), more judge losses.
- **holdhit** (once in a hold, never Squeeze, Hold and Hit every lead): **48.1%** of 240, all four men; Sub man only 48.3% of 120. No tap is ever won that way.
Why not 8+: (a) the Sub man's game stands on the bot's plan bonus: with `bot.plan:0` the ground falls 36% -> 27-30%, the Sub man's own place v the Wrestler 25-26%, Wrestler v Sub man 76.7% on seed 41. A player will not be bribed +5 to play the plan. (b) Boxer v Kicker came out 63.3 / 60.0 on my seeds (60 bouts each; the 4-seed table says 53.3). Kicker v Boxer is 62/21/16 standing/clinch/ground: a boxing match.

## 2. Scores (DEPTH / PLAY)
| | depth | play |
|---|---|---|
| kicks | 6 | 6.5 |
| clinch | 4 | 4 |
| ground + holds | 6.5 | 6 |
| whole | 6 | 6 |
| SPEED (a beat) | - | 4 |
| FIRST FIVE MINUTES | - | 4 |

## 3. Map v code (what the code does differently)
1. **Standing answer row: mean 14.1 buttons, max 17** (91% of beats over 9). Map s5 says 5-9: Trade is one button per punch.
2. **Knee the Shot (answer) is dead**: offered 4 and 9 times in 360 bouts, picked once - only against a bare shown Takedown, so there is nothing to read. Its "wrong read" clause can never fire. A landed one scores **3 judge points** (not in the map).
3. **A failed Reverse never opens a scramble** (Reverse needs a Frame; framed failures open none, `scrFramed 0`). Scramble = failed Pass or unframed Get Up only.
4. **A hold freezes the ground**: no control points, no top cost, no referee count, the holder keeps the lead until escape, loosen, tap or the bell. Not in the map.
5. **Hold and Hit is the holder's main card** (65-70% of hold leads), not "the punish for a failed Stack"; holds 1.2-1.3 a bout, taps 0.07-0.09 (about 1 hold in 15).
6. **The clinch is two exchanges** (`clinchMax 2`: mean 1.88, longest 2; 1.5 referee breaks a bout). Sections 2 and 7 still describe 4, +1 tie start and Step Out.
7. **Down means down**: ground runs 5.4-5.9 exchanges, longest 9; Get Ups 0.04-0.08 and referee stand-ups 0.03-0.07 a bout. Stand Up is cut, so a striker on top of a guard player cannot choose to stand.
8. Sections 1-4 still carry old numbers (Get Up 45, Mount 2 pts, Defend v Squeeze 28, Escape 35, Low Kick cost 2). Only the revision notes are current.

## 4. Options per place
- **Standing** - weak: Body Kick (4.0% of offered), Teep (3.6-4.9%), Takedown lead (4.4-4.8%), Block low (4.7%). Missing: nothing; it has too many.
- **Clinch** - too short for Pummel (7-8%) or Body Lock (0.15 a bout) to matter. Missing: a reason to stay.
- **Ground** - top: Ground Punch 70%, Pass 36-38%, Arm Lock 4-5%. Bottom: Frame and Triangle 40% each. Missing: the top man's Stand Up (from Guard).
- **Hold** - Squeeze v Hold and Hit is not a choice while Hold and Hit costs nothing. Stack is used (13-17%).

## 5. To reach 10/10 (most important first)
1. **One Trade button** (his best punch picked, the rest on hover) and the "five + more" row. Solves 14 buttons a beat; speed 4 -> 7.
2. **The hold slips one lock each beat it is not squeezed** (Hold and Hit keeps nothing). Solves the frozen hold and makes the race the thing you watch. Loop cap: `failLoosen` stays; trial one rep, then taps must stay 15-25% of stoppages.
3. **Balance with `bot.plan:0` as the control arm.** Tune the Sub man until he reaches his place at 40%+ without the bonus: Triangle from Guard +5, or a failed Pass gives him the lead. Solves a style that exists only because the bot is paid to play it.
4. **Clinch back to 3 exchanges; the man who wins the entry starts +1 tie; Body Lock needs 2.** Solves a place with one decision in it. Loop cap: the referee break.
5. **Stand Up for the top man from Guard only, giving up the lead.** Solves the striker stuck in a guard and the sticky ground (Get Ups 0.04-0.08).
6. **Body Kick +10 hit against Block high** (raised hands open the ribs). Gives Body Kick and Block low a job against a hidden KICK.
7. **Knee the Shot also against hidden cards at Close/Mid**, or cut the answer and keep the window. Solves a dead button.
8. **Rewrite sections 1-7 as one current page.** Solves nine places where the map and the code disagree.
9. **Re-measure on 4 seeds, both bots, my two lines added** (`break.mjs`), Boxer v Kicker per seed.

## 6. My 10/10
`ops/research/mmacrit3/A_10.png`: a Triangle at lock 2 - place strip, lock blocks with TAP pulsing, the slip warning, one stamina race with the squeeze cost striped, three cards with three numbers each, his answers with odds. Nothing on the fighters.

MMACRIT3-A DONE
