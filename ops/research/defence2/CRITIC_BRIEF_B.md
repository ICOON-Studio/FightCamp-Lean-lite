# DEFENCE2 critic B (fresh eyes; DEPTH + BALANCE only, no fun score)

Read first, in this order: ops/research/CRITIC_PACK.md, ops/research/CRITIC_ACCESS.md (the whole game, its screens).
Then: ops/research/defence2/DEFENCE2_MAP.md (the design + menu table) and docs/DEFENCE2_RESULT.md (the probe numbers).

The mechanic is not built or played: score DEPTH (0-10) and BALANCE (0-10) only. No fun / play score, no fun words (owner S596).
Bar: 7 on each to stay. For each score, end with the list of concrete changes that would take it to 10/10, most important
first, specific enough to build, and draw your 10/10 as a 1920x1080 HTML page rendered with tools/render_mockup.py.
Also say which options the answer row and the Guard card are missing, which are useless, and what each one changes.
Critic B CHECKS THE CLAIMS AGAINST THE CODE: open the scratch patch ops/research/defence2/scratch.patch and the probe
scripts ops/research/defence2/def2_probe.mjs / def2m_probe.mjs against proto/twohands/core/fight4_rules.mjs, fight4_bots.mjs,
fight4m_rules.mjs, fight4m_bots.mjs. For every number and rule claimed in the map and the result, say TRUE / FALSE / UNCLEAR
with the line. Flag any probe habit that does not do what its name says.
Nothing opens on the owner's monitors (file tools only). Write your answer to ops/research/defence2/CRITIC_B.md.
