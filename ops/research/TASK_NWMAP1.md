# TASK NWMAP1 - the owner's build mapping measured: five attributes, cards that scale, the four fighters as presets (S615)

Kind: probe (engine keys + measurement; no page, no game screen). Model: any strong coding agent (Arena) / Opus 5.5.
Discipline: rules design on the JS engine (proto/mmaduel), the KD20 instrument (ten gates), NWGREY4's search and tables.

## Why
The owner mapped a New World character onto a fighter (docs/NWMAP1_OWNER_MAPPING.md - read it whole: his table, his rules,
Claude's read with FIVE CHANGES). NWGREY4 (docs/NWGREY4_RESULT.md, merged, off) then showed the six bars we were testing are
mispriced (best build 79% v the field, cap 70; Ring IQ the best buy for three arts, Ground and Cardio bad buys). Asked "Do I
take your mapping, with those five changes, into the next builds probe?" he answered: **"yes take my mapping with your five
changes"**. This task measures that mapping. Nothing of it is built or shown; balance and depth only (no fun score).

## What is measured (each behind keys of its own, all off by default; your files under proto/mmaduel/engine/nwmap1/)
1. FIVE ATTRIBUTES, 5 to 30: Power, Speed, Technique, Fight IQ, Conditioning. A fighter is level 1-20 with 3 points a level
   on top of a floor (find the floor that makes the four presets legal at the level you fit them to).
2. CARDS SCALE on a primary and a secondary attribute by their discipline (Boxing, Kickboxing, Wrestling, Jiu-Jitsu) - write
   the table (docs/nwmap1/scaling.md): which two attributes each discipline's strikes, takedowns, ground moves, submissions
   and answers read. CHANGE 2: to-hit comes from the card's own primary and secondary attribute, NOT from Fight IQ. Fight IQ
   is answers (the defender's side), composure on the ground and the Read perks.
3. CHANGE 3 - EVERY POINT COUNTS: to-hit and "works %" move a little on every attribute point (start: about 1.4% a point);
   damage and breath step only at the multiples of 5, where the perks sit.
4. THE FOUR FIGHTERS AS PRESETS: re-fit Pressure Boxer, Range Kickboxer, Chain Wrestler and BJJ Technician as legal builds
   of this system. CHANGE 1 is the question here: can ONE Technique bar tell the Wrestler from the BJJ man through their
   cards' secondary attribute alone? Arm T1 = his five attributes. Arm T2 = Technique split in two (Wrestling / Ground), six
   attributes - run it ONLY if T1 fails bar (a).
5. THRESHOLD PERKS as ABILITIES, not numbers, at 10 / 15 / 20 / 25 / 30 of each attribute. His examples: Fight IQ 15 = start
   with 2 Reads; Conditioning 20 = the 1-breath floor. Write the 25 (docs/nwmap1/perks.md), each one line a player can read.
6. CHANGE 4 - THE SIGNATURE METER IS THE TREE'S ROOT: every fighter has his discipline's meter from level 1, weak (cap 1 or
   a slower fill), and tree nodes grow it. Use NWGREY4's trees and its ONE BUDGET as they are (a node costs a point of the
   same budget - the shape that measured flat); do not design new trees here.
7. OPPONENTS ARE LEGAL BUILDS: the Gauntlet's eight men as a level + a spread + picks, replacing the stat boosters; the
   player gains one level a bout.
Not in this probe (list them in the result as "next"): two disciplines in one deck, the camp's three slots, respec, how a
discipline level is EARNED (CHANGE 5: from bouts and teachers, never from landing cards - a rule for the run design).

## Do - in order; a one-rep trial (50 bouts Boxer v Wrestler and Kickboxer v BJJ, the log read by eye) before every full run
1. Base LIVE 1.9. Control: every nwmap1 key off = byte-identical bout logs (a check).
2. THE PRESETS (arm T1, then T2 if needed): bar (a) the 4 x 4 match-up table within 3 points of LIVE 1.9's in every cell and
   the ten release gates pass. Report the attribute spreads you ended with.
3. THE SEARCH (NWGREY4's method: sampled legal builds v a field of today's four + drawn builds) at level 9 and level 20:
   bar (b) best v the field at most 65 (level 9) and 70 (level 20); at least 60 builds in the 50-58 band; (c) no must-buy
   and no dead attribute: the least-squares win % per attribute point between -1.0 and +2.5 for every art.
4. THE PERKS, each alone (16 builds with and without, the same seeds): bar (d) a solo swing of +2 to +5 points; none held
   by more than 70% of the top 20.
5. THE LEVELS: bar (e) one level of edge is worth 2 to 3 points, three levels at most 10; the Gauntlet curve with the
   player one level a bout v men at the same level: the player's win % per bout stays 45-60.
6. A key that fails gets at most TWO re-sizing rounds, then it is reported as failed with what was tried and the next lever.
Smaller samples first; say in the result exactly how many bouts each number rests on.

## Feedback loops
- Fight IQ -> better answers and more Reads -> more sure stops -> rounds won: capped by Reads 3 and by to-hit being OUT of
  Fight IQ (change 2); watch the Read premium (stop above 20).
- Conditioning -> breath and health -> longer bouts -> more cards: watch the finish gate (60%) and bout length.
- Power -> damage -> knockdowns -> finishes: the same gate; damage steps only at the fives.
- Level -> 3 points -> wins -> XP -> level: opponents level with the player (item 7); the cap is level 20; bar (e).
- A perk + a tree node + a status on the same number: one resolve order (card base, attribute scaling, threshold perks, tree
  passives, statuses) and the engine's existing caps on every meter.
- Stop any run at a fighter above 70%, a finish rate above 70%, or cells that converge.

## VISUAL GATE
VISUAL: none in the cloud - give the search as tables (docs/nwmap1/*.md); Claude draws the picture on the PC after.

## Not allowed
No change to LIVE / TEST files (rules_v19.json, kd_test.json, test21.json, content_v19.json, rulings.json) and none to
NWGREY4's files beyond imports: your keys live in your own files and guarded lines; every key off = byte-identical bout
logs. No new tree design, no second discipline, no camp. No page / game screen. No fun words. Node only: no Godot, no .gd
file. Never delete, skip or loosen an existing test or check. Never `git add -A`, `reset --hard`, `checkout .`, `clean`, a
bare stash. On the PC: at most 2 node lanes while the watchdog reads GREEN or AMBER and FREE physical RAM is 3 GB or more.

## Work
Arena: the public mirror ICOON-Studio/FightCamp-Lean-lite, your own arena/ branch, commit and push after every finished
step (tables in docs, not raw row files), ONE pull request at the end, never merge. A PC worker: the worktree and branch
Claude names.

## Contract
- OWNS: proto/mmaduel/engine/nwmap1/, proto/mmaduel/engine/check_nwmap1.mjs, docs/NWMAP1_RESULT.md, docs/nwmap1/
- RED_TEST: proto/mmaduel/engine/check_nwmap1.mjs (keys off = byte-identical logs; a preset is a legal build of its level;
  to-hit moves on every point and damage only at the fives; a perk does what its line says on a scripted bout; the meter
  exists at level 1; red before the layer exists)
- REGRESSION: `node proto/mmaduel/engine/check_nwgrey4.mjs`, `node proto/mmaduel/engine/check_kd20.mjs`,
  `node proto/mmaduel/web/check_web.mjs`
- VISUAL: no

## Result
docs/NWMAP1_RESULT.md, opening with ONE plain line for the owner (does his mapping hold with the five changes, and what
breaks); then per item: what it does in one line, its bar with PASS / FAIL and the bouts behind it, the rounds tried; the
T1 v T2 answer; the 25 perks' table; what is "next"; `RESULT:` lines for each check and measurement. Last line `NWMAP1 DONE`.

## Prior research
docs/NWMAP1_OWNER_MAPPING.md (whole), docs/NWGREY4_RESULT.md (the one budget, the mispriced bars, section 7),
docs/NWGREY2_RESULT.md (one Grappling bar could not rebuild the four; number bonuses too weak to matter),
docs/NWGREY3_RESULT.md (trees on a separate budget: 86%), docs/NWBUILD1_COMPARE.md (his earlier picks),
docs/KD20_RESULT.md (the instrument), docs/allcards/rulebooks/ours.md (the rules as built).

## What would a human do?
A systems designer handed the owner's character sheet does not argue with it on paper: he re-creates today's four fighters
inside it, checks they still fight the way they do, then lets a search try to break it before anyone draws a screen.

## Prefab check
None to take: the engine, the search and the tables are ours (NWGREY4). The mapping is the owner's own; no text or number
of another game is copied.
