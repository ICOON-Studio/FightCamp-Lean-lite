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
## TEST 5.1 (same day, after his first bout as the Striker: "got recked by grappler")
- His words: "i keep reading the same weird wording like underneath instead of from bottom position etc." -> one glossary, engine/terms5.mjs (stamina, top / bottom position, submission, cage, unblockable, power strike, block, injury). check_terms.mjs holds every number in the words to what the card does; terms_ban.mjs is the list no screen may show (playall5 reads every screen: 448, none).
- "this shows how much damage is incoming": Block and No Defence show -3 HP / -4 HP, not "You drop to 29". An attack he did not announce shows -? HP.
- "how i know if he can stop the pushing off": every takedown, pass, sweep and stand-up card prints its success chance (his stamina: 0 = he cannot, 1, 2+; the Ground gap; his defence card is extra). Bridge now also makes the stand-up CARD unblockable, as it says.
- Levels one step easier. My table used a player who looks two turns ahead; one who never looks ahead won 31 % as the Striker on the old Amateur and 9 % as the Grappler. Now Novice / Amateur / Contender: Striker 85 / 67 / 31 %, Grappler 41 / 24 / 9 %. Ending with 2 stamina in reserve did not help that player (28 v 31 %).
- At equal skill: Grappler 54 %, Striker 58 % as the player v Champion.
## TEST 5.2 (same day: "i found it easy with the kickboxer, also the opponent got knocked out on his own turn due to statuses")
- A cut scored the knockout: Bleed takes 1 at the start of a man's turn and could be the last. v Amateur it ended 1 bout in 100 for the Striker and 14 in 100 AGAINST him. Now Bleed stops at 1 HP (rule `cutLeaves`, TEST 5 only); a strike, slam or hold has to finish him.
- Striker: one repeated plan (Push Kick and low kicks, 2 stamina saved, always defend) won 89 % on Normal. The card is not the cause: the same plan wins 16 % v Contender, 7 % v Champion. The opponent was too weak, so each side has its own opponents now (web/pick5.mjs MIND).
| level | Striker: never looks ahead / best repeated plan | Grappler: the same |
|---|---|---|
| Novice (Easy) | 67 / 89 % | 41 / 85 % |
| Amateur (Normal) | 47 / 76 % | 24 / 68 % |
| Contender (Hard) | 12 / 43 % | 9 / 50 % |
| Champion (Very hard) | 4 / 7 % | 3 / not measured |
- New tool: tools/fight2/plans5.mjs (twelve repeated plans v one opponent). Run it on every later change: a repeated plan over 60 % v Contender is a fault.
- Checks: five (cut check red first, then 189,952 pass), the eight older ones, 444 choices through the page, layout 812x375 32 states 0 / 0, a bout starts on all eight level buttons.
