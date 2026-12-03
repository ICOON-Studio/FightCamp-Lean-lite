# NARRATE2 - the narrator, round 2: the critic's list to 7+ (S597)

Kind: build (page). Model: claude-opus-5-5. Discipline: boxing (fight4).
NARRATE1 (docs/NARRATE1_RESULT.md) built the narrator on fight4.html (narrate4.js, looks ?narr=a|b|c, default c the story
rail, 107 voice lines). A fresh frame critic (run by the main session, tools/video_critic_frames.py on
ops/previews/s597_narrate1/narrate1_film_c.mp4, brief ops/previews/s597_narrate1/critic_brief.md) scored it OVERALL 5/10
(what happened 6, why 5, sofa-readable 5, in the way 6). Bar 7. Read its whole review:
ops/previews/s597_narrate1/narrate1_film_c.critic.md - "How to reach 10/10" is your list, in its order.
Read first: ops/research/WORKER_S566.md, this brief, the review, docs/NARRATE1_RESULT.md, TASK_NARRATE1.md (his rules).


## HIS PICK AND MARKS (board Q-S294-374, 3 Dec 13:56: "a with my comments"; ops/Feedback/2026-12-03-04 and -05, open marked.png)
- LOOK A (booth slabs) is the default now, not C. Every item below applies to A; keep ?narr=c/b working.
- Mark 1 KEEP + mark 2 MOVE: "can you make it so this appear on either side depending on the action", "also on this side
  depending on action" - the play-by-play slab + analyst card sit on the side of the man who acts (your action: left by Silk;
  his: right by Iron), never over a fighter (S562), never over the 2 HITS edge words (move those to the other edge if needed).
- Mark 3 WRONG "wtf is this ?" on the blue man at the bell: he is frozen in a bent hit-reaction lean while the round story
  shows. At the bell both men go back to guard (or walk to their corners) - never hold a reaction frame. Check every bell
  and every result screen of the film for a held reaction pose.

## OWNED FILES
proto/twohands/narrate4.js, proto/twohands/fight4.html (narration hooks + the banners' placement only), fight4_hud.js (only
where the review's items need it), version.js, proto/twohands/snd/voice/, docs/NARRATE2_RESULT.md, ops/previews/s597_narrate2/.
Do not touch site/*, cardanim.html, core/*.mjs. HUDC1 phase 1 is done (its owner waits for EXCHFLOW2 for the .exe).

## Do (the review's items, most important first)
1. The thrower named first in his colour; YOU / YOUR for the player in every narration channel.
2. One row = the whole exchange (every landed punch, both men, in order); never rewrite a landed result later.
3. "X leads now" -> "Next: Iron attacks" (rail and banner).
4. Exactly one WHY a row, from the top factor of the roll the rules already compute; no why that restates the result.
5. The why line the most readable text of the row (size / contrast per the review's 1080p sizes).
6. Round story at the bell: 3-4 lines, the turning points with exchange numbers, on screen until Continue (>= 4 s).
7. Banners never over the rail; the rail stays while the result waits; one narration channel (fold the tiny ticker in).
8. Voice lines follow the same "thrower first" rule; regenerate only the lines that change (ludo; note credits).
Version line + changelog. Film the same way as NARRATE1 (narr_play.py, same seed), then a FRESH critic with the SAME brief:
`python tools/video_critic_frames.py <film> --brief ops/previews/s597_narrate1/critic_brief.md --fps 2 --model claude-opus-5-5`
(run it from your tab; if the launch is refused, say so in the result and stop - the main session runs it). Bar 7, up to 2
rounds, check every claim of the critic on the frames.

## Prior research
docs/NARRATE1_RESULT.md, SOUND_BENCHMARK_S385, G97_BROADCAST_LAYER.

## What would a human do?
A broadcast names the puncher first ("Iron's uppercut lands"), shows one bold line per moment, and holds the round summary
during the break.

## Prefab check
None new.

## Feedback loops
None: the narrator reads the bout.

## Acceptance
Critic OVERALL 7+ with the same brief; 0 repeats per round; no console error over 10 page bouts; version line.
