# GROUNDVIEW1 - the ground seen from above, and one escape as right / half / wrong cards (S601 look proof)

Task: ops/research/TASK_GROUNDVIEW1.md. Branch `groundview1`, not merged. Nothing enters the game: no file in scripts/ changed,
no rule, no switch. Owner (5 Dec): "i want to see how you will use grapplemap for the bjj and grappling moves , also the view
when the game goes to the ground i think should go to top down with nice camera transition".

## What you can look at
- Three films (ops/previews/s601_groundview1/, not in git): `double.mp4`, `single.mp4`, `stuffed.mp4`, plus
  `card_989_990_695_736.mp4` (the escape tree's right path played end to end: shrimp, guard, hip bump, sweep - he ends on top).
  Each film is labelled in its corner with its worst number. Contact sheets in git: docs/groundview1/film_double.jpg,
  film_single.jpg, film_stuffed.jpg, film_escape_path.jpg.
- The page: docs/groundview1/tree.html (open it from the file; one 1920x1080 screen). One step at a time: his card with the
  timing strip and the counter window, the three escape cards with their odds for a strong, a flexible and a tired bottom man,
  and the whole tree (nine pictures) underneath. docs/groundview1/sheet_cards.jpg = the nine cards, four frames each.

## What exists (read this round)
assets/grapplemap/graph.json (601 positions, 1,485 moves, both bodies every frame); scripts/grapple GrapplePlayer (played PURE
here: `contact` off, no IK, no grip), GrappleGraph (align / placed for the joins), GrappleMapDB; tools/grapple_orbit.gd (its
measures are reused as they are: tools/groundview1_film.gd extends it); RingSet (the fight's ring); MHRig + FighterKit (our men,
mh_boxer_01 and mh_boxer_03, 76 and 72 kg - the boxers 10/11 the old stills used are women); GRAPPLEFIX1_TABLE.md (the bars).
Prior research followed: topics/ground.md, takedowns_throws.md (a stuffed shot ends front headlock / turtle - our third film),
paired_holds.md (two bodies come only recorded or authored), GRAPPLEFIX1_TABLE.md, BJJ_FILM_JUDGED_S390.md (bodies inside each
other was the complaint - hence every film carries its number).

## Decided by Claude (task items 1-5)
1. The chains, by transition id, men, bare feet, the fight's ring (no glow: the ring's glow is switched off in the tool):
   DOUBLE 1745 drop level -> 1748 shoot -> 1742 drive -> 1741 land; SINGLE 1579 shoot -> 1604 head outside -> 1601 drive and dump
   ("head outside" and "drive and dump" found by id); STUFFED 1584 drop for double -> 984 sprawl (96 "low double" has no standing
   start, so the drop 1584 that ends in it opens the film). Every join is a recorded link: 0.0-0.1 cm apart.
2. The camera: the fight's side view (15 deg up, across the pair) while they stand; when a move lands them on the mat it climbs
   for 1.0 s, eased (smoothstep), no cut, to a top view 0.5 m off the vertical, heads up the screen for the man on top of the
   landed position (the higher HEAD - a turtled man's hips stand higher than the sprawling man's core). It would come back down
   the same way on a stand-up (none of these films stands up). Both men whole in frame is CHECKED on the picture every frame
   (every joint projected): frames with a joint outside = 0 in all films; frames inside the 15% margin band: 0-4 of 160-243.
3. The escape tree (hand-checked, `python tools/groundview1_tree.py --picked` -> docs/groundview1/tree.json): under SIDE CONTROL,
   three steps, every card a real recording, the RIGHT path joined position to position (no hidden link: 99 -> 62 -> 265 -> mount):
   - Pinned in side control (99): RIGHT 989 shrimp escape -> recovering guard; HALF 1197 frames with both arms (still pinned);
     WRONG 866 turns away + 860 top gets the seatbelt -> back taken (his rear naked choke door).
   - Recovering guard (62): RIGHT 990 knee in, closes the guard; HALF 1717 top pins knee and hip (half guard); WRONG 1401 top
     stands + 816 x-pass -> knee on belly.
   - Closed guard (265): RIGHT 695 hip bump + 736 sweep finish -> he mounts the top man (reversal); HALF 1539 fake pendulum to a
     shoulder pin; WRONG 718 top stands + 1191 breaks the guard with the knee (the pass door).
   Fixes against the family tree: JOINS - the family tree's cards started in other positions of the same family (987 ended at 154,
   1167 began at 12); the picked tree uses one position per step and asserts every RIGHT card lands where the next step starts.
   WHO MOVES - every RIGHT card is the bottom man's own action (shrimp, guard close, hip bump); the top man's moves (1717 knee+hip,
   1401/816, 718/1191, 860 seatbelt) sit only on the HALF / WRONG side as what happens to him. A sweep's landing is now read as a
   reversal: the family tree scored "mount" as if he were still under it. Two right results = escape (guard), three = reversal.
   No step lacked a kind; nothing invented.
