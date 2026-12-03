# HUDC1 - the fight screen in look C "bold arcade" (his pick), with the full-art cards and the holo fighter, web AND .exe (S597)

Kind: build (screen). Model: claude-opus-5-5. Discipline: boxing (fight4).
HIS PICK, NOT BUILT: board Q-S294-373 "Fight screen look: which one?" -> "C bold arcade" (3 Dec 01:03). S597, on
http://127.0.0.1:8797/fight4.html: "the fight not looking good here the window they fight is way too small why is that ?",
"i have seen better versions since this", "i wan tthe best hud version we have", "i do not see any of the changes i have
requested . no ful art cards no holo". His brother plays the WEB page (public test site), so the web page gets it FIRST.
Read first: ops/research/WORKER_S566.md, this brief, docs/HUDFX1_RESULT.md (+ critic reviews in ops/research/hudfx1/),
ops/previews/s596_hudfx/mock/C_arcade_*.html/.png (THE TARGET: a, b, c frames), ops/research/hudfx1/MOTION_C_arcade.md,
ops/research/hudfx1/dir_C_arcade.py, AgentComms/board_attach/Q-S294-373_0_hudfx1_sheet.png (row C).

## The target, from the C frames
The ring picture fills the whole 1920x1080 screen behind everything (men big, ~half the screen height - today they are a
small window). Top: name plates SILK / IRON in slanted bold type, the holo fighter (head/body numbers on the body) at
each top corner, stamina + guard pips, the R1 / EXCH badge in the middle, YOUR LEAD ribbon. Bottom: the hand of FULL-ART
cards (look B, his pick Q-S294-371: the painting is the whole card, family-colour frame, cost top-left, HIT top-right, name
+ DAMAGE / CRIT strip) over a dark gradient, the THROW / YOUR LEAD button big and yellow, range tabs CLOSE / MID / LONG.
After an exchange: the exchange's cards as a row of pictures + a BIG slanted line ("HE MISSED A HEAVY PUNCH", "2 HITS -19
HEAD"). A crit: "CRIT!" slab. Effects stay BEHIND the men (S596 rule); nothing written on the fighters (S562).


## HIS MARKS ON THE HOLO + THE LEAD ARROWS (S597, ops/Feedback/2026-12-03-01..03 and -06, open each marked.png) - phase 2 must answer each
1. "move the pointer and line next to the body not inside" (the BODY line ends inside the torso) and 2. "same here not in his
   face" (the HEAD line ends in the face): in look C the numbers sit on the figure as in his C mock; if any pointer line stays,
   it ends BESIDE the body part, never on it.
3. "some better gauges here maybe instead of text" (STAMINA 30 of 31 / GUARD 6 of 6): gauges as in the C mock (pips / bars that
   tween, S-rule animated meters), the number small beside.
4. (-06, the .exe lead chevrons across the ring) "arrow colour matches fighters ? can the arrows be replaced with like a punch
   thrown to the direction ? it looks cheap effects": no chevron arrows; the lead is shown by a short punch-thrust effect in
   the leading fighter's colour toward the other man, BEHIND the men (S596 rule), plus the YOUR LEAD ribbon of look C.
The web page (phase 1) already has numbers on the figure and stamina pips; check it against 1-4 too and fix what remains
in fight4_hud.js only AFTER NARRATE2 has committed (it owns the file now).

## OWNED FILES
Phase 1 (web, now): proto/twohands/fight4.html, fight4_hud.js, fight4_layers.js (layout numbers only), version.js,
proto/twohands/img/cards_b/ (new: the look-B paintings copied from assets/fight4/cards_b as .webp), proto/twohands/img/holo/
(new, if the holo needs pictures), docs/HUDC1_RESULT.md, ops/previews/s597_hudc1/.
Phase 2 (.exe) ONLY AFTER EXCHFLOW2 HAS COMMITTED (one worker edits the fight screen at a time): scripts/ui/fight4/* layout +
Kit tokens for look C (Fight4CardArt and Fight4Holo already exist - reuse them), tests/fight4_screen_test.gd.
NOT yours: site/*, agent4.html, watch4.html (FIGHTNET1). NARRATE1 starts on fight4.html after your phase 1 commits.
No rules change (core/*.mjs, scripts/rules/fight4 untouched).

## Do
1. Phase 1 - web: rebuild fight4.html's layout to look C at 1920x1080 AND at his browser size 1920x945 (both in the C
   mocks); the full-art cards from the Godot paintings (assets/fight4/cards_b, Fight4CardArt.gd's layout as the spec);
   the holo fighter at the top corners (Fight4Holo.gd / BodyHolo.gd as the spec; HOLOHUD2's "hurt part lit whole").
   The men's layers are drawn larger: check the layer pictures' resolution holds at the new size (say if any blur).
   Version line + changelog. Play a whole bout in the built-in browser at 1920x945 like a player; stills next to the
   C mock frames (a, b, c) in docs/HUDC1_RESULT.md; then make_site-ready (no new file types the public server refuses).
2. A fresh Opus critic scores the screen against the C mocks (match 1-10, what is missing to reach 10). Bar 8; up to 2 rounds.
3. Phase 2 - .exe: the same look in the Godot fight screen (TITLE > NEW FIGHT and career bouts), stills on the hidden
   desktop via tools/fight4_still.gd, the parse gate + tests/fight4_screen_test.gd green, then tell the main session to export.

## Prior research
HUDFX_STUDY_S596.md, docs/HUDFX1_RESULT.md (critic scores), CARDFRAME1 / HOLOHUD1 / HOLOHUD2 results, THINKLIFE5_RESULT
section 5 item 1 (the men's size and spacing waited on this pick).

## What would a human do?
Build to the approved mock pixel by pixel, then play it.

## Prefab check
Our own art and mocks only.

## Feedback loops
None: layout only.

## Acceptance
Stills beside the C mocks, critic match 8+, a whole bout played at 1920x945 with no console error, version line; phase 2 the
same in the .exe stills.
