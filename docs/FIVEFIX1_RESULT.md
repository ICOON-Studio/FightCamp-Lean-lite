# FIVEFIX1 - the critics' five fixes (S608)

Owner, board Q-S294-439 ("Critics agree on five fixes ... Build them?"): **"Yes, build all five"**. TEST 1.6 had already done the
hint on each ? and the grapplers' dead turns; this builds the rest, on the page first and then the same in the game (.exe port).
Branch `fivefix1` (worktree `E:/FightCamp/wt/combo1`), page v0.608.4.

## What changed, item by item (each with its check; every new check was red on main)

### 1. Fewer clicks
- **Your hand is on screen**: the left panel of your turn is now YOUR HAND - every card you can play, with its numbers, one row each;
  **one click on a row puts it on the strip** (at the target you last clicked on the stage when the card can go there). A card with
  two targets (Cross head / body) shows both as small chips on the page, one click each; in the game each target is its own row.
  Below: NOT NOW (hand cards you cannot play, with the reason) and ANSWERS (your answer cards). The hand stays up after a click.
  Clicking him on the stage still works (and the slot / swap panel is unchanged).
- **No "drop one" stop**: an 8th card is dropped by the engine's own discard pick (`defaultDiscard`, the same one the bots use),
  said in a short ribbon and as a line in the fight log ("you dropped X (your hand holds 7)"). No rule change.
- **His turns with no attack left on his strip play themselves** (nothing to answer).
- **SPEED is remembered** (page localStorage `pc_speed`, game settings file).
- The opening show and the round card already skipped on a click and on Space (REVIEWFIX1); unchanged.
- **Clicks a turn, measured on the page's own flow** (TOURNEY1's head `docs/tourney1/tb.js`, headless Edge, every action a page click,
  the same four pairings and seeds, TEST 1.6):
  - before (main, `docs/tourney1/play_tourney.py`): **6.54 clicks a turn** (45 turns; 6.6 / 6.7 / 6.6 / 6.3)
  - after (`docs/fivefix1/play_clicks.py`): **3.33 clicks a turn** (43 turns; 3.0 / 3.55 / 3.5 / 3.25), 0 drop stops, 0 page errors.
  - check_web (node, 16 bouts, both seats' plans clicked on the hand panel): 3.14 a turn, standing 3.31, none over 4 (v14 3.25, v15 3.10,
    v16 3.31, v17 3.24). The game's screen test: 3.35 a turn, standing 3.36.

### 2. Why you lost
- The end card has **one plain line from the fight's own log**, then **each judge's rounds** (10-9 / 10-8, the engine's own
  `roundEdge`) and **damage by round**, and a **FIGHT LOG** button that opens the whole log in the card (one click).
  The line picks the biggest reason: a submission ("He made you tap in round 1: your deck has no card against a submission."),
  the finishing card ("His Hook finished it in round 1, your deck has 1 Parry, 1 Slip, 1 High Guard that stop a head punch."),
  takedowns ("He beat you with takedowns: 6 landed of 8, your deck has 1 Sprawl against a takedown."), a decision's source
  ("He outlanded you: 34 damage to 21." / "He won the rounds on control: takedowns 3 to 0, positions won 4 to 1."), the family that
  hurt most, or breath ("You were out of breath in 5 of 12 turns (2 breath or less): a Breathe or a lighter strip."). A win says it
  from your side ("Your Roundhouse finished it in round 3.").
- **The Gauntlet's loss card** shows the same line, and its reward pick now leans to the answer of the family that line names
  (it used the most-damage family before; for a takedown or a finish line they can differ).
- Checks: check_ff1 F2 (the line's counts equal the log's; judges' rounds sum to the bout's cards; damage by round sums to the
  log's DMG; the end card holds the line, the rounds and the log button); game screen test F2 (the same on the game's end card,
  FIGHT LOG opens).
- Files: `web/fivefix.mjs` (whyOf, judgeRounds, dmgByRound), `web/screens.mjs`, `web/gauntlet.mjs`; game `PCFive.gd`,
  `PCScreens.gd`, `PCGauntlet.gd`.

### 3. A gentler first bout
- **The very first bout on a fresh save is against the one-step bot (GREEDY)**: it plays its best strip for this turn, never Reads,
  answers by the ? alone. After bout 1 the default is the full bot (LOOKAHEAD).
- **A 3-step coach** on turn 1 of that bout, in a bar over the header (not near the fighters): 1 click his head / body / legs or a
  card in YOUR HAND, 2 the card goes on your strip (its % is how often it lands), 3 click GO. It moves on as you do each step and
  ends at GO (or HIDE); off after bout 1; **HOW TO PLAY has SHOW ME AGAIN**.
- **The pick screen says who reads**: "THE COMPUTER: FIGHTER - reads its hand two turns ahead, Reads your cards and answers them.
  Change it in SETTINGS." **SETTINGS > Gameplay > Difficulty: LEARNER / FIGHTER.**
