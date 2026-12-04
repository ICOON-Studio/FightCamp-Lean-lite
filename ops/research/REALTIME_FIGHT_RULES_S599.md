# The real-time fight - rules matched to how MMO fights are built (S599, design draft 1)

Owner S599: "i am thinking of using in real time with stamina and cooldownsd and the actions for the player to manage during the
fight ... like project azoth does the skills or war craft because we will have a lot of moves , design the interface like this
and we need to decide how movement will be done"; then "i want rules that blend with this idea like moving back with guard up
consumes stamina or stamina does not regen or things like that see how these game sbuild these mechanics and match them for our
fight i want the icnos to be clear no art from ludo we use our style everywhere".
Status: a DESIGN DRAFT. Nothing is built, no critic has scored it, no number here is measured. Drawing: docs/mockups/s599/.
5 Dec: he chose THE MIX (section 8) for a rough playable version; the card fight stays as it is until he has played it.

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

## 7. Review round 1 (S599) and what changes in draft 2
Reviews: John BALANCE 4 / DEPTH 5 (RTFIGHT1_CRITIC_BRIEF_JOHN.md), Dola 6 / 6 (…_DOLA.md, partial), Ziva 6 / 6 (…_ZIVA.md).
Arena (two unnamed models, …_ARENA.md): A 5 / 6, B 4 / 5. Five reviews, mean BALANCE 5.0, DEPTH 5.6. Bar 7: draft 1 fails.
| # | Fault | Who | Draft 2 rule |
|---|---|---|---|
| 1 | The wind-up bar names the punch, so slip / roll is a lookup; slip beats block outright | John, Ziva | The bar shows only "punch coming" for the first half, then kind and height. A FEINT (5 stamina, 2 s on the button) cancels your own wind-up. Slip: 8 stamina, 2 s wait counted on YOUR button; works only in the last 40% of his wind-up |
| 2 | Reflex pace, not thinking pace | all three | Wind-ups: jab 0.5 s, cross 0.9, hooks 1.1, uppercut 1.2, overhand 1.4 (tenths printed on the bar); one global wait of 1.2 s after any action, halved inside a trained combination |
| 3 | Per-move waits make a fixed button order | John, Ziva | Cut every per-move wait except uppercut 4 s and overhand 8 s (Ziva would cut those too: probe both). Stamina is the limit |
| 4 | The tired / body spiral snowballs | all three | The top of the bar never drops below 70; the slower-refill effect is cut; under 25 only the wind-up slows (15%), no damage loss; gassed 1.2 s; the corner gives back 25 of the top |
| 5 | Block is never pressed (zero refill) | Ziva | A held block refills at HALF rate, takes 75%, pays per blocked punch, breaks at 0. Block = safe and slow; slip = fast, dear and paid |
| 6 | Openings pay in dice (crit) | Ziva | To probe: an opening spent on a power punch makes it unblockable at the height shown before the press, instead of +crit. A block that works wipes one opening (John) |
| 7 | Missing: the interrupt | John | A stiff jab that lands during his wind-up cancels the punch |
| 8 | Missing: hurt is not tired | Ziva, Dola | Head under 40%: longer guard break, narrower slip window; a clean power punch delays the hit man's next action |
| 9 | Missing: the ropes and the score | John | Circling toward his drift pins him on the ropes; the judges' tally on screen as two numbers |
| 10 | The gym side is "numbers, not identity" | all three | A long-trained move becomes SIGNED (one extra effect); trained defence recovers at once, untrained leaves an opening; each attribute capped at +-25%; a move he never trained costs 20% more |
| 11 | Useless | John, Ziva, Dola | Cut the Counter key and the Breathe key; the combination box shows its real effect or goes |
Kept by all three: W A S D steps with the fighter facing by himself; three range bands; the owner's back-pedal drain (John and
Ziva keep it at 2 a second, Dola says 1); the builder / finisher idea; the greybox and bots before any picture.
Next: draft 2 goes to two FRESH critics (one checks the numbers by a small script), bar 7 on depth, before a greybox.

Added from Arena's two answers (read after the table above):
- THE SHELL (Arena A): holding the height the bar names wins every stall, because a block costs less than the punch it stops.
  Draft 2: a blocked punch costs the blocker 60-70% of the punch's cost, and the height is hidden until the commit tick with fault 1.
- STEP OUT IS A FREE SLIP (Arena B): 3 stamina and no wait beats slip / roll at 8. Draft 2: a step out during his wind-up costs 8
  and shares the slip's wait.
- KNOCKDOWNS AND THE COUNT are missing (Arena A): a down at a head threshold or a spent set of openings, getting up costs stamina,
  three downs stop it. Goes into draft 2.
