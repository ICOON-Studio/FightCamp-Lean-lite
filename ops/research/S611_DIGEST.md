# S611 digest (Opus 5.5, 9-10 Dec) - DRAFT, finished at the handover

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

## Open
- TEST 2.1's last round: BRM+SND+FLS+BRE (Breathe +2, floor on the feet).
- FEETFIX1 (wt/kd20) running; ANSWERROW1's queue paused (memory) - resume when the PC is free.
- Ziva's REVIEW609 judging waits for the windowed renders.
- Weekly limit 96% (resets 10 Dec 16:00): Claude workers after the reset; free seats meanwhile.

## Traps learned
- agy headless: --mode auto --sandbox (accept-edits denies even read_file) - memory reference_agy_headless_s611.
- cici read (default) returned an older chat; `read --visible-only` captured the right one.
- My own process query matched its own command line (four "users" of a worktree were the query) - check the PIDs after.
- A waiter's process pattern with an anchored `$` missed the lanes: match `ARM --` instead.
