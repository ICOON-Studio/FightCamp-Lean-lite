# TASK ANSWERROW1 - answers in their own row + no empty turns + two answers + range odds, measured (S610: REVIEW609's top 1-2 + the owner's two asks)

Kind: probe (engine arms + measurement; the page and game only after the numbers). Model: Opus 5.5, high. Discipline: rules design
on the JS engine (proto/mmaduel/engine), the KD20 instrument (kd20/measure_k20.sh + tables_k20.mjs).

## Why
REVIEW609 Fable (9 bouts, overall 6, docs/review609/fable/REVIEW609_FABLE.md section 5), top 1 and 2:
1. "The game throws away my answers": at 8 cards the game drops one by itself - 21 of 34 drops were answer cards, then the
   player loses to the attack they would have stopped. Fix: ANSWERS get their own row of 3 (not in the hand), and the player
   chooses every discard.
2. "No empty turns": 34 of 67 turns held at most one working attack (designer's split agrees: 57% on 1.6). Fix: a paid trade
   (1 point: put back up to 2 cards, draw 2) and ONE basic action per position (on top in his guard: try to pass; underneath:
   tie him up; at the wrong range: step, at a price).
The local players agree on the second (docs/review609/LLMPLAY_RESULT.md: range legality is the 2nd confusion).

## Do
1. Arms on LIVE 1.9 (and TEST 2.0 as a second base), flag-gated rule keys, the control unchanged:
   - AR: answers row (reaction cards go to a 3-place row when drawn; a 4th asks the owner which to let go - the bots choose by
     their belief; the hand holds the rest; the 8-card drop never takes from the row).
   - TR: the paid trade (1 point; put back up to 2, draw 2; once a turn).
   - BA: one basic action per position (three cards in `basics`, each legal in exactly one place; costs as the existing basics).
   - AR+TR, AR+BA, AR+TR+BA.
   - D2 (the owner, S610: "why i only play 1 card in defence ? is that balanced right ? why not defend more in the turn ?"): two
     answers every turn, the second paid with 1 breath (today: one, a Read earns a second - ANSWER3). ANSWER2 measured the free
     second on v14: used in 1 of 8 of his turns, almost always Basic Cover - so test it WITH the answers row (AR+D2), where real
     answer cards are on hand, and say how often the second answer is a specialist.
   - RB (the owner, S610: "i played only read him and i didnt get any breath back"): today breath comes back only at the START of
     your next turn, +1 (+2 at Cardio 5) minus fatigue 3+ / 5+, WINDED and the cage - often 0 - and a quiet turn gives nothing. Arm:
     a turn in which you play no attack card gives +1 breath at its end (on top of recovery). Watch the striker mirror's breath (23%
     no-attack, DEADTURN2's open problem) and that nobody farms rest turns (the fixed-plan grid: PASSIVE / FARM plans stay under 60).
   - RS (the owner, S610: "the % should change for a move when you change the distance, it doesnt make sense for a move to have the
     % on mid and on close"): each strike has a BEST range (a table you write from real fighting and cite: jab / cross / teep /
     roundhouse long or mid, hooks / uppercuts / knees / elbows close, low kick mid...): +1 to hit at its best range, -1 at its other
     legal ranges (the off-range price stays on top). Shown on the card's odds at the range you stand at. RS alone and with the best AR arm.
2. The one-rep trial first (50 bouts Boxer v Kickboxer per arm): stop an arm that loops (activations > 24, a hand that never
   empties, a trade every turn).
3. The full instrument (4,800 pairs, premium, policies, the fixed-plan grid, picked plans re-run) per surviving arm, the same seeds
   as KD20/BANDFIX. Report: the 10 release gates, READCARD1 7/7, the split (EMPTY+SINGLE, no attack), dead turns per fighter and
   per range / position, Read premium, finishes by kind (head / body / legs / submission), grapplers' win rates v strikers,
   answers dropped a bout (must be 0 in AR), trades a bout.
4. The best arm (all gates, the biggest cut in thin turns, grapplers v strikers closest to 50) becomes TEST 2.1 on the page and in
   the game (both homes, rules file + the RULES row + the board's TRY button) only after its numbers are in the result.

## Feedback loops
- The answers row feeds the defence: more answers held -> more stops -> fewer finishes -> longer bouts -> more draws -> more
  answers. Cap: 3 places, the row does not refill beyond what is drawn; measure finishes (bar 25-60%) and bout length.
- The trade feeds the hand: a trade draws 2 -> more cards -> more trades. Cap: once a turn, 1 point (a third of the turn), and
  it puts back BEFORE it draws.
- Basic actions feed position changes -> more basics. Cap: one basic action a turn (the existing once-per-activation rule).
- One-rep trial before the full probe (step 2); stop when an arm loops.

## VISUAL GATE
VISUAL: none for the probe (numbers only). TEST 2.1 on the page / game (step 4) brings its own before / after stills: the row of 3
answers and the trade button at 1920x1080, nothing cut, opened.

## Not allowed
No change to LIVE 1.9 or TEST 2.0 rules files; arms are keys on top. Never `git add -A`, `reset --hard`, `checkout .`, `clean` or a
bare stash. Node at idle priority; the watchdog before each batch (RED = wait).

## Work
Worktree: the one Claude names in the launch prompt. Branch answerrow1 from origin/main. Rows under E:/FightCamp/wt_tmp/ANSWERROW1/.

## Contract
- OWNS: proto/mmaduel/engine/answerrow1/, proto/mmaduel/engine/check_answerrow1.mjs, docs/ANSWERROW1_RESULT.md, docs/answerrow1/
  (step 4 only: proto/mmaduel/engine/rules_v21.json + content, web/loader.mjs, web/version.mjs, scripts/ui/mmaduel/PCText.gd,
  tests/fixtures/mmaduel/v21*, tests/mmaduel_data_sync_test.gd, tests/mmaduel_rules_match_test.gd)
- RED_TEST: proto/mmaduel/engine/check_answerrow1.mjs (an answer is dropped at 8 cards on 1.9 - red; 0 on AR)
- REGRESSION: proto/mmaduel/web/check_web.mjs, tests/mmaduel_rules_match_test.gd, tests/mmaduel_screen_test.gd
- VISUAL: none (probe); step 4's stills in docs/answerrow1/

## Result
docs/ANSWERROW1_RESULT.md: the arms table (gates, bar, split, dead turns, premium, finishes by kind, grapplers v strikers, answers
dropped, trades) and the pick with its reason. Last line `ANSWERROW1 DONE`.

## Prior research
REVIEW609 (Fable, Dola, LLMPLAY), DEADTURN2 (the four-way split; a hand swap broke balance - grapplers swapped their ground cards
away: BJJ 57-61% - so TR puts back BEFORE it draws and measures per fighter), TOURNEY1, KD20, BANDFIX, DECKREF1 lessons 1 and 3.

## What would a human do?
A systems designer prototypes the two changes as switches, runs the balance sim on each and on both together, and brings the
director the one that cuts empty turns without breaking the matchups.

## Prefab check
None: our own rules engine; the instrument exists (KD20's).
