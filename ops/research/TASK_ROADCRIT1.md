# ROADCRIT1 - two fresh critics on the design behind the fight: THE ROAD (S592)

Kind: critic
Model: claude-opus-5-5 (critic A, code-checked) and claude-fable-5-2 (critic B, design and play)
Discipline: boxing (Puncher's Chance)
Read first: ops/research/WORKER_S566.md (how a console worker works in this checkout: commits by pathspec, no questions,
nothing on the monitors, the watchdog before heavy runs), then ops/research/CRITIC_PACK.md (the top block: what every critic
must return) and ops/research/CRITIC_ACCESS.md.

## What you judge
`ops/research/RUNDESIGN1_MAP.md` and its one mock-up `ops/previews/s591_rundesign1/fight_week.png` (open it with the file
tool; its page is `fight_week.html` beside it) - what the player of Puncher's Chance does BETWEEN bouts: a road of 7 bouts
with a career's face (a ladder, a record, a rival, a belt), an offer of three opponents, one fight-week card of three,
what goes when the hand is full, hurt carried to the next bell.
The fight it wraps is the one the owner plays today: `proto/twohands/fight4.html` (rules
`proto/twohands/core/fight4_rules.mjs`, bots `fight4_bots.mjs`, habits `fight4_habits.mjs`; design
`docs/superpowers/specs/2026-12-01-fight4-open-exchange-design.md`).

You are a FRESH critic. Do NOT open: `docs/RUNDESIGN1_RESULT.md` (the author's reasons and his own recommendation), any
`*CRIT*` result page, NEXT_SESSION_PROMPT.md, the S591 digest. Judge as a senior designer who has shipped run-based card
games and a sports career game.

The owner's bar: a mechanic stays only with 8+ on DEPTH and 8+ on PLAY (fun) from critics. Balance comes first for him:
give BALANCE RISK first.

## Critic A (Opus, CODE-CHECKED) -> ops/research/ROADCRIT1_A.md
1. Read the map, then `fight4_rules.mjs` (in windows: it is long - newGame, POOL, TUNE, the card list, odds) and
   `fight4_bots.mjs`. Check every number in the map's section 0 ("what one change between bouts is worth") that you can
   reproduce: a hand with one more card, one attribute point, a head bar that starts at 80%. Write a scratch script in
   E:/FightCamp/wt_tmp/ROADCRIT1/ that imports the rules and bots (do not edit the repo's files), 240 bouts a cell, the
   watchdog first (`powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`; RED = wait).
   List the numbers that do not reproduce.
2. THE FEEDBACK LOOPS: find a strategy that always wins a road - always REST, always LEARN, always the dangerous man,
   always the tune-up, the same card every road. Play at least two of them as a scripted road of 7 bouts over 200 roads
   with the house bot in the ring, and give the share of roads that reach the belt against a player who picks at random.
   A choice that is right more than 70% of the time is not a choice: name it.
3. What the map says the fight reads from a road state (hand list, attributes, a start head %): is each already possible
   in the rules as they are, and what is missing.

## Critic B (Fable, DESIGN AND PLAY) -> ops/research/ROADCRIT1_B.md
1. LIVE ONE BOUT FIRST, as a player: read one whole logged bout
   (`node proto/twohands/core/fight4_sim.mjs n=1 seed=30 level=1 ids=silk,iron log=1 lines=0 > E:/FightCamp/wt_tmp/ROADCRIT1/b_bout.txt 2>&1`)
   and look at the real screen as shots: `python proto/twohands/tools/fight4_page_play.py E:/FightCamp/wt_tmp/ROADCRIT1/shots 1920 945 60 7`
   (it plays the page headless and saves pictures; the page server is http://127.0.0.1:8797 - if the script cannot reach
   it, read `proto/twohands/fight4.html` instead and say so). Open four of the shots.
2. Then read the map and the mock-up. Walk ONE road on paper from bout 1 to the belt night, writing each choice you make
   and why. Which decision between bouts did you think about longest, which did you click without thinking? Name the dead one.
3. For each decision (the offer, the week, what goes, the belt night): does the choice SHOW in the next fight, and could
   you tell in the fight that you chose well or badly?
4. The road against a career (one fighter for many evenings) against a stable (a gym with several fighters): which would
   make you start the next one tonight, and why. The first five minutes of a new player. The seconds and clicks between
   two bouts.
5. The mock-up as a screen: is it a picture of the moment with the choices as cards (at most four plain facts a card),
   is anything cut, is any text explaining a rule that a tooltip should hold.

## Both: the page you write (at most 900 words)
1. BALANCE RISK 1-10 (10 = no always-right choice visible) and the strategy you would try to break it with.
2. DEPTH 1-10 and PLAY (fun) 1-10 - for the week between bouts, and for the whole road.
3. Which options between bouts are missing, which are useless, and what each changes.
4. THE CHANGES THAT TAKE IT TO 10/10 (owner S405): most important first, each specific enough to build, each naming the
   problem it solves.
5. Your 10/10 drawn (owner S411): ONE 1920x1080 HTML page of the FIGHT WEEK screen as you would make it, saved as
   `ops/research/roadcrit1/<A|B>_10.html`, rendered with `python tools/render_mockup.py ops/research/roadcrit1/<A|B>_10.html`
   (the PNG lands beside it; open it with your file tool and fix what is cut or unreadable). Little text; a decision is a
   picture with cards, never rows of key and value.
6. Last line: `ROADCRIT1-<A|B> DONE`. Commit your own files by pathspec (`git commit -m "<message>" -- <files>`) and push.
   Then stop.

## Feedback loops
None: a critic run changes no rule and no file outside its own pages.

## Contract
OWNS: ops/research/ROADCRIT1_A.md, ops/research/ROADCRIT1_B.md, ops/research/roadcrit1/ (each critic only its own letter)
RED_TEST: none (a critic page)
REGRESSION: node proto/twohands/core/fight4_check.mjs stays `FIGHT4_CHECK ok=105 bad=0` (you edit no rules)
VISUAL: the rendered 10/10 picture, opened by the critic

## Rules
- The game is called Puncher's Chance. Plain words, no jargon the owner would not know.
- Do not edit the map, the mock-up, the rules, the bots or the page. Do not ask questions; decide and write why.
- Nothing opens on the monitors (no browser, no viewer). render_mockup.py and fight4_page_play.py run headless.
- The other critic works in the same checkout at the same time: touch only your own files, commit by pathspec.
