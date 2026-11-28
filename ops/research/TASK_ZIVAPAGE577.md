# TASK ZIVAPAGE577 - play the SCRIPT YOUR FIGHTER page (limb.html) and rate it (S577)

Kind: playtest. Model: Ziva Smart. Discipline: boxing (a card fight). Seat: Ziva's own chat (shell commands only: node, sleep;
no Godot scene, no editor change).

## The owner's words (S577)
"playtest it with ziva" (the new ROPES row on the page), then: "i want you and ziva to rate it on balance, fun, depth,
clarity and propose improvements and ideas". And: "have the playtesters provide solutions, report bugs and rate the current
build after they play it and suggest ideas".

## What this is
The PAGE the owner plays: E:/FightCamp/Lean/proto/twohands/limb.html (version on the top right). Last time you played the
rules through a text tool; this time you play the page itself, as a player would, against the page's own opponent (a bot).
Each roll you set TWO actions - for each: LEGS (step out / stay / step in), BODY (lean back / upright / lean in) and HANDS
(one card) - then ROLL, then NEXT EXCHANGE to see each exchange turn over. PLAY TO WIN. Do NOT read the page's code or the
tools' source.

## How you play (from E:/FightCamp/Lean)
Your folder: E:/FightCamp/tmp/limbpage_ziva
1. `node proto/twohands/tools/limb_page.mjs start E:/FightCamp/tmp/limbpage_ziva me=silk him=truck seed=57`
   It prints the screen in words and saves a screenshot (look_<n>.png). If you can view images, open a screenshot now and
   then (at least the first one, one after a roll, and the last one) - the owner judges the LOOK too.
2. Click what a player clicks, by its words: `node proto/twohands/tools/limb_page.mjs click E:/FightCamp/tmp/limbpage_ziva "<words>"`
   e.g. "slot 1", "step in", "lean in", "jab" (a card by its name), then "slot 2" and the same for
   action 2, then "roll", then "next exchange"
   until it says "plan your next 2". Tooltips: `... hover <dir> "<words>"`. Every click prints the new screen.
3. Play ONE whole bout (to a KO or the last bell). Then `node proto/twohands/tools/limb_page.mjs stop E:/FightCamp/tmp/limbpage_ziva`.
4. Write E:/FightCamp/tmp/limbpage_ziva/PAGE_ZIVA.md, at most 650 words:
   (1) RATINGS 1-10, one line each with its reason: BALANCE, FUN, DEPTH, CLARITY (can a new player tell what to do and what
   happened?); (2) the ROPES row (room to the ropes): did you see it change, did it change a decision of yours?; (3) BUGS:
   anything the page did that its words or tooltips do not say, each with the moment and your fix (or "none seen");
   (4) IMPROVEMENTS: the five changes that would raise the four ratings most, most important first, each specific enough to
   build; (5) IDEAS: up to three of your own, each with the problem it solves; (6) BUILD: one line, 1-10 as a game you would
   play again. Every problem you name comes with your solution. End the file with: VERDICT END. Then stop. Commit nothing.

## Rules for you
- Decide every roll yourself from what the screen shows. No scripts that pick actions, no reading of code.
- Nothing opens on the monitors (the page runs headless). Do not ask questions: nobody can answer this chat.
- Edit no file of the repo.

## Feedback loops
None built: you only play.

## Contract
- OWNS: (none in the repo; your folder is E:/FightCamp/tmp/limbpage_ziva)
- RED_TEST: none (a playtest)
- REGRESSION: none
- VISUAL: (the page's look is rated by the player)

## Prior research
None to read before playing (a player plays cold). ## What would a human do?
Play the page as the owner would, then say what was unclear. ## Prefab check
None: nothing is built.

## VISUAL GATE
None for 3D: a 2D page; the player's screenshots are the check.
