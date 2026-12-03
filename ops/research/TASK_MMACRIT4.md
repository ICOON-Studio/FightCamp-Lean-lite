# MMACRIT4 - two fresh critics on the REVISED fight with kicks, wrestling and submissions (S596, after revision 4)

Kind: critic
Model: claude-opus-5-5 (critic A, code-checked; critic B, design as a player reads it)
Discipline: MMA in Puncher's Chance - the owner's own call, 2 Dec: "fight is not that bad , but i want to see it with kicks
and wrestle and submisions , you can start both". Do not question the scope; judge the design.
Read first: ops/research/WORKER_S566.md (how a console worker works in this checkout: commits by pathspec, no questions,
nothing on the monitors, the watchdog before heavy runs), then ops/research/CRITIC_PACK.md (the top block: what every critic
must return) and ops/research/CRITIC_ACCESS.md.

## What you judge
`ops/research/FIGHT4MMA_MAP_S591.md` (read it WHOLE; its revision sections (revisions 1 to 4, the last sections) are the version you judge - where they and
the text above disagree, the latest revision wins) - the design that carries Puncher's Chance's open exchange (one man leads and shows
his attack, the other answers what he sees, every option shows its numbers) into kicks, the clinch, takedowns, the ground and
submissions. It sits on the boxing fight the owner already plays: `proto/twohands/fight4.html` (rules
`proto/twohands/core/fight4_rules.mjs`, the design `docs/superpowers/specs/2026-12-01-fight4-open-exchange-design.md`).
A rules test exists for the map with no page yet: `proto/twohands/core/fight4m_rules.mjs`, `fight4m_bots.mjs`,
`fight4m_sim.mjs`, `fight4m_check.mjs`. The four fighters: hands (boxer), blade (kicker), anvil (wrestler), vine
(submission man).

You are a FRESH critic. Do NOT open: any `*CRIT*` result page (the first round's critics included), `docs/FIGHT4MMA0_RESULT.md`, the "what is still not right" parts of `docs/FIGHT4MMA2_RESULT.md`, `docs/FIGHT4MMA3_RESULT.md` and `docs/FIGHT4MMA4_RESULT.md`,
the opinion and "what is still not right" parts of `docs/FIGHT4MMA1_RESULT.md`, NEXT_SESSION_PROMPT.md, the S591-S596 digests. Judge as a senior designer who has shipped
turn-based tactics and card games and who knows what an MMA fight looks like.

The owner's bar (S596, lowered from 8: "maket it 7 then and we revise"): a mechanic stays with 7+ on DEPTH from critics, and 7+
on PLAY (fun) once it is BUILT AND PLAYED.
NO FUN SCORE HERE (owner S596: "first you make them then you play them and then you rate the fun"): these rules have no
page yet, so you score BALANCE and DEPTH only - no PLAY / fun number, no fun words. Balance comes first: give BALANCE RISK first.

## Critic A (CODE-CHECKED) -> ops/research/MMACRIT4_A.md
1. Read the map, then `fight4m_rules.mjs` whole and `fight4m_bots.mjs` whole. List every claim of the map that the code
   does not do, or does differently.
2. Run it as it is (make the folder; `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`
   first, RED = wait): `node proto/twohands/core/fight4m_check.mjs`, then
   `node proto/twohands/core/fight4m_sim.mjs n=15 seed=41 > E:/FightCamp/wt_tmp/MMACRIT4/a_s41.txt 2>&1` and seed=42.
   You MAY read the measured tables of `docs/FIGHT4MMA4_RESULT.md` and check them against your runs.
3. Try to break it: write at most two fixed lines or habits of your own as a scratch script in
   E:/FightCamp/wt_tmp/MMACRIT4/ (import the rules; do not edit the repo's files) - the line you think a player finds
   first (for example: always the same kick then step back; always shoot under a strike; hold top and do nothing risky).
   Report each line's win share over at least 120 bouts.
4. For each dead or weak part you find (cards nobody picks, a place nobody leaves by choice, a window that never opens):
   would the map's own fix work, what could it break, is there a simpler rule.

## Critic B (DESIGN, AS A PLAYER READS IT) -> ops/research/MMACRIT4_B.md
1. Read the map. Then READ THREE BOUTS exchange by exchange as a player would live them (to files, then read them):
   `node proto/twohands/core/fight4m_sim.mjs n=1 seed=41 ids=hands,blade log=hands,blade lines=0 > E:/FightCamp/wt_tmp/MMACRIT4/b_box_kick.txt 2>&1`,
   the same with `ids=blade,anvil log=blade,anvil` and with `ids=anvil,vine log=anvil,vine`.
   For each bout: the three decisions you would have thought about longest, and the three you would have clicked without
   thinking. Name the dead ones.
2. Look at today's fight screen as files (file tool only): `proto/twohands/fight4.html` and the newest shots in
   `ops/previews/` whose name starts with `s59` and holds `fight4` (if none, read the page's markup). Say how the three
   places (standing, clinch, ground) and a hold that tightens should LOOK on that screen so a player reads them at once.
3. Judge the whole: the decision each exchange in each place, what the answering man sees, whether a kicker, a wrestler
   and a submission man feel like three different men to play and to face, the first five minutes of a new player, the
   seconds and clicks a beat.

## Both: the page you write (at most 900 words)
1. BALANCE RISK 1-10 (10 = no solved line visible) and the line you would try to break it with.
2. DEPTH 1-10 - for kicks alone, for the clinch, for the ground and submissions, and for the whole. (No PLAY / fun score.)
3. Which options are missing in each place, which are useless, and what each changes.
4. THE CHANGES THAT TAKE IT TO 10/10 (owner S405): most important first, each specific enough to build, each naming the
   problem it solves.
5. Your 10/10 drawn (owner S411): ONE 1920x1080 HTML page of the fight screen ON THE GROUND with a hold being tightened,
   as you would make it, saved as `ops/research/mmacrit4/<A|B>_10.html`, rendered with
   `python tools/render_mockup.py ops/research/mmacrit4/<A|B>_10.html` (the PNG lands beside it; open it with your file
   tool and fix what is cut or unreadable). No text or markers on or beside the fighters: readouts in the panels.
6. Last line: `MMACRIT4-<A|B> DONE`. Commit your own files by pathspec (`git commit -m "<message>" -- <files>`) and push.
   Then stop.

## Feedback loops
None: a critic run changes no rule and no file outside its own pages.

## Contract
OWNS: ops/research/MMACRIT4_A.md, ops/research/MMACRIT4_B.md, ops/research/mmacrit4/ (each critic only its own letter)
RED_TEST: none (a critic page)
REGRESSION: node proto/twohands/core/fight4m_check.mjs stays bad=0 with the count it prints before you start (you edit no rules)
VISUAL: the rendered 10/10 picture, opened by the critic

## Rules
- The game is called Puncher's Chance. Plain words, no jargon the owner would not know.
- Do not edit the map, the rules, the bots or the page. Do not ask questions; decide and write why.
- Nothing opens on the monitors (no browser, no viewer). render_mockup.py renders headless.
- The other critic works in the same checkout at the same time: touch only your own files, commit by pathspec.

## VISUAL GATE
None for the rules; the 10/10 picture is opened by its critic before the last line is written.

## Prior research
The map itself and its revision; `docs/superpowers/specs/2026-12-01-fight4-open-exchange-design.md` (the boxing fight under it).

## What would a human do?
Hand the revised map and the rules test to two reviewers who never saw the first round's scores; one reads the code and tries
to break it, one lives three bouts as a player.

## Prefab check
None: a review of our own design.
