# MMAPORT1 result - the MMA Duel v1.2 rules in GDScript, fight for fight with the JS engine (S606)

Branch `mmaport1` (worktree E:/FightCamp/wt/mmaport1, cut from origin/main eb3b346fb). Puncher's Chance's fight core (MMA Duel,
Q-S294-432) now has a Godot rules module. It plays the same 256 recorded bouts as `proto/mmaduel/engine/v12` with no differences:
every log line, every field, every end block. It also gives the same list of legal plans at all 5,598 commits.

RESULT: tests/mmaduel_rules_match_test.gd -> MMADUEL MATCH: 256 bouts, 53375 lines, 0 failures (5598 plan lists checked, 19932 ms)
RESULT: tests/mmaduel_rules_test.gd -> MMADUEL RULES: 29 passed, 0 failed
RESULT: tests/fight4_rules_match_test.gd -> FIGHT4_RULES_MATCH failures=0 bouts=83 lines=15135 (1478 ms)
RESULT: tests/file_limits_test.gd -> FILE_LIMITS failures=0 (the nine MD files 55-355 lines)
RESULT: node proto/mmaduel/engine/check_v12.mjs -> MMACORE3 CHECK: 33/33

## Modules (scripts/rules/mmaduel/, RefCounted + static funcs, no nodes, no autoload)

| file | lines | ports |
|---|---:|---|
| MDRng.gd | 75 | rng.mjs: mulberry32 nextU32 / randInt / shuffle, makeRng, hashSeed (FNV-1a) |
| MDContent.gd | 179 | v12/content.mjs + RULES_V11: the patch-2 card contract, deck check, RULES_V12, TUNE_ALL3_SPEC, the JSON loader |
| MDState.gd | 238 | v12/state.mjs: createMatch, positions, cloneState, recovery, drawOne, goTo, CAGE_PRESSURE, LIMPING |
| MDOdds.gd | 255 | v12/odds.mjs: legality, costs, hit / crit / control odds, reaction fit (NARROW) / score, contest odds |
| MDResolve.gd | 313 | v12/resolve.mjs: roll, stop, applyDamage, the reaction contest, strike, control, the scored edge, Ride Clock |
| MDSlot.gd | 264 | resolveSlot of v12/resolve.mjs cut at its two questions; effects (special), moves, reactOptions |
| MDTurn.gd | 355 | v12/turn.mjs (start, availability, checkPlan, commit, end + referee stand-up, discard, round break) + enumeratePlans of v12/sim.mjs |
| MDJudges.gd | 56 | v11/judges.mjs (used unchanged by v1.2): three profiles, 10-9 / 10-8 / 10-10, sum decides |
| MDRules.gd | 190 | the entry API (below) and the question state machine |

Content as game data: `assets/data/mmaduel_content_v12.json` (a byte copy of proto/mmaduel/engine/content_v12.json), read by
MDContent with FileAccess and cached per path. The cards Dictionary is shared between bouts and never written.

## The API (MDRules.gd) - what the game calls

