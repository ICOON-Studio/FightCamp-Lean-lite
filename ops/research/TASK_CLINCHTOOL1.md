# TASK CLINCHTOOL1 - the clinch as cards only: first a measuring tool that can see a read in the clinch, then a price on the guess and split answers (S614)

Kind: probe (an instrument + engine keys + measurement + two critics; no page, no game screen). Model: Opus 5.5, high. Discipline:
measurement design on the JS engine (bots, beliefs), rules design, the KD20 instrument.

## Why
The owner, on board Q-S294-465 ("The clinch fix did not work. Keep knees, elbows and cuts as cards only, or cut the clinch?"),
answered in chat: **"Cards only, fix tool"**. The grips are dropped; the clinch is knees, elbows, the cut and the doctor and
ground elbows as cards (proto/mmaduel/engine/clinch1/content_cardsonly.json, off by default). METHOD (CLINCH_SCOPE_S614.md,
both CLINCH1B critics first on both lists): the instrument cannot see a read in the clinch - the thinking premium is taken over
whole bouts, the clinch is about 10% of turns, both bots lose the same information together, and the attacker plans against a
defender who never weighs disguise. Three design rounds were scored on it. So this task builds the TOOL first and proves it,
and only then changes a rule. Read whole: docs/CLINCH1B_RESULT.md, docs/CLINCH1_RESULT.md, ops/research/CLINCH_SCOPE_S614.md,
ops/research/CLINCH1B_CRITIC_A.md and CLINCH1B_CRITIC_B.md (B lists the code facts).

## Do - in order; nothing of a later step before the earlier one passes
1. THE TOOL (proto/mmaduel/engine/clinchtool1/), four readings on clinch turns only:
   a. RIGHT-ANSWER RATE: on every covered ATTACK slot answered in the clinch, did the defender's answer fit the card? For the
      LOOKAHEAD defender, a defender that picks an answer at random among the legal ones, and an oracle that sees the card.
      The read is worth (LOOKAHEAD - random) / (oracle - random), 0 to 1.
   b. THE CLINCH PREMIUM: damage and control taken per clinch turn by a defender who reasons about the clinch v the same
      defender blind to it (a seeing-v-blind arm for ONE side only - never both bots losing the information together).
   c. THE READ PREMIUM ON CLINCH TURNS: what a Read spent in the clinch buys, beside what it buys outside it.
   d. THE ATTACKER PLANS AGAINST A READER: the attacker's planner (tellDefender, critic B) weighs a defender who reads; report
      how much the attacker's card mix in the clinch changes.
   PROVE THE TOOL ON MUTANTS before any design is read on it: (i) a clinch where the answer is given away (one threat, one
   answer) must read near 0 on (a); (ii) a clinch with one hidden even coin-flip between two threats with different answers
   and a random defender must read near 0, and with a defender told the coin must read near 1; (iii) today's cards-only clinch
   is then read - whatever it says is the baseline. A tool that cannot tell (i) from (ii-told) is not finished.
   Also re-read CLINCH1's final GRIP design on the tool (one run): if it shows a read the old instrument missed, say so - the
   grips stay dropped unless the owner reopens them.
2. PRICE THE GUESS (cards only; key `rules.clinchPrice`, off by default): one clinch answer a turn, costing breath; a wrong
   answer costs twice (the hit lands and his next clinch card is +1 to hit). Read on the tool and on the ten gates.
3. SPLIT THE ANSWERS (content of your own): every pair of clinch threats has different answers and different sizes, one big,
   one safe (today Body Knee and Knee to the Head share Cross-Face Frame). Read on the tool and on the ten gates.
4. BALANCE on the survivor, at most two rounds: BJJ v Wrestler under 60 (Ground Elbow / Body Knee damage), finishes under 60,
   clinch share 12-20%, no fighter beats all three.
