# TASK DEADTURN2 - dead turns round 2: two-range cards, a hand swap, range as a cost (S609)

Kind: rules probe + content round (node engine), then page + game for the arm that passes. Model: Opus 5.5, high.
Discipline: card-game design, balance measurement. Seat: console or Agent SDK worker (PC, node only until the build step).

## Why (the owner, S608)
He asked "is it rules or design or balance problem ?" about turns with nothing to play. Answer given: DESIGN - a hand dealt for one
range is dead at the others. TEST 1.6 / 1.7 cut it (turns with no attack 36% -> 12%) but a turn with 0 or 1 attack is still the
norm: dead turns 54.0% all, the Boxer 65.0%, the Kickboxer 58.9% (docs/FIVEFIX1_RESULT.md item 4, arm SKW = TEST 1.7). His order:
dead turns round 2, then a second critic round at 7+, then his play-through, then the mechanics are locked.

## Read first
- `docs/FIVEFIX1_RESULT.md` item 4 (the arms tried, what failed: a free Jab for all = strikers 62%; a range-closing jab = the Boxer
  beats all three), `docs/TOURNEY1_RESULT.md`, `docs/TOURNEY1B_RESULT.md`, `docs/READCARD1_RESULT.md` (the instrument).
- The instrument: `proto/mmaduel/engine/tourney1/dead_t1.mjs` (dead turn = 0-1 distinct legal attacks from hand + basics on an empty
  strip at the start of a turn), `engine/fivefix1/` (the arms harness, write_v17.mjs), the 10 gates and the grid search for the best
  fixed plan (memory: a pass needs a SEARCH, never hand-written bars).
- `docs/deckref/` (DECKREF1: Slay the Spire 2, Breachway, MMC / Kung Fu, MMA Arena, Lone Star): how they keep a hand live - retain,
  discard-draw, cost as a lever. Cite the lesson each arm borrows.

## His designer's method (S609: docs/S608_RECONCILIATION_AND_NEXT_WORK.md section 5 and 12 - follow it)
- Rules 1.6 + rulings.json are the authority; LIVE unchanged. The old v1.2 rebuild package is NOT the source (no four slots, no
  universal Basic Straight / Ground Pound, no old Read economy).
- Fighter stats, card damage, health and judge weights stay UNCHANGED in every arm. Common seeds, the same bots, seat swaps.
- "Do not treat every one-attack turn as automatically bad." Split the old dead-turn count into four:
  FORCED EMPTY (0 legal attacks and 0 useful non-attack / basic), SINGLE OPTION (exactly 1 attack, no useful setup / move / defence),
  SINGLE-ATTACK CHOICE (1 attack + several meaningful setup, move, resource, feint or defence options), MULTI-ATTACK CHOICE (2+ attacks
  with a real target or order choice). Write down what counts as "useful" for a non-attack (e.g. it changes range, breath, a Read, the
  guard) and prove it with a check.
- Per activation log: range, position, hand, legal attacks, legal useful non-attacks, legal basics, draw state, WHY each card is
  illegal, forced or voluntary pass. Report the split by fighter, opponent, range, position, round, player v bot.

