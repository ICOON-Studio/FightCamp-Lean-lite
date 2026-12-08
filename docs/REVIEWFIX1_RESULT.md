# REVIEWFIX1 - the REVIEW608 defects, page first, then the game (S608)

Branch `reviewfix1` (from origin/main 16827e4bd), worktree `E:/FightCamp/wt/combo1`. Page v0.607.6 (changelog line added;
PCText.gd regenerated with `node proto/mmaduel/engine/dump/gen_pc_text.mjs`). The engine (resolve.mjs / turn.mjs), the rules
files, the content files and rulings.json are UNCHANGED: every fix is screen words or input, so the engine's event log, the
GDScript port's match tests and all the measured numbers stay as they were.

Page checks: `proto/mmaduel/web/check_fix1.mjs` (run by check_web.mjs). Bots in both seats through the page's own Duel, seeds
`hashSeed('reviewfix1', i)`, i = 0..15, the four fighters in all 16 pairings. RED on main proven by running the same file
against a copy of origin/main's page: `MAIN: 5651/7268 {"D6":1057,"D1":371,"D3":34,"D5":54,"D4":96,"D2":3,"D7":2}`.
Game checks: `tests/mmaduel_screen_fix1.gd` (called by tests/mmaduel_screen_test.gd; a separate file for the 500-line rule),
four bouts through the real screen, seeds 4100..4103 (wrestler v BJJ, BJJ v kickboxer, kickboxer v boxer on LIVE 1.4,
boxer v wrestler on TEST 1.5).

| # | Seed that shows it (main) | Cause | Fix | Check |
|---|---|---|---|---|
| D1 his hidden card in the log | page seed 0 (`hashSeed('reviewfix1',0)`): "HE Body Jab body - you did not answer" while the slot was still "?" | flog.mjs flushed the last open slot at the end, named from the engine's COMMIT list | his card shows only after it resolves; while his question is pending the line is "HE ATTACK ?" / "HE NO ATTACK ?", or "HE Read: <card>" once Read (READ events tracked) | page D1 (371 open cards); game D1 |
| D2 "undefined" | page seed 8: "his Basic Cover: undefined" on a Shoulder Feint | an answer to a feint has no CONTEST, so the result word was never set | answerWord(): a feint answered = "fooled by the feint"; every path has a word | page D2; game D2 (no empty word / "<null>") |
| D3 two results on one card | page seed 0: "missed (82%)" + "your Body Shell (read): stopped it, hit back 3" | a BLOCK / COVER answer's FULL only takes damage off, the strike still rolls; the log called that "stopped it" | the answer word reads with the card's outcome: not needed - it missed / took some off / blocked it / stopped it (+ hit back N) | page D3; game D3 |
| D4 "FROM ON TOP" while the box says "you on top" | page seed 2: Side Control Advance refused "from on top" in OPEN_GUARD_TOP | whyNot named the card's side, not the position it needs | posNeed(): "pass his guard first" (a card from half guard or better, seen from open / closed guard), "needs you on top", "not in the clinch" (was "on the feet only" in the clinch), "needs him knocked down"; the position box says "you on top, in his guard" | page D4 (1,800+ refusals); game D4 |
| D5 "fizzled" with no reason | page seed 0: "YOU Teep body fizzled - his Basic Cover (read): beaten" | a FIZZLE has no SLOT before it, so the log wrote "fizzled" over the PREVIOUS card's line (that card's answer showed under the wrong card) and gave no reason | a fizzle is its own line with fizzleWhy() from the snapshot: "out of range - mid, needs close", "already back on the feet", "the fight went to the ground", "the position changed: half guard, on top", "too tired"...; the card stamp says the same | page D5 (fizzle lines == FIZZLE events); game D5 |
| D6 reach list after the strip | page seed 0: "Step In needs LONG" with Step Back on the strip | whyNot reads the projection after the strip and did not say so | the reasons a strip card can change (position, range, breath, a step) end in " after strip" (short: the hand cells are narrow); momentum / cage / knockdown needs do not; the panel header says "After your strip, nothing reaches here:" | page D6 (1,264 refusals with a strip); game D6 (refusals + the panel header) |
| D7 Space passes a turn | any commit with an empty strip | Space pressed GO, which with an empty strip is PASS | Space with an empty strip does nothing and says "Your strip is empty: Space does nothing. To pass, click PASS."; HOW TO PLAY and the GO/PASS tip say so | page D7 (source + HOW TO PLAY); game D7 (a real Space key event: the turn did not pass) |
| D8 the bot passes at 0 breath | probe below | NOT a rules lock: Recover Breath is a basic card costing 0 breath, playable on every one of those turns (AVAIL basic: true); the LOOKAHEAD bot chose to pass | screen only: the turn line says "HIS TURN · passed with 0 breath (he rests)". No rule change, no ruling. The bot's choice is a bot-strength matter - for the owner | page D8 (lines == such passes) |
| D9 the .exe opens on the old title | Ziva 00_title | Main shows TitleScreen; Puncher's Chance was one item on it | TitleScreen opens Puncher's Chance (its intro -> its menu) on top, once a run; never headless, with `jump=` / `watch=` / `click=` or `-- oldtitle`. The menu's last line CAREER (the page's SOON) is GYM CAREER in the game and leads to the title (Esc too) | game D9 (opens_on_fight), menu test updated (GYM CAREER, unlocked) |
| D10 the 0.607.4 options fix | - | already ported by MMAPORT4 (PCOptions plan_options: a later card only if a projection where the fight goes on can play it; tests/mmaduel_screen_test.gd "v0.607.4" block) | nothing to do: confirmed | existing screen-test block |

