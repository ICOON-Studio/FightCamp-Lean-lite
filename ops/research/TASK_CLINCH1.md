# TASK CLINCH1 - knees, elbows, grips and cuts: the design map and the greybox probe (S612)

Kind: design + probe (engine keys + content + measurement + two critics; no page or game screen). Model: Opus 5.5, high.
Discipline: fight rules design on the JS engine (proto/mmaduel/engine), the KD20 instrument, a fixed-plan grid search.

## Why (the owner, word for word)
S612: "when knees and elbows will be implemented?" then "add knees and elbows now i expect deep implentation and more
features". Claude's design direction is ops/research/CLINCH_SCOPE_S612.md - READ IT WHOLE: six parts (grips, knees, elbows,
the clinch as a door, cuts, ground elbows) that feed each other, the risks, the order. Today's facts:
docs/kneeelbow/KNEES_ELBOWS_S612.md. The old clinch scored 4 with critics (S596): a place with two buttons. This one must be a
position with a game in it.

## Do - in order; each step on the one-rep trial first (50 bouts a pairing), the full instrument only for a survivor
1. THE MAP. docs/CLINCH1_MAP.md: every new card (name, who carries it, costs, from where, what it does, what answers it), the
   grip state machine (OPEN TIE / HEAD CONTROL / UNDERHOOK; how each is won, held, broken; the fence), the cut line (3 grades,
   what each costs, how it grows, the doctor), the break choices, the referee's clinch break, what the judges count, what each
   bot does in the clinch. Decks stay 23 cards: say which cards each fighter gives up. A table of EVERY MENU the mechanic will
   appear on and what each is wired to (CLAUDE.md "every new mechanic: wired, shown, 7+").
2. THE GREYBOX. A layer + off-by-default rule keys on the v12 engine and a content file content_clinch1.json (never LIVE /
   TEST files). Build the smallest honest version of ALL SIX parts - if a part cannot be expressed without a new engine
   concept, add the concept behind a key (grip state, cut line) rather than faking it with a status flag.
3. THE PROBE on TEST 2.1 (rules_v19 + rulings + kd_test.json + test21.json) with KD20's instrument:
   - the 10 release gates within their bars; READCARD1 7/7;
   - the clinch is used: 10-25% of turns are spent in a clinch across the 16 pairings, each fighter's own clinch cards played
     in at least 15% of his bouts;
   - no fixed plan above 60% v the field with the clinch on (a grid SEARCH for the best fixed plan incl. "clinch every turn",
     "knee until he breaks", "elbow for the cut" - memory S600: hand-written bars passed a broken build twice);
   - each new card alone moves its owner 2-5 points, none above 6 (the swing tool of nwgrey2 shows how);
   - TKO - CUT ends 2-6% of bouts, never from one strike; finishes stay 25-60%;
   - the thinking premium (core3_skill-style: the LOOKAHEAD bot v the same bot blind to the grip / the cut) is at least 5
     points: the grip and the cut must reward reading, or they are decoration.
4. TWO FRESH CRITICS on DEPTH and BALANCE only (no fun / PLAY score - it is not played yet): each opens with
   ops/research/CRITIC_PACK.md + ops/research/CRITIC_ACCESS.md, is given the map and the numbers, never an earlier score; one
   reads the code. Each must say which options are missing / useless and end with the list that takes it to 10/10. Use
   Claude subagents (Agent tool) as the critics. Bar: both at 7+. Below it: one more design round on what they named, then
   critics again; after two rounds under 7 STOP and write "cut it or keep it" with the evidence.
5. Never change LIVE 1.9 / TEST files. No page, no game screen, no 3D in this task (CLINCH2).

## Feedback loops
- Grip -> knees -> his breath down -> he cannot break -> more knees. Caps: a knee costs the kneer breath; a grip ends when
  answered or after 2 of his turns; each failed break adds +1 to the next; the referee breaks a clinch after 2 turns with no
  work; the breath floor on the feet (TEST 2.1).
- Elbow -> cut -> his Reads cost more -> he answers worse -> more elbows land. Caps: a cut grows only on a clean head hit,
  one grade a turn at most; the corner closes one grade between rounds; grade 3 is the doctor, not more damage.
