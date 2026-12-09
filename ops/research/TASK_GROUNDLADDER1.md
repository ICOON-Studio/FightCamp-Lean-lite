# TASK GROUNDLADDER1 - the ground ladder and STRIKE / PASS / SUBMIT under his ATTACK (S611, his Q-S294-454 "Yes, ladder + words")

Kind: probe + build (a rule-free UI change plus one measured information change; page first, then the game). Model: Opus 5.5,
high. Discipline: game UI (page + Godot port), the KD20 instrument for the measured part.

## Why (the owner, word for word)
Q-S294-451, asked whether Pull Guard should say ATTACK or MOVE: "how do you show transitions in bjj fights that lead to
submission ? what is attack for ground game ?" Claude answered with docs/mockups/s611/ground_ladder.png (open it): a position
ladder and a word under his ATTACK. Q-S294-454 "Ground fights: show a position ladder and STRIKE / PASS / SUBMIT under his
ATTACK? (picture)" -> "Yes, ladder + words".

## Do
1. THE LADDER (no rule change): when the fight is on the ground, a slim strip under the ring shows the top man's road:
   OPEN GUARD -> HALF GUARD -> SIDE CONTROL -> MOUNT -> BACK, the current place lit (whose side it is: YOU ON TOP / HE IS ON TOP),
   the next step's move name on its arrow (Guard Pass, Half Guard Pass, Advance, Take the Back), the finishes on the road as
   small red tags at their place (Armbar at Mount; Rear Naked Choke at Back; for the bottom man Armbar / Triangle at Closed
   Guard) and the bottom man's ways out (Hip Escape one step back, Bridge Mount -> Guard, Stand Up). The places and moves come
   from the content (source_positions / destination_position_on_success), never a hand list. Hover a place: its words
   (words.mjs POS_TIP). Little text (owner S545), no glow, our own hover panel. It must not cover the men (HUDCLEAN1 kept the
   stage under 3% covered - keep it under 6% on the ground).
2. THE WORD UNDER ATTACK (an information change - MEASURE FIRST): on his ? slots, a ground ATTACK shows its kind: STRIKE
   (ground strikes, upkick), PASS (guard / half-guard pass, advance, take the back, sweep, close guard), SUBMIT (armbar, triangle,
   choke); standing takedowns and Pull Guard show TAKEDOWN. As a rule key (`tellGround: 1`, off by default) the bots see the
   same word the player sees. Measure on TEST 2.1 (or LIVE 1.9 if TEST 2.1 is not on main) with KD20's instrument: all 10
   release gates + READCARD1 7/7; report the Read premium (more information can shrink it) and BJJ / Wrestler win rates. It
   ships to TEST only if the gates hold; LIVE only on his yes.
3. Page first (proto/mmaduel/web), then the same in the game (scripts/ui/mmaduel), PCText regenerated
   (`node proto/mmaduel/engine/dump/gen_pc_text.mjs`, `node tests/fixtures/mmaduel/gen_pc_front.mjs`). Version line.

## Feedback loops
- The word feeds the defender's answer -> fewer subs land -> fewer finishes -> longer ground stays. Cap: the referee's 5-turn
  stand-up (TEST 2.1) and the finish-rate gate 25-60%; the one-rep trial (50 bouts Wrestler v BJJ) before the full instrument.
- The ladder is display only: no loop.

## VISUAL GATE
Stills at 1920x1080, page and game, on the ground in three places (open guard, half guard, mount) and one standing (no ladder):
nothing cut, the men uncovered, opened by you; the game stills on the hidden desktop (`python tools/hidden_desktop.py run ...`,
Godot jobs through `ops/Tools/godot_slot.py`, never two windowed Godots at once). Nothing opens on the owner's screens.

## Not allowed
No change to LIVE 1.9 / TEST files except the new off-by-default key. Never `git add -A`, `reset --hard`, `checkout .`, `clean`
or a bare stash. Do not touch the profile / HUD meters (S611 PROFILE611 / METER611) or the men's takes (FEETFIX1).

## Work
Worktree: the one Claude names in your launch prompt; branch groundladder1 from origin/main. Commit by explicit paths, push the
branch, never merge.

## Contract
- OWNS: proto/mmaduel/web/groundladder.mjs, proto/mmaduel/web/groundladder.css, proto/mmaduel/web/turnui.mjs (the tell word),
  proto/mmaduel/web/board.mjs (the tell word), proto/mmaduel/web/mmaduel.html (the css link), proto/mmaduel/web/version.mjs,
  proto/mmaduel/engine/groundladder1/, proto/mmaduel/engine/check_groundladder1.mjs, scripts/ui/mmaduel/PCGroundLadder.gd,
  scripts/ui/mmaduel/PunchersChance.gd (one holder line), scripts/ui/mmaduel/PCText.gd, scripts/ui/mmaduel/PCText4.gd,
  docs/GROUNDLADDER1_RESULT.md, docs/groundladder1/
- RED_TEST: proto/mmaduel/engine/check_groundladder1.mjs (the ladder's places and moves come from the content; red on main)
- REGRESSION: `node proto/mmaduel/web/check_web.mjs`, `node proto/mmaduel/web/check_hudclean1.mjs`, tests/mmaduel_screen_test.gd,
  tests/mmaduel_rules_match_test.gd
- VISUAL: docs/groundladder1/*_page.png, *_godot.png (opened)

## Result
docs/GROUNDLADDER1_RESULT.md: the gates table for `tellGround` (on v off), the stills, `RESULT:` lines. Last line `GROUNDLADDER1 DONE`.

## Prior research
docs/mockups/s611/ground_ladder.png (his approved picture), memory: his ground ask (S601: top-down camera on the mat, escapes as
right / wrong step sequences), BANDFIX (S610: the PUSH word under ATTACK was measured before it shipped), HUDCLEAN1 (stage cover).

## What would a human do?
A UI designer for a fighting game draws the ground positions as a short track the player can read at a glance - like the
position HUD in grappling games - and a systems designer checks that naming the attack does not make defence free.
