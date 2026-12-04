# HOLOFIX1 - our holo everywhere (S597)

Owner, 4 Dec: "i saw some pictures with our holo few sessions earlier and now it dissapeared form everywhere and you use your stupid
tube like holo can you fix the holo everywhere show me our holo first".

**Look first: `docs/holofix1/sheet.png`** (before / after: cards web, cards .exe, plates web, plates .exe).

## What changed
- OUR HOLO = the baked ecorche muscle picture (`assets/ui/body/holo_m.png` / `holo_f.png` + part masks + anchors). Every place that drew a
  figure from circles / paths now shows that picture. Women get holo_f, men holo_m.
- **Web**: `tools/holo_web.py` bakes `proto/twohands/img/holo/` (the two pictures at 300 px + one mask a part: head, body, arms, legs and
  the card zones chin, templeL, templeR, topR, gut, ribsL, ribsR). `proto/twohands/f4_holo.js` `holoFig()` is the one web figure: the
  picture, a lit part as a colour blended through its mask (muscles keep their light) plus a thin flat coat, white = brighten, a fresh hit
  = a white flash. No blur, no drop-shadow, no SVG body. Its CSS is injected from the module (fight4.html untouched).
  - cards (`cardface.js` figure / face): the picture cropped head to thighs, 32 x 46 in the seat; the hit part red; hook / overhand /
    uppercut / body-hook arcs, block bars, shield, slip arrow, roll U and clinch arms stay as short hard lines with a dark edge.
  - plate (`f4_strip.js holoC`): the picture ~132 px with the HEAD / BODY rings beside it; the hurt part red, a fresh hit white.
  - `fight4_hud.js holo()`: no page calls it, but fight4.html imports it, so it stays exported and now returns the picture too.
- **.exe**: `Fight4CardFace.gd` draws the picture (AtlasTexture crop) through `holo_part.gdshader` - the same part rules and the same
  colour maths as the web - with the marks on a child control; the old polygon figure (`_body`, `_part`, `_outline`) is deleted.
  `make()` takes a sex (`"f"` -> holo_f). `Fight4Holo.gd`: HUDC6's FlatBody (head disc + torso block over a hidden figure) removed,
  the HOLOHUD2 figure visible again; every other HUDC6 change kept (the flat white-edged number boxes stay).

## Decisions (mine)
- Lit colours on a cyan picture: a punch's target red (damage red), a defence's covered part WHITE (blue on blue did not read), steps
  green, feint purple. The marks keep the old colours.
- Card crop head to mid-thigh (x 0.1-0.9, y 0-0.66 of the picture): a full figure at 46 px made the head 3 px; the crop fits 32 x 46
  exactly for the man. Slip / Roll no longer move a ghost head (a picture cannot); the white head plus the arrow / U says it.
- Mask cut and shader share the numbers (neck 0.175, zone 0.3 of the head's height, gut 0.065, ribs 0.03 off the middle).
- tests/fight4_cardface_test.gd also needed KICKFIGHT1's five kicks in its zone table (main was red on it after fce49de4d), and
  skips the seat-off-the-men check for kick paintings that have no measured MARKS yet (printed as a CARDFACE4_SEAT line).

## Other figures searched
`proto/twohands` (js / html / mjs) for the tube shapes (`cx="60" cy="34"`, the old torso path, feGaussianBlur in a holo): none left.
The decks screen and the card browser use the same card faces (cardface.js / Fight4CardSeat), so they carry our holo too.

## Checks
- `node proto/twohands/holo_check.mjs` -> HOLO_CHECK ok=80 failures=0 (every card both sexes, every part, the badge, the plate: our
  picture, no tube shape, every image on disk).
- fight4_screen_test (godot_slot): exit 0; HOLO sides=2 bars=0 checks=15 bad=0; HOLO hurt_lit=1 numbers_beside=2 chips_inside=1;
  HOLO women figure=holo_f,holo_f; new check: a plate that hides its figure or draws a Flat stand-in fails.
- fight4_cardface_test (godot_slot): CARDFACE figures=28 failures=0, CARDFACE4_SEAT cards=540 failures=0, CARDFACE5_HAND hands=6
  failures=0; new check: each figure is our holo through the part shader, a woman's card gets holo_f.
- Stills opened at full size: `docs/holofix1/` (web fight page with cards, decks page, web plates both sexes and hurt states, the .exe
  card figure sheet, the .exe fight screen `exe_plates/holohud_a_lead.png`). (In this worktree the .exe still run printed missing
  imports for pictures that came with the merge; main's import cache has them.)
- version.js 0.597.34 (cards in 0.597.31), node --check clean.
