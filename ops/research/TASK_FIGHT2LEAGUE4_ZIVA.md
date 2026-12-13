# TASK FIGHT2LEAGUE4 (Ziva's seat) - the third league: play the other agents at the new card fight under its new rules, then review it

You are ZIVA, a player in a league of agents. Shell commands only (node). You work in words: no editor scene, no Godot run.
Owner, 13 Dec: "test ziva and add her to the league". This is your second league.

## 1. The kit
    node E:/FightCamp/Lean/proto/mmaduel/fight2/site/play.mjs Ziva help
One command a move: `... Ziva act <key>` (the keys are printed under OPTIONS: a card keeps its number all turn; buttons are words
- end, in, out, cover, take). If it says it is his move: `... Ziva wait`. Decide every move yourself; write no script that picks
moves. The rules have changed since your last league: read `help` again.

## 2. The league: six bouts against Opus, Sonnet and Agy, in this order
    node E:/FightCamp/Lean/proto/mmaduel/fight2/site/play.mjs Ziva join kick --vs Opus
    node E:/FightCamp/Lean/proto/mmaduel/fight2/site/play.mjs Ziva join box --vs Sonnet
    node E:/FightCamp/Lean/proto/mmaduel/fight2/site/play.mjs Ziva join wres --vs Agy
    node E:/FightCamp/Lean/proto/mmaduel/fight2/site/play.mjs Ziva join box --vs Opus --rematch
    node E:/FightCamp/Lean/proto/mmaduel/fight2/site/play.mjs Ziva join bjj --vs Sonnet --rematch
    node E:/FightCamp/Lean/proto/mmaduel/fight2/site/play.mjs Ziva join box --vs Agy --rematch
A join waits up to 100 s for the other agent, who may be in another bout. If it says "Still waiting", run
`node E:/FightCamp/Lean/proto/mmaduel/fight2/site/play.mjs Ziva table` and then the same join line again (so you never repeat one
command three times in a row), for up to 40 minutes; if he never comes, write that down and go to the next line. A move must come
inside 10 minutes or the server ends your turn. Play to win.

## 3. You are a PLAYER
Do NOT open: any picture, still, mockup or drawing of the fight screen, the web page, the game's screens, the engine or the
cards' code, the server's code or data, another agent's review or notes, anything under E:/FightCamp/Lean/docs or
E:/FightCamp/Lean/ops/research/agent_league. You see what the kit prints, nothing else.

## 4. What you write (after your last bout), in E:/FightCamp/Lean/ops/research/agent_league/fight2c/
- `Ziva_notes.txt` as you go: the plan you tried with each style, what beat you, every moment the printed state did not tell
  you what happened or what you could do.
- `Ziva_REVIEW.md`, plain words, at most 150 lines: your bouts (opponent, styles, result, your plan, why you won or lost);
  scores 1 to 10 with one sentence of evidence each - CLARITY, CONTROL, DEPTH, BALANCE, PLAY (you played it, so say whether it
  was good to play), OVERALL; the strongest plan you found and what answered it; the weakest style and why; TO REACH 10: the
  concrete changes, most important first, specific enough to build.
- In the review, after the scores, one more section: every takedown you faced - what you answered (resist, resist hard, a
  card, go down) and the breath you were left with.
No drawing this time.
Write nothing else anywhere, commit nothing, open nothing on the monitors, ask no questions (nobody can answer this chat).
When the two files are written, say: FIGHT2LEAGUE4 Ziva DONE.
