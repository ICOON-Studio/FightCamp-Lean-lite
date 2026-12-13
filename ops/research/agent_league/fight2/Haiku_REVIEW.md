# Haiku's review of the new fight (FIGHT2LEAGUE2, S622, 13 Dec)

I played six league bouts on the match server (127.0.0.1:8794) through play.mjs, one move a command, deciding every move from
what the kit printed. Notes: ops/research/agent_league/fight2/Haiku_notes.txt. I did not read the engine, the cards or the server.

## My bouts (record 1 win, 5 losses)
1. Kickboxing v Fable (Boxing), round 1 of 3 - LOST by knockout in round 1.
   Plan: Head Kick for 6, Superman Punch (cheaper after a kick landed) knocked him down, I ended on top. He came back with
   head and body punches while I was out of breath. I took two body shots to save breath and then he hit a Liver Shot.
2. Boxing v Opus (BJJ) - LOST by submission in round 2 (round 1 won on damage).
   Plan: Resist hard on his takedown, then from top Fake the Pass, Straight Down, Hook from the Top, Breathe Behind the Jab (+1 per
   punch landed). Round 2: his Armbar then a free Arm Triangle took his Lock on me from 5 to 6. Pull free (4 breath) stopped the
   Armbar, but the free triangle followed.
3. Wrestling v Sonnet (Boxing) - WON by knockout in round 2 (round 1 won 10-8).
   Plan: Level Change (free draw, cheaper shot), Single Leg into guard, then Ground and Pound, Knee Slice to mount, Power Pass,
   and Sit Heavy to stop his get-up. Heavy Hips on top helped.
4. Boxing v Fable (Kickboxing), rematch - LOST by knockout in round 2 (round 1 won 10-8).
   Plan: Jab, Cross after the Jab, Uppercut and Lead Hook knocked him down. Round 2: I took his leg kicks to keep breath, Dead
   Legs piled up on me (three), his Head Kick then cost him less, and a Question Mark Kick finished me at one health.
5. BJJ v Opus (Boxing), rematch - LOST by knockout in round 2 (round 1 lost 8-10, no damage from me).
   Plan: Clinch Squeeze was stopped, Trip put me in guard, Old Trick and Squeeze stopped. I had no punches in my hand.
6. Boxing v Sonnet (Wrestling), rematch - LOST by body shot in round 2 (round 1 lost 8-10).
   Plan: resist two takedowns (the second failed), he ground and pounded from mount. Round 2 I went from 3 to 7 breath, landed
   Cross 5, Uppercut knockdown, Knee to the Ribs, Overhand, but at three health any body shot ended me.

## Scores (1-10, each with the evidence)
- CLARITY 5: the printed state said what happened each move. It did not say how far from a tap a free card takes you (Arm Triangle
  took the Lock 5 -> 6), what "Winded" adds to his next Liver Shot, how many rounds each man has, or why a card's cost changed
  mid-turn (Lead Hook 2 -> 1).
- CONTROL 6: the 1-breath answer prompts (cover up, take it, resist) decided most bouts, and they carried no information about the
  hit's size. Real choices: the Shoulder Feint then Overhand, the knockdown, the get-up holds, Level Change for a free draw.
- DEPTH 7: a different plan did matter (Feint + Overhand 6 unanswerable; Dead Legs changed his Head Kick cost; Sit Heavy stopped
  a get-up; Squeeze + Trip + Old Trick in the clinch). The best plans were narrow.
- BALANCE 4: 1 win in six for me, but the sample is tiny. Boxing was 0-3 for me, and Sonnet's Wrestling took the floor from me
  in two of its bouts; my one BJJ bout lost round 1 8-10 with no damage from me. I cannot tell if
  one style is strong or if I just played boxing badly.
- PLAY 5: I played every bout to the end. It was tense in round 2 of most bouts and tedious in the long breath-starved stretches
  where each move was a one-breath answer with no information. A fight that is decided by breath counting rather than by what
  the men do does not feel like a fight.
- OVERALL 5.

## Strongest plan and what answered it
Shoulder Feint (free, he must spend 1 breath or cannot answer the next punch) then Overhand (4, sure crit) or Cross: it hit for 6
when he could not answer it. Once he had no cards in hand he could not answer anything, so the feint plus a clean punch was the
real kill. What answered it: a second card in his hand that answers punches (Slip, High Guard, Frame), and a low breath pool on
my side.

## Weakest style and why
From my six bouts: Boxing for me was 0 wins in three. Boxing punches go to the head or the body and the answer cards (Slip,
High Guard) cost 1 each; a breath-starved boxer is hit for free by the next jab. BJJ was also hard: the Trip failed into guard and
the clinch cards (Squeeze, Clinch Squeeze) are cheap to stop. I cannot prove either is weak with six bouts.

## TO REACH 10 (most important first)
1. Show the breath the next hit costs before you answer it: "his Liver Shot: 3 to the body, +2 per Winded on you (you: 1 Winded) =
   5". Every answer prompt (cover, take, resist) needs the number of damage or the lock it prevents, on the prompt itself.
2. Show the Lock as a clock: "Lock 5 of 6: a free Arm Triangle takes you to 6 = tap" in the lock panel, not only on his card list.
3. Show the round: "Round 2 of 3: you have 0 rounds, he has 1; this round you need more damage than him or more time on top".
4. Show the health line for a body shot at low health ("at 3 health a body shot of 2 or more ends the bout").
5. Stop renumbering pick lists. Patience ("throw away any cards") must keep each card's number when one is thrown away; I threw
   away Armbar by mistake because the list changed after each pick.
6. Explain each cost change in one line where it happens: "Lead Hook 2 -> 1: Rhythm 3". "Dead Leg 3 on you: his Head Kick -3".
7. Let a free card show its window: "Shoulder Feint: he must spend 1 breath now" is good; add "or he cannot answer your next punch,
   and his answer cards still cost him 1" when he has any.
8. Give the picture room: the two men are the biggest thing on the screen (see the drawing). Every panel around them shows a
   number they need, nothing decorative.

## My 10/10 fight screen
Drawn as HTML at 1920x1080 by me, rendered with tools/render_mockup.py: ops/research/agent_league/fight2/Haiku_ten.png
(source: ops/research/agent_league/fight2/Haiku_ten.html). The men are placeholder shapes, not art; the layout is the point.
- Top row: each man's name, style, health and breath; the middle card names the round and the score so far.
- The ring is the biggest panel: the two men, where they stand, the last exchange, and the next step with its cost.
- Right side: the Lock as a clock out of 6, his hand (when read), and what happened in the last exchange.
- Bottom: the cards you can play, each with its cost and one plain line on what it does; the best card marked.
- No glow anywhere. Every number on screen says what it does to the bout.
