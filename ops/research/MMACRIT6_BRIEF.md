# MMACRIT6 - two fresh critics on the MAP OF POSITIONS version of the MMA fight, round 5 (S596, after GRAPPLEMAP5)

Kind: critic
Model: claude-opus-5-5 (critic A, code-checked; critic B, design as a player reads it)
Discipline: MMA in Puncher's Chance - the owner's own call, 2 Dec: "fight is not that bad , but i want to see it with kicks
and wrestle and submisions , you can start both". Do not question the scope; judge the design.
Read first: ops/research/WORKER_S566.md (how a console worker works in this checkout: commits by pathspec, no questions,
nothing on the monitors, the watchdog before heavy runs), then ops/research/CRITIC_PACK.md (the top block: what every critic
must return) and ops/research/CRITIC_ACCESS.md.
(The map is the owner's idea, 3 Dec: "maybe this can help for structuring card moves https://eel.is/GrappleMap/index.html" and
"maybe if they are interact". This round judges the map after its fifth build, GRAPPLEMAP5: the Guard is a fight (a free
strike after a Pass, a point for the top man in a quiet guard, Break Grips), counters cost what they stop and sit beside a plain
Defend, the caught man's Defend names arm or neck and the holder may Switch, the guard player's Pull Guard meets a read, the
kicker's Up Kick and the boxer's Punch from Below as leads from underneath, the dead ways cut and Push the Knee added.)