Also fixed on the way (same log code): a takedown / escape line no longer carries "sub 0/3" (Fable: "a takedown line carries sub 0/3, which belongs to submissions") - CONTROL_OK shows sub n/3 only for a submission card.

## D8 probe (`node proto/mmaduel/web/probe_breath.mjs 50 v15|v14`)
Population: LOOKAHEAD v LOOKAHEAD, the four fighters in all pairings, seeds hashSeed('d8', i), the page's rules + rulings.
- TEST 1.5: 50 bouts, 944 turns, 92 passes; 38 turns started at 0 breath, 27 of them passed; longest run of 0-breath passes 3
  (bout 7, BJJ v Kickboxer, round 2: Chop's chopRec 1 + fatigue left 0 recovery; Recover Breath was playable each time).
- LIVE 1.4: 50 bouts, 31 turns at 0 breath, 10 passed, longest run 2.
Feedback loop (rest -> breath -> card -> spend): capped by maxSta 10 and Recover Breath once a turn; nothing changed, so the
rules' gates are unchanged. For the owner: the bot not using Recover Breath at 0 is a bot choice (taste / difficulty: not in
this task).

## Visual gate (opened by the worker, file tool only; all rendered headless / on the hidden desktop)
`docs/reviewfix1/` - page (headless Edge 1920x1080, `proto/mmaduel/web/shots_fix1.py`, main's page v the branch's on the same seeds):
`D1_log_his_card_{before,after}.png`, `D4_guard_top_refusal_*`, `D5_fizzle_line_*`, `D6_after_strip_*`; game (hidden desktop,
`scripts/ui/mmaduel/PCStillsFix1.gd`, main's scripts v the branch's): the same four as `*_godot.png`. Edge check: nothing cut by
the 1080 bottom / 1920 right, no panel over the men, in all 16 (`shots_*.json`, `stills_godot_*.json`). What the stills showed and
was fixed before closing: "NEEDS: PAST HIS GUARD - PASS FIRST" and "needs half guard or side control" overflowed a hand cell ->
"pass his guard first"; the game's 150 px result column cut a fizzle reason -> the reason goes on its own line in the game's log;
the game's "nothing reaches" panel had missed the "After your strip" header (a check added).

## Not changed (by the brief)
Taste items from the reviews (a bigger hand, coach line, live score, the weak first opponent, the bot passing at 0 breath instead
of playing Recover Breath) are for the owner. The engine, rules files, content files and rulings.json are untouched.

## RESULT lines
RESULT: proto/mmaduel/web/check_web.mjs -> MMAWEB CHECK: 12332/12332 (REVIEWFIX1 d1 371, d4 1862, d5 56, d6 1264; logs equal to runMatch 16/16)
RESULT: WEB_RULES=v15 proto/mmaduel/web/check_web.mjs -> MMAWEB CHECK: 11860/11860 (rules v15) (REVIEWFIX1 d8 8 passes at 0 breath said)
RESULT: check_fix1 on origin/main's page -> MAIN: 5651/7268 (D1 371, D2 3, D3 34, D4 96, D5 54, D6 1057, D7 2 red)
RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 1308 checks, 0 failures (REVIEWFIX1 SCREEN d1 58, fz 12, d4 387, d6 354, d7 2)
RESULT: tests/mmaduel_screen_test.gd on origin/main's scripts -> MMADUEL SCREEN: 1147 checks, 373 failures (D1 58, D3 8, D4 30, D5 6, D6 267, D7 2, D9 1 red; D2 did not occur on these seeds - the page check covers it)
RESULT: tests/mmaduel_data_sync_test.gd -> PASS (PCText.gd regenerated from the page)
RESULT: tests/mmaduel_rules_match_test.gd -> MMADUEL MATCH: 640 bouts, 133738 lines, 0 failures
RESULT: tests/mmaduel_bots_match_test.gd -> MMADUEL BOTS MATCH: 320 bouts, 61742 lines, 0 failures
RESULT: tests/mmaduel_run_match_test.gd -> MMADUEL RUN MATCH: 5271 checks, 64 bouts, 13162 lines, 0 failures
RESULT: tests/golden_path_test.gd -> GOLDEN_PATH failures=0
RESULT: engine check_v12 / v13 / v14 / answer2 -> 33/33, 17/17, 13/13, 8/8; check_v15 7/8 (the same 7/8 on main: the engine is untouched)

REVIEWFIX1 DONE
