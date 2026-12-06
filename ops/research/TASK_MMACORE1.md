# TASK MMACORE1 - the MMA Duel v1.0 fight rules as a headless engine, measured against our bars (S606)

Kind: rules probe (JavaScript engine + bots + measurement; nothing in the game changes). Model: Opus 5.5, high.
Discipline: card-battler rules engine and balance. Seat: console worker (PC) - read `ops/research/WORKER_S566.md` first, but you
work in the WORKTREE E:/FightCamp/wt/mmacore1 on branch `mmacore1` (not main). Estimate 2-3 days of worker time; node only,
at most 2 node processes, `powershell -NoProfile -ExecutionPolicy Bypass -File E:\FightCamp\Lean\ops\Tools\pc_watchdog.ps1 -Once`
before each long run (exit 1 = wait 5 min, look again).

## Why
The owner (S606, board Q-431, "Yes, test it first"): test the fight rules of the MMA Duel v1.0 spec before deciding whether they
replace our card fight's core. Our core has a proven flaw (LEVERS_SCOPE_S604, QFORMAT1, LOCK3: blocking every lead is free and
one fixed plan wins 72-77%). The spec claims to avoid that by construction (ONE Reaction Token per enemy activation, defence is a
card that costs stamina). Every number in it is a guess; only a simulation tells. Claude's read: ops/research/DOLA_MMADUEL_S606.md.

