# MMACRIT4 - Critic A (code-checked): the map of positions

Read section 13, CUT_GRAPH.md and the map, rules and bots files whole. Ran check 192/0 and mapcheck 74/0 (no change); the sim
n=15 on seeds 41 and 42 with the map, and seed 41 without it; two lines of my own, 120 bouts each (`E:/FightCamp/wt_tmp/MMACRIT4/`).
Balance and depth only.

## 1. Balance risk: 7 / 10 (no solved line)
| my line (v the bot) | map s41 | map s42 | rev. 4 |
|---|---|---|---|
| CLIMBER: on top always Mount > Back > Pass + a strike | 47.5 | 57.9 | 48.8 |
| FRAME-OUT: underneath Frame, then the first exit; Escape every hold | 46.7 | 39.6 | 43.3 |

Neither breaks it (120 bouts = +-9 points). The map HELPED balance: Wrestler v Sub man 71.7 -> 61.7 / 48.3. Still wrong, not
the map's doing: Boxer v Kicker 70 / 60. Next line to try: pull guard and Triangle every lead - Triangle is 97% of all holds.

## 2. Depth
| | map | rev. 4 |
|---|---|---|
| clinch | 6 | 6 |
| the ground | 6 | 5 |
| submissions | 4 | 5 |
| the whole MMA fight | 6 | 6 |

The ground has a reason to climb, but it is two places you sit in: Guard 51-55%, Side 29-32% of ground exchanges; Half 9-11,
Mount 4-6, Back 1-2, Turtle 0.1-0.3. A ground run wins 0.8-0.9 ways; 40-45% win none. Submissions got worse: taps 0.11 ->
0.05 a bout, 32% -> 21-24% of stoppages, Arm Lock holds 11 -> 1-6.

## 3. What the code does that the page does not say
1. **The hold race changed**: `MAP_TUNE.escHold0` 76 (rev. 4: 60). Escapes 46% -> 60-66% of tries; the taps halved.
2. **A Frame crit drops the place a rung** (old Frame code): Mount or Back -> Side, Turtle -> Guard. The page says it stays.
3. **Hold endings land by old rungs**: escaping a Rear Choke puts you in Guard under the choker; a failed Rear Choke drops him
   to Side, a failed Front Choke to Guard. Not in the ways table, and they skip `G.visit`, so the +1 price misses them.
4. **The strike after a way is counted by the place you start in** and must be legal in both: Take the Back + Elbow from
   Mount is a legal plan, the Elbow is dropped at the Back.
5. **Reverse no longer needs a won Frame** on the map (`canPlay` returns first).
6. **Frame gives +35 to every map escape** and -35 to his Defend: Frame then Turtle Up from Side is 95%. Not in CUT_GRAPH.
7. Recover Guard, Bridge, Turn In, Sit to Guard, and Get Up from Side / Back / Turtle use the better of wrestling and
   jiu-jitsu for both men.
8. Only a failed Pass, Get Up, Reverse or Stand Up opens a scramble; its hold works 91%, a third of all holds.
9. The MAP lines count Squeeze as a "way" in Guard, Half, Side and Mount.

## 4. Dead, weak, one-way
| place | problem | fix (risk) |
|---|---|---|
| Turtle | 0.1-0.3%; Front Choke never offered, Sit to Guard twice | a sprawled shot ends in Turtle; Front Choke replaces the Guillotine (re-measure the Wrestler) |
| Back | 1-2%; Turn In works 0-8% | Turn In 48 -> 56 (fewer Rear Chokes) |
| Side, top | Mount 94-97% of tries; Arm Lock 1-4% | Arm Lock +8, Mount costs 3 (less climbing) |
| Guard, bottom | Triangle picked 80-83% of offers | a second hold, Arm Bar, jiu-jitsu 6+ |
| Guard, top | Stand Up 39-45% of top tries | Stand Up 2 stamina (strikers stay down more) |
| Half, bottom | Get Up never picked | drop it |

Simpler rule for most: **let the answer be a way.** Today Mount is answered by Defend; give the man underneath his counter-way
(Knee In -> Half), shown with where it leads. That is GrappleMap's "interact".

## 5. To reach 10/10 (most important first)
1. **Answers are ways**: each way has a counter-way for the other man (Mount <- Knee In -> Half; Recover Guard <- Crossface,
   stays Side; Triangle <- Stack -> Side). The ground stops being a list of Defends.
2. **Every ending lands on the map**: hold escapes, failed holds and Frame crits get rows with their place and go through
   `enter()`.
3. **Hold race**: Escape base 76 -> 64 on the map, and a second guard hold, so taps return to ~0.1 a bout.
4. **Reach Turtle and the Back**: the sprawled shot -> Turtle; Turn In and Take the Back re-numbered.
5. **The card shows the map**: where a way goes, its crit place, the +1 price, the strike it allows; his ways beside yours.
6. **Stand Up costs 2.**
7. **Fix Boxer v Kicker** first: it moves the style table more than any way.
8. Measure at n >= 30; 15-bout seeds swing 10 points.

## 6. My 10/10
`ops/research/mmacrit4/A_10.html` + `A_10.png`: the ground in Side Control - the map with this run's chain, your ways showing
where each leads, his ways and counter-ways, the referee's clock.

MMACRIT4-A DONE
