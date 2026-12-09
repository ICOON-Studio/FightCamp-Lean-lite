# MMAGEAR1 stage 1 - our MMA glove, the MMA kit, the first stills (S608)

Owner S608: "if it is mma fight do not use the boxing gear , make mma gloves and later we will specialize in other disciplines
equipment depending on fight". Stage 1 stops here for his OK on the stills. Nothing on the page changes until stage 2.

## The stills (opened, file tool only)
- `glove_close.jpg` - the glove close: LEFT hand as a fist (top row), RIGHT hand open (bottom row); back of the hand, knuckles
  from the front, thumb side, palm. `glove_close_b.jpg` - the same with the hands swapped (left open, right fist).
- `men_mma_kit.jpg` - both men (set m, Isaiah v Victor) from the page's camera in the MMA kit (the guard picture, px 1024, toon).
- `before_after.jpg` - the same picture today (boxing gloves, boots, long trunks) beside the MMA kit. Same tool, camera, size.
- `women_mma_kit.jpg` - check only: the women's pair in the MMA kit (the gloves fit the smaller hands).

## What was made
- THE GLOVE, our own (no download, no generator): `tools/mmagear1_glove.py` (Blender 5.2 headless) builds it from G80's 4 oz
  numbers on our man's own hand, measured off the rig (`tools/mmagear1_probe.gd`): knuckle pad (2 cm on the knuckle line, thinner
  behind and in front), back-of-hand pad wrapped over the hand's sides, wrist strap and cuff (7.6 cm, velcro tab on the back),
  a thin strip across the palm at the base of the fingers, a loop round each finger's first bone; thumb, fingers and palm open.
  Cuff to front 0.19 m on the reference hand (G80: 0.19). 2,496 triangles, 55 KB a glove; left and right are separate files
  (`assets/models/gloves/mma_glove_l.glb`, `_r.glb`); black, one material.
- LEFT AND RIGHT (the S154 trap): measured, not guessed - in the palm frame the back of the hand is +Z on the left hand and -Z on
  the right, so the right glove is the left mirrored in Z only. `tools/mmagear1_check.gd` checks the pad is on the BACK of each
  hand; with the gloves crossed (`mutant=swap`) it fails (pad 2.2 cm on the palm side).
- THE FIT: the glove is skinned to the hand (`scripts/fight3d/MmaGloves.gd`): behind the knuckles it rides the hand, over the
  knuckles and the loops it rides each finger's first bone, so it bends with the fist; the strap blends to the forearm. Scaled to
  each body's own wrist-to-knuckle length. The hand is no longer cut away (the boxing glove hides it).
- THE FIST: `scripts/fight3d/HandCurl.gd` curls the fingers into a loose fist and folds the thumb across the front (the clips never
  posed the fingers: only 15 of 211 key them).
- BARE FEET: no boots in the MMA kit (the existing barefoot rule, now picked by the kit).
- MMA TRUNKS: there is no leg-length shape key on our bodies (M37 row 1's shape key does not exist: the trunks are a painted
  surface of the body's skin). `scripts/fight3d/KitTrunks.gd` gives the trunks' leg below mid-thigh back to the skin, with a
  straight hem. The boxing trunks end just above the knee; the MMA ones at mid-thigh.
- WOMEN: their sleeveless top stays (M37: a "sleeveless form-fitting rash guard" is legal in MMA). A sports bra is not built.

## The kit switch - ONE place picks the kit
`scripts/rules/FightKit.gd`: `pick(context)` -> the kit name (an explicit gear, then the game - Puncher's Chance = `mma` -,
then the discipline / ruleset; else `boxing`), `kit(name)` -> gloves / feet / trunks. `boxing` = today's gloves + boots + long
trunks; `mma` = this task. Rows wait for later: `kickboxing`, `muay_thai`, `bjj` (gi), `wrestling` (singlet); what is not built
yet (Thai shorts, a gi, a singlet, wrestling shoes, bare hands) dresses as the MMA item until it is made, and the row keeps what
it wants (`wants_trunks: thai`). `BoxerBuild.build` dresses every 3D fighter from `FightKit.kit_for(spec)`; the picture tools
take `gear=mma` (`tools/pics2d_set.gd`).

## Checks
- `tools/mmagear1_check.gd` -> `MMAGEAR1_CHECK pass=56 fail=0` (both men, both hands, fist and open hand); `-- mutant=swap` -> fails.
- `tests/golden_path_test.gd` -> `GOLDEN_PATH failures=0`; `tests/mmaduel_screen_test.gd` -> `MMADUEL SCREEN: 1386 checks, 0 failures`.

## Not yet (stage 2, after his OK)
Re-render the page's frames of our men in the MMA kit (standing set, answers / hits / finishes, portraits, the ground frames),
check_web v14 / v15, page version + changelog, the .exe's frames. A punch's reach uses the glove's front (`front_m`): the MMA fist
is shorter than a boxing glove, so the landed-punch pictures will be re-measured by the gate in stage 2.
