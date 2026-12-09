# TASK RUNDESIGN3 - the career as a roguelike deckbuilder run: one design page per mechanism (S604)

Status: DONE (S604, collected; S610 marked it so the visual-gate check stops listing a finished brief)

Model: Opus 5.5, high effort.
Discipline: Puncher's Chance (design only). Seat: console worker (PC) - read `ops/research/WORKER_S566.md` first. Estimate: 3-4 hours.

## Why
The owner, on the board (6 Dec): Q-416 "i want to see proper design for each mechanism first"; Q-417 "yes also consider how can we
make it so each player options on how train him (train cards , check new star mangers system) the way he wants and the building up
feels like unique builds , and maybe can compete with other player builds".
The scope and Claude's decisions: `ops/research/RUNSCOPE_S604.md` - READ IT WHOLE FIRST. It names nine pages, their one-line designs,
what each page must carry and the proof each needs. Your job is to write those pages.

## Do
1. Read: RUNSCOPE_S604.md (whole), RUNDESIGN2_MAP.md (whole), docs/RUNDESIGN2_RESULT.md (sections 0, 3, 5), PROGRESSION_SCOPE_S597.md
   (sections 1-2), docs/ARTS_SCOPE_S601.md (sections 2(2), 2(4), 4, 5), docs/PROGRESS7_RESULT.md, RUNDESIGN1_JOHN_JOHN.md, and
   `ops/research/CRITIC_PACK.md` (sections 1-2) for the game as it is. Skim proto/twohands/core/fight4_rules.mjs for the card list,
   stats, answers and stamina (read only).
2. Spot-check John: open at least 6 of his links (the built-in browser pane or WebFetch), the ones whose numbers your pages use
   (New Star Manager skill cards, StS card rewards / removal price, Backpack Battles matching, Super Auto Pets matching, Punch Club 2
   decay, FM24 intensity). Mark each number on your pages [checked] / [John, unchecked] / [ours] / [design].
3. Write the nine pages `ops/research/RUN_<NAME>_S604.md` in RUNSCOPE's order (TRAINDRAFT, COACHES, SHARPEN, SCHOOLS, SIGNATURE,
   BELTS, WEEK, GHOSTS, GYM_META), each with every section RUNSCOPE lists (what he sees / chooses / how often / cost; numbers with
   sources; what it changes in the bout and how he can tell; the menus table; `## Feedback loops` with caps; the probe and its
   one-rep trial; what a human would do; risks). Plain words, no option letters, at most ~8 KB a page.
   Concrete content wanted: the actual card offers (names from the fight's card list; new moves the boxing deck lacks, e.g. the
   Stiff Jab / Check Hook / Body Cross named in READSTRIP2's port note), the two sharpen branches of every boxing card, the stat
   ceilings, the coach pools, the six schools' run start, the belt bosses with their habit, the trait list with paths.
4. Where a number can be estimated today WITHOUT trusting the base fight's balance (LOCK2 is fixing a 72% fixed plan), you may use
   ops/research/roadcrit2 (road2.mjs) for road-level numbers. Do NOT run card-level probes on the engine: write them as probes for
   after LOCK2's port. One job at a time, the watchdog (`ops\Tools\pc_watchdog.ps1 -Once`) before each.
5. One page that ties them: `ops/research/RUN_OVERVIEW_S604.md` - one run walked from signing to the Title in ~30 lines as the
   player lives it (each stop: what he sees, what he picks, what changed in the next bout), then the screen list (run map, draft,
   coach, sharpen, school pick, belt night, profile showing the build, ghost card) with what each shows.
6. The critic brief for two FRESH critics at the end of the overview (game only: CRITIC_PACK + CRITIC_ACCESS, then the pages; never
   RUNSCOPE's reasons or any score): scores DEPTH and BALANCE only (no fun score before play, owner S596), each with the list of
   changes to reach 10/10 and a drawn 10/10 draft screen (1920x1080 HTML, tools/render_mockup.py) (S405, S411). Bar: 7+ DEPTH.
7. `docs/RUNDESIGN3_RESULT.md`: what you wrote, John's links checked (which held, which did not), open taste questions for the owner
   (at most 3, one line each with the choices), and the line `RUNDESIGN3 DONE`.
8. Commit on branch `rundesign3` (`git add -- <your files>`), push. Do not merge to main.

## Feedback loops
Design-level loops the pages must cap (each page names its own; these are the run's big ones):
- Win -> better pick (belt pool) -> stronger -> win: cap = the opponent rung rises with wins (THE ROAD), and a pick never adds hit %
  over the card's own edge (PROGRESS bar).
- Gym meta -> easier runs -> more meta: cap = coach tiers widen choice (more kinds), not power; run 10 Title rate <= run 1 + 10.
- Ghost of a strong build -> harder dates -> fewer wins -> weaker ghosts: self-limiting; cap = ghosts matched at or under his rank.
- Remove cards -> thin deck -> same best deck every run: cap = rising removal price + the school's starting card cannot be removed.
One-rep trial: walk ONE run by hand on paper (the overview, step 5) before any sim number is quoted.

## Not allowed
No code in proto/, scripts/, tests/, tools/. No board questions (Claude asks). Nothing opens on his monitors: images with the file
tool only. Never the real-time mix (parked). Never a paid item that reaches a fight.

## Contract
- OWNS: ops/research/RUN_TRAINDRAFT_S604.md, ops/research/RUN_COACHES_S604.md, ops/research/RUN_SHARPEN_S604.md,
  ops/research/RUN_SCHOOLS_S604.md, ops/research/RUN_SIGNATURE_S604.md, ops/research/RUN_BELTS_S604.md,
  ops/research/RUN_WEEK_S604.md, ops/research/RUN_GHOSTS_S604.md, ops/research/RUN_GYM_META_S604.md,
  ops/research/RUN_OVERVIEW_S604.md, docs/RUNDESIGN3_RESULT.md
- RED_TEST: - (design only: the pages do not exist on main)
- REGRESSION: none (no game code)
- VISUAL: none in this task (mock-ups follow the critics)

## Prior research
RUNSCOPE_S604 (the scope), RUNDESIGN1/2 + ROADCRIT1 (THE ROAD), PROGRESSION_SCOPE_S597, DESIGN_PROGRESSION1, ARTS_SCOPE_S601,
PROGRESS2-7 results, LOCK1A, RUNDESIGN1_JOHN_JOHN. Run `python ops/Tools/prior_research.py <words>` for anything else you touch.

## What would a human do?
A designer would write the draft screen first (what three cards does he see after his first bout, and why would he hesitate), then
the coaches that feed it, then the shape of the run around it - and check two builds really differ before adding traits or ghosts.

## Prefab check
None to build (design). The reference games are named in John's answer; read their wikis for mechanics only, copy nothing.
