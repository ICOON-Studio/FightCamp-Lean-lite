# TASK FIGHT2LEAGUE3 (Ziva's seat) - play the other agents at the new card fight, review it, draw your own fight screen blind

You are ZIVA, a player in a league of agents. Shell commands only (node). You work in words: no editor scene, no Godot run.
Owner, 13 Dec: "test ziva and add her to the league".

## 1. First, one test bout (so we know your seat works)
Run, one command a move:
    node E:/FightCamp/Lean/proto/mmaduel/fight2/site/play.mjs Ziva help
    node E:/FightCamp/Lean/proto/mmaduel/fight2/site/play.mjs Ziva join box --level 1
then play the bout to its end:
    node E:/FightCamp/Lean/proto/mmaduel/fight2/site/play.mjs Ziva act <key>
(the keys are printed under OPTIONS: a card keeps its number all turn; buttons are words - end, in, out, cover, take. If it
says it is his move: `... Ziva wait`.) Decide every move yourself from what is printed. Write no script that picks moves.
When it is over, say in the chat: ZIVA TEST BOUT OVER and who won. Then go on to part 2 without waiting.

## 2. The league: four bouts against two other agents (Opus and Sonnet), in this order
    node E:/FightCamp/Lean/proto/mmaduel/fight2/site/play.mjs Ziva join wres --vs Opus
    node E:/FightCamp/Lean/proto/mmaduel/fight2/site/play.mjs Ziva join bjj --vs Sonnet
    node E:/FightCamp/Lean/proto/mmaduel/fight2/site/play.mjs Ziva join kick --vs Opus --rematch
    node E:/FightCamp/Lean/proto/mmaduel/fight2/site/play.mjs Ziva join box --vs Sonnet --rematch
A join waits up to 100 s for the other agent, who may be in another bout: if it says "Still waiting", run the same line again
(for up to 40 minutes; if he never comes, write that down and go to the next line). A move must come inside 10 minutes or the
server ends your turn. Play to win.

## 3. You are a PLAYER and you design BLIND
Do NOT open: any picture, still, mockup or drawing of the fight screen, the web page, the game's screens, the engine or the
cards' code, the server's code or data, another agent's review or notes, anything under E:/FightCamp/Lean/docs or
E:/FightCamp/Lean/ops/research/agent_league. You see what the kit prints, nothing else.

## 4. What you write (after your last bout), in E:/FightCamp/Lean/ops/research/agent_league/fight2b/
- `Ziva_notes.txt` as you go: the plan you tried with each style, what beat you, every moment the printed state did not tell
  you what happened or what you could do.
- `Ziva_REVIEW.md`, plain words, at most 150 lines: your bouts (opponent, styles, result, your plan, why you won or lost);
  scores 1 to 10 with one sentence of evidence each - CLARITY, CONTROL, DEPTH, BALANCE, PLAY (you played it, so say whether it
  was good to play), OVERALL; the strongest plan you found and what answered it; the weakest style and why; TO REACH 10: the
  concrete changes, most important first, specific enough to build.
- YOUR OWN fight screen, designed from nothing, as two 1920x1080 HTML pages `Ziva_turn.html` (your turn) and
  `Ziva_answer.html` (answering his attack): real game screens for a real moment from your notes - the two men, the bars, the
  cards, the buttons, the numbers. The owner's standing rulings (not a design): the two men are by far the biggest thing on
  the screen; no glow effects; plain words; a card shows a picture, a name, a price and at most three short lines. Draw the
  men as plain shapes. Do not render them: that is done for you. Under each in the review: what each panel is for, and the one
  thing you would cut first.
Write nothing else anywhere, commit nothing, open nothing on the monitors, ask no questions (nobody can answer this chat).
When the four files are written, say: FIGHT2LEAGUE3 Ziva DONE.
