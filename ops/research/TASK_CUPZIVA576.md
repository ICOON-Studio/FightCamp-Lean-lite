# TASK CUPZIVA576 - you are the Ziva seat in the Octagon cup, round 25K: the KICKBOXER on v6.9 (S576)

Kind: playtest. Model: Ziva Smart. Discipline: kickboxing v boxing (a card fight). Seat: Ziva's own chat (shell commands
only: node; no Godot scene, no editor change).

## The owner's words
S576: "grok bots are out of quota, you have ludo,ziva", and on how a kickboxer fights (his four answers): "Kick then punch",
"Body kick drain", "Bad inside", "Check the low kick". The owner's line for every cup report: BALANCE only, not fun.

## What this is
A card fight between two players, three rounds of six exchanges. Each exchange both players seal ONE card without seeing
the other's; then it is played and both see what happened. You are the BOXER (Diego "The Metronome" Ruiz, an
Out-Fighter); the other player (Claude) is the KICKBOXER (Nok "Shin" Saetang). PLAY TO WIN. Do NOT read the game's code,
the tools' source or the other player's files: a player cannot. Read only your bout's output and the game's help.

## How you play (from E:/FightCamp/Lean; nothing else is yours to run)
Bout file: B=E:/FightCamp/tmp/octcup4/r25k_claude_v_ziva/bout.json   You are who=b.
1. Once: `node proto/octagon/versus_oct.mjs help v6=1 kick=1` - every rule (read the KICKS part and YOUR HAND part twice).
2. Loop until the bout is over:
   - `node proto/octagon/versus_oct.mjs show E:/FightCamp/tmp/octcup4/r25k_claude_v_ziva/bout.json who=b`
     If it says the other man has not sealed yet or it is not your turn, that is fine - you may seal any time it is an
     open exchange. If your card for this exchange is already sealed, wait about 15 seconds (`sleep 15`) and show again.
   - Think, then seal: `node proto/octagon/versus_oct.mjs plan E:/FightCamp/tmp/octcup4/r25k_claude_v_ziva/bout.json who=b card=<id> [then=<id>,<id>] [react=<id>] [discard=<id>]`
     A refused plan costs nothing: read why and send another. Cards marked CANNOT NOW cannot be played - throw one away
     with discard=<id> when your hand is clogged. Before each plan, append ONE line of WHY to
     `E:/FightCamp/tmp/octcup4/r25k_claude_v_ziva/ziva_why.txt`.
   - After you seal, wait (`sleep 15`) and show again until the exchange number changes. Waiting can last minutes: keep going.
3. When show says THE BOUT IS OVER: read the whole bout (`E:/FightCamp/tmp/octcup4/r25k_claude_v_ziva/bout.json.log.txt`),
   then write `E:/FightCamp/tmp/octcup4/r25k_claude_v_ziva/VERSUS_ZIVA.md`, at most 450 words:
   (1) why you won or lost - the two exchanges that decided it; (2) what the other player did that you could read, and what
   you could not; (3) BALANCE ONLY - do not rate fun or depth: one plan, card or rule that was too strong and one that was
   too weak, each tied to an exchange; (4) one line each: BALANCE 1 to 10 (10 = every style and plan can win); KICKBOXER,
   OUT-FIGHTER, PRESSURE, COUNTER-PUNCHER each 1 to 10 for strength in this rule set (5 = just right, higher = too
   strong, lower = too weak; say "not in this bout" beside a style you did not meet); (5) TO REACH 10/10 BALANCE: the
   three changes, most important first, each tied to an exchange of this bout. End the file with the line: VERDICT END
   Then stop. Do NOT commit anything: the main session collects the file.

## Rules for you
- Decide every exchange yourself from what the tool shows. No scripts that pick cards, no reading of code.
- Nothing opens on the monitors. No browser, no image viewer.
- Do not ask questions: nobody can answer this chat. Decide and carry on.
- Edit no file of the repo. Other work runs in the same checkout.

## Feedback loops
None built: you only play. One to watch: the kickboxer's kick-then-punch and your Check the Kick read each other - say in
the verdict whether repeating a winning card was punished.

## Contract
- OWNS: none in the repo (the bout folder is E:/FightCamp/tmp/octcup4/r25k_claude_v_ziva)
- RED_TEST: none (a playtest)
- REGRESSION: none
- VISUAL: none

## Prior research
None to read before playing (a player plays cold). ## What would a human do?
A boxer facing a kickboxer studies the man in front of him during the bout, not the rulebook's source.

## Prefab check
None: nothing is built.
