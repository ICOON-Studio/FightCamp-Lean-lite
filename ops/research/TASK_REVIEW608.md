# TASK REVIEW608 - review and rate the current build of Puncher's Chance (S608)

Status: DONE (S608, collected; S610 marked it so the visual-gate check stops listing a finished brief)

Kind: critic review (play + judge; no code change). Model: per seat. Discipline: game design critique (card battlers / fighting
games), UI and art direction.
The owner (S608): "check the board and have the agents review and rate the current build".

## Read first (facts, never someone's verdict)
- `ops/research/CRITIC_PACK.md`: the top rules box (what every critic returns) and the LAST section "Added S608: PUNCHER'S CHANCE
  NOW" (the game as built). Ignore the gym-career sections: the career is shelved and nothing is judged by fit to a gym sim.
- The page's own HOW TO PLAY (main menu) and every hover tip.

## The build (two homes of the same game - say which one each remark is about)
1. THE WEB PAGE v0.607.5 (the spec the game copies): http://127.0.0.1:8797/mmaduel/web/mmaduel.html on the PC, or online
   https://punchers-chance-test.onrender.com/mmaduel/web/mmaduel.html. Intro, menus, art, sounds, the show, THE GAUNTLET.
2. THE .EXE of 8 Dec, `E:/FightCamp/Lean/Builds/FightCamp.exe` (title -> PUNCHER'S CHANCE), at the page's v0.607.1 level: same
   rules and HUD, drawn stick figures, no art / menus / show / gauntlet yet. Stills of every screen, game beside page:
   `docs/mmaport3/*_godot.png` and `*_web.png`. Page art stills: `docs/mmaart1/still_*.jpg`, `docs/mmaart2/*_sheet.jpg`.

## Do
1. PLAY: at least 3 whole bouts on the page with three different fighters (one striker, one grappler), on LIVE 1.4 and one on
   TEST 1.5, HINT off; then 2 bouts of THE GAUNTLET (or as far as it goes). Note each bout: fighters, result, rounds, the moment you
   understood (or did not) what to do. Then the .exe from its stills (seats on the PC may run it only on the hidden desktop:
   `python tools/hidden_desktop.py run --timeout=600 Builds/FightCamp.exe`; never on his monitors).
2. SCORE each out of 10, with one line of why:
   LOOK (art, layout, readability at 1920x1080) / CLARITY + THE FIRST FIVE MINUTES (does a new player know what to do and why)
   / DEPTH (real decisions each turn; does reading him beat guessing) / BALANCE (fighters, finishes, no farmable plan - from play,
   say how sure you are) / SPEED (turn pace, clicks per turn, waiting) / PLAY (fun - only because you played it; say how many bouts)
   / THE .EXE v THE PAGE (how far the game is behind its spec) / OVERALL.
3. MISSING / USELESS: which options a screen is missing, which are useless, and what each option changes (the owner's S403 rule).
4. TO REACH 10/10: for every score under 10, the concrete changes that take it to 10, most important first, each specific
   enough to build (not "improve feedback": say what appears where, when). Rank the top 5 across all scores.
5. DRAW YOUR 10/10: one self-contained HTML page, 1920x1080, of the fight screen as it would look at 10/10 (your own drawing, CSS /
   SVG only, no external images, no generated art). Seats on the PC render it: `python tools/render_mockup.py <file>`.

## Rules
- Facts from the build only; do not read earlier critics' scores or docs/*_RESULT.md verdicts before scoring.
- Nothing opens on the owner's monitors. No code or asset change. Plain words, no jargon.
- The game's name is Puncher's Chance.

## Output
`docs/review608/REVIEW608_<SEAT>.md` (scores table first, then the play notes, missing / useless, to-reach-10, top 5) and
`docs/review608/REVIEW608_<SEAT>_10of10.html` (+ its .png where rendered). Last line `REVIEW608 <SEAT> DONE`.

## Contract
- OWNS: docs/review608/
- RED_TEST: none (a review)
- REGRESSION: none
- VISUAL: docs/review608/REVIEW608_<SEAT>_10of10.png

## Feedback loops
None: a review reads the build; nothing it writes feeds back into the game.

## Prior research
CRITIC_PACK (the game), DECKREF1 (four deckbuilders broken down: what the genre's best do in the first five minutes), DESIGNREV1
(five designers' proposals - read only AFTER scoring, to say which of their ideas your top 5 agrees with).

## What would a human do?
A games reviewer plays several bouts with different fighters, writes what confused him and when, scores each part, and lists what
would make it a 10.

## Prefab check
None: a review.
