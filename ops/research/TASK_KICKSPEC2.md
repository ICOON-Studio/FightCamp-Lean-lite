# KICKSPEC2 - the special moves on the real MMA rules: the Superman Punch as a faked kick, and three cards each style uses where it fights (S596)

Kind: probe + build (rules module, bots, numbers; no page, no pictures). Model: claude-opus-5-5.
Discipline: MMA in Puncher's Chance - the owner's own call ("fight is not that bad , but i want to see it with kicks and
wrestle and submisions"); the special move is his idea (S595: "why yo udo not give him some special moves maybe superman
punch or something"). Do not question the scope.
START ONLY AFTER FIGHT4MMA3 IS COLLECTED (it owns the same files). Read first: ops/research/WORKER_S566.md, then
`ops/research/KICKSPEC1_S595.md` (whole), `docs/FIGHT4MMA3_RESULT.md`, the map `ops/research/FIGHT4MMA_MAP_S591.md`
sections 10-12.

## Why
KICKSPEC1 found the METHOD (NEXT_SESSION_PROMPT `## METHOD (S595)`): A SPECIAL MOVE IS WORTH WHAT THE ANSWERS TO IT ARE.
A long punch for the kicker fed the boxer's slip-and-counter; the same punch as a FAKED KICK (slip / roll do nothing, kick
answers are the wrong read, only Block high stops it) took boxer v kicker 62 -> 56 and the kicker 42 -> 46. It was built
only in a scratch copy (`E:\FightCamp\wt_tmp\KICKSPEC1\v2`) on the OLD rules. It never reached main, was never measured
alone (the Spinning Back Kick rode along), and the other three styles were never asked the same question.

## Do
1. Port `sup` (the Superman Punch, the faked kick) from the scratch copy onto main's `fight4m_rules.mjs` (revision 3) as a
   TUNE switch `spec` - ALONE (no Spinning Back Kick). One-rep trial (4 bouts, log on, read by hand), then 4 seeds (41-44)
   x n=30, both bots, with `spec:0` and `spec:1` side by side. Keep it ON only if it passes every bar of
   TASK_FIGHT4MMA2 (styles 42-58, pairings 40-60, no habit or line over 60, early 25-40, no dead card, holds 1.0+, taps
   15-25%, own place 40%+) - and a "Superman spam" fixed line (sup every time it can) stays under 60.
2. Three cards each style uses where it fights: for each of the four men, list the cards he picks in his own place (from
   the table's card counts) and say which style has fewer than three that are picked 5%+ of the times offered. For each
   such gap, design ONE card by the METHOD (name what it beats, what answers it, what a wrong answer costs), build it OFF,
   trial, measure as in step 1. Keep only what passes the bars.
3. Every kept card: a forced-dice line in `fight4m_check.mjs`; default ON only when it passes.
4. Map section "13. Special moves (S596)": each card, its answers, kept or dropped with the number. Write
   `docs/KICKSPEC2_RESULT.md` (tables before / after, per style the cards used in his place). Last line `KICKSPEC2 DONE`.

## Feedback loops
- THE FAKED KICK: punishes kick answers -> fewer kick answers -> real kicks land more -> more legs damage. Cap: the legs bar's
  own caps; report legs stoppages (share of stoppages) and kick answers picked, before / after.
- EACH NEW CARD: name the loop it opens (what it feeds, whether that feeds back) and its cap before the trial; report it.

## Not allowed
- No edit to `fight4_rules.mjs`, `fight4_bots.mjs`, `fight4_sim.mjs`, `fight4_check.mjs`, `fight4.html`, `version.js`, any
  page, scripts/ or tests/. Node only; at most 2 node jobs at a time; the watchdog before every table
  (`powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`, exit 1 = wait). Long tables to a file.
- No real fighter, promotion or game names. Files under 500 lines. No questions. Commit only your paths, push once.

## Contract
- OWNS: proto/twohands/core/fight4m_*.mjs, ops/research/FIGHT4MMA_MAP_S591.md, docs/KICKSPEC2_RESULT.md,
  ops/research/s596_kickspec2/ (run outputs, .txt)
- RED_TEST: - (node rules only)
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` -> `FIGHT4_CHECK ok=122 bad=0`; `node proto/twohands/core/fight4m_check.mjs`
  -> `bad=0` (the count FIGHT4MMA3 left, only more)
- VISUAL: none

## VISUAL GATE
None: rules, bots and text.

## Prior research
`python ops/Tools/prior_research.py special move superman kick` first. Verdicts: KICKSPEC1 (the METHOD above), S587 (a
lever moves a style only when it changes what a stamina point buys), S589 (before a rule, ask whether the bot already does
it), S590 (fixed lines beside every round).

## What would a human do?
A designer gives each fighter a signature that is scary BECAUSE the usual answer is wrong against it, then checks that a
player cannot just spam it.

## Prefab check
Our own rules and bots; the scratch copy in E:\FightCamp\wt_tmp\KICKSPEC1\v2 holds the first version of `sup`.
