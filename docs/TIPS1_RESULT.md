# TIPS1 result - the fight screen's hover help, used cards, the punch limit, the feint chip, what TIRED lets him do (S596)

Worker: TIPS1 (console, Opus). Brief: ops/research/TASK_TIPS1.md (with its METHOD section: what each tooltip says and does now,
one small panel class whose look comes from Fight4Kit tokens only, so HUDFX2 restyles it in one place).

## What changed (in his words)
- **One hover panel of our own** (`scripts/ui/fight4/Fight4Tip.gd`), never Godot's grey tooltip. Opaque dark panel, edge, soft
  shadow, 300 px wide, title + rows. Opens after 0.3 s, closes at once, takes no mouse (cannot flicker). Every size, colour,
  radius and the delay are Fight4Kit tokens (`TIP_*`, `OFF`, `OFF_INK`, `TIP_KEEP_OUT`).
- **Never over what he is choosing, never on the men:** a card's panel opens above the hand (above its own card, a card's
  sub-button above its card); plate chips and bars open above their own plate; the judges, the range and the beat row open
  beside / under themselves. Any panel that would reach the ring's middle (between the plates, above the beat row) slides
  sideways out of it. Clamped inside the stage and the window he sees (1920x1080 and his 1920x945).
- **Numbers first, shaped:** title ("Cross - from Close"), then HIT / CRIT / DAMAGE / REACH big, each total's parts small and
  indented, + green, - red. Nothing deleted - every sentence that was a paragraph is now rows (Feint, Guard, the three moves,
  Block, Slip / Roll, Step back, Trade, Clinch, Take it, the react cards, the corner, the chips and bars, the judges, the range).
