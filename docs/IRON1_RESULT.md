# IRON1 - the pressure fighter (Iron) 43 -> 51, then the gentle body drain (S596, 3 Dec)

Brief: ops/research/TASK_IRON1.md. Scratch: `E:/FightCamp/wt_tmp/IRON1` (`core` = main's fight4 core + the probe switches,
logs `d_* x_* a_* f_*` = the Iron diagnostic, `s_*` = fight4_sim). Diagnostic tool: `ops/research/iron1/iron_diag.mjs`
(Iron v each opponent, both corners, paired dice; `arm=` lays a habit on one corner only, `ironLevel= oppLevel=` mixes bots).

## Verdict
- **The lever: BODY WORK, `pBodyCrit 30`, ON in both homes.** The pressure fighter's body punches crit +30 (his Body Jab 5 -> 35,
  his Body Hook 15 -> 45; a body crit of his already takes 3 stamina). Iron **43.3 -> 50.8** on the one-step bot, **46.5 -> 50.3** on
  the two-step bot; every bar holds on both bots.
- **It is a rule, not a bot weakness** (section 1). No bot change was kept.
- **The gentle body drain (`bdAll:1,bdPress:2`) stays OFF**: on top of body work it passes everything but one bar - the random
  line wins 12.0% on the one-step bot (bar under 10).