## What you judge
The ground and the clinch as a MAP OF POSITIONS: `ops/research/FIGHT4MMA_MAP_S591.md` sections 13 "Map of positions" and 14 "Round 5"
and `ops/research/s596_grapplemap/CUT_GRAPH.md` (the positions, the ways, the counter-ways, the rule, the caps), on top of revision 4
(sections 1-12 of the same page: standing, the clinch, the hold race - where sections 13-14 and they disagree, 14 then 13 win).
On the ground your hand is the ways out of the place you are in (dealt by your skill); a way ends in a new place that deals
the next hand. It carries Puncher's Chance's open exchange (one man leads and shows his attack, the other answers what he
sees, every option shows its numbers). The boxing fight under it: `proto/twohands/fight4.html` (rules
`proto/twohands/core/fight4_rules.mjs`, the design `docs/superpowers/specs/2026-12-01-fight4-open-exchange-design.md`).
The rules test, no page yet: `proto/twohands/core/fight4m_map.mjs` (the map), `fight4m_rules.mjs`, `fight4m_bots.mjs`,
`fight4m_sim.mjs`, `fight4m_check.mjs`, `fight4m_mapcheck.mjs`. The map is switched on by the sim's `map=1`
(`TUNE.map` is 0 by default: revision 4 stays the control arm; `map=1 r4=1` runs the map's round 4, so you can run all three).
The ways table in CUT_GRAPH.md section 4 is generated from the code (`ops/research/s596_grapplemap/gen_table.mjs`). The four fighters: hands (boxer),
blade (kicker), anvil (wrestler), vine (submission man).

You are a FRESH critic. Do NOT open: any `*CRIT*` result page (earlier rounds included), `docs/FIGHT4MMA0_RESULT.md`, the
"what is still not right" parts of `docs/FIGHT4MMA2_RESULT.md`, `docs/FIGHT4MMA3_RESULT.md`, `docs/FIGHT4MMA4_RESULT.md`,
`docs/GRAPPLEMAP2_RESULT.md`, `docs/GRAPPLEMAP3_RESULT.md`, `docs/GRAPPLEMAP4_RESULT.md`, `docs/GRAPPLEMAP5_RESULT.md`,
`ops/research/MMACRIT4_A.md`, `ops/research/MMACRIT4_B.md`, `ops/research/mmacrit4/`, `ops/research/MMACRIT5_A.md`, `ops/research/MMACRIT5_B.md`,
`ops/research/mmacrit5/`, `ops/research/s596_grapplemap/r5/` and `ops/research/TASK_GRAPPLEMAP5.md`, the opinion and "what is still not right" parts of `docs/FIGHT4MMA1_RESULT.md`,
NEXT_SESSION_PROMPT.md, the S591-S596 digests. You MAY read the measured map tables in sections 13 and 14 and
check them against your runs. Judge as a senior designer who has shipped turn-based tactics and card games, who knows what an MMA
fight looks like and who has rolled jiu-jitsu.

The owner's bar (S596, lowered from 8: "maket it 7 then and we revise"): a mechanic stays with 7+ on DEPTH from critics, and 7+
on PLAY (fun) once it is BUILT AND PLAYED.
NO FUN SCORE HERE (owner S596: "first you make them then you play them and then you rate the fun"): these rules have no
page yet, so you score BALANCE and DEPTH only - no PLAY / fun number, no fun words. Balance comes first: give BALANCE RISK first.

## Critic A (CODE-CHECKED) -> ops/research/MMACRIT6_A.md
1. Read sections 13-14 and CUT_GRAPH.md, then `fight4m_map.mjs` whole, `fight4m_rules.mjs` whole and `fight4m_bots.mjs` whole.
   List every claim of the page that the code does not do, or does differently.
2. Run it (make E:/FightCamp/wt_tmp/MMACRIT6; `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`
   first, RED = wait): `node proto/twohands/core/fight4m_check.mjs`, `node proto/twohands/core/fight4m_mapcheck.mjs`, then
   `node proto/twohands/core/fight4m_sim.mjs n=15 seed=41 map=1 > E:/FightCamp/wt_tmp/MMACRIT6/a_s41.txt 2>&1` and seed=42,
   and once with `map=1 r4=1` (the map's round 4) for the same seed. The MAP lines of the output give, for each place and each man,
   the ways offered, picked and how often each works.
3. Try to break it: at most two fixed lines or habits of your own as a scratch script in E:/FightCamp/wt_tmp/MMACRIT6/
   (import the rules, set `TUNE.map` from `MAP_TUNE` of fight4m_map.mjs; do not edit the repo's files) - the line you think a
   player finds first on the map (for example: always Mount then Elbow from Side; always Recover Guard underneath; pull guard
   and Triangle every lead; stand up out of every guard). Report each line's win share over at least 120 bouts.
4. For each dead or weak part (a way nobody picks, a place nobody reaches, a place with one obvious way): would a change of
   the map fix it, what could it break, is there a simpler rule.

## Critic B (DESIGN, AS A PLAYER READS IT) -> ops/research/MMACRIT6_B.md
1. Read sections 13-14 and CUT_GRAPH.md. Then READ THREE BOUTS exchange by exchange as a player would live them (to files, then
   read them): `node proto/twohands/core/fight4m_sim.mjs n=1 seed=41 map=1 ids=anvil,vine log=anvil,vine lines=0 habits=0 > E:/FightCamp/wt_tmp/MMACRIT6/b_w_s.txt 2>&1`,
   the same with `ids=hands,anvil log=hands,anvil` and with `ids=blade,vine log=blade,vine`.
   For each bout: the three decisions you would have thought about longest, and the three you would have clicked without
   thinking. Name the dead ones. Say whether the ground reads as a place you move through (a chain) or a place you sit in.
2. Look at today's fight screen as files (file tool only): `proto/twohands/fight4.html` and the newest shots in
   `ops/previews/` whose name starts with `s59` and holds `fight4` (if none, read the page's markup). Say how the map should
   LOOK on that screen: the place you are in, the ways in your hand (and where each leads), the ways his hand holds against
   you, a hold that tightens - so a player reads them at once. GrappleMap's own stick figures exist for most ways
   (proto/grapplemap/out/*.svg shows how one looks); say whether they belong on the card.
3. Judge the whole: the decision each exchange in each place, what the answering man sees, whether a kicker, a wrestler and a
   submission man feel like three different men to play and to face on the ground, the first five minutes of a new player.

## Both: the page you write (at most 900 words)
1. BALANCE RISK 1-10 (10 = no solved line visible) and the line you would try to break it with.
2. DEPTH 1-10 - for the clinch, for the ground as a map, for submissions, and for the whole MMA fight. Then the same four as
   you think the map's round 4 (`r4=1`) scores, so the owner sees what round 5 changed. (No PLAY / fun score.)
3. Which ways are missing in each place, which are useless, and what each changes.
4. THE CHANGES THAT TAKE IT TO 10/10 (owner S405): most important first, each specific enough to build, each naming the
   problem it solves.
5. Your 10/10 drawn (owner S411): ONE 1920x1080 HTML page of the fight screen ON THE GROUND showing the place, your hand of
   ways and where each leads, as you would make it, saved as `ops/research/mmacrit6/<A|B>_10.html`, rendered with
   `python tools/render_mockup.py ops/research/mmacrit6/<A|B>_10.html` (the PNG lands beside it; open it with your file
   tool and fix what is cut or unreadable). No text or markers on or beside the fighters: readouts in the panels.
6. Last line: `MMACRIT6-<A|B> DONE`. Commit your own files by pathspec (`git commit -m "<message>" -- <files>`) and push.
   Then stop.

## Feedback loops
None: a critic run changes no rule and no file outside its own pages. (The map's own loops - place -> ways -> next place,
capped by stamina, the referee's stand-up, the bell and the +1 revisit price - are in CUT_GRAPH.md section 6, for you to judge.)

## Contract
OWNS: ops/research/MMACRIT6_A.md, ops/research/MMACRIT6_B.md, ops/research/mmacrit6/ (each critic only its own letter)
RED_TEST: none (a critic page)
REGRESSION: node proto/twohands/core/fight4m_check.mjs and fight4m_mapcheck.mjs stay bad=0 with the counts they print before you start (you edit no rules)
VISUAL: the rendered 10/10 picture, opened by the critic

## Rules
- The game is called Puncher's Chance. Plain words, no jargon the owner would not know.
- Do not edit the map, the rules, the bots or the page. Do not ask questions; decide and write why.
- Nothing opens on the monitors (no browser, no viewer). render_mockup.py renders headless.
- The other critic works in the same checkout at the same time: touch only your own files, commit by pathspec.

## VISUAL GATE
None for the rules; the 10/10 picture is opened by its critic before the last line is written.

## Prior research
The map page and CUT_GRAPH.md; proto/grapplemap/README.md (GRAPPLEMAP1, S541: the reader and the card pictures);
`docs/superpowers/specs/2026-12-01-fight4-open-exchange-design.md` (the boxing fight under it).

## What would a human do?
A BJJ coach teaches from a position: "from here you have these three ways out, and he has these answers". Hand the map and
the rules test to two reviewers who never saw an earlier score; one reads the code and tries to break it, one lives three
bouts as a player.

## Prefab check
None: a review of our own design (GrappleMap, public domain, is the source of the positions).
