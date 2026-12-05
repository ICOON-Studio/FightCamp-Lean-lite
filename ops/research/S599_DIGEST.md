# S599 digest (4 Dec 2026, Fable 5.2) - stage 1

## His words
- "have you reviewed the whole design/production plan for the punchers chance what qare the next steps has the fighter scale up been
  designed (attributes,unlocks,progression etc)" -> ops/research/PUNCHERS_CHANCE_PLAN_S599.md + board Q-S294-391 (open).
- "drop the 31" -> bust at 31 dropped (D-S599-31). "drop match the last card too" -> dropped (D-S599-M31). The card-game rules test
  (Q-385) is closed; the current fight is the one we lock; the cup plays CUR and H1A only.

## Landed and collected
- DEFENCE4: shell break dropped; candidate F2 (COVER costs 2, bots see generalship). Critic A depth 6 / balance 7 -> TASK_DEFENCE5
  (ceiling row first, the read panel as the bot's eyes, COVER wear). Not launched.
- KICKFIGHT2: built both homes, tests green, probe FAILED (reading 48.0 v always Step in 50.0) -> KICKFIGHT3 running (Step in by height).
- MATCH32 critic A 4 / 4; RESOLVE1 critic 6 / 4 / 6 / 5 / 5 -> TASK_RESOLVE2 (waits for GROUNDLOCK1: one worker on the fight screen).
- OVERHAND2: merged (dbd83dc89). 20 of 20 runs pass the picture check (OVERHAND1 0 of 20). His OK open (the worker's board question).
- WALK2B: merged. Four steps re-keyed in Cascadeur: slide 0.26 m/s inside the steps; critics about 6.
- WALK3: merged. Bounce loop re-keyed, FreeRing process_priority 10 (the body was placed one frame late: 2.7 cm), FREE PLAY plays the
  _c set. Every ruler bar passes (max 0.13 m/s, gate 0.287). Critics side 8/7/6/8, front 7/6/5/6 -> WALK4 running (guard rear knee,
  weight before the step, pivots, a dense critic window).
- CUP598 round 1 (3 players on CUR, 2 on the others): CUR fun 6.3 / mechanics 6.3 / depth 5.3 / clarity 7.3; H1A 6.0/6.0/5.0/5.0.
  The cup is PAUSED by its own low-memory stop (ops/research/cup598/STATUS.md); its fix copy C2 raises early endings 29 -> 42%.
- PROGRESS3 running (upgrade steps resized).

## Open defects found, not fixed
- The v2 3D fight stage has the same one-frame-late order as FREE PLAY had (FightStage._process before the AnimationPlayers): read
  from the code, not measured. Needs its own red check before the one-line fix.
- ops/Tools/check_workflow.py branch crashes on this repo (it diffs the old layout's folders).
- NIGHTRED598 (ten red nightly checks): worktree E:/FightCamp/wt/nightred598 seeded, NOT launched (memory 85-94% beside his game).
- rule_guard blocks any shell command whose TEXT contains engine or launch words while the watchdog is RED, even a heredoc that only
  writes a document: write such files with the file tool.

## PC
RAM 85-94% all evening with New World open; watchdog RED three times. E: 31 -> 20.7 GB free. About 7 GB of finished workers' scratch
in E:/FightCamp/wt_tmp (SHARPMEN1, NARRATE2-6, DECKS1-5, THINKLIFE5, HUDC1/2/5, EXCHFLOW1/2) waits for his yes; keep OVERHAND1/2,
WALK2B, WALK3, groundlock1, video_critic.

## Late S599 (4-5 Dec): the real-time idea -> the mix
- Draft 1 of a real-time skill-bar fight: five reviews (John 4/5, Dola 6/6, Ziva 6/6, Arena 5/6 and 4/5). Fails: reflex pace, the
  wind-up bar gave the answer away, a stamina spiral.
- His "Only the mix": the fighter boxes alone, the player casts. Built in the session (seats full): rules + bots + probe + page,
  docs/RTMIX1_RESULT.md. 14 probe rounds; a corner bias found and fixed; all bars pass. Page v0.599.2 after his notes (slower,
  real fighter pictures, action cards left / right, holo) and a reviewer's eight points.
- His play is the gate. Still running at the end: KICKFIGHT3, DEFENCE5, PROGRESS4, GROUNDLOCK1, the cup (John).