- **The beat row** keeps the chance ("hit 46%", "crit 30%", "78% a punch"); "rolled X, needed under Y" moved into the hover
  (the video critic's "roll math as debug text").
- **A card already in the combination reads USED:** dimmed, a band "IN SLOT n" with the slot's number across the picture, no
  gold edge, bottom line "once an exchange", hover says "in slot n - each punch once an exchange - click takes it out". A click
  takes it out and the slots close up. Same for the Guard ("IN SLOT n") and the Feint ("ON SLOT 1", purple).
- **The punch limit on the slots:** the strip says "PUNCHES 2 of 3" (red at 3 of 3); with the punches full the empty slots read
  "move or Guard" and every other punch card goes grey with "3 punches already" (hover: "3 punches already - the feint counts").
  Numbers from TUNE (comboMax, seqMax, moves).
- **FEINT USED is plain:** grey chip, grey words "FEINT USED" with "back in round N" under it (nothing in the last round);
  READY keeps its bright purple.
- **TIRED is not HURT** (`scripts/ui/fight4/Fight4StateHelp.gd`): the TIRED chip says HIS PUNCHES -15% hit / EVERY ANSWER costs
  stamina (block, step back 1; slip, roll N; clinch 2) - he has N / CAN THROW only punches costing N or less / BACK +1 an
  exchange, +4 if he rests a lead / and, when nothing he can afford can knock you down, CANNOT knock you down this exchange.
  The HEAD bar: HURT AT half (now N) / THEN a medium or heavy crit to the head can knock him down / KO AT 0. The STAMINA chip:
  how he pays (every answer, +1 to press, each blocked punch costs him 1, body hurt = no stamina back, +4 rest, back per
  exchange / round, tired at 3). All from TUNE (tired, tiredHit, stBack, breathe, hurt, kdLight, pressCost, clinchCost,
  blockTax, stRoundC) and the cards - nothing typed in.
- Seen while testing and fixed: `Fight4Panels._fit` errored ("Cannot convert argument 1 from Object to Object") when a second
  redraw in the same frame freed the label before the deferred call - now it takes the dead object and checks it.

## Decided (no question asked)
- The panel's text is a tiny line format (`# title`, `LABEL|value[|tone]`, two spaces in front = a part row), so the many
  places that build help as strings stay one-liners and HUDFX2 restyles only Fight4Tip / the Kit tokens.
- The state help went to its own file (Fight4StateHelp.gd): Fight4Hud.gd would have passed 400 lines.
- The ring keep-out is a fixed stage rect (between the plates, above the beat row), not the men's live position: simpler and it
  also covers the men stepping. A tall card panel therefore sits over a plate beside the ring rather than straight above its
  card - it still never covers a card or a man.
- The card's bottom line is too short for "in slot 1 - each punch once an exchange" and "3 punches already - the feint counts":
  the band / line carry the short form, the hover the long one.
- Move tiles are not marked USED: two steps of the same kind are legal.
- `tests/fight4_she_test.gd` read `tooltip_text`; it now reads the help through Fight4Tip (still through say()).

## Files (lines)
```
283 scripts/ui/fight4/Fight4Tip.gd
57 scripts/ui/fight4/Fight4StateHelp.gd
408 scripts/ui/fight4/Fight4Hand.gd
240 scripts/ui/fight4/Fight4Answer.gd
373 scripts/ui/fight4/Fight4Hud.gd
67 scripts/ui/fight4/Fight4Bottom.gd
330 scripts/ui/fight4/Fight4Beats.gd
215 scripts/ui/fight4/Fight4Panels.gd
486 scripts/ui/fight4/Fight4Screen.gd
332 scripts/ui/fight4/Fight4Kit.gd
455 tests/fight4_screen_test.gd
47 tests/fight4_she_test.gd
150 tools/tips1_still.gd
Σ 3443
```
ops/previews/s596_tips/ - 6 stills (the folder is git-ignored, like every preview); on the review board (S596, "TIPS1: the fight screen's hover help ...").

## Pass lines (run on exactly the committed files, in a clean worktree, through godot_slot)
- RED_TEST, tests/fight4_screen_test.gd (none of these lines existed before):
  - `TIPS builtin=0 overlap=0 outside=0 ring=0 hovers=318` (every hover at lead / answer / react / corner / pick / end, at 1080 and 945)
  - `USED shown=1 twice=0 undo=1` (the button's own click takes it out)
  - `FEINTCHIP ready=1 used=1`
  - `STATEHELP tired=1 head=1 cannot_kd=1`
  - `LIMITS punches_full=1 grey=3 of 3 reason=1 slot=1`
  - `TIPDELAY early=0 shown=1 hidden=1`
- REGRESSION: `FIGHT4_SCREEN failures=0 exchanges=30 rounds=3`, `RUNS missing=0`; `FIGHT4_CAREER failures=0`;
  `FIGHT4_SHE failures=0`; `FIGHT4_RULES_MATCH failures=0 bouts=33`.

## Stills (opened, checked)
- tips1_a_card_cross.png - the Cross card's hover (his picture's moment): HIT 70% (Cross +74, Speed +6, smothered at Close -10),
  CRIT 12% (+10, +6, his Chin -4), DAMAGE 5, a crit 9, REACH Close, Mid; beside the ring over the left plate - no card and
  no man covered.
- tips1_b_used_slot1.png - the Jab in slot 1 and the hand's Jab reading IN SLOT 1, dimmed.
- tips1_c_answer_slip.png - Slip / Roll as rows (was a paragraph).
- tips1_d_his_stamina_chip.png - his STAMINA chip: how to drain him.
- tips1_e_feint.png - the Feint as FAKES / COSTS / IF HE SLIPS OR ROLLS / IF HE BLOCKS / LIMIT.
- tips1_f_punches_full.png - PUNCHES 3 of 3, slot 4 "move or Guard", the other punches grey "3 punches already".
Tool: tools/tips1_still.gd (hidden desktop only).

## For the main session
- CARDFRAME1 (running beside this, in the same files) has already moved Kit.card() / slot() to Fight4CardArt.gd and builds on
  Fight4Tip and the `used` / `card_id` metas; its hunks (Kit card/slot delegation, Hand `big_word`, its test functions) were
  left out of this commit and stay in the working tree for it.
- Not built: the move tiles' "used" (they can repeat); the result page (F4ResultUi, not the fight screen) still uses the older
  scripts/ui/Tip system.

TIPS1 DONE
