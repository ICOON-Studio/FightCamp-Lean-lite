# THINKLIFE5 result - the waiting fighters, round 5: feet that travel, more marks, returns kept apart (S596)

Brief: ops/research/TASK_THINKLIFE5.md. Built on EXCHFLOW1 (landed). Godot only through godot_slot, renders on the hidden desktop.

**The bar was not reached.** The bar is idle life 7/10 and feet and ground 6+. The best this task scored is idle 5 and feet 5 (round 1 and round 2, men). That matches THINKLIFE4's best and is
1 point up on its feet. Three rounds were run; per the brief I stop here, and the next step goes to the owner (the men's size
on the screen is his HUD look pick, Q-S294-373 - see section 5).

## 1. Rounds (idle / feet / together / cut), tools/video_critic_frames.py --fps 8 --dense 14.5,16, the THINKLIFE4 brief unchanged
| Round | What changed | Men | Women |
|---|---|---|---|
| THINKLIFE4 r3 (before) | - | 4/4/4/4 | 4/3/4/5 |
| 1 | travel rows (shuffle 5 cm, creep / mark drift 6-6.5 cm), 5 marks, returns 0.26 s apart, staggered walk home | 5/5/4/5 | 4/4/5/8 |
| 2 | drift rows 10 cm (critic: men "stay on the same spot" - 6 cm was ~6 px), never nearer than the range spot, starts kept apart too | 5/5/5/6 | 4/3/3/6 |
| 3 | plan only: delays filled with a live rhythm cycle (no statue hold), the out-fighter answers a paw with a drift back, the pressure fighter gives no ground at rest, more lone moves, 7 marks | 5/4/4/4 | 4/4/4/5 |

Critiques and films (git-ignored, on the PC): ops/previews/s596_thinklife5/r{1,2,3}_{men,women}.mp4 / .critic.md; stills in
E:/FightCamp/wt_tmp/THINKLIFE5/cf_*; work scripts (render.sh, film.sh, post.sh, feetpx.py) in E:/FightCamp/wt_tmp/THINKLIFE5.

What the critic now credits (its words): "Silk's retreat is a real step: rear foot first, then the lead foot follows"; "Iron's
follow-up is also a real step: lead foot first, rear foot after" (r2_men); "the fighters are never in step; their sway is out
of phase all the way through" (r3_women); "something always moves ... the wait does not look like a canned loop" (r3_men).

What it still reads, every round:
- **Distance**: "They wait at clinch distance while the bar reads MID ... gloves touch faces" (r1_men), "gloves almost touch at
  00.38, 04.75" (r2_men). The Mid spots are the screen's layout (Fight4Ring / Lay.spots), not the wait's; at Mid any forward
  mark puts a glove near a face. Checked on r3_men 13.75: TRUE (Silk's glove on Iron's face, lead legs crossed) - that one
  came from my round-3 rule letting the out-fighter walk in on ground the other had taken; **reverted after round 3, not filmed**
  (the check below passes with it out).
