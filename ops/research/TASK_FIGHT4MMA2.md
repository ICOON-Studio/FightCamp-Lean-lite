# FIGHT4MMA2 - the fight with kicks, wrestling and submissions, revision 2 from its second pair of critics (S596)

Kind: design + probe (the map revised, the rules module, bots, numbers; no page, no pictures). Model: claude-opus-5-5.
Discipline: MMA in Puncher's Chance - the owner's own call, 2 Dec: "fight is not that bad , but i want to see it with kicks
and wrestle and submisions , you can start both". Do not question the scope.
Read first: ops/research/WORKER_S566.md (how a console worker works here), then `docs/FIGHT4MMA1_RESULT.md`, the map
`ops/research/FIGHT4MMA_MAP_S591.md` (section 10 = revision 1), and BOTH second-round critic pages:
`ops/research/MMACRIT2_A.md` (code-checked) and `ops/research/MMACRIT2_B.md` (design and play).

## Why
The owner's bar: a mechanic stays only with 8+ on DEPTH and 8+ on PLAY from critics. Revision 1 scored:
A balance risk 5, kicks 5/5, clinch 6/6, ground 6/6.5, whole 6/6; B balance risk 5, kicks 7/7, clinch 6/5, ground 7/5,
whole 6.5/6. Both say the same things in different words: the bout is boxing with a few kicks (standing 63-90% of
exchanges); a hold comes 0.42 times a bout and the hold race - the best idea on the map - is barely met; the bottom man
has no real way out (Get Up 3 in 60 bouts); the wrestler and the submission man box instead of playing their plan.
A found a BOT BUG that made every revision-1 number a weak-bot number: the plan sampler's swap was a no-op
(`fight4m_bots.mjs` `some()`), so the bot only ever tried the first n plans. The main session FIXED it (commit 2dc55cd11,
FIGHT4M_CHECK ok=121 bad=0) and re-ran the 4-seed tables on both bots: `ops/research/s596_fight4m/l{1,2}_seed{41..44}.txt`.
Start from THOSE tables, not from FIGHT4MMA1_RESULT's.

## Do
1. Read both "to 10" lists (A section 5, B section 4) and decide each item: take it, take a simpler version, or leave it -
   one line each with why, in the map's new section "11. Revision 2 (S596)". Where they agree, take it. Expected (decide
   yourself):
   - the teep wall (A2: teep line 65.8%) - Teep pushes back only from Mid, drains nothing, a landed Teep does not keep the lead;
   - the bottom man's way out (A3) and the hold window after a failed Pass / Get Up / Sweep (B1) - the same moment seen from
     both men: one rule, not two;
   - each style's bot plays its plan (B2) - wrestler tries a takedown each round, submission man a hold each bout, kicker
     holds a kick in 35%+ of his leads - and "time in his own place" measured by pairing;
   - Knee the shot (B3) for the kicker v the wrestler, a shown kick says only "high or low" (B4);
   - the clinch: start at +1 tie for the man who tied up (A5), Body Lock for the wrestler (B5), Step Out cut as a lead;
   - legs matter or the legs bar goes (A4); Mount never quiet (A6); cut Sweep and Stand Up (B6) if the Frame -> Get Up /
     Reverse route replaces them; the holder's chain (B7) only if the hold count rises enough that it is met.
   - B8 (first five minutes, never more than five answer buttons) and B9 (speed) are PAGE work: write them into the map's
     section 8 (screens) as requirements; do not build them.
2. Build them in `fight4m_rules.mjs` / `fight4m_bots.mjs` behind TUNE switches where a number decides, defaults = the
   chosen values; `fight4m_check.mjs` gets a line for each new rule (forced dice, as today).
