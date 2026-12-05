# RTMIX3 - the mix: what a block does and what beats it (S600, 5 Dec 2026)

Task: ops/research/TASK_RTMIX3.md. Kind: design + probe on the mix's rules, node only, main checkout. Population in every row: Silk /
Iron / Ghost, every ordered pair of two DIFFERENT fighters, corners swapped (rt_probe.mjs row(), rt_probe3.mjs read()).

## METHOD (quoted from the brief)
THE MIX IS MEASURED AGAINST BARS A FAILED PLAN CANNOT PASS: `node proto/twohands/tools/rt/rt_probe.mjs probe=bars bars=2 n=360`.
v0.600.1 (live) fails ONE bar of 22, and that bar is the feint. No new button, key or page layer in this task. His play notes
(docs/RTMIX1_RESULT.md) come before any critic's number.

## Result
**RTMIX3 DONE. The set passes all 26 bars (the 22 strict + the 4 RTMIX3 bars) at n=360 and again at n=1080, and is LIVE as v0.600.2.**
No new button, key or page layer: rt_ui.js is untouched; the page's opponent (makeBot 'reader') takes the new bot defaults.

| bar | v0.600.1 | v0.600.2 n=360 | v0.600.2 n=1080 | band |
|---|---|---|---|---|
| reader v reader | 51.7 | 46.9 | 48.5 | 45-55 |
| early endings (reader v reader) | 10.6 | 11.1 | 11.4 | 8-25 |
| hands off / turtle / spam / stance only | 0.3 / 0 / 0 / 11.7 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | under 10 / 15 |
| evade only | 2.5 | 4.2 | 5.0 | under 15 |
| evade only v feinter | **66.9 FAIL** | 0.8 | 0.6 | under 40 |
| react 0.35 v 0.60 | 54.2 | 53.1 | 54.1 | 45-55 |
| combos v no combos | 58.6 | 56.1 | **55.1 (edge)** | 55-70 |
| Silk / Iron / Ghost overall | 53.1 / 46.9 / 45.0 | 50.0 / 56.1 / 47.5 | 51.6 / 53.2 / 45.7 | 42-58 |
| stopped Silk / Iron / Ghost | 6.1 / 12.8 / 22.8 | 0.6 / 15.3 / 14.7 | 0.8 / 14.5 / 16.4 | under 25 |
| pairs (lowest / highest) | 39.5 / 56 | 43 / 60 | 43 / 58 | 38-62 |
| **blocked in time, reader v reader** | **0.0** | 36.8 | 36.5 | 15-45 |
| bout length v v0.600.1 (241.4 s) | 100 | 98.8 | 98.6 | 85-115 |
| **smart feinter v plain reader** | **0.0** | 54.7 | 56.0 | 52-62 |
| **reader right 70% v reader who never guesses** | 11.9 | 55.8 | **55.2 (edge)** | 55-65 |

Two rows sit at a bar's edge at n=1080 (combos 55.1, the read 55.2); both pass at both sample sizes. Say so before calling them settled.
Loop reads: in-time share by round 36.3 / 37.0 / 36.2 (it settles); the smart feinter feints 19.9% of his wind-ups (cap 1 in 3);
the read is worth 55 and not 100.

## Decided by Claude (said in the brief, and how it came out)
1. THE READ, NOT THE REFLEX. The in-time window stays the reveal (25% of the wind-up): option `block.inTime` exists but is NOT used - any
   window long enough for a reaction (0.5 of the wind-up and up) puts 95% of blocks in time (option-alone rows). The in-time block is
   reached by a GUESS: the bot's guard goes up 0.15 s into his wind-up at the height his habits say, never at a reaction time. The
   reaction row (0.35 v 0.60) stays 53-54.
2. WHAT A LATE BLOCK DOES: still stops 40%, now scores the puncher 0.27 of a point (was 1). A block in time stops 75% and scores 0.
3. WHAT A WRONG-HEIGHT GUARD COSTS (`block.wrongLock` 1.0 s, `block.wrong` 0.2): a guard up at the other height when his punch shows
   is stuck - no evade, no switch - and the punch lands 20% harder. This is what makes a guess a risk: without it a 70% read wins 98-100.
   Moving the guard between heights takes `block.switch` 0.5 s.
4. WHAT A FOOLED FEINT GIVES (`feint.refundFooled` 1, `feint.open` 1.6, `feint.lock` 1.6): the whole punch back, his guard down and
   his evade locked for 1.6 s, so a follow-up thrown at once lands. Option `feint.follow` (the next punch free) was measured and is NOT
   used: the follow-up comes within 0.4 s anyway and it moved nothing.
