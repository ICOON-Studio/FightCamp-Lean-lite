# The real-time fight - rules matched to how MMO fights are built (S599, design draft 1)

Owner S599: "i am thinking of using in real time with stamina and cooldownsd and the actions for the player to manage during the
fight ... like project azoth does the skills or war craft because we will have a lot of moves , design the interface like this
and we need to decide how movement will be done"; then "i want rules that blend with this idea like moving back with guard up
consumes stamina or stamina does not regen or things like that see how these game sbuild these mechanics and match them for our
fight i want the icnos to be clear no art from ludo we use our style everywhere".
Status: a DESIGN DRAFT. Nothing is built, no critic has scored it, no number here is measured. Drawing: docs/mockups/s599/.
Not yet decided by him: whether this replaces the card fight or is tried beside it (asked; until he says, it is tried beside).

## 1. How those games build it (the patterns, and where each is from)
Sources: web pages read this session (UESP Block / Roll Dodge and ZOS forum notes for Elder Scrolls Online; Engadget's rogue
energy columns and warcraft.wiki.gg for World of Warcraft; Game8 / Gamepressure for New World) and, where marked (memory), my own
knowledge of the games - not re-checked. Nothing was taken from any game's files.
| # | Pattern | Where | What it does to the player |
|---|---|---|---|
| 1 | One pool that refills fast and every action spends | WoW energy (about 10 a second of 100); stamina in New World and ESO | You are never out for long, but you cannot do everything at once: the choice is what to spend the next 3 seconds on |
| 2 | A short wait after EVERY action (the global wait), plus a long wait on each strong skill | WoW (about 1 to 1.5 s); New World skills 10-25 s (memory) | One action at a time; the strong moves are events, the cheap ones are the filler |
| 3 | Builders and finishers | WoW rogue: cheap hits build up to 5 points, a finisher spends them | A reason to throw the cheap move, and a moment to wait for |
| 4 | Holding block stops the pool refilling; each blocked hit takes from the pool; at empty the guard breaks | ESO ("blocking shut off stamina" regeneration); New World block (memory) | Turtling runs out; the attacker can break a guard by working it |
| 5 | The dodge costs a big piece, and dodging again soon costs more | ESO roll-dodge fatigue; New World dodge costs stamina | The escape is real but cannot be spammed |
| 6 | Hits that slow the other man's refill | New World "Exhaust": 20% slower stamina refill for 5 s | Body work as an investment |
| 7 | The enemy's strong move shows a wind-up bar | every MMO cast bar | Something visible to react to, with several right answers |
| 8 | Standing still out of the exchange refills faster | most of them | Stepping out to breathe is a real choice |

## 2. Our fight, built from those patterns (boxing only)
Numbers are first guesses for a probe, in the card fight's own units where they exist.

**Stamina (pattern 1, 8).** 100. Refill a second: 8 standing in guard out of reach, 5 standing in reach, 3 while stepping, 0 while a
block is held, 0 for 1 s after any punch. YOUR RULE: stepping back with the block held DRAINS 2 a second (you cannot back-pedal
behind a shell for free). Under 25: punches wind up 20% slower and hit 25% softer. At 0: gassed for 2 s, no punch, block only.

**The tank shrinks (pattern 6).** Body damage taken lowers the TOP of the stamina bar (1 for every 2 body damage) and a clean body
shot slows the refill 20% for 5 s. This is how a round-1 body attack pays in round 3.

**Tempo (pattern 2).** After a jab 0.6 s before the next action, after a power punch 0.9 s. A punch that follows its trained
combination (jab-cross, cross-hook) cuts that wait in half: combinations are the fast way to spend stamina, single shots the slow.
Each strong move also has its own wait: jab none, body jab 1 s, cross 1.5 s, hooks 3 s, uppercut 4 s, overhand 8 s.

**Openings (pattern 3).** Jabs that land, body shots and a slipped punch each put one OPENING on him (up to 3, they fade after 4 s).
A power punch spends them: +10% crit chance each. The jab is the builder, the right hand is the finisher - as in boxing.

**Wind-ups (pattern 7).** Jab 0.25 s (too fast to answer by eye: a held guard answers it). Cross 0.45 s, hooks 0.55 s, uppercut
0.6 s, overhand 0.7 s: shown on the wind-up bar with the move's icon and where it goes (head / body).

**Defence (patterns 4, 5).**
- Block high / block low (held): takes 75% off a punch at that height, nothing off the other height. Each blocked punch takes
  stamina (jab 3, power 8). No refill while held. At 0 the guard breaks: open for 1.5 s.
- Slip (straights) and Roll (hooks): pressed during his wind-up. 8 stamina, 2 s wait. Right: his punch misses, he gets an OPENING
  and your next punch has no tempo wait (the counter). Wrong kind or too early: you are hit clean. A second one inside 3 s costs
  12 (the fatigue rule).
- Step out (S) during a wind-up: a straight falls short; costs 3 and gives up range.
- Clinch: stops everything for 2 s, both refill 10, then the referee breaks to mid range. 20 s wait.

**Range and movement.** Three bands. Long: jab, stiff jab, cross. Mid: everything but the uppercut. Close: hooks, uppercuts, body
work, clinch; straights lose 30%. A step takes 0.57 s (our walk takes) and 3 stamina; the fighter always faces the other man.
Circling (A / D) keeps the band and moves you off the ropes; with your back on the ropes you cannot step out and refill is halved.

**Rounds.** 3 minutes of game time shown as about 60-90 s of play; the break gives +40 stamina and one corner pick, as today.

## 3. Where the gym side reaches the fight
- A TRAINED MOVE FILLS A SLOT on the bar (the empty slot in the drawing). This is the fighter scale-up, unchanged in idea.
- An upgrade makes the move cost less stamina or wait less (PROGRESS3 measured: cost is the lever a player feels).
- His attributes set: wind-up speed (hand speed), refill (conditioning), block cost (strength), slip window width (reflexes),
  crit (power), how much a raw fighter defends by himself when you press nothing.

## 4. The three ways this breaks, and the cap on each (to probe before anything is built)
| Abuse | Why it would win | The rule that stops it |
|---|---|---|
| Jab spam | cheap, no wait, builds openings | 0 refill for 1 s after a punch; openings cap at 3; a blocked jab gives nothing |
| The turtle | block takes 75% | no refill while blocking, each block costs, the guard breaks; body shots go under a high block |
| The runner | step out, refill, repeat | the ring ends at the ropes (refill halved there); backing up with the block held drains; the judges score the one coming forward |
Feedback loop to watch: tired -> slower and softer -> hit more -> body damage -> smaller tank -> more tired. Cap: the round break's
+40 and the clinch; probe that a fighter at 25 stamina in round 2 still wins 30-40% of the time, not 5%.

## 5. What it costs (said plainly)
- Carries over from the card fight: the move list, damage and stamina numbers, head / body, crit, the corner, habits, the HUD parts.
- New: timing rules, an opponent that thinks in real time, and pictures for two men acting at once. The pictures are the big cost:
  the card fight shows one settled exchange at a time; here both men move freely.
- Cheapest honest first step: a GREYBOX he can play (rules + this bar + simple figures, no new animation), one opponent, 8 moves,
  measured by bots for the three abuses above first. He plays it before any picture work or any change to the card fight.

## 6. Decided by Claude until he says otherwise (he was asked, he answered with the rules ask instead)
Movement = his keys in steps, the fighter faces the other man by himself. Pace = about one action a second, wind-ups you can read.
Defence = his keys. Scope = tried beside the card fight; no card-fight worker is stopped.
