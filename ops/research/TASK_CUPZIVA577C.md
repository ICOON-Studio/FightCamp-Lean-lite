# TASK CUPZIVA577C - you are the Ziva seat in the fourth SCRIPT-YOUR-FIGHTER bout (S577)

Kind: playtest. Model: Ziva Smart. Discipline: boxing (a card fight). Seat: Ziva's own chat (shell commands only: node,
sleep; no Godot scene, no editor change).

## The owner's words
S576: "have ziva and dola play a bout on it". The game is his new idea: you script your fighter two actions at a time -
for each action you pick the FEET, the LEAN of the body and ONE CARD for the hands - then both men's actions play.
His line for every cup report: BALANCE only, not fun.

## What this is
Three rounds of six exchanges = three ROLLS a round. Each roll both players seal TWO actions without seeing the other's;
then exchange 1 and exchange 2 play in order. You are who=a, "Long Night" (Out-Fighter - read your full name on show). The other player (Dola) is
Tomas "The Truck" Kowal (Pressure). The rules changed again after your last two bouts - your bug reports were fixed (read EVERY S577 line in the help: room to the ropes, tells to the next roll, NOW numbers on each punch, rock lines). PLAY TO WIN. Do NOT read the game's code, the tools' source or the other player's
files. Read only your bout's output and the game's help.

## How you play (from E:/FightCamp/Lean; nothing else is yours to run)
Bout file: E:/FightCamp/tmp/octcup4/r31l_ziva_v_dola/bout.json   You are who=a.
1. Once: `node proto/octagon/versus_oct.mjs help v6=1 limb=1` - every rule; read the SCRIPT YOUR FIGHTER part twice.
2. Loop until the bout is over:
   - `node proto/octagon/versus_oct.mjs show E:/FightCamp/tmp/octcup4/r31l_ziva_v_dola/bout.json who=a`
     It shows the state, MOMENTUM, the LAST ROLL exchange by exchange, and YOUR MOVES (every card you have, every roll).
   - If it says your 2 actions are sealed: wait (`sleep 20`) and show again until LAST ROLL changes. Waiting can last minutes.
   - Otherwise think, append ONE line of WHY to `E:/FightCamp/tmp/octcup4/r31l_ziva_v_dola/ziva_why.txt`, then seal:
     `node proto/octagon/versus_oct.mjs plan E:/FightCamp/tmp/octcup4/r31l_ziva_v_dola/bout.json who=a a1=<feet>,<lean>,<card> a2=<feet>,<lean>,<card> [hard=1] [commit=1]`
     feet = stay | in | out; lean = none | fwd | back; card = an id from YOUR MOVES. Example: a1=in,fwd,liver3 a2=stay,none,lguard
     A refused plan costs nothing: read why and send another.
3. When show says THE BOUT IS OVER: read the whole bout (`E:/FightCamp/tmp/octcup4/r31l_ziva_v_dola/bout.json.log.txt`), then
   write `E:/FightCamp/tmp/octcup4/r31l_ziva_v_dola/VERSUS_ZIVA.md`, at most 650 words (the owner, S577: "have the
   playtesters provide solutions, report bugs and rate the current build after they play it and suggest ideas"):
   (1) why you won or lost - the two exchanges that decided it; (2) what the other player did that you could read, and what
   you could not; (3) BALANCE: one plan, card or rule that was too strong and one that was too weak, each tied to an
   exchange, each with your fix; (4) one line each: BALANCE 1 to 10 (10 = every style and plan can win); OUT-FIGHTER,
   PRESSURE, COUNTER-PUNCHER each 1 to 10 for strength in this rule set (5 = just right; "not in this bout" if not met);
   (5) how planning two actions at a time worked: did the feet, the lean, momentum, HARD and COMMIT each change a decision
   of yours? one line each; (6) TO REACH 10/10 BALANCE: the three changes, most important first, each tied to an exchange;
   (7) BUGS: anything that did not do what the help or a card's text says, each with its exchange and your fix (or "none
   seen"); (8) BUILD: one line, this build 1 to 10 as a game you would play again, and the one thing that would raise it
   most; (9) IDEAS: up to three ideas of your own for this game, each with the problem it solves. Every problem you name
   comes with your solution.
   End the file with the line: VERDICT END. Then stop. Do NOT commit anything.

## Rules for you
- Decide every roll yourself from what the tool shows. No scripts that pick actions, no reading of code.
- Nothing opens on the monitors. No browser, no image viewer. Do not ask questions: nobody can answer this chat.
- Edit no file of the repo. Other work runs in the same checkout.

## Feedback loops
None built: you only play. Watch: momentum (lean in) makes your punches bigger and his counters on you bigger - say
whether building it was worth the risk.

## Contract
- OWNS: (none in the repo; the bout folder is E:/FightCamp/tmp/octcup4/r31l_ziva_v_dola)
- RED_TEST: none (a playtest)
- REGRESSION: none
- VISUAL: none

## Prior research
None to read before playing (a player plays cold). ## What would a human do?
A boxer studies the man in front of him during the bout, not the rulebook's source.

## Prefab check
None: nothing is built.
