# DEFENCE5 critic B (round 5, fresh eyes, code-checked; DEPTH + BALANCE only, no fun score)

Read first, in this order: ops/research/CRITIC_PACK.md, ops/research/CRITIC_ACCESS.md (the whole game, its screens).
Then: ops/research/TASK_DEFENCE5.md (what this round was asked to do and why) and docs/DEFENCE5_RESULT.md (the probe numbers, each
with its 95% range, and the designer's verdict). Round 4 for context: docs/DEFENCE4_RESULT.md and ops/research/defence4/CRITIC_A.md
(its "To reach 10/10" list was this round's spec, in its order).

The mechanic is not built or played: score DEPTH (0-10) and BALANCE (0-10) only. No fun / play score, no fun words (owner S596).
Bar: 7 on each to stay. For each score, end with the list of concrete changes that would take it to 10/10, most important
first, specific enough to build, and draw your 10/10 as a 1920x1080 HTML page rendered with tools/render_mockup.py.
Also say which options the answer row is missing, which are useless, and what each one changes.
Nothing opens on the owner's monitors (file tools only). The game is called Puncher's chance.
Critic B CHECKS THE CLAIMS AGAINST THE CODE: open ops/research/defence5/scratch.patch (the diff against proto/twohands/core
at 1066ea5ad: fight4_rules.mjs and fight4_bots.mjs; round 4's F2 plus the DEFENCE5 switches hidRead / hidReadW / coverWear / wearW,
the hab.lastW / hab.after panel counts, and the bots' EYE 'oracle' / 'panel' with eyeBot) and the probe scripts
ops/research/defence5/def5_probe.mjs, def5_agg.mjs, runner.sh, queueA.txt (control + ceiling), queueB / C / D (three tuning rounds)
and queueF.txt (the candidate G5). The raw rows are screens.jsonl (A-D) and final.jsonl (G5; it also holds queueB's H2 rows, seeds
1-2, which use the same tune); add them up yourself. For every number and rule claimed in the result, say TRUE / FALSE / UNCLEAR
with the line. Check in particular: does the oracle really see the hidden cards AND the feint and nothing else (scenarios(), the fg
/ fs lines in chooseAnswer, chooseReact)? Is the panel bot fed only this fight's numbers and is its guess what the result says?
Does the hidden-read CATCH fire only on a HIGH / LOW that blocks a punch after the shown one, once an exchange, and does it take the
lead in finish()? Does COVER wear tick once an exchange, only on punches of weight >= wearW, never under 1? Is "stopped in % of
losses" = early losses / all losses of the habit's man, draws excluded? Is the control arm (F2, every new switch 0) the same code
path as round 4 (the four hunks re-ported by hand after KICKFIGHT2)?
If you run anything, run it on a scratch copy outside the repo (the scratchpad): git archive 1066ea5ad proto/twohands/core, copy it
to core/ beside pristine/proto/twohands/core/, strip the CRs (sed -i 's/\r$//' core/*.mjs), then patch -p0 < scratch.patch from the
folder above core/; copy def5_probe.mjs and def5_agg.mjs into core/; node def5_probe.mjs mode=trial. Never on the repo files.
Write your answer to ops/research/defence5/CRITIC_B.md and your picture to ops/research/defence5/critic_b_10.html / .png.
