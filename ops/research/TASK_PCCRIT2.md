# PCCRIT2 - two fresh critics on the Puncher's Chance Steam design v2 (S578)

Kind: critic
Model: claude-opus-5-5 (critic A, code-checked) and claude-fable-5-2 (critic B, design and play)
Discipline: boxing (demo)
Read first: ops/research/WORKER_S566.md (how a console worker works in this checkout: commits by pathspec, no questions,
nothing on the monitors, the watchdog before heavy runs).

## What you judge
docs/superpowers/specs/2026-11-28-punchers-chance-steam-design.md - the design of Puncher's Chance, a boxing card game for
Steam where both players script two actions (feet + lean + one card) blind, then both play out. You are a FRESH critic: do NOT
open ops/research/PCCRIT1_*.md (an earlier round's pages and scores). You MAY open the two pictures the design names as
its screen target (ops/research/pccrit1/A_10.png, B_10.png) and judge them as part of the design. Judge it as a senior game designer who has shipped turn-based tactics and card games.

The owner's bar (CLAUDE.md): a mechanic stays only with 8+ on DEPTH and 8+ on FUN from critics. Balance comes first
(owner S574): give BALANCE RISK first.

## Critic A (Opus, CODE-CHECKED)
Read the design, then the rules it builds on: proto/octagon/limb_mode.mjs (whole), proto/octagon/engine.mjs (in windows,
it is long: play(), why(), the card list), proto/octagon/limb_sim.mjs. Run the bots once as they are (v0.578.1):
`node proto/octagon/limb_sim.mjs n=200 > E:/FightCamp/wt_tmp/PCCRIT2/sim_a.txt 2>&1` (make the folder; watchdog first).
Check every claim the design makes about today's rules against the code and list the wrong ones. Then judge F1-F8
(section 4.4) and the read (4.3): for each, would it fix the problem it names, what could it break, and is there a simpler rule.
Write ops/research/PCCRIT2_A.md.

## Critic B (Fable, DESIGN AND PLAY)
Read the design. Look at the two pages it builds on as files (proto/twohands/fight.html, proto/twohands/limb.html and
their help text) and the mockups ops/previews/s578_view/*.png (file tool only). Judge the whole game (sections 4-7): the
fight's decision each roll, the read (4.3), the fight screen (4.5), the career (6), the risks. Write ops/research/PCCRIT2_B.md.

## Both: the page you write (at most 900 words)
1. BALANCE RISK 1-10 (10 = no solved line visible) and the line you would try to break it with.
2. DEPTH 1-10 and FUN 1-10 for the FIGHT alone; then DEPTH and FUN for the WHOLE GAME.
3. Which options the fight screen is missing, which are useless, and what each changes.
4. THE CHANGES THAT TAKE IT TO 10/10 (owner S405): most important first, each specific enough to build, each naming the
   problem it solves.
5. Your 10/10 drawn (owner S411): one 1920x1080 HTML page of the fight screen as you would make it, saved as
   ops/research/pccrit2/<A|B>_10.html, rendered with `python tools/render_mockup.py ops/research/pccrit2/<A|B>_10.html`
   (the PNG lands beside it; open it with your file tool to check it) - no text or markers on or beside the fighters.
6. Last line: `PCCRIT2-<A|B> DONE`. Commit your own files by pathspec and push. Then stop.

## Feedback loops
None: a critic run changes no rule and no file outside its own pages.

## Rules
- The game is called Puncher's Chance. Plain words.
- Do not edit the design, the rules or the pages. Do not ask questions; decide and write why.
- Nothing opens on the monitors (no browser, no viewer). render_mockup.py renders headless.
