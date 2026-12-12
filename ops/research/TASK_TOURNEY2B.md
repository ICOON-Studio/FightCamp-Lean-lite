# TASK TOURNEY2B - AI players play runs of the new fight by hand, for the HUD (S620)

Kind: playtest of the web page (a driver script + stills + a review; NO change to the engine or the page).
Model: claude-opus-5-5 or the seat's best. Discipline: UX review, QA.
Seat: one player per copy of this brief (a Claude console worker on the PC; Antigravity on the PC). Each player gets its own
name (P1, P2, P3) and its own folder `docs/tourney2/<name>/`.

## Why (the owner, 12 Dec, word for word)
"would it be a good moment to play tournament after the wrestler rebalance to see where balance stands and improve hud etc ?" -
then "Queue the tournament". This is the HUD half: you PLAY, looking at the screen, and write down every moment the screen did
not tell you what happened or what you could do. (Bots measure the balance in TOURNEY2A.)

## Read first, and only this
- ops/research/CRITIC_PACK.md and ops/research/CRITIC_ACCESS.md (the whole game, as every critic gets it).
- docs/fight2/TEST33_S619.md, section "What changed on the page" (what the last version added).
You are a PLAYER: do not read the engine, the cards' code or the page's code to decide a move. You may read the screen, the
tooltips, the log on the screen and the list of cards the page itself shows.

## How you play (nothing opens on the monitors: headless only)
1. The page is served at http://127.0.0.1:8797/mmaduel/fight2/web/index.html (if that port does not answer, serve `proto/` on
   a free port with `python -m http.server <port> --directory proto --bind 127.0.0.1` in the background, and stop it by its PID
   when you finish). A run: `...index.html?run=<box|kick|wres|bjj>&seed=<n>`.
2. Your driver, written once: `docs/tourney2/<name>/play.py` (python + playwright, headless Edge, 1920x1080; copy the launch
   lines of proto/mmaduel/web/playtest.py). It keeps ONE page open across calls (a small local loop reading commands from a
   file or stdin is enough) and has four commands, nothing cleverer:
   `shot <file.png>` (a screenshot), `text` (the visible text of the page), `hover <css>` then `shot` (a tooltip),
   `click <css>` (the page's own buttons and cards: `[data-u="<n>"]` a card, `button[data-o="<name>"]` a button,
   `[data-pick]` a choice). No call into the page's JavaScript state, no engine import: what a mouse can do.
3. EVERY decision: take a still, open it with the file tool, decide from what you SEE, click. Before each click append one
   line to `docs/tourney2/<name>/why.txt`: bout, turn, what you saw, what you chose and why, and - when it applies - a line
   starting `UNCLEAR:` with exactly what the screen did not tell you (what happened, why a card is grey, what a number means,
   what the other man just did, what a button will do, where to look).
4. Play TWO whole runs (four bouts each, a lost bout is fought again, stop a run after three losses in a row): the style you
   are given first, then a second style of your choice. Use the rewards as a player would. Also once: the phone size
   (375x812 and 812x375): one bout, stills of every screen, note what is cut or too small to press.

## What you write: `docs/tourney2/<name>/REVIEW.md` (plain words, at most 900 words + the tables)
1. Your two runs: per bout the result, rounds, how it ended, your health left.
2. THE MOMENTS (the reason this task exists): every `UNCLEAR:` line grouped by kind, each with its still's file name, counted,
   the worst first. For each: what the screen showed, what you needed, where on the screen it should be.
3. Defects: anything wrong on screen (cut, overlapping, a wrong number, a button that did nothing), with the still, the seed
   and the turn. Severity: blocks play / wrong on screen / cosmetic.
4. Scores out of 10, one line each: CLARITY (do I always know what happened and why), CONTROL (do I always know what I can
   do), LOOK, DEPTH (were there real choices), PLAY (you played it, so say how it played), OVERALL.
5. TO REACH 10/10: the concrete changes, most important first, specific enough to build ("under the hand, one line: ...").
6. YOUR 10/10, DRAWN: one 1920x1080 HTML page of the fight screen as you would have it (`docs/tourney2/<name>/ten.html`,
   rendered with `python tools/render_mockup.py`), no glow, plain words, numbers first; link the picture.
Last line `TOURNEY2B <name> DONE`.

## Rules for you
- Nothing opens on the monitors: headless browser only, images opened with the file tool only.
- Do not ask questions: decide and carry on. Edit nothing outside `docs/tourney2/<name>/`. Other workers share this checkout:
  commit only your folder by pathspec (`git add -- docs/tourney2/<name>` then `git commit -m "S620 TOURNEY2B <name>: runs and review" -- docs/tourney2/<name>`), never `git add -A`, never push.
- Stills: keep at most 60 (the ones a finding points at + one per screen); delete the rest before the commit.

## Feedback loops
None built: you only play. One to watch while playing: a plan that wins makes you repeat it - say in the review whether the
opponent of the next level punished it.

## Contract
- OWNS: docs/tourney2/<name>/
- RED_TEST: none (a measurement)
- REGRESSION: tests/fight2_rules_match_test.gd (the engine and its fixtures are not edited)
- VISUAL: docs/tourney2/<name>/ten.png (your 10/10) and the stills your findings point at

## Prior research
TEST33_S619 (his words on TEST 3.2: "make clear indication for lock-in in the hud . i can't play anything here"), REVIEW608
(three critics on the old page: the screen must tell the reason, no dead turns), his rules for the screen: every no-effect
state says why on screen; every label on a card is explained in its tooltip; effects and icons, not sentences; no glow.

## What would a human do?
A playtester plays the run cold with a notebook beside the keyboard and writes down each moment he had to guess.

## Prefab check
None: nothing is built but a 40-line driver, copied from proto/mmaduel/web/playtest.py's launch lines.