- The headless tests and tools keep the full bot (the control arm): the page's `auto` runs, the game's `instant` runs, Gauntlet bouts.
  A page link `&diff=learner|fighter` forces one.
- Checks: check_ff1 F3 (fresh save = Learner + coach, Fighter after a bout, the Settings choice wins, SHOW ME AGAIN, the pick line,
  a Learner bout plays to the end with GREEDY and no Read by him); game screen test F3 (the same + the bot is GREEDY, the coach on).

### 4. No dead turns for the strikers (measured; **TEST 1.7**, LIVE and TEST 1.6 unchanged)
Instrument: READCARD1's (TOURNEY1's runner and seeds, `engine/fivefix1/run_f1.mjs` = `tourney1/run_t1.mjs` + these arms):
LOOKAHEAD v LOOKAHEAD pairs n=300 a pairing (4,800 bouts) + the three Read / skill rows n=50; control **T16** = TEST 1.6 as played
(rules_v15 + slots 3 + the Strike From Guard + STRIKE/GRAPPLE hint + the grapplers' jab + the second answer, BX2 off). Each arm is ONE
fighter's kit card (rules.kit, like TEST 1.6's grappler jab), a weaker copy of a card of his own deck (same answers fit it, no new effect).
One-rep trial first (50 bouts, Boxer v Kickboxer): every arm ended within 24 activations, finishes 42-45 of 50.

| arm (problem it answers) | dead turns all | Boxer dead | Kickboxer dead | no attack | gates | fighters Bo/Ki/Wr/BJJ | no fighter beats all three | worst pairing | Read premium | verdict |
|---|---:|---:|---:|---:|---:|---|---|---|---:|---|
| **T16 control** (TEST 1.6) | 57.2 | 67.6 | 70.7 | 13.6 | 9/9 | 47.5/52.5/51.2/48.8 | pass | Ki v BJJ 56.8 | 12.2 | - |
| BXL Boxer: Long Jab (LONG+MID, 1 dmg) | 53.5 | 50.6 | 70.2 | 11.9 | 9/9 | 52.5/49.3/50.5/47.8 | **FAIL Boxer** | Ki v BJJ 56.8 | 11.8 | dropped: the Boxer beats all three |
| KBC Kickboxer: Short Knee (CLOSE, 2 dmg body) | 54.4 | 67.7 | 58.6 | 12.3 | 9/9 | 47.2/53.0/50.9/48.9 | pass | Ki v Bo 57.7 | 12.2 | passes; Boxer untouched |
| KBL Kickboxer: Long Low Kick (LONG) | 56.9 | 67.9 | 68.7 | 13.1 | 9/9 | - | pass | Ki v BJJ 58.0 | 11.4 | dropped: little effect |
| SJ both: Long Jab | 50.5 | 50.4 | 58.2 | 9.9 | 8/9 | 53.5/46.8/51.2/48.4 | FAIL Boxer | **Bo v Ki 60.6 FAIL** | 12.3 | dropped |
| SK Boxer Long Jab + Kickboxer Short Knee | 50.9 | 51.0 | 58.6 | 10.6 | 9/9 | 52.4/49.6/50.1/47.9 | **FAIL Boxer** | Ki v BJJ 56.3 | 12.4 | dropped: the Boxer beats all three (55.9 v the Kickboxer) |
| **SKW** Boxer weaker Long Jab (LONG only, -1 hit) + Kickboxer Short Knee | **54.0** | 65.0 | **58.9** | **11.9** | **9/9** | **48.5/51.8/50.7/49.0** | **pass** | Ki v BJJ 56.3 | **13.5** | **KEPT -> TEST 1.7** |
| BXW Boxer weaker Long Jab alone | 56.7 | 64.7 | 71.0 | 13.2 | 9/9 | 48.9/51.2/51.0/48.9 | pass | Ki v BJJ 56.8 | 12.5 | passes; the Kickboxer untouched (SKW is the pair) |

(Dead turn = 0 or 1 legal attacks on an empty strip at the start of the turn, `tourney1/dead_t1.mjs`. Full screen tables:
`docs/fivefix1/tables_screen.md`.)

Reading: a range-closing jab for the Boxer is strong (his own deck is all jabs and crosses, so a jab that also reaches LONG turns
his worst matchup, the Kickboxer, from 43.7 to 55.9); the weaker LONG-only jab keeps him under every gate, and the balance of the
four is the closest of all arms (48.5 - 51.8). The Kickboxer's Short Knee is the real dead-turn cut (70.7 -> 58.9). The Boxer's own
dead turns are mostly at MID and CLOSE with a hand of one strike type; a deck answer there would be a new card for his deck, left
for the next deck round (the Boxer moved 67.6 -> 65.0 only).