- **Freezes outside the wait**: "both men freeze before the exchange ... during IRON IS CHOOSING" (r2_men 15.25-17.12), "Frozen
  after the exchange: 00:16.88-00:19.00" (r3_women). The think loop is stopped by the screen at the commit and comes back late
  after the scene (Fight4Ring / Fight4Screen, not this task's files). Checked: on r3_men's dense stills 15.00-15.58, the men's area
  changes by 0.8-2.7 mean grey levels per still. That is HUD and compression change, not body motion, so the freeze is TRUE.
- **The rig's foot shape**: "Silk's rear boot is drawn toe-down en pointe" (r3_men), "Red's lead foot hangs clear of its shadow"
  (r3_women) - the hop's standing heel lift (THINKLIFE4) read at ~200 px.
- **The pressure fighter planted**: "Iron's lower body is static for 00:00.00-00:08.75" (r3_men) - with the "never nearer than the
  spot" band he can only creep in after the other opens the range.
- **No hurt in the next wait** after a crit (Fight4Ring decides tired/hurt from G at the loop's start).

## 2. What changed
### Takes (tools/pics2d_life.gd, tools/pics2d_life_rig.gd, new tools/pics2d_life_travel.gd)
- The rig carries each foot along the ring line (`feet`, world m, ankle and ball together, lift <= 1 cm), the hips over the stance
  centre. The loop gate allows the foot its own carry (LIFE_GATE toe <= 0.0011 m off the spec, head <= 0.089 m, all PASS).
- **hop2** (out-fighter's second take): in-place shuffle on his toes - lead out 6 cm, rear follows; on the second bounce rear back
  first, lead after; home by the seam (root 0.7905 -> 0.7282 -> 0.7905 m).
- **stalk2** (pressure fighter's second take): creep-and-drag - lead slides 10 cm flat (lift 4 mm), rear drags after. One way: it
  is a mark change now (root -0.449 -> -0.348 m).
- New one-way rows **stalkb** (drag back, rear first), **hopf / hopb** (bounce step in / out, 10.5 cm, lead first in, rear first out).
- Brief said 4-6 cm shuffle / 5-8 cm creep; round 1 used those and the critic could not see them on the fight screen (6 cm = ~6 px),
  so the mark rows went to 10 cm in round 2 (the shuffle stays 6 cm). LIFE_PIN caps unchanged. Rows 58 -> 64 per set, 5.4 / 5.2 MB.

### The wait's plan (scripts/ui/fight4/Fight4Life.gd + new Fight4LifeMarks.gd, split for the 500-line rule; 499 + 197 lines)
- **Marks**: each man stands on one of 7 marks (n -3..+3, one drift row apart; + = nearer the other). The two marks summed stay in
  -2..0: never nearer than the range spot and never more than two rows further apart. A man never goes A-B-A-B (and never takes
  two step pairs without a mark between). His pick leans by style and keeps range. The other man **answers** a mark change
  once (an answer never answers): the pressure fighter closes what was opened (0.85), and gives ground back only when he has
  taken some (0.6). The out-fighter resets when closed on (0.75). Step pairs are rarer (out 7-12 s, press 10-15 s): the marks
  carry the feet.
- **No shared snap home**: a man's move, step or drift never starts or ends within 0.3 s of the other's (the gap is filled with a
  live rhythm cycle, not a held picture, since round 3). At the click (settle_path), the second man's walk home starts 0.30 s after
  the first's. From a mark, the walk home is the drift rows toward the spot, the last one landing him on it. A man caught
  mid-drift plays it back from the live frame.
- **Lone moves**: the paw is shown at Mid too (pinned, one hand); lone moves come more often (out 0.8-2.2 s, press 1.1-2.8 s); the
  out-fighter answers a paw or feint with a drift back. In the check: 11 of 12 lone moves are paws or feints (bar 1 in 3).

## 3. Check lines (tests/fight4_life_check.gd, from fight4_screen_test; after the round-3 revert)
```
LIFE frames=100 lands=0 rows=6 both=1 started=1 stopped=1 off=0.000 clean=1 steps=14 reacts=4 shadows=1 drift=0.000 first_step=5.8 tired=1 settles=5361 settle_end=0.000 circles=0 follows=6 marks=33 answers=4 seen=3 abab=0 same_end=0 settle_apart=0.30 lone=12 hands=11 first_move=0.1
LIFE_MARKS out3:0,-1,-2,far,-3 press3:0,far,1 out2:0,-1,-2,far,-3 press2:0,1,far,2
CRIT_BURST card=stiff run=blue_jab_landed contact=6 played=1 before_end=45 frames
FLOW set=men chains=10 guard_frames=0 statue_ms_max=0 statue_ms_sum=0 pictures=2965 over=true
FIGHT4_SCREEN failures=0 exchanges=12 rounds=2
PASS fight4_screen_test
PASS fight4_she_test
PASS fight4_career_test
PASS fight4_rules_match_test
```
New check items (fail lines): marks >= 6, an answer, >= 3 places per man (seen), abab = 0, same_end = 0 (no two returns inside
0.3 s), the click's second walk >= 0.28 s after the first, paws + feints >= 1 in 3 lone moves, the feet off their mark inside 3 s.
The check now runs the beat's _settle before the first picture (as Fight4RingPlay does), since a man may stand on a mark.
The pressure fighter at Long visits only 0, +1 and the follow's far place in 60 s ("press3:0,far,1"). The brief's 4-5 marks hold
for the out-fighter (5) and the pressure fighter at Mid (4), not for him at Long.
(exchanges=12 / rounds=2 since TURNAP2's rules landed during this task; one screen-test run in the middle failed "the women's set
changed the bout" while those files were landing, and passed on the next run with no change of mine.)

Tools: tools/pics2d_life_probe.gd (the plan alone, a timeline of rows / marks per man) - `--script res://tools/pics2d_life_probe.gd -- m 2 12 60`.

## 4. Feedback loops
A mark change -> the other's answer: capped at one answer per change (answer_mark calls mark(answer=false)). Marks are drawn inside
the fixed band (gap -2..0, |n| <= 3). Trial first: one-rep render of the five travel rows (mt1), checked in pixels (feetpx.py),
then the full rounds.

## 5. Next step (for the owner / main session; not this METHOD's files)
1. **The men's size and spacing on the screen** (Q-S294-373). At Mid the men wait gloves-to-face (Lay.spots), and at ~200 px a 10 cm
   step is 10 px. Every round's critic names the distance first. Their 10/10 asks for "heads about 170 px apart" at Mid.
2. **The loop through the commit and after the scene** (Fight4Ring / Fight4Screen): "Keep the idle running until the first punch
   frame"; "Run the idle from the first frame after an exchange ends. No hold." Also, a man hit hard should wait hurt (the
   loop's tired / hurt state comes from G at its start).
3. **The hop's foot shape at this size**: "keep the ball of the foot flat on the canvas and the heel up by about 15-25 deg, not
   toe-down" - the standing heel lift reads as a pointed foot at ~200 px.

THINKLIFE5 DONE