4. The bars (GRAPPLEFIX1): torso <= 3 cm, a limb parked <= 2 cm, pop <= 3 cm, measured on our men with grapple_orbit.gd's own
   numbers. No new correction layer was added; every film and card is labelled with its worst number.
5. The count: below.

## The films' numbers (pure GrappleMap on our men; repeated runs move a number by up to 0.5 cm)
| film | ids | length | climb start -> top | torso in | parked limb | pop | frames out / in margin | verdict |
|---|---|---|---|---|---|---|---|---|
| High double | 1745,1748,1742,1741 | 8.1 s | 3.27 s -> 4.27 s | 3.0 cm | 10.5 cm (upperarmL 4.53s) | 0.0 cm | 0 / 0 | over: parked 10.5 cm (upperarmL 4.53s) |
| High single | 1579,1604,1601 | 6.4 s | 3.27 s -> 4.27 s | 3.9 cm | 14.0 cm (forearmR 4.67s) | 0.0 cm | 0 / 1 | over: torso 3.9 cm; parked 14.0 cm (forearmR 4.67s) |
| Shot stuffed (sprawl) | 1584,984 | 5.3 s | 2.23 s -> 3.23 s | 2.9 cm | 12.4 cm (forearmR 4.33s) | 0.0 cm | 0 / 4 | over: parked 12.4 cm (forearmR 4.33s) |
| Escape path (tree, right x3) | 989,990,695,736 | 6.8 s | top view from the start | 0.7 cm | 15.2 cm (forearmR 4.53s) | 0.0 cm | 0 / 0 | over: parked 15.2 cm (forearmR 4.53s) |

## The nine cards' numbers
| step | kind | recording | who moves | lands | torso cm | parked limb cm | bars |
|---|---|---|---|---|---|---|---|
| pinned in side control | RIGHT | 989 shrimp escape | bottom | recovering guard | 0.0 | 5.3 (forearmL 0.60s) | over |
| pinned in side control | HALF | 1197 bottom gets c-cups | bottom | judo side vs double c-cups | 0.0 | 15.6 (forearmL 0.93s) | over |
| pinned in side control | WRONG | 866+860 bottom turns away / bottom turns away, top gets seatbelt | bottom, then top | fetal w/ seat belt | 0.0 | 11.5 (forearmR 1.40s) | over |
| recovering guard | RIGHT | 990 to full guard | bottom | distance closed guard | 0.0 | 16.7 (shinL 1.67s) | over |
| recovering guard | HALF | 1717 control knee+hip | top | half guard knee+hip control | 0.0 | 10.4 (forearmR 0.80s) | over |
| recovering guard | WRONG | 1401+816 stand up / x pass | top | knee on belly center | 0.0 | 6.5 (forearmR 1.73s) | over |
| closed guard | RIGHT | 695+736 hip bump / sweep finish | bottom | mount | 0.0 | 17.2 (shinL 0.23s) | over |
| closed guard | HALF | 1539 fake pendulum sweep to shoulder pin | bottom | full guard shoulder pin w/ bicep ride | 0.0 | 17.1 (shinL 0.13s) | over |
| closed guard | WRONG | 718+1191 stand up / break guard using knee | top | combat base vs freshly broken guard | 0.0 | 16.7 (shinL 0.20s) | over |

## Item 5 - how many recordings pass the bars pure on our men (the size of the job)
Every recording tagged single / double / sprawl / throw / trip / stand_up / bridge or titled escape / sweep: 195 (a recording can
sit in two rows). Measured alone, pure, headless (`count=@ids`).

| family | recordings | pass every bar | torso <= 3 cm | parked limb <= 2 cm | pop <= 3 cm | median parked limb |
|---|---|---|---|---|---|---|
| single | 21 | **3** | 17 | 3 | 21 | 9.3 cm |
| double | 20 | **3** | 12 | 3 | 20 | 12.3 cm |
| sprawl | 4 | **0** | 0 | 0 | 4 | 12.5 cm |
| throw | 15 | **0** | 7 | 0 | 15 | 11.3 cm |
| trip | 9 | **1** | 8 | 1 | 9 | 9.1 cm |
| stand-up | 25 | **5** | 24 | 5 | 25 | 10.8 cm |
| bridge | 8 | **0** | 4 | 0 | 8 | 10.6 cm |
| escape (title) | 56 | **0** | 35 | 0 | 56 | 14.7 cm |
| sweep (title) | 50 | **1** | 32 | 1 | 50 | 14.8 cm |
| ALL | 195 | **13** | 129 | 13 | 195 | 12.9 cm |

