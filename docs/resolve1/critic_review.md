# RESOLVE1 critic review: each beat resolves card against card (fresh eyes)

Critic: fresh Claude console session (Opus 5.5), 2026-12-04. Read: CRITIC_PACK.md (card fight section S597, rulings s7), CRITIC_ACCESS.md,
the brief. Material: `ops/previews/s597_resolve1/resolve1_film.mp4` (43.3 s, one frame a second opened), all 15 stills in
`docs/resolve1/stills/`. I did not play the page or the .exe; no PLAY score (presentation round).

## Scores

| # | Axis | Score | Evidence |
|---|---|---|---|
| 1 | UNDERSTAND WHAT HAPPENED | **6** | When a beat gets its meeting it reads: `web_mid_stamp` (IRON card LEFT BODY HOOK v YOU card NO DEFENCE, CRIT stamp, line "IRON ROCKS YOU ... 13 TO THE BODY") is clear in one glance. But not every beat gets one: film 0:29 (Iron's Uppercut trade for 12) has no cards on the floor, only a 14 px tag; `web_ticker3` types "YOU HIT HIM WITH THE BODY JAB FOR 2" (the "presses on" beat) while the floor still shows the old BODY JAB v SLIP pair. Thrower and answer cards look the same and sit by corner colour, so "YOU - NO DEFENCE" reads like your move, not "you were open". The green -3 / -2 on the cards is the stamina cost, sitting beside a red -13 damage: two numbers, two meanings, same place. |
| 2 | UNDERSTAND WHY | **4** | `web_verdict`: "YOU WIN IT - 5 TO 0 DAMAGE / Why: Your Cross missed - it lands 80% of the time." The one Why line explains the winner's only failure, not the win; the real reason ("Iron's slip stops 54% - this time your Body Jab came through") is only in HISTORY. Film 0:12-0:14: the Why ends "...and his Cross was a free..." - cut with an ellipsis. When it works it is good: `exe_verdict` "Iron punched back with his Cross and it landed" and film 0:42 "You went for the tie-up - Iron's Overhand landed first" both agree with the beats. |
| 3 | READ (sofa) | **6** | Narrator lines (~30 px caps, the number ~70 px yellow) and stamps (~60 px) read at 2 m. The meeting cards are ~150 x 230 px with near-identical dark painted art, and the result is only the stamp; the floor tags (CROSS MISSED / BODY JAB CRIT 3) are ~15 px and the chip strip's labels ~18 px - unreadable from a sofa. Film 0:20: the feint meeting draws two cards ~80 px wide, and a second ghost line ("YOU DID NOT BITE") prints under the ticker. At 1x a beat is ~1.5-2 s and a 4-beat exchange ~10 s: readable, but 30 exchanges is ~5 min of watching a bout before decisions. |
| 4 | MATCH (his words) | **5** | The web page does the core of his ask: one beat at a time, two cards meet, the line types as it happens (`web_mid_2`, film 0:21). It is not yet "like Hearthstone": cards slide and a stamp lands, but nothing attacks, nothing breaks, the number does not land on a target he can see change. And the .exe - the product - does not do it: `exe_mid_2` shows a ~30 px card icon on the floor and a faint "LANDED" ghost behind the men; only the line and the floor tags play beat by beat. |
| 5 | NOT IN THE WAY | **5** | The meeting is placed on the ring floor between the men, so the two cards cover both men's hips and legs (`web_mid_stamp`, film 0:21) and the -13 flies across the gloves and faces (film 0:21) - against his standing "do not put text or anything near the fighters" (S562). Floor tags sit between the boots in every frame. Plates, hand and the top-right booth are clear; the HISTORY window is fine (it is asked for). The yellow NOW chip is a flat yellow block that hides the beat's art (`web_lift`, film 0:29) and reads as unfinished. |

**OVERALL: 5 / 10 - below the bar of 7.** The idea is right and on the web it half works; three things hold it down: the Why
line says the wrong thing, not every beat gets its two cards, and the meeting is drawn on the men.

Also asked by the pack:
- **SPEED: 6.** ~1.5-2 s a beat, ~10 s an exchange at 1x; 2x and Space exist. Too slow to sit through 30 exchanges at 1x; fine at 2x.
- **FIRST FIVE MINUTES: 5.** A new player learns "card meets card, stamp, line" within one exchange, but will misread "YOU - NO DEFENCE"
  and the green stamina numbers, and will learn from the Why the wrong lesson ("my Cross missed" after winning 5-0).

## To reach 10/10 (most important first)
1. **The Why names the beat that decided it, in the winner's terms.** Pick the beat with the biggest damage swing toward the winner;
   never write the winner's own miss as the reason (`web_verdict`). Never cut it with "..." (film 0:12) - two lines max, wrap instead.
   Light that beat's chip in the strip ("DECIDED IT") so the Why points at something he just saw.
2. **Every beat gets its own meeting.** Trades (both punch cards clash), feints, steps, "presses on" follow-ups and the answer
   that did not come ("no defence - you were punching"). The floor never keeps the previous pair while a new line types (`web_ticker3`).
3. **Move the meeting off the men.** A duel lane below the boots (y ~830-1060, centre), where the hand sits when it is open; the
   damage number flies from the stamp to the hit man's plate figure and the circle pulses - never across faces. Drop the floor tags
   between the boots (the chip strip already holds them).
4. **Thrower attacks, answer is struck.** The thrower's card is bigger, framed in his colour, tagged THROWS and lunges in; the answer
   card is tagged ANSWER, flips over, and cracks / dims when it fails (LANDED, CRIT) or holds as a shield when it works (BLOCKED,
   SLIPPED). That is the Hearthstone part he asked for.
5. **The .exe does the same as the web** (cards ~170 x 230, stamp, flight) - `exe_mid_2` has a 30 px icon. He plays the .exe at every
   booked bout.
6. **No stamina costs on the meeting cards** (green -3 next to red -13). Stamina shows on the plate bar only.
7. **The NOW chip keeps its art** with a yellow frame, not a flat yellow block.
8. **One narrator line plus a beat counter** ("BEAT 1 OF 3" dots) and a dim "Next:" line; no ghost duplicate (film 0:20).
   Verb by damage, not by crit: "rocks" for a 3-point crit (`web_mid_2`) oversells it.
9. **HISTORY**: one row per beat with its two mini cards; the headline is the deciding beat, not "YOUR BODY JAB lands flush" when
   Iron won (`exe_history`); the narrator column uses the full width (`web_history` wraps at ~240 px with half the window empty).
10. **Counters agree**: the top EXCH counter and the strip's "EXCHANGE n OF 10" (film 0:26: top 3/10, strip 2 of 10).
11. **Default 2x after the first round** (or remember his choice), so a bout's watching time stays near 2-3 minutes.

## My 10/10, drawn
![critic 10/10](critic_10.png) - `docs/resolve1/critic_10.png` (source `critic_10.html`, rendered with tools/render_mockup.py; the
background is a frame of our own film). The duel below the boots (1, 2), the number flying to the plate (3), one line with the beat
counter (4), a strip with art and the deciding beat marked (5), the Why naming that beat (6).
