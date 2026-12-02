# FEINTANY1 - a fake on any punch of the combination (owner S596: "i think you should be able to select fake any punch")

Verdict: **OFF.** The rules are built and correct, but one bar fails: when the bots may fake any card, they still fake
the FIRST card 80-86% of the time (bar: no slot over 70%). Faking a later card is a choice they almost never take, so
offering it in the .exe would add a click that rarely pays. The .exe slot pick (step 3, Fight4Hand.gd) is not built.

## Why it fails, for the owner (plain words)
A fake works by fooling the read. When the FIRST punch is the fake, the other man answers a punch that never comes, and
every real punch after it lands on a man who guessed wrong. When the SECOND punch is the fake, he has already answered a
real first punch, and only one punch is left after the fake to cash in (a combination is three punches at most). Same
price, half the payoff, so the first card wins almost every time. Making the later fake bite harder does not change
this (tried: a bite of 30 and 50 instead of 15, slot 1 still 76-82%). The smallest change that would likely pass:
**let a fake not count against the three-punch limit** (jab, FAKE cross, hook, uppercut), so a fake in the middle still
has two real punches after it. That is a rule change of its own and needs its own probe; it is not measured here.

## What was built (all OFF, the game plays exactly as before)
- `proto/twohands/core/fight4_rules.mjs`: `TUNE.feintAny` (0). With 1, `plan.fi` = the index of the faked card
  (0 .. length-2; `plan.feint` stays the on/off flag, so the page, the .exe and the fixtures keep working - the brief
  said "plan.feint is the index", but index 0 would read as no feint). Cards before the fake are thrown as usual; the
  fake is shown and not thrown; the punches after it get the bite (`feintOpen` / `feintPen`); a Block of it opens
  his counter (`feintPunish`). A later fake is paid when it is shown; if the exchange ends before it (a trade lands,
  a hold), it costs nothing and the once-a-round comes back. Moves before the faked card come first.
  `TUNE.feintLatePen` (0): a later fake bites at -P (the probe above). What the defender sees is unchanged.
- `fight4_bots.mjs`: the leader's plans include a fake on every card but the last; the defender guesses where from the
  slots this man has faked before (`feintSlot`, habit counts `fs<i>`).
- `fight4_check.mjs`: 6 new checks (feintAny 0 only the first card; 1 any but the last; the card before the fake is
  thrown, the fake is not; a roll bites at the faked card; a later fake is paid when shown; a Block of a later fake
  opens his counter). `FIGHT4_CHECK ok=128 bad=0` (red before: plan.fi did not exist).
- `fight4_sim.mjs`: a `feints a bout` line (with `feintStats=1` or feintAny on): slot use, bite / held / punished, and
  how often the leader's punches land against each answer.
- `scripts/rules/fight4/F4Data.gd`: the two keys at 0 (TUNE parity). Fixtures re-dumped: each file differs from HEAD
  only by the two new TUNE keys (checked bout for bout). Not ported further - the switch is OFF.
- Bug found in the trial and fixed: a fake after an earlier hurt window in the same exchange stalled it (`cur.win` was
  still set). Sim output with the switch off is identical before and after (seeds 5 and 6, both bots).

## The round (4 seeds 30-33, 30 bouts a pairing a seed, both bots; logs in E:\FightCamp\wt_tmp\FEINTANY1)

| | feintAny 0, one-step bot | feintAny 1, one-step bot | feintAny 0, two-step bot | feintAny 1, two-step bot |
|---|---|---|---|---|
| styles Silk / Iron / Ghost (bar 45-55) | 49.2 / 46.5 / 54.5 | 54.5 / 45.5 / 50.2 | 45.8 / 50.8 / 53.8 | 48.2 / 48.0 / 53.8 |
| Silk v Iron / Silk v Ghost / Iron v Ghost | 53.0 / 45.2 / 45.5 | 57.5 / 51.0 / 48.5 | 47.8 / 43.2 / 49.0 | 53.5 / 43.2 / 49.2 |
| worst fixed line (bar under 60) | combo 6.8 | combo 9.0 | - | - |
| fixed lines | random 8.0, block 0, slip 1.8, back 0.8, trade 1.0, clinch 0.8, combo 6.8, body 0.2 | random 9.5, block 2.0, slip 2.2, back 1.5, trade 0.5, clinch 1.5, combo 9.0, body 0.2 | | |
| fakes a bout | 3.5 | 4.0 | 4.5 | 4.9 |
| fake slot 1 / 2 (bar: no slot over 70%) | 100 / 0 | **80 / 20** | 100 / 0 | **86 / 14** |
| inside 3-punch combinations, slot 1 / 2 (screen, 2 seeds) | | 76-77 / 23-24 | | 81-85 / 15-19 |
| fakes bitten / held / punished a bout | 1.4 / 1.9 / 0.7 | 1.5 / 2.0 / 0.8 | 1.8 / 2.6 / 1.2 | 1.9 / 2.6 / 1.3 |
| ending early | 33.8 | 36.0 | 36.8 | 39.5 |
| two-step beats one-step | 49.8 | 49.0 | | |
| one roll moves the win chance | 20.5 | 19.2 | | |

The feinter (habits, a man who fakes the first card every time he may, v the plain bot, seeds 30 / 31, 240 bouts each):
feintAny 0: 51 / 54; feintAny 1: 46 / 48. Faking every time is not a hole either way.

The defender is not guessing: how often the leader's punches land against each answer (feintAny 1, one-step bot):
Block high 23%, Block low 32%, Step back 26%, Roll 43%, Slip 44%, Trade 69%, Clinch 66%, none 50% - a spread of 46 points,
the same as with the switch off (23-69). The answer still matters.

| bar | result |
|---|---|
| styles within 45-55 | PASS (45.5-54.5 one-step, 48.0-53.8 two-step) |
| no fixed line over 60 | PASS (worst 9.0) |
| no feint slot over 70% of feints | **FAIL** (slot 1 80% / 86%) |
| the defender's answer is not a coin flip | PASS (land % 23-69 by answer) |

Regression: `fight4_check` ok 128 bad 0; `fight4_rules_match_test` failures 0 (33 bouts, 6203 lines);
`fight4_bot_match_test` failures 0 (37 bouts); `fight4_rules_edge_test` failures 0. `fight4_screen_test` not run:
scripts/ui untouched.

FEINTANY1 DONE
