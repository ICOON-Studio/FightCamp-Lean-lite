# ANSWERPICS1 - the bought pack's slip and blocks on the fight page (S592, console worker)

Brief: `ops/research/TASK_ANSWERPICS1.md` (worker rules `ops/research/WORKER_S566.md`). Verdict followed: LAYERS (one man per
picture, the page places each; `docs/LAYERS1_RESULT.md`, `docs/FIGHT4PIC_RESULT.md`), on the runs ANIMOANS1 made
(`docs/ANIMOANS1_RESULT.md`). Nothing under `proto/twohands/core/` changed; no picture made; no render, no Godot.

## What plays where
| answer | Long | Mid | Close |
|---|---|---|---|
| Slip v a straight HEAD punch (jab, stiff jab, cross) | **new scene** (`<side>_ans_slip`) | **new scene** (`_ans_slip_r2`) | today's run |
| Slip v a straight BODY punch (body jab, body cross) | today's run | today's run | today's run |
| Roll (a hook / overhand slipped) | today's run | today's run | today's run |
| Block v a head jab / stiff jab / cross | **new scene** (`_ans_blockhigh`) | **new scene** (`_ans_blockhigh_r2`) | today's run |
| Block v a body jab / body cross | **new scene** (`_ans_blocklow`) | **new scene** (`_ans_blocklow_r2`) | today's run |
| Block v a hook, overhand, body hook, uppercut | today's run (fallback: "no stop measured") | today's run | today's run |
| any, with `?ans=0` in the address | today's run | today's run | today's run |

Decided (not in the brief, why):
- **The slip scene only for HEAD punches.** The brief said "a Slip against a straight punch"; the body jab is straight too, and
  the first run drew a lay-back against a body jab (`red_body_jab_landed v blue_ans_slip`). A lean back from a punch at the
  belt does not read; the pack has no body slip. Body slips keep today's run.
- **A block stops the punch short.** The first green run (all six shown) had the Mid high block and both low blocks WRONG
  by eye: the block takes bring the defender's arms and head 0.1-0.2 m toward the punch (ANIMOANS1's numbers), so the landed
  run's glove ended past the raised glove on the cheek and past the forearm in the ribs. answerPlan now holds the attacker
  short at the contact by a measured amount (`STOP` in `fight4_layers.js`): measured on the part masks at the contact
  frame, BOTH men attacking, the clean band = the glove's front 26 px on the blocking arm (20 px or more) and at most 2 px on
  any other part of him. Bands (cm) and the value taken:
  | block v punch | Long red / blue attacks | taken | Mid red / blue attacks | taken |
  |---|---|---|---|---|
  | high v jab | 12-16 / 8-14 | 13 | 18-22 / 14-20 | 19 |
  | high v cross | 10-16 / 12-18 | 14 | 28-34 / 26-32 | 30 |
  | low v body jab | 14-36 / 12-32 | 20 | 14-36 / 8-28 | 20 |
  | low v body cross | 12-36 / 8-30 | 20 | 20-40 / 10-32 | 24 |
  The stop ramps in from the attacker's first frame, holds to his last, and eases out by the end of the scene. A punch with
  no measured band (the hooks, the overhand, the uppercut) falls back to today's run, with the reason in `window.f4Answers`.
  The slips need no stop: the same measure gives 0 px on the head at every range, both directions, for jab and cross.

## How it is built
- `fight4_layers.js` (98 lines): `answerPlan(RUNS, att, def, d, last)` beside `tradePlan`. The two share three helpers
  pulled out of tradePlan unchanged in what they do: `carryOf` (the gap to the last picture), `put` (one man placed in a
  step, the gap eased x0.45), `done` (the last picture held, three guard frames, `files`, `carryIn`). The defender's clock
  is shifted so his contact frame meets the attacker's; the step at the contact carries `contact: 1`.
- `fight4.html` (370 lines): `playTrade`'s drawing loop is now `drawPlan(P, rec, top, follow)`, used by both the trade
  (follow = the take's own draw order, as before) and the answer (`playAnswer`: the attacker always in front, as the
  sheets judged). `playNew` takes the answer branch for `slipped` (straight, head) or `blocked` at `d >= 2`, unless
  `?ans=0`. Every scene goes into `window.f4Answers` (pair, answer, range, fallback, startPx / endPx / carryPx); with
  `?fast=1` the run names go to `window.f4Played` and nothing is drawn. `?anshold=<ms>` holds the contact step (the test's
  shot). Caption, beat strip, cards and every number untouched.
- `version.js`: 0.592.1.

## The six shots (opened, each; `ops/previews/s592_answerpics1/`, git-ignored, on this PC)
Ring clip at 2x, the page's own camera, taken at the contact step of the scene:
- `ans_slip_long.png` - your jab, Ghost lays back: the jab is fully out and ends well short of his head. Reads as a miss.
- `ans_slip_mid.png` - Ghost's cross, you lay back: the cross passes in front of your face, head leaned away. Reads.
- `ans_blockhigh_long.png` - your jab, Ghost's rear glove up: your glove lands on his glove in front of his face. Reads.
- `ans_blockhigh_mid.png` - Ghost's jab, your rear glove up: his glove meets your raised glove at the side of your face
  (before the stop it was on the cheek past the glove). Reads, tighter than Long.
- `ans_blocklow_long.png` - Silk's body jab (you are Ghost), elbows on the ribs: the glove stops on your forearm / lead glove.
- `ans_blocklow_mid.png` - Iron's body jab, elbows down: the glove stops on your forearm. Reads.
Both men whole, head to feet, in all six; no glove through a head; nothing drawn on or near the fighters.

