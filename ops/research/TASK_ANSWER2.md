# TASK ANSWER2 - two answers on his turn: a measured trial against today's rules (S607)

Kind: probe (flag-gated engine arm + measurement on the existing instrument; no page change). Model: Opus 5.5, high.
Discipline: game balance, deterministic simulation. Seat: console worker (PC).
Read first: `ops/research/WORKER_S566.md`, `docs/READCARD1_RESULT.md` (the instrument, the release gates, the slots 3 v 4 table),
`docs/V15MIX1_RESULT.md` (v15), `docs/GUARDPOOL1_RESULT.md` if present (how a flag-gated arm went in), proto/mmaduel/engine/v12/turn.mjs
(`o.token = 1` / `o.token = 0`: the one answer per turn today).

Work in a NEW worktree `E:/FightCamp/wt/answer2`, branch `answer2`, cut from origin/main. Node only (no Godot). At most 2 node
processes at once beside the other workers; the watchdog before each batch (RED = wait 5 min). Rows to
`E:/FightCamp/wt_tmp/ANSWER2/` (never inside the repo).

## Why (the owner, S607)
Playing the test page he asked: "why can i play only one card on his turn ? is it a bug ?" Claude: not a bug - one answer per
turn of his, by design (choose which attack to answer, Read to know). Offered: "test two answers per turn as a measured trial";
his answer: "yes". The owner's rulings apply: the strip has 3 places (proto/mmaduel/engine/rulings.json, slots 3) - every arm
and the control run with slots 3.

## Do
1. A rule key `answersPerTurn` (default 1 = today, byte-identical logs) and, where an arm needs it, `answer2Cost` (breath the
   second answer costs) and `answer2Basic` (the second answer may only be Basic Cover), flag-gated in v12/*.mjs the way
   GUARDPOOL1 / SIGNATURE1 added theirs; the bots (LOOKAHEAD / GREEDY / DEFENDER) must use a second answer when they have one
   (say how: the same reactOptions loop, the token count instead of the flag). A check file `proto/mmaduel/engine/check_answer2.mjs`
   proves: default logs unchanged (12 golden bouts each of v14 and v15 with slots 3), the second answer is offered only while a token
   is left, a Read still makes a fitting specialist a sure stop.
2. Arms (each on v14 + slots 3, then the best two on v15 + slots 3), measured on READCARD1's full instrument against the control
   (answersPerTurn 1, slots 3): A2 (two answers, free), A2B1 (the second costs 1 breath), A2BC (the second only Basic Cover),
   A2R (the second only after a Read on this turn). Report every release gate, the Read premium, oracle v NOREAD, the best fixed
   plan, finishes / round 3 / decisions, fighters' win rates, strikers v grapplers, LOOKAHEAD v GREEDY (the thinking premium),
   answers used per turn, and how often the attacker's 3rd card lands.
3. The verdict for the owner in plain words first: what a turn of his feels like with each arm, which (if any) keeps every gate,
   and what it costs the game (e.g. fewer finishes, Reads worth less). No page change: if an arm wins, the page and the rules file
   are a separate step after his yes.

## Feedback loops
- More answers -> fewer hits land -> fewer finishes -> longer bouts -> more turns -> more answers: capped by the round count (3 x 4
  turns, fixed) and the answer token count per turn (the arm's number, 2 at most).
- More answers -> Reads matter less (a blind second answer covers the gap) -> fewer Reads spent -> more Reads held (cap readsMax 3).
- A one-rep trial first: 50 bouts of each arm v the control on one fighter pair; stop and report if an arm's logs show a token
  above the arm's cap or a loop that does not end.

## Not allowed
No change to rules_v14.json / rules_v15.json / content files / rulings.json, to proto/mmaduel/web/, to scripts/ or ops/. Flags off by
default. Never `git add -A`. Ask nothing: decide, write it in the result.

## Contract
- OWNS: proto/mmaduel/engine/answer2/ (the arms, the runner, tables), proto/mmaduel/engine/check_answer2.mjs, flag-gated hooks in
  proto/mmaduel/engine/v12/turn.mjs, proto/mmaduel/engine/v12/bots.mjs, proto/mmaduel/engine/v12/resolve.mjs (only behind
  answersPerTurn > 1), docs/ANSWER2_RESULT.md, docs/answer2/
- RED_TEST: proto/mmaduel/engine/check_answer2.mjs (does not exist on main)
- REGRESSION: check_v12 33/33, check_v13 17/17, check_v14 13/13, check_guard 14/14, check_signature 12/12, check_run 11/11,
  check_v15 8/8, proto/mmaduel/web/check_web.mjs (v14 and v15) unchanged
- VISUAL: none

## Result
`docs/ANSWER2_RESULT.md`: the verdict, the arm table v the control, the gates, the loops' numbers, the files. RESULT lines:
- `RESULT: check_answer2.mjs -> <exact CHECK line>`
- `RESULT: control (1 answer, slots 3) -> gates <n>/10`
- `RESULT: <arm> -> gates <n>/10, finishes <x>%, Read premium <x>, thinking premium <x>` (one line per arm)
Commit by explicit paths on `answer2`, push, last line `ANSWER2 DONE`.

## Prior research
READCARD1 (the instrument; slots 3 v 4), MMACORE3 / MMACORE4 (the gates; the designer's frozen token counts), GUARDPOOL1 (the
Guard as a whole-turn answer: the nearest thing measured), V15MIX1, DESIGNREV1 (the five designers on the defence: one answer each).

## What would a human do?
Try the change he asked about on the same scales as every rules change before it, with the current game as the control, and tell
him in plain words what a turn would feel like.

## Prefab check
None: our own engine and instrument.
