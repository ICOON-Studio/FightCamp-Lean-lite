# EXCHFLOW1 result - the exchange plays as one flowing action (S596)

Brief: ops/research/TASK_EXCHFLOW1.md. All measures: bout seed 77 (the film's), Silk v Iron, both picture sets, drawn at
the fast pace with the ring's trace on (tests/fight4_flow_check.gd, tools/exchflow_trace.gd); pixels on the 1920x1080 screen.

## 1. Flow - guard frames and statue waits between two punches of one combination
A chained punch = the same man's next punch in the same exchange, with only notes (a feint, "covers up") between
(Fight4Show.chained). 10 such punches in each bout.

| | guard frames | statue ms, max | statue ms, sum |
|---|---|---|---|
| men before | 10 | 455 | 3665 |
| women before | 10 | 455 | 3505 |
| men after | **0** | **0** | **0** |
| women after | **0** | **0** | **0** |

What changed (scripts/ui/fight4):
- A chained punch starts at its run's frame 1 (frame 0 is the guard); a trade / answer plan drops its opening guard step.
- The punch before it is cut at the frame (2+ after its contact) nearest the guard (Fight4RingTail.cut_pair / cut_plan):
  the next punch starts while this one comes back. No 380 ms hold after it, no 120 ms after a trade, no walk home.
- The screen holds nothing on a note inside a combination (Fight4Screen, the beat wait; was 0.16 s a note).
- A knockdown punch that ends a combination starts at frame 1 too.
- The waits between exchanges and before the answer are unchanged.

## 2. No snap to stance - the biggest jump between two drawn pictures
Robust Hausdorff distance (99.5th percentile) of the two men's silhouettes between consecutive drawn pictures
(tools/exchflow_trace.py, tools/exchflow_jumps.py).

| | biggest jump | biggest at a cut (scene change) | exchange end -> stance, first frame |
|---|---|---|---|
| men before | 126 px | 126 px | 44-70 px (body shots 52-70) |
| women before | 129 px | 129 px | similar |
| men after | **77 px** | 77 px | **4-26 px** |
| women after | **75 px** | 75 px | similar |

In-run motion (a normal frame to the next) is 34-35 px at the 95th percentile, 72 px max (the knockout fall).
- The exchange's end walks home (Fight4RingTail.steps, played by the new Fight4RingPlay): the man hit plays his own
  reaction backward toward his contact pose (stepping over the fold's peak), then the range's guard bob from the frame
  nearest his pose to frame 0, the gap to his spot carried out x0.5 a frame. Was: last picture held 380 ms, then the
  guard at the spot in one frame. A run without one-man layers (missed / blocked / short pictures) walks through the pair
  guard bob from its nearest frame.
- The 126 px jumps were a missed punch at Close drawn with the LONG picture (no Close picture for the missed jab / body
  jab). Fight4RingRuns.run_for now takes the nearest range first (Mid, 0.2 m off) across the outcomes that read the same;
  a knockdown keeps its fall first.
- What remains: (a) the cut between two chained LANDED punches, 55-77 px (the man hit is mid-reaction at the cut and in
  guard on the next run's frame 1; the fix is a combo scene from the layers with his reaction carried on, the way trades
  are drawn); (b) missed jab / body jab at Close still use the Mid picture (~45 px at each end): they need Close renders;
  (c) the range change of a step ~42 px (not the exchange).

Files: Fight4Ring.gd (playback calls Fight4RingPlay; the trace; 442 lines), Fight4RingPlay.gd (new, the scenes' playback
split out of the ring for the 500-line rule), Fight4RingTail.gd (new, the walk home / cut points / silhouette masks),
Fight4Show.gd (chained / chain_next, cin / cout to every scene), Fight4Screen.gd (the note wait), Fight4RingRuns.gd
(run_for nearest range - the ring's "which run" statics, split from Fight4Ring by THINKLIFE3).

## 3. Glove through a head
Frame check: tools/exchflow_frames.py heads - for every pair run with both one-man layers, the puncher's pixels over the
other man's head (top 40 px of his silhouette, his head's columns; the puncher's own head left out). A frame after the
contact that covers more than the contact frame by 80 px (and at least 120 px) is an offender.

**Before: 36 offenders of 92 runs (19 men, 17 women)** - all landed runs:
- body jab / body cross / body hook landed at Close and Mid (both colours): the man hit folds and his head goes into the
  puncher's gloves on the last 2-3 frames (e.g. men blue_body_jab_landed_r1 frames 8-9, 852 / 710 px);
- rear hook landed (all ranges, both colours): the follow-through crosses the face on frame 7 (814 px v 581 at contact).
Full list with covers: E:/FightCamp/wt_tmp/EXCHFLOW1/heads_before.json.

Done (tools/exchflow_fix.py heads --write, no re-render): the man hit GIVES GROUND - from the frame after the contact his
layer slides away from the puncher by the smallest shift that keeps the glove no deeper than at the contact (body shots:
<= 40 px of cover), ramped (12 px a frame) and kept (he never steps back in). Shifts: body shots 6-38 px (0.04-0.25 m),
rear hook 4-24 px. His root track moves with it (Fight4LayerData(W).gd RUNS + POS, proto/twohands/img/layers/frames.json;
layerdata_roots.py dry run: changed=0, in sync); each changed pair picture is composed again from its two layers.
**After: 0 offenders of 92.** Checked on the pictures (blue_body_jab_landed_r1 5-9: the folded head now beside the
glove, not through it).

Uppercut at Close (tools/exchflow_fix.py upper --write): at its contact the glove was 21-25 px under the chin (glove top
y 168 v chin 147) and the head snapped on the next frame, before the glove got there. The puncher's frames from the
contact on are now his next frames (one frame earlier against the man hit; his last frame holds): the contact frame
shows the glove at the face. All rear_uppercut_landed rows (Long and Close, both colours, both sets).
Originals of every changed picture: E:/FightCamp/wt_tmp/EXCHFLOW1/backup_pictures (2,079 files).

## 4. Film + critic (tools/fight4_still.gd film: 18 s, seed 77, fixed camera, hidden desktop; tools/video_critic_frames.py,
fresh Claude Opus 5.5, brief ops/previews/s596_exchflow1/critic_brief_exchange.md, same args before and after)

| | flow | contact | reactions | return to guard | overall |
|---|---|---|---|---|---|
| before (films/before.mp4) | 2 | 2 | 3 | 2 | **2** |
| after (films/after.mp4) | 3 | 3 | 4 | 5 | **3** |

Critiques: ops/previews/s596_exchflow1/films/before.critic.md, after.critic.md. Claims checked on the frames:
- Before "jab 00:00.75, body jab only at 00:02.42" (1.7 s) - TRUE. After: jab 00:00.75, body jab 00:01.50 - the statue is
  gone, but the critic is right that 00:01.25 shows both men near the guard: the jab's own frames come home before the
  cut. Next step: cut earlier (50-60% retracted) or a combo scene from the layers (above).
- After "return to guard is no longer a one-frame jump (00:03.83, 00:08.00, 00:12.75 in-between poses)" - TRUE (4->5/10).
- After "00:13.00-14.00 both men frozen while the log shows the body cross" - TRUE that they stand still, but the body
  cross played in the trade scene at 00:12.25 (the log row lands later); the stillness is the wait after the exchange
  while the bot thinks (the wait loop, THINKLIFE4's).
- After "00:12.25 / 00:01.75 an arm through a head in the trade" - plausible on the frames: a TRADE draws both men's takes
  together; my check covers each take's own pair. Trades of a straight into a body shot need the same check on the
  composed plan steps (next round).
- The dense stills' file names are 2 s off their printed clock (the tool's -ss before -i); the critic read the corner
  clock, so its times hold. Not fixed here (not my tool).

## Pass lines
`TESTS="fight4_screen_test fight4_she_test fight4_career_test fight4_rules_match_test" JOBS=2 sh tools/run_tests.sh`
(after re-import):
```
PASS fight4_screen_test
PASS fight4_she_test
PASS fight4_career_test
PASS fight4_rules_match_test
```
fight4_screen_test now also runs tests/fight4_flow_check.gd (one call line): FLOW set=men chains=10 guard_frames=0
statue_ms_max=0; it FAILS on any guard frame or statue wait inside a combination.
tools/exchflow_frames.py heads: `HEADS set=both runs=92 offenders=0`.

## New tools
tools/exchflow_frames.py (heads check), exchflow_trace.py + exchflow_jumps.py (jumps from a trace), exchflow_fix.py (the
picture fixes), exchflow_trace.gd (the flow check alone, both sets, writes the traces), exchflow_logdump.gd (a bout's log),
exchflow_tail_probe.gd (one end picture's walk home).

EXCHFLOW1 DONE
