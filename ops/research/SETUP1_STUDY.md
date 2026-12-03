# SETUP1 study - how a move gets SET UP: in our rules today, in real fighting, in games (S596)

Owner, 3 Dec: "maybe find a good mechanism for setting up moves , it is usefull for all disciplines".
Our own words throughout; nothing copied from any game. Sources read: our rules (proto/twohands/core/fight4_rules.mjs,
fight4_bots.mjs, fight4m_data.mjs), coaching pages found by web search on 3 Dec (boxing feint / bait-punch / body-to-head
guides, Muay Thai low-kick and teep setup guides, BJJ submission-chain guides, fighting-game glossaries on conditioning and
mix-ups, the Gloomhaven element rules), and our earlier studies (FEINTANY1, MECHMINE1, KICKSPEC1).

## (a) What sets up a move in OUR rules today (fight4, the boxing card fight)

| What | The rule (TUNE) | Number | Lasts | Does the player SEE it? |
|---|---|---|---|---|
| The order of the punches | the defender picks ONE answer for the whole exchange after seeing the first punch and the count; a Block covers one zone, a Slip straights, a Roll hooks | the cover is right for some punches and wrong for the rest | this exchange | first punch + count yes, the rest no |
| Behind the jab | cJab | +10 crit on the punch after a LANDED jab | next punch, same combination | yes, a line in the crit breakdown |
| After the body punch | cBody | +10 crit on a head punch after a landed body punch | rest of the combination | yes, in the breakdown |
| The feint | feint, feintOpen 2, feintPen 15, feintPunish, feintCap 1 | a fake first card: his Slip / Roll at -15 against what follows; a Block holds and opens his light counter | this exchange; once a round | after it is shown |
| The counter window | slipEnd, cCounter 15 (+5 counter-puncher) | a slipped / rolled punch ends the combination; his counter +15 crit | this exchange | yes, a window opens |
| Hurt | hurt 0.5, cHurt 10, kd on a crit | under half head = +10 crit, a crit can knock him down | until healed (corner) | yes, the bar |
| The guard meter | gmax 6, CHIP 1/2/4, cBroken 10 | blocks wear it; broken = no Block and +10 crit for 1 exchange | across exchanges (regen 2) | yes, the guard bar |
| Range | sweet 10, smother 10 | +10 crit at full reach; straights -10 at Close | while they stand there | yes, the range and the card numbers |
| The ropes | cRopes 10 | +10 crit on a man on the ropes | while he is there | yes |
| Habits | the bot's look-ahead (BOT.see 4, gen 8) | the bot reads where he blocks per kind of first punch | the whole bout | **no** - it lives in the bot's head only |

What is missing: every setup above is either INSIDE one exchange (order, jab, body, feint, counter) or a slow resource bar
(guard, hurt). Nothing says "what he just DID with his defence makes him open somewhere for the next exchange". The one
across-exchange read we have - habits - is invisible to the player and only the bot uses it. In the 1-rep trial the
defender's answers were slip 30%, trade 23%, block 22%, roll 16%, clinch 8%, back 1%: he commits his hands somewhere
almost every exchange, and today that commitment is forgotten the moment the exchange ends.

The MMA rules (fight4m) add: a kick ends the combination (kickLast), a checked low kick costs the kicker legs (checkBack 3),
Shoot under a kick resolves first (shootKickFirst), clinch ties 0-2 (tieKnee 10, tieTrip 14 a tie), the ground rungs
(rungHit -8 / 0 / +8). Ties are the one real carried setup there (a tie built now makes the trip and the knee better later) -
it is the pattern the boxing side lacks.

## (b) Real fighting - how a setup works, discipline by discipline