Of the 182 that fail, how deep their worst body-in-body goes: <= 5 cm: 5, 5-10 cm: 43, 10-15 cm: 63, > 15 cm: 71.
The pop bar never fails (0 of 195): the data's timing is clean. The torso bar fails 66 of 195. The parked-limb bar fails 182: a
forearm, thigh or shin of one man rests inside the other's torso or head (forearms in 84 of them).

## In plain words
- What GrappleMap gives us as it is: every move a wrestling or BJJ coach would name, already JOINED - our chains cross from one
  recording to the next with no gap at all (0.0-0.1 cm), so the escape tree is real data end to end, and the timing never pops.
  The standing part (shots, sprawls, stand-ups) reads well on our men from the side.
- What it does not give: room for our bodies. The recordings are stick figures thinner than our men: in 182 of 195 moves an arm
  or a leg of one man sits 5-17 cm inside the other on the mat. From above, as the owner asked, that is exactly what shows.
- Which moves need an authored fix, and how many: the 182 over the bars - for the first set, the ~15 this proof uses (3 chains,
  9 cards) plus the 5 that are within 5 cm. The fix is the same kind in all of them: hold each limb outside the other body
  (a per-move clearance pass on the recorded frames), not a new layer laid on every move at play time.
- Hours per move, measured on this round: picking, joining, filming and measuring took about 25 minutes of work for 3 chains and
  9 cards (about 2 minutes a recording) plus 4 minutes of machine time for all 195 counts. An authored fix was NOT made this round
  (the task forbids a correction layer), so its hours are not measured yet: the next round should author ONE move (989 shrimp
  escape, the cleanest at 5.3 cm) and time it - that number times 182 is the job.

## His second note, as read (5 Dec, late) - he corrects
"show oppoenents attack timimng or possible counter windowand feint s att? and modify the outcomes and the options for player
linking resuilts wi some attributes maybe add read bonus to long attacks". Built on the page as data (tree.json `rules`):
1. His card is SHOWN: what he sets up (step over to mount / x-pass / stand to break the guard - each a real recording), a timing
   strip of 1-3 beats, the beat it lands on, and the COUNTER WINDOW (green beats). The x-pass is marked as a possible FEINT: it
   shows as an attack; the % to tell it is a feint is printed for each bottom man (30 + 0.6 a fight-IQ point over 50 + 12 a beat).
2. OUTCOMES ARE ODDS: every card shows better / same / worse %, from base tables (right 55/30/15, half 15/70/15, wrong 5/25/70)
   shifted by one or two named attributes (+0.3 a point over 50, taken from "worse"): bridge / sweep = strength v his weight
   (-0.8 a kg he has on you) and explosiveness, hip escape and guard recovery = flexibility + technique, staying active = cardio,
   seeing the turn-away mistake = fight IQ. Attributes are the sheet's own: NoGi's strength / flexibility / cardio / explosiveness,
   the fighter sheet's technique / fight_iq (F4Career); no new attribute.
3. READ BONUS ON LONG ATTACKS: +8 to every escape a beat his attack takes over one (a 3-beat mount attempt +16, a 1-beat guard
   break nothing), and a long attack that lands pays more (1 beat: a little ground, 2: a position, 3: a submission door).
   A tired man (stamina gone) loses 15 on every card. All FIRST NUMBERS, to be probed (no balance claim, no fun score).
Feedback loops: none in the game. In the tree a WRONG result ends it; half steps cap at two, the third is a forced choice.

## How to make it again
    python tools/groundview1_tree.py --picked
    python ops/Tools/godot_slot.py run --who groundview1 -- python tools/hidden_desktop.py run --timeout=900 <godot.exe> --path . \
        --windowed --resolution 1280x720 --audio-driver Dummy --script res://tools/groundview1_film.gd -- \
        out=ops/previews/s601_groundview1 name=double chain=1745,1748,1742,1741
    (single: chain=1579,1604,1601; stuffed: chain=1584,984; the cards: cards=989,1197,866+860,990,1717,1401+816,695+736,1539,718+1191)
    godot --headless ... --script res://tools/groundview1_film.gd -- count=@<file of ids>      # item 5, numbers only

RESULT: tools/groundview1_film.gd -> GV_JSON double / single / stuffed + 10 cards, GROUNDVIEW1_FILM DONE (0 frames out of picture)
RESULT: tools/groundview1_film.gd count -> GV_COUNT passed 13 of 195
RESULT: tools/groundview1_tree.py --picked -> GROUNDVIEW1_TREE picked wrote docs/groundview1/tree.json (3 steps x 3 kinds, joins asserted)
RESULT: tests/bjj_match_test.gd -> PASS bjj_match_test
RESULT: tests/bjj_mat_test.gd -> PASS bjj_mat_test
RESULT: tests/file_limits_test.gd -> PASS file_limits_test