- Fence -> stronger clinch -> more cage pressure -> stays on the fence. Cap: the cage rule's own pin at 3 and its resets.
- One-rep trial (50 bouts Kickboxer v Wrestler and Boxer v BJJ) before every full run; stop at any fighter above 70%, a
  clinch share above 40%, or cells that converge.

## Not allowed
No change to LIVE / TEST files; off = byte-identical bout logs (a check proves it). No fun words. Never `git add -A`,
`reset --hard`, `checkout .`, `clean`, a bare stash. Node at idle priority, at most 2 node lanes and NONE while the watchdog
reads RAM above 80% (the owner plays games on this PC - it read 84-86% this evening: wait, do the map first); the watchdog
before each batch: `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`. Rows under
E:/FightCamp/wt_tmp/CLINCH1/rows, deleted once tabled. Nothing opens on the owner's screens. No Godot in this task.

## Work
Worktree: the one Claude names in your launch prompt; branch clinch1 from origin/main. Commit by explicit paths, push the
branch, never merge.

## Contract
- OWNS: proto/mmaduel/engine/clinch1/, proto/mmaduel/engine/content_clinch1.json, proto/mmaduel/engine/check_clinch1.mjs,
  proto/mmaduel/engine/v12/odds.mjs, v12/resolve.mjs, v12/state.mjs, v12/turn.mjs, v12/bots.mjs (guarded lines behind
  `rules.clinch1`, off = byte-identical), docs/CLINCH1_MAP.md, docs/CLINCH1_RESULT.md, docs/clinch1/,
  ops/research/CLINCH1_CRITIC_A.md, ops/research/CLINCH1_CRITIC_B.md
- RED_TEST: proto/mmaduel/engine/check_clinch1.mjs (off = byte-identical logs; with it on: a Knee to the Head is illegal
  without HEAD CONTROL, a grip ends when answered, a grade-3 cut stops the bout at the round's end, the referee breaks a
  workless clinch - red on main: no clinch1 key)
- REGRESSION: `node proto/mmaduel/engine/check_kd20.mjs`, `node proto/mmaduel/engine/check_v15.mjs`,
  `node proto/mmaduel/web/check_web.mjs`
- VISUAL: docs/clinch1/map.png - ONE picture of the grip state machine and the cut line, 1920x1080, rendered with
  `python tools/render_mockup.py`, opened by you (little text, no glow)

## Result
docs/CLINCH1_RESULT.md, opening with ONE plain line for the owner, then: the gates table (on v off), the clinch share and
card use, the fixed-plan grid, the solo swings, the cut numbers, the thinking premium, both critics' scores with their
to-10 lists, what was changed between rounds, and "build it" or "cut it or keep it". `RESULT:` lines for every check.
Last line `CLINCH1 DONE`.

## Prior research
ops/research/CLINCH_SCOPE_S612.md (the direction), ops/research/topics/clinch.md (settled real numbers: UFC clinch ~18% of
fight time, most of it on the fence; boxing ~10%), ops/research/Q65_MUAY_THAI_TECHNIQUES.md (the Thai vocabulary, cut_threat),
ops/research/G39_THE_CLINCH.md (what breaks it, per ruleset), ops/research/FIGHT4MMA_MAP_S591.md (the old Knee / Elbow cards
and why its clinch scored 4), ops/research/CUTMAN_MAP_S439.md (cuts in the old boxing game), docs/deckref/LESSONS.md and
docs/allcards/ALL_CARDS.xlsx tab "MMA Arena" / "Mixed Martial Cards" (how two MMA deckbuilders did knees, elbows and clinch -
lessons only, nothing copied), docs/STANDUP_RESULT.md (the referee rule's pattern). Run
`python ops/Tools/prior_research.py clinch knee elbow cut` first and say which verdict you follow.

## What would a human do?
A combat designer adding the clinch to a card fighter builds it as a mini-game with its own resource (the grip), gives every
grip two threats so the defender has to read which is coming, makes the exit a decision, and adds one new way to win (the
cut) so the close range changes how the whole fight is played - then proves on the instrument that it is used, readable and
not dominant before any art is made.

## Prefab check
None to take: the engine, the instrument (KD20), the swing tool (nwgrey2) and the grid search are ours. The animations we own
(ActorCore knee / elbow strikes, Mixamo) are for CLINCH2.
