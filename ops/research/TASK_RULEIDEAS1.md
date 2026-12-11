# TASK RULEIDEAS1 - four of the owner's rule ideas measured one at a time: kept counters, pair returns, the corner at the bell, Seen it (S614)

Kind: probe (engine keys + cards + measurement + two critics; no page, no game screen). Model: Opus 5.5, high. Discipline: rules
design on the JS engine, the KD20 instrument (ten gates), a fixed-plan grid search.

## Why
The owner (chat, 11 Dec) sent fifteen rule, keyword and card ideas taken from the six researched games and asked "What do you
think of these ?" - docs/RULEIDEAS1_OWNER_LIST.md (his words + Claude's read; read it whole, and the researched games' rulebooks
it draws on: docs/allcards/rulebooks/*.md, ours in docs/allcards/rulebooks/ours.md). Asked "Do I brief a worker on the first four
(9, 13, 3, 4) with my changes?", he answered: **"Yes, brief those four"**. This task measures those four, each alone, on the rules
he tests today. It follows RULEIDEAS1's read, DECKREF1's lessons (docs/deckref/LESSONS.md: keywords a player can read on the
card, engines of 3+ cards) and the thinking-premium rule (memory S585: the fight must reward thinking, not guessing).

## The four (his numbers 9, 13, 3, 4), each behind its OWN key, off by default
A. KEPT COUNTERS (`rules.keptCounters`). His 9: "Every 3rd punch that lands", counted across turns and shown. Today four effects
   count inside ONE turn and rarely fire: Pressure Wave (after 2 punches land: next punch +2 to hit, +1 damage), Read the Tape
   (land 2 hits this turn: draw 2), Chop Down (after 2 leg hits: he is -2 to hit), Rib Tax (3 body damage this round: his
   recovery -1). Make each a counter that is KEPT across the owner's turns and shown in the log / view state (like the Combo
   chain): it fills on the same events, pays once when full, then starts again. Report how often each fires today and after.
B. PAIR RETURNS (`rules.pairReturns` + new cards in a content file of your own). His 13: "Jab and Cross come back to hand", as
   uncommons (the tier has 5 cards of 75). One uncommon a fighter, each returning a pair of HIS OWN common cards from the
   discard to the hand (the Boxer's One-Two: Jab and Cross; choose the Kickboxer's, the Wrestler's and the BJJ man's pairs from
   their decks so each feeds that fighter's signature). 1 point, a breath cost you tune, once a turn. In a bout it replaces one
   common card of the deck (deck sizes stay); also list it for the Gauntlet's library.
C. THE CORNER AT THE BELL (`rules.corner`). His 3: at each bell each man picks ONE - WATER (+2 breath and 1 more fatigue off),
   ADVICE (+1 Read, inside the cap of 3), GAME PLAN (fetch one card of his choice from his deck to his hand). The bots pick by
   state (give LOOKAHEAD a one-line evaluator per pick; also run the three always-X bots).
D. SEEN IT (`rules.seenIt`). His 4: a card that LANDED on you UNANSWERED this round shows face up if he plays it again in the
   same round (the exact card, as after a Read - but it is not a Read: no sure stop, no second answer). It resets at the bell.
   The view and the bots must hold exactly the same information (the hidden-card check: scramble his hidden cards - nothing the
   page or a bot does may change).

## Do - in order; a one-rep trial (50 bouts Boxer v Wrestler and Kickboxer v BJJ, the log read by eye) before every full run
1. Base: TEST 2.1 (v19t21: LIVE 1.9 + kd_test.json + test21.json, with rulings.json as the page plays it). Control = the base
   with every new key off: byte-identical bout logs (a check).
2. EACH KEY ALONE on the full instrument (KD20's: 4,800 pairs, the 800-bout premiums, the fixed-plan grid SEARCH - memory S600:
   a pass needs a search for the best fixed plan). The ten release gates side by side with the control, plus its own bars:
   A: each of the four effects fires 0.3-1.5 times a bout where its card is in the deck (today's number beside it); no owner
      gains more than 3 points.
   B: each pair card moves its owner +1 to +4 points; the returned pair is played again in at least 40% of the turns after.
   C: no pick taken above 70% by the state bot; each pick is the best one in at least 15% of bells; always-ADVICE beats
      always-WATER by no more than 4 points; the Read premium stays under 20.
   D: the thinking premium rises (LOOKAHEAD that uses Seen it v the same bot blind to it: +2 points or more); the Boxer stays
      45-55 and does not lose more than 3; report how often a card is repeated in a round before / after.
   A key that fails gets at most TWO re-sizing rounds of its numbers, then it is reported as failed with what was tried.
3. THE SURVIVORS TOGETHER on the full instrument (interactions: Advice + Seen it both add information; pair returns + kept
   counters both feed the Boxer). The ten gates and "no fighter beats all three".
4. TWO FRESH CRITICS (one reads the code) on the survivors: ops/research/CRITIC_PACK.md + CRITIC_ACCESS.md, our rulebook
   (docs/allcards/rulebooks/ours.md), your tables; neither sees an earlier score or our view. DEPTH and BALANCE only (nothing is
   played: no fun / PLAY score, no fun words). Each ends with its list to 10/10 and DRAWS its 10/10 (1920x1080 HTML,
   `python tools/render_mockup.py`). Bar: DEPTH 7.

## Feedback loops
- Advice -> Reads -> sure stops and second answers -> rounds won -> (no further gain: the corner pick is not tied to winning the
  round). Cap: Reads 3 at most; watch the Read premium (stop above 20) and always-ADVICE.
- Water -> breath -> more cards -> more damage: cap +2 a bell, two bells a bout; watch finishes (the gate's 60% cap: the base sits
  at 60.2 - report any rise, do not tune the gate).
- Game Plan -> the best card every round: cap one card a bell; watch the fixed-plan grid (a plan that always fetches one card).
- Pair return -> the pair again -> the Combo chain / Chop fills faster -> more damage. Caps: once a turn, the breath cost, the
  signature caps (3). Watch the Boxer (stop a run if any fighter passes 60% overall).
- Kept counters -> effects that fire more often -> their owners win more -> (no loop into the counter). Cap: one payout a fill.
- Seen it -> repeating is punished -> more varied strips -> (stabilising). Watch: it must not make the cheap repeated jab
  unplayable (the Boxer's bar above).
- Stop any run at a fighter above 70%, a finish rate above 70%, or cells that converge.

## VISUAL GATE
VISUAL: docs/ruleideas1/bars.png - the four keys' bars and the gates side by side, 1920x1080, `python tools/render_mockup.py`,
opened. The critics' two 10/10 drawings, opened.

## Not allowed
No change to LIVE / TEST files (rules_v19.json, kd_test.json, test21.json, content_v19.json, rulings.json): your keys and cards
live in your own files and guarded lines; every key off = byte-identical bout logs. No page / game screen (the owner sees the
numbers first; a TEST row entry is Claude's step after his yes). No fun words. Never `git add -A`, `reset --hard`, `checkout .`,
`clean`, a bare stash. Node at idle priority, at most 2 node lanes and NONE while the watchdog reads RAM above 80% (the owner
plays games on this PC; pause your own node processes above 80% with ops/Tools/proc_pause.ps1); the watchdog before each batch:
`powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once` (RED = wait 5 min). Other workers edit
v12/odds.mjs, resolve.mjs, state.mjs, turn.mjs, view.mjs and bots.mjs behind their own keys (NWGREY4, CLINCH1B): touch only your
guarded lines. Do not pipe a command into grep inside a chained shell line (a hook makes it hang). Rows under
E:/FightCamp/wt_tmp/RULEIDEAS1; delete them once tabled. Nothing opens on the owner's screens (images with the file tool only).
Run `python ops/Tools/prior_research.py counters corner bell seen read premium` before the first probe.

## Work
The worktree and branch Claude names in your launch prompt (sparse, node only). Commit by explicit paths (`git add --sparse` if
git refuses a path), push the branch, never merge.

## Contract
- OWNS: proto/mmaduel/engine/ruleideas1/, proto/mmaduel/engine/check_ruleideas1.mjs, proto/mmaduel/engine/v12/odds.mjs,
  proto/mmaduel/engine/v12/resolve.mjs, proto/mmaduel/engine/v12/state.mjs, proto/mmaduel/engine/v12/turn.mjs,
  proto/mmaduel/engine/v12/view.mjs, proto/mmaduel/engine/v12/bots.mjs (guarded lines only), docs/RULEIDEAS1_RESULT.md,
  docs/ruleideas1/, ops/research/RULEIDEAS1_CRITIC_A.md, ops/research/RULEIDEAS1_CRITIC_B.md
- RED_TEST: proto/mmaduel/engine/check_ruleideas1.mjs (all four keys off = byte-identical bout logs on LIVE 1.9 and TEST 2.1;
  each key on does what section "The four" says, on scripted bouts; Seen it leaks nothing more than the one card - the
  scramble check; red before the layer exists)
- REGRESSION: `node proto/mmaduel/engine/check_kd20.mjs`, `node proto/mmaduel/web/check_web.mjs`,
  `node proto/mmaduel/engine/check_clinch1.mjs`
- VISUAL: docs/ruleideas1/bars.png (opened)

## Result
docs/RULEIDEAS1_RESULT.md, opening with ONE line for the owner in plain words (which of the four hold, which do not). Then for
each key: what it does in one line, the gates beside the control, its own bars with PASS / FAIL and the rounds tried; the
survivors together; the critics' table (DEPTH / BALANCE, report, drawing) and their merged to-10 list; and the verdict a key:
READY FOR THE TEST ROW, or NOT YET (what fails, the next lever). `RESULT:` lines for each check and each measurement. Last line
`RULEIDEAS1 DONE`.

## Prior research
docs/RULEIDEAS1_OWNER_LIST.md (whole), docs/allcards/rulebooks/ours.md (the rules as built), docs/KD20_RESULT.md (the
instrument and the base's gates), docs/COMEBACK2_RESULT.md, docs/DEADTURN2_RESULT.md, docs/CLINCH1_RESULT.md (the thinking
premium tool, the critics' "a cutman choice at the bell"), docs/deckref/LESSONS.md, docs/allcards/rulebooks/mmc.md (the coach
at the rest), lonestar.md (kept triggers), kungfucard.md.

## What would a human do?
A designer handed four good-sounding ideas from other games does not ship them as a pack: he switches each on alone, checks it
moves the game by a small clear amount without breaking who beats whom, and only then looks at them together.

## Prefab check
None to take: the instrument, the lanes and the tables are ours (KD20, CLINCH1's premium tool). The ideas are the owner's, from
our own notes on the six games; no text or number of theirs is copied.
