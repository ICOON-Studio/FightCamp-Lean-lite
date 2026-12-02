# FIGHT4MMA3 - the fight with kicks, wrestling and submissions, revision 3: close the four bars revision 2 missed (S596)

Kind: probe + tune (rules module, bots, numbers; no page, no pictures). Model: claude-opus-5-5.
Discipline: MMA in Puncher's Chance - the owner's own call, 2 Dec: "fight is not that bad , but i want to see it with kicks
and wrestle and submisions , you can start both". Do not question the scope.
Read first: ops/research/WORKER_S566.md (how a console worker works here), then `docs/FIGHT4MMA2_RESULT.md` (whole), the
map `ops/research/FIGHT4MMA_MAP_S591.md` section 11 (revision 2), and `ops/research/TASK_FIGHT4MMA2.md` (the bars).

## Why
Revision 2 (commit 7e04e1b5b) moved the fight the right way (styles 47-58, early endings 29.5-32.8%, Get Ups beat referee
stand-ups, taps 20-22%, no dead card) but MISSED four bars. The main session decided: no critics until these pass - a critic
would only find the same holes again (the owner's bar is 8+ on DEPTH and PLAY; holes cap a score at 6).
1. **Habit holes**: the Boxer teeping the Kicker wins 71.7% (L2), the Kicker grinding the Sub man 65.0% (L1). Bar: 60.
2. **The Sub man never reaches his place**: 19-32% of his exchanges on the ground v the other three styles. Bar: 40.
3. **The Wrestler reaches his too easily**: the Boxer and Kicker spend only 33.5-34.7% where they want to be v him; pairings
   Wrestler v Sub man 60.4 (L1), Boxer v Wrestler 39.6 (L2), Wrestler 58.1 at L2.
4. **Holds 0.80-0.87 a bout**. Bar: 1.0+ (taps stay 15-25% of stoppages).

## Do
1. Probe, in this order, each lever ALONE first (one-rep trial of 4 bouts with the log on, read by hand, then a 1-seed
   n=30 table), then together:
   - Hole 1, the teep: FIRST a bot answer, not a rule - the L2 bot steps in / slips on a shown Teep at Mid when the man has
     teeped 2+ of his last 4 leads (the bot reading a habit, as `fight4_bots.mjs` reads one in boxing; S589: "before a rule,
     ask whether the bot can already do it"). Only if that leaves the teep line over 60: a rule (a caught Teep = he is off
     one leg: the catcher's next lead is a free trip or a free cross).
   - Hole 1, the grind: read 4 grind bouts Kicker v Sub man and say WHY it wins (which cards, which place); then the smallest
     answer the Sub man has in his own kit (pull guard on a shown grind, a leg catch) - bot first, rule second.
   - Hole 2, the Sub man's place: Pull Guard always lands him on his back on the ground (no roll, no stand-up for 1
     exchange, costs him the top), and his bottom game scores (a sweep or a hold from guard counts as his place's points).
     Measure own place per pairing after.
   - Hole 3, the Wrestler: `lockTie` 10 -> 5, then `tieStart` 0 (each alone); keep the one that brings Boxer / Kicker v
     Wrestler own place to 40+ without dropping the Wrestler under 45.
   - Hole 4, holds: re-read holds a bout after levers 2 and 3 (the Sub man on his back should raise them). Only if still
     under 1.0: the holder's chain (B7 on the map: a failed squeeze lets the holder switch to the next hold for 1 stamina).
2. Every chosen lever is a `TUNE` switch, default = the chosen value; `fight4m_check.mjs` gets a forced-dice line each.
3. Final table: BOTH bots, habits shoot / grind / teep, the two fixed lines kicklow / locker, by pairing, 4 seeds (41-44),
   n=30 (60 bouts a pairing a seed). All bars of TASK_FIGHT4MMA2 must pass; if one cannot, say which, the best number you
   reached, and why (the probe evidence), never a quiet miss.
4. Map section "12. Revision 3 (S596)": each lever, kept or dropped, the number that decided it. Write
   `docs/FIGHT4MMA3_RESULT.md` in the shape of FIGHT4MMA2_RESULT (before = revision 2's tables, after = yours). Last line
   `FIGHT4MMA3 DONE`. The next step after you is two FRESH critics (MMACRIT3, not you).

## Feedback loops
- THE TEEP READ: the bot steps in on a teep habit -> the man stops teeping -> the bot stops stepping in -> the habit comes
  back. Cap: the read looks at his last 4 leads only; report the teep line's win % and teep share of leads before / after.
- PULL GUARD ALWAYS LANDS: the Sub man goes to his back -> more holds -> more taps -> he wins more -> he pulls more. Cap: on
  his back he gives the top man free ground punches; report taps (stay 15-25% of stoppages), his win % per pairing, and the
  longest ground stint.
- THE TIE: less `lockTie` -> fewer Body Locks -> the Wrestler shoots more from distance -> into Knee the Shot. Cap: the
  existing knee cost; report shots a bout, stuffed %, Body Locks a bout.
- THE HOLDER'S CHAIN (only if built): one switch per failed squeeze, 1 stamina each; report the longest hold chain.

## Not allowed
- No edit to `fight4_rules.mjs`, `fight4_bots.mjs`, `fight4_sim.mjs`, `fight4_check.mjs`, `fight4.html`, `version.js` or
  any page; nothing under scripts/ or tests/ (the boxing fight's Godot port must not move).
- No page, no pictures, no render, no Godot. Node only. At most 2 node jobs at a time; the watchdog before every table
  (`powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`, exit 1 = wait).
- Long tables write to a file (redirect in the shell, wait on its done line). No real fighter, promotion or game names.
- Commit only your paths (`git commit -m "<message>" -- <paths>`); push once at the end. No questions to the owner.

## Contract
- OWNS: proto/twohands/core/fight4m_rules.mjs, proto/twohands/core/fight4m_bots.mjs, proto/twohands/core/fight4m_sim.mjs,
  proto/twohands/core/fight4m_check.mjs, ops/research/FIGHT4MMA_MAP_S591.md, docs/FIGHT4MMA3_RESULT.md,
  ops/research/s596_fight4m3/ (run outputs, as .txt)
- RED_TEST: - (node rules only)
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` -> `FIGHT4_CHECK ok=122 bad=0` (untouched);
  `node proto/twohands/core/fight4m_check.mjs` -> `FIGHT4M_CHECK ok=<n> bad=0` (145 today, only more)
- Files stay under 500 lines: `fight4m_rules.mjs` is at 499 - split it (e.g. `fight4m_ground.mjs`) BEFORE adding a rule.
- VISUAL: none

## VISUAL GATE
None: rules, bots and text.

## Prior research
`python ops/Tools/prior_research.py mma ground submission teep habit` first. Verdicts this follows: S587 (a lever moves a
style only when it changes what a stamina point buys), S588 (a hand-played finding is a guess until it is a habit over the
bot), S589 (before a rule, ask whether the bot can already do it), S590 (fixed lines beside every round), S596 (check the bot
explores before trusting a table; revision 2's own "what is still not right" list is this brief's order).

## What would a human do?
A coach watching a fighter teep the same way four times steps in and catches the leg; a submission fighter who cannot take
you down sits to his back and makes you come to him; a wrestler who gets the body lock for free is a referee problem, not a
wrestling one - make the tie cost something. Fix the bot's eyes before the rulebook.

## Prefab check
Our own rules and bots. Nothing to buy or download.
