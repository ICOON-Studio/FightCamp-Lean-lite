# TASK GUARDCOST1 - the Guard at 1 breath against the free Guard (S615)

Kind: probe (measurement on existing keys; no page, no game screen). Model: any strong coding agent (Arena). Discipline: the
JS engine (proto/mmaduel), the KD20 instrument (ten gates).

## Why
The owner asked: "the current rules let you play guard for free on every enemy attack ?". Under LIVE 1.9 the Guard costs 0
points and 0 breath, is always in hand, uses the one answer of the turn (a second only after a Read) and puts a pool of 3 on
the whole body for his whole turn (each landed hit -1 damage and -1 pool; a takedown or submission into it is 2 harder). So
one free Guard takes 1 off up to three hits, every turn. An earlier probe found a fixed plan built on blocking won 72%
(memory project_levers_method_s604); LOCK3B ("a block that costs") is held. Asked "Do I have Arena measure a Guard that
costs 1 breath against the free one?" he answered: **"yes measure the guard at 1 breath on arena"**.

## Measure (LIVE 1.9 and TEST 2.1; the rules file already has `rxBreathGuard`, 0 today - use it; add a key only if it does
not do what its name says, and say so)
1. TODAY: how often the Guard is played (share of his turns), by fighter; how often it is the BEST answer for LOOKAHEAD;
   damage soaked a bout; the best fixed plan from the grid search and how much of it is "always Guard".
2. ARMS, each on the ten gates beside the control: G1 = the Guard costs 1 breath when set; G2 = 1 breath only if the pool
   soaks at least one hit (a free Guard that was not needed); G0 = control.
3. Bars: the Guard is still played in 15-50% of his turns (not dead, not automatic); the best fixed plan is at most 60%;
   no fighter moves more than 3 points; stuck turns (no breath) stay under 4%; the thinking premium does not fall; finishes
   stay at or under the gate.
Smaller samples first; say exactly how many bouts each number rests on.

## Feedback loops
A paid Guard -> less breath -> fewer cards on his own turn -> he takes more damage -> he Guards more -> less breath: capped
by the 1-breath floor of TEST 2.1 and by bar "stuck turns under 4%"; stop a run if any fighter's stuck turns pass 8%.
A paid Guard -> specialists' answer cards gain value -> decks with few answers (the Boxer) lose: watch each fighter apart.
One-rep trial: 50 bouts Boxer v Kickboxer with the log read by eye before any full run.

## Not allowed
No change to LIVE / TEST files; your arms live in your own files (proto/mmaduel/engine/guardcost1/) and every arm off =
byte-identical bout logs. Node only: no Godot, no .gd file. Never delete, skip or loosen an existing test or check. No fun
words. Your own arena/ branch, commit and push after each step (tables in docs/guardcost1, not raw row files), ONE pull
request at the end, never merge.

## Contract
- OWNS: proto/mmaduel/engine/guardcost1/, proto/mmaduel/engine/check_guardcost1.mjs, docs/GUARDCOST1_RESULT.md, docs/guardcost1/
- RED_TEST: proto/mmaduel/engine/check_guardcost1.mjs (arms off = byte-identical logs; G1 takes 1 breath when the Guard is
  set; G2 only when it soaked; red before the layer exists)
- REGRESSION: `node proto/mmaduel/engine/check_kd20.mjs`, `node proto/mmaduel/engine/check_rulebook2.mjs`
- VISUAL: no

## Result
docs/GUARDCOST1_RESULT.md: ONE plain line for the owner first (is the free Guard too good, and what 1 breath does to it);
the table of today's numbers; each arm beside the control with PASS / FAIL and the bouts behind it; `RESULT:` lines. Last
line `GUARDCOST1 DONE`.

## Prior research
docs/allcards/rulebooks/ours.md (the Guard, answers), docs/RULEBOOK2_RESULT.md (d1, d5), docs/KD20_RESULT.md,
docs/DEADTURN2_RESULT.md (stuck turns), ops/research/LEVERS_SCOPE_S604.md if present.

## What would a human do?
A designer asked "is the free block too good?" counts how often it is the best answer today, puts a small price on it, and
checks the game does not turn into running out of breath.

## Prefab check
None needed.
