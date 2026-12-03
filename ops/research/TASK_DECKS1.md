# DECKS1 - the DECKS page: one simple panel per discipline deck, our own art (owner S597)

Kind: build (web page first, then the .exe screen). Model: claude-opus-5-5. Discipline: all decks (a menu, no rules change).
Why: owner S597, with a reference screenshot of a staff page from a mobile sports manager (six panels in a 3 x 2 grid: a red title
band, a big picture, a portrait card, a grey status bar, and one panel with a fanned stack of three cards over a green BROWSE
button): "need to build a page with some simple panels like attached picture that will have the decks for boxing,
kickbox,karate,bjj,wrestling etc use images from each one with our art". The screenshot is a LAYOUT reference only: copy nothing of
its art, words or brand.
Read first: ops/research/WORKER_S566.md, this brief, docs/CARDART4 result (how our card paintings are made: OUR rig posed and
repainted in look B's style - never a text-prompt picture, memory feedback_card_art_from_our_poses_s591), proto/twohands/cardface.js,
proto/twohands/core/fight4m_data.mjs (which kick / wrestling / ground cards exist and their switches), tools/kick_sheet.gd,
tools/bjj_mat_still.gd, tools/pics2d_anim*.gd.

## The page (decided, Claude designer)
1. A 3-wide grid of panels at 1920x1080 (2 rows; a third row scrolls if needed), fits his 945 window too. Each panel: a coloured
   title band with the deck name (BOXING, KICKBOXING, MUAY THAI, KARATE, WRESTLING, BJJ, MMA - add or drop by what the rules
   really hold); one big painting of that discipline's signature moment with OUR two men (boxing: a cross landing; kickboxing: a
   head kick; muay thai: a clinch knee; karate: a reverse punch from a long stance; wrestling: a double-leg; BJJ: a guard / an
   armbar on the mat; MMA: a takedown against the fence or the cage-less ring we have); a fan of three real card faces of that
   deck (cardface.js, the same face as in the fight); a status bar ("24 cards - READY" / "COMING SOON" in plain words); one
   button (PLAY opens the fight with that deck; BROWSE shows every card of the deck in a grid). Little text (owner S545); details
   on hover in our styled panel (never a default tooltip).
2. A deck the rules do not hold yet (karate today) shows its panel honestly: the painting, "COMING SOON", the button greyed with
   the plain reason on hover. Never fake a deck.
3. ART: one painting per discipline made from OUR rig (kick_sheet.gd / bjj_mat_still.gd / pics2d on the hidden desktop, our
   men's look), repainted in look B's style as CARDART4 did; if the repaint service has no credit left, use our toon render as
   is (it IS the fight's art). Kick / knee / grapple cards without a painting get one the same way (a short list in the result).
   One windowed render at a time: the SHARPMEN render chain is windowed - wait for it (no windowed Godot running) first.
4. The web page: proto/twohands/decks.html (+ decks.js), a button on index.html and on the ops board's jump list. Then THE .EXE:
   TITLE > DECKS, a new scene scripts/ui/decks/ (DecksScreen.gd, one panel scene) with the same panels and the same pictures
   (assets/decks/), PLAY into the fight screen with that deck where the .exe has it.

## OWNED FILES
proto/twohands/decks.html, decks.js, proto/twohands/img/decks/, the index.html link line, version.js (next free number),
scripts/ui/decks/, assets/decks/, the title menu entry line, tests/decks_screen_test.gd, docs/DECKS1_RESULT.md, docs/decks1/,
ops/previews/s597_decks1/; new card paintings in img/cards* only for cards that have none. Not the fight screens (HUDC4,
NARREXE1, NARRATE6, CARDFACE4B own them), no rules change. Godot only through `python ops/Tools/godot_slot.py run --who decks1
-- <cmd>` (never with timeout); stills on the hidden desktop; nothing opens on his monitors. Own clean worktree off main (main holds
SHARPMEN's uncommitted pictures). Commit by pathspec. If ArcheAge runs and RAM passes 85%, pause. Do not push the public site.

## Then
A sheet of the page (web 1920x1080 + 945, the .exe still), decks_screen_test green (every panel present, no panel cut by the
1080 bottom - BOUNDS, its picture loaded, the buttons wired), 0 console errors on the page. Post the sheet:
`python ops/Tools/agent_comms.py ask "Decks page: OK?" --options "OK|Needs changes" --attach <sheet>`. Print for the main session
the command for ONE fresh critic (CRITIC_PACK + CRITIC_ACCESS first; READS, BELONGS, MATCH to his reference layout; bar 7; no fun
score). DONE line.

## Prior research
CARDART3-4 (look B, our rig repainted), CARDFACE3-4 (the card face), the S544 / S545 rules (a decision screen is a scene, cards
not rows, little text), KICKSPEC / GRAPPLEMAP (the decks' cards).

## What would a human do?
A sports manager's menu: a tile per area, a picture that says it at a glance, the status in one line, one button.

## Prefab check
Our own art and card faces; the layout idea only from his screenshot.

## Feedback loops
None: a menu; the rules never read it.

## Acceptance
The page in both homes, a painting per discipline from our rig, real cards in each fan, honest COMING SOON, test green, a fresh
critic 7+, his board answer.
