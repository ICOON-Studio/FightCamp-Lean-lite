# KICKFIGHT2 - the kickboxing fight, round 2 (S597)

Result: **KICKFIGHT2 FAILED: thinking premium -2.0 (bar +6); also no card over 35% (Cross 37.6) and hurt legs 36.3% (bar 25-35)**.
Everything in the task is built in both homes and the tests are green; three probe bars miss after the two tuning rounds the task
allows, so I stopped and report it (task: "at most two tuning rounds").

## What was built (both homes: proto/twohands/core/fight4_rules.mjs + fight4_bots.mjs, scripts/rules/fight4/)
1. **Defects** - the .exe answer screen masks the hidden kick: a face-down "KICK - LOW / HIGH" card, the kicks it may be
   (Body/Head/Teep), the odds averaged over that height (scripts/ui/fight4/Fight4AnswerKick.gd, used by Fight4Answer.gd). The
   Step in card is on the .exe answer screen (one STEP IN / BACK card, Step in the default against a kick). New test
   tests/fight4_kick_answer_test.gd swaps the hidden kick for every other kick of the same height and checks every text on the
   screen stays the same: on main it reads `FIGHT4_KICK_ANSWER failures=20 checks=8 swaps=4 stepin=0` ("Head Kick" v "Body
   Kick" leaked, no Step in), on this branch `failures=0 checks=8 swaps=4 stepin=8`.
2. **Height read** - TUNE.kickHeight: LOW = Low Kick, HIGH = Body Kick, Head Kick, Teep. A feint shows the faked kick's height
   (a feint can show the wrong height). Block low covers LOW (and checks it), Block high covers HIGH (TUNE.kickBlock 10: a high
   block stops 10 less, moved by kicking skill), Roll still answers the Head Kick. The answer panel shows "HIS KICKS FROM MID:
   LOW n - HIGH n (Head n, Body n, Teep n)". The house bot guesses by the height it is shown.
3. **The Knee is a kick** (TUNE.kneeKick): ends the combination, cannot open it, Close only; crit +10 and damage +2 only with
   him on the ropes or caught trying to clinch (kneeCrit / kneeDmg). Card: damage 6, hit 72, crit 8.
4. **Step in has a price** (inPrice): a failed Step in against a kick = "he moved into it" (the wrong-answer damage). A jammed
   kick's counter is weight 1 at most (jamCounterW). Round 2: Step in under a kick is moved by kicking skill (kickIn).
5. **Teep** keeps the lead when it pushes him to Long or onto the ropes (teepLead); crit 14 -> 5, damage 4 -> 5.
6. **LEGS meter** on both plates in both homes: a third ring (web f4_strip.js holoC, .exe Fight4Holo.show_legs from
   Fight4Hud), our holo's legs lit red (HURT) / amber (1 MORE) - the holo is not redrawn. "1 MORE LOW KICK = HURT" tag. Hurt
   legs: heavy punches -5 hit, -1 damage (legPunchHit / legPunchDmg), "his legs are gone" in the odds. The corner's Legs pick is
   unchanged (gives legs back). The live snapshot carries legs (fight4.html live(), Fight4Screen.live()) so the ring shows from
   the first exchange.
7. **Every card tells the truth against kicks** - one effect line on each kick card face: Low Kick "legs 36 -> 31" (his legs
   now and after this kick), Body Kick "Block high stops", Head Kick "a Roll ducks it", Teep "keeps the lead", Knee "+crit on
   ropes"; the hover says he sees its height and which block stops it. Each answer card's hover says what it does to LOW and
   HIGH. The line is set where the hand builds its cards (Fight4Hand.gd, fight4.html hand) - cardface.js / Fight4CardFace.gd
   draw it unchanged.
8. **WHY box says strikes** when a kick or knee was thrown ("blocked low and his strikes went to the legs", "3 strikes
   landed"), narrate4.js and F4NarrateWhy.gd / F4NarrateRound.gd word for word (narrate.json re-dumped).

## Probe (proto/twohands/tools/kickfight2/kb_probe.mjs; runs in proto/twohands/tools/kickfight2/runs/)
Kicking 4/6/8, 4 seeds. Level-1 bot n=960 a matchup, two-step bot (lv 2) n=160.

| bar | target | t0 | round 1 | round 2 lv1 | round 2 lv2 | |
|---|---|---|---|---|---|---|
| boxer v kicker | 35-45 | ~51 | 50.6 | 43.2 | 45.6 | ok (lv2 just over) |
| red / blue (kk) | 45-55 | | 52.5 | 50.5 (bk 47.4) | 53.1 (bk 51.9) | ok |
| no card over 35% of plays | <=35 | | Cross 37.9 | Cross 37.6, Jab 35.8 | Cross 37.5 | **miss** |
| every kick 6%+ (kk) | 6+ | | | low 12.5, body 6.8, head 17.1, teep 9.3, knee 8.1 | low 11.9, body 6.3, head 15.7, teep 8.1, knee 8.5 | ok |
| four true kicks | 35+ | | 44 | 45.7 | 41.9 | ok |
| Knee | 8-18 | | 8.2 | 8.1 | 8.5 | ok |
| Teep | 8+ | | 7.6 | 9.3 | 8.1 | ok |
| hurt legs, kk bouts | 25-35 | | 35.0 | 36.3 | 29.4 | **miss** (lv1, by 1.3) |
| ended by legs | 2-5 | | 1.4 | 2.1 | 1.3 | ok lv1 |
| thinking premium | +6 | | | read 48.0 n=240 v best fixed (always Step in) 50.0 n=240 = **-2.0** | | **miss** |

Fixed answer policies against kicks (red, n=240 each): read 48.0, always Step in 50.0, Block low/check 43.0, Block high 45.4,
Roll 44.1, Step back 44.5. Answers to kicks in kk (lv1): LOW - trade 659, Step in 448, Block low 438, slip 210;
HIGH - trade 858, Block high 657, Step in 372.

### Why it fails, and what the next round should change (my read)
- **Thinking premium**: Step in stays the safe answer to any kick at any height - the height read changes which BLOCK is right,
  but Step in does not care about height, so reading his habits buys nothing over always stepping in. The fix belongs to the
  Step in, not the kicks: make Step in height-dependent (a LOW kick jams on the step, a HIGH kick is jammed only inside its
  range, the Teep pushes a man stepping in), so the read picks between Step in and the right block.
- **Cross 37.6 / Jab 35.8**: the shared boxing punches; two kick tuning rounds moved it 37.9 -> 37.6. The kick deck cannot fix
  it without touching the boxing punches, which this task does not own.
- **Hurt legs 36.3**: 1.3 over at lv1, inside at lv2 (29.4); legCount (low kicks to HURT) one higher or checkD a notch up
  would bring it in.

## Tests (each through ops/Tools/godot_slot.py, headless, --audio-driver Dummy)
- `FIGHT4_RULES_MATCH failures=0 bouts=83 lines=15467` (fixtures re-dumped: fight4_dump.mjs set=all, 584 s)
- `FIGHT4_RULES_EDGE failures=0 bouts=58 hands=2 lines=6489`
- `FIGHT4_BOT_MATCH failures=0 bouts=37 decisions=2444`
- `FIGHT4_KICK_SCREEN failures=0 kicks=16`
- `FIGHT4_KICK_ANSWER failures=0 checks=8 swaps=4 stepin=8` (red on main: failures=20)
- `FIGHT4_SCREEN failures=0 exchanges=22 rounds=3` (runs the holo check)
- `CARDFACE figures=28 failures=0`, `CARDFACE4_SEAT cards=540 failures=0`, `CARDFACE5_HAND hands=6 failures=0`
- `FIGHT4_NARRATE failures=0 bouts=60 outputs=9017` (narrate.json re-dumped)
- `FIGHT4_RESOLVE PASS bouts=60 seeded=57 verdicts=1345 beats=3056`
- JS: `KICK2_CHECK ok=39 bad=0`, FIGHT4_CHECK 156/0, KICK_CHECK 54/0; trial: `node proto/twohands/tools/kickfight2/kb_probe.mjs mode=trial` rc 0.

## Pictures (opened)
- .exe (hidden desktop, docs/kickfight2/kickfight2_still.gd): docs/kickfight2/exe/ - exe_kb2_lead_lowk_1 (Low Kick in the
  slot, LEGS on both plates), exe_kb2_answer_high / _low (the face-down KICK - HIGH / LOW card, Step in card, habits line), each
  at 1920 and 945.
- web (headless Edge, proto/twohands/tools/kickfight2/kb_page_play.py): docs/kickfight2/stills/ - lead, lead_built, answer,
  answer_kick_low / _high, react at 1920x1080 and 1920x945. The play script stops on a 404 of one page resource mid-bout
  (not a kick file; left for the page's owner).

## Critics
docs/kickfight2/critic_brief.md written (DEPTH, BALANCE, READS, bar 7, no fun score, list to 10/10, drawn); not run.

## Decisions I made
- Round 2 was the last tuning round; I did not tune the boxing punches (not owned) or Step in further (a design change, see above).
- Fight4Screen.gd live() got one line (the legs in the snapshot) - without it the .exe LEGS badge is missing until the first hit.
- Fight4Hand.gd carries the kick card line (it builds the card line; cardface files draw it).
- Version 0.597.36.
