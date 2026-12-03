# MMACRIT6 - Critic B (design, as a player reads it) - the map of positions, round 5

Three bouts read (seed 41, map=1). No fun score.

## 1. BALANCE RISK: 5 / 10
Submission man 57.9 / 59.9% (level 1 / 2), boxer and kicker 42-47%: a style edge, not one solved line. **The line I would try:** Vine answers every
kick with Leg Catch and closes every standing combination with Pull Guard from Long, then Kimura / Triangle on each lead,
and Switch once he is caught. Against Blade two caught kicks became two Kimuras with Vine leading: the kicker's weapon feeds the submission man's best place.

## 2. DEPTH (round 5 / my estimate for the map's round 4)
| | round 5 | round 4 |
|---|---|---|
| the clinch | 7 | 7 |
| the ground as a map | 6.5 | 6 |
| submissions | 6 | 5 |
| the whole MMA fight | 6.5 | 6 |

**A chain from the top, a seat from the bottom.** Anvil v Vine round 2: Pull Guard read (Side), Knee on Belly, Take the Back,
Turn In to Guard - four places in eight exchanges. Blade v Vine round 1: Guard, Kimura, Squeeze / Escape x3, Half, Kimura,
Squeeze / Escape x3 - ten exchanges, two real decisions.

**Three bouts, as a player** (thought longest / clicked blind):
- Wrestler v submission man: his Pull Guard against my read, the Arm Drag against my clinch lead, Back or Mount from Knee on
  Belly / Squeeze-Escape, Block against a Ground Punch, Frame.
- Boxer v wrestler: shot or clinch against the uppercut, Knee Shield against the Pass, Frame then Get Up / clinch knees, a
  wrestler pulling guard on a boxer (a trap card), Frame-Reverse-Frame.
- Kicker v submission man: head kick into the leg-catch threat, Defend the arm, Stand Up after the escape / Escape x3,
  Defend against a Kimura lead, Body Shot from the top.

**Dead clicks:** Defend against a hold card (does nothing by rule); repeated Squeeze / Escape; a blocked top strike hands
the bottom man the lead (13 lead changes in 30 exchanges: top control feels like a coin). Frame works in the code (next
escape easier) but the card does not say so: it reads as "pass".

**Three men?** Wrestler climbs, submission man hunts and drags; the kicker and the boxer play the SAME on the ground: get up.
Up Kick never appeared; the kicker on top only struck and stood.

**The answering man:** the log says `r0` / `r1` (Half = Guard, Knee on Belly = Side). The screen must name the place.

## 3. Ways missing, useless, and what each changes
- Guard bottom: **Omoplata** (GrappleMap: 6 ways). Kimura -> Omoplata -> sweep: a stopped hold leads somewhere.
- Guard top: **Posture Up** (strikes +, Triangle harder, Pass harder): a striker's top plan that is not "stand up".
- Back top: **Body Triangle** (Turn In -20, 1 stamina an exchange): tightens before the choke.
- Every bottom place: **Frame** shows its pay-off ("your next way out +12") or goes.
- Useless: Defend against a hold lead (remove); Break Grips, 5% of tries (merge into Posture Up).

## 4. THE CHANGES THAT TAKE IT TO 10/10 (most important first)
1. **The hold is a read, not a guess.** The caught man sees the hold's name and the holder's lead (Squeeze / Switch to
   Arm Lock / Hold and Hit); he answers Escape (to a named place), Defend arm / neck (now a read) or Stack. Three exchanges
   at most. Solves: identical pairs and the arm/neck coin flip ("reward thinking, not guessing").
2. **The top man keeps the lead when his ground strike is blocked**; the man underneath wins the lead only with a way or a
   named counter that works. Solves: the lead ping-pong.
3. **Kicker and boxer get their own road up:** Up Kick / Punch from Below -> Frame -> Get Up, each step raising the next,
   lit on the map. Solves: two of four men play the ground the same.
4. **A caught kick gives the catcher the Guard but NOT the lead**; the kicker leads first from on top. Solves: the kicker's
   weapon feeding the submission man (42% v 58%).
5. **Omoplata and Body Triangle** (section 3). Solves: the guard and the Back as dead ends.
6. **Every card names its pay-off and destination** (Frame: next way +12). Solves: setup cards that read as pass.
7. **No Pull Guard in a wrestler's hand.** Solves: a trap card.

## 5. The screen (my 10/10, `ops/research/mmacrit6/B_10.png`)
The range strip becomes the map under the ring: your place lit; your ways as blue arrows with odds and points on them; his
as red dashed arrows; holds as dashed nodes filling 1-2-3-TAP; visited places +1. His panel lists his ways, where each puts
you, and your counter. Each card: "-> MOUNT +2", works %, what a fail does, his counter. GrappleMap's stick figures belong
in the ring scene and on a card's hover, not as card art (too thin at card size; art stays our painted poses).

**First five minutes:** he reads Side -> Mount on the arrows at once, but not why a blocked Ground Punch lost the lead or
why Escape failed three times. Changes 1 and 2 fix that.

MMACRIT6-B DONE
