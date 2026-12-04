# RESOLVE2 - the beat-by-beat resolve, round 2: the Why names the deciding beat, the duel moves off the men, the .exe matches the web (S599)

Kind: UI + presentation, both homes (web first). No rules change: 0-diff on the rules.
Model: claude-opus-5-5.
Discipline: boxing (the card fight screen, Fight4).
START ONLY WHEN GROUNDLOCK1 HAS LANDED (`git log origin/main --oneline --grep GROUNDLOCK1` shows its tier-lookup commit): one worker
films / edits the fight screen at a time (owner S596). Rebase onto it.
Why: RESOLVE1 is on main (docs/RESOLVE1_RESULT.md). Its fresh critic (docs/resolve1/critic_review.md, drawn 10/10
docs/resolve1/critic_10.png): UNDERSTAND WHAT HAPPENED 6, WHY 4, READ 6, MATCH (his words) 5, NOT IN THE WAY 5; speed 6, first five
minutes 5. Under 7 on every axis.
Owner S597: "i want the text/narration to appear as it happens , how about you you play each beat and each to card are resolved like
hearthstone does with animating the cards". Owner S562: "i told you do not put text or anything near the fighters". Owner S597: no glow.

## Decided by Claude (the critic's list, in this order; say so in the result)
1. THE WHY NAMES THE BEAT THAT DECIDED IT, in the winner's terms: the beat with the biggest damage swing toward the winner, read from
   the resolved beats (data), never the winner's own miss; two lines at most, wrapped, never cut with "...". That beat's chip in the
   strip is marked DECIDED IT. METHOD (S597, NARRATE6): the why comes from the rules, not from a guess over the log - if the rules'
   `cause` record exists on main (NARRATE7: `git log --grep NARRATE7`), word it; if not, use the beats' own damage numbers and say so.
2. EVERY BEAT GETS ITS OWN MEETING: trades (both punch cards), feints, steps, follow-ups, and the answer that did not come
   ("no defence - you were punching"). The previous pair never stays while a new line types.
3. THE MEETING MOVES OFF THE MEN: a duel lane below the boots (where the hand sits when open). The damage number flies from the stamp
   to the hit man's plate, never across a face or a body. The floor tags between the boots go (the chip strip holds them).
4. THROWER ATTACKS, ANSWER IS STRUCK: the thrower's card bigger, in his colour, tagged THROWS, moving in; the answer card tagged
   ANSWER, turned over, cracked / dimmed when it fails, held as a shield when it works. Our own look; nothing taken from another game.
5. THE .EXE DOES THE SAME AS THE WEB (he plays the .exe at every booked bout): meeting cards about 170 x 230, the stamp, the flight.
6. No stamina cost on the meeting cards (the plate bar shows stamina). The NOW chip keeps its art with a frame, no flat block.
7. One narrator line + "BEAT 1 OF 3" dots; the verb follows the damage, not the crit flag. The two exchange counters agree.
8. HISTORY: one row per beat with its two small cards; the headline is the deciding beat; the narrator column uses the full width.
9. Speed: remember his speed choice; default 2x after round 1.

## OWNED FILES
proto/twohands/f4_resolve.js, the playback + booth parts of proto/twohands/fight4.html, narrate_booth.js, fx.js (additions),
scripts/ui/fight4/Fight4Resolve.gd, Fight4Booth.gd, Fight4Beats.gd, Fight4Call.gd, their tests, docs/resolve2/,
docs/RESOLVE2_RESULT.md, version.js (one line, no apostrophes, node --check every edit). NOT the rules (either home), NOT the holo
drawing, NOT assets/fight4/men, Fight4Show.gd, Fight4RingRuns.gd, Fight4Pics.gd, NOT the answer panel (KICKFIGHT3 may add one line
there). No script over 500 lines. Own worktree E:/FightCamp/wt/resolve2 off main, seeded. Commit by pathspec; push the branch; do not
merge to main (Claude reviews the stills and merges). Godot only through python ops/Tools/godot_slot.py; windowed only on the hidden
desktop; images with the file tool only; nothing opens on the monitors.

## Test command
python ops/Tools/godot_slot.py run --who RESOLVE2 -- <godot> --headless --audio-driver Dummy --path . --script res://tests/fight4_resolve_test.gd

## Contract
- OWNS: scripts/ui/fight4/Fight4Resolve.gd, tests/fight4_resolve_why_test.gd, docs/RESOLVE2_RESULT.md
- RED_TEST: tests/fight4_resolve_why_test.gd
- REGRESSION: tests/fight4_resolve_test.gd, tests/fight4_screen_test.gd, tests/fight4_narrate_test.gd
- VISUAL: docs/resolve2/
(RED_TEST is new and written first: over 60 seeded bouts, the Why of every exchange names the beat with the biggest damage swing toward
the winner and never the winner's own miss; and no meeting card or flying number overlaps a fighter's picture box. Red on main.)

## Visual gate
Stills at 1920x1080 and 1920x945 in both homes: a landed beat, a blocked beat, a trade, a feint, the verdict with its DECIDED IT chip,
the history. Each opened by you. `tools/jump_snapshot.gd` BOUNDS on the .exe (no card cut by the bottom of a 1080 screen). A short
film of one exchange at 1x. Both men head to feet in frame; no pop-up open.

## Prior research
python ops/Tools/prior_research.py resolve beat narrator why (run it, name what it adds). Followed: docs/resolve1/critic_review.md (the
verdict this round builds), docs/RESOLVE1_RESULT.md, the NARRATE6 METHOD line (the why from the rules), memory: nothing near the
fighters (S562), no glow (S597), effects not text (S593), tooltips designed (S596), web page lags the .exe (S597: both homes, web first).

## What would a human do?
A card-game designer shows one clash at a time in a fixed place the eye learns, and the after-line says the one thing that swung it.
A boxing commentator names the punch that won the exchange, not the one that missed.

## Prefab check
RESOLVE1's f4_resolve.js / Fight4Resolve.gd, fx.js effects, the chip strip, the plates, tools/render_mockup.py, tools/jump_snapshot.gd,
docs/resolve1/critic_brief.md (copy to docs/resolve2/critic_brief.md at the end; same five axes, bar 7, list to 10/10, drawn; not run).

## The exact functions the game runs
Web: f4_resolve.js (the beat player) called from fight4.html's playback; narrate_booth.js for the line. .exe: Fight4Resolve.gd driven by
Fight4Beats.gd / Fight4Booth.gd from Fight4Screen.gd.

## Acceptance
The red test green; the regression tests green; the stills opened; 0-diff on the rules (tests/fight4_rules_match_test.gd untouched and
green); the critic brief ready; pushed. `RESULT: tests/<x>_test.gd -> <exact pass line>` lines. Print RESOLVE2 DONE.
