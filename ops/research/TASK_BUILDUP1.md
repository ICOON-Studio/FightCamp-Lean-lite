# TASK BUILDUP1 - the fighter and deck build-up, per our plan (S581)

## READ THE MAP FIRST (owner S581: "tell agents to read from it so they have 100% understanding of current plan")
The plan as it stands is the frame "Puncher's Chance: THE PLAN NOW" on our map page: `curl -s http://127.0.0.1:8787/api/map` (JSON; frame id `pcplan`, row "Puncher's Chance"; the page itself: http://127.0.0.1:8787/map). Read it before anything else; where this brief and the map disagree, the map wins.

Owner, S581: "also you can assign agents to build the fighter and deck build-up according to our plan ?". Discipline:
boxing. Model: the seat's own.

## The plan (read first)
`docs/superpowers/specs/2026-11-28-punchers-chance-steam-design.md` sections 6.1-6.4 + the Feedback loops table: a
CAREER (amateur to title), OFFER -> CAMP -> WEIGH-IN -> FIGHT -> AFTER; camp = two picks of three (Sharpen / Scout / Heal);
a CORNER between rounds; injuries are cards; UPGRADES CHANGE WHAT A CARD DOES, NOT ITS NUMBERS (each card at most twice);
twelve move slots, ten brought to a fight. Since that page was written THE FIGHT BECAME THE GRID (proto/twohands/grid_rules.mjs:
action points with the owner's ramp 2-3-4-5, cards per style deck in DISCIPLINES, attributes per fighter in POOL). The
owner's S581 notes add: a Corner action between rounds (Drill: add a card / Cut Habit: remove a basic card / Recover),
Fatigue junk cards from heavy punches, a better boxer = a better deck and corner, camp deckbuilding between fights.

## Build (greybox, pure JS, no page yet)
In a NEW folder `proto/twohands/buildup/` only (own it; never edit grid_*.mjs or anything else):
1. `career.mjs` - a fighter record: attributes, deck (move slots, chosen ten), injuries, upgrades, rank, money; the loop
   functions offer() / camp(picks) / weighIn() / after(result).
2. `upgrades.mjs` - 8-12 card upgrades that CHANGE what a grid card does (new reach, a side effect, a cheaper follow-up),
   each applied to a COPY of the grid CARDS so the fight engine plays them (grid_rules.mjs reads CARDS by id: build the
   fighter's own card table and pass it, or a wrapper - explain your choice).
3. `corner.mjs` - the between-rounds Corner (Drill / Cut Habit / Recover) on the grid fight.
4. `tools/career_sim.mjs` - a career of 15 fights on the bots (grid_bots fairAction, n careers, seeded): win rate per
   fight number, money, injuries, deck size; it must show NO RUNAWAY (the career loop's cap: opponents rise with the tier)
   and no death spiral (injury loop cap). Print each loop's numbers.
## Feedback loops (required)
Name each loop your build creates (career wins -> upgrades -> wins; injury -> losses -> injury; corner reads ...), its cap,
and run a one-rep trial (one career, printed fight by fight) before the full sim.
## Report
`ops/research/gridideas1/BUILDUP1_<SEAT>.md`: what you built, the sim numbers, each loop + cap, what is left, and the 3
changes that would take the build-up to 8/10 depth and 8/10 fun. jobs/CPU: one node process at a time. Never git commit.
