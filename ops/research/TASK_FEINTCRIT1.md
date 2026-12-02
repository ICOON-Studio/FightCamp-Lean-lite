# FEINTCRIT1 - two fresh critics on the Feint and the new clinch in the fight (S594)

Kind: critic
Model: claude-opus-5-5 (critic A, code-checked; critic B, design and play) - Fable's weekly limit is spent until Thu 3 Dec.
Discipline: boxing (Puncher's Chance, the open exchange the owner plays).
Read first: ops/research/WORKER_S566.md (how a console worker works in this checkout: commits by pathspec, no questions,
nothing on the monitors, the watchdog before heavy runs), then ops/research/CRITIC_PACK.md (the top block: what every critic
must return) and ops/research/CRITIC_ACCESS.md.

## What you judge
Two rules that went ON in v0.594.1 of `proto/twohands/fight4.html` (rules `proto/twohands/core/fight4_rules.mjs`, bots
`fight4_bots.mjs`, the fight's design `docs/superpowers/specs/2026-12-01-fight4-open-exchange-design.md`):
- THE FEINT (TUNE `feint 1, feintOpen 2, feintPen 15, feintCap 1, feintCost 1`; `feintBeat()`): a lead of two punches or
  more may open with a feint - the first card is SHOWN to the defender as that punch but not thrown (costs 1). If he slips
  or rolls it, his slip / roll is -15% against the rest of the combination. A block holds. Once a round each.
- THE CLINCH AS SURVIVAL (TUNE `clinchLead 0, clinchNoBack 2, clinchBack 3, clinchHead 4, holdWarn 3`; `tryClinch()`):
  holding ends his combination, only the man who held gets 3 stamina and 4 head back, the leader KEEPS the lead (the
  owner's ruling: "the guy who clinch should not have the lead"), the referee warns at his 2nd hold of a round and takes
  a POINT at the 3rd.
SINCE v0.594.4 (critic B judges this version): a feint met by a BLOCK opens the blocker's counter window with light
punches (`feintPunish`); a hold at Close that swallows the feint gives it back (`feintRefund`); after the referee's warning
his next hold holds at 60% (`holdAfterWarn`); answers to a feint are remembered under 'feint' (`feintSee`). Silk's
speed is 7 (was 8).
Why they exist: a man who always reads the first punch won 53% (the feint is the answer to that); the old clinch's only
reward was the lead, so with the owner's ruling it died (0.2 a bout).

You are a FRESH critic. Do NOT open: any `*CRIT*` page, `ops/research/FEINT2_S594.md`, `docs/FEINT1_RESULT.md` (the author's numbers and verdict),
NEXT_SESSION_PROMPT.md, the S593 / S594 digests. Judge as a senior designer who has shipped turn-based duel and card games
and who knows boxing. The owner's bar: a mechanic stays only with 8+ on DEPTH and 8+ on PLAY (fun). Balance first.

## Critic A (CODE-CHECKED) -> ops/research/FEINTCRIT1_A.md
1. Read the two rules in `fight4_rules.mjs` (search `feint`, `tryClinch`, `holdWarn`, `clinchHead`) and the bots' feint
   guess (`feintRate`, `fight4_bots.mjs`). Say what the code does that the text above does not, or differently.
2. Run (watchdog first: `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`; RED =
   wait; folder E:/FightCamp/wt_tmp/FEINTCRIT1/): `node proto/twohands/core/fight4_check.mjs` (105 ok), then
   `node proto/twohands/core/fight4_sim.mjs n=40 seed=41 level=1 lines=0` and seed=42, and
   `node proto/twohands/core/fight4_habits.mjs n=80 seed=41` (all habits) - each to a file, then read it.
3. Break it: at most two fixed lines of your own as scratch scripts in that folder (import the rules, edit no repo
   file) - e.g. feint every round and always slip; clinch every time he is hurt; never bite (always block). Win share over
   120+ bouts each. Then: the referee's point - does it ever decide a bout, or is holding free?

## Critic B (DESIGN AND PLAY) -> ops/research/FEINTCRIT1_B.md
1. Read two bouts as a player lives them (to files, then read): `node proto/twohands/core/fight4_sim.mjs n=1 seed=41
   ids=silk,iron log=1 lines=0` and `ids=ghost,iron log=1 lines=0`. Mark every feint and every clinch: was it the
   decision you would think about longest, or a click without thought?
2. Play the page headless as the page tests do (no window on the monitors): `python proto/twohands/tools/fight4_page_play.py
   E:/FightCamp/wt_tmp/FEINTCRIT1/play 1920 945 250 41` and open its shots; read the markup of the Feint card and the
   clinch cards in `fight4.html` (search `data-feint`, `holdLine`). Is the feint readable for the man who leads AND for the
   man it is used against? Does the referee's warning read before it costs him?
3. Judge both rules: the decision they add each exchange, what the other man can do about them, whether they make the
   three styles (out-fighter Silk, pressure Iron, counter Ghost) play more differently or more alike.

## Both: the page you write (at most 800 words)
1. BALANCE RISK 1-10 (10 = no solved line visible) and the line you would break it with.
2. DEPTH 1-10 and PLAY (fun) 1-10 - the feint, the clinch, and the fight with both.
3. What each is missing, what is useless, what each changes.
4. THE CHANGES THAT TAKE IT TO 10/10 (owner S405): most important first, each specific enough to build, each naming the
   problem it solves.
5. Your 10/10 drawn (owner S411): ONE 1920x1080 HTML page - the moment of a feint that bites, or a hold the referee
   warns, on the fight screen as you would make it - `ops/research/feintcrit1/<A|B>_10.html`, rendered with
   `python tools/render_mockup.py ops/research/feintcrit1/<A|B>_10.html`; open the PNG and fix what is cut. Nothing on or
   beside the fighters: readouts in the panels. Effects and icons, not sentences (owner S593).
6. Last line: `FEINTCRIT1-<A|B> DONE`. Commit your own files by pathspec (`git commit -m "<message>" -- <files>`) and push.

## Feedback loops
None: a critic run changes no rule and no file outside its own pages.

## Contract
OWNS: ops/research/FEINTCRIT1_A.md, ops/research/FEINTCRIT1_B.md, ops/research/feintcrit1/ (each critic only its own letter)
RED_TEST: none (a critic page)
REGRESSION: node proto/twohands/core/fight4_check.mjs stays `FIGHT4_CHECK ok=105 bad=0` (you edit no rules)
VISUAL: the rendered 10/10 picture, opened by the critic

## Rules
- The game is called Puncher's Chance. Plain words. Do not edit the rules, the bots or the page. No questions.
- Nothing opens on the monitors. Another worker (CARDHUD1) is rebuilding fight4.html's layout at the same time: judge the
  rules and the cards, not the layout; touch only your own files.
