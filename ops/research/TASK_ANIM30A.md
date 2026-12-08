# TASK ANIM30A - the first 30 animation pieces, part A: the standing pieces from clips we own (S608)

Kind: asset bake + measurement (no rules change, no fight-screen change). Model: Opus 5.5, high.
Discipline: 3D animation pipeline (retarget, bake, film), Godot 4.7.2. Seat: console worker (PC, GPU: bakes and films on the
hidden desktop).
Read first: `docs/ANIMLIB1_STUDY.md` sections 1-4 (the piece list and the first 30), `docs/animlib/pieces.csv` (the rows),
`ops/research/FIGHTPLAYER2_CRITIC_S512_BRIEF.md` section 3a-3c (THE RULE: the clip is the motion; code only chooses, places,
joins and finishes the last 30 cm of a straight - nothing re-bends a clip's bones), `ops/research/RETARGET2B_RESULT.md` (how a
bought clip on our body reached 7.0), `docs/REFHIT1*` / memory REFHIT1 numbers (real-film ruler for hits), `scripts/fight3d/v2/
ClipCensus.gd` (the clip database this batch adds to), the bake tools that exist: tools/actorcore_bake.gd, tools/animo_bake.gd,
tools/owned_mocap_bake.gd, tools/afretarget_*.gd, tools/stance_bake.gd, tools/step_bake.gd, tools/retarget_compare.gd.

Work in a NEW worktree `E:/FightCamp/wt/anim30a`, branch `anim30a`, cut from origin/main, SEEDED first
(`ops\Tools\seed_godot_cache.ps1 -Worktree E:\FightCamp\wt\anim30a`). E: is low (~14 GB free): bake output stays small (keep
only the clips and the films the result names; frame dumps go to E:/FightCamp/wt_tmp/ANIM30A/ and are deleted at the end).
Godot jobs one at a time through `ops/Tools/godot_slot.py`, windowed ONLY on the hidden desktop (`python tools/hidden_desktop.py
run ...`); the watchdog before each job, RED = stop and report.

## Why (the owner, S607-S608)
"the web page is just for me and friends to test you should be focus on building a AAA ufc6-like quality fight". ANIMLIB1 counted
140 pieces; the first 30 carry 77% of a bout. Board Q-S294-437 "Animation: start the first 30 pieces (about $12 + 6 Cartwheel
credits)?" - his answer: **"Yes, start the 30"**. This is part A: the pieces we can make NOW from clips we already own, while he
films the lift pieces (part C) and the ground pieces wait for part B (GrappleMap -> keys, after GROUNDFIX7's 89 passing moves).

## Do
1. The 15 standing pieces of the first 30 whose source is an owned pack (ANIMLIB1 table, column source): I_stand, I_loc_side,
   A_cover_head, T_step_back, L_tired, O_block_head, T_step_in, R_bell, L_hurt, A_cover_body, O_hit_jab, R_win, O_hit_cross,
   O_hit_body_straight, plus T_jab and T_cross_head re-checked (owned: confirm they still pass). For each: choose the take(s)
   from Punch PRO / ActorCore / Animo (name the file), retarget onto our MetaHuman body with the existing tools, bake, and add it
   to the clip database with its measured numbers (root travel, contact distance for strikes, head travel for hits - against the
   REFHIT1 real-film ranges). Layers (L_tired, L_hurt) are additive upper-body clips over the stance. Southpaw = the mirror.
2. A piece -> clip map `assets/anim/lib/pieces_a.json` (piece id, clip path, source file, licence, measured numbers, status
   PASS / NEEDS-FILM / NEEDS-KEYS) - the 3D stage will read pieces by ANIMLIB1 id through it.
3. One side-camera film per piece (fixed camera, both men head to feet when two are in it: the hit pieces play on a partner who
   throws the matching punch), plus one contact sheet of all 16. OPEN every sheet and film yourself before calling it done.
4. Where an owned take does not reach the bar (sliding feet, a hit that does not land at real-film size, a twist), do not patch
   the bones: mark it NEEDS-FILM (his filming list, part C) or NEEDS-KEYS (Cascadeur), with the reason in one line.

## Feedback loops
None: a bake of fixed clips; nothing it writes feeds back into its own input. (The clip database is read by the choreographer
later; no rule reads these numbers.)

## VISUAL GATE
- Red first: the current clip for each piece (or "none") filmed on the SAME fixed side camera before the new bake.
- Game camera: every piece also as one still from the fight's own broadcast camera, both men head to feet (no feet-only stills).
- Sheets and films OPENED by the worker (file tool only, nothing opens on his monitors); the result lists what was seen.
- No bone patch layer, no re-bend: a failing take is replaced or marked, never fixed in code.
- Closed only by his eye: the result ends with the sheet + films for him; Claude adds them to 8787/review.

## Not allowed
No change to scripts/ (the fight screen, the choreographer, the player), to rules, to proto/. No generator art, no Ludo (his rule).
Never `git add -A`. Do not touch E:/FightCamp/packs (read only). Ask nothing: decide, write it in the result.

## Contract
- OWNS: assets/anim/lib/, tools/anim30a_*.gd, tools/anim30a_*.py, docs/ANIM30A_RESULT.md, docs/anim30a/
- RED_TEST: tools/anim30a_check.gd (does not exist on main: loads pieces_a.json, every clip loads, root travel and contact numbers
  inside the bars written in the result)
- REGRESSION: tests/golden_path_test.gd unchanged
- VISUAL: docs/anim30a/sheet_side.jpg, docs/anim30a/sheet_game.jpg, docs/anim30a/films/*.mp4 (opened)

## Result
`docs/ANIM30A_RESULT.md`: per piece the take chosen, its numbers v the real-film range, PASS / NEEDS-FILM / NEEDS-KEYS, the
sheets and films. RESULT lines:
- `RESULT: tools/anim30a_check.gd -> <exact pass line>`
- `RESULT: pieces PASS <n>/16, NEEDS-FILM <n>, NEEDS-KEYS <n>`
Commit by explicit paths on `anim30a`, push, last line `ANIM30A DONE`.

## Prior research
ANIMLIB1 (the list, the order, the sources), FIGHTPLAYER2 (the clip is the motion), RETARGET2 / RETARGET2B (bought clips on our
body: 7.0 alone), REFHIT1 (real-film hit sizes), ACTORCORE_S602 (the 17 bought motions), OVERHAND5 / Cartwheel trial (a lift that
reached the game), memory: films from one tool scored blind, open contact sheets before a merge.

## What would a human do?
An animator starts a fight game's library with the clips the studio already owns: retarget, measure against real fight footage,
keep what holds, and send the rest to the capture list instead of hand-fixing it.

## Prefab check
The owned packs are the prefabs: Punch PRO (MocapOnline, bought), ActorCore (17 bought S602), Animo (owned). Licences as in
ANIMLIB1 section 2.
