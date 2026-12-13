# VIDEO1 - his video "I Built & Shipped (ANOTHER) Unreal Game ... in 3 Days" (S625, 13 Dec)

His question: "studying this video can help us in our current situation ?" https://www.youtube.com/watch?v=3K_fHL6gmEU (17:46, whole
transcript read in the built-in pane; the pictures were not watched). A wild west arcade shooter in Unreal, made in five steps:
idea, art direction (four looks of the same moment), grey test room, one finished level, then polish. An advert for his own templates.

## Answer: yes, for three things. No for the rest.

TAKE
1. THE MAN REACTS WHERE HE IS HIT (11:20). Same fault as he had: one reaction for every hit. Ours: MDTakes.TAKES gives every kick a
   reaction except the low kick ("no leg-hit take yet - the sound only"), so a leg kick that lands moves nobody. Real shares of what
   a leg kick does: ops/research/J57 (a hitch of the leg is the everyday one, a buckle comes late, on a hurt leg).
   -> LEGHIT1: a hitch on a landed low kick, a buckle when it puts Dead Leg on him.
2. A LOOK ROOM (13:07): a separate level with live controls for lights and materials and presets to flip between, so the look is tuned
   without touching the game; the chosen numbers then go into the game. Ours is tuned in code, one render at a time.
   -> LOOKROOM1: one scene, the real cage and two men, sliders for lights / haze / crowd, saved presets, stills side by side for his eye.
3. SEVERAL VERSIONS SIDE BY SIDE, THE OWNER PICKS (4:25 looks, 8:18 sounds on one page). We do it for looks (CARDART2: three designs of
   one card). Not yet for sounds.

ALREADY OURS: the grey test room before art (proto/, the bench), one finished slice before breadth.

LEAVE
- AI pictures and AI-made characters and interface: his rule is no AI art.
- Letting a model set the difficulty: ours is measured (the laptop, 600 bouts a cell).
- "3 days": an arcade shooter whose enemies stand, duck and fall. Two men holding, kicking and wrestling is the hard part he does not have.
- Changing to Unreal: nothing in the video is about the engine; every step works in Godot.