3. Measure every round with BOTH bots plus A's habits (shoot-under-everything, the grinder, the teep line) and two fixed
   lines of your own, by pairing, on 4 seeds (41-44), n=60 a pairing. The bars: styles 42-58, pairings 40-60, no habit or
   fixed line over 60% in any pairing, early endings 25-40%, every card picked at least 3% of the times it is offered,
   holds 1.0+ a bout with taps 15-25% of stoppages, Get Ups at least equal to referee stand-ups, each style 40%+ of his
   exchanges in his own place against a man of another style.
4. Update the map (what changed, why, the numbers) and write `docs/FIGHT4MMA2_RESULT.md`: the tables before (the fixed-bot
   re-run) and after, the dead cards left, what is still not right. Last line `FIGHT4MMA2 DONE`. The next step after you
   is two FRESH critics (not you).

## Feedback loops
- THE HOLD WINDOW: a failed Pass / Get Up opens a hold, a hold drains the caught man, a drained man fails his next Get Up,
  which opens another hold. Cap: one window per failed move, the holder pays stamina each squeeze, a failed squeeze loosens a
  lock; report holds a bout, taps, escapes, and the longest ground stint.
- STYLE PLANS IN THE BOT: a wrestler who must shoot every round shoots into a waiting Knee; a kicker who must kick feeds the
  shot. Cap: the plan is a minimum, not a rule over the odds (the bot still drops a plan card whose odds are hopeless); report
  each style's plan rate and its win rate with and without the plan floor.
- KNEE THE SHOT: a landed knee stops the shot and gives the kicker the lead, so the wrestler shoots less, so the kicker
  kicks more. Cap: 2 stamina, only against a shown shot, odds from kick v wrestling; report shots a bout and stuffed %.
- THE TIE START: +1 tie to the man who tied up, ties win knees and Body Locks, a Body Lock takes him down. Cap: the referee
  break and the stamina of holding; report the longest clinch run.
- One-rep trial first for each new rule: 4 bouts of one pairing with the log on, read by hand, before any table.

## Not allowed
- No edit to `fight4_rules.mjs`, `fight4_bots.mjs`, `fight4_sim.mjs`, `fight4_check.mjs`, `fight4.html`, `version.js` or
  any page; nothing under scripts/ or tests/ (the boxing fight is being ported to Godot today).
- No page, no pictures, no render, no Godot. Node only. At most 2 node jobs at a time; the watchdog before every table
  (`powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`, exit 1 = wait).
- No real fighter, promotion or copyrighted game's names, cards or rules text.
- Commit only your paths (`git commit -m "<message>" -- <paths>`); push once at the end.

## Contract
- OWNS: proto/twohands/core/fight4m_rules.mjs, proto/twohands/core/fight4m_bots.mjs, proto/twohands/core/fight4m_sim.mjs,
  proto/twohands/core/fight4m_check.mjs, ops/research/FIGHT4MMA_MAP_S591.md, docs/FIGHT4MMA2_RESULT.md,
  ops/research/s596_fight4m2/ (run outputs, as .txt)
- RED_TEST: - (node rules only)
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` -> `FIGHT4_CHECK ok=<as on main> bad=0` (untouched);
  `node proto/twohands/core/fight4m_check.mjs` -> `ok=<n> bad=0` (121 today, only more)
- VISUAL: none

## VISUAL GATE
None: rules, bots and text.

## Prior research
`python ops/Tools/prior_research.py mma clinch ground submission` first; the verdicts this follows: S587 (a lever moves a
style only when it changes what a stamina point buys), S588 (a hand-played finding is a guess until it is a habit over the
bot), S590 (fixed lines beside every round), S594 (FIGHT4MMA1's revision), S596 (the sampler bug: check the bot explores
before trusting any balance table - print how many distinct plans it tried per decision in one trial bout).

## What would a human do?
A coach: a failed scramble is where submissions happen; a kicker answers a shot with a knee; a wrestler in the clinch
locks the body, he does not throw uppercuts; each man drags the fight to his own place. A designer makes each of the three
men WANT a different place and gives the others a real answer to it.

## Prefab check
Our own rules and bots. Nothing to buy or download.
