# S577 digest (2026-11-28, Opus 5.5)

## Owner this session
- "HAVE THE PLAYTESTERS PROVIDE SOLUTIOns report bugs and rate the current build after they play it and suggest ideas" -
  built into every verdict prompt (versus_by_message.mjs balance=1: BUGS with a fix each, BUILD 1-10, IDEAS, every problem
  with its solution; Ziva briefs TASK_CUPZIVA577A/B). Memory: feedback_playtesters_bugs_build_ideas_s577.

## Script your fighter (his game, proto/octagon/limb_mode.mjs, limb.html)
- r27L collected (S576's bout): Dola (Silk, out) KO R1 over Ziva (Body Shop, press), Ziva landed 0. Balance Dola 6, Ziva 2.
  Both: the out-fighter's step-in punch stepped him back out for free; Ziva: a Mid counter sealed at Long did nothing.
- Fixes (v0.577.1): limbMeet - a card thrown standing still is checked where both men end up (steps first); stickMove OFF in
  this mode (the legs step you out); a card that cannot be thrown says so in the log. The bots never stepped in to hit and run
  (limbBotStick 0.35 added): bots 46-53% (s577/limb_meet.txt).
- r28L: Ziva (Silk) KO R2 over Dola (Body Shop). Balance Ziva 6 / Dola 5; Out-Fighter 8 / 9; Pressure 5 / 3; BUILD 7 / 8.
  Ziva's 7 bugs: silent Hold Ground for a fizzled move (FIXED limbFizzNone), the Check Hook pivot spent ring space at Long
  (FIXED limbNoPost - no punch moves you), lhook3 printed 6/4 played 7/5 (FIXED: show prints NOW speed/damage per punch),
  rock line off by one (not a bug: the help's '5+' is generic; show now prints both men's rock lines), the driver.log showed
  Dola's sealed plan (FIXED: plans and WHY go to the seat's folder), counter damage below the log (NOT reproduced: 16 -> 10
  as logged), the every-5 body rule (works as coded; help now says the Liver Hook's damage does not count). Mid-bout bug:
  the limb help said "no hand" then explained discard (FIXED). Ideas: forecast at seal time (done), body shots that drain
  now (bots: no change), a staggered man may step back (not tried).
- limbPressClose 1: a Pressure punch landing at Close +1 speed (Pressure 2-5 from every seat); bots 45-54% (s577/limb_r28fixes.txt).
- r29L Claude (Ghost) v the limb bot (Truck): KO R2. The counter-puncher's +3 on a man stepping in made one counter 7-8 -
  it punishes the style that must step in. limbCtrIn 2 measured 47-53% (decide after r30L). Tells and Read Tendencies had no
  use inside a two-action roll: limbTell built (OFF until r30L): a tell carries to the next roll - he seals first, you see
  the colour of his first action (versus_oct + limb.html).
- r30L Ziva (Iron, press) KO R2 over Dola (Ghost, counter). Balance Dola 4 / Ziva 6; Pressure 9 / 7; Counter-Puncher 3 / 4;
  BUILD 7 / 6. Both of Dola's counters were sealed with a step in; the steps met at Close and the counter-puncher's Close
  reach was lost on a step-in counter (FIXED). Ziva: chip scores but does not injure (NOT reproduced: 15 -> 11), the ring
  space never changed (FIXED limbOutCage: a step out costs 1, a step in wins 1, at 0 no step out), tells dead (limbTell ON),
  an undocumented trade reduction (open). Dola: no repeat penalty on the heavy hook, a counter in the right zone should half
  land, matchup hints at the select screen. Bots 45-55% (s577/limb_r30fixes.txt), v0.577.4.
- Board Q-S294-352: retire order.html (blocks ONERULES1, GUARDSTANCE1).
- r31L Dola (Truck, press) TKO R3 (body) over Ziva (Long Night, out). Balance 6 / 6; Pressure 8 / 8; Out-Fighter 4 / 7;
  build 6 / 7. Both seats' bug: a card was checked on your own step only -> limbBoth (every action thrown, the legs always
  move, the hand lands where both men end up; Check Hook meets a man stepping in at Close). That put counter-punchers at
  55-63% on the bots: limbCtrClose 0, limbCtrIn 2; limbPressClose 0 (Pressure rated 8). Stagger: only the step is cancelled,
  the bell clears it. No hand wording. Bots 44-54% (s577/limb_r31fixes.txt), v0.577.5.
- OWNER: "playtest it with ziva" (the ropes row) + "i want you and ziva to rate it on balance,fun,depth,clarity and propose
  improvements and ideas". Tool: proto/twohands/tools/limb_page.mjs (headless Edge that stays open: start/look/click/plan/
  hover/stop; a fresh Edge profile signs itself in - flags off sync/sign-in, connect only to the limb.html tab).
  PAGE RATINGS: Claude balance 6, fun 6, depth 6, clarity 5, build 6 (page_claude/PAGE_CLAUDE.md);
  Ziva balance 5, fun 6, depth 7, clarity 5, build 6 (page_ziva/PAGE_ZIVA.md).
  Fixed from them (v0.577.5-.6): picker dims instead of blocking, ROCKED greys attacks on action 1, true dim reasons, log grows
  with the reveal, last plan kept, NOW speed/damage on every punch card, 'DRAW 28 - 28', Guard text for a Pressure heavy.
  OPEN improvements: free feints win the Lead + ropes push + tell for 0 stamina (take two of three); Pull Counter Cross the
  strongest card (Ziva: once a round or 4 stamina); a 'why' line per exchange; momentum/commit/hard never used (carry
  momentum over the bell at half); ghost arrows for where the steps put you; a corner minute between rounds; drop the
  LEGS/BODY/HANDS tabs (Ziva - his own idea's UI: his call).

## Kicks
- KICKCHECK1: Check the Kick twice a round (checkOnce 2). Bots 40-57%, checks 0.91 -> 0.54 a bout; once a round put Shin
  at 60-62%; checkLow 79-85%; checkSt 2 no change (s577/kickcheck.txt). v0.577.2.

## Other
- MMCPLAY1 launched as an Opus console worker (terminal tab c1, resume note RESUME_S577_MMCPLAY1.md).
- Research index regenerated; visual-gate blocks on 9 older briefs.

## Later in S577
- Owner yes x2: limb.html shows LEGS, BODY and HANDS at once (no tabs); Guard BLOCK 3 (takes 3 off one punch, the rest
  gets through; bots 45-54%, s577/limb_guard3.txt). Feints win without the ropes push; Pull Counter Cross 4 stamina; a Rule
  line names the deciding rule under each exchange. v0.577.7-.8, pushed.
- Owner on versions ("which version you think is best the strip or the plain cards ?"): Claude recommended script your
  fighter as the game, fight.html as the clarity yardstick. Then: "keep working on this version with other agents too ...
  make it a real game for steam", "you can take anything you think can improve punchers chance from fightcamp", "its ok for
  now to have the full scope", "use the current fight hud fight.html ? and build on that ?" (Claude: yes - fight.html's look
  + limb.html's rules), "start the design with the agents ... but i only want to focus on the main fight first".
- PCSTEAM1 brainstorm sent: Dola, Kalli, John, Maria (seat_queue SQ343-346) and Ziva (chat). S578 writes the design.
- Still running at handover: PCSTEAM1 (five seats), MMCPLAY1 (Opus worker, terminal tab c1).
