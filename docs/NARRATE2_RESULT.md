# NARRATE2 - the narrator in his pick A, his three marks, two critic rounds (S597)

Worker: NARRATE2 (console). Brief: ops/research/TASK_NARRATE2.md. Page: proto/twohands/fight4.html (look A is the default now;
?narr=b and ?narr=c still work). Version line: 0.597.3 in proto/twohands/version.js.

## His pick and his three marks
- **Look A (the booth slabs) is the default.** `booth(..., { look: Q.get('narr') || 'a' })`. Looks b and c were run in the
  page check below (9 bouts each, 0 errors).
- **Marks 1 + 2: the slabs sit on the acting man's side, never over a fighter and never over the HITS words.** The booth takes
  the side of the man who started the exchange (left for you, right for Iron) and keeps it for the whole exchange. Critic
  round 1 caught it jumping mid-exchange when it followed the last puncher. In look A, the HITS counter, the CRIT! slab and
  the big moment banners all go to the other edge (`edge()` and `fx()` in fight4.html read `NAR.side`). On the film
  frames the booth never touches a fighter (critic round 2: "the booth stays in the outer third ... never touches the fighters").
- **Mark 3, "wtf is this ?": nobody holds a hit-reaction frame at the bell.** On a lead change, a bell and a points result,
  both men go back to guard (`idle()`) before the wait. A knockout, body-shot or knockdown end keeps its fall. I checked it
  on the bell stills of every film (e.g. 62 s in narrate2_film_a2.mp4: both men in guard under "Round 1: IRON 10-9").

## The do list, item by item
1. **The thrower is named first, in his colour; YOU / YOUR for the player.** Every headline is "IRON'S UPPERCUT lands
   flush!" or "YOUR CHECK HOOK ..." (fixture check: thrower not first 0, player called by name 0). The voice lines that
   started with the target were re-made (see Voice).
