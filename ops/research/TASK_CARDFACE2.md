# CARDFACE2 - the fight cards: a small body holo shows where a punch hits / what a guard covers, game fonts (S597)

Kind: build (cards, both homes). Model: claude-opus-5-5. Discipline: boxing (fight4).
HIS MARKS (board, 3 Dec; open each marked.png - ops/Feedback/2026-12-03-10 supersedes -09, and -08 mark 4):
- -10 mark 1 (on the "FAST · HEAD" line of the Left Jab card): "REPLACE THIS WITH A SMALL HUMAN POSE HOLO AND HIGHLIGHT THE
  ARE THAT IT HITS and power maybe with colour".
- -10 mark 2 (on the Guard card's "DEFENCE" line): "same here consistent show which part of body it defends".
- -10 marks 3 + 4 (on the HIT % box and the card name strip): "can you change the text fonts something more glamorous game-like".
- -08 mark 4 (on the holo HUD's header text): "better fonts please and headers".
His card look is B, full art (Q-S294-371). Animated cards (Q-S294-375) are still open: do not animate anything here.
Read first: ops/research/WORKER_S566.md, this brief, the marked.png files above, docs/HUDC1_RESULT.md (look C type and the holo),
docs/CARDANIM1_RESULT.md (the sheet he marked), proto/twohands/fight4_hud.js `pcard`, scripts/ui/fight4/Fight4CardArt.gd,
Fight4Holo.gd / BodyHolo (the holo figure we already draw - reuse its look, small), assets/fonts (Barlow, Bebas Neue: OFL).

## Do
1. The mini holo: a small standing body figure (~44-56 px tall on a hand card, same cyan holo style as the plates) in the slot
   where "FAST · HEAD" sits today. A punch card lights the part it hits (head / body; an uppercut the chin, a body hook the
   ribs side) and its POWER as the light's colour (decide a 3-step scale from the card's damage: e.g. pale yellow / orange /
   red, the same scale on every card; the speed word FAST / MID / SLOW stays as a small word beside it). A defence card lights
   what it covers (Guard: head + body front; block low: body; slip / roll: the head moving, an arrow-free shape) in the defence
   blue. Feint / move cards: the figure with the part he wants the other man to look at, dashed. Hover keeps the full numbers.
2. Game fonts: ONE display family for card names, the HIT / STOPS number and the plate headers, heavy and condensed like the
   look C mock (italic slant for names and big numbers, upright for small labels). Prefer an OFL font we have (Bebas Neue,
   Barlow Condensed/Black) or add one OFL font (name its licence); no system fonts. Same family in both homes.
3. Web first (his brother plays the web): a new module proto/twohands/cardface.js (holo figure SVG + font CSS) and a demo page
   cardface.html with all 21 cards before / after. The hook into fight4_hud.js `pcard` ONLY after NARRATE3 has committed
   (it owns fight4_hud.js now) - check `git log -1 --grep=NARRATE3`.
4. .exe: Fight4CardArt.gd (+ the font in Kit tokens for card + plate headers) ONLY after FIGHTNET2 has committed (one worker
   on the .exe fight screen at a time); stills on the hidden desktop via tools/fight4_still.gd, tests/fight4_screen_test.gd green.
5. A sheet (before / after, 1920 wide) of the hand in both homes, post it: `python ops/Tools/agent_comms.py ask "Cards: the
   small body holo + new fonts - OK?" --options "OK|Needs changes" --attach <sheet.png>`.

## OWNED FILES
proto/twohands/cardface.js (new), cardface.html (new), fight4_hud.js `pcard` hook (after NARRATE3), version.js (after NARRATE3),
scripts/ui/fight4/Fight4CardArt.gd + Fight4Kit.gd font tokens (after FIGHTNET2), assets/fonts/ (one new OFL font max),
docs/CARDFACE2_RESULT.md, ops/previews/s597_cardface2/. Not: core/*.mjs, scripts/rules/fight4 (no rules change), site/*.
Godot only through `python ops/Tools/godot_slot.py run --who cardface2 -- <cmd>` (never with `timeout`). Commit by pathspec.

## Prior research
CARDFRAME1 / CARDART3-4 results (look B), HOLOHUD1/2 results (the plate holo), docs/HUDC1_RESULT.md ("small text is crisp":
slanted type under 22 px blurred - keep small labels upright).

## What would a human do?
Card games mark the target on a tiny body diagram (fighting games' hit-zone icons, Hearthstone keyword icons): the eye reads
the picture, not the word.

## Prefab check
Our own holo figure; OFL fonts only.

## Feedback loops
None: card faces only.

## Acceptance
All 21 cards in both homes show the mini holo with the right part lit and the power colour, the new font, nothing cut at
1080 or his 945 window; fight4_screen_test green; 0 console errors over 5 page bouts; the board question with the sheet.

## OWNER, 3 Dec evening (to the S596 session, on a still of the Body Jab and Cross cards) - DO THIS BEFORE YOU FINISH
"the holo is terrible looking compared to the background art , one says fast which is speed the other says mid wihch range , it is
confusing to the player to understand those like that"
Decided (S596, Claude as designer):
1. NO SPEED WORD. "MID" is a range word everywhere else (CLOSE / MID / LONG tabs), so FAST / MID / SLOW goes. Speed shows as 1-3
   small speed pips (or chevrons) in the card's own gold, with a tooltip "Speed: fast / medium / slow". No word beside the figure.
2. THE FIGURE MATCHES THE CARD ART, NOT A HOLOGRAM. No cyan wireframe outline on a painted card. Draw it as a solid dark ink
   silhouette (the card frame's dark) with a thin gold rim like the card border, small, in the corner; only the part hit glows in
   the power colour (defences: the covered part in the defence colour). Same in both homes (cardface.js + Fight4CardFace.gd).
3. Check it on a still of the hand at 1920x1080 next to the painted art before you call it done; open the still yourself.
