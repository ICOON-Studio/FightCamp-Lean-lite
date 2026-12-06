# ACTORCORE1 - the 17 bought ActorCore motions downloaded, retargeted, and first measured (S603, 6 Dec 2026)

His purchase (ops/research/ACTORCORE_S602.md, Q-413 "Yes, buy those", "Yes, download them"). All 17 downloaded on the Male Robot,
Blender, 60 fps, into E:/FightCamp/packs/actorcore/Motion/*.fbx (outside git; Standard licence: games yes).

## Retarget
`tools/actorcore_bake.gd` = the Animo route (tools/animo_bake.gd) with the CC_Base_* name table (on tools/cartwheel_bake.gd, so
bones / probe / lean= work too). Baked to E:/FightCamp/packs/actorcore/baked/animo_<stem>.res (outside git). All seven boxing
takes baked with 0 errors; the kicks / knees / elbows wait for the kick deck.

## First measure (tools/actorcore_measure.py on tools/cartwheel_read.gd ... full hips)
LIVEGUARD3's waiting-men measures, real = p10-p90 of the real fight's 2 s windows, each man in his own frame (origin = the
middle of his ankles, as the film reader). A 3D reading of the take alone: a first sort, not the film verdict.

| take | head travel / 10 s | head box 2 s | chest 2 s | hip bob 2 s | stance change 2 s | closest 1 s repeat | in range |
|---|---|---|---|---|---|---|---|
| real | 164-386 | 9.3-36 | 4.3-10.1 | 8.3-17.3 | 14.8-53.5 | 7.6-14.4 | |
| **Footwork Move 02** | 354 | 11.6 | 8.2 | 7.5 (low) | 37.9 | 2.1 (low) | **4 of 6** |
| Boxing Idle | 434 (high) | 18.3 | 6.5 | 6.0 (low) | **0.3** (low) | 3.1 (low) | 2 of 6 |
| Head Sway + L / R dodge | 616 / 591 | 64 / 63 | 17 / 13 | 10 / 11 | 30 / 28 | 7.3 / 6.6 | 2 of 6 |
| Large Step L / R dodge | 464 / 616 | 30 / 59 | 25 / 27 | 24 / 22 | 76 / 69 | 7.2 / 11.5 | 1-2 of 6 |
| Right Ducking | 583 | 33 | 20 | 20 | 67 | 4.7 | 1 of 6 |

## Reading (Claude)
- **Footwork Move 02 is the waiting base**: it steps like the real men (stance change 38 cm in 2 s, real 15-53 - our loops read
  2-14) with the head and chest in range. It answers LIVEGUARD5's open gap (steps in the wait). Its weakness: it repeats (2.1 cm,
  a cyclic drill) - cut it into windows and mix, as LIVEGUARD3 did with the Animo takes.
- **Boxing Idle is an upper body only**: head and chest alive, feet planted (0.3 cm). Use it under a stepping base, not alone.
- **The dodges and the duck are EVENTS** (big by design: 2-3x the wait's motion): the head-movement answers of the card fight
  (slip / sway / duck / side step), not the wait.
- Next: LIVEGUARD5's worker (or the next waiting-men round) films Footwork Move 02 windows on our men and reads them with the
  real film reader (tools/liveguard3_audit.py) before anything is installed.
