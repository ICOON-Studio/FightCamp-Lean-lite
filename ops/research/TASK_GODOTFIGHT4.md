# GODOTFIGHT4 - the gym's booked bouts are FOUGHT in the card fight: fight night opens the Fight4 screen with your boxer (S596)

Kind: build (career fight night -> the Fight4 screen and back; a pure adapter + its test; the golden path walks it).
Model: claude-opus-5-5. Discipline: boxing (Puncher's Chance, the fight4 rules).
Read first: ops/research/WORKER_S566.md (commits, watchdog, no questions), this brief, ops/research/GDSCRIPT_TRAPS.md,
docs/GODOTFIGHT1B_RESULT.md, docs/GODOTFIGHT2_RESULT.md, docs/GODOTFIGHT3_RESULT.md (what the Fight4 screen is today).

## Why (the owner's call, 2 Dec, board Q-S294-370)
Asked "Should your gym's booked bouts be fought with the new card fight, you picking the cards?" he answered
**"Yes, I play them"** (over "Only title bouts" and "No, keep auto"). Today fight night is the old BoutNight modal (the
corner's calls, rounds settled by Exchanges); the card fight lives only at TITLE > NEW FIGHT against a house boxer. From now on
EVERY booked bout of the career (amateur, club show, pro, championship) is played by him in the Fight4 screen, with HIS boxer
and the booked opponent, and the result flows into the career exactly as a fight-night result does today.

## Prior research
- Career fight night: `scripts/ui/Main.gd` on_go -> `act("fightnight")`; `scripts/ui/BoutActs.gd` "fightnight" (line ~280)
  opens `Bouts.fight_modal(f)`; `scripts/state/BoutNight.gd` (fight_modal, rounds_of, fight_step, outcome_of, stopped,
  _finish -> `scripts/state/BoutFinish.gd` run(c, f, m)); "afterfight" -> `Bouts.after_fight`. BoutFinish reads `m` keys
  (rounds, outcome, cards, judges, ...) - read BoutFinish whole: it is the ONE place money, ladder points, rank, members,
  reputation, news and coach notes are written. Do not re-implement any of it.
- The Fight4 screen: `scenes/fight4/Fight4.tscn`, `scripts/ui/fight4/Fight4Screen.gd` (490 lines - split before you add),
  rules `scripts/rules/fight4/` (F4Data fighters: styles, pools, stamina; F4Core.startX; the bot on a Thread).
- The career's fighter: `f["stats"]`, `f["div"]`, the opponent `f["bout"]["opp"]` (a rival dict with its own stats), rounds
  from `BoutNight.rounds_of(f)`, the tank / peak-camp numbers BoutNight._peak puts on the bout.
- Owner rules: a decision screen is a scene, a click shows what changed (S544/S545: after the bout he lands where the change
  lives - the result page shows was -> now, NEW, one pulsing next action; no pop-up over it); nothing on or near the
  fighters; every value a word and a number; no card cut by the bottom of 1080 (and his 1920x945 window).

## What would a human do?
Keep the career's bookkeeping exactly as it is and swap only the part that decides the rounds: build the Fight4 bout from
the career's two boxers, let him play it, then turn the Fight4 log into the round records BoutFinish already understands.

## Prefab check
Our own screen, rules and career code. Nothing to buy or download.

## Do
1. `scripts/rules/fight4/F4Career.gd` (pure, new): `fighter_of(stats, name, side)` -> a Fight4 fighter (style from the
   boxer's profile / stats, head and body pools, stamina, the numbers F4Data needs) and `rounds_of(f4_log, n_rounds)` ->
   the `m["rounds"]` array BoutFinish reads (per round: who won it on the judges, landed counts mine / theirs, knockdowns
   "down", the stop) plus `outcome` and the stop word in the forms `BoutNight.outcome_of` / `stopped` produce. Map from what
   the career HAS; decide the scale (career stats 0-100 -> Fight4 numbers) so a stronger boxer is visibly stronger in the
   card numbers but the cards still decide; write the table of the mapping into the result. Tank / peak-camp numbers apply.
   Test `tests/fight4_career_test.gd`: a better boxer has better numbers; a played log turns into rounds that
   `BoutNight.outcome_of` reads to the same winner as Fight4's own end; a KO / a decision / a draw each map right.
2. Fight night: "fightnight" opens the Fight4 screen in CAREER mode (his boxer v the booked opponent, the bout's rounds,
   names and corners from the career; no FIGHT AGAIN; the end button is CONTINUE). On CONTINUE: build `m` with
   F4Career.rounds_of, run the existing finish path (BoutFinish via `Bouts`/BoutNight), then "afterfight", and land him on
   the page where the change lives (the boxer's profile / the result page today's flow lands on) - was -> now, NEW.
   Quitting mid-bout is not allowed (no BACK in career mode); a closed game mid-bout replays the night on load.
3. The old BoutNight modal stays for PlanTest (its "Test it" 20 bouts) and for any caller that plays bouts without the
   player (`play_out`). Only the player's own fight night changes. Say in the result which callers still use the old path.
4. TITLE > NEW FIGHT stays as it is (the house bout).
5. Tests: `tests/fight4_career_test.gd` (new, pure); `tests/golden_path_test.gd` walks a booked bout THROUGH the Fight4
   career route (beat_s 0, the bot plays both corners or a scripted pick) and reads the result in the career (record, money,
   ladder points moved); `tests/fight4_screen_test.gd` still green. Run only these + `fight4_rules_match_test`.
6. Stills on the hidden desktop: (n) fight night in career mode (his boxer's name and numbers), (o) the page he lands on
   after CONTINUE. `python ops/Tools/godot_slot.py run --who GODOTFIGHT4 -- python tools/hidden_desktop.py run --timeout=240
   --log=<file> <godot.exe> --path . --windowed --resolution 1920x1080 --audio-driver Dummy --script res://tools/<your still
   tool>.gd -- E:/FightCamp/tmp/fight4_stills5`. OPEN EVERY PNG; fix what is wrong; copy to ops/previews/s596_fight4d/.
   BOUNDS clean at 1920x1080 and 1920x945.

## Feedback loops
- STRONGER BOXER -> BETTER CARD NUMBERS -> MORE WINS -> MORE MONEY / RANK -> BETTER TRAINING -> STRONGER BOXER. This loop
  existed before (the old fight read the same stats); the new link is the mapping. Cap: the mapping's slope - a 20-point
  stat gap must not make the weaker man's best card worse than ~15 hit points (the cards decide, the stats lean). Report
  the slope and a one-rep trial: 10 bouts bot-v-bot career-mapped at equal stats and at a 20-point gap (wins each way).
- THE PLAYER'S SKILL: he now decides bouts himself, so a good player wins more than the old auto corner did. That is the
  point (his call). No cap; report the bot-v-bot baseline so the next session can compare with his record.

## Not allowed
- No edit to scripts/rules/fight4/F4Core.gd / F4Rules.gd / F4Bot*.gd / F4Data.gd (the rules match the page 0-diff; add
  new files only), proto/twohands/*, BoutFinish's bookkeeping (call it, do not change it), assets/. No export (the main
  session exports). No questions.

## Contract
- OWNS: scripts/rules/fight4/F4Career.gd (new), scripts/ui/fight4/ (edits + new files), scripts/ui/BoutActs.gd (the
  fightnight / afterfight branches), scripts/state/BoutNight.gd (a thin entry for the Fight4 route only), tests/fight4_career_test.gd
  (new), tests/golden_path_test.gd (the fight-night leg), tests/fight4_screen_test.gd, a still tool under tools/,
  ops/previews/s596_fight4d/, docs/GODOTFIGHT4_RESULT.md
- RED_TEST: tests/fight4_career_test.gd -> FIGHT4_CAREER failures=0 (red today: no F4Career)
- REGRESSION: tests/golden_path_test.gd -> its pass line; tests/fight4_screen_test.gd -> failures=0, RUNS missing=0;
  tests/fight4_rules_match_test.gd -> failures=0
- Files under 500 lines (Fight4Screen.gd is 490: split first).
- VISUAL: the stills in ops/previews/s596_fight4d/, opened by the worker, then by the main session

## Running Godot (nothing may open on his monitors)
Every Godot run through `python ops/Tools/godot_slot.py run --who GODOTFIGHT4 -- <command>`; headless with
`--headless --audio-driver Dummy`; windowed only via tools/hidden_desktop.py. Never the `_console.exe`, never an image viewer.

## End
docs/GODOTFIGHT4_RESULT.md: files with line counts, the mapping table, the pass lines, the feedback-loop trial, the stills'
paths, what you fixed after looking, which callers still use the old fight night. Last line `GODOTFIGHT4 DONE`. Commit your
paths by pathspec, push, stop.
