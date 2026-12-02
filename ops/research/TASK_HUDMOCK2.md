# HUDMOCK2 - one mock-up of the fight HUD he picked: A (broadcast) as the base with C's beat-by-beat row (S596)

Kind: build (a static mock-up). Model: claude-opus-5-5.
Discipline: boxing (Puncher's Chance).
Read first: ops/research/WORKER_S566.md (commit / push rules), then this brief.

## Why (the owner, S595)
He asked for HUD ideas; three were drawn (ops/previews/s595_hud/a_broadcast.png, b_arcade.png, c_corner.png, built by
make_hud.py). His pick: "ok" to "A as the base, with C's beat-by-beat row". The Godot fight screen (GODOTFIGHT1B) is built to
THIS picture, at the game's 1920x1080.

## Prior research
ops/previews/s595_hud/make_hud.py (the art helpers, hud.css, the moment shown), memory: every value a WORD and a NUMBER ("wtf is
this" on speed dots); nothing written on or near the fighters; card text = action + numbers, no flavour phrases; no card cut by
the bottom edge.

## What would a human do?
Take A as it is, lift C's row in under the ring, and check it at both window sizes.

## Prefab check
Reuse make_hud.py's helpers (import or copy); no new art.

## Do
1. Open a_broadcast.png and c_corner.png with your Read tool, then read make_hud.py and hud.css.
2. ops/previews/s596_hud/make_hud2.py -> hud_ac.html + hud_ac.png at 1920x945 (his browser window) AND hud_ac_1080.png at
   1920x1080 (the game's window). The ring fills the top; the TV score bug (names, round, exchange N of 10, cards score); a name
   plate a man at the ring's edges with HEAD and BODY bars, STAMINA and GUARD as word + number, the range (Close / Mid / Long);
   the last exchange beat by beat for BOTH men (C's row: one column a beat - who did what, the card picture, the result as a word
   and a number); the hand of cards along the bottom (A's hand, with HIT % and DAMAGE as word + number, cost).
3. Open both PNGs with Read; fix overlaps, cut text, anything on the fighters, tiny text. Every number has its word.

## Not allowed
- Touch nothing outside ops/previews/s596_hud/. Nothing opens on the monitors (playwright headless only). No questions.

## Contract
- OWNS: ops/previews/s596_hud/ (make_hud2.py, hud_ac.html, hud_ac.png, hud_ac_1080.png, any cut art), docs/HUDMOCK2_RESULT.md
- RED_TEST: none (a picture)
- REGRESSION: none
- VISUAL: hud_ac.png and hud_ac_1080.png opened and checked by the worker, then by the main session

## End
docs/HUDMOCK2_RESULT.md (the two paths, what came from A, what from C, what you changed after looking), last line
`HUDMOCK2 DONE`. Commit your paths by pathspec, push, stop.
