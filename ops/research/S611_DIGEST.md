# S611 digest (Opus 5.5, 9-10 Dec)

## Shipped
- HUDCLEAN1 merged (v0.609.15, online test): the fight scene cleared - stage cover 20.7% -> 1-3%, men 10% bigger, the log a
  window (L), the stray white box gone, a Guard meter, every card's hover. His "Looks fine" on the still closes its visual gate.
- His marks (8787/review): the style meter left the profile (it lives on the HUD), OWN CARD -> SIGNATURE MOVE, READ / MOMENTUM as
  segmented meters with a number (page + game, d0408bf01). Grey chips: already fixed by HUDCLEAN1 (only chips that are on show).
- TEST 2.1 built in both homes (03a0f1ab3): set v19t21 = TEST 2.0 + engine/test21.json (standNoDmg 5, recFloor, recFloorStanding,
  breathe); Breathe = Recover Breath's card as a basic; fixtures v19t21 (62 of 64 bouts use Breathe, 24 stand-ups); parity with
  KD20's arm card for card. NOT published: every measured version is 9/10 (docs/STANDUP_RESULT.md S611 section).
- The game's clip / art table caught up with the page (Short Knee, the Wrestler's Long Jab, the basics had no picture in the .exe).
- Q-451 answered with a picture (docs/mockups/s611/ground_ladder.png) -> Q-454 "Yes, ladder + words" -> TASK_GROUNDLADDER1.
- Q-452 "try our 3d fighters first" -> TASK_MENUFILM1.
- Free seats (his "you can outsource these to free agents ?"): CAREERMAP1 (Antigravity) - career mode + paths to the fights,
  depth 8 self, merged c06bf331f; WORLDLOOK1 (Dola) - venue looks, cage v ring (no sources, flagged); CAREERCRIT1 (Dola) -
  DEPTH 8 / BALANCE 9, map not readable in 10 s.
- NWGREY1 (his "shouldnt we design those in parallel ?", Q-455 by his words): the New World build layer greybox merged (off by
  default); re-fit FAILS (strikers v grapplers 66.5, Boxer v Wrestler 74.5), 22-point trial STOPS (pure Kickboxer 84-86%) ->
  TASK_NWGREY2 (six bars, price Power / Speed, live Cardio, then the search).
- Briefs queued: GROUNDLADDER1, CAGEART1 (cage for MMA, 3 lower ropes, men on the floor - his C591 + markup 03), MENUFILM1, NWGREY2.
- Disk: an old Nov worktree retired via salvage/wf_92b48395-s611; finished studies' rows deleted on his yes (E: 9 -> 16 GB).

## Added after the draft (10 Dec)
- GO 3D (Q-456, his "you managed to make the 2d fight look even worse than the 3d fight"): FIGHT3D_SCOPE_S611; FIGHT3D1 merged
  (MDBeatList, PC3D: the fight in our 3D ring, click targets projected); his "WTF IS THIS" (the knockdown replay) -> no replay /
  zoom in the fight; his "too close ... fix the clipping" -> spacing 1.75 / 1.35 m, then FIGHT3D2 (three distances, kick range from
  the take, md_clip_test 0 frames on 63 kicks, rulers green but ARMSTRAIGHT); his camera B (Q-458) -> PC3DCam; .exe v0.609.20.
- TEST 2.1 picked = BRM+SND+FLS+BRE (Breathe +2), online v0.609.17. ANSWERROW1 final: answers row OUT. NWGREY2 merged.
- Colab G4 (96 GB RTX PRO 6000) = Google AI Ultra, not Plus; useful later only for video-to-motion (licence check first).
- Lesson (his "why did you design it like that ?"): the 2D view copied the 3D source's faults - memory feedback_fix_the_source.

## Open
- CAGE3D1 waits on his launch answer (API credit or the terminal tool).
- FEETFIX1, ANSWERROW1, NWGREY1/2, FIGHT3D1/2 all collected and merged.
- Ziva's REVIEW609 judging waits for the windowed renders.
- Weekly limit 96% (resets 10 Dec 16:00): Claude workers after the reset; free seats meanwhile.

## Traps learned
- agy headless: --mode auto --sandbox (accept-edits denies even read_file) - memory reference_agy_headless_s611.
- cici read (default) returned an older chat; `read --visible-only` captured the right one.
- My own process query matched its own command line (four "users" of a worktree were the query) - check the PIDs after.
- A waiter's process pattern with an anchored `$` missed the lanes: match `ARM --` instead.
