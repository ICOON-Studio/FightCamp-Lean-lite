# FIGHT4MMA1 - the fight with kicks, wrestling and submissions, revised by its two critics (S594)

Kind: design + probe (the map revised, the rules module, bots, numbers; no page, no pictures). Model: claude-opus-5-5.
Discipline: MMA in Puncher's Chance - the owner's own call, 2 Dec: "fight is not that bad , but i want to see it with kicks
and wrestle and submisions , you can start both". Do not question the scope.
Read first: ops/research/WORKER_S566.md (how a console worker works here), then `docs/FIGHT4MMA0_RESULT.md`, the map
`ops/research/FIGHT4MMA_MAP_S591.md`, and BOTH critic pages: `ops/research/MMACRIT1_A.md` (code-checked) and
`ops/research/MMACRIT1_B.md` (design and play).

## Why
The owner's bar: a mechanic stays only with 8+ on DEPTH and 8+ on PLAY from critics. The first map scored:
A balance risk 4, the whole 6 / 5; B balance risk 6, the whole 7 / 6 (clinch 5 / 5, ground 6 / 6, kicks 7 / 7). Both found
the same solved line: "shoot under it" every standing answer (A: wrestler 80% and submission man 72.5% v the boxer; B: the
shot resolves AFTER the strike, so the wrestler eats the kick crit) and the same dead places (the clinch is a weaker
punching room; the bottom man waits with Punch from Below; the hold ends in one roll).

## Do
1. Take both lists (A section 5, B section 4) and decide each item: take it, take a simpler version, or leave it - one line
   each with why, in the map's new section "Revision 1 (S594)". Where they agree, take it. Expected (decide yourself):
   the shot vs a committed strike only, and resolved FIRST under a kick (A2, B1); the leader's "Hips back" beside his Guard
   (A1); answers shown only where they can matter (B3; Catch / Check merged or cut, A3); THE TIES in the clinch, 0-2,
   underhooks (A7, B4); the bottom man plays (Frame / Close the guard instead of Punch from Below, A5, B5); the hold as a
   race of three squeezes he sees coming (A6, B2); control points by rung (A4); Trade dearer in the clinch and on the
   ground (B7); Stack him for the wrestler (B6); the 11 gaps between map and code (A section 3); B8 (two Head Kicks in one
   combination - trace it).
2. Build them in `fight4m_rules.mjs` / `fight4m_bots.mjs` behind TUNE switches where a number decides, defaults = the
   chosen values; `fight4m_check.mjs` gets a line for each new rule (forced dice, as today).
3. Measure every round with BOTH bots plus A's two habits (shoot-under-everything, the grinder) and two fixed lines of your
   own, by pairing, on 4 seeds (41-44), n=60 a pairing: the bars - styles 42-58, pairings 40-60, no habit or fixed line
   over 60% in any pairing, early endings 25-40%, every card picked at least 3% of the times it is offered.
4. Update the map (what changed, why, the numbers) and write `docs/FIGHT4MMA1_RESULT.md`: the tables, the dead cards left,
   what is still not right. Last line `FIGHT4MMA1 DONE`. The next step after you is two FRESH critics (not you).

## Feedback loops
- THE TIES: ties win knees and trips, a trip puts him down, on the ground the tie-holder... Say what ends a tie run (the
  referee break, the stamina of holding, the other man's pummel) and cap it; report the longest clinch run.
- THE HOLD RACE: squeezes drain the caught man, a drained man escapes worse. Cap: the attacker pays stamina each squeeze;
  a failed squeeze loosens a lock. Report holds started / taps / escapes.
- SHOT FIRST UNDER A KICK: a working shot puts the kicker down, down he takes ground punches, tired he kicks less, so the
  wrestler shoots more. Cap: a stuffed shot costs the shooter the lead and stamina; report shots a bout and stuffed %.
- CONTROL POINTS BY RUNG: points reward holding Mount, holding Mount is safer... Cap: the quiet count and the stall point
  in every rung; report how often the bottom man gets up or reverses.
- One-rep trial first for each new rule: 4 bouts of one pairing with the log on, read by hand, before any table.

## Not allowed
- No edit to `fight4_rules.mjs`, `fight4_bots.mjs`, `fight4_sim.mjs`, `fight4_check.mjs`, `fight4.html`, `version.js` or
  any page (the boxing fight and its page are being changed by others today).
- No page, no pictures, no render, no Godot. Node only. At most 2 node jobs at a time; the watchdog before every table
  (`powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`, exit 1 = wait).
- No real fighter, promotion or copyrighted game's names, cards or rules text.
- Commit only your paths (`git commit -m "<message>" -- <paths>`); push once at the end.

## Contract
- OWNS: proto/twohands/core/fight4m_rules.mjs, proto/twohands/core/fight4m_bots.mjs, proto/twohands/core/fight4m_sim.mjs,
  proto/twohands/core/fight4m_check.mjs, ops/research/FIGHT4MMA_MAP_S591.md, docs/FIGHT4MMA1_RESULT.md,
  ops/research/s594_fight4m/ (run outputs, as .txt)
- RED_TEST: - (node rules only)
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` -> `FIGHT4_CHECK ok=105 bad=0` (untouched);
  `node proto/twohands/core/fight4m_check.mjs` -> `ok=<n> bad=0`
- VISUAL: none

## VISUAL GATE
None: rules, bots and text.

## Prior research
`python ops/Tools/prior_research.py mma clinch ground submission` first; the verdicts this follows: S586 (an open
exchange), S587 (a lever moves a style only when it changes what a stamina point buys), S588 (a hand-played finding is a
guess until it is a habit over the bot), S590 (fixed lines beside every round), S591 (FIGHT4MMA0's own tables).

## What would a human do?
A coach: in the clinch the man with the inside ties decides; on the bottom you tie him up or frame to get up, you never
wait; a submission is a race the other man feels coming. A designer keeps one way of playing in all three places.

## Prefab check
Our own rules and bots. Nothing to buy or download.
