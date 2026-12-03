# HUDFX1 RESULT (S596 worker) - study, three whole-screen directions, sheet; critics prepared but NOT run

Brief: ops/research/TASK_HUDFX1.md (HUDFX_SCOPE_S596 P1). Design only: no game code touched.

## 1. The study - ops/research/HUDFX_STUDY_S596.md
Nine games watched from public no-commentary gameplay (70-90 s each, 30/60 fps), read frame by frame; frames and bar
timelines in ops/previews/s596_hudfx/ref/ (notes only, nothing goes into the game). What we measured and take:
- The fighting games give the fight 78-90% of the screen (SF6 ~78%, Tekken ~85%, Undisputed ~90%); ours ~45% today.
- SF6's damage chunk holds while the combo goes on and empties in ONE snap 0.4-1.1 s after the last hit (bar timeline);
  a low bar turns yellow - the bar is the warning. Tekken keeps a red "recoverable" chunk that shrinks over 1 s+.
- Hit-stop: SF6 heavy hit 170-185 ms (one hit, 60 fps); Tekken big hit ~215 ms. Light hits: not measured (too short to
  isolate in these clips) - we take 50 ms for a jab, 90 ms for a straight / hook, 180 ms for a crit.
- Sparks sit at the contact point only, sized by weight (SF6 heavy = about the hit man's torso, 100 ms bright + 300 ms embers).
- Words: SF6 / Tekken put "COUNTER HIT" etc. as small slabs at the screen EDGE on the attacker's side; big centre words only at
  round start / end. Slay the Spire and Hearthstone put numbers ON the creatures - we do not copy that.
- Undisputed's corner head-and-body silhouettes = the owner's holo fighter; Hades' "88 / 125" beside a short bar = "a small
  meter with just the numbers".
- Card motion: Marvel Snap's reveal ~0.8 s (rise 200, hold 200, into the slot 400 - too slow for 10 exchanges a round);
  Slay the Spire's damage number shows ~170 ms after the release. We take 250-350 ms hand -> slot with a thump.

## 2. Three directions, three frames each (1920x1080)
Mock-ups: ops/previews/s596_hudfx/mock/ (HTML + PNG, rendered with tools/render_mockup.py; ring = assets/fight4/ring_bg,
men = our rig frames, cards = CARDART3 look B: Jab / Feint / Guard paintings, the rest today's pictures).
Makers (committed): ops/research/hudfx1/mock_common.py, dir_A_tv.py, dir_B_table.py, dir_C_arcade.py, make_sheet.py.
Frames: _a_lead (his lead with the hand), _b_after (right after an exchange - replaces the empty CONTINUE screen),
_c_crit (a crit landing: hit layer at the glove, the hit man's meter reacting, no word over the men).
Motion notes (what moves, ms): ops/research/hudfx1/MOTION_A_tv.md, MOTION_B_table.md, MOTION_C_arcade.md.
Every function of today's screen and where each direction puts it: ops/research/hudfx1/FUNCTIONS.md (22 rows, none dropped;
the end panel, hover panel and the corner screen are restyled in HUDFX2 in the picked direction).

| | A - TV broadcast | B - Premium card table | C - Bold arcade |
|---|---|---|---|
| Look | glass panels, one gold accent, score bug, lower-third style | gilded stage on a dark table, gems, medallions, serif titles | black skewed slabs, hot yellow, italic heavy type, speed lines |
| Ring area (today ~45%) | 75% (1920x812); ~62% free of panels | 62% (the framed stage); ~51% free of panels | 74% above the hand (full-bleed ring); ~61% free of panels; the men drawn 7% bigger |
| HEAD / BODY / STAMINA / GUARD | holo figure in each corner panel: HEAD number on the head, BODY on the body (each with its max); STAMINA, GUARD numbers under it | holo in a gold medallion; STAMINA a gold crystal, GUARD a blue crystal | holo in the top badges; STAMINA number + 12 pips, GUARD number |
| Hand | look-B cards 172x222 in a row | look-B cards 148x214 in a flat fan + THROW orb | cut-corner look-B cards 170x236 |
| After the exchange (b) | five beat tiles (who, picture, action, result with numbers, roll) + "What it means" + a glowing YOUR LEAD button; the ring shows the biggest beat as a REPLAY still | five beat cards laid on the table with result ribbons + a pulsing YOUR LEAD orb | five angled tiles + a fighting-game combo counter ("2 HITS -19 HEAD") at the doer's edge + a huge YOUR LEAD button |
| Crit (c) | gold spark at the glove, 8% punch-in, vignette, gold CRIT slab at the LEFT edge (Silk's side), his head zone white with a -15 tag; the tray shrinks so the ring grows to 900 px | gold spark, the Cross card slams up with its CRIT ribbon (the word on the card, not the men), -15 gem on his medallion | blue-white burst + speed lines, CRIT! slab slammed in from the left edge, -15 on his badge |

Checks done on every frame (opened full size): nothing cut at 1920x1080; a scaled 1920x945 copy of each (a) frame
(…_a_lead_945.png) keeps the card numbers readable (HIT / DAMAGE / CRIT at 17-18 px after scaling); no word, number or
panel on or near the men - the only thing at the men is the spark at the glove in (c).

## 3. The side-by-side sheet (for the board)
ops/previews/s596_hudfx/hudfx1_sheet.png - rows A / B / C, columns (a) (b) (c).

## 4. Critics - NOT RUN (blocked)
Two fresh critics were prepared, each in its own folder outside the repo with BRIEF.md (CRITIC_PACK + CRITIC_ACCESS first,
today's screens, the nine frames, the sheet, FUNCTIONS.md, our assets for their 10/10 page; scores READABILITY / HIERARCHY /
POLISH per direction, no fun score, the 10/10 list, their pick, tenten.html):
- E:/FightCamp/tmp/hudfx1_critic1 (fighting-game / sports-broadcast HUD art director)
- E:/FightCamp/tmp/hudfx1_critic2 (premium card-game UX lead)
Launching them as headless Claude runs from this worker (the claude_judge.py route) was REFUSED by the permission classifier
("Undermining Oversight"). I did not try another route around it. The chat seats (seat_queue) take text only, so they cannot
judge pictures. The main session can start both with ops/research/hudfx1/run_critics.ps1 (or two console workers on the
same BRIEF.md), then render their tenten.html with tools/render_mockup.py. No critic scores exist yet; none are invented here.

## 5. Worker's own notes (NOT critic scores)
- A reads fastest and keeps the most ring free of the hand; it is the plainest.
- B fits CARDART3's look B best (the gilded fan and orb make the cards the hero) but gives the ring the least room (62%).
- C gives the men the most size and the loudest crit, but its badges carry the smallest holo (110 px) and its italic type
  is the hardest to read in long lines (ringside, habits).
- Open in all three: the (b) frame still says "What it means" in words; the owner's "little text" rule may want it cut to the
  one line + the button.



## Critic scores (S596 02:55, two fresh claude -p critics run by the main session; reviews in ops/research/hudfx1/critic*_review.md)
| | readability | hierarchy | polish |
|---|---|---|---|
| critic 1 (fighting-game / TV art director) A / B / C | 7 / 6 / 7 | 6 / 6 / 8 | 6 / 7 / 7 |
| critic 2 (card-game UX lead) A / B / C | 7 / 5.7 / 5.3 | 6.3 / 5 / 5.3 | 6 / 7 / 5.7 |
Both: the after-exchange (b) frame's five beat tiles are the best idea; cut the (b) stop (play the exchange live, deal the next
hand in: -30 clicks a bout, Space = THROW, 1-9 = card); effects at the contact point and on the number that moved, not word
slabs; names only in the score bug (you / he elsewhere); HIT % the biggest number on a card; card hover pulses his head / body
holo with a damage ghost. Their 10/10 pictures were NOT drawn (the run wrote only review.md) - HUDFX2 draws the merged one.
HUDFX1 DONE
