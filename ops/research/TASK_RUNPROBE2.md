# TASK RUNPROBE2 - the run, round 2: the four levers RUNPROBE1 named (S616)

Kind: probe (measurement on a greybox; no page, no game screen). Model: any strong coding agent (Arena). Discipline: the JS
engine (proto/mmaduel), the RUNPROBE1 greybox (proto/mmaduel/engine/runprobe1/).

## Why
The owner's career is a run on a branching painted map (his "Roguelike run first", Q-S294-462; the look approved, Q-S294-464
"Yes, this look"). RUNPROBE1 (docs/RUNPROBE1_RESULT.md, read it whole first) measured the design's seven bars on route bots:
the roads carry a decision (sight of the road +4.0, a state-reader +7.4 over random, caps hold on 1,000 runs) but four bars
FAIL: the state-reader enters the tournament 100% and takes the hard fight 76% (bar 1 / 5); rest is worth +6.1 while six
other places read -1.2..+0.5 (bar 3); the mouthguard +6.6 against 2.3-2.8 for the other items (bar 4). No run screen is built
before these pass and two critics give depth 7 (METHOD, NEXT_SESSION_PROMPT).

## Do - in order; a one-rep trial (ONE run walked by hand, printed step by step) before every full run
Work in a NEW layer proto/mmaduel/engine/runprobe2/ that imports runprobe1 and changes only through its own keys in
runprobe2/rp2_rules.json (runprobe1's own files and rp_rules.json stay byte-identical; every key off = RUNPROBE1's runs
byte-identical). Start from RUNPROBE1's kept numbers (place stops a step 2, carried wear 0.25).
1. THE HARD ROAD'S BRAKE (design docs/CAREERMODES1_DESIGN.md section 7, missing from RUNPROBE1): a hard fight's roads lead to
   no rest and no doctor on the next step. Key `hardSkipsHeal`.
2. THE TOURNAMENT'S PRICE. Two arms, each alone then the better one kept: (a) `tourneyRoadBare`: the tournament road leads
   to no place before the country boss; (b) `tourneyEntry`: its entry costs a share of the purse (try 50% and 75%). Check the
   state-reader's own worth of a non-final tournament win against the arm's measured worth (RUNPROBE1 found it overrates
   two non-final wins) and fix the reader's estimate if it is wrong - say so in the result.
3. PLACES WITH STAKES: rest heals less (`restHeal`, try 90% and 80%) or rest appears on one stop a map (`restOnePerMap`);
   gym and teacher effects that reach the champion bout (`placeCarry`: the +1 art point / perk counts in every later bout,
   check it does today and say what you find); then the 14-step arm (8 bouts + 6 places) again, reported only.
4. MOUTHGUARD head +2 -> head +1 (`mouthguardHead`), then the item bar again with the best pair.
5. MEASURE the seven bars of RUNPROBE1 (as written in ops/research/TASK_RUNPROBE1.md "Do" item 3), same bots, same seeds,
   with the arms kept. A bar that fails gets at most TWO re-sizing rounds of these keys (never of the bar); then reported as
   failed with what was tried. Smaller samples first; say exactly how many runs each number rests on. Report each number
   with its +- (RUNPROBE1's style).
No critics in this task: Claude runs two fresh critics on your result if bars 1-5 pass.

## Feedback loops
- Wins -> purse -> cuts and gear -> wins: stop a run of the instrument if any bot's champion win rate passes 80%.
- Hard fights -> rare cards -> easier late fights, braked now by `hardSkipsHeal` + carried health: always-hard must end more
  runs at the 75% floor than always-safe; if it does not, say so, do not hide it by tuning the bots.
- Less healing (`restHeal`) -> carried health falls -> more losses -> lower health: the new spiral. Cap: the 75% floor;
  measure how often a run falls to the floor by step 6 (report it; above 40% is a spiral - then the rest key goes back one
  notch).
- Place carry -> art points -> wins: count art points a run from places; stop above +6.
- The tournament's purse inside the +$350 cap on cash outside the 8 bouts (RUNPROBE1's cap table).
One-rep trial: one run of the state-reader walked step by step with every new key on, printed, read by eye before any full run.

## Not allowed
No change to LIVE / TEST rules files or to runprobe1's files; your keys live in your own files and every key off = RUNPROBE1's
logs byte-identical. Node only: no Godot, no .gd file. Never delete, skip or loosen an existing test or check. No fun words.
Your own arena/ branch, commit and push after each step (tables in docs/runprobe2, not raw row files), ONE pull request at the
end, never merge.

## Contract
- OWNS: proto/mmaduel/engine/runprobe2/, proto/mmaduel/engine/check_runprobe2.mjs, docs/RUNPROBE2_RESULT.md, docs/runprobe2/
- RED_TEST: proto/mmaduel/engine/check_runprobe2.mjs (every key off = RUNPROBE1's runs byte-identical on 50 seeds;
  `hardSkipsHeal` on = no rest / doctor on any stop a hard fight leads to, on 1,000 drawn maps; `tourneyRoadBare` on = no
  place between the tournament and the country boss; red before the layer exists)
- REGRESSION: `node proto/mmaduel/engine/check_runprobe1.mjs`, `node proto/mmaduel/engine/check_run.mjs`,
  `node proto/mmaduel/engine/check_kd20.mjs`
- VISUAL: docs/runprobe2/routes.png (the same picture as docs/runprobe1/routes.png, round 2 beside round 1), 1920x1080

## Result
docs/RUNPROBE2_RESULT.md, opening with ONE line for the owner in plain words (do the roads carry a choice now, and which of the
four fixes did it). Then: the keys kept with their values, the seven bars beside RUNPROBE1's with PASS / FAIL and the rounds
tried, the caps table, the loops' stop lines, the verdict READY FOR CRITICS (bars 1-5 pass) or NOT YET (what fails and the next
lever). `RESULT:` lines for each check and each bar. Last line `RUNPROBE2 DONE`.

## Prior research
docs/RUNPROBE1_RESULT.md (whole: sections 2, 3, 6), ops/research/TASK_RUNPROBE1.md (the bars), docs/CAREERMODES1_DESIGN.md
(sections 1-3, 7, 9), docs/RUNEVENTS1_EVENTS.md (caps), docs/DECKPICK1_RESULT.md (the run engine), memory S600: a balance pass
needs a SEARCH for the best fixed plan (here: the best fixed route - keep RUNPROBE1's route search).

## What would a human do?
A designer whose playtest shows "everyone always takes the tournament and always rests" puts a real cost on the tournament,
makes the rest less of a sure thing, and makes the other stops pay something you can feel at the final - then plays it again
with the same players and seeds.

## Prefab check
None to take: the greybox (runprobe1), the run engine and the bout engine are ours.
