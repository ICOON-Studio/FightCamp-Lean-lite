# IRONREAD1 - result (S600, 5 Dec 2026)

Branch: ironread1 (off origin/main 9d81ac2be), NOT merged. Worktree E:/FightCamp/wt/kickfight2.

## What was done
- One-rep trial first: their cooldown rule alone (study section 0). Ironbound has no card cooldown; weapons are usable once a turn,
  trinkets have charges, a few items fill a readiness meter; every way to use one again is PAID (a card or action points) and
  guarded once a turn. Verdict: it backs our C's Force It (pay to use a resting card), not a free jab cut. Nothing in it argues for
  a shorter cooldown (he said that was not his ask).
- Read game.lua (turn, effects, crit, damage, draw, end), the Berserker's card table and script whole, the other four classes'
  card tables, the item table (635 items, trigger census), perks and ai.lua's scoring and planner.
- ops/research/IRONREAD1_IRONBOUND_SYNERGIES.md: the loop in a table; the synergy machinery (14 levers, each with rule,
  numbers, cap, feed count, how it is shown); the Berserker end to end with the three engines and the payoff turn's arithmetic
  (32 damage from 5 cards in the right order, about 25 in the wrong one); the bot's score table and what it does not score; A-H
  against their cousins; three new boxing ideas (I What the clean shot does, II Hurt and dangerous, III One big shot or volume),
  each with a feedback loop, cap and probe plan.
- ops/research/CARDREF1_REFERENCE_GAMES.md section 5: "not read" replaced by a summary and the link.
- docs/synergy1/ironbound.html + .png: the half-page, rendered with tools/render_mockup.py (watchdog GREEN first), opened with
  the file tool: nothing cut at 1920x1080.

## Findings in four lines
- SYNERGY1M section 3 said Ironbound has "nothing for the fight": wrong. It is the deepest synergy layer of the five references -
  cards load a few repeatable equipment actions, and the crit is the hub (180 of 635 item texts hang on it).
- Their caps are the lesson: the same kind of buff replaces, never stacks; every bend is paid; everything expires.
- Their bot has our bot's blind spot (no price for a set-up across turns; damage carried over is worth a tenth; crits not
  simulated). Our house bot must price A's sure crit and a resting card before A or C can be measured.
- No shortlist verdict changes; A, B, D get a cap or a rule each; E, F, H get one probe arm each; I-III are new LATER candidates.

## Not done / limits
- CARDREF1 line 21 (the reference table) and line 339 (honest limits) still say Ironbound is "not read": they are outside this
  task's owned files (section 5 only). Section 5 says the table line is out of date; the next session that owns CARDREF1 fixes them.
- The other packs (base, client: screens, art) were not opened - not needed.
- Counts marked "about" in the study (cards / items per lever) are from text searches, not a full table count.

## Proof
- git status before the commit shows only the four owned files + this one.
- No file from E:/FightCamp/wt_tmp/ironbound_read is in the repo; the diff was searched for their code markers and long quoted
  descriptions (none). Card names appear only where a comparison needs one.

IRONREAD1 DONE
