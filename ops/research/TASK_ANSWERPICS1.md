# TASK ANSWERPICS1 - the bought pack's slip and blocks play on the fight page (S592)

Kind: build (the page only). Model: claude-opus-5-5. Discipline: boxing (Puncher's Chance).
Seat: console worker (PC). Estimate: 1-2 hours. Read first: `ops/research/WORKER_S566.md`.

## Why
Owner S591: "should we start with cascadeur subscription and the animations i purchased ?" / "Yes, start it". ANIMOANS1
(`docs/ANIMOANS1_RESULT.md`, read it whole) baked the bought boxing pack onto our boxer and made four answers as ONE-MAN
runs, both colours, every range: `<colour>_ans_slip`, `_ans_roll`, `_ans_blockhigh`, `_ans_blocklow` (`_r2` = Mid,
`_r1` = Close, no suffix = Long), in `proto/twohands/img/layers/` with rows in its `frames.json` (each row has `contact`).
Nothing plays them yet: `proto/twohands/fight4.html` still shows the old two-man run `<attacker>_<punch>_slipped` /
`_blocked` when a punch is slipped or blocked.

The launching session looked at the sheets (`ops/previews/s591_animoans1/sheets/`): the slip (lay back), the high block
(rear-glove parry) and the low block (elbows on the ribs) read well at LONG and MID. NOT to be wired: the ROLL (the man
folds to belt height, his head at the other man's hips: it needs a new bake at half size first) and everything at CLOSE
(three of four lean into the punch).

## Do
1. Read how a TRADE is one scene today: `proto/twohands/fight4_layers.js` (`tradePlan`: each man from his own one-man
   run, lined up on the contacts, stood on the range's guard spot, the gap to the last picture eased out, three guard
   frames back) and in `fight4.html` `playTrade`, `playNew`, `outOf`, `runFor`, `endTrade`, `lastPos`. And how the
   sheets laid an answer against a punch: `tools/animo_ans_sheets.py` (the attacker from his own LANDED one-man run, so
   his glove goes where the head was; the defender from his `_ans_` run; the two contacts lined up; the attacker drawn
   in front).
2. In `fight4_layers.js` add `answerPlan(RUNS, att, def, d, last)` beside `tradePlan` (share its helpers; do not copy
   forty lines): `att = { side, run }` = the attacker's LANDED two-man run name at this range (his own layer row is
   read from it), `def = { side, ans }` = `slip` | `blockhigh` | `blocklow`. Same return shape as `tradePlan`
   (`steps`, `files`, `carryIn`, or `{ miss: [...] }` when a row is missing).
3. In `fight4.html` `playNew`: when a punch's outcome is `slipped` (a Slip against a straight punch - NOT `rolled`) or
   `blocked`, and the range is Long or Mid (`d >= 2`), play the answer scene: `blockhigh` or `blocklow` by where the
   punch goes (`CARDS[e.id].zone === 'body'` is low). On `miss`, at Close, for `rolled`, and with `?ans=0` in the
   address: today's two-man run, exactly as now. The new pictures are ON by default (owner S221: new things ship on).
   Record every answer scene in `window.f4Answers` as `playTrade` does in `window.f4Trades` (the pair, the range, a
   fallback's reason, the jump in px of each man at both edges); with `?fast=1` push the run names to `window.f4Played`
   and draw nothing, as the trade does.
4. The caption, the beat strip, the cards row and every number stay exactly as they are: only the ring picture changes.
   Nothing is drawn on or near the fighters.
5. A page test `proto/twohands/tools/fight4_page_answers.py <out>` (pattern: `fight4_page_guard.py` /
   `fight4_page_corner.py` in the same folder; Playwright, msedge, headless, real clicks): plays bouts until a slip, a
   high block and a low block have each been SHOWN at Long and at Mid (six scenes; a seed list and a cap of bouts; say
   which never came up), saves one shot at the contact step of each, prints for each the jump in px at both edges (bar
   8) and any fallback, and ends `ANSWERS shown=<n>/6 errors=<n>`. OPEN all six shots with the file tool: the punch
   must visibly miss past the head (slip), meet the raised glove (high block), meet the forearm (low block); both men
   whole, head to feet; no glove through a head.
6. Regression after the edit: extract the page's module and `node --check` it; then
   `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 250 31` and `... 1360 633 200 32` (0 errors, no
   scrolling), `fight4_page_guard.py <out>`, `fight4_page_moves.py <out>`, `fight4_page_step.py <out>`,
   `fight4_page_read.py <out> 8`, `fight4_page_corner.py <out>`.
7. One line in `proto/twohands/version.js`: a new top entry `0.592.<next free n>` (read the top of the file first; no
   apostrophes inside the single-quoted strings; `node --check proto/twohands/version.js`). Plain words for the owner,
   for example: Slips and blocks at long and middle range are now drawn from the bought boxing pack.
8. RESULT `docs/ANSWERPICS1_RESULT.md`: what plays where (a small table: answer x range -> new scene or today's run),
   the six shots and what each shows, the jumps, the test lines as printed, what is still not right. Last line
   `ANSWERPICS1 DONE` or `ANSWERPICS1 BLOCKED: <why>`. Commit your own paths (`git commit -m "<message>" -- <paths>`)
   and push.

## Feedback loops
None: pictures only; no rule and no number of the fight changes (`node proto/twohands/core/fight4_check.mjs` stays
`FIGHT4_CHECK ok=105 bad=0`; you edit nothing under `proto/twohands/core/`).

## Not allowed
- No edit under `proto/twohands/core/`, no render, no Godot, no new picture file: the pictures exist.
- Before each page test: `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`; RED =
  wait 5 minutes and look again. One browser test at a time. The owner may be playing his own game: nothing opens on
  his monitors (no visible browser, no image viewer; shots are read with the file tool).
- The page is under the 500-line rule and its lines are long: keep the addition small, reuse `playTrade`'s drawing loop
  (make it one function both use) instead of a second copy.
- Two critic workers are alive in this checkout: touch only your files, commit by pathspec, never `git add -A`, never a
  bare stash / reset / checkout / clean.

## Contract
- OWNS: proto/twohands/fight4.html, proto/twohands/fight4_layers.js, proto/twohands/version.js (one line),
  proto/twohands/tools/fight4_page_answers.py, docs/ANSWERPICS1_RESULT.md
- RED_TEST: `python proto/twohands/tools/fight4_page_answers.py <out>` -> `ANSWERS shown=0/6` before the page edit (write
  the test first and run it red)
- REGRESSION: `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 250 31` -> errors 0;
  `node proto/twohands/core/fight4_check.mjs` -> `FIGHT4_CHECK ok=105 bad=0`
- VISUAL: the six contact shots, opened by the worker and again by the launching session

## VISUAL GATE
Red first: before the edit the answer test shows 0 of 6 (the page plays the old two-man runs). After: in each of the six
shots the answer reads at a glance on the page's own ring picture and camera - the cross passes in front of a head that
has leaned back, the jab stops on the raised rear glove, the body jab stops on the forearm - both men whole and head to
feet, no jump over 8 px at a scene's edges, nothing drawn on or near the fighters. Judged on the shots, never from
numbers alone; the owner closes it when he plays.

## Prior research
`docs/ANIMOANS1_RESULT.md` (the runs, their contacts, what fails at Close and why), `docs/FIGHT4PIC_RESULT.md` (the trade
as one scene from one-man layers, the 8 px edge bar), `docs/LAYERS1_RESULT.md` (one man per picture, the page owns each
spot). This task follows their verdict: LAYERS - one man per picture, the page places each.

## What would a human do?
An animator who bought a pack of defensive moves lays each over the punch it answers, checks by eye that the glove
misses or is met, and keeps his old drawing wherever the new one does not read.

## Prefab check
The bought Animo boxing pack, already baked and rendered (ANIMOANS1); nothing more to buy or download.
