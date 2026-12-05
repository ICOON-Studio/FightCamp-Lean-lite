# MOVEPUNCH1 - the man who gets hit, matched to real film: phase A = the takes and their proof, nothing installed (S600)

Kind: animation takes + renders (PC, GPU). Model: claude-opus-5-5. Discipline: fight animator who renders 2D pictures from a 3D rig.
Read first, whole: `docs/REFHIT1_RESULT.md` (real film beside our pictures: the numbers table and the verdicts ARE this task's
targets), `docs/LIVEGUARD1_RESULT.md` (the guard loops and their join numbers; its tools are on main), `docs/REFVIDEO1_RESULT.md`,
`docs/CASCREFINE1_RESULT.md` + `docs/GROUNDLOCK1_RESULT.md` (the last attempt: scaled takes that TURNED the man to the camera;
rolled back), `ops/research/topics/hit_reactions.md`, and the METHOD lines in NEXT_SESSION_PROMPT.md.

## The owner's words (5 Dec 2026)
"fix all those to match their level you have footage to compare and reference now" (the four gaps to his reference video; gap 2 =
the man hit is already moving before contact). On the last reaction batch: "on this sequence the red fighter has broken
animations", "fix the right hands wtf are this twisting !!!". On an arm shape I invented: "wtf is that". So: the targets come
from the film numbers, his eye sees every pose, and NOTHING of this task is installed before he has seen it.