5. THE FULL INSTRUMENT on the survivor (KD20's ten gates, the fixed-plan grid SEARCH incl. the clinch abusers) and TWO FRESH
   CRITICS (one reads the code): CRITIC_PACK.md + CRITIC_ACCESS.md, our rulebook (docs/allcards/rulebooks/ours.md), your
   tables; neither sees an earlier score or our view. DEPTH and BALANCE only (nothing is played: no fun / PLAY score, no fun
   words). Each ends with its list to 10/10 and DRAWS its 10/10 (1920x1080 HTML, `python tools/render_mockup.py`). Bar: DEPTH 7.
Bars for a design read on the tool: the read worth at least 0.35 on (a); the clinch premium (b) at least 1.5 damage-points a
clinch turn; no clinch card played in under 5% of its owner's clinch turns. If steps 2-3 leave (a) under 0.35 after two
rounds, STOP: write what was measured and that the clinch, as cards, is a place to deal damage and not a place to read - the
owner then decides whether that is enough (it balances today at 7 of 9 gates).

## Feedback loops
- A priced wrong answer -> more hits land in the clinch -> more breath and health lost -> worse answers -> more hits. Caps: the
  cost is paid once a turn; the referee's break (3 quiet turns) and the 1-breath floor stay; watch clinch share (stop above
  25%) and finishes (the gate's cap is 60; cards only sits at 61.3 - it must come DOWN, never be tuned around).
- Elbow -> cut -> Reads cost more -> answers worse -> more elbows: CLINCH1's caps (one grade a turn, grade 3 is the doctor).
- Split answers -> more answer cards in the basics -> hands crowded with answers: count the answers a fighter holds; no new
  answer enters without one leaving.
- The tool itself: a reading that the design is tuned to pass. Guard: the mutants of step 1 are re-run after every change to
  the tool, and the critics get the tool's own numbers on the mutants.
- One-rep trial (50 bouts Kickboxer v Wrestler and Boxer v BJJ) before every full run; stop at any fighter above 70%, a clinch
  share above 40%, or cells that converge.

## VISUAL GATE
VISUAL: docs/clinchtool1/tool.png - the tool's readings on the two mutants, on today's cards-only clinch and on the survivor,
1920x1080, `python tools/render_mockup.py`, opened. The critics' two 10/10 drawings, opened.

## Not allowed
No change to LIVE / TEST files; every key off = byte-identical bout logs (a check proves it). No page / game screen / 3D
(CLINCH2 is later, on the owner's yes). No grip design. No fun words. Never `git add -A`, `reset --hard`, `checkout .`,
`clean`, a bare stash. Node at idle priority, at most 2 node lanes while the watchdog reads GREEN or AMBER and FREE physical RAM is 3 GB or more - pause them under 3 GB free, resume at 4 GB (S615: the PC rests at 78-90% RAM with no game running, so the old 80% line never cleared and stalled RULEIDEAS1); the watchdog before each
batch: `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once` (RED = wait 5 min). Other workers
edit v12/*.mjs behind their own keys (NWGREY4, RULEIDEAS1): touch only your guarded lines. Never pipe into grep inside a
chained shell line (a hook makes it hang). COMMIT AND PUSH a WIP after every finished step (an app restart killed three
workers mid-run on 11 Dec; rows under E:/FightCamp/wt_tmp/CLINCHTOOL1 survive, uncommitted code is at risk). Delete rows once
tabled. Nothing opens on the owner's screens (images with the file tool only). Run `python ops/Tools/prior_research.py clinch
instrument premium read belief` before the first probe.

## Work
The worktree and branch Claude names in your launch prompt (sparse, node only). Commit by explicit paths (`git add --sparse` if
git refuses a path), push the branch, never merge.

## Contract
- OWNS: proto/mmaduel/engine/clinchtool1/, proto/mmaduel/engine/check_clinchtool1.mjs, proto/mmaduel/engine/clinch1/,
  proto/mmaduel/engine/v12/bots.mjs, proto/mmaduel/engine/v12/odds.mjs, proto/mmaduel/engine/v12/resolve.mjs,
  proto/mmaduel/engine/v12/state.mjs, proto/mmaduel/engine/v12/turn.mjs, proto/mmaduel/engine/v12/view.mjs (guarded lines
  only), docs/CLINCHTOOL1_RESULT.md, docs/clinchtool1/, ops/research/CLINCHTOOL1_CRITIC_A.md,
  ops/research/CLINCHTOOL1_CRITIC_B.md
- RED_TEST: proto/mmaduel/engine/check_clinchtool1.mjs (the tool reads the give-away mutant under 0.1 and the told-coin mutant
  above 0.9 on (a); every new key off = byte-identical bout logs on TEST 2.1 and on the cards-only clinch; red before the tool
  exists)
- REGRESSION: `node proto/mmaduel/engine/check_clinch1b.mjs`, `node proto/mmaduel/engine/check_clinch1.mjs`,
  `node proto/mmaduel/engine/check_kd20.mjs`, `node proto/mmaduel/web/check_web.mjs`
- VISUAL: docs/clinchtool1/tool.png (opened)

## Result
docs/CLINCHTOOL1_RESULT.md, opening with ONE line for the owner in plain words (can we now see a read in the clinch, and does
the cards-only clinch have one). Then: the tool's four readings and the mutants' proof; today's cards-only clinch on it; the
grips on it (one run); steps 2-4 with the gates beside the cards-only control; the critics' table and merged to-10 list; the
verdict: READY FOR HIS BOARD (depth 7+), or A PLACE TO DEAL DAMAGE, NOT TO READ (with the numbers). `RESULT:` lines for each
check and each measurement. Last line `CLINCHTOOL1 DONE`.

## Prior research
docs/CLINCH1B_RESULT.md (whole), docs/CLINCH1_RESULT.md, ops/research/CLINCH_SCOPE_S614.md, both CLINCH1B critic reports,
docs/clinch1/critic_c_r2.md and critic_d_r2.md, memory S585 (reward thinking, not guessing: the thinking premium), memory S600
(a pass needs a grid SEARCH; bars written by hand passed a broken build twice), memory S602 (ground numbers before 6 Dec were
the tool, not the data: prove an instrument before trusting it).

## What would a human do?
A designer told three times that his new position has no depth, by a ruler that could not have measured depth there, stops
designing and fixes the ruler: he proves it on a case that must read zero and a case that must read full, and only then
changes one rule at a time.

## Prefab check
None to take: the bots, the belief code and the lanes are ours (proto/mmaduel/engine/v12, clinch1/).
