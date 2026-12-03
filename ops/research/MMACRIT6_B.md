# MMACRIT6 - Critic B (design, as a player reads it) - the map of positions, round 5

Read: map page sections 13-14, CUT_GRAPH.md, three bouts (seed 41, map=1; `E:/FightCamp/wt_tmp/MMACRIT6/b_*.txt`), the
fight4 screen (`ops/previews/s596_fight4b/fight4_a_lead.jpg`, `fight4_b_answer.jpg`), the GrappleMap figures. No earlier
critic page opened. No fun score: these rules have no page yet.

## 1. BALANCE RISK: 5 / 10
Round 5's own table puts the submission man at 57.9 / 59.9% (level 1 / 2) and the boxer and the kicker at 42-47%. That gap is
a style edge, not one solved line, but the bouts show where it comes from. **The line I would try first:** Vine answers every
kick with Leg Catch and closes every standing combination with Pull Guard from Long, then Kimura / Triangle on each lead,
and Switch once he is caught. Against Blade, two caught kicks became two Kimuras, each with Vine leading (R1.2, R2.4). Each
caught kick hands him the Guard AND the lead, so the kicker's main weapon feeds the submission man's best place.

## 2. DEPTH (round 5 / my estimate for the map's round 4)
| | round 5 | round 4 |
|---|---|---|
| the clinch | 7 | 7 |
| the ground as a map | 6.5 | 6 |
| submissions | 6 | 5 |
| the whole MMA fight | 6.5 | 6 |

**The ground reads as a chain from the top and as a seat from the bottom.** Anvil's round 2 v Vine is a real chain:
he reads the Pull Guard (to Side), Knee on Belly, Take the Back, Vine turns in to Guard: four places in eight exchanges, each
hand different. The guard player's side is still a seat: Blade v Vine round 1 was Guard, Kimura, four Squeeze / Escape pairs,
Half, Kimura again, four more pairs. Ten exchanges, two real decisions.

**Three bouts, as a player.**
- Wrestler v submission man. Longest thought: Vine's Pull Guard against my read (R2.3); the Arm Drag answer to my clinch
  lead (R1.7-1.8); from Knee on Belly, Take the Back or Mount (R2.5, R2.8). Clicked blind: Squeeze / Escape; Block head
  against a Ground Punch; Frame (R3.2).
- Boxer v wrestler. Longest: Anvil's shot or clinch against Hands' uppercut (R1.2, R1.3); Knee Shield against the Pass
  (R2.3); Frame then Get Up (R2.4-2.5). Blind: the clinch knees; Anvil pulling guard on a boxer (R2.7, a trap the hand should
  not hold for a wrestler); Frame then Reverse then Frame.
- Kicker v submission man. Longest: head kick into a leg-catch threat (R1.1-1.2); Defend the arm against Squeeze (R2.7);
  Stand Up from Half after the escape (R2.9). Blind: Escape three times in a row; Defend against a Kimura lead (it cannot
  weaken a hold); Body Shot from the top.

**Dead or empty clicks:** Defend offered against a hold card (does nothing by rule); the repeated Squeeze / Escape pair; a
top strike that is blocked hands the man underneath the lead (13 lead changes in 30 exchanges in bout one: top control
feels like a coin, not control). Frame is not dead in the code (it makes his next escape or sweep easier), but nothing on
the card says so, so it reads as "pass".

**Three men on the ground?** The wrestler and the submission man play differently: one climbs, one hunts holds and drags.
The kicker and the boxer play the SAME on the ground: get up. Up Kick and Punch from Below exist but the bouts never showed
them; the kicker on top only struck and stood.

**What the answering man sees:** today the log gives `r0` / `r1`, so Half and Guard, Side and Knee on Belly look the same.
The screen must name the place every time.

## 3. Ways missing, useless, and what each changes
- Guard bottom: no **Omoplata** (GrappleMap's most-recorded guard sub, 6 ways). It makes Kimura -> Omoplata -> sweep a chain,
  so a stopped hold leads somewhere instead of opening the guard.
- Guard top: no **Posture Up** (strikes +, Triangle harder, Pass harder). It gives the striker on top a plan that is not
  "stand up".
- Back top: no **Body Triangle** (Turn In -20, costs 1 stamina an exchange). A hold that tightens before the choke.
- Every bottom place: **Frame** shows its pay-off ("your next way out +12") or goes.
- Useless now: Defend against a hold lead (take it off the answer row); Break Grips at 5% of Guard-top tries (it pays only
  against a 6+ guard; show its two effects on the card or merge it into Posture Up).

## 4. THE CHANGES THAT TAKE IT TO 10/10 (most important first)
1. **The hold is a read, not a guess.** The caught man sees the hold's name and the holder's lead (Squeeze / Switch to
   Arm Lock / Hold and Hit). His answers: Escape (to a named place, odds falling with each lock), Defend the arm or the neck
   (now a read), Stack. A hold lasts three exchanges at most. Solves: the four identical pairs, and the arm/neck coin flip
   the owner rejected ("it must reward thinking, not guessing").
2. **The top man keeps the lead when his ground strike is blocked**; the man underneath wins the lead only with a way or a
   named counter that works. Solves: the lead ping-pong that makes top control feel random.
3. **The kicker and the boxer get a ground plan of their own:** a visible three-step road (Knee Shield / Up Kick or Punch from
   Below -> Frame -> Get Up), each step raising the next, shown as a lit path on the map. Solves: two of four men play the
   ground the same.
4. **A caught kick gives the catcher the Guard but NOT the lead**; the kicker leads first from on top. Solves: the kicker's
   weapon feeding the submission man (balance 42% v 58%).
5. **Omoplata and Body Triangle** (section 3). Solves: the guard and the Back as dead ends.
6. **Every way card names its pay-off and where it leads** (Frame +12, Break Grips -20 / +10). Solves: setup cards that read
   as pass.
7. **The hand matches the man:** a wrestler's clinch hand holds no Pull Guard. Solves: a trap card for half the roster.

## 5. The screen (my 10/10, `ops/research/mmacrit6/B_10.png`)
The range strip becomes the map, under the ring: the place you are in, lit yellow; your ways as blue arrows to the place
each leads, with the odds and points ON the arrow; his ways from his role as red dashed arrows; holds as dashed nodes that
fill 1-2-3-TAP; places already visited this time down marked +1. His hand sits in his panel: each of his ways, where it puts
you, its odds, and your counter. Each way card: a destination bar ("-> MOUNT +2"), works %, what a fail does, his counter and
where it lands you. GrappleMap's stick figures belong in the ring scene and on a card's hover (the motion of the way), not as
card art: the card art stays our painted poses, and a figure is too thin to read at card size. Nothing on or beside the fighters.

**First five minutes:** a new player will read Side Control -> Mount on the arrows at once. He will not understand why his
blocked Ground Punch handed the lead away, or why Escape failed three times in a row. Changes 1 and 2 fix the first five minutes.

MMACRIT6-B DONE
