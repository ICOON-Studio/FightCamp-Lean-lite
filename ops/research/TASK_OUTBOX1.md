# TASK OUTBOX1 - what a real out-boxer has against pressure, with numbers (S584 research)

Kind: research. Model: whatever the seat runs. Discipline: boxing. You have no shell: this is real-world research, no code.
Search the web; give a source (a link or a named book / study / CompuBox page) for every number. Say "no source found"
rather than guessing a number.

## Why we ask
Puncher's Chance is a boxing card game. Three styles fight on a straight line of 7 tiles (1 tile apart = Close, 2 = Mid,
3 = Long): an OUT-FIGHTER (long reach, jabs and crosses, slips, one "Circle Out" card), a PRESSURE FIGHTER (hooks,
uppercut, overhand, walks in behind a high guard) and a COUNTER-PUNCHER. Measured on our stronger test bot (S584, 80
bouts a pairing): the out-fighter wins 31% against the pressure fighter and 30-39% against the counter-puncher, while
pressure v counter is even. In those bouts 62-66% of the out-fighter's punches hit a guard, the men stand at Close after
43% of the exchanges, and the out-fighter is on the ropes about 3 times a bout with only a step back to answer.
We do not want to hand him a number (more damage, more health): we want the RULES real boxing gives him.

## Questions (answer each under its own heading)
1. THE TOOLS. What does a real out-boxer do to keep a pressure fighter off him? For each tool (the jab as a stop, the
   step back and the pivot / turning him, lateral movement, the check hook, tying up at close range, the shove / frame,
   body jabs, anything else): what it does in the ring, when it fails, and one famous fight where it decided things
   (name the fight and what happened).
2. THE HIGH GUARD WALK-IN. A pressure fighter walks in behind a high guard. What can he NOT do while his hands are up
   (see, punch, guard the body)? When he starts punching, what opens? How do out-boxers punish it (around the guard,
   the body, the uppercut through the middle, the timing as his hands leave his face)?
3. THE ROPES. What does an out-boxer do with his back on the ropes (pivot, turn him, clinch, roll)? How often does a
   skilled boxer get off the ropes without taking a clean shot? Any numbers on punches landed on a man on the ropes v
   in the middle of the ring?
4. NUMBERS. CompuBox (or any study) on boxer v pressure-fighter fights: jabs thrown and landed a round by each, power
   punches landed %, where available by round third. Two or three well-documented fights of each result (the boxer
   wins / the pressure fighter wins), e.g. Mayweather v Hatton, Ali v Frazier I and III, Leonard v Duran I and II, Whitaker
   v Chavez, Lomachenko v Lopez, Usyk v any pressure fighter - pick the ones with real numbers.
5. THE REFEREE AND THE JUDGES. Which rules of real boxing help the man who moves (clean punching over aggression,
   "effective aggression", the break from a clinch, warnings for holding) and which help the man who presses?
6. THE THREE-WAY. Trainers say "the swarmer beats the boxer, the boxer beats the slugger, the slugger beats the
   swarmer". Is there any evidence (a study, a data set of styles and results) for or against it? Where does a
   counter-puncher sit: who does he beat and who beats him?
7. YOUR PICK. From all of it: the THREE real-boxing rules you would give a card game so that an out-fighter wins about
   45-50% against pressure without being handed raw numbers - each as one sentence a player can read on a card, with the
   real fight that shows it.

## Prior research
`python ops/Tools/prior_research.py out-boxer swarmer footwork pivot ring cutting` (S584): nothing on this question.
Related: ops/research/FIGHT_PLANS_RESEARCH.md (scoring systems, positional duels), J27_FREQUENCIES_AND_THROW_DEFENCE.md
(Thomson and Lamb 2016, amateur punch shares: jab 35%, lead hook 27%, cross 21%, rear hook 13%, uppercuts 7%),
ops/research/S583_DIGEST.md (no stat change moves a style on the stronger bot: the fix has to be a rule).

## What would a human do?
A designer would watch three boxer-v-pressure fights with the sound off, write down what the boxer does each time the
other man gets close, and only then write a rule.

## Prefab check
No code or asset is taken: published fight statistics and trainers' teaching, restated in our words with sources.

## Feedback loops
None: research only; nothing is built from it before its rule is measured as a switch on both bots.

## Contract
OWNS: (none in the repo - the answer is the seat's reply, saved by the seat queue under ops/research)
RED_TEST: (none - research)
REGRESSION: (none - no code changes)
VISUAL: no
