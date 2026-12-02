# FIGHT4MMA4 - the fight with kicks, wrestling and submissions, revision 4 from its third pair of critics (S596)

Kind: design + probe (the map rewritten as one current page, the rules module, bots, numbers; no page, no pictures).
Model: claude-opus-5-5.
Discipline: MMA in Puncher's Chance - the owner's own call, 2 Dec: "fight is not that bad , but i want to see it with kicks
and wrestle and submisions , you can start both". Do not question the scope.
Read first: ops/research/WORKER_S566.md, then `docs/FIGHT4MMA3_RESULT.md`, the map `ops/research/FIGHT4MMA_MAP_S591.md`
(sections 10-12 = revisions 1-3), BOTH third-round critic pages `ops/research/MMACRIT3_A.md` (code-checked) and
`ops/research/MMACRIT3_B.md` (design and play), and `ops/research/TASK_FIGHT4MMA2.md` (the bars).
MMACRIT3_B.md is done (f0521f74e).

## Why
The owner's bar: a mechanic stays only with 8+ on DEPTH and 8+ on PLAY from critics. Revision 3 passed the measured bars but
critic A scored it: balance risk 7, kicks 6/6.5, clinch 4/4, ground 6.5/6, whole 6/6, speed 4, first five minutes 4.
Critic B: balance risk 6, kicks 6.5/7, clinch 4/4, ground 6/5.5, whole 6/6, speed 6, first five minutes 4. B's main findings
(three bouts lived as a player):
- the man ON TOP WINS ROUNDS WITH NOTHING LANDING (wrestler at 0 stamina in Side, 9 of 11 top strikes blocked, round 10-1):
  control points only for work (landed, passed, or the bottom man's move failed); a fully blocked exchange scores 0;
- the hold is a coin, not a race: Defend stopped the squeeze at lock 1 and FREED the hold every time (7 holds, 0 taps) -
  Defend stops the tighten but never frees; only Escape / Stack free; the holder's card hidden behind one word HOLD;
- Block high is always right on the ground: Ground Punch / Elbow get a body target;
- style cards by skill: Pull Guard / Triangle / Reverse only for jiu-jitsu 6+, Takedown lead / Body Lock for wrestling 6+
  (the kicker pulled guard and threw Triangles); the kicker's own plan: Low Kick / Teep as the FIRST card of a combination;
- a clinch that lasts (Frame Off 1 stamina as the exit, the referee at 4); an answer to the sure pull (Step back v a shown
  Pull Guard 50%); a fake shot (Feint shown as GRAPPLE); cut the dead (Roll standing, scramble Let it go, Teep for non-kickers).
WHERE A AND B AGREE (take these): the hold must be a real race (A2 + B1), the clinch must last (A4 + B6), fewer answer
buttons / first five minutes (A1 + B10), the top / guard game must move (A5 + B2 / B3).
A's main findings, code-checked:
- the Sub man's place stands on the bot's plan bonus: with `bot.plan:0` the ground falls 36% -> 27-30% and Wrestler v Sub man
  reaches 76.7% on one seed - a player is not paid +5 to play a plan;
- 14 answer buttons a standing beat on average (max 17; the map says 5-9): Trade is one button per punch;
- a hold freezes the ground (no control points, no cost, no count) and Hold and Hit is free, so Squeeze v Hold and Hit is
  not a choice;
- the clinch is 2 exchanges - one decision in it; Body Lock 0.15 a bout;
- Knee the Shot (answer) is dead - offered ~1 time in 50 bouts;
- the top man in a guard cannot stand (Stand Up was cut), Get Ups 0.04-0.08 a bout;
- the map's sections 1-7 carry old numbers in nine places.

## Do
1. Read both "to 10" lists (A section 5, B section 4) and decide each item - take it, a simpler version, or leave it -
   one line each with why, in a REWRITTEN map: sections 1-9 become one current page (what the code does), the revision
   history moves to an appendix. Where A and B agree, take it. Expected from A (decide yourself):
   - ONE Trade button (his best punch for that answer chosen by the rules, the rest on hover) and a "five + more" answer row
     - write the page requirement into the map's screens section; in the rules: the answer list the bot and the page see.
   - the hold slips one lock each beat it is not squeezed (Hold and Hit keeps nothing);
   - balance with `bot.plan:0` as the CONTROL ARM: every table runs plan on AND off; the Sub man reaches 40%+ of his
     exchanges in his place WITHOUT the bonus (Triangle from Guard +5, or a failed Pass gives him the lead - probe both);
   - clinch back to 3 exchanges, the entry's winner +1 tie, Body Lock needs 2;
   - Stand Up for the top man from Guard only, giving up the lead;
   - Body Kick +10 hit against Block high; Knee the Shot also against hidden cards at Close / Mid, or cut the answer.
2. Build them in the `fight4m_*.mjs` files behind TUNE switches, defaults = chosen values; `fight4m_check.mjs` gets a
   forced-dice line for each new rule.
3. Measure as revision 3 did - 4 seeds (41-44), n=30, both bots, habits at hn=30, lines kicklow / locker - PLUS critic A's
   two lines (`E:/FightCamp/wt_tmp/MMACRIT3/break.mjs`: pullsub, holdhit; copy them into your own outputs folder) and the
   whole table again with `bot.plan:0`. All bars of TASK_FIGHT4MMA2, on BOTH plan arms. Report answer buttons a beat (mean,
   max) and per-seed Boxer v Kicker.
4. `docs/FIGHT4MMA4_RESULT.md` in the shape of FIGHT4MMA3_RESULT (before = revision 3's tables). Last line
   `FIGHT4MMA4 DONE`. The next step after you is two FRESH critics (MMACRIT4, not you).

## Feedback loops
- THE SLIPPING HOLD: an unsqueezed hold loosens -> the holder must squeeze -> squeezing costs stamina -> a tired holder
  loses the race -> fewer taps. Cap: taps stay 15-25% of stoppages; report holds a bout, taps, escapes, longest hold.
- NO PLAN BONUS: without the bonus the bot plays the odds -> the Sub man shoots less -> his place falls -> the Sub man's
  levers must carry him. Cap: no lever that makes the ground a trap (longest ground stint <= 9, Get Ups >= stand-ups).
- STAND UP FROM GUARD: a striker on top stands -> the guard player loses his place -> he pulls again. Cap: Stand Up gives
  up the lead; report stand-ups a bout and the Sub man's place.
- THE CLINCH AT 3: more ties -> more Body Locks -> more takedowns for the Wrestler. Cap: the referee break; report
  Body Locks a bout, the Wrestler's win % and place.
- One-rep trial first for each new rule: 4 bouts of one pairing with the log on, read by hand.

## Not allowed
- No edit to `fight4_rules.mjs`, `fight4_bots.mjs`, `fight4_sim.mjs`, `fight4_check.mjs`, `fight4.html`, `version.js`,
  any page, scripts/ or tests/ (the boxing fight is in the Godot game; its port must not move).
- Node only; at most 2 node jobs at a time; the watchdog before every table
  (`powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`, exit 1 = wait). Long tables to a file.
- No real fighter, promotion or game names. Files under 500 lines. No questions. Commit only your paths; push once.

## Contract
- OWNS: proto/twohands/core/fight4m_*.mjs, ops/research/FIGHT4MMA_MAP_S591.md, docs/FIGHT4MMA4_RESULT.md,
  ops/research/s596_fight4m4/ (run outputs, .txt; critic A's lines copied in)
- RED_TEST: - (node rules only)
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` -> `FIGHT4_CHECK ok=122 bad=0`;
  `node proto/twohands/core/fight4m_check.mjs` -> `FIGHT4M_CHECK ok=<n> bad=0` (162 today, only more)
- VISUAL: none

## VISUAL GATE
None: rules, bots and text.

## Prior research
`python ops/Tools/prior_research.py mma hold clinch guard plan bonus` first. Verdicts: S587 (a lever moves a style only when
it changes what a stamina point buys), S589 (before a rule, ask whether the bot already does it), S590 (fixed lines beside
every round), S596 (FIGHT4MMA3: 15-bout cells lie - hn=30; MMACRIT3-A: a style that exists only because the bot is paid is
not a style - plan:0 is the control arm).

## What would a human do?
A coach: a submission is a race the holder must keep winning; a striker on top of a guard stands up; a clinch is where the
wrestler works, so it must last long enough to work. A designer: one button per decision, the odds on it, and a style that
wins because its cards are good, not because the computer was told to play it.

## Prefab check
Our own rules and bots. Nothing to buy or download.