## Do
Control = LIVE 1.6 (rules_v16 / content_v16 + rulings). TEST 1.7 (FIVEFIX1's kit answer) is reported beside it as an existing arm.
One-rep trial (50 bouts, Boxer v Kickboxer) per arm, then the full instrument. Each arm ALONE against the control:
1. MULTI-RANGE CARDS: a small number of cards reach two ranges where it is real (a lead jab LONG+MID, a step-in strike MID+CLOSE),
   aimed at the Boxer's MID / CLOSE and the Kickboxer's CLOSE dead turns. Legality and win-rate movement per fighter.
2. A LIMITED HAND EXCHANGE: discard cards that cannot be played where you stand and draw that many. Test explicit alternatives
   (once a turn free / for 1 breath / for 1 Momentum / at most 2 cards) and record which; NEVER a free unlimited redraw. The Read
   premium must stay >= 8 (a swap must not become autopilot).
3. RANGE AS A COST: an attack one range out of its band costs extra breath AND a hit penalty, both shown on the card before it is
   put on the strip; never from an anatomically nonsensical range (no knee from LONG, no takedown from LONG).
4. TWO STRIKING BANDS (REACH / CLOSE for strikes, grappling unchanged) ONLY if 1-3 all fail; then compare range changes and tactical
   choice, not only the empty count.
5. Then the best single arm and the best pair. Never all four at once.
Measure per arm: the four-way split (all, per fighter, per range), no-attack turns, the 10 gates, fighters' win shares (no one beats
all three, 45-55%), worst pairing, the best fixed plan from the grid search (<= 60 for every deck), the Read premium (and reads made,
correct-read rate, answer value, feint bait rate), finishes 45-60% with the KO / TKO / tap split.
Target: FORCED EMPTY + SINGLE OPTION under 30% all and under 40% for every fighter, no-attack under 10%, every gate kept, positioning
still a decision (range changes per bout not below the control's).
The winner goes in as TEST 1.8 (rules_v18.json / content_v18.json, written by a script) for HIS review: on the page pick screen and
in the game (MDContent.RULESETS, PCText regenerated, the data copies in assets/data + data_sync). LIVE 1.6 unchanged without his yes.
Deliver in the result: commits, ruleset ids, seed sets, sample sizes, the per-arm table, win rates, finish split, the four-way split,
Read metrics, before / after stills, and the list of changes awaiting his approval.

## Feedback loops
- More live cards -> more attacks -> more damage -> more finishes -> shorter bouts: capped by the strip (3 places), breath, the round
  count; finishes must stay 45-60%.
- A hand swap -> better hands -> fewer Reads needed -> less thinking: capped by its price (once a turn / a point); the Read premium
  must stay >= 8 (the control is TEST 1.7's own premium).
- Two-range cards -> one card good everywhere -> one fixed plan wins: capped by the damage / odds paid for reach; the grid search
  for the best fixed plan is the gate (<= 60).
- One-rep trial (50 bouts, Boxer v Kickboxer) for each arm before the full instrument.

## VISUAL GATE
For the build step only: page and game at 1920x1080, a turn on TEST 1.8 showing the new rule (a two-range card's reach, the swap
button, or the off-range price), opened with the file tool (nothing on his monitors), nothing cut by the screen bottom, no glow,
nothing near the fighters, little text + tooltip.

## Not allowed
LIVE rules unchanged; rules_v14..v17 files unchanged. No generated art, no Ludo, no glow. Do not touch the fighters' frames (MMAGEAR1
is re-rendering them) or Fight4Life* (IDLEFIX1). Never `git add -A`, never a bare stash / reset --hard / checkout . / clean.

## Work
New worktree on E: from origin/main (`git worktree add E:/FightCamp/wt/deadturn2 -b deadturn2 origin/main`), seeded
(`ops\Tools\seed_godot_cache.ps1 -Worktree E:\FightCamp\wt\deadturn2`) before any Godot run. Parse check before any Godot test.
Godot headless only, `--audio-driver Dummy`, never `_console.exe`; jobs through `ops/Tools/godot_slot.py`. Open images with the file
tool only. The watchdog (`ops\Tools\pc_watchdog.ps1 -Once`) before every Godot job; RED = wait.

## Contract
- OWNS: proto/mmaduel/engine/deadturn2/, proto/mmaduel/engine/check_deadturn2.mjs, proto/mmaduel/engine/rules_v18.json,
  proto/mmaduel/engine/content_v18.json, proto/mmaduel/web/loader.mjs, proto/mmaduel/web/version.mjs, proto/mmaduel/web/turnui.mjs,
  scripts/rules/mmaduel/MDContent.gd, scripts/ui/mmaduel/PCText.gd, assets/data/mmaduel_rules_v18.json,
  assets/data/mmaduel_content_v18.json, tests/mmaduel_data_sync_test.gd, docs/DEADTURN2_RESULT.md, docs/deadturn2/
- RED_TEST: proto/mmaduel/engine/check_deadturn2.mjs (the four-way split is logged and sums to every activation; forced empty +
  single option under 30% / every fighter under 40% on TEST 1.8; red on main: no split, no v18)
- REGRESSION: check_web v15 / v16 / v17, check_tourney1, check_ff1 (proto/mmaduel/web), mmaduel_rules_match_test, mmaduel_screen_test,
  mmaduel_data_sync_test, golden_path_test
- VISUAL: docs/deadturn2/*_web.png, docs/deadturn2/*_godot.png (opened)

Every result line: `RESULT: <check> -> <exact pass line>`. Last line `DEADTURN2 DONE`.

## Prior research
`python ops/Tools/prior_research.py dead turns range hand swap` - DESIGN_CARDGAME_SCOPE (CARDSCOPE: "no blanks" bar B12, a four-range
strip), FIVEFIX1 item 4, TOURNEY1/1B, DECKREF1 lessons.

## What would a human do?
A card-game designer facing dead hands gives cards more reach at a price, lets the player cycle a bad hand at a cost, and measures
that the cheap answer does not become the only answer.

## Prefab check
None needed: our own engine and instrument (proto/mmaduel/engine). No library replaces a balance search.