5. THE BOTS (rt_bots.mjs `BOT` defaults, so every bar row and the page's opponent use them): guessAt 0.15, guessSoft 2 (the surer of his
   habit, the likelier he guesses), mix 0.4 (keeps his own heights mixed), evWrongOnly (evades when his guard is wrong, a heavy punch
   comes, or he is fresh - not every time he has no guard), evPerson 0.1 (evades when the window is open, +/- 0.1 s, not the tick after
   the feint window: finding 10b), followWind 1.2 (after a fooled feint he picks a punch that lands inside the gap), feinterSmart (the
   bar's feinter feints like a man - finding 10a - instead of cancelling half his punches). Probe-only opts: `oracle`, `noGuess`,
   `guessCut`, `guessFloor`, `memDecay`.
6. Numbers retuned in the same rows (finding 4): hp.head 295 -> 190, kd.back 70 -> 50, Ghost power 1.02 -> 1.05. Iron and Silk unchanged.

## Option alone (one probe=read row each, n=360, on v0.600.1; docs/rtmix3/r1_option_alone.jsonl)
| option | in time % | early endings | smart feinter | 70% read v none |
|---|---|---|---|---|
| control | 0 | 10.6 | 0 | 11.9 |
| block.inTime 0.4 / 0.5 / 0.6 | 46.7 / 95.8 / 97.6 | 1.9 / 0 / 0 | 0.3 / 26.9 / 30.6 | 53.6 / 94.2 / 91.7 |
| guessAt 0.1 / 0.2 (bot) | 94.6 / 80.9 | 0 / 0 | 27.8 / 16.9 | 100 / 96.4 |
| late block 0.6 off, scores 0 | 0 | 0 | 0 | 46.1 |
| feint.follow 1.0 | 0 | 10.6 | 0 | 11.9 |
| evPerson 0.1 (bot) | 0 | 13.1 | 0 | 9.2 |
| block.wrong 0.3 | 0 | 10.6 | 0 | 11.9 |
Read: the guess or a wide window alone puts 80-98% of blocks in time - unmixed punchers are 98% head, so a habit guess is always right.
The other options do nothing alone because nothing is ever blocked in time yet.

## Rounds (full bars=3, n=360; raw output docs/rtmix3/r*_raw.txt)
- ROUND 1 (r2_round1): habit guess 0.15 s + full mix + soft cut, block tiers 0.6/0.45, judges by damage (`tally.dmg`), feint opts: 12-17
  fails. The mix moved damage to the body (no stoppages at all), Ghost fell to 10-24, the 70% read won 98-100. Bot changes alone
  (r2_bots_alone) showed the evade fix (evWrongOnly + evPerson) is harmless (6 fails, the old ones) and the full mix is not.
- ROUND 2 (r3_*, r4_round2): soft guess (chance by sureness) + mix 0.4 -> in-time 30-48% that holds over rounds; judges back to fixed
  points with the late block at 0.27; head 170 + floor 50 -> 14% early endings: **6 fails** (Silk v Ghost 88, smart feinter 13-19,
  the read 98). Found: a wrong guess was always rescued by an evade, and a fooled man still evaded the follow-up (trace.mjs).
- ROUND 3 (r5_*, r6_round3a-d): `block.wrongLock` (the lock must outlast the landing: 0.8 s moved nothing, 1.2 s took the read 98 -> 52),
  `feint.lock` + open 1.6 + a follow-up that lands in the gap (smart 13 -> 50-55), feinterSmart (evade v feinter 78 -> 1), head 185-190,
  Ghost 1.05: 5 -> 3 -> 2 -> **0 fails** (wrongLock 1.0 s brings "evade only" from 18.6 back to 4.2: at 1.2 s readers who guessed wrong
  against the evade man's few punches ate them clean). Rejected in round 3: memDecay (recent habits only) - 7-12 fails, stoppages 23-37.

## Regression
`node proto/twohands/tools/rt/rt_probe.mjs probe=bars bars=2 n=360` on the final code with the v0.600.1 numbers (every new option off,
BOT = {}): `RTMIX2 BARS fails=1` and the same 22 numbers, byte-identical to the control (docs/rtmix3/r0_control_bars.txt v
r8_regression_final_code.txt: diff SAME). The new bot options draw no random number unless they are on.

## Prior research
`python ops/Tools/prior_research.py block feint read guard real-time` pointed to research/topics/defence.md and feints.md (settled:
"a feint is not a punch"; footage: 68% of feint jabs drew a reaction) and RTMIX2_SCOPE_S600.md (findings 6-14 are this brief).
DEFENCE5 (card fight) carries over in one way: there, counting a leader's habits read nothing (50.2) because he chose by look-ahead.
Here the read pays because a real-time puncher HAS habits (fav punches, mostly head) - and the 70%-read bar (55) shows how little a
read must be worth once a wrong guess costs a clean shot. If the player mixes as well as the bot, the habit read fades: by design.

## Files
proto/twohands/rt/rt_rules.mjs (options: block.inTime, block.switch, block.wrong, block.wrongLock, feint.follow, feint.lock, tally.dmg -
all off unless set), rt_bots.mjs (BOT defaults + opts), rt_data.mjs (the live numbers), proto/twohands/rt.html (v0.600.2, hover),
proto/twohands/tools/rt/rt_probe.mjs (bars=3, probe=read, bot=), rt_probe3.mjs (new, the RTMIX3 bars and read()), docs/rtmix3/
(every row's output, pairwhy.mjs and trace.mjs helpers).

## For the owner
Blocking now has two kinds. If you put your guard at the right height BEFORE his punch shows, it stops three quarters and he scores
nothing; if you only react, it stops 40% and he scores a little. Guess the wrong height and you are stuck there for a second and take it
clean. The opponent reads your habits the same way, so throwing the same punch over and over gets read - mix head and body. A feint now
works: when his guard goes up to meet it, pull it back and he is open for a moment for the real one. Nothing new to press; v0.600.2.
The critic brief RTMIX_CRIT_A (docs/rtmix1/CRITIC_BRIEF_A.md) is ready to launch on this build; it was not launched.

RESULT: node proto/twohands/tools/rt/rt_probe.mjs probe=bars bars=3 n=360 -> RTMIX3 BARS fails=0 (of 4), RTMIX2 BARS fails=0
RESULT: node proto/twohands/tools/rt/rt_probe.mjs probe=bars bars=3 n=1080 (set via tune/bot before going live) -> RTMIX2 BARS fails=0
RESULT: node proto/twohands/tools/rt/rt_probe.mjs probe=bars bars=2 n=360 (live v0.600.2) -> RTMIX2 BARS fails=0
RESULT: node proto/twohands/tools/rt/rt_probe.mjs probe=bars bars=2 n=360 (v0.600.1 numbers, final code) -> RTMIX2 BARS fails=1, 22 numbers identical
