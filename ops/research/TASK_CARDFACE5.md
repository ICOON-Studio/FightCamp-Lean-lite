# CARDFACE5 - the card face round 5: HIS marks first (our holo smaller, no glow, plain colours), then the critic (S597)

Kind: build (the card face in both homes). Model: claude-opus-5-5. Discipline: boxing (fight4), the same face for every deck.
START AFTER NARREXE1 PART B HAS COMMITTED; HUDC5 starts after you (one worker films the .exe fight screen at a time).
Why: his board answers 4 Dec ~01:15, all "Needs changes", with marks (ops/Feedback/2026-12-04-05..10, marked.png + marks.json):
- Q-378 cards v2 (CARDFACE3): mark 1 on the .exe THROW "COSTS 2 STAMINA": "remove the word costs ?"; marks 2-3 on the old cyan
  plate in the middle of the art: "terrible" / "terrible designin the middle of the art use different colours for damage and
  stamina"; mark 4 on the new ink figure: "why you dont make our holo smaller ?"
- Q-380 cards v3 (CARDFACE4, the glow on the hit spot of the painting): "stop using this annoying glow remove it from everywhere
  and use better effect"
- Q-379 decks (marks 2 and 5 on the deck panels): "wtf is glowing ?", "wtf again i see glow".
And the fresh critic CARDFACE4C (docs/cardface4/critic_review.md): BELONGS 7 / READS 6 / SPEED 5 (bar 7).
HIS WORDS WIN where the critic differs: the critic wants a bronze relief man on the gold medallion with an ember glow; he wants
OUR HOLO, smaller, and NO glow.
Read first: ops/research/WORKER_S566.md, this brief, the four marked.png files above (open them), docs/cardface4/critic_review.md,
docs/CARDFACE4_RESULT.md, proto/twohands/cardface.js, scripts/ui/fight4/Fight4CardFace.gd, Fight4CardArt.gd, the fight screen's
holo (the cyan body figure the fight uses: find it in fight4_hud.js holo() / the .exe holo node).

## Do (decided, Claude designer)
1. OUR HOLO, SMALL: the card's figure is the fight's own holo figure (the same drawing and cyan as the fight screen's holo), small
   (about 40 x 56 px at hand size) in the bottom-right seat, the target part lit red (head / body), a hook's arc from its side,
   an uppercut's rising stroke. No ink figure, no medallion relief, no plate across the art.
2. NO GLOW, ANYWHERE ON A CARD (DECKS3 does the deck panels and deck cards): remove every soft bloom / radial glow (the hit-spot glow on the painting, glows
   on borders, the decks panels' glowing spots - check the painting files too: if the glow is painted IN the art (CARDFACE4 /
   DECKS2 repaints), remove it from the art file or repaint without it). "Better effect" for where the punch lands: a crisp
   impact mark - 3-5 short sharp white strike lines at the landing spot, no blur, and on PLAY a 2-frame flash + 4 px shake of
   the card; nothing soft. Say every glow removed (file, line) in the result.
3. COLOURS: damage RED, stamina GREEN (his S567 rule "damage in red beside its stamina in green"), crit gold; labelled numbers
   (critic 1): small caps "DMG 7 / CRIT 27% / x12" at hand size, never three bare glyphs.
4. "COSTS" GOES: "2 STAMINA" on THROW and everywhere a cost is written.
5. No cut lines (critic 2 + HUDC4C item 2): one line, at most ~18 characters, written for the space ("next +5 crit", "+ head
   crit", "stops Trade"); the full sentence in our hover panel; green good, red risk. Corner cards the same.
6. SPEED (critic 3): no word (his S596), no flat bars - three short notches on the holo seat's rim, lit for each speed point.
7. "IN SLOT 1" off the painting (critic 5): a blue slot coin beside the cost coin, the card dimmed 30%.
8. HIT % keeps contrast on bright art (critic 6): a soft dark falloff behind the number (a shadow, not a glow).
9. Defence cards' two choices (critic 7): full-width halves on their own row, never overlapping (HUDC5 owns the answer buttons on
   the screen: you do the card's own buttons only; say which).
Both homes: web (cardface.js, version.js next number + changelog) and .exe (Fight4CardFace.gd / Fight4CardArt.gd).

## OWNED FILES
proto/twohands/cardface.js, the card CSS, version.js, scripts/ui/fight4/Fight4CardFace.gd, Fight4CardArt.gd, card art files under
proto/twohands/img/cards*/ and assets/fight4/cards*/ (glow removal only), NOT the deck panels or the kb_ / mt_ / wr_ / bjj_ / mma_ deck cards
(DECKS3 owns those, their glow included; pull main first), tests/fight4_screen_test.gd (card checks),
docs/CARDFACE5_RESULT.md, docs/cardface5/, ops/previews/s597_cardface5/. Not the screen layout (HUDC5). Godot only through
`python ops/Tools/godot_slot.py run --who cardface5 -- <cmd>` (never with timeout); stills on the hidden desktop; nothing opens on
his monitors. Own clean worktree off main. Commit by pathspec. If ArcheAge runs and RAM passes 85%, pause. Do not push the site.

## Then
The before / after sheet (web + .exe, hand size and 2x), every card of the boxing deck, a still of the hand in the fight at 1920
and his 945 window; screen test green; write docs/cardface5/critic_brief.md (BELONGS / READS / SPEED, bar 7, no fun score, his
marks quoted) and print the fresh critic command for the main session. Post the sheet:
`python ops/Tools/agent_comms.py ask "Cards v4: our holo small, no glow, red damage / green stamina - OK?" --options "OK|Needs changes" --attach <sheet>`.
Tell the main session to export. DONE line.

## Prior research
CARDFACE2-4 results, critics and his answers (Q-S294-376, 378, 380), CARDART4 (the paintings), S567 (ranges + damage beside
stamina), S593 (effects, not text).

## What would a human do?
The art lead takes the owner's red pen first, the critic second, and removes the effect the owner called annoying everywhere.

## Prefab check
Our own holo and card face.

## Feedback loops
None: the card face; the rules never read it.

## Acceptance
His four marks answered (our holo small, no glow anywhere, damage red / stamina green, no "costs"), the critic's items in, test
green, a fresh critic 7+ on BELONGS, READS, SPEED, his board answer.
