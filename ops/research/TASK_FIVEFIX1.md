# TASK FIVEFIX1 - the critics' five fixes, the rest of them: fewer clicks, why you lost, a gentler first bout, the strikers' dead turns, the range sentence (S608)

Kind: page + game build, one rules probe (item 4). Model: Opus 5.5, high. Discipline: game UX, card-game design, balance.
Seat: console or Agent SDK worker (PC). Starts AFTER TOURNEY1B is merged (TEST 1.6 + the second answer on main).
Read first: `docs/review608/SUMMARY.md` and the three reviews (the critics' own words and stills), `docs/TOURNEY1_RESULT.md` +
`docs/TOURNEY1B_RESULT.md` (dead turns measured; what TEST 1.6 already fixed), `docs/ANSWER3_RESULT.md`, the page
(proto/mmaduel/web: turnui.mjs, board.mjs, play.mjs, hud.mjs, show.mjs, gauntlet.mjs, words.mjs, help.mjs) and its game port
(scripts/ui/mmaduel/*), memory rules: no glow, little text + tooltips, nothing near the fighters, a decision screen is a scene.

## Why (the owner, S608)
Board Q-S294-439 "Critics agree on five fixes: no dead turns, hint on each ?, fewer clicks, why-you-lost, gentler first bout. Build
them?" - his answer: **"Yes, build all five"**. TEST 1.6 (TOURNEY1/1B) already does part of two: the hint (each ? says STRIKE or
GRAPPLE) and dead turns for the grapplers and the guard bottom. This task builds the rest.

## Do (page first, then the same in the game; every item checked by check_web and the game's screen test, red on main first)
1. FEWER CLICKS (all three critics; TOURNEY1 measured 6.6 clicks a turn): your hand visible on screen; ONE click on a card puts it
   on the strip at the target you last clicked (or asks the target only when it is ambiguous); no "drop one" stop - cards that cannot
   be played where you stand do not count to the hand's 7 (or the oldest drops, said in the log); his rest / no-attack turns play
   themselves (no click); the opening show and the round card skip on a click (and Space); SPEED remembered between bouts. Target:
   a standing turn in 4 clicks or fewer - measure it on the page's own flow (TOURNEY1's play_tourney.py) before and after.
2. WHY YOU LOST (Ziva, Arena): the end card shows each judge's rounds (10-9 / 10-8) and damage by round, and ONE plain line from the
   fight's own log on why ("he beat you with takedowns: 6 landed, your deck has 1 sprawl"; "you were out of breath in 9 of 24
   turns"); the fight log one click away. The Gauntlet's loss card the same, and its reward pick leans to the answer that line names.
3. A GENTLER FIRST BOUT (Ziva, Arena): the very first bout on a fresh save is against the one-step bot (GREEDY), with a 3-step coach
   overlay on turn 1 only (click his head / click a card / GO), off after bout 1, re-openable in HOW TO PLAY; the pick screen says who
   reads ("the computer reads its hand"); a DIFFICULTY setting in Settings (Learner = GREEDY, Fighter = LOOKAHEAD, the default after
   bout 1).
4. NO DEAD TURNS FOR THE STRIKERS (TOURNEY1: a striker standing at the wrong range holds one strike ~70% of turns; a free Jab for all
   made the strikers 62%): a DECK answer per striker measured on READCARD1's instrument v TEST 1.6 + rulings, grid search, the 10 gates
   and the dead-turn count (e.g. a range-closing strike for the Boxer at Long, a long kick for the Kickboxer at Close, or a cheap step
   in the basics) - what keeps every gate and cuts the strikers' dead turns goes into TEST 1.6 (TEST 1.7 if it changes TEST 1.6's
   numbers); LIVE unchanged without his yes.
5. THE RANGE SENTENCE (Arena's #1, "the screen tells the reason"): at the top of the left panel on every turn, the same words in the
   same place: "You are at MID. Your cards reach: Jab, Cross. Nothing of yours reaches LONG." - from the page's own whyNot / reach data.

## Feedback loops
- Item 4: more playable cards -> more attacks -> more damage -> more finishes: capped by the strip (3), breath, the round count;
  finishes 45-60%. One-rep trial (50 bouts, one striker pair) before the full instrument.
- Items 1-3, 5: none (screen, input, a first-bout setting); the first-bout bot is a setting, not a rules change.

## VISUAL GATE
Page and game, 1920x1080, opened (file tool only, nothing on his monitors): a turn with the visible hand and the range sentence, the
first-bout coach, the end card with the why line, the Gauntlet loss card; nothing cut by the screen bottom; no glow.

## Not allowed
LIVE rules unchanged without his yes; rules_v14 / v15 files unchanged. No generated art, no Ludo, no glow, nothing near the fighters.
Never `git add -A`. Do not touch the fighters' frames (MMAGEAR1) or the knockdown banner (COMEBACK2).

## Work
The EXISTING worktree `E:/FightCamp/wt/combo1` (TOURNEY1B is merged): `git fetch --no-write-fetch-head origin`, then `git switch -c
fivefix1 origin/main` there.

## Contract
- OWNS: proto/mmaduel/web/ (turn UI, hand, end card, coach, settings, words, help, version), proto/mmaduel/engine/fivefix1/,
  proto/mmaduel/engine/check_fivefix1.mjs, content / rules TEST files (item 4), scripts/ui/mmaduel/, scripts/rules/mmaduel/ (item 4
  data), tests/mmaduel_screen_test.gd, docs/FIVEFIX1_RESULT.md, docs/fivefix1/
- RED_TEST: proto/mmaduel/web/check_web.mjs new checks (clicks a turn, the range sentence, the why line, the first-bout bot) red on main
- REGRESSION: check_web v14 / v15 / v16, check_v12..v15, check_answer3, check_tourney1, mmaduel match / screen / data_sync, golden_path
- VISUAL: docs/fivefix1/*_web.png, *_godot.png (opened)

## Result
`docs/FIVEFIX1_RESULT.md`: per item what changed and its check; clicks a turn before / after; item 4's arm table; the stills. Last line
`FIVEFIX1 DONE`.

## Prior research
REVIEW608, TOURNEY1/1B, DECKREF1 (how Slay the Spire / Breachway keep turns live: always-playable basics, energy, the hand on
screen), DESIGNREV1, ANSWER3, READCARD1.

## What would a human do?
Take the reviewers' shared list, make the turn quicker to play and honest about why, give a new player a softer first fight, and fix
the strikers' empty hands with a measured deck change.

## Prefab check
None: our own page, engine and port.
