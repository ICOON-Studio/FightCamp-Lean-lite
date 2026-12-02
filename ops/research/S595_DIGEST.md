# S595 digest (2 Dec 2026, Fable 5.2; handed over at 570k context, Fable's weekly limit at 93%)

## His words, in order, and what each became
1. Review board C532 on the uppercut card: "blues right hand doesnt make sense" -> one-change Ludo edit (the other glove to
   his cheek), `picks2/upper_s595.png`. Then in chat on a crop of the punching glove: "this angle is not normal for the glove
   you need to lower the left elbow" -> a second one-change edit (elbow low, forearm in one line with the glove) + a masked
   repaint of the cuff (it came out blue) -> `ops/previews/s591_cardart/picks2/upper_s595b.png`. NOT wired: he did not answer
   "use it in the game?" (passed over - do not ask again; wire it on his word).
2. C534 on the effects sheet: "more variety maybe ? all effects look similar" -> FX2, fight4.html v0.595.1 (16dc6433f): every
   moment its own look (`fx.js` `M[kind].look`: lock, shatter, star, pulse, whoosh, drop, chev, card, ghost), same API;
   `proto/twohands/tools/fx_sheet.py <out>` shoots all eleven on the real page. Sheet `ops/previews/s595_fx2/fx2_sheet.png`
   on the review board. He has not answered on it.
3. C533 / C535 (rear hook card, the roll at half size): "Looks fine".
4. "have we added the kicks yet ?" -> no; the rules test only. Then he quoted "The kicker was the weakest of the four":
   "what does that mean , how do you come up with the result , are you measuring him using his punches too ?" and "put the
   text here with your design for kickbox" -> answered in chat from `FIGHT4MMA0_RESULT.md` and the map (the kicker punches
   with 6s, has every kick at skill 8; one bot plays all four; +-6 a pairing).
5. "why yo udo not give him some special moves maybe superman punch or something" -> KICKSPEC1, a probe in a scratch copy
   (`ops/research/KICKSPEC1_S595.md`): the Superman Punch as a FAKED KICK lifts the kicker 42 -> 46 and boxer v kicker 62 -> 56
   in the whole fight (kickboxing only 54.7 -> 60.0); as a plain punch it did not help; the Spinning Back Kick is nearly dead;
   his wrestler problem stays (35). Nothing in the repo's rules yet.
6. "chk board" -> Q-S294-368 (the Mixamo clip batch): "Yes, download it". NOTHING HAD TO BE DOWNLOADED: his Downloads folder
   already held 487 Mixamo FBX from 28 Sep. 19 copied under clear names (`E:\FightCamp\downloads\mixamo_s595`, then
   `assets/anim/kicks/` + `assets/anim/grapple/`, UNTRACKED until each has been played on our fighter). Mixamo has no sprawl,
   armbar, choke hold, triangle, mount, guard, clinch or superman punch (24 searches). `ops/research/KICKCLIPS1_BATCH.md`.
7. Q-S294-367 (how does the new fight play?) is still unanswered.

## Collected
- PLANWATCH2 (7ff3e9a62, `docs/PLANWATCH2_RESULT.md` read whole): the fighter answering himself fixes the solved plans
  (Iron 54, Ghost 55; Silk still 65.5 through a body-jab-first + check-hook family = a fight4 balance item) and costs the plan
  its weight: premium 6 against a target of 30. The corner carries the skill now: coach cards +11.4 (bar 5-15), calls +7.5
  chosen well (-1.1 by a fixed rule), the opener told +5. Scouting 4.5-8 (bar 10). Tycoon fit not readable (the control gap is
  as big as a stat point). NOT to critics. Next = PLANWATCH3 (brief written, NOT launched: the PC went RED).
- FIGHT4PIC5 (51c571b3e, `docs/FIGHT4PIC5_RESULT.md`, five sheets opened): 175 more runs' one-man layers re-cut from solo
  renders; specks 69 -> 4; page test 8 bouts 0 errors; v0.595.3. 327 frame-sides keep the old cut (pose drift; a fresh take).
- Arena FIGHT4MMA1 (chat 01a235f9): had stopped after 31 min with no change; told to continue; "Something went wrong" ->
  Reconnect; it was editing `fight4m_rules.mjs` (+811 lines at the last look). NOT collected - no branch pushed when last
  checked (`arena/1710e1b5-fightcamp-lean-lite`). The pane tab was closed to free memory.

## Built
- CORNER3 ON, fight4.html v0.595.2 (78fd9a35a, `ops/research/CORNER3_S595.md`): the body pick was a solved pick in the live
  game (always-body 56-57% v the house corner). `cornerBreathN 5` (the breath runs the first six exchanges), `cornerSmart 10`,
  `cornerLow 50`. 4 seeds both bots: 48.5 / 45.2 / 56.5 and 50.0 / 49.2 / 50.8; early 33 / 37; fixed picks 53 / 50.5 / 46;
  house picks 0.9 / 1.0 / 1.9. `fight4_check` 113 -> 120. Iron keeps little (42.8 -> 45.2).
- Briefs ready: `TASK_PLANWATCH3.md`, `TASK_PLANCRIT2.md`, `TASK_MMACRIT2.md`. `TASK_FIGHT4THINK.md` got its VISUAL GATE block.

## Traps of the session
- A `LINE random` or style number at 15 bouts a seed is noise; read 4 seeds.
- A long PUNCH for the kicker fed the boxer's slip-and-counter; a move's worth is in which answers stop it.
- The body pick's size, not the corner's choice, was the lever: a corner that used the full breath pushed early endings to 45%.
- Stopping a background sweep (TaskStop) left xargs / sh / node children: listed by command line, stopped by PID, shells first.
- The auto-mode safety check refuses stopping finished console workers by PID (twice this session, as in S594): seven of them
  hold about 3 GB; only he can close their windows. `Stop-Process` on my own node / sh children was allowed.
- `agent_comms.py ask`: at most 20 words, options at most 5 words, a text attachment at most 4 lines of 120 characters, an
  ABSOLUTE path for `--attach`.
- Mixamo search needs no sign-in; `.product` cards hold the names (`.product-info .text-capitalize`); a JS result that
  carries the URL's query string comes back BLOCKED.
- Check the disk before any download: the whole batch was in his Downloads folder.
- The PC went RED on memory (96-97%) beside ArcheAge at ~14:10: no launch, the Arena pane tab closed, my own sweep stopped.
