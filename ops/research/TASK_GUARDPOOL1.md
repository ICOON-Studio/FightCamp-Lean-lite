# TASK GUARDPOOL1 - Guard as a pool that soaks several hits (Puncher's Chance fight, rules v14 -> v15 candidate) (S606)

Kind: rules probe (JavaScript engine + bots + measurement; the page is not changed). Model: Opus 5.5, high.
Discipline: card-battler balance, defence design. Seat: console worker (PC). Read `ops/research/WORKER_S566.md` first.
Work in the NEW worktree `E:/FightCamp/wt/guardpool1` on branch `guardpool1` cut from origin/main. Node only, at most 2 node
processes. The watchdog before EVERY batch (`powershell -NoProfile -ExecutionPolicy Bypass -File E:\FightCamp\Lean\ops\Tools\pc_watchdog.ps1 -Once`;
RED = wait 5 min). Two other workers run beside you: SIGNATURE1 (style meters, branch signature1) and DECKPICK1 (card picks
between bouts, branch deckpick1). Check your own process count, not the tab count.

## Why
The owner asked five designers (Fable, Arena, Ziva, Ludo, Dola) to propose their own Puncher's Chance; ALL FIVE put Guard as a
pool (ops/research/DESIGNREV1_COMPARE.md). Today one answer stops one card (FULL / PARTIAL), and Basic Cover is 86% of answers.
A pool makes "many small hits" and "one big shot" different problems. The owner, on Q-S294-435 "Build what all five designers
agree on first": "Yes, build them". Name in everything he reads: Puncher's Chance (never "MMA Duel").

## Do
Base = v14 (`loadV14()`, rules_v14.json + content_v14.json - the Study Him card, Reads earned) with MMACORE4/READCARD1's fighters,
seeds, bots and instrument. Each variant is a NEW flag, default off. One arm per variant, then the best (and, if needed, a combo).
The designers' variants - test at least these; you choose the numbers:
- A (Arena / Ludo): a GUARD answer: instead of one card, the defender puts a pool of N points (3-5) on his whole body, or on one
  zone (bigger, 4-6); each point stops one point of damage, hit by hit, through his whole turn; what is left is lost at turn end.
- B (Fable): a small passive Guard (2) every turn that soaks the hits you did NOT answer, plus the one answer card as today.
- C (Ziva): the answer costs breath (Guard 1, specialist 1, Basic Cover 0) - defence competes with attack for the purse.
- D: Basic Cover becomes a Guard of 2 (the weak universal answer turned into a small pool).
Specialists and the Read stake stay (a fitting specialist after a Read = sure stop + hit back). Show the pool in the event log
(GUARD_SET n, GUARD_SOAK d left) so the page can draw it draining.
Bars (all on the full instrument): release gates >= 9 of 10 (v14 passes 9); Read premium >= 8; oracle v NOREAD >= 65; best fixed
plan <= 60 (grid includes "always Guard", "always Basic Cover", "always Read the first attack"); each fighter 45-55; strikers v
grapplers 47-53; finishes 45-60; draws <= 2%. NEW bar: the answer is a choice - no single answer kind above 60% of answers (today
Basic Cover 86%), and a jab-heavy turn and a one-big-shot turn get different best answers in the logs.

## Feedback loops
- Guard soaks damage -> fewer finishes -> longer bouts -> more Study Him plays -> more Reads -> more sure stops. Cap: readsMax 3,
  Study Him costs a turn point; report Reads earned/spent and round 3 reach per arm. Stop if finishes leave 45-60.
- A pool on one zone -> the attacker switches zones -> the defender guesses the zone: a guessing loop. Report the share of turns
  where the attacker hit the unguarded zone; if it is near 100% the zone pool is a dead choice.
- One-rep trial first: one bout per variant with the full event log read by you before any counted row.

## Not allowed
v14 must not change by one log line (READCARD1's fixtures, the page's MMAWEB CHECK on v14). Edit proto/mmaduel/engine/v12/*.mjs
ONLY with flag-gated branches that default off; keep new code in `proto/mmaduel/engine/v15g/`. SIGNATURE1 edits the same v12
files for its own flags: keep your hooks small and in their own functions, so the two merges do not collide. No edit to
proto/mmaduel/web/, scripts/, tests/, assets/. No Godot, no browser. Raw rows in E:/FightCamp/wt_tmp/GUARDPOOL1/. Never `git add -A`.
No questions in the tab.

## Contract
- OWNS: proto/mmaduel/engine/v15g/, proto/mmaduel/engine/check_guard.mjs, flag-gated hooks in proto/mmaduel/engine/v12/*.mjs,
  docs/GUARDPOOL1_RESULT.md, docs/guardpool1/
- RED_TEST: proto/mmaduel/engine/check_guard.mjs (new): each variant's rule on hand-built states (a 4-pool soaks 2+2 then lets
  3 through; B soaks only unanswered hits; C charges breath), the flags default off, v14 unchanged. Prints `GUARDPOOL1 CHECK: <x>/<y>`.
- REGRESSION: node proto/mmaduel/engine/check_v12.mjs 33/33, check_v13.mjs 17/17, check_v14.mjs 13/13, node proto/mmaduel/web/check_web.mjs (unchanged count)
- VISUAL: none

## Result
`docs/GUARDPOOL1_RESULT.md`: the variant table (every bar), the best arm v v14 side by side, the answer mix per arm, the policies,
"numbers the designer froze that I changed", the rules as DATA (a `rules_v15g.json` the page can load, keys named once, plus
loadV15g like loadV14), and ONE plain verdict for the owner (no jargon): which guard, and what it changes in a fight. RESULT lines:
- `RESULT: check_guard.mjs -> GUARDPOOL1 CHECK: <x>/<y>`
- `RESULT: best arm -> <name>, gates <p>/<t>, answer mix max <kind> <pct>%`
Commit by explicit paths on `guardpool1`, push, last line `GUARDPOOL1 DONE`.

## Prior research
ops/research/DESIGNREV1_COMPARE.md + DESIGNREV1_<SEAT>.md (their guard designs), docs/deckref/mmaarena/REPORT.md (blocks are
pools - the source game), docs/MMACORE4_RESULT.md (Basic Cover 86%, what each lever did), docs/READCARD1_RESULT.md (v14).

## What would a human do?
Try each designer's guard on the same seeds, watch whether the defender's choice starts to depend on what is coming, and check
the dumb plan ("always guard") cannot win.

## Prefab check
None: our engine.
