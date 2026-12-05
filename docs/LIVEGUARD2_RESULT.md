# LIVEGUARD2 - the waiting men's hand events (S601)

METHOD (quoted, as every animation task must): "EVERY ANIMATION TASK IS MEASURED AGAINST REAL FILM".

The owner said the waiting men keep both hands on the guard all the time and look like robots. This round measured real
film first, then cut hand events from takes we own, and filmed LIVEGUARD1's loops beside the new mix.

## 1. The film numbers (tools/refhit_hands.py)
Rodriguez v Lopez (reference only, nothing copied, not in git). 72.3 s of waiting at range, coded by eye, three pictures a
second per man. Each picture records whether each glove is on the guard, and what kind of move started.
MediaPipe found both men in 9 of 60 pictures, so the coding was done by eye.

| | a glove off the guard | lead | rear | both | events a 10 s | gap between starts (median) | kinds |
|---|---|---|---|---|---|---|---|
| Rodriguez | 46% | 43% | 9% | 6% | 5.4 | 1.7 s | paw 25, drop 13, balance 1 |
| Lopez | 38% | 38% | 4% | 4% | 3.3 | 2.3 s | paw 19, drop 3, balance 2 |
| both | **42%** | 41% | 6% | 5% | **4.4** | **1.7 s** | paw 44, drop 16, balance 3 |

Neither man shook out, tapped his gloves or rolled his shoulders at range in this clip.

## 2. Why our men look like robots (found this round)
The loops were not the cause. `scripts/fight3d/v2/GuardHold.gd` (S531) holds BOTH wrists at the face on every take that
Player2 plays as a "fidget". It holds the free wrist on a punch or a "feint".
Render 1 played the arms-wide fidget v4 as a fidget, and both gloves stayed at the face in every picture. GuardTuck is
switched off in v2, so it is not the cause.
So the event takes are played under the hold their kind wants:
- a paw or a one-hand event plays as a "feint": the rear glove stays at the face;
- every other event plays as "guard": no hold, the take's own hands.

This is done in the render tool only: nothing in scripts/ changed. The loop frame each event starts and ends on is the
held one: LoopBlend captures the loop's frame 0 under the loop's own "fidget" hold.

## 3. The glove reader
A Reader modifier runs last on each skeleton and reads the drawn bones in every rendered picture. A glove is OFF when it
is any one of:
- more than 0.25 m under the head bone;
- more than 0.47 m from the head bone;
- 0.16 m further from the head than in the run's first picture (the reach of a paw).

These bars were set on LIVEGUARD1's four loops as rendered:
- the hands sit 0.07-0.23 m under the head bone and 0.30-0.44 m from it;
- a hand moves at most 0.14 m about its own place.

## 4. Every event (from the bounce loop, red / from the sway loop, blue)
Bars:
- turn 15 deg or less, no back shown;
- hips drop 0.08 m or less;
- no crossed legs;
- join 15 px or less (liveguard_join.py, each event's first and last picture against the loop's frame 0);
- seam 3 px or less (liveguard_sheet.py);
- boots held: drift 0.0 px on every event, LIFE_PIN 0.012 m or less;
- ground_lock --dry: 0 px on every event.

Each pair of numbers is bounce / sway. Every event passes every gate in both renders.

| event | take | window | hold | glove off (share of pictures) | turn deg | hips drop m | join px (worst) | seam px | what it shows |
|---|---|---|---|---|---|---|---|---|---|
| paw | pro_idle_fidget_v8 | 0.47+0.60 s | one hand (rear held) | lead 60% | 1.3 / 8.9 | 0.000 / 0.001 | 14.1 / 3.8 | 2.8 / 0.9 | paw: the lead glove goes out at head height, the rear stays at the face |
| reach | pro_idle_fidget_v8 | 0.47+0.60 s | none | both 60-70% | 1.5 / 8.9 | 0.000 / 0.026 | 8.4 / 4.2 | 2.8 / 0.6 | both gloves forward and lower (a lowered guard) |
| drop | pro_idle_really_tired_v1 | 3.20+0.60 s | none | both 50-60% | 8.4 / 11.5 | 0.000 / 0.019 | 8.3 / 4.8 | 2.3 / 0.7 | both gloves drop forward to the chest |
| shake | pro_idle_fidget_v4 | 1.00+1.00 s | none | 79% | 5.2 / 8.5 | 0.000 / 0.055 | 9.1 / 3.6 | 0.0 / 1.0 | shake-out: one glove over the shoulder, one at the hip, back up |
| wide | pro_idle_fidget_v4 | 0.07+0.90 s | none | 83% | 3.3 / 7.9 | 0.006 / 0.066 | 12.6 / 4.8 | 1.4 / 1.5 | arms down: both gloves to the waist (balance / rest) |
| low | pro_idle_fidget_v4 | 0.07+0.90 s | one hand (rear held) | lead 83% | 3.3 / 7.9 | 0.000 / 0.036 | 7.6 / 7.5 | 2.3 / 1.2 | lead drop: the lead glove to the hip, rear at the face (Lopez on film) |
| flick | pro_idle_fidget_v4 | 1.00+1.00 s | one hand (rear held) | lead 79% | 5.2 / 8.5 | 0.000 / 0.031 | 6.1 / 2.2 | 0.9 / 0.8 | lead flick: the lead swings down past the hip and back up (it passes behind the hip for a few pictures) |
| tap | st_idle | 0.67+0.70 s | none | 10-20% | 11.7 / 6.3 | 0.004 / 0.063 | 13.7 / 4.8 | 1.4 / 1.2 | tap: the gloves move a little at the face |

