# PLANCRIT2 - two fresh critics on the plan-then-watch fight (the owner's idea, round 2) (S595)

Kind: critic
Model: claude-opus-5-5 (critic A, code-checked; critic B, design and play).
Discipline: boxing (Puncher's Chance; the plan sits on the fight4 rules the owner plays).
Read first: ops/research/WORKER_S566.md (how a console worker works in this checkout: commits by pathspec, no questions,
nothing on the monitors, the watchdog before heavy runs), then ops/research/CRITIC_PACK.md (the top block: what every critic
must return) and ops/research/CRITIC_ACCESS.md.

## What you judge
A new way to play the fight, the owner's own idea (verbatim, 2 Dec): "the player selects from a pool of actions the plan for
each distance long,medium,short with the cards we have , then the 3d fight shows the fight , player can call from corner
distance change limited times each round and when critical things happen during the fight we show some things from the card
game and let some short action played as deckbuilder from the coach." His note: training develops the fighters, so the plan
must be re-tuned as they grow - a best mix per matchup that moves, as in Mad Games Tycoon.
The design: `ops/research/PLANWATCH1_MAP.md` (read it WHOLE; the "Round 2" section is the version you judge - where it and the
sections above disagree, Round 2 wins). The greybox: `proto/twohands/core/plan4_rules.mjs` (the plan, the follower, the corner's
calls, the coach's cards; its switches are the `PT` table), `plan4_sim.mjs` (the measurements; its first lines list the modes),
`plan4_check.mjs`. Underneath: the fight4 rules (`fight4_rules.mjs`, `fight4_bots.mjs`), which are NOT what you judge.
The parts: (1) the plan - what he leads with at Long / Mid / Close and when; (2) the fighter answers by his own judgement,
scaled by his skill; (3) the corner's distance calls, a few a round; (4) the big moments - a short coach card play; (5)
scouting both ways; (6) the fit - the best plan for a matchup moves when a stat grows.

You are a FRESH critic. Do NOT open: `docs/PLANWATCH1_RESULT.md`, `docs/PLANWATCH2_RESULT.md` (the author's numbers and
verdict), any `*CRIT*` page, NEXT_SESSION_PROMPT.md, the S594 / S595 digests, `ops/research/s594_plan4*/` (the author's run
outputs). Judge as a senior designer who has shipped management games with a watched match (the plan-then-watch family:
football and boxing managers, auto-battlers) and deckbuilders, and who knows boxing. The owner's bar: a mechanic stays only
with 8+ on DEPTH (and 8+ on PLAY once it is built and played - owner S596: "first you make them then you play them and
then you rate the fun": NO fun score here, the plan is not playable yet). Balance first. The question under every score: is writing the plan a decision the player
thinks about and returns to, or is there one best plan he finds once and never touches again?

## Critic A (CODE-CHECKED) -> ops/research/PLANCRIT2_A.md
1. Read `plan4_rules.mjs` whole. Say what the code does that the map does not say, or differently (each with the line).
2. Run (watchdog first: `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`; exit 1 = wait;
   at most 2 node jobs at a time; your scratch folder E:/FightCamp/wt_tmp/PLANCRIT2/; every output to a file there, then read
   it): `node proto/twohands/core/plan4_check.mjs` (bad=0), `node proto/twohands/core/fight4_check.mjs` (ok=113 bad=0),
   `node proto/twohands/core/plan4_sim.mjs mode=trial` (two bouts logged: read them by hand), then on FRESH seeds of your own
   (41 and 42, never the author's) the modes that measure what the map claims: `premium`, `solved`, `calls` (or `calls2`),
   `moments`, `fit`. Small n first (n=20) to see the time a mode takes; a mode that would run over 15 minutes: lower n and say so.
3. Break it: at most two fixed plans of your own as scratch scripts in your folder (import the rules, edit no repo file) -
   e.g. the same lead at every range, never a call, never a coach card; or one plan climbed against the whole field
   (`mode=climb`, small iters). Win share over 120+ bouts each against the field. Over 60 = a solved plan: name it.
4. The fit: does the best plan really change when one stat grows by 1 or 2, or is it the same plan with one row swapped?

## Critic B (DESIGN AND PLAY) -> ops/research/PLANCRIT2_B.md
1. Live it as a player: `node proto/twohands/core/plan4_sim.mjs mode=trial` to a file, read both bouts line by line. Mark each
   moment the player acts (a call, a coach card): was it a decision, or a click? Mark each stretch he only watches: how long,
   and does he learn something he can use in the next plan?
2. The plan screen does not exist yet: judge the map's description of it and the menu table (section 8). How many choices does
   one plan hold, how long does writing one take, what does he see that tells him WHY a plan lost (the fit shown as right / ok
   / wrong per row - is that enough, too much, a spoiler)?
3. Judge against the family: what the best plan-then-watch games do to keep the watching alive and the plan unsolved, and
   which of that is missing here. Then the three styles (out-fighter Silk, pressure Iron, counter Ghost): do they ask for
   different plans, or one plan with other names?
4. The owner has played the turn-by-turn duel (fight4.html) and said "Good, keep going". Say plainly what the plan world keeps
   of that duel, what it loses, and whether the big-moment card play is enough of it.

## Both: the page you write (at most 800 words)
1. BALANCE RISK 1-10 (10 = no solved plan visible) and the plan you would break it with.
2. DEPTH 1-10 - the plan, the calls, the coach cards, the fit, and the whole. No PLAY (fun) score (not built, not played).
3. What each part is missing, what is useless (say "cut it" where you mean it), what each changes.
4. THE CHANGES THAT TAKE IT TO 10/10 (owner S405): most important first, each specific enough to build, each naming the
   problem it solves.
5. Your 10/10 drawn (owner S411): ONE 1920x1080 HTML page - the plan screen as you would make it (three ranges, the cards, the
   coach's deck, what the last fight taught), or the watched fight at a big moment - `ops/research/plancrit2/<A|B>_10.html`,
   rendered with `python tools/render_mockup.py ops/research/plancrit2/<A|B>_10.html`; open the PNG and fix what is cut.
   A decision screen is a scene with the choices as cards (a picture, a name, at most four plain facts) - never rows of
   key / value. Nothing on or beside the fighters. Effects and icons, not sentences (owner S593).
6. Last line: `PLANCRIT2-<A|B> DONE`. Commit your own files by pathspec (`git commit -m "<message>" -- <files>`) and push.

## Feedback loops
None: a critic run changes no rule and no file outside its own pages.

## Contract
OWNS: ops/research/PLANCRIT2_A.md, ops/research/PLANCRIT2_B.md, ops/research/plancrit2/ (each critic only its own letter)
RED_TEST: none (a critic page)
REGRESSION: node proto/twohands/core/fight4_check.mjs stays `FIGHT4_CHECK ok=113 bad=0` and plan4_check bad=0 (you edit no rules)
VISUAL: the rendered 10/10 picture, opened by the critic

## VISUAL GATE
None for the rules; the 10/10 picture is opened by its critic before the last line is written.

## Prior research
`ops/research/topics/plans_corner.md` (fight plans, the corner, coach calls - what was settled before), `G44_WHAT_A_MANAGER_DOES_MID_FIGHT.md`,
`C18_GAME_SURVEY.md` (the plan-then-watch family). The critics may read these; they hold no verdict on this design.

## What would a human do?
A lead designer hands the map and the greybox to two reviewers who have not seen the author's numbers, one who reads the code
and tries to break it, one who lives a bout as a player; each returns a score, the list to 10 and a picture.

## Prefab check
None: a review of our own design.

## Rules
- The game is called Puncher's Chance. Plain words. Do not edit the rules, the bots or any page. No questions.
- Nothing opens on the monitors.
