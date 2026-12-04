# RESOLVE1 - each beat resolves on screen, card against card, and the narrator speaks it as it happens (S597)

Kind: UI + presentation, both homes (web first). Model: claude-opus-5-5. Absorbs NARRATE8 (its tests are items 6-7 here).
START ONLY AFTER HUDC6 HAS LANDED ON MAIN (`git log origin/main --oneline --grep HUDC6`); rebase onto it, then onto HOLOFIX1's
phase 2 if it is in.
Owner S597 (4 Dec), on the play-by-play box (YOU WIN IT 5-0 / a list of six lines / WHY): "i dont like this as it is , i want the
text/narration to appear as it happens , how about you you play each beat and each to card are resolved like hearthstone does with
animating the cards".
Today the exchange plays its pictures, and the booth then shows the whole exchange at once as a list. He wants it beat by beat.

## The pattern (a card game's attack resolve, in our own look - no assets, sounds or layouts taken from any game)
For each beat of the exchange, one at a time:
1. The leader's card lifts from his side (his hand row for you, a face-down card from his corner for him), grows a little and slides
   to the middle of the stage, over the ring floor (never over the men's faces - feedback_nothing_near_fighters_s562).
2. The answer card comes from the other side and turns face-up as it arrives (hidden until now: the rules decide what is shown).
3. Contact: the two cards meet, a short hard shake and our strike lines (fx.js; no glow), the ring plays its picture at the same moment.
4. The result stamps on the cards: LANDED / CRIT / BLOCKED / SLIPPED / ROLLED / MISSED / TRADE, in the result's colour.
5. The damage number flies from the contact to the hit man's holo part (HOLOFIX1's picture holo), that part flashes, the HEAD / BODY
   number ticks down. Stamina green the same way for a cost.
6. AT THE SAME MOMENT the narrator's line for THIS beat types in (his ringside call: "IRON HITS YOU WITH THE JAB FOR 5" - the number
   biggest), voice line if the voice is on. One line per beat; the previous lines step up and fade (at most 3 on screen).
7. The two cards shrink into a small history chip row (the beat's result), then the next beat.
Pace about 1.4 s a beat; 1x / 2x on a button; Space skips to the end of the exchange. At the exchange end: ONE headline (the result
and the exchange's damage, "IRON WINS IT - 16 TO 6 DAMAGE") and ONE "Why:" line, then the next choice. History on H keeps every line.
The old booth list (the six-line block with the WHY under it) goes: what happened is shown as it happens.

## Do
1. Web first: a beat player module (proto/twohands/f4_resolve.js, new) driven by the exchange's own log (G.log lines: who, card,
   answer, result, dmg, crit) - the same record the rules write; wire it into fight4.html playNew (:360) / playScene (:240) /
   comboHit (:346) so the pictures and the cards play in step. Keep fight4.html under 500 lines (move code out, not in).
2. The .exe: the same in scripts/ui/fight4 (a Fight4Resolve.gd beside Fight4Beats.gd / Fight4Booth.gd / Fight4Call.gd), the same
   timings and words, from the same log.
3. The narrator words per beat come from narrate4.js / F4Narrate.gd (one beat -> one line); the WHY from NARRATE7's cause record.
4. HIS words: "leads" never "attacks" (if HUDC6 has not done it).
5. Fight moments are effects and icons, not sentences (feedback_effects_not_text_s593): the stamp and the flying number carry the
   beat; the narrator line is the one sentence.
6. (NARRATE8) THE NUMBERS ADD UP: each beat's number is the rules' number, and the beats' sum = the headline (both men). A test on
   50 seeded bouts in both homes.
7. (NARRATE8) NO BOILERPLATE WHY: in 50 bouts no WHY repeats word for word inside a round, none contradicts its headline.
8. Stills (web 1080 + 945, .exe, hidden desktop) of a beat mid-resolve (cards meeting, stamp, number in flight) and a short film of
   one exchange (the NARRATE7 film tool); open them. A fresh critic brief docs/resolve1/critic_brief.md (copies narrate3's
   critic_brief_a.md; READ + MATCH; his words above; the list to 10/10, drawn) writing docs/resolve1/critic_review.md. Do not run it.
9. Version line + changelog (no apostrophes, node --check).

## OWNED FILES
proto/twohands/f4_resolve.js (new), proto/twohands/fight4.html (playback + booth parts), proto/twohands/narrate4.js and split files,
narrate_booth.js, proto/twohands/fx.js (additions), scripts/ui/fight4/Fight4Resolve.gd (new), Fight4Booth.gd, Fight4Beats.gd,
Fight4Call.gd, scripts/rules/fight4/F4Narrate*.gd (words only), their tests, docs/resolve1/, docs/RESOLVE1_RESULT.md,
ops/previews/s597_resolve1/, version.js (one line). NOT the holo drawing (HOLOFIX1: use f4_holo.js / Fight4Holo.gd as they are),
NOT assets/fight4/men, Fight4Show.gd, Fight4RingRuns.gd, Fight4Pics.gd (the S596 session). No rules change: 0-diff on the rules.
Own worktree E:/FightCamp/wt/resolve1 off main. Commit by pathspec. Godot only through godot_slot.py; nothing opens on the monitors.

## Test command
node proto/twohands/tools/narrate_check.mjs (or NARRATE7's audit - see docs/NARRATE7_RESULT.md) + python ops/Tools/godot_slot.py run
--who RESOLVE1 -- <godot> --headless --audio-driver Dummy --path . --script res://tests/fight4_screen_test.gd

## Prior research
NARRATE1-7 results and critics, TASK_NARRATE8.md (absorbed), HUDC5/6 results, J49_MECHANICS_MEET_PRESENTATION.md (the logic layer
decides, the presentation only shows), feedback_effects_not_text_s593, feedback_nothing_near_fighters_s562, feedback_no_glow_s597.

## What would a human do?
A card-game UI designer resolves one interaction at a time so the eye can follow it: card, contact, result, number, then the next.

## Prefab check
fx.js strike lines and shake, the ringside call (Fight4Call.gd / comboHit), NARRATE7's cause record, the film tool.

## Feedback loops
None (presentation; the rules are untouched).

## Acceptance
Both homes resolve beat by beat with the line as it happens; the two NARRATE8 tests green on 50 seeds in both homes; screen tests
green; stills + film opened; the critic brief ready; pushed; print RESOLVE1 DONE.
