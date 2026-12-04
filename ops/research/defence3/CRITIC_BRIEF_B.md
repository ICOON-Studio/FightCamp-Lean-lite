# DEFENCE3 critic B (round 3, fresh eyes, code-checked; DEPTH + BALANCE only, no fun score)

Read first, in this order: ops/research/CRITIC_PACK.md, ops/research/CRITIC_ACCESS.md (the whole game, its screens).
Then: ops/research/defence3/DEFENCE3_MAP.md (the design + menu table) and docs/DEFENCE3_RESULT.md (the probe numbers, each with its 95% range).
Round 2 for context (what this round answers): ops/research/defence2/CRITIC_A.md and CRITIC_B.md (their "To reach 10/10" lists were this round's spec).

The mechanic is not built or played: score DEPTH (0-10) and BALANCE (0-10) only. No fun / play score, no fun words (owner S596).
Bar: 7 on each to stay. For each score, end with the list of concrete changes that would take it to 10/10, most important
first, specific enough to build, and draw your 10/10 as a 1920x1080 HTML page rendered with tools/render_mockup.py.
Also say which options the answer row is missing, which are useless, and what each one changes.
Nothing opens on the owner's monitors (file tools only). The game is called Puncher's chance.
Critic B CHECKS THE CLAIMS AGAINST THE CODE: open ops/research/defence3/scratch.patch (the diff against proto/twohands/core) and the
probe scripts ops/research/defence3/def3_probe.mjs, def3m_probe.mjs, def3_agg.mjs, runner.sh, queue.txt / queue3.txt against
proto/twohands/core/fight4_rules.mjs, fight4_bots.mjs, fight4m_rules.mjs, fight4m_bots.mjs, fight4m_data.mjs. The raw rows are
ops/research/defence3/probe_rows.jsonl (add them up yourself). For every number and rule claimed in the map and the result, say
TRUE / FALSE / UNCLEAR with the line. Flag any probe habit that does not do what its name says, and check that round 2's probe
faults (Guard-face counter, noFeint fallback, kick face override, sample sizes, genTie 0) are really gone.
If you run anything, run it on a scratch copy outside the repo (the scratchpad), never on the repo files.
Write your answer to ops/research/defence3/CRITIC_B.md and your picture to ops/research/defence3/critic_b_10.html / .png.
