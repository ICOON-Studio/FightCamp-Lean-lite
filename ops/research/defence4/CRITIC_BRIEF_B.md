# DEFENCE4 critic B (round 4, fresh eyes, code-checked; DEPTH + BALANCE only, no fun score)

Read first, in this order: ops/research/CRITIC_PACK.md, ops/research/CRITIC_ACCESS.md (the whole game, its screens).
Then: ops/research/defence4/DEFENCE4_MAP.md (the design + menu table) and docs/DEFENCE4_RESULT.md (the probe numbers, each with its 95% range).
Round 3 for context (what this round answers): ops/research/defence3/CRITIC_A.md and CRITIC_B.md (their "To reach 10/10" lists were this round's spec).

The mechanic is not built or played: score DEPTH (0-10) and BALANCE (0-10) only. No fun / play score, no fun words (owner S596).
Bar: 7 on each to stay. For each score, end with the list of concrete changes that would take it to 10/10, most important
first, specific enough to build, and draw your 10/10 as a 1920x1080 HTML page rendered with tools/render_mockup.py.
Also say which options the answer row is missing, which are useless, and what each one changes.
Nothing opens on the owner's monitors (file tools only). The game is called Puncher's chance.
Critic B CHECKS THE CLAIMS AGAINST THE CODE: open ops/research/defence4/scratch.patch (the diff against proto/twohands/core
at 889fb99dc: fight4_rules.mjs and fight4_bots.mjs) and the probe scripts ops/research/defence4/def4_probe.mjs, def4_agg.mjs, runner.sh,
queue1-4.txt (the screens) and queueF.txt (the candidate's rows). The raw rows are ops/research/defence4/rows.jsonl (screens) and
final.jsonl (the candidate F2); add them up yourself. For every number and rule claimed in the map and the result, say
TRUE / FALSE / UNCLEAR with the line. Flag any probe habit that does not do what its name says (coverMulti, guessAll, readDef, cross,
feinter, noFeint), and check that round 3's probe faults are gone (borrowed rows from another set, catch_open counted with no window,
the slot count after a feint, the stopped-him / was-stopped split on every habit row, numbers predating FIGHT4FIX1 tiredDef 5).
If you run anything, run it on a scratch copy outside the repo (the scratchpad): git archive 889fb99dc proto/twohands/core, move it
to core/, strip the CRs (sed -i 's/\r$//' core/*.mjs), then patch -p0 < scratch.patch from the folder above core/ (its headers name
pristine/... and core/...; patch picks core/). Never on the repo files.
Write your answer to ops/research/defence4/CRITIC_B.md and your picture to ops/research/defence4/critic_b_10.html / .png.
