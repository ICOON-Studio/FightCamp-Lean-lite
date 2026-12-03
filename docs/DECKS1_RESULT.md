# DECKS1 - the DECKS page: one panel per discipline deck, our own art (S597)

Brief: ops/research/TASK_DECKS1.md. Owner S597 (with a reference screenshot of a mobile sports manager's staff page): "need to build
a page with some simple panels like attached picture that will have the decks for boxing, kickbox,karate,bjj,wrestling etc use
images from each one with our art". The screenshot was used for the layout only (a colour title band, a big picture, a status bar,
a fanned stack of cards over a green BROWSE button); nothing of its art, words or brand.

## What he gets
- **Web**: `proto/twohands/decks.html` (+ `decks.js`, data `decks_data.mjs`), v0.597.11. A button "THE DECKS" on the ops board's jump
  list (127.0.0.1:8787, ops/Tools/opsboard/roadmap.html PAGES) and a "Decks" link on index.html.
- **.exe**: TITLE > DECKS (`scripts/ui/decks/DecksScreen.gd`, one panel `DeckPanel.gd`, cards `DeckCards.gd`, data `DecksData.gd`).
- Seven panels, four a row, all on one 1920x1080 screen (his 1920x945 window too): BOXING, KICKBOXING, MUAY THAI, WRESTLING, BJJ, MMA,
  KARATE. Each: the colour band with the name, our painting, a fan of three real cards of the deck (the fight's own card face), the
  status bar ("22 CARDS READY") and PLAY. Click the fan: BROWSE, every card of the deck by kind (punches, kicks, knees, grapples,
  submissions...), the fight's card face with its numbers. Hover anything: our styled panel, never a default tooltip.

## Decisions (Claude, designer)
- **Four a row, not three** (the brief said 3 x 2 with a scrolling third row): seven decks fit one screen at four a row, so nothing
  scrolls and every deck is seen at once. Under 1700 px wide the web page drops to three, under 1300 to two.
- **Honest status**: BOXING is READY (PLAY opens fight4.html / the .exe's fight screen). KICKBOXING, MUAY THAI, WRESTLING, BJJ and
  MMA are IN TESTING: their rules are built and bot-tested (core/fight4m_*) but no fight screen deals those cards yet, so PLAY is grey
  and says so on hover; BROWSE works. KARATE is COMING SOON: no rules, no cards (three card backs), PLAY grey with "There are no
  karate rules yet". No deck is faked.
- **Decks read live from the rules** (`decks_data.mjs`): boxing = fight4's punches + its 11 defences / moves (22); the others from
  fight4m's CARDS, a card switched off in TUNE left out (the map cards, TUNE.map 0): kickboxing 12 (punches + 4 kicks + knee),
  muay thai 18 (+ knee to the head, elbow, the tie-up, pummel, frame off, knee the shot), wrestling 9 (the wrestle cards), BJJ 6
  (the jiu-jitsu cards), MMA 34 (all). The .exe's copy `scripts/ui/decks/DecksData.gd` is WRITTEN by `node proto/twohands/decks_data.mjs`
  (re-run it after a rules change); the test checks the boxing count against F4Data.

## The art (our rig, repainted in look B - never a text-prompt picture)
Source frames: our own boxers in our own ring, the KICKCLIPS2 renders already on disk (`tools/kick_sheet.gd`, E:/FightCamp/tmp/kickclips2:
every kick / knee / elbow / takedown clip he owns played on OUR rig, side camera, with the second man as the target or the pair's
victim) and, for boxing, the pics2d frame `blue_cross_landed_r2` (proto/twohands/img/anim). **No new windowed render was needed**, so
nothing waited on or disturbed the SHARPMEN render chain. Cropped (panel 1.4:1, card 2:3) and repainted with
`ludo image edit` in CARDART3/4's painted style line, no reference image, a MOVE line per picture; 4 takes each; every take seen on a
2x2 sheet, the pick opened full size. Work files: E:/FightCamp/wt_tmp/DECKS1 (crop.py, paint.py, grid.py, save.py, raw/, pose/).

| painting | source frame | pick | reads as |
|---|---|---|---|
| boxing | pics2d blue_cross_landed_r2 | v1 | straight right flush on the chin |
| kickboxing | kickclips2 roundhouse_2 | v2 | a high roundhouse in a kickboxing ring |
| muay thai | kickclips2 close/knee_2 | v1 | clinch knee to the body |
| wrestling | pairs_v takedown_stand_attacker_1 | v3 | the shot at the legs |
| bjj | pairs_v takedown_stand_attacker_5 | v4 | top man in the bottom man's guard |
| mma | pairs_v takedown_stand_attacker_3 | v1 | landed on top after a takedown |
| karate | kickclips2 side_kick_3 | v2 | side kick in white gis (karate has no rules yet) |

New card paintings (cards that had none, the ones the fans show), 384x576 in proto/twohands/img/cards_b and assets/decks/cards:
Low Kick (lowk v3), Body Kick (bodyk v1), Head Kick (headk v3), Knee (knee v4), Knee to the Head (hknee v2), Elbow (elbow v2),
Takedown (shot v3), Tie Up (tie v3), Body Lock (lock v1), Pull Guard (pull v1), Triangle (gsub round 2 v2), Arm Lock (tsub v2).

Known flaws: the repaint did not keep my colour swap everywhere - in several kick cards the light-skinned man in red is the one
kicking (the card says the move, not whose corner); Head Kick lands on the raised glove (a high kick at the guard, not clean on the
head); the triangle round 1 (4 takes) drew a guard, round 2's v2 reads as a man folded into the guard, not a locked triangle;
the BJJ panel is a guard, not the armbar the brief named (no ground submission render exists - a mat render via bjj_mat_still.gd is
the next step if he wants it). Cards of the decks with no painting yet show a blank card (the hover says "No painting yet"):
Teep, Pummel, Frame Off, Knee the Shot, Trip, Ground Punch, Punch from Below, Body Shot, Hold and Hit, Pass, Reverse, Squeeze,
Stand Up, Frame, Get Up and the rest of the ground cards - each can be painted the same way from the kickclips2 / pairs_v frames.

Credits: Ludo 20 jobs x 4 takes x 0.5 = 40 credits (278.01 -> ~238).

## Evidence
- Web (headless Edge, 1920x1080 / 1920x945 / 1360x633): 0 console errors, every picture loaded, BROWSE boxing 22 cards, karate's
  grey PLAY says its reason - docs/decks1/web_*.png.
- .exe (`tests/decks_screen_test.gd` -> `DECKS_SCREEN failures=0`): 7 panels, every painting loaded, every fan card painted (karate:
  backs), BOUNDS ok at 1920x1080 and his 1920x945, PLAY open only on boxing and it opens Fight4, BROWSE shows every card of each deck
  (boxing 22/22, MMA 34/34...), 0 built-in tooltips, the boxing count equals the rules (22). Stills on the hidden desktop
  (`tools/decks_still.gd`): docs/decks1/exe_decks.png, exe_browse_boxing.png, exe_browse_mma.png. Review sheet: docs/decks1/decks1_sheet.png
  (also ops/previews/s597_decks1/).
- The pictures load in a checkout that has not imported them yet (`DeckPics.gd` reads the raw webp), and export_presets.cfg's
  include_filter now carries assets/decks/* so the .exe has them.

## For the main session
- Critic command and board question: at the end of this run's report.

DECKS1 DONE
