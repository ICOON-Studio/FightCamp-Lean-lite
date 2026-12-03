# CARDFACE3 - the card figure redone to his evening note: no speed word, an ink silhouette that matches the painted art (S597)

Kind: build (cards, both homes). Model: claude-opus-5-5. Discipline: boxing (fight4).
CARDFACE2 (e93ecf4eb, docs/CARDFACE2_RESULT.md) finished on the FIRST design and missed the section "OWNER, 3 Dec evening" in
ops/research/TASK_CARDFACE2.md. His words: "the holo is terrible looking compared to the background art , one says fast which is
speed the other says mid wihch range , it is confusing to the player to understand those like that". Board Q-S294-376 = Needs
changes. Read first: ops/research/WORKER_S566.md, this brief, TASK_CARDFACE2.md (whole, the evening section is the spec),
docs/CARDFACE2_RESULT.md, docs/cardface2/sheet.webp (what he rejected), proto/twohands/cardface.js, scripts/ui/fight4/Fight4CardFace.gd.

## Do (the evening section, in both homes)
1. NO SPEED WORD anywhere on the card (FAST / MID / SLOW gone: MID is a range word). Speed = 1-3 small gold pips / chevrons
   in the card's own gold, tooltip "Speed: fast / medium / slow".
2. THE FIGURE MATCHES THE CARD ART: a solid dark ink silhouette (the card frame's dark) with a thin gold rim like the card border,
   small, in the corner; no cyan, no wireframe. Only the part hit glows in the power colour (pale yellow / orange / red as now);
   a defence card lights the covered part in the defence colour.
3. A 1920x1080 still of the hand next to the painted art in BOTH homes (web: headless Edge / built-in browser; .exe: hidden
   desktop tools/fight4_still.gd); OPEN each still yourself at full size and say in the result what you saw. A fresh critic
   (one Opus, CRITIC_PACK first) scores "does the figure belong to the painted card" 1-10 with its list to 10; bar 7.
4. Post: `python ops/Tools/agent_comms.py ask "Cards v2: ink figure, no speed word - OK?" --options "OK|Needs changes" --attach <sheet>`.

## OWNED FILES
proto/twohands/cardface.js, cardface.html, version.js (+ changelog), scripts/ui/fight4/Fight4CardFace.gd, Fight4CardArt.gd (the
figure's place only), docs/CARDFACE3_RESULT.md, docs/cardface3/, ops/previews/s597_cardface3/. HUDC2 owns the rest of the .exe
fight screen: do not edit its files. Godot only through `python ops/Tools/godot_slot.py run --who cardface3 -- <cmd>`.
Commit by pathspec. The owner may be playing a game on this PC: one Godot job at a time.

## Prior research
docs/CARDFACE2_RESULT.md, CARDFRAME1 / CARDART3-4 (look B), memory: never call a picture good from a thumbnail.

## What would a human do?
Draw the icon in the card's own ink and gold, like the cost and HIT badges, so it reads as part of the card.

## Prefab check
Our own figure.

## Feedback loops
None: card faces only.

## Acceptance
No speed word on any card; the ink figure in both homes; stills opened and described; critic 7+; the board question with the sheet.
