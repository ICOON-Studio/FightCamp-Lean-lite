# RTFIGHT1 critic brief - a real-time boxing fight run from a skill bar (balance and depth only)

You are a fresh critic. Nobody has played this and nothing is built: DO NOT score fun. Score BALANCE (1-10) and DEPTH (1-10)
only. The bar for a mechanic to stay is 7 on depth. Be hard: name what breaks, not what is nice.

## The game
Puncher's Chance is a boxing gym-management game for Windows (later MMA). The player runs a gym, signs and trains fighters
(attributes, moves learned on the pads, upgrades), books bouts and plays every bout himself. Today the bout is a turn-based
CARD fight: one man leads with up to 3 punch cards, the other picks one answer, every card shows hit %, crit %, damage and
stamina. Players of that fight rate its depth about 5 of 10 and say the dice decide more than the reads.
Owner rules that hold for any fight: it rewards THINKING, not guessing or reflex speed; there is always something visible to
react to with several real answers; numbers on every option; icons and numbers, never sentences, nothing drawn on or near the
fighters; no glow; few clicks; a fighter's training must be felt in the bout.

## The owner's idea (his words)
"i am thinking of using in real time with stamina and cooldowns and the actions for the player to manage during the fight ...
like [New World] does the skills or war craft because we will have a lot of moves". And: "i want rules that blend with this
idea like moving back with guard up consumes stamina or stamina does not regen ... see how these games build these mechanics
and match them for our fight".

## The screen (described; you cannot see the picture)
The ring fills the screen, two boxers in the middle, nothing drawn on them. Top left / right: each man's HEAD and BODY health
bars; the opponent's stamina bar. Top right under his bars: his WIND-UP BAR - the icon of the punch he is starting, where it
goes (head / body) and a bar filling until it lands. Bottom centre: the player's stamina bar (the hovered move's cost shown as
a ghost piece) and under it TWO ROWS OF 8 SKILLS: row 1 punches on keys 1-8 (Jab, Body Jab, Cross, Left Hook, Uppercut, Body
Hook, Overhand, Stiff Jab), row 2 on Q E R F C V SPACE (Block high - hold, Block low - hold, Slip, Roll, Counter, Clinch,
Breathe) and one empty slot "train a move to fill this". Each skill is a drawn symbol (the punch's path to a head / body
target), its key, its stamina cost in green; a used skill is dark with the seconds left; a skill out of range says CLOSE ONLY.
Bottom left: W step in, S step out, A / D circle, and a LONG / MID / CLOSE strip with the current band lit. Bottom right: the
combination so far (Jab > Cross > Left Hook +18% crit) and the last result. A hover panel gives numbers first: "14 damage to
the head, 8 stamina, ready again in 3.0 s, Mid or Close".
Movement as proposed: the player steps with W A S D; the fighter always faces the other man by himself.

## The design to score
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
block is held, 0 for 1 s after any punch. THE OWNER'S OWN RULE: stepping back with the block held DRAINS 2 a second (you cannot back-pedal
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


## What to answer (in this order, plain words, under 900 words)
1. BALANCE x/10 and DEPTH x/10, one line of why each.
2. The dominant strategy you would play to beat this, step by step, and the rule that fails to stop it.
3. For each rule block (stamina, the shrinking tank, tempo, openings, wind-ups, defence, range and movement): KEEP, CHANGE
   (to what number or rule) or CUT.
4. What is MISSING that those MMO fights or real boxing would add (name the game or the boxing fact), and what here is USELESS.
5. Movement: is "steps on W A S D, the fighter faces by himself" right, or should the fighter move himself / the player have
   full free control? Why.
6. Does the gym side reach the fight strongly enough (a trained move fills a slot, an upgrade costs less stamina or waits
   less, attributes set speed / refill / block cost / slip window)? What would make a well-trained fighter FEEL different
   without making the bout a foregone result?
7. Is one action a second with 0.45-0.7 s wind-ups a thinking pace or a reflex pace for a player of 40 years of games who
   dislikes twitch timing? What numbers would you use?
8. TO REACH 10/10: the concrete list of changes, most important first, each specific enough to build.
9. YOUR 10/10 SCREEN: describe your own version of the screen in words (what sits where, what each skill shows), as a
   1920x1080 layout another person could draw.
