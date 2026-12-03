# SHARPMEN1 - the fighters sharp at look C's size: the layer and move pictures rendered at 1024 px (S597)

Kind: render (pictures). Model: claude-opus-5-5. Discipline: boxing (fight4).
START AFTER HUDC1 PHASE 2 HAS COMMITTED (one worker on the fight screen's pictures at a time). HUDC1 + HUDC2 are in (S597).
SIZE NOW (S597): his note "they seem to step outside" made the men SMALLER - web x2.3 (feet y 785), the .exe likewise in
HUDC2 0a. Measure the men's drawn height on today's page and .exe stills first and render for THAT (or 2x it if it is under
~540 px); do not assume 1056 px. CARDFACE3 (tab c15) edits the card files and takes hand stills: do not touch cards, and
take your screen stills after its commit (git log -1 --grep=CARDFACE3).
Why: look C (his pick Q-S294-373, "i wan tthe best hud version we have") draws the men ~1056 px tall; the pictures are 480 px,
so they are soft at 2.5x (HUDC1 worker note, docs/HUDC1_RESULT.md). He judges the look at full screen.
Read first: ops/research/WORKER_S566.md, this brief, docs/HUDC1_RESULT.md, docs/EXCHFLOW2_RESULT.md, docs/FILMANIM1 / LAYERS
results (how the sets were rendered: tools/pics2d_*, tools/layerdata_roots.py), memory reference_s596_traps.

## OWNED FILES
The picture sets the fight uses, web (proto/twohands/img/anim, img/layers + their frames.json / front.json) and .exe
(assets/fight4/men, assets/fight4/women + their tables), the render tools' size switches, docs/SHARPMEN1_RESULT.md.

## Do
1. One-rep trial: one move (jab landed, both colours) at 1024 px on the hidden desktop, same camera and roots; drawn at look C
   size beside the 480 version - stills side by side, and the file sizes.
2. If sharper and the sizes hold (web total: say the MB; the public test site and the .exe pack both grow), render the whole
   men's and women's sets; re-run tools/layerdata_roots.py so roots / frames tables match; all EXCHFLOW2 bars still pass
   (cuts under 50 px, HEADS offenders 0, FLOW guard_frames 0) - pixel numbers scale with the size: scale the bars, say so.
3. Page and .exe stills at 1920x1080 before / after; tests/fight4_screen_test.gd green; tell the main session to export and
   to push the test site.

## Prior research
docs/HUDC1_RESULT.md, EXCHFLOW1/2 results, FILMANIM1, LAYERS1.

## What would a human do?
Render at the display size (or 2x for zoom-ins) once the display size is fixed.

## Prefab check
Our rig and renders only.

## Feedback loops
Bigger pictures -> pixel bars move: scale every px bar by 1024/480 and say so; nothing feeds back into the rules.

## Acceptance
Side-by-side stills at look C size, sizes, the EXCHFLOW bars re-run, fight4_screen_test green.