2. **One row is the whole exchange; a landed result is never rewritten.** The chain lists every punch in order on a dark
   strip with YOU / IRON owner chips ("YOU Left Hook −7 · Check Hook −11 CRIT   IRON Left Hook −9") and a TOTAL line ("You −9 ·
   Iron untouched"). fight4_hud.js: the STOPPED ghost punch gets its own tile, so the trade punch that landed keeps "LANDS".
3. **"X leads now" became "Next: Iron attacks"** in the WHY card, the banner, the ribbon and the range-panel title
   ("IRON ATTACKS / he is choosing"). Fixture check: 'leads now' 0.
4. **Exactly one WHY per row, from the top factor of the roll, never a restatement.** The order is the situational crit part
   (counter, punching, hurt, ropes ...), then the answer that did not fit the punch ("Iron blocked low - the Check Hook went
   upstairs", "you slipped - a slip only beats straight punches, and the Uppercut is an uppercut"), then the dice, said
   plainly ("Iron tried to roll the Check Hook (54%) and failed"; "Iron picked no defence, and the Body Cross had a 12% crit
   chance"). The "a 18%" article is fixed. A stop is explained by speed only when the faster punch really landed first.
   Fixture check: no why 0, restated 0, 112 different WHY kinds.
5. **The WHY is the most readable text**: 30 px bold yellow on navy. The headline is 36 px, the chain 26 px, labels 22 px.
6. **The round story** has 2 or 3 lines: the exchange that won the round ("Iron won it on exchange 8: Iron's Uppercut crit,
   −26."), one other turning point with its number, and one thing to try. It is held at least 4 s (holdLanes waits 4000 ms
   on a round line; auto mode 4500 ms) and until Continue. Fixture check: round stories under 2 lines 0.
7. **Banners never over the booth; the booth stays while the result waits; one narration channel.** The fade was the booth's
   own pop animation (it started at opacity .2 and was caught mid-way on every redraw): it now slides with no opacity change.
   The headline and WHY are drawn the moment the result line comes, before the NEXT banner. On a new exchange the old story
   shrinks to one "LAST: ..." line.
8. **Voice lines put the thrower first too.** Re-made only the 10 changed lines (pbp_feint_bit_1, pbp_feint_held_1/2,
   pbp_slip_1/2, pbp_block_3, an_wrong_slip_2, an_wrong_roll_2, an_wrong_block_1, an_wrong_low_1), loudness normalised to
   -20 LUFS like the rest. Ludo cost 10 credits; balance after: 278.01. The old files are in E:/FightCamp/wt_tmp/NARRATE2/voice_old.

## Checks
- `node ops/previews/s597_narrate2/narrate4_check.mjs`: 91 bouts, 1788 exchanges, 198 rounds - repeats in a round 0, bad
  lines 0, no why 0, thrower not first 0, player called by name 0, 'leads now' 0, restated why 0, round stories < 2 lines 0
  -> NARRATE2 CHECK PASS.
- Page runs (narr_play.py, headless Edge): looks a, b and c, 9 bouts each in fast mode = 27 bouts, **0 console errors, 0
  repeats inside a round**; real-speed runs of look a: 0 errors.
- The honest headline was checked on the real page: "IRON WINS IT 16-6 - YOUR CHECK HOOK stops Iron's combination!".

## Critic (fresh, claude-opus-5-5, 2 fps, tools/video_critic_frames.py)
I used ops/previews/s597_narrate2/critic_brief_a.md: the same questions as the NARRATE1 brief, with the screen described as
look A. The old brief describes look C's rail, which would have sent the critic looking for a panel that is no longer there.
| round | film | what | why | sofa | in the way | OVERALL |
|---|---|---|---|---|---|---|
| 1 | narrate2_film_a.mp4 | 7 | 6 | 5 | 7 | **6** |
| 2 | narrate2_film_a2.mp4 | 7 | 6 | 6 | 7 | **6.5** |

I checked the round-1 claims on the frames: the fade is real (c1_t14.5 / c1_t42.5, booth at about 35%), as are the side jump
and the lost exchange shown as a win. All were fixed for round 2.

Round 2 claims I checked, and what I did:
- "Headline frames a lost exchange as a win": true. Fixed after round 2 (the result now comes first: "IRON WINS IT 16-6 - ...").
- "TOTAL / LAST / header 14-18 px": the CSS was 20-22 px. Raised to 22-24 px anyway.
- "Punch name split across lines": true. Each punch + result is now one unbreakable unit.
- "Round end can't be read, 1.5 s": this is the film's auto-player clicking Continue the moment it shows. In play, the
  result waits for his click (at least 4 s on a round line). Not a page defect, but the film does not show the hold.
- "The chain leaves out the stopped Body Cross / Check Hook, a feint and a clinch": true. The chain lists the punches that
  were thrown. The STOPPED / NOT THROWN tails, feints and clinches are on the strip, not in the booth. **Open.**
- "88% each / (54%) are numbers, not reasons": partly. They are the RPG numbers he asked for (S586), and they sit beside a
  reason. **Open**, as a taste call.
- "The NEXT line has no reason": true. **Open.** The reason sits in the banner's subline ("EVERY PUNCH WAS STOPPED").
- "CRIT! sits on the wrong man's side": as designed for his mark 2 (the big words go to the edge away from the booth). It
  carries no owner tag. **Open.**
- "The IRON'S PICKS micro-text crowds the right booth" and "the FEINT slide-in smears": both are in fx.js / the HUD, outside
  this task's files. **Open**, for HUDC1.

## Films and files
Films and the critic files are in ops/previews/s597_narrate2/ (git-ignored, so they stay on the PC):
- narrate2_film_a.mp4 + .critic.md (round 1)
- narrate2_film_a2.mp4 + .critic.md (round 2)
- narrate2_film_a3.mp4 (the final page, after the round-2 fixes; not judged)
- narrate4_check.mjs, narr_play.py, narr_film.py, make_voice2.mjs, critic_brief_a.md

Changed: proto/twohands/narrate4.js, fight4.html (narration hooks, banner sides, idle at the bell), fight4_hud.js (2 lines),
version.js, 10 voice .ogg files.

## Verdict
The bar is 7. The critic gave 6 in round 1 and 6.5 in round 2, and the brief allows 2 rounds, so it is not met. His three
marks and the 8 do-list items are built and checked. Most of the gap left is the open items above: the chain showing stopped
punches, feints and clinches; a reason on the NEXT line; owner tags on the big words; and the PICKS ticker. The next round
should take those, and a film that holds each result for at least 4 s, as he would.

NARRATE2 BLOCKED: critic overall 6.5 after the 2 allowed rounds (bar 7). His look A, his three marks and the 8 do-list items are built and checked (0 errors over 27 page bouts, fixture check PASS); the open items are listed above.
