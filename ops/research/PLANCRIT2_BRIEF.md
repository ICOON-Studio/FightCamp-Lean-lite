# PLANCRIT2 - brief update (S596, PLANWATCH5): the critics judge rounds 3, 4 and 5 together

This page updates `ops/research/TASK_PLANCRIT2.md`. Where they disagree, this page wins. Everything in that task not changed here
stands (fresh critics, critic A code-checked, critic B design and play, the 800-word page, the list to 10/10, the drawn 10/10,
commits by pathspec, nothing on the monitors, no questions).

## What changed since the task was written
The plan world was re-measured three more times. The critics now judge the design as it stands after all three, together:
- **Round 3** (`PLANWATCH1_MAP.md` "Round 3"): the plan carries a young fighter (the habit weighs more the greener he is: tilt = 0.2 +
  (0.9 - skill)); the corner works the bout with one attack and one defence coach card a round from a deck of 8; free distance calls
  proposed for removal.
- **Round 4** ("Round 4"): a 15-bout career where every AI corner scouts the player's last 3 bouts and writes the plan of its camp that
  beats what it read.
- **Round 5** ("Round 5", added by PLANWATCH5): **the habit is a bet**. A range's defence is a drilled reflex committed before the
  punch comes (Block low, Block high, Slip, Roll, Step back, Fire back, Tie him up); "block where it goes" and "slip straights, roll
  hooks" are gone from the plan, because they read the punch and were right against every plan. A scouting camp **prepares an answer**
  to the plan it read (its plan with the ranges' habits and leads set against that one plan). So an answer is strong against the plan
  it read and weak against the others, and reading the other camp becomes the player's decision before a bout.

- **Round 6** (`PLANWATCH1_MAP.md` "R5.7" and "R5.8", added by PLANWATCH6): the experience tilt measured under round 5. The line stays
  round 3's (0.6 at skill 0.5, 0.35 at 0.75, 0.2 at 0.9), now pinned in `ROUND5`: a heavier habit for a novice does not make his plan
  worth more (the habit is a bet), a lighter one for a veteran makes it worth more. The scouting screen shows both camps' last 3 plans.
  Judge the tilt as it stands (part of "the experience tilt" below), and say what would make the plan matter more to a novice.

## Read (in this order)
1. `ops/research/CRITIC_PACK.md` (the top block) and `ops/research/CRITIC_ACCESS.md`.
2. `ops/research/PLANWATCH1_MAP.md` WHOLE. Rounds 3, 4 and 5 (with R5.7-R5.8) are the version you judge; where they and the sections above disagree,
   the later round wins.
3. The greybox: `proto/twohands/core/plan4_rules.mjs` (`ROUND2` .. `ROUND5`, `betDef`, `answerPlan`, `scoutPick`, `careerRun`),
   `plan4_sim.mjs` (modes `ctable`, `atable`, `spec`, `career`, `ctrial`), `plan4_check.mjs`.
4. Still NOT to open: the author's result pages (`docs/PLANWATCH*_RESULT.md`, PLANWATCH6 included), the run folders (`ops/research/s59*_plan*/`), any
   `*CRIT*` page, NEXT_SESSION_PROMPT.md, the digests.

## Scores: BALANCE and DEPTH only
Owner S596: "first you make them then you play them and then you rate the fun". The plan world is not built and nobody has played
it: **no PLAY (fun) score, no fun words in the page**. Score:
1. **BALANCE RISK 1-10** (10 = no solved plan visible): is there one plan, one habit or one answer that wins everywhere? Are the three
   styles (Silk out-fighter, Iron pressure, Ghost counter) on an equal footing over a career?
2. **DEPTH 1-10** for each part and the whole: the plan (leads + the habit bets per range), the experience tilt, the coach's cards,
   scouting and the prepared answer, the career. The question under each: does it give the player a decision he thinks about and
   returns to, or is there one answer he finds once?
The owner's bar for a mechanic to stay is 7+ on DEPTH for now (S596 "maket it 7 then and we revise").

## Critic A (code-checked) - added runs
Besides the task's runs (on your own seeds, never the author's): `mode=spec` and `mode=career` on a world you build yourself at
skill 0.5 (`ops/research/s596_plan5/run5.sh` and `runans.sh` show the steps; your folder E:/FightCamp/wt_tmp/PLANCRIT2/, a small
world is fine: fewer climb iterations, one table pair). Say whether the prepared answer is a bet in your numbers (strong against the plan
it read, weak against the others), and try to break it: one plan, or one habit row, that no prepared answer catches.

## Critic B (design and play) - added questions
- Before a bout the player sees the other camp's last plans and guesses the answer they prepared against him. Is that a decision he
  can reason about from what a screen would show (their last 3 plans, his own last 3), or a guess? What must the scouting screen show?
- The habit per range is now a bet (Block low v Block high, Slip v Roll). Does that read as boxing to someone who knows boxing?

## Feedback loops
None: a critic run changes no rule and no file outside its own pages.
