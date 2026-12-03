# CARDFACE3 - the card figure redone to his evening note: ink figure, no speed word (S597)

His note (3 Dec evening, on CARDFACE2): "the holo is terrible looking compared to the background art , one says fast which is speed
the other says mid wihch range , it is confusing to the player to understand those like that".

Sheet (before / after, web and game, 2x zoom): **docs/cardface3/sheet.webp** (png: ops/previews/s597_cardface3/sheet.png).
All 22 cards before / after on the web: docs/cardface3/all_cards.webp. Stills: docs/cardface3/web_lead_1080.webp,
web_answer_945.webp, exe_lead_1080.webp, exe_answer_1080.webp.

## What changed (both homes: web proto/twohands/cardface.js, game scripts/ui/fight4/Fight4CardFace.gd + Fight4CardArt.gd)
- **No speed word anywhere on a card.** FAST / MID / SLOW is gone, and so are the words beside the defence figures (GUARD, HIGH,
  SLIP...): the card's name already says them.
- **Speed = 1-3 gold chevrons** beside the figure: 3 lit = fast (Jab, Stiff Jab, Body Jab), 2 = medium (Cross, hooks, Body
  Cross), 1 = slow (Overhand, Uppercut). The unlit ones show dark, so you always see "out of 3". Hover: web "Speed: fast /
  medium / slow"; the game card's hover help now reads "SPEED fast (3 of 3 chevrons)". Defence, step and feint cards have no
  chevrons.
- **The figure is drawn like the card itself**: a solid dark ink silhouette with a thin gold rim (the gold of the cost coin and
  the card border, #ffc83a), small (34 x 50 px), standing in the **bottom-right corner of the painting just above the name**. No
  cyan, no wireframe, no glowing plate behind it.
- **Only the part hit glows**, in the power colour as before (yellow light / orange medium / red heavy). A defence lights what it
  covers in blue, a step lights the legs in green, the feint shows the part he looks at as a dashed purple outline. Where the head
  was (slip, roll) or where the man stood (steps) shows as a dashed gold outline.
- The star-shaped impact spark is gone: the lit part says where it lands, and the spark was one more sticker on the painting.
- Game only: the dark strip at the bottom of each card is back to a shorter height (150 / 176 px, was 184 / 206), because there
  is no plate to sit on any more and more of the painting shows.

## Stills, opened at full size (what I saw)
- **Web, fight page at 1920x1080 (your lead)**: every card in the hand has the ink figure in its bottom-right corner, just
  above the name. The gold rim reads as the same gold as the HIT box border and the cost coin, so it looks like part of the card,
  not a widget. Jab and Stiff Jab light the head yellow with 3 chevrons; Cross lights the head orange with 2; Left Hook and Check
  Hook light the side of the head; Body Jab and Body Cross light the gut. Feint is a dashed purple figure; Guard lights head and
  body blue. Nothing covers the fighters in the paintings.
- **Web, answer window at 1920x945**: Block / Slip-Roll / Trade cards keep the figure (a bit smaller, 27 x 40) clear of the answer
  buttons and the name.
- **Game (.exe) 1920x1080, your lead and the answer screen** (hidden desktop, tools/fight4_still.gd): the same figure and chevrons
  in the same place on all 9 hand cards and all 6 answer cards; the Trade card shows 2 chevrons; nothing cut at the bottom.
- At 2x zoom both homes match: same ink, same rim, same lit parts, same chevrons.

## Checks
- tests/fight4_cardface_test.gd (updated for chevrons, no words): `CARDFACE figures=23 failures=0` (every punch lights the right
  part in the right power colour with the right number of chevrons; every defence / step / feint has its figure and 0 chevrons;
  the chevron control draws).
- tests/fight4_screen_test.gd on the final files: `FIGHT4_SCREEN failures=0 exchanges=16 rounds=2`, `CARDS painted=9 missing=0
  corners_bad=0`.
- Web, played like a player (ops/previews/s597_cardface3/cf_play.py, headless Edge): 3 bouts (2 at your 1920x945, 1 at 1080) -
  **0 page errors, 0 console errors, 0 404s, no card part cut**; 738 of 756 cards with a figure (the other 18 are the three
  corner cards, which have none on purpose). The script still reports the same things it reported for CARDFACE2, none of them on
  the cards: the narrator pop-ups (`npb pop` / `chs pop`) 16-24 px past the right edge in the react window (NARRATE3's area),
  the lead screen 4 px below the stage (HUDC2's layout), and once 3 paintings not loaded yet under server load.
- node --check on cardface.js and version.js: clean. Web version **v0.597.6** with its changelog line.

## Critic - NOT RUN (needs the main session)
The brief is ready: **docs/cardface3/critic_brief.md** (CRITIC_PACK first; it scores BELONGS / READS / SPEED, gives the list
to 10/10 and a drawn 10/10; bar 7 on BELONGS). It could not run from this console: the Agent SDK tool (ops/Tools/sdk_run.py)
is broken because Python packages are missing. I installed `typing_extensions`, which got one step further. It then needed
`anyio` and `httpx2` (mcp's dependencies), and the permission check blocked installing more packages, so I stopped there.
**Main session: run the critic brief** (or fix the Python packages so sdk_run.py works for workers again).

## Decided (and why)
- Chevrons, not dots: in S595 you said "wtf is this" about three dots next to LIGHT. Chevrons point forward, so they read as speed,
  and they are gold like the card's own trim. No number beside them, because the S596 decision says no word beside the figure.
- The figure goes on the painting, above the name, at the bottom-right. That corner is free on every card: the cost coin is
  top-left, HIT / CHANCE is top-right, and the fighters stand in the middle of the paintings.
- No corner plate behind the figure: the gold rim alone keeps the figure readable on a dark or a bright painting (checked at 2x).

## Board
Q-S294-378 "Cards v2: ink figure, no speed word - OK?" (OK | Needs changes), with docs/cardface3/sheet.webp attached.
(The question is in ops/AgentComms/questions.json in the working tree. I did not commit that file, because other workers write to
it. The main session commits it with the board files.)

CARDFACE3 DONE
