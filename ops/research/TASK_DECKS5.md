# DECKS5 - the deck pictures, round 5: the moves read, one strike-line language, free fixes first (S597)

Kind: art fixes + small UI fixes, web and .exe. Model: claude-opus-5-5.
Why: DECKS4 (e9740ae19) took the faults 59 -> 33, but its fresh critic (docs/decks4/critic_review.md, 6c7875e98) scores 6/10, FAIL
(0 needed). The pattern across DECKS2-4: strike fixes converge, GRAPPLE pictures do not - three rounds of image edits and the
triangles still do not show a triangle (bjj_tsub, mma_tsub), bjj_gsub / mma_gsub still show limbs from nowhere.
METHOD for grapple cards (decided, CLAUDE.md item 8 and feedback "card art from our poses"): no more text-led edits of a broken picture.
Pose the move on OUR rig first (GrappleMap position -> our Blender / Godot pair, two whole men, legs attached to their own hips),
render it, check the render shows the move at 384 x 576, THEN repaint that render in the deck's style. A render that does not read
is fixed in the pose, never in the paint.

## Do (the critic's tables are the spec: P1-P8, C1-C21, S1-S4, and the 10/10 list)
1. FREE FIRST (no credits): S1 the web boxing fan shows the real card faces (as the .exe does); S3 the hover box opens off the
   fighters and never says "costs" (owner S597 rule); S4 the .exe deck-screen fans art-only with the green number dot; P3 / S2 headroom
   over the Muay Thai panel (move the scene down or paint crowd above); P4 crop the kickboxing seam; C10 / C11 paint out the string and
   the streak (local paint from the surrounding pixels).
2. ONE STRIKE-LINE LANGUAGE: three short hard white lines with a black outline, at contact height, on the far side of the body. Make it a
   tool (tools/strike_lines.py: picture, contact point, direction -> lines drawn) and apply it locally wherever the fault is only the
   mark: P7 karate spray, C12 mma_cross, C14 kb_elbow, C15 kb_hknee, the boxing panel lines moved onto the head, C7 mma_gpunch.
   Paint the old spray out first (local), then draw.
3. GRAPPLE CARDS by the METHOD above: C1 bjj_tsub, C2 mma_tsub (true triangles), C3 bjj_gsub (a collar choke from guard), C4 bjj_pull,
   C5 mma_gsub, C6 mma_hhit; belts in BJJ; the three ground punches (gbody / gpunch / hhit) from three different camera angles.
4. ANATOMY + KIT (edits of our pictures): feet that read as feet (P5, C17, C19, C20), two legs and two gloved hands (P1, C16, mma_hhit,
   C17), no third leg (P8), black MMA gloves (C8), bare legs and feet in kickboxing / MMA (C17, C18, C19), knee and body hook seen
   landing with a reaction (P2, P6, C9, C13).
5. MUAY THAI ART (critic item 6): ONLY if credits remain after 1-4: knee, elbow, plum, teep in Thai kit (wide Thai shorts, armbands).
6. Check every changed picture at FULL size with your Read tool, your own table (fault id, fixed Y/N). decks_screen_test green.
   Before / after sheets; stills web 1080 / 945 + .exe on the hidden desktop. Version line + changelog (version.js, no apostrophes,
   node --check). A fresh critic brief docs/decks5/critic_brief.md that writes to docs/decks5/critic_review.md (DECKS4's critic
   noticed the old brief named last round's file). Do not run it. Update Q-S294-386's sheets only after your table is clean.

## CREDITS (his money)
Ludo has about 10 credits left. Spend at most 9, on items 3 then 4, most important first. Count what is still needed. If items 3-5 need
more, finish everything else and post ONE board question: `python ops/Tools/agent_comms.py ask "Decks: N more Ludo credits to finish
the pictures?" --options "Yes|No" --attach <the sheet of what is left>` (<= 20 words; a picture attachment). That is your only stop.

## OWNED FILES
proto/twohands/img/decks/, proto/twohands/img/cards_b/, the deck screen fan / hover code in the web page and the .exe decks screen,
proto/twohands/decks_data.mjs (art map only), tests/decks_screen_test.gd, tools/strike_lines.py (new), docs/decks5/,
docs/DECKS5_RESULT.md, proto/twohands/version.js (one line). Own worktree E:/FightCamp/wt/decks5 off main. Commit by pathspec.
Godot only through python ops/Tools/godot_slot.py; stills and rig renders on the hidden desktop; one windowed render at a time
(the S596 session's GROUNDLOCK1 renders too - check `tasklist` for a windowed Godot / Blender before yours); nothing opens on the
owner's monitors. Do NOT write assets/fight4/men.

## Test command
python ops/Tools/godot_slot.py run --who DECKS5 -- <godot> --headless --audio-driver Dummy --path . --script res://tests/decks_screen_test.gd

## Prior research
DECKS2-4 results and critic reviews, feedback_card_art_from_our_poses_s591, reference_s597_decks2_art_traps (Ludo refuses bare-skin
ground renders: dress the outline first), feedback_no_glow_s597, GrappleMap (GRAPPLEMAP5).

## What would a human do?
An art lead stops repainting a picture that has failed three times and re-stages it from the reference pose, and makes the hit mark a
stamp everyone uses.

## Prefab check
DECKS3/4 tools and sheet makers; GrappleMap positions; repaint_connect.py.

## Feedback loops
None (pictures and layout).

## Acceptance
Your own table clean for every fault id you fixed, the rest listed with the credits they need, decks_screen_test green, sheets, the
critic brief ready, pushed; print DECKS5 DONE.
