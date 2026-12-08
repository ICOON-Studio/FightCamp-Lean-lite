# TASK COMEBACK2 - knockdowns worth more, so the puncher's chance can turn a bout (S608)

Kind: probe (flag-gated engine arms + measurement), then a TEST set if one wins. Model: Opus 5.5, high.
Discipline: game balance, deterministic simulation. Seat: console worker (PC), node only.
Read first: `docs/COMEBACK1_RESULT.md` whole (the chance is safe but rare: arms 1 bout in 3, a clean knockdown 1 in 50, the trailer
wins no more than today; "a knockdown is a judges' point and a lost turn"), `docs/KDHEAL1_RESULT.md` (how a knockdown and its
recovery work), `docs/READCARD1_RESULT.md` (instrument, gates), `docs/ANSWER3_RESULT.md` (main now plays a Read earns a second
answer on every rule set), `docs/TOURNEY1_RESULT.md` (TEST 1.6, dead turns), proto/mmaduel/engine/v12/resolve.mjs (KNOCKDOWN),
v12/state.mjs, rulings.json, `ops/research/WORKER_S566.md`.

## Why (the owner, S608)
Board Q-S294-440 "Puncher's chance measured: safe but rare (1 bout in 50). Build it as is, or make knockdowns worth more first?" -
his answer: **"Knockdowns worth more"**. The game is called Puncher's Chance: a knockdown must be a moment that can swing a bout,
and the chance (COMEBACK1's CBKA) must then matter.

## Do
1. Flag-gated keys (default off = today, byte-identical logs; the check proves it) for these arms, each on v15 + rulings (as the page
   plays today), then the best two on v14 + rulings and on TEST 1.6 if TOURNEY1B has merged it:
   - KDB "the count costs": the downed man gets up with 2 less breath and his next strip has 2 places, not 3.
   - KDR "rattled for real": after a knockdown his head takes +1 damage a hit until the round ends, and he loses 1 Read.
   - KDM "momentum swings": the man who scored it gains 2 Momentum and an extra Read; the downed man loses all Momentum.
   - KD3 "three knockdowns": three knockdowns in a round, or four in a bout, is a TKO (the standing count rule).
   - combinations a grid shows are worth it (no hand-picked bars).
   Each arm WITH and WITHOUT the puncher's chance (CBKA) on.
2. Measure on READCARD1's full instrument v the control (v15 + rulings, chance off): the 10 gates, fighters per matchup, Read
   premium, thinking premium, finishes / KO share / decisions, and THE KNOCKDOWN'S OWN NUMBERS: knockdowns a bout, how often the
   man who scores the first knockdown wins (today's number first), how often a trailer who scores a knockdown wins, and with the
   chance: arms / fires / turns / robbed as COMEBACK1 measured them.
3. The verdict in plain words first: what a knockdown feels like with each arm, which arm makes the chance turn more bouts while
   keeping every gate and a robbed rate under 3%, and what it costs. If one wins, write it as a TEST set (rulings TEST keys or a
   rules file the page offers as a choice) - never LIVE without his yes; the page and the game show it (a knockdown banner says what it
   cost him, his breath / places / Reads change visibly); version + changelog; check_web green; the GDScript port and its match test.

## Feedback loops
- Knockdown -> he is weaker -> more knockdowns -> a finish: capped by the round count, KD3's TKO is the cap itself; finishes must stay
  45-60% - report the KO share.
- Knockdown -> the scorer gains Momentum / a Read -> more power cards -> more knockdowns (KDM): capped by Momentum 3 and readsMax 3.
- Behind -> the chance -> a knockdown worth more -> the leader is hurt -> the chance disarms: capped by comebackUses 1.
- A one-rep trial first (50 bouts an arm, one pair); stop on a bout that does not end or a fighter knocked down more than 6 times.

## Not allowed
No change to rules_v14 / v15 files; LIVE unchanged without his yes. No generated art, no glow. Never `git add -A`. Ask nothing.
Another worker (FIVEFIX1, later) will touch the page's turn UI: keep page changes to the knockdown banner and the rules picker.

## Work
The EXISTING worktree `E:/FightCamp/wt/answer2`: `git fetch --no-write-fetch-head origin`, `git switch -c comeback2 origin/main`.
Rows to E:/FightCamp/wt_tmp/COMEBACK2/ (delete them at the end; keep the tables in docs/comeback2/). Commit by explicit paths, push.

## Contract
- OWNS: proto/mmaduel/engine/comeback2/, proto/mmaduel/engine/check_comeback2.mjs, proto/mmaduel/engine/v12/resolve.mjs,
  v12/state.mjs, v12/bots.mjs (flag-gated only), rulings.json TEST keys, the page's knockdown banner + rules picker + version / words,
  the GDScript port's matching files, docs/COMEBACK2_RESULT.md, docs/comeback2/
- RED_TEST: proto/mmaduel/engine/check_comeback2.mjs (does not exist on main)
- REGRESSION: check_v12..v15, check_answer2/3, check_comeback, check_tourney1 (if merged), check_web v14 / v15, mmaduel match tests
- VISUAL: docs/comeback2/knockdown_banner_web.png, _godot.png (opened) - only if an arm ships to TEST

## Result
`docs/COMEBACK2_RESULT.md`. RESULT lines: check file; control gates; per arm `gates n/10, KD/bout x, first-KD wins x%, trailer-KD
wins x%, chance turns x%, robbed x%, finishes x%`. Last line `COMEBACK2 DONE`.

## Prior research
COMEBACK1, KDHEAL1, READCARD1, ANSWER3, TOURNEY1, DESIGNREV1 (Fable / Ludo: the chance), real MMA / boxing knockdown rules (10-8 rounds,
the three-knockdown rule in some commissions - say which you cite).

## What would a human do?
Make the knockdown hurt the way it does in a real fight - the man is slower, weaker and behind on the cards - measure what that does to
every match-up, and only then let a big punch from behind change the bout.

## Prefab check
None: our own engine and instrument.