## What the film says (REFHIT1) and what is wrong today
Seen by S600 on ops/previews/s600_refhit1/scan/fam_cross.jpg: on film a right hand snaps the head and the man stays upright; ours
folds forward into a deep crouch and turns away. Numbers (hw = head widths, the man hit, 0-300 ms after contact):
| family | film | ours today |
|---|---|---|
| every family, before contact | already moving (a step, a glove coming up, a dip) | still: 0.00-0.11 hw in 420 ms |
| jab | 0.3-0.8 hw, trunk under 15 deg, peak 100-170 ms, gloves stay at the face, back 170-300 ms | 1.30 hw, 33 deg, 85% of it in the first frame |
| cross | 0.5-1.0 hw back or sideways, trunk 10-20 deg, upright, back 250-400 ms | 2.01 hw, 68 deg, curls and turns away |
| rear uppercut | 0.5-1.0 hw UP and back, leans back 10-15 deg | plays the cross reaction: 1.94 hw DOWN and away |
| lead hook | 0.5-1.0 hw, the face turns 30-60 deg, gloves stay at guard height | travel right (0.75) but both gloves fly above the head |
Rear hook and lead uppercut: KEEP (in the film's range). Body: thin film, not here. Knockout and the puncher's hooks: later tasks.

## Phase A (this task): six reactions and the lead-in, proven beside the film, NOT installed
1. THE LEAD-IN (every family): from 100-170 ms before contact the man hit is already doing something small - a glove coming
   up, a dip of the head, a half step - so the punch lands on a moving man. Source: the start of a take on disk (the Animo
   parry / lay-back / block takes, or the LIVEGUARD1 sway), blended in before the hit; never a new timer or offset layer in the
   game (METHOD: it is in the TAKE and the render).
2. THE REACTIONS, to the film's numbers: jab light + heavy, cross light + heavy, rear uppercut, lead hook. The cheapest route
   first: the shipped take played at a smaller size by blending it bone by bone toward the guard pose (a weight in the
   renderer), with the peak moved to 100-170 ms - this scales head travel and trunk lean together and adds no turn. The rear
   uppercut needs a different take (head up and back: watch the lay-back / upper-body takes' previews before choosing). The lead
   hook: the same take with the arms held at guard height (blend the arms to the guard, keep the head and trunk). Cascadeur only
   if the blend cannot reach a number; if so say why.
3. HARD GATES on every reaction (measure with tools/refhit_measure.py, the film's ranges above): head travel inside the range;
   trunk lean inside it; the man's trunk TURN toward or away from the camera under 15 deg against the guard (the twist that was
   rolled back) - measure it on the rig, not by eye; legs never cross; nobody kneels; boots planted (ground lock).
4. RENDER only these, at Mid, both colours, ring camera, 1024 px, each in its OWN out dir (the renderer wipes its out dir).
5. PROOF, all opened by you: (a) per family one sheet in REFHIT1's layout (tools/refhit_sheet.py): the film rows on top, TODAY's
   run, then the NEW run, same ms columns, flipped as the page shows them; (b) the numbers table: film / today / new; (c) a 12 s
   film from the fixed side camera: the six exchanges in a row, today then new (same tool, same camera); go through its frames
   yourself before calling it good; (d) the join numbers of the new runs against a LIVEGUARD1 loop frame (tools/liveguard_join.py).
6. Write `docs/MOVEPUNCH1_RESULT.md`: what was built and how, the table, what failed a gate, and PHASE B's plan in ONE re-render
   with LIVEGUARD1's phase B (every run starts and ends on a loop frame, has the lead-in, and its reaction at film size; strength
   tiers light / heavy / crit; size in runs and hours).

## NOT in phase A
No file under proto/twohands/img, assets/fight4, scripts/ or tests/ changes. No table is edited. Nothing ships to the page or the
.exe. Real-film frames stay in ops/previews (never in docs/ or git).

## OWNED FILES
docs/MOVEPUNCH1_RESULT.md, docs/movepunch1/ (OUR frames and charts only, jpg under 300 KB), ops/previews/s600_movepunch1/
(renders, films, sheets with film rows; not in git), tools/movepunch_*.py|gd, and a `blend=` / `lead=` option added to
tools/pics2d_anim_react.gd ONLY if it changes nothing when the option is absent (prove it: one shipped run re-rendered without
the option is pixel-identical to the installed one, or say by how many pixels it differs today). Worktree: E:/FightCamp/wt/walk2b
(free, seeded, imported), branch `movepunch1` off origin/main.

## Test command
No game code changes. Parse-check any new or edited tool (`--check-only` through godot_slot). The proof is the sheets and the film.

## Contract
- OWNS: the files above
- RED_TEST: none (no game code); REFHIT1's table is the red reading of today
- REGRESSION: `git status` shows no change under proto/twohands/img, assets/fight4, scripts/, tests/; the renderer without the
  new option renders what it rendered before
- VISUAL: every sheet and the film's frames opened by you; a man who shows his back, crosses his legs, kneels or turns over
  15 deg = that reaction is rejected, not shipped to the owner's eye

## Prior research
`python ops/Tools/prior_research.py hit reaction anticipation head snap`: REFHIT1 (the targets), K51_THE_HIT_RESPONSE (head
first, the trunk follows), S310_REAL_FIGHT_GAPS (he answers in 0.1-0.3 s, never freezes), CASCREFINE1 / GROUNDLOCK1 (what
failed and why), FILMANIM1 (the Animo takes at 2x), LIVEGUARD1. Say which verdict each choice follows.

## What would a human do?
An animator lays the film strip over his own frames, pulls the reaction down until the head travels what the film's head
travels, makes the man flinch a beat early, and shows the director six poses before rendering a single run.

## Prefab check
On disk: the bought Animo pack (28 of 121 takes baked on our boxer - watch a take's preview before choosing it), the MoCap Online
pro_* clips, 487 Mixamo clips in his Downloads. No purchase, no download.

## Feedback loops
None in the rules. In the pipeline: a smaller reaction ends nearer the guard, so the join back gets easier, not harder; the
lead-in moves the man before contact, which can pull the head OFF the glove at contact (the punch then misses by eye) - cap:
at the contact frame the glove still touches the head (the picture gate / contact check on the mask), measured on every run.
One-rep trial: the jab light alone, one colour, its sheet beside the film opened, before the rest.

## PC rules
Godot only through `python ops/Tools/godot_slot.py run --who MOVEPUNCH1 -- ...`; windowed renders only on the hidden desktop
(`python tools/hidden_desktop.py run ...`), never two at once; the watchdog before each heavy job (RED = wait); CPU under 84 C.
Nothing opens on the monitors: pictures and films are opened with the file tool (films as frames). Cascadeur and Blender hidden
only. No .exe export.

## Acceptance
Six reactions with the lead-in rendered at Mid in both colours, every gate measured, the sheets beside the film, the film, the
join numbers, the phase B plan; committed by pathspec and pushed on branch movepunch1 (docs + tools only), NOT merged. End with
MOVEPUNCH1 DONE or MOVEPUNCH1 FAILED: <reason>.
