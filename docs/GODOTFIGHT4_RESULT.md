# GODOTFIGHT4 - the gym's booked bouts are fought in the card fight (S596)

The owner's call (Q-S294-370, "Yes, I play them"): every booked bout of the career is now played in the Fight4 screen with
his boxer v the booked opponent. GO TO FIGHT NIGHT opens the card fight in CAREER mode (no pick, no BACK, no FIGHT AGAIN);
its end panel's CONTINUE turns the Fight4 log into round records, runs the same finish every bout uses (BoutFinish, not
edited) and lands on the result page (headline card first, then the result page: record was -> now, rank, money, members,
ladder points, what it taught). Nothing is booked before CONTINUE, so a game closed mid-bout replays the same night (the
seed is the bout's day + boxer + opponent).

## Files (lines; all under 500 except the golden path, which was 681 before this task)
- scripts/rules/fight4/F4Career.gd (263, new, pure) - fighter_of, attrs_of, style_of, tank_off, seed_of, bot_level,
  new_bout, auto_bout (bot v bot), rounds_of (log -> rounds + outcome + stop), the cards settle and the no-draw tie-break.
- scripts/ui/fight4/Fight4CareerMode.gd (93, new) - the career side of the screen: begin (BoutNight.f4_open, the two
  boxers, the Tank, the seed, the bot level), night_words, auto_now (no player), finish (CONTINUE -> BoutFinish -> result).
- scripts/ui/fight4/Fight4Bottom.gd (67, new) - redraw / your combination / the card row, split out of Fight4Screen.gd.
- scripts/ui/fight4/Fight4Screen.gd (478, was 490) - split first; career_open, test_auto, auto_me, leave; back() refused
  in career mode; Space / Enter = CONTINUE on the career end panel.
- scripts/ui/fight4/Fight4Over.gd (115, was 105) - the career end panel: "<NAME> WINS", the bout line, CONTINUE only.
- scripts/ui/fight4/Fight4Hud.gd (350, was 345) - fixed after looking (see below).
- scripts/ui/BoutActs.gd (345, was 326) - "fightnight" opens the card fight; "fightstep" sim / rest / end and "fightskip"
  with the card fight open = the house bot plays both corners and the result is booked (old callers keep working).
- scripts/state/BoutNight.gd (382, was 360) - the thin entry: f4_open (the first bell's bookkeeping: _peak = the Tank and
  the peak camp, the pro read) and f4_finish (the rounds -> _finish -> BoutFinish).
- tests/fight4_career_test.gd (156, new), tests/golden_path_test.gd (700) - the fight-night legs walk the card fight.
- tools/fight4_career_still.gd (148, new) - stills (n), (n2), (o), (o2) + BOUNDS at 1920x1080 and his 945 window.
- tools/fight4_career_trial.gd (50, new) - the feedback-loop trial (`-- n=20`).
- ops/previews/s596_fight4d/ - the stills.

## The mapping (career stat 0-100 -> Fight4 attribute 1-10)
attribute = round(5 + (stat - 55) / 15), clamped 1-10: 40 -> 4, 55 -> 5, 70 -> 6, 85 -> 7.

| Fight4 | from the career | what a point does on the cards |
|---|---|---|
| power | power | damage +1 a weight step a point over 4; crit damage +5% a point over 5 |
| speed | speed | hit +3 a point over his speed; step back +3 |
| timing | (technique + fight_iq) / 2 | crit +3 a point over 5 |
| defence | defense | block +3, slip / roll +4 |
| chin | chin | head bar +2; his crits on you -2 a point over 5; holding a knockdown 12% a point |
| body | (chin + conditioning) / 2 | body bar +2 |
| cardio | conditioning | stamina +3; +2 back between rounds |
| style | the style word | Out-boxer = out (long arms), Pressure fighter / Swarmer / Slugger = press, Counter-puncher = counter, Boxer-puncher = out if speed >= power else press |

- His boxer: f["stats"] after the peak camp (+1 a stat when all three camp lines were met - BoutNight._peak, so the boost
  shows only when it crosses a rounding step). The opponent: RoundStyle.from_opponent(opp)["stats"], the profile the old
  fight read too.
- The Tank (and fighting hurt): 10 energy points off at the first bell = 1 stamina point off his start.
- The house bot: one step ahead for amateur bouts, two steps ahead from the pro debut.
- Names: first names (full names when both share one).
- A level bout over an odd number of rounds has no draw (amateur cards always pick): more rounds won, then more clean
  punches, then more crits, then the last round's puncher. Over an even number (a pro 4-rounder) a draw stays a draw.
- Where the round count alone would give the other man the bout (a 10-8 round, a deduction, Fight4's damage tie-break),
  the narrowest round goes the other way and says so in its lines ("swung").

## Pass lines
- `FIGHT4_CAREER failures=0` (mapping, slope, 4 bot-v-bot bouts read by BoutNight.outcome_of to Fight4's winner, knockout,
  three knockdowns, a 10-8 swing, a plain decision, a 4-round draw, a championship draw, a level 3-rounder)
- `SLOPE per=15 stat points a point; weaker man's best card lands 12.6% v an equal man, 9.7% v +20 (drop 2.9)`
- `GOLDEN_PATH failures=0` - fight night opens the card fight (her name v the booked opponent, 3 rounds), the bot plays
  both corners at pace 0, CONTINUE books it: "the result is the card fight's: win, cards [29-28, 29-28, 28-29]", record,
  $450 ticket cut, members, morale, goal; the second bout through "fightstep sim"; the pro debut: the card fight, four
  rounds, the bot two steps ahead, purse + tickets + both bars.
- `FIGHT4_SCREEN failures=0 exchanges=30 rounds=3`, `RUNS missing=0 played=61 punches=62 trades=6 answers=15 fallbacks=5`,
  `SOUNDS played=91 missing=0`, `SOUND_OFF log=178 exchanges=30`
- `FIGHT4_RULES_MATCH failures=0 bouts=33 lines=6203`
- scripts/rules/fight4 F4Core / F4Rules / F4Bot* / F4Data, proto/twohands, BoutFinish, assets: not touched.

## Feedback-loop trial (tools/fight4_career_trial.gd, house bot level 1 in both corners, two different styles every bout)
| set | stronger / side A | weaker / side B | ended |
|---|---|---|---|
| 60 v 60 (n=20) | 11 | 9 | 18 points, 2 KO |
| 70 v 50 (n=20, the stronger man in each corner half the time) | 11 | 9 | 14 points, 6 KO |
| 80 v 40 (n=20) | 19 | 1 | 9 points, 9 KO, 2 RSC |

The slope was first one point per 10 stat points (the stronger boxer's best card 5.6 better): a 20-point gap then won
10 of 10 bot v bot, so the stats decided. Halved to one point per 15: a 20-point edge leans (11-9), a 40-point gap
decides (19-1). Baseline for his record: the bot v bot rates above (the house bot is what he plays against).

## Stills (hidden desktop, 1920x1080) - ops/previews/s596_fight4d/
- fight4_n_career_lead - fight night in career mode: LUCY (out-fighter, 122 head / 67 body / 28 stamina) v MARIA
  (pressure fighter, 120 / 65 / 25), round 1 of 3, her hand with the odds.
- fight4_n2_career_end - the end panel: LUCY WINS, the judges (level, more damage done), 28-28 / 97 v 67 / 1 v 0 / 3 of 3,
  "Amateur bout, 3 rounds v Maria Ortega - CONTINUE puts it on the record.", CONTINUE.
- fight4_o_lands_headline - the page CONTINUE lands on: the headline card (wins on a split 2-1, 3-1 -> 4-1, Unranked -> No. 7).
- fight4_o2_result_page - the result page behind it (Record 3-1 -> 4-1, +$450, +4 ladder points, +8 members, Confidence 54 -> 57).
- BOUNDS: 0 outside at 1920x1080 and at his 1920x945 window (headless run through the game's stretch: 2194x1080) for all four.

## Fixed after looking
- His plate's chip row (DOWN 1 of 3, FEINT SPENT, HEAD HURT, GUARD, STAMINA) ran past the right edge of the screen at the
  end of a bout (BOUNDS 4 outside) - the row now grows toward the ring when it is wider than the plate.
- The result page said "A win the plan did not earn: as written it wins 20 of 40 nights" - FixLab replayed her with the old
  fight. A card bout fights no plan: f4_open keeps no "lab_from", so the page measures no plan fix.
- The still tool first hung at the corner between rounds (asked for before the bot took her corner) and set the 945 size on
  the root (which skips the game's stretch) - both fixed.

## NOT fixed (outside this brief's owned files) - next task: the result page reads the card fight
The result page's fight-detail parts still read the old fight's per-exchange records, which a card bout does not have:
ROUND BY ROUND shows "0-0" exchanges a round, WHAT IT COST shows 0 punches / 0 hurt / 0 standing counts (Maria was down
once), the headline card's line says "Round 1 decided it: your boxer won 0 of 6 exchanges", and the tabs THE EXCHANGES /
THE NUMBERS / THE PLAN / PUNCH BY PUNCH have nothing to show. Owners: scripts/ui/ResultPage.gd, ResultRounds.gd,
ResultRead.gd, ResultTabs.gd, scripts/rules/Headline.gd, FightStats / FightWhy / BoutBurn. The round records carry what
they need for it (per round: landed mine / theirs, crits, knockdowns "down" + "counts", stamina at both bells "energy",
the round's points "pts", leads, lines; m["f4"] = true marks a card bout). Correct today: the cards, the verdict, the
record was -> now, the rank, the money tiles, members, ladder points, what it taught, the bars.

## Which callers still use the old fight night (BoutNight rounds / LiveRound)
- PlanTest ("Test it", 20 bouts) and FixLab (BoutNight.play_out), BoutRead / plan tests (play_out), TestJump._pro_night
  (Bouts.fight_step "sim" directly), every test that drives Bouts.fight_step itself, and the 3D FightView (its shouts and
  round_out on the old modal - no longer opened by fight night).
- "fightnight" callers that then step the OLD modal by hand ("start", "shout:", "corner:") now meet the card fight instead
  and will fail: tests/tape_versus_test.gd, punch_range_test.gd, fight_week_screen_test.gd, grey_reason_test.gd,
  TestJump.run (returns modal type == "fight": false now - its fight-night jumps open the card fight), and the tools that
  film the old fight (fight3d_play, fight3d_film, corner_film, pics2d_*, hud_corner_probe, sound_fight_probe,
  head_*_probe, layout_snapshot's 17_home_fightnight, ...). Callers that use "fightnight" + "fightstep sim" +
  "afterfight" (golden path _play_until, two_boxers_two_years_test, career_harness, money/amateur probes) keep working:
  the house bot plays both corners. Not run here (the brief names its four tests); the nightly suite will show them.
- TITLE > NEW FIGHT (the house bout) is unchanged.

GODOTFIGHT4 DONE
