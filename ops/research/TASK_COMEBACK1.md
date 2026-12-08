# TASK COMEBACK1 - "the puncher's chance" as a rule: a measured trial against today's rules (S608)

Kind: probe (flag-gated engine arm + measurement on the existing instrument; no page change). Model: Opus 5.5, high.
Discipline: game balance, deterministic simulation. Seat: console worker (PC), after ANSWER2 lands (same instrument, node only).
Read first: `ops/research/WORKER_S566.md`, `docs/READCARD1_RESULT.md` (the instrument, the release gates), `docs/V15MIX1_RESULT.md`
(v15), `docs/GUARDPOOL1_RESULT.md` and `docs/ANSWER2_RESULT.md` if present (how a flag-gated arm went in),
`ops/research/DESIGNREV1_COMPARE.md` row "The comeback" and `ops/research/DESIGNREV1_FABLE.md` / `DESIGNREV1_LUDO.md` /
`docs/DESIGNREV1_ARENA.md` (the three proposals in their own words), `ops/research/Q_COMEBACK_S607.md` (what he was asked),
proto/mmaduel/engine/v12/resolve.mjs (KNOCKDOWN), v12/state.mjs, v12/odds.mjs.

Work in the EXISTING worktree `E:/FightCamp/wt/answer2` (ANSWER2 is merged; E: is too full for a new one): `git fetch --no-write-fetch-head origin` then `git switch -c comeback1 origin/main` there. Node only (no Godot). At most 2 node
processes at once beside the other workers; the watchdog before each batch (RED = wait 5 min). Rows to
`E:/FightCamp/wt_tmp/COMEBACK1/` (never inside the repo). E: is low on space: no copies of the repo.

## Why (the owner, S607-S608)
The game is called Puncher's Chance. Two of five designers (Fable, Ludo) proposed making the name a rule: once a bout, when a
fighter is well behind, a Heavy punch that lands on an opening knocks the other man down. Arena proposed a variant: one costly
technique unlocks when a body zone is down to half. Dola and Ziva: no comeback rule. Board Q-S294-436 asked "Make the name a rule:
once a bout, when far behind, one big punch can drop him?"; his answer: **"Yes, measure it"**. It goes live only if the balance
gates hold and he says yes after the numbers. His rulings apply: the strip has 3 places (proto/mmaduel/engine/rulings.json,
slots 3) - every arm and the control run with slots 3.

