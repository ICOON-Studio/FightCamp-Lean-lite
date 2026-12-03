# MMACRIT4 - Critic B (design, as a player reads it) - the map of positions

Fresh critic, S596. Lived three bouts (seed 41, map=1) and one n=15 run, all in E:/FightCamp/wt_tmp/MMACRIT4 (`b_*.txt`).
Balance and depth only - nobody has played this.

## 1. BALANCE RISK: 5 / 10
Line to break it: **pull guard, then Triangle every lead** (bot: Triangle picked on 80% of Guard-bottom hands; 165 of 170 holds
were Triangles). Wrestler's line: **take him down, sit in Side, Elbow / Body Shot** (Side top tried Arm Lock 1.3%, Take the Back
0%; Mount reached in 4% of ground exchanges). Wrestler v Sub man 61.7%, Kicker 42.2% overall (n=15, loose).

## 2. DEPTH (with the map / revision 4)
| part | map | rev. 4 |
|---|---|---|
| clinch | 5 | 5 |
| ground as a map | 5 | 4 |
| submissions | 4 | 4 |
| whole MMA fight | 5.5 | 5 |

**The ground is a place you sit in, not a chain.** Guard + Guard-hold + Side = 84% of ground exchanges; Mount 4%, Back 2%,
Turtle 0.1%. 45% of ground runs win no way; the mean chain is 2.2 steps counting the way down. Side bottom picks Recover Guard
78%: Guard and Side ping-pong (*Recover Guard - stopped - Elbow - blocked - Recover Guard*).

**The answer is a lookup, not a read.** Shown a way: Defend. Shown a strike: block its line. Of ~40 ground answers in three
bouts I would have thought about two.

### The three bouts
- **Wrestler v Sub man** (Anvil, judges). Thought longest: Escape or Defend at Triangle lock 1; Stand Up from a jiu-jitsu man's
  Guard (it opened his scramble hold); Pummel v Frame Off. Clicked blind: Defend v every Triangle / Recover Guard, Block body v
  Body Shot, Squeeze. Dead: Frame, Half Guard bottom.
- **Boxer v Wrestler** (Hands, KO). Longest: Shoot under the Uppercut while hurt (real drama); Mount or strike from Side; Stand Up
  or Pass. Blind: Recover Guard three times running, none v Pass. Odd: the wrestler, ahead, PULLED GUARD on the boxer. Nearest
  to a chain (Side - Guard - Half - Side).
- **Kicker v Sub man** (Blade, judges). Longest: Leg catch v the Head Kick (a guess with a price - good); Escape at lock 2;
  Stand Up v a guard player. Blind: all of Side Control. Escaping a Triangle lands you on top in Side - a fine reward the screen
  must show. The referee stand-up came from five Recover-Guard-v-Elbow beats.

**Three men to face?** Standing, yes. On the ground, no: every top man Elbows in Side, every bottom man Recovers Guard; only
the sub man's Triangle differs, and that is one card.

## 3. Missing and useless ways
- **Side top:** missing Knee on Belly (strikes, opens Mount) and a pin choice. Useless now: Take the Back, Arm Lock.
- **Every bottom place:** missing way-specific answers; Defend covers all.
- **Guard / Half / Side bottom:** missing a second submission (Kimura); the Triangle is the only threat.
- **Back bottom:** Turn In works 7.7% - a room with no door.
- **Turtle:** 0.1% - reach it from a stuffed shot, or cut it.
- **Frame:** a turn with no visible gain; fold it into the next way's odds.

## 4. CHANGES TO REACH 10/10 (most important first)
1. **One named counter per way** (Pass - Knee shield; Mount - Bridge; Arm Lock - Hide the arm; Rear Choke - Hand fight; Recover
   Guard - Crossface). Ground answers: Block high / Block low / its counter / Trade / none. Solves the lookup.
2. **Side must push you on:** a repeated strike in one place -10 hit; Mount / Knee on Belly carry the bonus. Solves the
   toprider line and Mount at 4%.
3. **A second submission per bottom place** (Kimura, 34-40%). Solves the one-card sub game and Recover Guard spam.
4. **Pin as a card** (Heavy Pressure: his next way -12, drains 2; three pins = Mount +15) instead of free control points.
5. **Turtle reachable** for every wrestler (stuffed shot, Side bottom), or cut.
6. **The screen shows the road:** the ground map, the chain as pills, no rung numbers ("r1") anywhere.
7. **Bot:** a wrestler never pulls guard on a striker; Squeeze, not Hold and Hit, at lock 3.

## 5. How it should look (`ops/research/mmacrit4/B_10.png`)
Keep today's frame (score, side bars, last exchange as beats, hand along the bottom). On the ground the range strip becomes
**the ground map**: place lit, my ways blue with odds, his ways red dashed, visited places marked +1, a hold's 1-2-3-TAP on its
node. The opponent panel adds **"if he takes the lead, his ways from here"**. Each way card names where it leads, its points,
its counter's price and what follows. GrappleMap's stick figures do NOT belong on the card face (thin lines read as noise beside
the painted cards); use them as pose sources for painted art and as a hover preview.

## Speed / first five minutes
Speed 6/10: five buttons a ground beat is fine; six near-identical beats a ground run are slow. First five minutes 4/10: six
places, 35 ways, no picture of where a way leads. To 10: the map strip, a first ground bout with Guard / Side / Mount only, the
counter named on every shown way.

MMACRIT4-B DONE