That is 7 kinds per man: paw, lowered guard (reach / drop), shake-out, arms down, lead drop, lead flick, tap.
Each event is rendered from both loops (16 events). The sheets are in `docs/liveguard2/ev_<event>_<loop>.jpg`, all
opened at full size. Each kind was set beside a real-film picture of the same kind:
- paw at 420.33 s and 589.00 s;
- drop at 441.33 s and 514.00 s;
- balance at 579.33 s.

The comparison sheet (it holds film pictures, so it stays outside git) is at
`ops/previews/s601_liveguard2/compare_film_vs_events.jpg`.

### Rejected
- **Every Pro jab take** (pro_left_jab, _a, _b, _c, _ft, _hard, _hurt, _miss, _special, jab, mc_jab, pro_body_jab), plus
  the cross and body-shot feints. The shoulders turn 29-63 deg (render 3: paw 29.3, cross feint 31.8, body feint 63.2 with
  a 0.12 m hips drop). The probe found no window of 0.4-1.2 s under 15 deg.
- **roll** (fidget v3 0.70+0.70): turn 21 deg.
- **rest** (fidget v5 0.27+1.20): the feet move. ground_lock would shift the boots 10-12 px, and drift is 4.7-6.1 px.
- **ldrop** (really tired v1 under the one-hand hold): it showed a second lead paw, not a drop. It was replaced by low.

## 5. The mix (tools/liveguard2_mix.py) and the measured share
Each man's loop plays round. Each time it is back at frame 0, a seeded draw may start an event:
- the next event is due 0.3-1.3 s after the last one ended;
- the same event never plays twice in a row;
- both men never do the same event at once.

On the first try the gap was 1.6-3.2 s. It measured a start every 3.8 s, slower than the film's 2.3 s, so it was set
from the film number.

The film is 20 s from one tool (liveguard_film.py's compositor, the fixed side camera). It plays the same men, loops
(red bounce, blue sway) and range 2:
- the first 10 s are LIVEGUARD1's loops;
- the last 10 s are the new mix.

| | events in 10 s | a start every | glove off the guard |
|---|---|---|---|
| red, LIVEGUARD1 loops | 0 | - | **0%** (0 of 240 frames) |
| blue, LIVEGUARD1 loops | 0 | - | **0%** (0 of 240 frames) |
| red, mix | 5 (flick, paw, wide, paw, tap) | 2.0 s | **23%** (56 of 240) |
| blue, mix | 5 (tap, flick, drop, reach, flick) | 2.1 s | **24%** (58 of 240) |
| film (both men) | 4.4 | 2.3 s (median gap 1.7 s) | **42%** |

There were 0 repeats twice in a row, and the two men never did the same event at once. The event rate now matches the
film. The glove-off share is about half the film's.
On film, a man holds his lead low for seconds (Lopez), but our events last 0.6-1.0 s and always come back to the guard.

The film frames were gone through at 6 a second (`docs/liveguard2/film_10_15.jpg`, `film_15_20.jpg`, `film_strip.jpg`):
- no pop at any join;
- the boots stay planted;
- only one man is in an event at a time.

Film: `ops/previews/s601_liveguard2/liveguard2_film.mp4` (not in git).

## 6. What Claude decided
- The robot look comes from GuardHold's both-hands hold on fidget takes. The events are played under the hold their kind
  wants. This is in the render tool only: changing GuardHold in the game is a later task, outside this round's owned
  files.
- The paw comes from the fidget v8 reach under the one-hand hold. Every jab take turns the shoulders past the 15 deg bar.
- The one-hand hold also gives the lead drop and the lead flick (fidget v4). These are the film's commonest kinds: one
  glove down, one glove out.
- The glove reader also counts a reach of 0.16 m (a paw stays at head height), and the draw's gap was set from the film's
  2.3 s.
- Next step, to reach the film's 42%: a held lead-low loop. The lead stays down for 2-3 s, as Lopez does, before the
  guard comes back.

## RESULT
RESULT: tools/liveguard2_events.gd loops_too=1 -> LG2_CHECK LIVEGUARD1 loops: RED - no picture of any loop has a glove off the guard
RESULT: tools/refhit_hands.py score -> HANDS_TOTAL both waiting 72.3 s | glove off the guard any 42% | events 4.4 a 10 s a man, gap median 1.7 s | kinds paw 44, drop 16, balance 3
RESULT: tools/liveguard2_events.gd render_events=1 -> 16 events (8 x bounce, 8 x sway) LG2_GATE PASS, turn <= 11.7 deg, hips drop <= 0.066 m, no crossed legs
RESULT: tools/liveguard_join.py -> worst join 14.1 px (paw from bounce, red), bar 15
RESULT: tools/liveguard_sheet.py -> every event seam <= 2.8 px, drift 0.0 px
RESULT: tools/ground_lock.py --dry -> every event 0 px (only LIVEGUARD1's own loops move 1-2 px)
RESULT: tools/liveguard2_mix.py -> before 0% / 0%, mix 23% red / 24% blue a glove off; a start every 2.0-2.1 s; same event at once 0
