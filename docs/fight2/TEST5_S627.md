# TEST 5 - one MMA fight, Striker v Grappler (built S627, 14 Dec 2026)
Spec: ops/research/TEST5_ONEFIGHT_S627.md (main). Code: engine/twodecks.mjs (rules, the two men), engine/plan.mjs (the plan in words), web/pick5.mjs (before the bell), hud.mjs (plan box, his next attack). Every switch is off by default; the older fights play as before (?old=1).
## What differs from the spec, and why
- His next attack names the CARD and its size, and it is always his FIRST attack (Slay the Spire 2: an intent is true). 401 shown, 401 thrown.
- "The better man where the fight is hits 1 harder" + 3 % a point of GROUND in every takedown and hold-down = what the two bars mean.
- A stop no longer ends the turn: it takes the card and the next attack costs 2 more. Before, 58 % of the Grappler's turns were cut off, one in five on the first card.
- Caps found by playing by hand: letting him up and the Get Up button end your turn (a 13-card down / up / down turn); a man knocked down is shelled up; 5 Lock a turn at most (back take + choke was a tap from nothing); off the fence costs 1 more instead of being locked; Ride stops the Teep too; health 40.
- Striker: Chop the Tree for Switch Stance (a free Head Kick skipped his plan). Perks Chopping Wood + Sniper.
## Measured (tools/fight2/mma5.mjs, 160 bouts a row; the player = the bot that thinks, the opponent shows his attack)
| you | v champion | v contender | v amateur |
|---|---|---|---|
| Striker | 53 % | 83 % | 94 % |
| Grappler | 60 % | 81 % | 95 % |
At equal skill the Grappler wins about 53 of 100. Bouts last 2.1 to 2.7 rounds, the place changes 5 to 7 times.
Checks: check_five + the eight older ones pass; 12 bouts through the page (445 choices) without an error; layout_check --five: 32 states, 0 overlaps at 1920x1080 and 812x375 (7 states cannot happen with these two decks).
Played by hand, whole bouts v contender: Striker won by KO in round 2 (seed 61), Grappler lost by KO in round 3 (seed 62: left 0 breath).
## NOT DONE
The fresh reader (a person or agent who does not know the cards says what the plan is): the agent launch was refused on 14 Dec. Claude's own "I had a plan" is no evidence. Not yet on his TRY button.
