# RESOLVE4 - the beat screen REBUILT to one verdict card, the same in both homes (S601; APPROVED by the owner 5 Dec: asked "Build it?" after Claude's recommendation - "Yes, build it")

Kind: UI build (the web page and the .exe; no rule changes, no probe).
Model: claude-opus-5-5.
Discipline: AAA UI / UX designer-developer for card battlers and fighting games.
Why (METHOD, quote it in the result): THREE ROUNDS OF PATCHES SCORED 6 THEN 5 (RESOLVE2C 6, RESOLVE3C clarity 5 / depth 5, bar 7).
THE VERDICT IS SAID IN SEVERAL PLACES AND THE TWO HOMES DISAGREE. This round is a REBUILD of the verdict moment to ONE card, from
the critic's drawing docs/resolve3/critic_10.png and his list (docs/resolve3/critic_review.md sections 4, 5 and 7), not another
patch on RESOLVE3's layout.
Owner's words: on the old headline "what does that mean"; "you do not need to spell everything out for the player"; "deckbuilding
games have a tone of effects the do not use the text like that"; "i told you do not put text or anything near the fighters"; no
glow anywhere; "A simple You pay : 123456$ is enough , if more things are needed use the fucking tooltip".
HIS OWN NOTE on the drawing (Q-S294-402): "i see fighters shadow form their feet they are still look like they float" - the drawing's
shadows sit BELOW the boots: do NOT copy them. GROUND1 (ops/research/TASK_GROUND1.md) fixes the shadows first; build on its result.

HIS MARK on the fight screen (Q-S294-394 markup 2026-12-05-03, on the duel cards drawn over the two men): "it blocks the fighter
move it above their heads". The verdict card and the duel cards NEVER cover a fighter: they sit ABOVE the heads (between the HUD
and the heads), not in the lane over the bodies - this overrides the critic's drawing where they differ. If the worker's build
has them over the bodies, that is fixed before the merge.

## Decided by Claude (the critic's list, in this order; say so in the result)
BUILD (items of section 5): 1 one verdict card in the duel lane (headline = the deciding event in the winner's colour, a tug bar
with both damage numbers, a Why of at most 10 words; the rope captions and the top-right box are REMOVED at the verdict; nothing
else on screen repeats the headline or the numbers); 2 the live round count in the score boxes beside R1 ("ROUND SO FAR", tweening,
becoming the 10-9 at the bell - read the judges' own count from the rules, never a second formula); 3 stamps on top of the cards,
one result word per outcome across stamp, tile, ticker and History; 4 colour = whose good news (blue yours, red his, no green on
the strip); 5 every damage number lands on the hit man's HEAD / BODY ring as a chip (the web's behaviour, in the .exe too);
6 two-line strip tiles, DECIDED IT as a ribbon on the deciding tile; 7 "his answers" as counts with icons, % on hover (our own
hover panel, never a default tooltip); 8 the one pulsing next action on the verdict card; 11 one word per idea (FEINT USED, NOT
THROWN, DID NOT BITE; no non-answer tile); 12 no streaks or effects on the fighters; 13 a "?" card back while he picks; 14 the
DOWN mark inside the head ring, checked at a real 1680x945 window.
KEEP FROM RESOLVE3: the held beats and their speed, empty_lane = 0, the fit test.
NOT THIS ROUND: 9 the pattern call-out (it waits for DEFENCE6's habits: the same data), 10 the History rebuild (a later round; only
remove the repeated line). The beat-number tag "[3]": REMOVED (the critic: it reads as a card cost) - say so; the owner overturns.
THE TWO HOMES ARE THE SAME: section 4's table has no row left where they differ; one words table feeds both (a JSON the .exe and the
page both read, or a generated twin with a test that fails when they drift).
A CLICK SHOWS WHAT CHANGED, NO POP-UP (CLAUDE.md S544 / S545): the verdict card is part of the screen, not a window over it.

## OWNED FILES
proto/twohands/f4_resolve.js, f4_resolve_why.js, narrate7.js, narrate_beat.js, narrate_booth.js, narrate_hist.js, narrate_css.js,
proto/twohands/tools/narrate_check.mjs, proto/twohands/tools/resolve_why_dump.mjs, proto/twohands/version.js (one line);
scripts/ui/fight4/Fight4Resolve.gd, Fight4ResolveKit.gd, Fight4ResolveWhy.gd, Fight4Booth.gd, Fight4BoothHist.gd, Fight4Tiles.gd;
scripts/rules/fight4/F4NarrateCause.gd (text only); tests/fight4_resolve_test.gd, tests/fight4_resolve_why_test.gd,
tests/fight4_resolve_fit_test.gd, a NEW tests/fight4_verdict_card_test.gd, tests/fixtures/fight4/narrate.json + resolve_why.json
(re-dumped); docs/RESOLVE4_RESULT.md, docs/resolve4/. A new file of your own under those folders is yours; no script over 500
lines. Worktree: the seeded E:/FightCamp/wt/kickfight3, branch `resolve4` off origin/main. You are the ONLY fight-screen worker.
NOT yours: the rules, the cards, the hand, proto/twohands/img, assets/.

## Test command
node proto/twohands/tools/narrate_check.mjs; then
TESTS="fight4_verdict_card_test fight4_resolve_test fight4_resolve_why_test fight4_resolve_fit_test fight4_screen_test file_limits_test" JOBS=2 sh tools/run_tests.sh

## Contract
- OWNS: docs/RESOLVE4_RESULT.md, tests/fight4_verdict_card_test.gd, scripts/ui/fight4/Fight4Resolve.gd
- RED_TEST: tests/fight4_verdict_card_test.gd (red on main: the headline is said in more than one place; the homes' words differ)
- REGRESSION: tests/fight4_screen_test.gd, tests/fight4_resolve_fit_test.gd, tests/file_limits_test.gd
- VISUAL: stills of one exchange (a landed beat, a blocked beat, a feint, the verdict, a knockdown) at 1920x1080 and 1680x945 in
  BOTH homes, opened by you at full size, each beside docs/resolve3/critic_10.png; a short film of the web page playing two
  exchanges (off-screen), gone through as frames.
(The other owned files are listed under OWNED FILES.)

## Feedback loops
None: a screen. It reads the rules' numbers and changes none.

## Prior research
python ops/Tools/prior_research.py beat screen verdict headline (run it): research/topics/ui_screens.md, J52 (on screen only what
the player acts on now), docs/resolve3/critic_review.md (the verdict this round builds), docs/RESOLVE3_RESULT.md and
docs/resolve2/critic_review.md (what was built and why), memory: nothing near the fighters (S562), no glow (S597), effects not
text (S593), tooltips designed (S596), the web page lags the .exe - web first, both homes (S597).
## What would a human do?
A broadcast shows one graphic after an exchange: who landed, the count, and the next thing. The commentator says why, once.
## Prefab check
RESOLVE3's held beats, tiles and fit test; fx.js; the HUD's score boxes; Fight4 hover panel; tools/hidden_desktop.py for .exe stills.

## Acceptance
The red test green; the homes' words identical (the test proves it); the stills beside the drawing, bounds clean at both sizes,
nothing near the fighters, no glow; the page version bumped with a changelog line; a critic brief docs/resolve4/critic_brief.md
(fresh, CLARITY + DEPTH only, bar 7, the list to 10, drawn; opens with CRITIC_PACK.md and CRITIC_ACCESS.md; not run). `RESULT:` lines.
Not merged by you. Print RESOLVE4 DONE or RESOLVE4 FAILED: <reason>.
