# TASK REVIEW609 - the second critic round: rate the FIXED build of Puncher's Chance + the beginner measures (S609; S610: on v0.609.9 = LIVE 1.9 + TEST 2.0 + the PUSH tell)

Kind: critic review (play + judge; no code change). Model: per seat. Discipline: game design critique (card battlers / fighting
games), UI and art direction.
The owner (S608): "check the board and have the agents review and rate the current build" - round 1 scored 5 / 6 / 6.5; the
fixes it asked for are built. His order: a second critic round at 7+ and his own play-through, then the fight is locked.
His designer (docs/S608_RECONCILIATION_AND_NEXT_WORK.md section 8): "Treat beginner accessibility as a measured issue".
Use FRESH seats or fresh chats (never one that wrote REVIEW608).

## Read first (facts, never someone's verdict)
- `ops/research/CRITIC_PACK.md`: the top rules box (what every critic returns) and the LAST section "Added S608: PUNCHER'S CHANCE
  NOW" (the game as built). Ignore the gym-career sections: the career is shelved and nothing is judged by fit to a gym sim.
- The page's own HOW TO PLAY (main menu) and every hover tip.

## The build (two homes of the same game - say which one each remark is about)
1. THE WEB PAGE (v0.609.9 or later - the version shown on its menu; the spec the game copies): http://127.0.0.1:8797/mmaduel/web/mmaduel.html on the PC, or online
   https://punchers-chance-test.onrender.com/mmaduel/web/mmaduel.html. Intro, menus, art, sounds, the show, THE GAUNTLET.
2. THE .EXE, `E:/FightCamp/Lean/Builds/FightCamp.exe` (title -> PUNCHER'S CHANCE), matched to the page (same version number).

## Do
1. PLAY: your FIRST bout exactly as a new player gets it (fresh save / cleared site data: the simpler computer + the coach), then at
   least 3 whole bouts with three different fighters (one striker, one grappler) on LIVE 1.9 (the cage, the off-range price), one on TEST 2.0
   (1.9 + knockdowns worth more), HINT off; then 2 bouts of THE GAUNTLET (or as far as it goes). Note each bout: fighters, result, rounds, the moment you
   understood (or did not) what to do. Then the .exe from its stills (seats on the PC may run it only on the hidden desktop:
   `python tools/hidden_desktop.py run --timeout=600 Builds/FightCamp.exe`; never on his monitors).
2. SCORE each out of 10, with one line of why:
   LOOK (art, layout, readability at 1920x1080) / CLARITY + THE FIRST FIVE MINUTES (does a new player know what to do and why)
   / DEPTH (real decisions each turn; does reading him beat guessing) / BALANCE (fighters, finishes, no farmable plan - from play,
   say how sure you are) / SPEED (turn pace, clicks per turn, waiting) / PLAY (fun - only because you played it; say how many bouts)
   / THE .EXE v THE PAGE (how far the game is behind its spec) / OVERALL.
2b. BEGINNER MEASURES (count them while you play, a table): first bout finished? won? minutes to finish it; cards you tried
   that the game refused (count) and whether its reason told you why (yes / no each); hints or HOW TO PLAY opened (count);
   clicks a turn (count 5 turns); turns where you had nothing worth playing (count, and at which range).
2c. KNOCKDOWNS: every knockdown you saw - who was ahead, what the downed man could still do after he rose, did it change the bout.
3. MISSING / USELESS: which options a screen is missing, which are useless, and what each option changes (the owner's S403 rule).
4. TO REACH 10/10: for every score under 10, the concrete changes that take it to 10, most important first, each specific
   enough to build (not "improve feedback": say what appears where, when). Rank the top 5 across all scores.
5. DRAW YOUR 10/10: one self-contained HTML page, 1920x1080, of the fight screen as it would look at 10/10 (your own drawing, CSS /
   SVG only, no external images, no generated art). Seats on the PC render it: `python tools/render_mockup.py <file>`.

## Rules
- Facts from the build only; do not read earlier critics' scores (docs/review608/) or docs/*_RESULT.md verdicts before scoring.
- Nothing opens on the owner's monitors. No code or asset change. Plain words, no jargon.
- The game's name is Puncher's Chance.

## Output
`docs/review609/REVIEW609_<SEAT>.md` (scores table first, then the play notes, missing / useless, to-reach-10, top 5) and
`docs/review609/REVIEW609_<SEAT>_10of10.html` (+ its .png where rendered). Last line `REVIEW609 <SEAT> DONE`.

## Contract
- OWNS: docs/review609/
- RED_TEST: none (a review)
- REGRESSION: none
- VISUAL: docs/review609/REVIEW609_<SEAT>_10of10.png

## Feedback loops
None: a review reads the build; nothing it writes feeds back into the game.

## Prior research
CRITIC_PACK (the game), DECKREF1 (four deckbuilders broken down: what the genre's best do in the first five minutes), DESIGNREV1
(five designers' proposals) and docs/S608_RECONCILIATION_AND_NEXT_WORK.md - read only AFTER scoring, to say which of their ideas
your top 5 agrees with.

## What would a human do?
A games reviewer plays several bouts with different fighters, writes what confused him and when, scores each part, and lists what
would make it a 10.

## Prefab check
None: a review.

## VISUAL GATE
A review changes no picture. Its 10/10 drawing is rendered at 1920x1080 and opened with the file tool (nothing on his monitors).

## Addendum S610 - the tournament (owner, Q-S294-449: "Yes, run it")
Judges: Ziva (the .exe, v0.609.10, prompt E:/FightCamp/tmp/ziva_review609_prompt.txt), Fable (a Fable 5.2 console, the page; after
the weekly reset Thu 10 Dec 16:00), Dola (TASK_REVIEW609_DOLA.md: design judge from the rules, numbers and stills; plays the local
page if its browser can). Players only, for the beginner measures (2b): Gemma (Ollama gemma4:12b) and Strata (Inkling-2-Mini) play
v the LEARNER through proto/mmaduel/engine/llmplay (rows E:/FightCamp/wt_tmp/LLMPLAY/<seat>.jsonl): refused attempts with the
engine's reason, gave-up turns, passes, Reads, answers. Every judge's improvement goes to the instrument before it becomes a TEST set.
