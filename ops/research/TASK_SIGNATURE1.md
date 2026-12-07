# TASK SIGNATURE1 - one signature mechanic per style, shown on screen (Puncher's Chance fight, v14 -> v15 candidate) (S606)

Kind: rules probe (JavaScript engine + bots + measurement; the page is not changed). Model: Opus 5.5, high.
Discipline: card-battler design (character identity, engines), balance. Seat: console worker (PC). Read `ops/research/WORKER_S566.md`
first. Work in the NEW worktree `E:/FightCamp/wt/signature1` on branch `signature1` cut from origin/main. Node only, at most 2 node
processes. The watchdog before EVERY batch (`powershell -NoProfile -ExecutionPolicy Bypass -File E:\FightCamp\Lean\ops\Tools\pc_watchdog.ps1 -Once`;
RED = wait 5 min). Two other workers run beside you: GUARDPOOL1 (branch guardpool1) and DECKPICK1 (branch deckpick1).

## Why
All five designers the owner asked (ops/research/DESIGNREV1_COMPARE.md) give each style ONE signature mechanic, shown as a meter:
today the four fighters differ only by stats and deck. The owner, on Q-S294-435: "Yes, build them". Name in everything he reads:
Puncher's Chance.

## Do
Base = v14 (`loadV14()`, the Study Him card), the four fighters, MMACORE4/READCARD1's seeds, bots and instrument. Each meter is a
NEW flag, default off; first each style's meter ALONE (the other three off), then all four together.
Starting designs (the designers' consensus - you choose the numbers; every meter capped and shown):
- Pressure Boxer - COMBO CHAIN: each landed punch in a turn builds the chain (0-3); the next punch +1 damage per step; a miss or
  a stop breaks it. (Fable: Rhythm buys a 5th slot - test it as a second boxer arm.)
- Range Kickboxer - CHOP: each landed leg kick +1 Chop on HIM (0-3 or 0-5); at the threshold his steps and slips cost +1 breath
  (Dola: his movement costs more; Arena: Chop 3 = his leg attacks cost less for you).
- Chain Wrestler - CONTROL: each turn ended on top or with him on the cage +1 (0-3/5); spend or passive: his escapes / stand-ups
  cost +1 breath per level, or drain 1 of his breath a turn (Fable: Ride). An escape clears 2.
- BJJ Technician - SUB THREAT: each ground step (sweep, pass, back take, a failed sub) +1 (0-3), kept across rounds; at 3 his
  next submission attempt counts double / cannot be answered by Basic Cover. A sweep or a stand-up against him -1.
Each meter appears in the event log (METER p kind value) so the page can draw it, and each fighter's 2 face-up traits (an edge and
a gap, plain words) are written in `content` for the page.
Bars (full instrument): release gates >= 9 of 10; each fighter 45-55; strikers v grapplers 47-53; no fighter beats all three; Read
premium >= 8; oracle >= 65; best fixed plan <= 60 (grid includes "max the meter, ignore the rest" per style); finishes 45-60;
draws <= 2%. NEW bar: each meter matters - the style with its meter on beats the same style with it off by 5+ points in the
mirror-seat test, and the meter reaches its payoff in at least 40% of that style's bouts.

## Feedback loops
- Combo chain: landed punches -> more damage -> he is rattled (-1 to hit) -> more punches land. Cap: chain 3, broken by a stop.
- Chop: leg kicks -> his steps cost more -> he cannot leave kick range -> more leg kicks. Cap: Chop max; LIMPING exists - report
  how often both stack, and cap the sum.
- Control: on top -> Control -> his escapes cost more -> he stays under. Cap: max level, escape clears 2, the referee stand-up rule.
- Sub threat: ground steps -> threat -> stronger sub -> more ground. Cap 3, sweep/stand-up -1.
- One-rep trial first: one bout per meter with the full event log read by you before any counted row.

## Not allowed
v14 must not change by one log line. Edit proto/mmaduel/engine/v12/*.mjs ONLY with flag-gated branches that default off; keep new
code in `proto/mmaduel/engine/v15s/`. GUARDPOOL1 edits the same v12 files: keep your hooks small and in their own functions so the
merges do not collide. No edit to proto/mmaduel/web/, scripts/, tests/, assets/. No Godot, no browser. Raw rows in
E:/FightCamp/wt_tmp/SIGNATURE1/. Never `git add -A`. No questions in the tab.

## Contract
- OWNS: proto/mmaduel/engine/v15s/, proto/mmaduel/engine/check_signature.mjs, flag-gated hooks in proto/mmaduel/engine/v12/*.mjs,
  docs/SIGNATURE1_RESULT.md, docs/signature1/
- RED_TEST: proto/mmaduel/engine/check_signature.mjs (new): each meter's rule on hand-built states, the caps, the flags default
  off, v14 unchanged. Prints `SIGNATURE1 CHECK: <x>/<y>`.
- REGRESSION: node proto/mmaduel/engine/check_v12.mjs 33/33, check_v13.mjs 17/17, check_v14.mjs 13/13, node proto/mmaduel/web/check_web.mjs (unchanged count)
- VISUAL: none

## Result
`docs/SIGNATURE1_RESULT.md`: per meter alone (every bar, the mirror-seat value, payoff reach), all four together v v14, the
matchup grid, the policies, "numbers the designer froze that I changed", the rules as DATA (`rules_v15s.json` + loadV15s, keys
named once; the traits text), and ONE plain verdict for the owner: does each style now feel different, in one line each. RESULT lines:
- `RESULT: check_signature.mjs -> SIGNATURE1 CHECK: <x>/<y>`
- `RESULT: all four on -> gates <p>/<t>, fighters <min>-<max>, meter value <min>-<max> points`
Commit by explicit paths on `signature1`, push, last line `SIGNATURE1 DONE`.

## Prior research
ops/research/DESIGNREV1_COMPARE.md + DESIGNREV1_<SEAT>.md (each designer's four meters), docs/deckref/sts2/REPORT.md (one extra
axis per character), docs/MMACORE4_RESULT.md, docs/READCARD1_RESULT.md, docs/ARTS_SCOPE_S601.md (more arts join later by a recipe).

## What would a human do?
Give each style one thing it builds that the player can see and the opponent can fight, test each alone against the same seeds,
and kill any meter that does not change who wins.

## Prefab check
None: our engine.
