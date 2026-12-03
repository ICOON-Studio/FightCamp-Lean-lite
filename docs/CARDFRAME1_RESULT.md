# CARDFRAME1 - the fight cards in look B (full art), the owner's pick (S596)

Brief: ops/research/TASK_CARDFRAME1.md. Look: ops/previews/s596_cardart3/look_B.png (Q-S294-371 "B: full art").

## What the game now shows
Every picture card on the fight screen (your hand, your answer cards when he leads, the react and corner cards) and every small
card (your combination slots, his shown punches) is drawn in look B:
- the painting is the whole card (our rig repainted, CARDART3 + CARDART4), cut to a rounded window so nothing pokes out;
- a thin frame in the card's family colour: punch red-orange, trick purple (Feint), defence blue (Guard, Block, Slip, Clinch,
  Take it), move green (Step back, Bank it); gold when picked; a slot's frame keeps its state colour (yours / combo gold /
  feint purple / red = does not reach);
- top left the stamina gem with the word STAMINA; top right a badge with HIT and its % (a punch) or the card's big number with
  its word (Feint HIS SLIP -15%, Guard STOPS 78%, answer cards CHANCE n%, corner cards LEGS / BODY / HEAD +n);
- a dark strip at the bottom: the name, DAMAGE (left) and CRIT (right) for a punch, the short "small" line for the others,
  then one line: the card's own line (COMBO, + next punch crit, the red reason a card is grey), else its kind (SPEED 2 - HEAD);
- a grey card is grey: the painting desaturated, the body dimmed, its red reason line kept bright;
- hover: the card grows 12% from its bottom edge (kept inside the stage, in front of its neighbours) and its help panel (TIPS1's
  Fight4Tip) opens above it with every number: COST, SPEED (number + light / medium / heavy), TARGET, then HIT, CRIT, DAMAGE
  (with crit damage), REACH and the combo parts. COST / SPEED / TARGET are added under the title by the card itself.

## Files
- scripts/ui/fight4/Fight4CardArt.gd (new, 331 lines): look B - card(), slot(), the painting crop (FOCUS: the action point of
  each painting placed at 40% of the card's height, zoom 1.3 over cover, clamped; an AtlasTexture region, so the picture node is
  exactly the window and the bounds check stays honest), the grey shader, the bottom strip, the hover growth, tip facts.
- scripts/ui/fight4/Fight4Kit.gd (235 lines): card() / slot() now call Fight4CardArt (the old bodies removed). Kit.tex() and
  assets/fight4/cards/ stay for the beat row's landscape pictures.
- scripts/ui/fight4/Fight4Hand.gd (406): "big_word" for the Feint (HIS SLIP) and the Guard (STOPS).
- assets/fight4/cards_b/ (21 paintings, 384x576 webp = 2x the hand card's height, 680 KB, mipmaps on): jab, guard, feint from
  CARDART3; the 18 of CARDART4. The Body Cross shows the Body Jab's (Kit.ART), as before.
- tests/fight4_cards_b_check.gd (new, 62): the look-B check; tests/fight4_screen_test.gd calls it at its first lead with the
  punches full (one call line + a 5-line function; kept out of the test so the file stays under 500 lines).
- tools/cardframe_still.gd (new, 129): the four stills below (hidden desktop only).

## Pass lines
- fight4_screen_test: `CARDS painted=8 missing=0 corners_bad=0 grey=4 slots=3 slots_missing=0`, `TIPS builtin=0 overlap=0
  outside=0 ring=0 hovers=318`, `USED shown=1 twice=0 undo=1`, `LIMITS punches_full=1 grey=3 of 3 reason=1 slot=1`,
  `FIGHT4_SCREEN failures=0 exchanges=30 rounds=3` (no BOUNDS line at 1080 or at his 1920x945). Red before this work: the
  CARDS line did not exist and the hand had no Feint painting.
- fight4_career_test `FIGHT4_CAREER failures=0`; fight4_she_test `FIGHT4_SHE failures=0`; fight4_rules_match_test
  `FIGHT4_RULES_MATCH failures=0 bouts=33`.
- No font under Kit.MIN_TEXT (every label goes through Kit.put / Kit.label, which floor at 14).

## Stills (hidden desktop, ArcheAge not running; opened and checked; ops/previews/s596_cardframe/, git-ignored like CARDART4)
- cardframe_1_lead_hand.png - your lead, Jab and Body Jab in slots 1-2 (IN SLOT bands, grey paintings), the rest of the hand.
- cardframe_2_hover_jab.png - the Jab hovered: grown 12%, its panel with COST / SPEED / TARGET / HIT / CRIT / DAMAGE / REACH.
- cardframe_3_grey.png - three punches in: the other punch cards grey with "3 punches already", Guard grey "with 2 punches at most".
- cardframe_4_answer.png - he leads: Block / Slip-Roll / Step back / Trade / Clinch / Take it in look B, his hidden punches.

## Known flaws / notes
- Hook and Check Hook paintings look alike (same rig run, CARDART4's note): left as is, by the brief.
- Answer cards say CHANCE over their %: Fight4Answer.gd is not this task's file; a "big_word" per answer card (Block STOPS,
  Slip / Roll WORKS ...) is a one-line change there for whoever owns it next (HUDFX2).
- The hover growth is on every card, also a grey one (its help says why it is grey).
- Shared-file accident, repaired: while moving my check out of the screen test I cut the file "from my block to the end",
  which also removed THINKLIFE1's `_life_check()` (appended after my block, not yet committed). Restored at once from
  THINKLIFE1's own session record (its 00:49:57 write + its 00:55 edit `life_stops > stops0`); the test then ran green with
  its LIFE checks. THINKLIFE1's lines are left uncommitted for THINKLIFE1 to commit; only my two hunks are in my commit.

CARDFRAME1 DONE
