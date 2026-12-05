# The real-time fight's look: why it slides, and the way out (S600, 5 Dec 2026)

Written for the owner. A plan; only the v0.600.5 feet below are built.

His words, on http://127.0.0.1:8797/rt.html (the mix, v0.600.4): "why the fight looks so bad, there is so much sliding"; then
"i thought the 2d would be easier to handle but it seems you are unable to handle 2d motion. what am i missing here, i see
other people on youtube they make games with claude and 3-4 days and they are much better than anything you have done the
last 4 months".

## METHOD (quote in every later session's first message)
THE MIX'S PICTURES ARE NOT AN ANIMATION SET, AND NO POSITION CODE MAKES THEM ONE. They were drawn for the card fight: 8-11
pictures a move, and every punch walks the man to the punch's own distance and back (a cross thrown at close range steps him
34 cm away in two pictures, lands, and steps him back). That is the fault our own study named for the 3D fight
(ops/research/FIGHTPLAYER2_SCOPE_S510.md, section 0: "the footwork makes the distance, a clip is CHOSEN to fit it, the clip
moves the body itself"; we do the opposite: the body is moved to fit the clip). No more position / feet rounds on rt_ui.js.
The rules work on the mix (RTMIX6) is not touched by this.

## What was measured (one seed, filmed off-screen, picture by picture)
- v0.600.4: a change of range pushed each standing picture about 14 cm with frozen legs (about every 2 s); mid and long used the
  same picture set; the men jumped up to 35 cm at a change of pictures; a punch is 10-11 pictures and the body moves up to 20 cm
  between two of them. The set HAS step-in / back-off pictures and a set for each of the three distances; the page used neither.
- v0.600.5 (built this session, commit 2808d91db; old page kept at rt_old.html): each range uses its own set, a change of range
  is a step run by one free man, a punch ends back on its spot, a punch called off plays backwards. What it cannot fix: the
  takes' own walking to the punch's distance and back, 10 pictures a second, and the shown distance now waits for a gap between
  punches (a punch is in the air 71% of the time), so it lags the range marks 25-37% of the time; one film sample in 72 had the
  two men's hips 42 cm apart (inside each other). His eye decides whether it is better than the old one.

## What the 3-day games do that we do not
1. They do not make motion. A finished character set (walk, punch, hit) made by an animator or captured from an actor, played
   whole by the engine's own player at 60 pictures a second.
2. The two men stand at ONE fighting distance facing each other. Nobody walks to a punch. A hit is sold with a flash, a shake
   and a sound. This is why the genre looks clean.
3. One small loop, built inside the engine, played by a person the same day.
We: make our own takes, render them to pictures, write our own player, show them in a web page, and Claude judges motion from
single pictures and numbers - the one thing Claude is weak at.

## The ways out (his call: scope)
A. THE 3-DAY TEST, INSIDE THE GAME (recommended). The real-time fight is rebuilt in the Godot .exe the way those games do it:
   our 3D boxers, bought / captured clips played whole (our own blind test gave the clips alone 7.0, the fight we built around
   them 4.5), one fighting distance, range shown by a lean and one real step clip, hits sold by flash / shake / sound. The mix's
   rules as they are. No take made or re-keyed by us, no web page in between. A box of three working days; he plays it on day
   3 and it either looks clearly better than this page or we stop. What is lost: the men no longer show the range by standing
   nearer or further.
B. PARK REAL-TIME. The card fight (in the .exe, pictures drawn for it, he plays every booked bout in it) is the game's fight;
   finish the approved plan (lock it, fighters, the 2-hour .exe). The mix comes back later on A's method or not at all.
C. Keep the web page and re-render every move at 30 pictures a second with real steps. Weeks of the pipeline we are worst at,
   judged by Claude on single pictures. Not recommended.

## If A: phases (each ends on something he can play or watch)
1. Day 1: a ring in the .exe (TITLE > a new button), two of our boxers at one distance, the six punches + block + slip as
   whole clips from the packs on disk, his keys. No rules. He looks at the motion only.
2. Day 2: the mix's rules drive it (the JS rules ported like the card fight's were, match tests), hit flash / shake / sound.
3. Day 3: his play. Clearly better -> the mix lives there and the web page is retired. Not -> B.
Clips: check the 487 Mixamo clips in his Downloads and the packs already retargeted (RETARGET2B) before anything is bought.

## Feedback loops
- A new fight view -> a new place for correction layers to grow (25 per boxer in the old 3D fight). Cap: clips play whole;
  the only code after a clip is the hit effect. A clip that looks wrong is swapped for another, never bent.
- A/B by his eye only; no critic score decides motion (the critics see single pictures too).