## Jumps (px, each man, the scene's first and last picture v the picture before / after; bar 8)
Every start edge 0 (the carry-in eases from the last picture). End edges into the guard picture: 0 to 0.5. Two end edges over
8, neither made by the scene: 10.3 (blue) into `blue_body_jab_landed_0` = that two-man run's own frame 0 against the Long
guard spot (`(root[0] - guard root[0]) x 130.2` = 10.26 px; every guard picture before that run jumps the same today), and
42.8 into `blue_guard_bob_0` after a Mid scene = the range changed to Long after the exchange and the idle picture switches
range without a step run (the trade does the same). Full list: `ops/previews/s592_answerpics1/answers.json`.

## Test lines as printed
- RED before the page edit: `python proto/twohands/tools/fight4_page_answers.py <out> 1` -> `NEVER CAME UP: slip_3, slip_2,
  blockhigh_3, blockhigh_2, blocklow_3, blocklow_2 (bouts 1, 274 s)` / `ANSWERS shown=0/6 errors=0`.
- GREEN (final, with the stop): `python proto/twohands/tools/fight4_page_answers.py <out> 24`:
```
SHOT ans_blockhigh_long.png blue_jab_landed v red_ans_blockhigh silk v ghost seed 5
SHOT ans_slip_long.png blue_jab_landed v red_ans_slip silk v ghost seed 5
SHOT ans_slip_mid.png red_cross_landed_r2 v blue_ans_slip silk v ghost seed 5
SHOT ans_blockhigh_mid.png red_jab_landed_r2 v blue_ans_blockhigh silk v ghost seed 5
FALLBACK red_overhand_landed_r2 v blue_ans_blockhigh d=2 no stop measured for overhand v blockhigh (silk v iron seed 5)
SHOT ans_blocklow_mid.png red_body_jab_landed_r2 v blue_ans_blocklow silk v iron seed 5
FALLBACK red_lead_hook_landed_r2 v blue_ans_blockhigh d=2 no stop measured for lead_hook v blockhigh (ghost v silk seed 5)
FALLBACK red_lead_hook_landed_r2 v blue_ans_blockhigh d=2 no stop measured for lead_hook v blockhigh (ghost v silk seed 5)
FALLBACK red_lead_hook_landed_r2 v blue_ans_blockhigh d=2 no stop measured for lead_hook v blockhigh (ghost v silk seed 5)
SHOT ans_blocklow_long.png red_body_jab_landed v blue_ans_blocklow ghost v silk seed 5
NEVER CAME UP: none (scouted 3 bouts, replayed 3, 448 s)
ANSWERS shown=6/6 errors=0
```
  The test scouts each bout of its list with `?fast=1` (same rules, seed and clicks) and replays at real speed only the
  bouts that bring a scene not yet shot (a real-speed bout is ~4.5 min; the first version, which played every bout at real
  speed and did not press Continue, got 2 of 6 in 8 bouts).
- `?ans=0` (a throwaway check, seed 5 Ghost v Silk, fast): 0 answer scenes, 25 slipped / blocked two-man runs played; without
  it: 24 answer records (22 scenes, 2 fallbacks on blocked hooks), 3 old runs left (Close, rolls).
- `node --check` on the page's module, `fight4_layers.js`, `version.js`: ok. `node proto/twohands/core/fight4_check.mjs` ->
  `FIGHT4_CHECK ok=105 bad=0`.
- `fight4_page_play.py <out> 1920 945 250 31` -> `bouts finished 7 ... stage {'w': 1920, 'h': 945, 'low': 928, 'scroll': False}, errors 0`
- `fight4_page_play.py <out> 1360 633 200 32` -> `bouts finished 6 ... stage {'w': 1286, 'h': 633, 'low': 622, 'scroll': False}, errors 0`
- `fight4_page_guard.py` -> `FIGHT4_GUARD ok; lowest pixel 928; page errors []`
- `fight4_page_moves.py` -> `FIGHT4_MOVES ok; lowest pixel 928; page errors []`
- `fight4_page_step.py` -> `FIGHT4_STEP ok; page errors []`
- `fight4_page_read.py <out> 8` -> `FIGHT4_READ ok; lowest pixel 928; page errors []`
- `fight4_page_corner.py` -> `FIGHT4_PAGE_CORNER ok {...} []`
Watchdog before each page test; it read RED (memory 93-98%, ArcheAge open) for ~40 minutes at the start, and nothing ran until it
read AMBER / GREEN.

## What is still not right
1. **Blocked hooks / overhand / uppercut** still play today's two-man run (no band measured; the rear-glove parry is a
   straight-punch block - a hook comes round it). The Check Hook at Mid is blocked often (Ghost v Silk: 3 in one bout).
   Needs a hook block take (the pack's Rear_Catch or Lead_Wedge were ruled out by ANIMOANS1) or a band measured against a
   hook-side glove.
2. **The cross at Mid with a high block stops 30 cm short** - the only clean band; the cross reads as falling short more than
   as blocked. Not one of the six shots (the shot is a jab); worth a look when it comes up.
3. **Close** still has today's runs for every answer (ANIMOANS1: three of four lean into the punch there).
4. **The roll** is not wired (the head at the other man's hips; needs a half-size bake).
5. **Slips v body punches** keep today's run (decided above).
6. The answer scene is a few frames longer than today's run (the defender's tail back to guard, ~1.4 s); judged by the owner
   when he plays.
7. After a block the attacker eases from the stop back to his spot while standing in his last frame (0.13-0.30 m over the
   ~0.8 s the defender takes to come back) - a small glide, visible at the 30 cm cross.

ANSWERPICS1 DONE
