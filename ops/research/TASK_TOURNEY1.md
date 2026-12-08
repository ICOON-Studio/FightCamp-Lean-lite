# TASK TOURNEY1 - a small tournament on the fixed build: play, rate, bug-test, then improve the decks and the fight (S608)

Kind: playtest + measured improvement (probe, then page / rules). Model: per seat. Discipline: game balance, card design, QA.
Starts only after REVIEWFIX1 is merged and published (page v0.607.6+ online, the .exe exported).

## Why (the owner, S608, word for word)
"let me know when the fixes are on , so you can play a small tourney and rating/butesting and improving the decks and the fight".
Before it: REVIEW608 (docs/review608/SUMMARY.md) - three critics 5 / 6 / 6.5 of 10, 3 wins in 26 bouts; they agree on: the screen
tells the reason, no dead turns, a hint on each ?, fewer clicks, why-you-lost, a gentler first bout (board Q-S294-439).

## Part A - the tournament (each player seat, HINT off, page v0.607.6+, 1920x1080, headless on the PC or the seat's own browser)
- Every seat plays the SAME bracket so the seats compare: each of the four fighters once on LIVE 1.4 v a fixed opponent cycle
  (Boxer v Wrestler, Kickboxer v BJJ, Wrestler v Kickboxer, BJJ v Boxer), the same four on TEST 1.5 = 8 bouts, then one Gauntlet run
  (as far as it goes). Seeds: TOURNEY1_<seat>_<n> where the page takes a seed (bout No.).
- Per bout, a row: fighters, rules, seed, result, rounds, damage each, Reads spent, answers used, DEAD TURNS (turns where you had no
  playable attack or only one), clicks a turn, the moment you understood or did not.
- Score sheet exactly as REVIEW608 (LOOK, CLARITY + FIRST FIVE MINUTES, DEPTH, BALANCE, SPEED, PLAY, OVERALL) so before / after compare.
- BUGS: every defect with the seed, the turn, a still, expected v seen. Severity: blocks / wrong on screen / cosmetic.

## Part B - improve the decks and the fight (measured, never by hand bars)
1. From Part A and REVIEW608, each seat proposes at most 3 DECK changes (a card added / cut / its numbers, per fighter) and at most 3
   FIGHT changes (a rule), each with the problem it answers (a dead-turn count, a matchup %, a confusion) - in that order.
2. The measuring seat (a Claude worker on the PC) runs every proposal as a flag-gated arm on the READCARD1 instrument v the control
   (today's rules + rulings), with a grid search for the best fixed plan (never hand bars): the 10 release gates, fighters' win rates
   per matchup, Read premium, thinking premium, finishes %, DEAD TURNS per bout (new measure: count turns where a fighter's legal
   attacks are 0 or 1), clicks a turn on the page's own flow.
3. Candidates the critics already agree on are measured first: NO DEAD TURNS (3 always-playable cards per fighter per position /
   start range - a stand-up / posture card for a striker in a guard, a jab and a shot for a grappler on his feet), A HINT ON EACH ?
   (the kind or "possible: X / Y"), a FREE READ A ROUND.
4. What keeps every gate and cuts dead turns goes into a TEST rules set (rulings or rules_v16 as the page's TEST 1.6) - never into LIVE
   without his yes; the page and the game show it; check_web, the match tests green; version + changelog.
5. A second short tournament (Part A again, 4 bouts a seat) on TEST 1.6 - before / after table for him.

## Seats
- Part A players: a Claude worker on the PC (Fable 5.2 or Opus, headless Edge via the page's own clicks), Ziva (the page in a
  headless browser on its machine, or the .exe on the hidden desktop), Arena (the code mirror, as in REVIEW608).
- Part B measuring and building: one Claude worker on the PC (engine + page + port), after Part A's proposals are in.

## Feedback loops
- More playable cards -> fewer dead turns -> more attacks -> more damage -> more finishes -> shorter bouts: capped by the round count
  (3 x 4 turns), the strip (3 places / 3 points) and breath; finishes must stay 45-60%.
- A hint on each ? -> more right answers -> fewer hits land -> longer bouts -> more turns -> more answers: capped by one answer a turn
  (two after a Read if ANSWER3 lands) and readsMax 3.
- A one-rep trial (50 bouts an arm on one pair) before the full instrument; stop on a bout that does not end or a fighter at 0 legal
  cards after the change.

## Not allowed
No LIVE rules change without his yes. No change to the measured rules files without a flag / TEST set. No generated art, no glow.
Never `git add -A`. Nothing opens on his monitors. Do not touch GROUNDART1 / MMAGEAR1 files.

## Contract
- OWNS: docs/tourney1/, docs/TOURNEY1_RESULT.md, proto/mmaduel/engine/tourney1/, proto/mmaduel/engine/check_tourney1.mjs,
  (Part B, after the arms pass) proto/mmaduel/engine/rules_v16.json + content_v16.json or rulings.json TEST keys, the page's rules picker
  and words, the GDScript port's data files
- RED_TEST: proto/mmaduel/engine/check_tourney1.mjs (dead turns counted per bout; red on main if any fighter has a dead-turn rate
  over the bar the result sets from Part A)
- REGRESSION: check_v12..v15, check_answer2, check_web v14 / v15, the mmaduel match tests
- VISUAL: docs/tourney1/before_after.png (the score sheet + a turn screen, before / after)

## Result
`docs/TOURNEY1_RESULT.md`: the bracket table per seat, scores before (REVIEW608) / after, the bug list (fixed / open), each proposal
with its measured result and kept / dropped, the TEST 1.6 changes, the second tournament. Last line `TOURNEY1 DONE`.

## Prior research
REVIEW608 (three reviews + SUMMARY), READCARD1 (instrument, gates), ANSWER2 / ANSWER3 (answers), DESIGNREV1 (five designers: a hint on
each ?), DECKREF1 (what the genre's best do with dead turns: Slay the Spire's always-playable basics), V15MIX1, GUARDPOOL1, SIGNATURE1.

## What would a human do?
A design team plays a short internal tournament on the new build, logs every bug with a seed, and changes the decks only where the
numbers and the dead-turn count agree, then plays again to see the difference.

## Prefab check
None: our own engine, page and instrument.