**The full instrument on SKW** (+ policies n=25, the whole fixed-plan grid n=25 a deck, the picked plans re-run on fresh seeds n=100;
`docs/fivefix1/tables_full.md`), against TEST 1.6's full run (TOURNEY1 / TOURNEY1B):

| | TEST 1.6 | TEST 1.7 (SKW) |
|---|---|---|
| release gates | 10/10 | **10/10** (first activator 51.1) |
| READCARD1 bar | 7/7 | **7/7** |
| best fixed plan, worst deck (<= 60) | 43.0 (Kickboxer SETUP/FIRST/READ) | 53.0 (Kickboxer BODY/GUARD/rec4) - passes, but a set plan for the Kickboxer got stronger |
| farm plan / answer-only plan | 10.0 / 2.0 | 12.0 / 2.0 |
| LOOKAHEAD v GREEDY (thinking pays) | 74.6 | 77.8 |
| finishes | 56.4 | 54.2 |
| no fighter beats all three | FAIL Wrestler (TOURNEY1 full run) | pass (screen) |


**TEST 1.7** = `rules_v17.json` / `content_v17.json` (written by `engine/fivefix1/write_v17.mjs SKW`: TEST 1.6 untouched + the two kit
cards in rules.kit; copies in `assets/data`). On the pick screen and in SETTINGS (page `loader.mjs` RULESETS) and in the game
(`MDContent.RULESETS`, PCText regenerated, data_sync checks the copies and that 1.7 keeps BX2 off like 1.6). The Short Knee plays the
teep's clip and painting (there is no knee clip yet - GAPS in clips.mjs), the Long Jab the jab's. **LIVE 1.4, TEST 1.5 and TEST 1.6
are unchanged; making 1.7 anything more than a choice needs the owner's yes.**

### 5. The range sentence
At the top of the left panel on every turn (yours and his), the same words in the same place, e.g. "You are at MID. Your cards
reach: Jab, Cross. Nothing of yours reaches LONG." / "You are on top in HALF GUARD. Your cards reach: ..." / "You are at LONG. Nothing
of yours reaches him from here." Its cards are the engine's legal attacks now (planOptions), its "nothing reaches" ranges are the
ranges no attack of your hand + basics is ever legal from. Checks: check_ff1 F5 (every commit question of 16 bouts: the sentence first
in the panel, its cards = the legal attacks, its ranges = the cards' legal ranges); game screen test F5 (68 questions).

## Checks (all on the branch)
- check_web: **v14 15170/15170, v15 14583/14583, v16 16569/16569, v17 16686/16686** (includes the new FIVEFIX1 block
  `web/check_ff1.mjs`). Red on main: the same block against main's page = 149/278 (F5 the sentence missing, F1 cards not one click on
  the hand panel, F2 no why line / rounds / log button, F3 no Learner, no DIFFICULTY, no pick line).
- check_v12 33/33, check_v13 17/17, check_v14 13/13, check_answer3 7/7, check_tourney1 31/31; check_v15 7/8 (its V0 fails on main too,
  as TOURNEY1 recorded).
- Godot headless: mmaduel_screen_test **1662 checks, 0 failures** (new `tests/mmaduel_screen_ff1.gd`: F1/F2/F3/F5 + TEST 1.7 loads the
  Short Knee; red on main: no PCFive.gd), mmaduel_data_sync 66 files 0 different, mmaduel_rules_match 640 bouts 0 failures,
  golden_path 0 failures. The screen test prints five "Lambda capture ... was freed" engine lines (not SCRIPT ERRORs; two of them come
  before the FIVEFIX1 block).
- Page: 0 page errors in 8 played bouts (before / after measurements) and the stills run.

## Stills (1920x1080, opened; nothing cut by the bottom: the page's BOUNDS check 0, the game's _check bad/over empty; no glow)
- `docs/fivefix1/turn_web.png` / `turn_godot.png` - a standing turn: the range sentence on top, YOUR HAND with one card on the strip.
- `docs/fivefix1/coach_web.png` / `coach_godot.png` - the first bout (Learner): the 3-step coach on turn 1, over the header.
- `docs/fivefix1/end_web.png` / `end_godot.png` - a loss: the why line, each judge's rounds, damage by round; `end_log_web.png` /
  `end_log_godot.png` - the same card with FIGHT LOG open.
- `docs/fivefix1/gauntlet_loss_web.png` / `gauntlet_loss_godot.png` - the Gauntlet's loss card: the why line, the pick leaning to SLIP
  ("ANSWERS HIS HEAD PUNCH").
- The game's stills tool draws no men in its instant mode (the same in TOURNEY1B's stills); the page's stills show them.

## Seen, not changed
- The game's option rows now clip their text (a long "does" line ran out of its row - TOURNEY1B's "seen" note; fixed by clipping).
- The game's Gauntlet reward cards look short in the instant stills tool (as before this work).
- No knee clip or painting exists (the Short Knee borrows the teep's).

FIVEFIX1 DONE
