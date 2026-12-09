# TASK CAREERMAP1 - the career mode and the paths to the fights: a design map (S611, free seat: Antigravity)

Kind: design (a document + one HTML picture; no code, no measurement). Model: whatever the seat runs. Discipline: game design
(roguelite maps, sports careers), plain words.

## Why (the owner, S611, word for word)
"also we cna work other things in parallel like how the world will look , the paths to the fights , the career mode , you can
outsource these to free agents ?" His earlier picks (board, S609): the fighter's build CARRIES OVER (a career, not fresh each run);
no weigh-in. Scope rule (CLAUDE.md "How we work" 4): after the fight, a SMALL living world - one national ladder with a mandatory
challenger and an eliminator, rivals who age and move, judges with taste; not breadth (no four world bodies, no 17 divisions).

## Read first (whole)
- docs/NWBUILD1_COMPARE.md sections 2, 3, 5, 6: the agreed backbone - 4 venues (Local hall, Regional show, National tournament,
  Overseas card), 12 stops, 8 bouts; stops Bout, Tough, Gym, Coach, Sparring, Rest, Grading, Champion; wear carries with a 75%
  floor; respec rules; opponents at the same budget for the stop.
- ops/research/CRITIC_PACK.md (the whole game as it is now), docs/ARTS_SCOPE_S601.md (arts, belts as gates).
- proto/mmaduel/engine/run/run_rules.json (today's Gauntlet: 8 bouts, the purse) - the career grows out of it.

## Do
Write `docs/CAREERMAP1_DESIGN.md` (at most 300 lines):
1. THE CAREER in one page: what one run is (a Gauntlet-like road to a belt), what carries from run to run (the build, record,
   ranking, rivals, injuries / age), how a career ends (age, losses, retirement choice), the national ladder (mandatory challenger,
   eliminator) and how a run's result moves you on it.
2. THE PATHS TO A FIGHT: the map of one run - branching routes through the 4 venues, the stops on each, what each stop gives and
   costs, how the player SEES the choice (risk / reward shown before he picks), why two routes play differently. A table of every
   stop kind: what happens, what it costs, what it gives, how often it appears.
3. RIVALS AND THE WORLD MOVING: a handful of named rivals (fictional) who climb, fall, age and call you out; what the player sees
   change between runs.
4. EVERY MENU IT NEEDS: a table - screen, what it shows, which choice it holds, what that choice changes (owner S425: every new
   mechanic wired and shown on the right menus).
5. FEEDBACK LOOPS: what feeds what (wins -> ranking -> harder stops -> ...), the cap on each loop.
6. What to measure first on our bot instrument before anything is built (3-5 checks with a number each).
Draw `docs/careermap1/map.html` - one 1920x1080 page of the run map (venues, branching stops, icons as simple shapes, no glow,
plain words) and render it: `python tools/render_mockup.py docs/careermap1/map.html` (writes map.png beside it).

## Rules
Fighters and rivals fictional; organisations and tournaments may be real. No fun score (owner S596: fun is rated after play) -
end the document with your DEPTH score 1-10 and the concrete list of changes that would take it to 10/10 (owner S405).
Plain words, no jargon. Do not edit any file outside docs/CAREERMAP1_DESIGN.md and docs/careermap1/. Do not run git push, do not
merge; commit your two files on the branch you are on with `git add -- <the files>` then `git commit`. Nothing opens on the
owner's screens.

## Feedback loops
Design only: the document's own section 5 names them with a cap each; no probe is run here.

## Contract
- OWNS: docs/CAREERMAP1_DESIGN.md, docs/careermap1/
- RED_TEST: none (design document)
- REGRESSION: none (no code)
- VISUAL: docs/careermap1/map.png (Claude opens it)

## Prior research
docs/NWBUILD1_COMPARE.md, the five NWBUILD1 designs (ops/research/NWBUILD1_*.md: their map and career sections), CLAUDE.md
scope lines S425 / S428, ops/research/SCOPE_FOUR_FIGHTERS_S428.md (ranks earned per fight, the regional ladder).

## What would a human do?
A design lead sketches the career loop and one run's map on a whiteboard, lists every stop with what it costs and gives, checks
the loops have caps, and names the first numbers to test before any screen is built.
