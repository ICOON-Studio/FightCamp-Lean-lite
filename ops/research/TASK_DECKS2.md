# DECKS2 - every deck's art in its own sport's gear: the panel paintings AND every card picture (owner S597)

Kind: art fix (both homes). Model: claude-opus-5-5. Discipline: all decks.
Why: DECKS1 (wt/decks1, c0cee56c4, docs/DECKS1_RESULT.md) made the panels from OUR boxer rig repainted - so every sport kept the
boxers' kit. Owner S597, on the first sheet: "wrestelers are wearing gloves , you need to check all of them". Claude checked all
seven paintings (proto/twohands/img/decks/*.webp):
- boxing: OK.
- kickboxing: kit OK (gloves, shorts, barefoot) but the impact burst is on the KICKER's head, not on the man kicked.
- muay thai: both men in boxing boots; the knee is not seen landing.
- wrestling: boxing gloves, a boxing ring, and what reads as THREE men.
- bjj: boxing gloves (and one MMA glove), a boxing ring, odd shin boots.
- mma: boxing gloves, boxing boots, a boxing ring.
- karate: a gi with boxing gloves, a boxing ring.
The same fault is in the card pictures of those decks (img/cards* kick / knee / grapple / ground cards from the same renders).
Read first: ops/research/WORKER_S566.md, this brief, docs/DECKS1_RESULT.md (the art table, the repaint command), docs/CARDART4
result, memory feedback_card_art_from_our_poses_s591 (OUR pose repainted, never a text-only picture; a hit must be SEEN landing).

## The gear sheet (the check every picture passes; Claude, from the sports' own rules)
| deck | hands | feet / legs | wear | place |
|---|---|---|---|---|
| boxing | 10-16 oz boxing gloves | boxing boots | trunks, vest optional | a roped ring |
| kickboxing | boxing gloves | BAREFOOT (shin guards only in amateur) | long kickboxing trousers or shorts | a roped ring |
| muay thai | boxing gloves | BAREFOOT, ankle supports allowed | Thai shorts (side text optional), mongkol / armbands optional | a roped ring |
| wrestling | NO gloves | wrestling shoes (high-top, soft) | singlet, headgear optional | a round mat (circle lines), no ropes |
| bjj | NO gloves | BAREFOOT | gi + coloured belt (or no-gi: rash guard + shorts) | tatami mats, no ropes |
| mma | 4 oz OPEN-FINGER gloves (fingers out) | BAREFOOT | fight shorts | a cage (fence), canvas |
| karate | bare hands or small white karate mitts | BAREFOOT | white gi + belt | a square mat (tatami), no ropes |
Plus for every picture: exactly two men; the blow lands on the OTHER man, seen landing (the hit spot on him, not on the thrower);
the move is the card's move (a double-leg is two arms round the legs, an armbar is a straight arm across the hips).

## Do
1. Keep the poses from our rig (the KICKCLIPS2 / pics2d / bjj_mat_still renders DECKS1 used); change the KIT and the PLACE per the
   gear sheet: first try our rig's own kit switches (FighterKit / BoxerBuild: gloves off, boots off, trunks colour) and our BJJ mat
   / a plain mat floor; whatever the rig cannot wear (a gi, a singlet, open-finger gloves, a cage) goes into the repaint step's
   instructions, from our pose - never a picture made from words alone.
2. Redo the six panel paintings (boxing stays) and every card picture of the kickboxing / muay thai / wrestling / bjj / mma /
   karate decks that breaks the sheet. A list in the result: picture -> what was wrong -> fixed.
3. CHECK EVERY PICTURE YOURSELF at full size (Read the file), row by row against the gear sheet, and write the check in the result
   (a table: picture, hands, feet, wear, place, two men, hit seen - each OK or the fault). A picture with one fault is redone.
4. Then ONE fresh critic (a console worker the main session starts) gets the pictures and the gear sheet only, and marks any
   fault; 0 faults to pass.

## OWNED FILES
proto/twohands/img/decks/, assets/decks/, the kick / knee / grapple / ground card pictures in proto/twohands/img/cards*/ and
assets/fight4/cards*/ (only those decks' cards; boxing cards untouched), docs/DECKS2_RESULT.md, docs/decks2/,
ops/previews/s597_decks2/. Work ON TOP of DECKS1's worktree branch state: if DECKS1 has merged to main, a clean worktree off
main; else wait for its merge (`git log -1 --grep=DECKS1` on main) - do not fork its files. Godot only through
`python ops/Tools/godot_slot.py run --who decks2 -- <cmd>` (never with timeout); renders on the hidden desktop, one windowed
render at a time; nothing opens on his monitors. Commit by pathspec. If ArcheAge runs and RAM passes 85%, pause.

## Then
The before / after sheet (all seven panels + the changed cards), the check table, the critic's 0 faults; post the sheet:
`python ops/Tools/agent_comms.py ask "Decks art in each sport's gear - OK?" --options "OK|Needs changes" --attach <sheet>`. DONE.

## Prior research
CARDART3-4, KICKCLIPS2, BJJ mat stills, GRAPPLEMAP (the ground positions), DECKS1.

## What would a human do?
An art director holds a kit sheet per sport and sends back every picture with the wrong gloves before anyone sees it.

## Prefab check
Our rig and renders; the repaint step DECKS1 used.

## Feedback loops
None: pictures.

## Acceptance
Every deck picture passes the gear sheet in the worker's own check AND a fresh critic's, the sheet on his board.
