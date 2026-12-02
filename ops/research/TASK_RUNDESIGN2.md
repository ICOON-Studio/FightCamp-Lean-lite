# TASK RUNDESIGN2 - the road between bouts, revised by its two critics (S593)

Kind: design (revise the map, measure it with the critics' own road sim; no game code). Model: claude-opus-5-5.
Discipline: Puncher's Chance. Seat: console worker (PC) - read `ops/research/WORKER_S566.md` first. Estimate: 2-3 hours.

## Why
RUNDESIGN1 (`ops/research/RUNDESIGN1_MAP.md`, `docs/RUNDESIGN1_RESULT.md`) was scored by two fresh critics, both under
the owner's bar of 8 depth / 8 play (S534):
- critic A (`ops/research/ROADCRIT1_A.md`, code-checked): balance risk 3; week 4 / 5, road 5 / 5. Always the DANGEROUS
  man 24% belts, always the TUNE-UP 19%, random 6.5%; REST when hurt is always right (hurt after ~6 bouts in 10); choice
  premium +5.5 against the map's own +10 bar. Its road sim: `ops/research/roadcrit1/A_road.mjs` (read its header).
- critic B (`ops/research/ROADCRIT1_B.md`): balance risk 4; week 5 / 6, road 6 / 7, and its nine changes.
Both lists end with what takes it to 10/10. This task applies them.

## Do
1. READ both critics whole, the map, the result page, `ops/research/CRITIC_PACK.md`, and A's sim. Re-run A's sim on the
   map AS IT IS and quote its table (it must reproduce: dangerous 24%, tune-up 19%, random 6.5%).
2. REVISE the map into `ops/research/RUNDESIGN2_MAP.md` (keep RUNDESIGN1_MAP.md as it is). At least, from the lists:
   - THE HURT FADES: set once, each bout that is not a stoppage loss lifts it; REST is not always right;
   - DANGEROUS NEVER SKIPS A BOUT (it pays a belt-night pick); TUNE-UP gives no rung step (it heals and shows a habit);
   - TWO DAYS A WEEK, four cards dealt (LEARN / TAPE / SPAR / REST, REST takes both days);
   - HIS CAMP REACTS: the next man drills an answer to your best punch and shows it; LEARN cards say what they beat;
   - NUMBERS ON THE CARDS ("next bout 40% -> 46%") from a measured table per style and rung;
   - Iron gets his own offers (no dead week for a third of the styles); the first bout before the first week;
   - the rest of B's nine where they do not contradict A; say which you dropped and why.
3. MEASURE with A's sim (extend it in `ops/research/roadcrit2/` - copy, never edit A's file): every fixed strategy
   (always dangerous, always tune-up, always rest, always learn, rest-when-hurt, random) and the "even player" belt rate.
   BAR: no fixed strategy more than 4 belts over random; rest-when-hurt within +-4 of learn-when-hurt; choice premium
   +10 or more over random; an even player reaches the belt in 30-40% of roads.
4. MOCK-UP of the revised week screen, 1920x1080 via `tools/render_mockup.py`, under `ops/previews/s593_rundesign2/`:
   a scene with the choices as cards (a painting placeholder, a name, at most four plain facts, its own button, details
   in a tooltip), icons and numbers instead of sentences (owner S593: "deckbuilding games have a tone of effects the do
   not use the text like that"); nothing cut by the bottom of 1080.
5. RESULT `docs/RUNDESIGN2_RESULT.md`: the sim tables before / after, each critic item and what it became, the brief
   for two FRESH critics (game only, never our proposal or an earlier score). Last line `RUNDESIGN2 DONE` or
   `RUNDESIGN2 BLOCKED: <why>`.

## Feedback loops
- WINNING FEEDS WINNING (a win gives a pick that wins the next): the brake is the next man's camp reacting to your best
  punch; cap - one reaction per bout, sized by the sim.
- LOSING FEEDS LOSING (carried hurt): the floor is the fading hurt and REST; cap - the hurt never stacks past one level.
- REST LOOP: hurt -> rest -> no learning -> weaker -> hurt. Report the share of weeks spent resting by strategy; if it
  is over 40% for the even player, the hurt is too big.
- One-rep trial: walk ONE road by hand (three bouts, two weeks) with sim numbers before any table.

## Not allowed
- No game code, no change to `proto/twohands/core/*`, no page. Nothing opens on the owner's monitors.
- Do not edit RUNDESIGN1_MAP.md, ROADCRIT1_*.md or A's sim; do not score your own design.
- Commit only your paths (`git commit -m "<message>" -- <paths>`), never `git add -A`.

## Contract
- OWNS: ops/research/RUNDESIGN2_MAP.md, docs/RUNDESIGN2_RESULT.md, ops/research/roadcrit2/, ops/previews/s593_rundesign2/
- RED_TEST: - (design: A's sim reads dangerous 24% / premium +5.5 on the current map)
- REGRESSION: none (no game code)
- VISUAL: the mock-up, opened by the worker and again by the launching session

## VISUAL GATE
A picture of the moment with choice cards, icons and numbers, no key / value rows, nothing cut by the bottom of 1080.
The owner judges it.

## Prior research
`ops/research/ROADCRIT1_A.md`, `ROADCRIT1_B.md`, `RUNDESIGN1_MAP.md`, `docs/RUNDESIGN1_RESULT.md`, `GENRE1_*`,
`PCSTEAM1_*`. Verdicts followed: S534 (8 / 8 from critics before a build), S544-S546 (decision screens are scenes),
S593 (effects and icons, not sentences).

## What would a human do?
Take the two reviews, fix the solved strategies first (they decide whether there is a game), re-measure, and only then
polish the screen. A choice that has one right answer is cut or rebalanced, never decorated.

## Prefab check
Our own map, critics and sim. Nothing to buy or download.
