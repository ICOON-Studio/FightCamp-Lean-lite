# TASK ANIMLIB1 - the animation piece library: every piece the fight rules need, what we own, where each missing one comes from (S607)

Status: DONE (S607, collected; S610 marked it so the visual-gate check stops listing a finished brief)

Kind: study (read-only inventory + sourcing plan; no rendering, no animation edits). Model: Opus 5.5, high.
Discipline: game animation pipeline, motion capture sourcing, combat animation. Seat: console worker (PC).
Read first: `ops/research/WORKER_S566.md`, then `python ops/Tools/prior_research.py animation pieces clips sources blend` and the
canonical pages it names (research/topics/clips_sources.md, research/topics/playback_blend.md), K34_NBA2K_TRANSITIONS.md,
J49_MECHANICS_MEET_PRESENTATION.md, the FIGHTPLAYER2 METHOD line in NEXT_SESSION_PROMPT.md / roadmap `now`, docs/OVERHAND5_RESULT.md
(the Cartwheel lift from film), ops/research/ACTORCORE_S602.md.

Work on `main` in E:/FightCamp/Lean, write only your owned files, commit by explicit paths (`git commit -- <files>`): two other
workers edit beside you (proto/mmaduel/web/ and wt/mmaport3). Nothing opens on the owner's monitors (file tools only for pictures).
No Godot window, no render, no download, no purchase.

## Why (the owner, S607)
He asked: "would be good idea to build a library of the animations from all combinations that are possible to happen depending on
the rules of the fight ? how many would that be ? could we find real footage and blend it in real time on our fighters ?" Claude's
answer: whole pre-rendered combinations ~1,400 clips (55 action cards x 16 start positions = 293 pairs x outcomes x answers x
ranges); the game (Godot, 3D) instead needs ~250 PIECES blended live (each technique's start / contact / recovery, each answer's
reaction, each position's idle and its links), real footage lifted OFFLINE onto our rig (as the overhand was), never live. His
answer: "Yes, add the study".

## THE TARGET (the owner, while this brief was written: "the web page is just for me and friends to test you should be focus on
## building a AAA ufc6-like quality fight")
The library is for the GODOT game's 3D fight at UFC 6 quality - pieces blended live on our MetaHuman fighters. The web page's 2D
renders (proto/twohands/img/layers) count as REFERENCE only, never as owned pieces. Judge every source against UFC 6 (J49 and the
UFC studies in prior research: what EA's pipeline does - real fighters on a mocap stage, hit reactions, transitions); say per piece
whether its source can reach that bar, and what the gap to UFC 6 costs (money, time) in the result's owner section.

## Do
1. THE PIECE LIST from the rules data (proto/mmaduel/engine/content_v14.json + content_v15.json, rules_v15.json; the resolver
   proto/mmaduel/engine/v12/resolve.mjs for what each outcome shows): every piece the fight can call for, one row each:
   technique pieces (each card that moves the body: start / contact / recover, by start position and, for strikes, range),
   outcome pieces (landed head / body / legs, blocked by each fitting answer, slipped, missed, short, knocked down, a takedown that
   works / is sprawled), answer reactions (the 15 reaction cards + Guard), position idles (16, top and bottom), position links
   (every legal from -> to the cards allow), the knockdown, the get-up, the referee stand-up, the clinch entries and breaks.
   Count them; say which pieces are shared (a cross from MID and CLOSE may be one piece with an offset) and justify each merge.
   Check Claude's two numbers (~1,400 whole, ~250 pieces) against your count and say where they were wrong.
2. WHAT WE OWN, per piece (for the 3D game): assets/anim/ (the Godot clips;
   list by folder), the 17 ActorCore motions, the Cartwheel overhand, the GrappleMap positions (assets/grapplemap), Mixamo / CMU /
   other packs named in clips_sources.md. A piece counts as OWNED only if a file exists and a still or a film of it was approved
   (say which); otherwise PARTIAL (exists, not approved / wrong size / boxing only) or MISSING.
3. SOURCES for every MISSING / PARTIAL piece, cheapest honest one first, with its licence: owned packs; buying (ActorCore / Rokoko /
   Mixamo free; price per clip, from the vendor page you can read without signing in - no purchase); lifting from footage we may use
   (our own film, licensed clips, Cartwheel; broadcast fights only as a visual reference, never the source of the motion - say so per
   row); hand-keyed in Cascadeur (the owner's tool); generated (Higgsfield study verdicts). One line on why live (runtime) lifting
   from video is not the method, with numbers from the prior studies.
4. THE ORDER: which 30 pieces first (the ones a bout of the live rules uses most: count them from 200 recorded bouts of the engine,
   proto/mmaduel/engine/v14 run tools - LOOKAHEAD v LOOKAHEAD, the four fighters), then the rest in batches.
5. The owner-facing table as our own HTML page (no Excel on this PC): `docs/animlib/ANIMLIB1_table.html` (sortable: piece, kind,
   position, owned / partial / missing, source, cost, priority) built by a small script `docs/animlib/build_table.py` from
   `docs/animlib/pieces.csv`; plus the map frame: `python ops/Tools/opsboard/map_board.py cards ...` is Claude's job - do not edit
   ops/.

## Feedback loops
None: a study, no rule or number changes.

## Not allowed
No change under proto/mmaduel/, proto/twohands/, scripts/, assets/, ops/. No render, download or purchase. Never `git add -A`.
Ask nothing: decide and write it in the result.

## Contract
- OWNS: docs/ANIMLIB1_STUDY.md, docs/animlib/
- RED_TEST: none (study)
- REGRESSION: none
- VISUAL: none (the table page is opened by Claude)

## Result
`docs/ANIMLIB1_STUDY.md` (under 400 lines): the counts (pieces by kind, shared merges, whole-combination count), owned / partial /
missing totals, the source mix with cost, the first 30, the method line on live lifting, and the open choices for the owner
(money, which source he prefers). RESULT lines:
- `RESULT: pieces -> <n> total, <owned> owned, <partial> partial, <missing> missing`
- `RESULT: whole combinations -> <n>`
- `RESULT: first batch -> 30 pieces, <n> owned already, est. cost <amount>`
Commit by explicit paths, push, last line `ANIMLIB1 DONE`.

## Prior research
clips_sources, playback_blend, K34 (motion matching ruled out at our scale), J49, HIGGSFIELD_MMA_PIPELINE_STUDY, OVERHAND5 (Cartwheel
lift), ACTORCORE_S602, REFHIT1 (real film as the ruler).

## What would a human do?
Before buying or rendering anything, list exactly which moves the game can show, tick what is already on disk, and price the rest.

## Prefab check
This study IS the prefab check for the fight's animation: every piece gets its cheapest existing source before anything is made.