| Discipline | The setup (attacker) | What the defender's body / mind does | What opens | How long | How a good defender beats it |
|---|---|---|---|---|---|
| Boxing | The jab to the face, repeated | hands stay high, eyes lock on the lead hand | the body, and the cross behind the jab | a second or two after each jab | changes his answer (slip outside, parry, step off), makes the jab cost (counter over it) |
| Boxing | Body work: jab and hooks to the ribs | elbows come in and drop | the head (hook, overhand) | builds over a round; the reflex stays | blocks low with the elbow only, punishes the body shot with a hook back |
| Boxing | Showing the same start twice, then changing the end ("jab-cross, jab-cross, jab-HOOK") | expects the cross, slips outside | the hook he slips into | one exchange | reads the shoulder, does not slip on a pattern |
| Boxing | Feint (shoulder, step, eyes) | flinches, blocks, or counters early | the punch he moved away from | a beat | holds his ground, punishes the feint with a jab |
| Muay Thai / kickboxing | Low kicks to the thigh | lifts the leg to check, weight shifts, eyes go low | the high kick, the punch over the top | builds across rounds | checks without dropping the hands, counters the kicker's standing leg |
| Muay Thai | The teep | stops, leans back, hands catch the foot | the low kick (his weight on the back leg), the cross | a beat | catches the teep and sweeps, steps off the line |
| MMA | Punches to the head | hands up, chin down, weight back | the level change: the shot to the legs | the moment the hands go up | sprawls, keeps the hips back, punishes the level change with a knee |
| MMA | The takedown threat | lowers the stance, hands low to stop the shot | the high kick, the overhand | while he fears the shot | stays in his stance, makes the shot cost (sprawl + strike) |
| Wrestling | Chain wrestling: a single leg, he defends, switch to a double, a trip | each defence puts his weight somewhere | the attack on the other side of the weight | seconds (the weight shifts back) | stays square, does not over-commit to one defence |
| Clinch | Pull the head down | he posts back up | the knee comes as he rises; or a trip as he leans | a beat | hand fight first (pummel), frames |
| BJJ | Attack pairs from guard: arm then neck (armbar -> triangle -> omoplata) | the defence of one (pulling the arm out, posturing up) is the entry to the other | the partner submission | as long as he keeps that defence | defends both at once (posture AND elbows in), escapes the position first |

The 5 patterns that hold in EVERY discipline:
1. **Draw a reaction, hit what it opens.** The setup is a cheap, honest attack the defender must answer; his answer moves
   his hands / weight / eyes; the payoff goes to the other side. (Jab -> body, low kick -> high kick, strikes -> shot, armbar -> triangle.)
2. **The opening is SHORT.** It lasts a beat to a few seconds, then he recovers - unless it is built up (body work, leg
   kicks), which is slow and cumulative.
3. **Conditioning: repeat, then switch.** The same start shown more than once makes the reaction automatic; the change of
   ending is the payoff. Over-used, it becomes readable and the defender punishes the repeat.
4. **Attack pairs.** Every good attack has a partner that beats the defence of the first. A fighter with one half of a pair
   is easy; with both he forces a dilemma.
5. **The defender's way out is to RESET, not to guess.** Step off, tie up, frame, stand up - leave the position where the
   reaction left him open, at a cost (ground given, time, stamina). A defender who resets cheaply makes setups worthless;
   one who never resets gets picked apart.
(6, slower: **Accumulated damage reshapes the reaction** - body / legs - which our hurt and guard bars already model.)

## (c) Games - how a setup and its payoff are modelled, and what goes wrong

| Game kind | How it models a setup | What goes wrong |
|---|---|---|
| Fighting games: conditioning and mix-ups | The attacker repeats one option until the defender's answer becomes automatic, then switches; a mix-up = two attacks that need different answers, shown too late to react | Real-time reactions and hidden choice: a true 50/50 is a coin flip (our owner's rule: no hidden simultaneous picks). Pure guessing if nothing is shown. |
| Card fighting games (simultaneous reveal) | Cards beat cards in a cycle (attack > throw > block > attack); setups are "after X, your Y is faster" | Hidden simultaneous picks = guessing; bookkeeping of many small conditional bonuses |
| Deckbuilder statuses (a "vulnerable"-type mark) | One card puts a timed status on the enemy (takes more damage for N turns); another cashes it | One status is the best line every turn (stack it then nuke); the status is always on, so it stops being a decision; stacking without a cap snowballs |
| Shown enemy intents | The enemy shows what it will do next; you plan around it | Works only when the shown thing has several answers; when one answer is always right it is a chore |
| Element boards (one card MAKES an element, another card SPENDS it; it wanes each round) | A token on a shared board: made by one action, fades in two steps, consumed by another for a bonus; it cannot be spent the turn it is made | Players forget waning tokens (bookkeeping); monsters spend them automatically and steal them; the timing rule is easy to get wrong |
| Combo counters / chains | A counter that grows with each hit of a chain, a bonus at thresholds | Rewards repetition, not thinking; "always continue the chain" is the dominant line |

What all of them teach for us: (1) a setup must leave something VISIBLE on the board (the status, the token, the intent),
or it is a guess; (2) it must WANE quickly and be spent once, or it becomes a permanent buff and the decision dies;
(3) the defender must have an answer that costs him something (reset), or setting up is free damage; (4) one setup -> one
payoff must not be the best line every time - the payoff needs at least two places it can go, or the defender simply covers it.

## What the study says for our design
The real-world core (draw a reaction, hit what opens, short, reset to escape) maps directly onto what our open exchange
already has: the defender's ANSWER is a visible reaction. Today it is forgotten when the exchange ends. The setup mechanism
should remember it for a short time, as a visible mark on the man, and make the other side of it pay - with a cost to reset.
