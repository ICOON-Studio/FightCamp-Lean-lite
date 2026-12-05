# RESOLVE3 - the beat screen, round 3: plain words for who won the exchange, and the critic's list to 7+ (S600)

Kind: fight-screen build, both homes (web page + .exe). Model: claude-opus-5-5. Discipline: UI / game-feel programmer for a card fight.
Read first, whole: `docs/resolve2/critic_review.md` (RESOLVE2's critic: 6 overall; its numbered list to 10 and its drawn 10/10
`docs/resolve2/critic_10.png`), `docs/RESOLVE2_RESULT.md`, `ops/research/GDSCRIPT_TRAPS.md`.

## 0. The owner's words first (5 Dec, on the headline "IRON WINS IT - 5 TO 3 DAMAGE"): "what does that mean"
The headline must be understood with no explanation. New words, both homes, exactly:
- he did more: `IRON DID MORE DAMAGE: 5 TO YOUR 3`
- you did more: `YOU DID MORE DAMAGE: 5 TO IRON'S 3`
- a watched bout (neither man is you): `IRON DID MORE DAMAGE: 5 TO SILK'S 3`
- equal: `EVEN: 5 DAMAGE EACH`
The winner's part keeps its colour markup (`[[w|...]]`). Homes: proto/twohands/narrate7.js `netHead`, scripts/rules/fight4/
F4NarrateCause.gd (line ~212), the regex in tests/fight4_resolve_test.gd and proto/twohands/tools/narrate_check.mjs `HEAD`,
tests/fixtures/fight4/narrate.json re-dumped with the tool that made it. It must FIT its slab at 1920 and at 945 wide in both homes
(the old line was 28 characters; shrink the font step or let the slab grow - never cut, never "...").

## 1-10. The critic's list (docs/resolve2/critic_review.md has the detail and the picture), most important first
1. Never an empty lane: a blocked / slipped / missed beat shows its two cards too; every beat holds at least 0.9 s.
2. A one-sentence WHY built from the deciding beat (it said "after a miss" on a feint: wrong cause).
3. Nothing cut, in either home (.exe: "TO THE H", chips "STOPPE...", HISTORY one word a row) + an overflow TEST that fails on any
   clipped label at 1920x1080 and 1680x945.
4. The thrower's card strikes the answer card (a short lunge, the answer cracks or holds).
5. The damage number flies to the body figure (the holo plate) and lands there.
6. A feint is said once.
7. `NOT THROWN - combination broken at beat 2` instead of a bare STOPPED.
8. One exchange-number label; in the .exe SPEED is not over PICKS.
9. The .exe laid out like the web.
10. A knockdown is shown on the body figure.
Do 0-3 first and commit; then 4-10 in order as far as they go cleanly. Say plainly which you did not reach.

## Rules that bind
- Nothing drawn on or near the fighters; no glow; our holo untouched; effects and icons, not sentences; little text, details in
  the styled hover panel (`Kit.help`), never a default Godot tooltip.
- Every script under 500 lines (fight4.html is at 501: add no lines there; new code goes in the f4_* / narrate_* modules).
- Web first, then the .exe, the same look. One version.js line (the next number after the top entry), plain words.
- No rules change: scripts/rules/fight4 only for the narrator text twin (F4NarrateCause.gd).

## OWNED FILES
proto/twohands/f4_resolve.js, f4_resolve_why.js, narrate7.js, narrate_beat.js, narrate_booth.js, narrate_hist.js, narrate_css.js,
tools/narrate_check.mjs, tools/resolve_why_dump.mjs, version.js (one line); scripts/ui/fight4/Fight4Resolve.gd, Fight4ResolveKit.gd,
Fight4ResolveWhy.gd, Fight4Booth.gd, Fight4BoothHist.gd, Fight4Tiles.gd; scripts/rules/fight4/F4NarrateCause.gd (text only);
tests/fight4_resolve_test.gd, tests/fight4_resolve_why_test.gd, a NEW tests/fight4_resolve_fit_test.gd, tests/fixtures/fight4/
narrate.json + resolve_why.json (re-dumped); docs/RESOLVE3_RESULT.md, docs/resolve3/. Worktree: the existing seeded
E:/FightCamp/wt/kickfight3 (not a new one), branch `resolve3` off origin/main. NOT yours: the rules, the cards, the hand,
proto/twohands/img, assets/.

## Test command
node proto/twohands/tools/narrate_check.mjs; then
TESTS="fight4_resolve_test fight4_resolve_why_test fight4_resolve_fit_test fight4_screen_test file_limits_test" JOBS=2 sh tools/run_tests.sh

## Contract
- OWNS: the files above
- RED_TEST: tests/fight4_resolve_fit_test.gd (red on main: clipped labels) and tests/fight4_resolve_test.gd (red once the words change)
- REGRESSION: tests/fight4_screen_test.gd, tests/file_limits_test.gd, proto/twohands/tools/narrate_check.mjs
- VISUAL: stills of one exchange (a landed beat, a blocked beat, a feint, the verdict) at 1920x1080 and 1680x945 in BOTH homes,
  opened by you at full size; a short film of the web page playing two exchanges (off-screen), opened as frames.

## Prior research
`python ops/Tools/prior_research.py resolve beat narrate headline`: docs/resolve2/critic_review.md (this task's source),
docs/RESOLVE2_RESULT.md, the NARRATE5-8 rounds (the headline became "damage" in NARRATE8 because "16-6" read as a score).

## What would a human do?
Play ten exchanges, write down every word he had to read twice and every label that is cut, fix those first, then make the cards
visibly hit each other.

## Prefab check
None needed: fx.js and the Fight4ResolveKit tweens exist.

## Feedback loops
None in the rules: this is display only. The one loop to watch is TIME: longer holds (0.9 s a beat) lengthen every exchange -
cap the whole resolve at the length RESOLVE2 measured + 25%, SPEED 2x still halves it. One-rep trial: one exchange filmed
before the rest.

## PC rules
Godot only through `python ops/Tools/godot_slot.py run --who RESOLVE3 -- ...`; headless for tests (`--audio-driver Dummy`), stills
only on the hidden desktop (`python tools/hidden_desktop.py run ...`); web stills with playwright (msedge, headless). The watchdog
before each heavy job. Nothing opens on the monitors; pictures are opened with the file tool only. No .exe export.

## Acceptance
Item 0 and items 1-3 done in both homes with green tests and the stills; later items as far as reached; RESULT lines for every
test; a fresh critic round is NOT yours (the main session runs it). Commits by pathspec, branch resolve3 pushed, NOT merged.
End with RESOLVE3 DONE or RESOLVE3 FAILED: <reason>.
