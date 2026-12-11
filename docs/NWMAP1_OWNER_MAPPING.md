# NWMAP1 - the owner's mapping of a New World character onto a fighter (S614, 11 Dec 2026)

His message in chat, word for word ("What do you think of this :"). Nothing here is measured or built. Claude's read is at the end.

## The mapping

| New World | Puncher's Chance |
|---|---|
| Character level | Fighter level 1-20, XP from bouts, 3 attribute points a level |
| 5 attributes | Power, Speed, Technique, Fight IQ, Conditioning |
| Threshold bonuses | A perk at 10, 15, 20, 25 and 30 in each attribute |
| Weapon and its scaling | Discipline (Boxing, Kickboxing, Wrestling, Jiu-Jitsu); each card scales on a primary and a secondary attribute |
| Two weapons equipped | Two disciplines trained; the deck draws from both card pools |
| Mastery, two trees | Discipline level 1-10 from landing its cards; two trees each |
| Gear with perks | The camp: coach, cornerman, gym. Three slots, each with one perk |
| Respec | Free between Gauntlet bouts, paid in the career |

## The rules that make it work (his)
- Old stat = attribute / 5. Attributes run 5 to 30, so today's 1-5 stats and all current balance carry over. The four fighters
  become preset builds.
- Eight stats fold into five. Technique takes wrestling and grappling. Fight IQ takes accuracy, defense and composure.
  Conditioning takes cardio and the three health bars.
- Thresholds give abilities, not numbers. One point of to-hit is about 7%, so the spread between builds stays within 2 points.
  Fight IQ 15 could start you with 2 Reads. Conditioning 20 could add the 1-breath floor.
- Trees hold what exists now. Nodes unlock cards, riders and keywords. The capstone is the signature meter: Combo chain, Chop,
  Control, Submission threat. Example trees: Boxing has Pressure and Counter; Jiu-Jitsu has Guard and Submission.
- Opponents use the same system. Each Gauntlet man is a level, an attribute spread and tree picks. That replaces the stat boosters.
- Resolve order: card base, attribute scaling, threshold perks, tree passives, statuses.

## Where each mode sits (his)
- Quick bout: preset builds at a fixed level.
- Gauntlet: one level per bout, so levels 1 to 9 and one discipline tree about half filled.
- Career: the full 20 levels, both disciplines and the camp.

## Claude's read (against docs/NWGREY2_RESULT.md and docs/NWGREY3_RESULT.md; NWGREY4 is running)
Keep: thresholds as abilities (NWGREY2: 10 of 12 number bonuses were too weak to matter); cards scaling on a primary and a
secondary attribute (NWGREY2 already derives accuracy that way); opponents as legal builds instead of boosters; the camp as the
gear slots; the three modes; the resolve order.

Five things to change or measure before it is a design:
1. "All current balance carries over" does not hold for the folded stats. NWGREY2 tried one Grappling bar and could not rebuild
   today's four (the Wrestler is wrestling 5 / grappling 3, the BJJ man 3 / 5); it needed Wrestling and Ground apart. With one
   Technique the two differ only through their cards' secondary attribute - a re-fit and a re-run of the ten gates, not a carry-over.
2. Fight IQ as accuracy + defense + composure is a stat every build buys: to-hit for every strike, every answer, the ground, and
   Reads at 15. Take to-hit out of it: a card hits with its own discipline's primary and secondary attribute.
3. Attribute / 5 leaves four points in five doing nothing. To-hit and "works %" can move every point (about 1.4% a point);
   damage and breath step at the multiples of 5, where the perks already sit.
4. The signature meter as a CAPSTONE takes it away from every fighter below the top of a tree - the whole Gauntlet (levels 1-9,
   half a tree). The meter should be the tree's root (weak at first), grown by the nodes.
5. Discipline level "from landing its cards" pays for throwing cheap cards, not for winning. Earn it from bouts fought with the
   discipline and from the gyms and teachers on the run map (docs/CAREERMODES1_DESIGN.md).
Also to measure: trees on a separate budget from attributes is the shape that failed in NWGREY3 (a run-end Boxer 86% v the
field) unless nodes are options, not power; NWGREY4 (one budget) reads exactly that. A level is 3 points, worth about 2-3 points
of win rate by NWGREY3's measure, so opponents must level with the player. Twenty-five perks and eight trees are a large set.

Next: NWGREY4's result first; then one probe of this mapping (five attributes with card scaling, the four presets re-fitted,
the ten gates, then thresholds) before anything is drawn.

## His answer (11 Dec, S615)
Asked "Do I take your mapping, with those five changes, into the next builds probe?": **"yes take my mapping with your five
changes"** -> ops/research/TASK_NWMAP1.md (after NWGREY4: the six old bars are mispriced, best build 79% v a cap of 70).
