# S626 digest (13 Dec 2026, late evening, Opus 5.5)
## Done
1. PRACTICE3, his "he walks a small step every time, like a robot": .exe v0.626.0. tools/walk_loops.gd found that the bought ActorCore "Footwork Move 02" holds 8 s of one boxer advancing on the
   bounce (one foot lands as the other leaves, 0.35 s each, 0.48 m a cycle; loops meet within 15 mm). tools/walk_make.gd reads his timing, foot lift, bob and trunk and lays the footholds on our
   own guard's stance in eight directions (the mean of his stance is our guard's within 1 cm), legs solved to them: mv_<way>_go / loop / e0-e8 (a closing half step for every landing).
   scripts/freeplay/FreeWalk.gd plays them. 0.75-0.85 m/s (SHIFT 1.1) against 0.42-0.59; planted foot median 0.1 mm a step; circling keeps its distance; tests/practice3_walk_test.gd is red on the
   old walk (16 failures). Both cameras turn / widen just enough to keep both men in the picture (FreeLens.keep_in): 0 of 1800 frames missed (A 150, B 138 without it at the new speed).
   The menu says PRACTICE, the controls card leaves at the first move. Walked with held keys in the real .exe (hidden_play.py: new steps down: / up:).
2. DECKFIX. Rules (the laptop's switches twoHands, dealPlace, autoStep, reshuffle, counter2, holdDmg) merged into test38, all OFF by default. Boxer's 18 and Kickboxer's 19 new cards are in the engine
   (cards_box.mjs, cards_kick.mjs), each with its check, words, chip and effect: 98 cards. The other 52 on paper: docs/fight2/CARDS_DECKFIX_REST.md (test38).
   tools/fight2/deckfix.mjs, 120 bouts a row: a Boxer's standing turn starts with 4.7 of 4.8 cards usable (3.1 of 6 before), no attack 4-6 % (27); an answer fits 60 % of attacks (18), two or more
   17-33 % (4). Starting deck 38 %, COMBO 33, BODY 58, COUNTER 52, old wins 43, against the other styles' OLD decks. COMBO is too weak.
3. CARDART3: three looks by our own painter (tools/cardart3_pose.gd passes, tools/cardart3_paint.py: ink, bronze, oil), two moves each, docs/cardart3/cards.png. Q-S294-473. No critics saw them.
## Found on the way
- check_status.mjs had never drawn a random deck (randInt on a generator object): fixed. freeplay_frame_order_test was red since S604 (unseen at 60 fps): fixed. walk_ruler_test is red since before S626.
- Pull Counter on paper was strictly worse than Counter Right: writing a card into the engine beside the old ones shows it.
- The laptop, round 10 part 5: a Wrestler with two Jabs 46-49 %, takedowns 50-55 % of his standing attacks, and he can afford ALL of the owner's rules. P2 = slBack 2, chainHit 1, mixShot 40, holdDmg 1, grit 0,
  shell 6 (being confirmed whole). The Kickboxer becomes the weak one.
## Not done
The page for the two hands (TEST 3.11), the BJJ / Wrestler / shared cards in the engine, BLURFIX1 (1715 errors a session, engine side), the head kick's card picture (its foot never meets his head).

## S626, the second half (14 Dec, 03:00 - 11:00)
- Card look = INK, no disc behind the price. TEST 3.11 (two hands, 150 cards, counter) and TEST 4 (keep your hand, load, bad cards, see what he loads) built, played and put on his button. Both failed his test: no plan.
- Rulings: "Yes, big swings only" (counters); "stop tellimg i am right on everything"; "are you using this ?" (the ALL_CARDS sheet: no); "we should use the attributes and perks to make them different too".
- What went wrong in how I worked: I kept measuring bots and playing with a designer's eyes; I sent him to a pairing I had measured as lost two times in three; I put LOAD behind a hover; I explained in long sentences.
- Next: TEST 5, ops/research/TEST5_ONEFIGHT_S627.md.

