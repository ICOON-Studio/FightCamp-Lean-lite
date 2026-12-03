# PLANWATCH6 - the plan's premium by experience (tilt probe), then the critics (S596)

Kind: probe (node) + critics. Model: claude-opus-5-5. Discipline: boxing (fight4 plans). Read first: ops/research/WORKER_S566.md, this
brief, docs/PLANWATCH5_RESULT.md WHOLE, ops/research/PLANWATCH1_MAP.md "Round 3" and "Round 5", ops/research/PLANCRIT2_BRIEF.md and
ops/research/TASK_PLANCRIT2.md.

## Decided (main session, S596, on PLANWATCH5's open questions)
1. Round 5 (the habit is a bet + the scouting camp prepares an answer) IS the plan design the critics judge. Yes.
2. The premium is off at both ends (16.7 at skill 0.5, target ~21; 12.4 at 0.9, target under 10). Fix it with the experience tilt
   (round 3's lever, `tiltOf` in plan4_rules.mjs), not a new mechanic: the habit weighs more for a green fighter, less for a veteran.
3. The scouting screen will show the other camp's last 3 plans AND what they have seen of yours (your last 3). Write it into the map.
4. Ghost (weakest career, his plans matter least) and Silk's body jab go on the fight4 balance list (FIGHT4FIX1 / the next balance
   task), not here.

## Prior research
`python ops/Tools/prior_research.py plan tilt experience premium` first. PLANWATCH3 (round 3) built the tilt; PLANWATCH5 measured round 5
on k50 / k75 / k90 worlds (ops/research/s596_plan5/). Say which study each number follows.

## What would a human do?
A novice boxer fights the way he was drilled: his habits decide most of his defence, so the plan his coach gives him matters a lot. A
veteran reads the punch himself: his coach's plan matters less. The plan's worth should fall with experience, steeply.

## Do
1. One-rep trial first: tilt at skill 0.5 = 0.65 and at 0.9 = 0.15 (e.g. tiltK and PT.tilt, or a two-point line) on ONE k50 table and
   ONE k90 table, read by hand.
2. Then the premium (PLANWATCH5's mode, mix by style, scouting on) at 0.5 / 0.75 / 0.9 for 2-3 tilt lines. Bars: premium 19-23 at 0.5,
   under 10 at 0.9, monotone between; specificity stays 8+ at 0.5; bar A (no plan over 60% across the career) and bar B (mixer beats the
   repeater by 10+ at 0.5) still pass. Rebuild a world only if the tilt change makes its climbed plans stale (say why).
3. Put the winning tilt in ROUND5 (switch, default ON in r5), plan4_check lines for it, PLAN4_CHECK bad=0, FIGHT4_CHECK bad=0.
4. Update PLANWATCH1_MAP.md "Round 5" (the tilt line + the scouting screen of Decided 3) and PLANCRIT2_BRIEF.md (round 6 = this tilt).
5. CRITICS: run PLANCRIT2 as its task and brief say (two FRESH critics, A code-checked, B design; each opens with
   ops/research/CRITIC_PACK.md + CRITIC_ACCESS.md; BALANCE and DEPTH only - NO fun score, nothing here is played; each ends with the list to
   10/10 and draws its 10/10 page, rendered with tools/render_mockup.py on the hidden desktop). Bar 7 on depth (owner S596: "maket it 7").

## Feedback loops
A higher tilt for a novice -> his habit decides more -> the plan and the camp's prepared answer matter more -> the premium and reading
pay more -> bar A (one plan over 60%) is at risk: cap = bar A measured on every tilt line. A lower veteran tilt -> his look-ahead reads
more -> the premium falls: cap = the monotone check. One-rep trial first.

## Not allowed
No fight4 rules / pages / Godot / scripts/ui. No questions. The sims are CPU-heavy: run under the watchdog
(`powershell -NoProfile -ExecutionPolicy Bypass -File ops/Tools/pc_watchdog.ps1 -Once` before each batch; RED = wait), at most 4 node
processes at once, write long runs to files (memory: a .then() after the script returns is lost).

## Contract
- OWNS: proto/twohands/core/plan4_rules.mjs, plan4_sim.mjs, plan4_check.mjs, ops/research/s596_plan6/, ops/research/PLANWATCH1_MAP.md
  (Round 5 section), ops/research/PLANCRIT2_BRIEF.md, the critics' pages (ops/research/plancrit2/), docs/PLANWATCH6_RESULT.md
- REGRESSION: `node proto/twohands/core/plan4_check.mjs` bad=0; `node proto/twohands/core/fight4_check.mjs` bad=0

## End
docs/PLANWATCH6_RESULT.md: the tilt table (premium / specificity / bar A / bar B per line and skill), the critics' scores, their lists to
10/10 and drawn pages linked, a plain paragraph for the owner. Last line `PLANWATCH6 DONE`. `git pull --rebase` (never --autostash),
commit by pathspec, push, stop.
