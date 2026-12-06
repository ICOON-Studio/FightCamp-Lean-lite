# RESOLVE4B - the four items the verdict-screen round left unbuilt (S601)

METHOD (quoted from `ops/research/TASK_RESOLVE4B.md`): "the four items the verdict-screen round left unbuilt, in the .exe and on the
web page... No rule changes the fight's numbers." The list it finishes is `docs/resolve3/critic_review.md` items 2, 5, 7 and 10 (the
history repeat), plus the two defects the owner/Claude saw on RESOLVE4's stills (the damage number over a card, the green result
word). The owner's words that bind it: "i told you do not put text or anything near the fighters"; no glow anywhere; "you do not need
to spell everything out for the player"; our own hover panel, never a default tooltip.

Decided by Ziva (the developer, per CLAUDE.md): every code choice below - where the count sits, what the caption says, the chip's
arrival and its 1.2 s hold, the answer row's layout, dropping the history's hero line rather than the Why.

## Status: DONE. All four items built in both homes; no rule number changed.

## The items

1. **THE LIVE ROUND COUNT (critic item 2).** The boxes beside R1 (x 772 / 1088, 60 x 60) hold the **judge's own count of the round**
   (`v.rd`, the rules' `roundDealt`: light 1, medium 2, heavy 3, a crit one more) while the round is fought, and become the
   **judges' card** (`v.score`) at the bell and at the end. The number a move makes pops (a 0.24 s scale tween) and a **"+n" rises**
   under that box in the man's colour; the caption under "EXCH n / 10" says which number you are reading - `VW.round_so_far`
   ("ROUND SO FAR") or `VW.the_card` ("THE CARD", the one new word, added to BOTH tables in the same position).
   - .exe: `scripts/ui/fight4/Fight4HudCount.gd` (new, 120 lines) `boxes()` / `pop()` / `cap_word()`, driven by `Fight4Hud._bug`.
   - web: `fight4_hud.js` `judgeBoxes(V, TUNE, x)` (built where the boxes were, in `fight4.html` `labels()`).
   - **The count is the rules' own**: `v.rd` was ALREADY on every log line in both homes (`fight4_rules.mjs` `say` / `F4Core.say`;
     the task's brief assumed it was not - see "Corrected" below). No field was added and **no rule number changed**:
     `fight4_rules_match_test` (JS fixture v GDScript, every log line, field for field) is green with 83 bouts / 15,359 lines.
     The test proves the read-out: it only grows inside a round, resets at the bell, and **moves by the punch's weight**
     (`w` + 1 for a crit, `F4Rules`), never by the damage (light punch = 1 point, 3 damage).
2. **DAMAGE CHIPS IN THE .EXE (critic item 5).** The number now **lands on the hit man's HEAD or BODY ring as a chip** and holds
   **1.2 s** (`Fight4ResolveKit.chip`, 64 px, `#ff4d5a`, dark outline - the page's `.rnum` size and colour), plus the hard ring that
   lights the spot (`RK.mark`). **The long flight is gone**: the number used to fly along the lane and up the ring's edge, crossing
   the exchange box at the bottom right (the still's "-3 over a card") and the lane's own cards. It now slides in from the plate's
   own inner edge, inside the plate's slab, never over a fighter and never over a card. `MEET_BOXES` was updated to the chip's two
   boxes (`fight4_resolve_why_test` reads it: `on_men=0`). The web keeps its figure flight (the critic praised its target) and now
   holds the chip there 1.2 s too (`.rnum.hold`, `f4_resolve.js`).
3. **HIS ANSWERS AS COUNTS (critic item 7).** The row under his bar is counts now: one small card painting a kind with how often he
   picked it beside it, the most used one **ringed in gold**; a kind with no card of its own (Trade) stands on its word.
   **The % moved into our own hover panel** (Fight4Tip / the page's `data-tip`), one line a kind with "n of m - p%", the rest of the
   read under it. .exe: `Fight4HudCount.answers()` called from `Fight4Panels._picks`; web: `picksPanel` + one small style block.
4. **HISTORY (critic item 10).** The line that repeated the verdict - the hero line, which was the winning beat's line word for word,
   already shown by the beat rows above it - is **gone** when the beat rows are there (the .exe's `Fight4BoothHist._row`, the web's
   `narrate_hist.js`). The Why stays. (Measured on `exe1080_history.jpg`: the exchange reads headline, beats 1-2-3, the Why, the
   damage line - no line twice.)
5. **The two defects.** (a) the "-3" no longer crosses a card (item 2 above); (b) **no green on the strip**: the tiles' result word
   follows own-news - BLUE when it is good for you, RED when it is good for him (`Kit.ME` / `Kit.HIM`; "IRON Slip FAILED" is blue,
   measured on the still: RGB 90/160/255). The stamps already used the side colours.

## Corrected (against the brief)

- The brief says the log line carries **no** round count ("put it on the log line the screen reads ... ONE added read-out field").
  It does: `v: {lead, score, rd, kds}` is on every line in `fight4_rules.mjs` and `F4Core.say`, and `rd` IS `G.roundDealt`, the
  judges' own count. So **no field was added and no rule file was touched** - the red test's OPENING checks (READOUT) pass on main
  as well; what was red on main is the BOX and BOTH halves. Proven, not assumed: `fight4_rules_match_test failures=0` (the twin,
  zero diff) and the READOUT checks in the new test (287 lines of two fixture bouts).
- The screen file that carries `V` (`scripts/ui/fight4/Fight4Screen.gd`, 2 lines: `bell` 1 on the round/end line, 1 when the bout
  is over) and the two files that carry the page's boxes (`proto/twohands/fight4.html`, `fight4_hud.js` were owned but the boxes are
  drawn in `labels()`) are **outside the task's owned list** - the list assumed the boxes live in the HUD (the .exe) and in
  `fight4_hud.js` (the page). Both touches are minimal and inside the fight screen, which this task is the only worker on
  (`fight4_screen_test` and `fight4_tips_check` stay green).

## Test command (JOBS=1 in this session: one Godot job at a time)

`TESTS="fight4_roundcount_test fight4_verdict_card_test fight4_resolve_test fight4_resolve_fit_test fight4_screen_test file_limits_test" JOBS=1 sh tools/run_tests.sh`
plus the tests the changes touch: `fight4_resolve_why_test` (MEET_BOXES), `fight4_ground_test` (the strip), `fight4_rules_match_test`
(zero-diff) - all run directly, headless, `--audio-driver Dummy`, one at a time, no SCRIPT ERROR in any log.

## RESULT lines

RESULT: tests/fight4_roundcount_test.gd -> PASS (FIGHT4_ROUNDCOUNT PASS lines=287 readout_bad=0 box_bad=0 both=true)
RESULT: tests/fight4_roundcount_test.gd -> BOX 5 : 7 count ROUND SO FAR / 6 : 7 count ROUND SO FAR / 6 : 7 THE CARD 10-9 / 0 : 0 count
RESULT: tests/fight4_verdict_card_test.gd -> PASS (FIGHT4_VERDICT_CARD PASS verdicts=2825 twin_diff=0 why_long=0 words_same=true once=true)
RESULT: tests/fight4_resolve_test.gd -> PASS (FIGHT4_RESOLVE PASS bouts=60 seeded=57 verdicts=1330 beats=3036 sum_bad=0 why_repeats=0 contradictions=0)
RESULT: tests/fight4_resolve_why_test.gd -> PASS (FIGHT4_RESOLVE_WHY PASS bouts=126 exchanges=1969 even=32 why_bad=0 winner_miss=0 on_men=0 web_diff=0)
RESULT: tests/fight4_resolve_fit_test.gd -> PASS (FIGHT4_RESOLVE_FIT PASS sizes=2 frames=527 labels=9847 cut=0)
RESULT: tests/fight4_ground_test.gd -> PASS (GROUND_TEST failures=0; GROUND_HUD controls_over_boots=0 in all 8 states)
RESULT: tests/fight4_rules_match_test.gd -> PASS (FIGHT4_RULES_MATCH failures=0 bouts=83 lines=15359 - the twin, field for field: no rule number changed)
RESULT: tests/fight4_screen_test.gd -> PASS (FIGHT4_SCREEN failures=0 exchanges=30 rounds=3; BOUNDS clean at 1920x1080 and at his 945; TIPS builtin=0 overlap=0 outside=0 ring=0 hovers=492; HUDC5 frames=499314 ribbon_bad=0 hand_bad=0)
RESULT: tests/file_limits_test.gd -> PASS (FILE_LIMITS failures=0; the biggest touched file is 499 lines)
RESULT: node proto/twohands/tools/narrate_check.mjs -> NARRATE_CHECK PASS bouts=60 seeded=57 verdicts=1330 sum_bad=0 why_repeats=0 contradictions=0 words_same=true why_over_10=0
RESULT: docs/resolve4b/resolve4b_still.gd 1920x1080 -> RESOLVE4B_STILLS done 1920x1080 [chip, landed, count, verdict, hist, blocked, bell] bounds=0 on_men=0
RESULT: docs/resolve4b/resolve4b_still.gd 1680x945 -> RESOLVE4B_STILLS done 1680x945 [chip, landed, count, verdict, hist, blocked, bell] bounds=0 on_men=0
RESULT: docs/resolve4b/resolve4b_still.gd -> RESOLVE4B_BOX count 1 : 0 caption 'ROUND SO FAR' / RESOLVE4B_BOX bell 9 : 10 caption 'THE CARD' score [9, 10]
RESULT: docs/resolve4b/resolve4b_web.py -> RESOLVE4B_WEB caps=['ROUND SO FAR', 'THE CARD'] bells=1 card=['9', '10'] answers_row=['art:1^', 'art:2', 'art:2^', 'word:TRADE1'] picks="IRON'S PICKS 5 seen" errors=[] (no page error, no clipped label)
Red on main: `FIGHT4_ROUNDCOUNT FAIL lines=287 readout_bad=0 box_bad=1 both=false` - the HUD has no round-count boxes at all (main
shows the judges' card all round, so the boxes read 0 : 0 for ten exchanges) and `fight4_hud.js` has no `judgeBoxes`.

## Visual (opened at full size, docs/resolve4b/)

- `exe1080_landed.jpg` / `exe945_landed.jpg` - the landed beat: "ROUND SO FAR" in the hex, the boxes 0 : 0 of the round's first
  beat, the **-3 chip ON Iron's head ring**, the tile's "LANDED -3 HEAD" in blue and "IRON Slip FAILED" in blue (no green).
- `exe1080_chip.jpg` / `exe945_chip.jpg` - the same beat with the chip at full size (64 px red, the ring under it).
- `exe1080_count.jpg` / `exe945_count.jpg` - the count during the round: **1 : 0** with "ROUND SO FAR".
- `exe1080_bell.jpg` / `exe945_bell.jpg` - the bell: **9 : 10** with "**THE CARD**", the "+3" rising under the left box, and
  "IRON'S PICKS 6 SEEN" with the answers row [block high] 4 [block low] 1 TRADE 1 (most used ringed).
- `exe1080_blocked.jpg` / `exe945_blocked.jpg`, `exe1080_verdict.jpg` / `exe945_verdict.jpg`, `exe1080_history.jpg` /
  `exe945_history.jpg` (the verdict and HISTORY, no line twice), `zoom_tile1.jpg`, `zoom_chip.jpg`.
- `web1080_count.jpg` / `web1080_bell.jpg` - the page's own boxes and answers row.
- The .exe stills are the game's own frame at exactly **1920x1080** and **1680x945** (the driver un-maximises the window: the game
  starts maximised and the hidden desktop's work area is 1920x1030, which is why RESOLVE4's "1080" and "945" stills are both
  1920x1030). BOUNDS 0 and ON_MEN 0 in both runs: nothing cut by the screen edge, nothing over the men, no glow.

## Files

- New: `scripts/ui/fight4/Fight4HudCount.gd`, `tests/fight4_roundcount_test.gd`, `docs/resolve4b/resolve4b_still.gd`,
  `docs/resolve4b/resolve4b_web.py`, `docs/RESOLVE4B_RESULT.md`, the stills.
- Edited (owned): `Fight4Hud.gd`, `Fight4Resolve.gd`, `Fight4ResolveKit.gd`, `Fight4BoothHist.gd`, `Fight4Tiles.gd`,
  `proto/twohands/fight4_hud.js`, `f4_resolve.js`, `narrate_hist.js`, `version.js` (0.601.3 + its changelog line),
  `f4_verdict.js` + `scripts/ui/fight4/Fight4Verdict.gd` (the one new word, both tables).
- Edited minimally, outside the owned list and reported above: `scripts/ui/fight4/Fight4Screen.gd` (2 lines, `V.bell`) and
  `scripts/ui/fight4/Fight4Panels.gd` (the answers row call + the % on hover), `proto/twohands/fight4.html` (`labels()` calls
  `judgeBoxes`, `V.bell`).
- Not touched: `proto/twohands/core/fight4_rules.mjs` and `scripts/rules/fight4/*` - no rule number changed (see "Corrected").

RESOLVE4B DONE