- `new_bout(tune, deck_a, deck_b, seed) -> Dictionary`: tune = the ruleset over RULES_V12 (`{}` = v1.2 as written,
  `MDContent.TUNE_ALL3_SPEC` = narrow + draw2 + hp67 + subfix + stakesSpecOnly with the JS key names). A deck is a fighter id
  (its content deck + stats) or `{"fighter": id, "cards": [...], "stats": {...}}`. Unknown TUNE keys are kept, missing ones are
  defaulted (MMACORE4's rules_v13.json keys will pass straight in).
- `pending(st) -> {what: commit|read|react|discard|over, who, k, slot, opts}`: the question the bout is waiting on.
- `legal_plans(st, who)`: every legal plan, as `[{iid, zone}]` lists, the pass `[]` first, in the JS enumeratePlans order (cap 180).
- `commit(st, who, plan)`, `read(st, who, slot_or_null)`, `react(st, who, iid_or_null)`, `discard(st, who, iid)`: each
  returns '' (accepted; the bout runs on to the next question) or why it refused (nothing changed). Asked in the JS order: commit ->
  per slot up to 2 Reads while the defender has Reads -> the reaction window (an ATTACK tell, token held, a legal option) ->
  hand-limit discards at the end of the activation.
- `step(st)`: runs the bout to the next question (each answer calls it).
- `log(st)` (the JS logEv lines), `result(st)` (over + rng, actNo, round, score, hp, sta, fat, mom, reads, hand, discard),
  `odds(st, who, iid, zone)` (the HUD numbers, the same function the resolver rolls with).
- No bots (MMAPORT2), no screen.

Why questions instead of the JS controller callbacks: the game has to stop and ask the player in the middle of resolveSlot. The
machine (`st.m`) is cut exactly where the JS calls `ctl[d].read`, `ctl[d].react` and `ctl[a].discard`. The match test proves
the cut changes nothing.

## Match numbers per set (tests/fixtures/mmaduel/, made by proto/mmaduel/engine/dump/dump_fixtures.mjs)

| set | TUNE | bouts | log lines | decisions | commits (legal-plan lists checked) | failures |
|---|---|---:|---:|---:|---:|---:|
| v12 | {} | 128 | 26,682 | 9,288 | 3,070 | 0 |
| all3_spec | narrow, readStakes 2, stakesSpecOnly, drawPerAct 2, hpScale 0.6667, stallBoth, subMax 3 | 128 | 26,693 | 9,944 | 2,528 | 0 |

The fixtures cover 16 pairings x 8 bouts per set, with the bots mixed by bout index (LOOKAHEAD / GREEDY / RANDOM in 8 seat
combinations). Seeds are hashSeed('mmaport1', set, fa, fb, i), and each bot gets hashSeed(seed, 'a' | 'b') as in v12/run.mjs.
Endings: v12 97 decisions / 30 draws / 1 KO; all3_spec 62 decisions / 8 draws / 39 KO / 15 TKO body / 4 submissions. Events
include 89 knockdowns, 53 referee stand-ups, 286 Reads, 2,689 reactions, 653 fizzles, 170 reshuffles, 1,576 discards and 5 edge
repeats. Not in the fixtures: TKO_LEGS, EMPTY_DRAW and RIDE_ADVANCE (no bout reached them; the code is a line-for-line port).
The files total 6.3 MB in 32 parts plus two index files; the biggest part is 250 KB, under the 2 MB limit.

The instrument can go red. Two mutants each failed it at once:
- hit chance 68 -> 69: v12 bouts fail from line 7.
- NARROW reading the LAST family instead of the first: all3_spec bouts desync.
Each commit also checks the count and FNV hash of the legal-plan list, so legal_plans is held to the JS too.

Re-dump before the last commit (the brief's stale check):
- From this tree: byte-identical to the committed fixtures.
- origin/main's engine: unchanged since the branch cut.
- MMACORE4 had not pushed. Its live worktree (E:/FightCamp/wt/mmacore1, branch mmacore4) has six v12 files edited with
  flag-gated branches. A read-only copy of that engine dumps byte-identical fixtures for v12 and all3_spec, so nothing is stale.

## Where JS and GDScript differ, and how each is handled

- int / float: Godot's JSON reads every number as a float. MDContent.norm turns integral floats into ints (content, TUNE and
  fixtures), so the card numbers are ints. hpScale stays 0.6667; health is roundi(18 / 20 / 16 x hpScale) = 12 / 13 / 11 (Math.round
  and roundi agree on positives). The judge weights are floats; the points use the same operation order, so the doubles are equal.
  The test compares numbers as numbers (3 == 3.0).
- Math.floor on negatives: pmod(x) = floor((x - 3) / 2) is floori((x - 3) / 2.0). GDScript integer division truncates toward 0,
  which would turn pmod(2) = -1 into 0. blockFull and the judges' / 3 use floori too.
- 32-bit rng: GDScript ints are 64-bit, so every mulberry32 step is masked to 32 bits and Math.imul is done in 16-bit halves.
  The first 10 u32 of seed 1 equal the JS; so does hashSeed, which prints an integral float as an int, like String(n).
- JS truthiness: `if (st.log)` is true for an empty array but `if st.log:` is false for an empty Array in GDScript, so every log
  check is `st.log != null`. Undefined fields (f.arm.*, roundArm.*, optional card fields) are read with .get(key, default), using
  the default the JS falls through to. bottomProg starts false where the JS has undefined.
- splice(indexOf(x), 1) with x missing removes the LAST element in JS. MDState.js_remove does the same. This happens in
  enumeratePlans' fail projection after a TAPE draw: the success projection's hand drives the loop.
- Dictionary order: NARROW reads Object.keys(answers)[0], the first family in the JSON. Godot's JSON parser and norm keep
  insertion order. The judges' profiles are an ordered const Dictionary (STRIKER, GRAPPLER, BALANCED).
- Sort stability / string compare: the rules sort nothing. The only sort is the bots' canonical deck order (sim.mjs determinize),
  which is MMAPORT2's.
- cloneState sharing: JS shares C / inst / rules / decks / basics between clones. clone_state shares the same Dictionaries and
  deep-copies the fighters, ground, kd, sub, over, stall, cage, gseq, score, plan, hist and the slot context. The log is off in
  every clone.
- Controllers -> questions: see the API. The AVAIL line is logged after the plan passes check_plan (the JS logs it before the throw),
  so a refused plan logs nothing.

## Export check

`assets/data/*.json` is in the Windows Desktop preset's include_filter. A real `--export-pack` of the whole project in this worktree
started a full re-import (35% after 25 min). The heat governor had also suspended it on a RED at 04:52, and E: dropped to AMBER
(19.7 GB free), so I stopped it by PID. Instead I exported a throwaway project in E:/FightCamp/wt_tmp/MMAPORT1/packcheck with the
repo's export_presets.cfg copied verbatim (the same filters), the content JSON, the nine MD scripts and decoy docs/ and tests/ JSONs:
- the .pck holds `assets/data/mmaduel_content_v12.json` (its "1.2.0-mmacore3" text is in the pack) and leaves out docs/excluded.json;
- `--main-pack packcheck.pck --script res://pack_probe.gd` prints `PACK_PROBE cards=69 error= waits=commit json_in_pack=true
  docs_in_pack=false`: MDContent loads the JSON from inside the pack and a bout reaches its first commit.

## Notes from the run (decided without asking)

- I worked in the worktree and branch my launch line named (WORKER_S566's main-checkout rule is for the Arena briefs).
- The aborted full export re-imported the project in this worktree. It left 5,064 tracked .import files stat-dirty (no content
  diff) and 1,193 new untracked .import / .uid / .translation files. The tree was clean at the start, so I restored the stat-dirty
  ones with `git checkout -- <explicit list>` and deleted the new ones by explicit list, never inside my owned paths. The worktree's
  .godot is 3.9 GB and goes when the worktree is retired. E: is AMBER at 19.6 GB, down from 20.9 GB at the start.
- One match-test run was suspended by the heat governor at 05:18, during the 05:00 nightly suite, behind four nightly jobs. I
  stopped my own process by PID and re-ran it; that run is the RESULT above.
- The scripts' .gd.uid files are committed, as fight4's are.
- Node: at most one node process of mine at a time (dumps take 4 s).

MMAPORT1 DONE