## For the owner (plain words)
Iron, the pressure fighter, was losing too often (43 bouts in 100). I looked at why before changing anything. It is not that the
computer plays him badly: playing him with the deeper "two-step" thinking helps him exactly as much as it helps the other two.
His problem is his tank. He has the least stamina, he is tired in a third of the exchanges he starts, and his main
weapon (body shots that take the other man's breath) only worked on a critical hit, which was rare. So his body punches now
crit much more often (his body jab about one in three, his body hook nearly half). That is real pressure-fighter boxing:
he walks in and digs to the body, and each crit takes 3 of the other man's stamina. He now wins about half his bouts against
either computer opponent, and bouts still end early as often as before.
Your idea - every fighter's body crit taking some stamina - is still OFF. With Iron fixed it is very close: it passes every
measure but one (a player who clicks at random would win 12 bouts in 100 against the computer; our limit is 10). Draining
stamina makes bouts swingier, which helps a random player. It is one line to switch on: `bdAll:1,bdPress:2`.

## 1. Why (before any number)
Diagnostic (`iron_diag.mjs`, seeds 30-33, 30 bouts a pairing a corner, 480 Iron bouts a row; +-2.3):

| Iron's corner v his opponents' corner | Iron wins | v Silk / v Ghost |
|---|---|---|
| one-step v one-step (today) | 42.1 | 36.3 / 47.9 |
| two-step v one-step | 45.6 | 40.4 / 50.8 |
| one-step v two-step | 40.3 | 36.9 / 43.8 |
| two-step v two-step | 52.5 | 49.6 / 55.4 |
| control: Silk two-step v one-step (Silk one-step baseline about 53) | 56.5 | |
| control: Ghost two-step v one-step (Ghost about 54) | 59.0 | |

- **Not an Iron-specific bot weakness.** The deeper bot lifts Iron +3.5, the same as Silk (+3.5) and Ghost (+5). He is behind at
  both levels (about -7 v the field); the one-step and two-step style rows (43.3 / 46.5) differ by about the bots' own gap plus noise.
- **What kills his exchanges: stamina.** He starts 31% of his leads tired (3 or less: -15 to hit), ends bouts with 3.0 stamina
  (opponents 4.6), throws 23-24 punches a bout and lands 10 (Silk / Ghost 33 / 16-17), and loses on the cards: 47% of his bouts
  are judges' losses, his points 23 v 35. Blocked out (3.6 of 16.4 thrown), slipped (2.4) and short (0.4) are not the story.
- **Habits on the same dice (one-step):** `jabber` (always opens light) 51.9 (+9.8: cheaper leads, tired 3.61 -> 2.43 a bout,
  more stamina to defend with). Iron never fakes: 46.9 (+4.8), but Silk's fakes are worth +3.8 to Silk and Ghost's +2.5 to Ghost
  (same tool), so the fake is only a loser for the man with the small tank - again stamina, not the bot's maths.
- A bot fix was still tried for the fake: the leader prices a planned fake with how the other man met HIS earlier fakes
  (`BOT.fseen`; the bot currently guesses from how he met real punches of that kind). Rejected: Iron 41.5 / 44.3 (fseen 4), 44.0 (12).

## 2. Levers (one at a time, one-rep trial first; then 4 seeds x 30 a pairing, both corners)
| lever (his lane) | bot | styles Silk / Iron / Ghost (45-55) | pairings S v I / S v G / I v G (none over 60) | worst fixed line (under 10) | ending early (25-35) | two-step beats one-step |
|---|---|---|---|---|---|---|
| **today** | one-step | 53.3 / **43.3** / 53.8 | 59.5 / 47.0 / 46.0 | combo **11.3**, random 7.3 | 31.0 | 53.3 |
| today (BODYDRAIN1 logs, same rules) | two-step | 52.0 / 46.5 / 51.8 | 57.3 / 46.8 / 50.5 | - | 35.0 | |
| his step-in free (`pressIn 0`) | one-step | 48.8 / 49.5 / 51.5 | 50.5 / 47.0 / 50.0 | combo 11.3 | **38.8** | 52.3 |
| his step-in free | two-step | 47.0 / 52.5 / 50.5 | 47.5 / 46.8 / 52.3 | - | **41.5** | |
| bot: fakes priced from his fakes (`fseen 4`) | one-step | 56.5 / **41.5** / 52.5 | **63.3** / 49.5 / 46.3 | combo 10.8 | 28.8 | 50.8 |
| `fseen 4` | two-step | 51.3 / **44.3** / 54.8 | 57.0 / 45.3 / 45.5 | - | 33.5 | |
| body work `pBodyCrit 10` | one-step | 52.5 / **42.5** / 55.3 | 58.0 / 47.0 / 42.8 | - | 31.5 | |
| `pBodyCrit 20` | one-step | 51.3 / 45.8 / 53.5 | 55.3 / 47.0 / 46.3 | - | 31.0 | |
| **`pBodyCrit 30` - picked** | one-step | **51.5 / 50.8 / 47.8** | 57.7 / 45.3 / 58.0 | random 8.5, combo 7.5 | **30.8** | 51.7 |
| **`pBodyCrit 30`** | two-step | **50.3 / 50.3 / 49.8** | 53.8 / 46.8 / 54.3 | - | **34.3** | |
| `pBodyCrit 40` | one-step | 50.3 / 53.5 / 46.5 | 53.8 / 47.0 / **60.5** | - | 31.8 | |

Iron per seed, one-step: today 40 / 47 / 45 / 41; body work 30: 47 / 50 / 53 / 53 (two-step 53 / 53 / 49 / 46).
Fixed lines under body work 30 (one-step): random 8.5, block 1.0, slip 4.3, back 0.5, trade 1.0, clinch 0.8, combo 7.5, body 0.3 -
the combo line that was over the bar today (11.3) is now under it.

**Why body work and not the free step-in.** Both fix his tank. A free step gives him more stamina for his heavy hands, so he knocks
men out more: knockouts 30% -> 34-45% of bouts, ending early +7 on both bots. Body work fixes it from the other side - his crits
take the other man's stamina (3 each), score a point more and do not knock anyone out - so ending early does not move (31 / 34).
40 overshoots (Iron v Ghost 60.5); 30 is the middle size. Bars: every one holds on both bots. Thinking premium 53.3 -> 51.7
(360 bouts a row, +-2.6: inside the noise, but read it as "not higher").

Feedback loop (brief): Iron stronger -> Silk v Iron falls 59.5 -> 57.7 (one-step) and 57.3 -> 53.8 (two-step); no style leaves
45-55. His crits drain -> the drained man throws less -> Iron's body work meets fewer counters: capped by the crit (not every
landed punch), crit max 60 / his hit %, the +1 stamina back an exchange and the corner.