## Do
1. Rule keys, flag-gated in v12/*.mjs the way GUARDPOOL1 / SIGNATURE1 / ANSWER2 added theirs (default off = today, byte-identical
   logs): `comeback` (off | "kd" | "unlock"), `comebackBehind` (how far behind counts: define it from the state the player SEES -
   health / zone damage gap or the judges' score - and say which and why), `comebackUses` (1 a bout). The state shows the chance
   as armed (one flag the page could light later). The bots (LOOKAHEAD / GREEDY / DEFENDER) must know it: the trailing bot plays
   for the opening when armed, the leading bot defends against it (say how, in the same lookahead).
   A check file `proto/mmaduel/engine/check_comeback.mjs` proves: default logs unchanged (12 golden bouts each of v14 and v15 with
   slots 3), the chance arms only when behind by the threshold, it fires at most `comebackUses` times, a covered / read opening
   still stops it (a Read must still answer it - the chance is never unanswerable).
2. Arms (each on v15 + slots 3, then the best one also on v14 + slots 3), measured on READCARD1's full instrument against the
   control (comeback off, slots 3):
   - CBK-A: Fable/Ludo - armed when well behind (threshold A); a Heavy that LANDS on an opening = a knockdown (the normal knockdown
     path, not an instant KO).
   - CBK-B: the same with a tighter threshold (only when far behind) - pick A and B so that A arms in roughly 1 bout of 3 and B in
     roughly 1 of 6 on the control's logs; report the exact arming rates.
   - CBK-U: Arena - one costly technique unlocks when one of your zones is at half or less (costs breath; once a bout).
   Report every release gate, the Read premium, oracle v NOREAD, the best fixed plan (a grid search, never hand bars), finishes /
   round 3 / decisions, fighters' win rates, strikers v grapplers, LOOKAHEAD v GREEDY (the thinking premium), and the comeback's
   own numbers: how often it arms, how often it fires, how often a fired chance turns the bout (the trailing fighter wins), and how
   often the LEADER loses a bout he was clearly winning (the "robbed" rate - too high = it feels cheap).
3. The verdict for the owner in plain words first: what the moment feels like (who gets it, how often, can he see it coming, can he
   stop it), which arm keeps every gate, and what it costs the game. No page change: if an arm wins, the page, the rules file and the
   Godot port are a separate step after his yes.

## Feedback loops
- Behind -> chance armed -> knockdown -> the trailer catches up -> he is no longer behind -> the chance disarms: capped by
  `comebackUses` (1 a bout) - it can never fire twice, whatever the gap does afterwards.
- Armed -> the leader defends the opening (Reads, covers) -> fewer of the leader's attacks -> the gap shrinks without the chance
  firing -> it disarms: capped by the round count (3 x 4 turns, fixed) and readsMax 3; report how much of the change comes from
  this "threat" effect v the chance firing.
- A fighter could stay behind on purpose to arm it: capped because being behind loses on the cards; report whether any fixed plan
  or bot ever trails on purpose (the grid search must include a "sandbag" plan).
- A one-rep trial first: 50 bouts of each arm v the control on one fighter pair; stop and report if any log shows the chance firing
  more than `comebackUses`, arming while ahead, or a bout that does not end.

## Not allowed
No change to rules_v14.json / rules_v15.json / content files / rulings.json, to proto/mmaduel/web/, to scripts/ or ops/. Flags off by
default. Never `git add -A`. Ask nothing: decide, write it in the result. No fun / PLAY score (CLAUDE.md: fun is rated only after
it is played) - balance and depth only.

## Contract
- OWNS: proto/mmaduel/engine/comeback1/ (the arms, the runner, tables), proto/mmaduel/engine/check_comeback.mjs,
  proto/mmaduel/engine/v12/turn.mjs, proto/mmaduel/engine/v12/bots.mjs, proto/mmaduel/engine/v12/resolve.mjs,
  proto/mmaduel/engine/v12/state.mjs (each only behind the comeback flag), docs/COMEBACK1_RESULT.md, docs/comeback1/
- RED_TEST: proto/mmaduel/engine/check_comeback.mjs (does not exist on main)
- REGRESSION: check_v12 33/33, check_v13 17/17, check_v14 13/13, check_guard 14/14, check_signature 12/12, check_run 11/11,
  check_v15 8/8, check_answer2 (if merged), proto/mmaduel/web/check_web.mjs (v14 and v15) unchanged
- VISUAL: none

## Result
`docs/COMEBACK1_RESULT.md`: the verdict, the arm table v the control, the gates, the comeback's own numbers, the loops' numbers,
the files. RESULT lines:
- `RESULT: check_comeback.mjs -> <exact CHECK line>`
- `RESULT: control (off, slots 3) -> gates <n>/10`
- `RESULT: <arm> -> gates <n>/10, arms <x>%, fires <x>%, turns <x>%, robbed <x>%, finishes <x>%, Read premium <x>` (one per arm)
Commit by explicit paths on `comeback1`, push, last line `COMEBACK1 DONE`.

## Prior research
DESIGNREV1 (the five designers; 2 of 5 for the rule), READCARD1 (the instrument), MMACORE3 / MMACORE4 (the gates), KDHEAL1 (how a
knockdown and its recovery work today), GUARDPOOL1 / SIGNATURE1 (flag-gated arms on this engine), V15MIX1.

## What would a human do?
Try the designers' idea on the same scales as every rules change before it, with the current game as the control, count how often
it saves a losing fighter and how often it robs a winning one, and tell him in plain words what the moment would feel like.

## Prefab check
None: our own engine and instrument.