- A TRADE RULE (Arena A): two wind-ups at once - the shorter lands first and interrupts the longer (with John's interrupt, one rule).
- THE ONE DISSENT ON MOVEMENT (Arena B): 19 keys is too many; the fighter moves himself from three stances + one step-back key, a
  ropes bar instead of circling, 6 punch slots all filled from his trained moves. Four of five reviewers keep W A S D steps. This
  is the owner's call (asked S599); the key count is cut either way: Counter and Breathe go, slip and roll may merge.

## 8. THE MIX (owner S599, 5 Dec) - draft 2, the version that gets a greybox
Owner: "let forget for a moment the guym side and focus how we can make the fight exciting should we mix autobatller with mmo
cast/controls ? or should player control fully the player . my ideas are not rules to be clear". Claude recommended the mix (the
fighter boxes by himself, the player casts the moves that decide it) and asked "Should I build that rough playable version with
both modes?": "Only the mix". So: full control is NOT built; sections 2 and 6 above are superseded by this one where they differ.
His ideas are input, not rules: a number or rule of his may be changed when a probe or a critic says so, and the report says it.
Every number below is a first guess for the probe.

**What the fighter does alone.** Keeps the range his STANCE asks for (steps by himself, 0.57 s a step). In reach he throws a jab
or a body jab on his own rhythm (one every 1.6 s, 4 stamina) and holds a basic guard that takes 50% off jabs only. He never throws
a power punch, never slips, never clinches, never answers a wind-up. Left alone he must LOSE to a player who presses well.

**What the player holds (14 keys).**
- Stance (Z X V, 1 s to change): PRESS (walks to Close, jabs every 1.2 s, refill -2 a second, the judges' aggression point),
  HOLD (Mid, the base numbers), BOX (Long, jab every 2.0 s, refill +1; with his back near the ropes he cannot keep Long).
- Six power punches (1-6): cross, body cross, lead hook, body hook, uppercut, overhand. Wind-ups 0.9 / 0.9 / 1.1 / 1.1 / 1.2 / 1.4 s,
  stamina and damage from the card fight's numbers, ranges as section 2. One wait of 1.2 s after any cast; his own jabs pause
  during a cast. Only uppercut (4 s) and overhand (8 s) keep their own wait.
- Defence: BLOCK HIGH (Q) / BLOCK LOW (E), held: 75% off at that height, refill halved, the blocker pays 65% of the punch's
  stamina cost, the guard breaks at 0 (open 1.5 s). EVADE (R): one key for slip and roll, 8 stamina, 2 s on the button, works only
  in the last 40% of his wind-up; right = he misses, +1 opening, your next cast has no wait; early or late = hit clean.
  FEINT (F): 5 stamina, 2 s; cancels your own wind-up before its commit tick. CLINCH (C): 2 a round, both +10 stamina, back to Mid.
- Your rule kept: BOX stance with a block held (backing up behind a shell) drains 2 a second.

**Something to read.** His power punch shows a wind-up bar: "?" for the first 40%, then the punch and HEAD / BODY. Two wind-ups at
once: the shorter lands first and cancels the longer (so a cross stops an overhand). Each opponent has two HABITS a player can
learn in a round (e.g. "after two landed jabs he throws the cross", "goes to the body when you block high twice").

**Openings.** A jab of his own that lands, a body shot, an evaded punch: +1 opening on the other man (max 3, fade 5 s). A power
punch spends them all: +15% damage each and through 25% of a block each. No dice.

**Swings.** HURT: 18 head damage inside 3 s -> 3 s with no basic guard, wind-ups 20% slower. A power punch landing on a hurt man
is a KNOCKDOWN: a count, he gets up at -15 stamina top; the third knockdown stops the fight. Stamina 100, refill 8 out of reach /
5 in reach, the top never under 70, the break gives back 30 and 25 of the top. Under 25 only wind-ups slow (15%).

**Rounds.** 3 rounds of 75 s played. The judges' tally on screen: clean power punches 2, own jabs 1, a knockdown 4, PRESS time as
the tie-break.

**Bars for the probe (bots, before he plays).**
| Bot | What it does | Bar v the reading bot |
|---|---|---|
| Hands off | presses nothing | wins 10-30% |
| Turtle | block at the shown height, nothing else | wins under 45% |
| Evade only | evades every wind-up, heaviest punch on the opening | wins under 55% and loses to a feinting bot |
| Spam | heaviest punch whenever it is ready | wins under 40% |
| Stance only | changes stance well, presses nothing else | wins under 40% |
The reading bot casts once every 2 to 3 s (printed). A reaction time of 0.35 s must not beat 0.6 s by more than 10 points (the
pace is thinking, not reflex). Behind by 6 on the tally at the last round, the reading bot still wins 15-30% (the comeback).