## Inputs (in the repo, read-only for you)
proto/mmaduel/kit/ = the owner's starter kit as delivered: MASTER_DESIGN_SPEC.md (authoritative; sections 4-11 = the match,
12-14 = cards and fighters, 25 = pseudocode, 28-29 = tests and exploits), data/*.json (cards 50, fighters 4, starter_decks 4,
statuses, effect_catalog 26 handlers, game_config, ai_config), schemas/, qa/acceptance_tests.json (28 scenarios),
qa/validate_content.py. Read the spec sections 4-14 and 25 WHOLE before writing code; read the rest by heading.

## Build (all under proto/mmaduel/engine/, ES modules, no dependencies; small files, none over 500 lines)
1. Content loader: loads kit/data as is, rejects unknown effect types (spec 12.3). Do NOT edit kit/data; if a card is broken or
   the spec contradicts itself, write it down (result page, "Spec holes") and choose the most literal reading.
2. Rules engine (spec 4-11): seeded PRNG for shuffles only; zones; activation start/end; AP, stamina, momentum, fatigue;
   card play procedure 9.1; ONE reaction window per reactable action, one token per enemy activation; contests 9.3-9.4 with
   FAST/SLOW; damage zones + threshold statuses; knockdown; clinch; 6 ground positions + transition graph; cage edge;
   submission threat; combo; cooldown; empty deck / GASSED; trigger queue with the 100-op cap; KO / TKO / submission /
   three judges + decision / draw. Same seed + same commands = identical event log (a test).
3. Tests: turn as many of the 28 acceptance scenarios into executable checks as the engine covers (node script
   `proto/mmaduel/engine/check.mjs`, prints `MMACORE CHECK: <passed>/<total>` and every failing id). Boundary tests for the
   integer formulas (7.1, 9.2, 9.3).
4. Bots (visible information only, the opponent's hand hidden): RANDOM legal; GREEDY (best immediate value: damage dealt,
   position gained, threats, stamina kept); LOOKAHEAD (1-ply over own action sequences this activation x sampled opponent
   hands, 12+ samples). The reaction decision is part of each bot (when to spend the one token).
5. Runner `proto/mmaduel/engine/run.mjs` (writes JSONL rows to docs/mmacore1/; long runs to a log file):
   a. Fighters: the 4 starter decks, all 16 ordered pairings, LOOKAHEAD v LOOKAHEAD, n >= 200 a pairing, 2 seeds.
   b. Our FIXED-PLAN GRID SEARCH (the bar that caught every broken build since S600): a fixed plan = a simple policy that
      ignores the opponent, e.g. "always spend AP on the highest-damage strike to the head / to the legs / to the body",
      "always react to the first reactable action", "never react", "always save the token for the biggest card",
      "takedown on sight then ground strikes", "max combo chain", "recover when stamina < 4", and their combinations
      (screen 30+ plans at n=100, the top 5 at n=400 on fresh seeds) - each played with each starter deck against
      LOOKAHEAD. Report the best fixed plan per deck.
   c. The read premium: LOOKAHEAD v GREEDY and GREEDY v RANDOM (skill must pay: >= 65% for the stronger bot).
6. Report per row: win %, finish type split (KO / TKO body / TKO legs / submission / decision / draw), the round and activation
   of each finish, first-activator win %, stamina and fatigue at each round end, reactions used and what they were spent on,
   cards played share (any card > 70% of plays of its deck?), damage by zone.

## Bars (the verdict; all at once)
- Each fighter 45-55% over its pairings; no fighter beats all three others.
- Best fixed plan <= 60% against LOOKAHEAD, for every deck.
- Finish rate 25-60% with most finishes in rounds 2-3 (spec 27.1: early stoppage possible, not the only plan); decision share
  reported; draws < 5%.
- First activator 47-53%.
- Skill premium: LOOKAHEAD >= 65% v GREEDY.
- Striking-first and grappling-first decks both win >= 40% of their matches.
If a bar fails, ALSO run up to six one-number tuning arms the spec names as levers (4.1 activations a round 4 -> 3; Head 18 ->
22; stamina recovery; reaction tokens 1 -> 2 for the defender; judge weights; momentum gain) and report which moves it. Do not
redesign the game; numbers only.

## Feedback loops
- Damage -> threshold status (RATTLED / WINDED / LIMPING) -> worse defence/recovery -> more damage (spiral). Cap: zone
  health is finite and statuses do not stack past one each; report how often a fight is decided within 2 activations of the
  first threshold (spiral share).
- Momentum: a hit gains momentum -> momentum cards hit harder -> more momentum. Cap: 3 max, once per activation, -1 a round.
- Fatigue: empty stamina -> fatigue -> less recovery -> empty again. Cap: fatigue 6, -1 a round; report fatigue-6 share.
- Bots learn nothing between bouts (no feedback across bouts). One-rep trial first: one bout per bot pairing with the full
  event log printed and read by you before any n=200 row.

## VISUAL GATE
None: a headless rules engine; nothing is drawn, filmed or animated.

## Result
`docs/MMACORE1_RESULT.md`: population line, the tables, each bar PASS / FAIL with its number, the best fixed plans, the tuning
arms that moved a failing bar, "Spec holes" (contradictions and missing rules you had to decide), and ONE plain verdict line for
the owner (no jargon: does this fight hold up, and what would it need). RESULT lines:
`RESULT: proto/mmaduel/engine/check.mjs -> MMACORE CHECK: <x>/<y>` and `RESULT: best fixed plan -> <plan> <deck> <win %>`.
Commit by explicit paths on `mmacore1`, push, last line `MMACORE1 DONE`.

## Not allowed
No edit to proto/mmaduel/kit/, scripts/, tests/, proto/twohands/. No Godot, no browser, nothing on his monitors. Never
`git add -A`. No questions in the tab (WORKER_S566).

## Contract
- OWNS: proto/mmaduel/engine/, docs/MMACORE1_RESULT.md, docs/mmacore1/
- RED_TEST: proto/mmaduel/engine/check.mjs (does not exist on main)
- REGRESSION: python -I proto/mmaduel/kit/qa/validate_content.py (must still PASS - you do not touch the kit)
- VISUAL: none

## Prior research
DOLA_MMADUEL_S606 (Claude's read), LEVERS_SCOPE_S604, QFORMAT1_RESULT, LOCK3_RESULT (branch lock3), PROGRESS7 (the fixed-plan
grid instrument: proto/twohands/tools/progress7/), feedback "bars I write by hand passed a broken build twice" (S600).
`python ops/Tools/prior_research.py reaction token fixed plan grid` before step 5.

## What would a human do?
A card-game studio handed a paper rules spec builds the rules engine headless first, plays thousands of bot bouts, hunts for
one dumb plan that wins, and only then draws a single screen.

## Prefab check
None suitable: the kit is data + spec, no engine; boardgame.io-style frameworks would add a dependency for little - plain
ES modules like proto/twohands/core.