## 3. The gentle drain on top (`pBodyCrit 30` + `bdAll:1,bdPress:2`, lines on)
| bot | styles (45-55) | pairings (none over 60) | worst fixed line (under 10) | ending early (25-35) | two-step beats one-step |
|---|---|---|---|---|---|
| one-step | 50.3 / 52.0 / 47.5 | 56.3 / 44.7 / 57.7 | **random 12.0** (combo 6.7) | 29.0 | 51.3 |
| two-step | 47.8 / 51.5 / 51.3 | 53.3 / 41.8 / 56.0 | - | 33.8 | |

**Verdict: OFF (one bar out).** Iron holds (52.0 / 51.5); styles, pairings and ending early pass on both bots; the random line
wins 12.0% (bar under 10; body work alone 8.5, today 7.3). Every BODYDRAIN1 drain arm raised the random line too (9.3-11.5), so
read it as the drain's own effect, not noise: drained stamina makes bouts swingier, which helps a player who does not think.
Next if wanted: re-measure the random line with 8 seeds before a call; the other try is a smaller Iron share
(`bdAll:1,bdPress:1` = anyone's body crit 1, Iron's 2).

## 4. What landed (two homes)
- `proto/twohands/core/fight4_rules.mjs`: `TUNE.pBodyCrit: 30` (0 = before IRON1) and one crit part in `odds()`: **"body work"**
  (+pBodyCrit on a body punch thrown by a `press` fighter). Placed before "he moved into it", so the parts list order matches.
  No other rule changed; `fight4_bots.mjs` NOT changed (the fseen and pressIn probes stayed in the scratch copy).
- `scripts/rules/fight4/F4Data.gd` `"pBodyCrit": 30`; `scripts/rules/fight4/F4Core.gd` the same `_add(cp, "body work", ...)` in
  `odds()` (the odds live in F4Core, not F4Rules - the brief's F4Rules line meant "the port"; F4Core 463 lines).
- `fight4_check.mjs`: 2 lines (the default is 30; Iron's Body Hook / Body Jab +30, his Hook 0, Silk's Body Jab 0).
  **FIGHT4_CHECK ok=141 bad=0.** The real file reproduces the scratch `tune=pBodyCrit:30` sim byte for byte (seed 7).
- Fixtures re-dumped (`fight4_dump.mjs set=all`): all five changed (the bouts are different bouts now).
- Godot (godot_slot, JOBS=2): **fight4_rules_match_test PASS, fight4_bot_match_test PASS, fight4_rules_edge_test PASS;
  fight4_screen_test FAIL 1 - not a rule failure:** `FAIL 1 controls outside (2194, 1080) at end_945`,
  `Holo1/Head [P: (1913.38, -0.91), S: (74.24, 74.24)]`. Checked in a clean worktree (HEAD + only my files): the same single
  failure; HEAD without my files: PASS. The new rules make the scripted screen bout end on a head hit, and the holo's head badge
  swells on a hit (`Fight4Holo.gd` lines 207-208, `scale` PULSE around `pivot_offset`), poking 0.9 px over the top of the frame.
  **Fix for the screen owner (THINKLIFE5 / HUDC1 / CARDFACE2 - scripts/ui is not mine):** keep the swell inside the plate (pivot at the
  badge's top edge, or clamp PULSE for the top row) - any bout that ends on a head hit shows it. In the shared checkout the screen
  test could not be judged at all: another worker's uncommitted scripts/ui/fight4 edits had a parse error ("Cannot infer the type of
  'want'") during my control run.

## 5. Readouts the .exe needs (later screen task - THINKLIFE5 owns scripts/ui/fight4)
1. Card hover for Iron's body punches: the crit breakdown line **"body work +30"** (it comes from `odds().parts.crit`; check the hover
   lists every part and does not cut long lists).
2. The card face / hover: "a crit takes 3 stamina" on Iron's body punches (today's bodyDrain; the beat line already says
   "it takes 3 stamina").
3. The fighter card / pick screen: one line for his style - "Body work: his body punches crit far more often, and each crit takes 3 of
   the other man's stamina."
4. The other man's stamina chip: a -3 flash on the beat that drains it (the number already tweens; the cause should show).
5. If the gentle drain is switched on later: the same hover line on EVERY fighter's body punch ("a crit takes 1 stamina", Iron's 3)
   and the beat line "it takes N stamina" (already in the rules' log text).

IRON1 DONE
