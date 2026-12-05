# RESOLVE3C - a fresh critic on the beat screen (after round 3)

Critic: claude-opus-5-5, as a AAA UI/UX designer for card battlers and fighting games who had never seen this screen.
Read: `ops/research/CRITIC_PACK.md` (incl. "Added S597: THE CARD FIGHT"), `ops/research/CRITIC_ACCESS.md`; every still in
`docs/resolve3/` opened with the file tool (exe1080 x7, exe945 x5, web1080 x3 + film sheet, web945 x5); and the page
`proto/twohands/fight4.html` driven headless (Edge, 1920x1080, seed 11, 8 exchanges, the RESOLVE3 driver writing to a scratch
folder) so I watched 8 exchanges myself, sound off. Scores were written BEFORE reading any earlier review or result.

My drawn 10/10: [critic_10.png](critic_10.png) (source [critic_10.html](critic_10.html)).

## 1. Scores (no fun score: nobody has played this round)

| | Score | Bar 7 |
|---|---|---|
| CLARITY (who won the exchange, by how much and why, in two seconds) | **5 / 10** | below |
| DEPTH OF INFORMATION (what the next decision needs, nothing more) | **5 / 10** | below |
| SPEED (pack S569: seconds a beat) | 7 / 10 | - |
| THE FIRST FIVE MINUTES (pack S569) | 4 / 10 | - |

Why CLARITY is 5: the facts are all on screen and the headline itself passes the two-second test ("IRON DID MORE DAMAGE: 7 TO
YOUR 6"). What fails is that the SAME exchange is told four to six times at once in four places, so the eye has no home: on
exe1080_verdict the 7 appears in the headline, in the Why, in a big right caption "IRON HITS YOU WITH THE CROSS FOR 7 TO THE
HEAD", on the strip tile "LANDS -7 HEAD", and the 6 in a big left caption and a "-6" chip. Colours lie about who it was good
for (green "FAILED" / "WORKS" under the opponent's defence), and in the web home every stamp (LANDED, BLOCKED, CRIT, FEINT)
sits UNDER the answer card so only "OC", "RIT", "EIN" shows.
Why DEPTH is 5: the one readout the next decision needs most - who is winning the ROUND - is missing (the 0 : 0 boxes stay 0 : 0
for all ten exchanges; the judge's count is invisible until the bell). "IRON'S PICKS" is the best decision aid on the screen but
it is in percentages of a tiny sample ("SLIP 100%" after 2 seen). Meanwhile the screen spends room on noise: "YOUR CRITICAL
HIT / NOW both above the hurt line, neither tired", "Cross [3]" (a beat number in a yellow box that reads as a card cost),
"Iron's slip only stops 49%" (dice talk in a Why), and the History repeating the same line three times per exchange.
Why SPEED is 7: a beat reads in about 1-1.5 s at 1x (283 samples at 100 ms over 8 exchanges, about 3.5 s of lane per
exchange), Speed 2x exists, no empty lane frames in my run. It loses points because the verdict waits for a click and the
web film sheet shows several frames of two empty striped card slots between beats (dead air).
Why THE FIRST FIVE MINUTES is 4: a new player meets "FEINT READY", "IRON'S PICKS", "BEAT 2 OF 5", "Block 58%", "Guard 0/6",
"STOPPED", "DECIDED IT", "Walks through it", "Held" and a glove-with-arrows icon for the lead (web) with no hover in view; none is
taught by the screen itself.

## 2. Per still

**exe1080_strike** (your Jab card out, answer slot empty). Fine as a beat-start frame. The empty dark answer slot reads as
"a card is missing" rather than "waiting for his answer": give it a back with "?". "FEINT READY" chips on both sides look like
alerts but are passive states.

**exe1080_landed / exe945_landed.** Good: LANDED stamp across the two cards, the Slip card struck through. Misread: the strip
tile says "IRON Slip FAILED" in GREEN - green is the colour the eye takes as "good" and the slip that failed was HIS. The "-3"
flies through empty floor at bottom centre-right (x 960-1010 of 1280) - it is not yet near Iron's body figure, so on a still it
is a number belonging to nothing. The right box "YOU HIT HIM WITH THE JAB FOR 3 TO THE HEAD" says the same thing a third time
(stamp + tile + box). Wording: "YOU - THROWS" / "IRON - ANSWER" labels fine.

**exe1080_blocked / exe945_blocked.** "IRON BLOCKS YOUR BODY CROSS" + BLOCKED stamp + GUARD card: clear. Misread: the strip
tile "IRON Block 58%" - 58% of what? (it was the block chance, shown after the fact, where it means nothing). Top right
"IRON'S PICKS 2 SEEN SLIP 100% - MORE ON HOVER": three jargon units in one line ("PICKS", "SEEN", "100%" of 2).

**exe1080_feint / exe945_feint.** "IRON FEINTS THE UPPERCUT - YOU DO NOT BITE" is plain and good; the purple FEINT stamp on
"DID NOT BITE" reads well. Said twice/three times: FEINT stamp, "IRON - FEINTS" label, card title "FEINT", box text. Tile 2 says
"YOU Body" where the blocked still called the same card "Body Cross" - the card name is cut. Tile 3 "IRON Steps in CLOSE / YOU
Stays put" - "Stays put" is a non-answer shown like an answer. Guard 4/6 on Iron changed with no word why.

**exe1080_down / exe945_down.** The strongest beat: "YOU ARE DOWN!", DOWN! stamp, HEAD HURT chip, head box red 67/122, -17.
Covered: on exe1080 the red "DOWN" box sits over the STAMINA label (only "S" shows); on exe945 it sits over the body figure and
its HEAD label. Said four times: DOWN box, DOWN! stamp, "YOU ARE DOWN!", tile "CRIT -17 HEAD". Tile 1 "SLIPPED WORKS" in green
= his slip worked = bad for you, again green. "IRON'S PICKS 7 SEEN SLIP 71% BLOCK HIGH 14% TRADE 14%" is the most useful line
on the screen and the hardest to read. "TIRED" chip on Iron + stamina 4/22 is good and actionable.

**exe1080_verdict.** The headline "IRON DID MORE DAMAGE: 7 TO YOUR 6" is plain (the owner's "what does that mean" is answered).
Problems: (a) the DECIDED IT stamp is caught mid-flight across tiles 3 and 4 and covers "LANDS" on tile 3 and the label of tile
4; (b) left caption "YOU ROCK HIM WITH THE JAB AND THE BODY JAB FOR 6 HEAD AND BODY" and right caption "IRON HITS YOU WITH THE
CROSS FOR 7 TO THE HEAD" repeat the headline in bigger letters than the headline itself, and they sit at the ropes either side
of the fighters - close to the "nothing near the fighters" line; (c) "ROCK" for 6 points is a word that overclaims; (d) "Why:
Iron's Cross [3] landed 7 to the head because you were punching too" - good cause, but "[3]" looks like a cost and the tile
below says "YOU No answer", which reads as a contradiction of "you were punching"; (e) "PLAY-BY-PLAY - 1" and "HISTORY H" are
TV / keyboard words; (f) "YOUR CRITICAL HIT / NOW both above the hurt line, neither tired" under the strip: I could not work out
what it means; (g) the score boxes still say 0 : 0 after 6-7 damage each.

**exe945_verdict.** Settled version of the same: DECIDED IT is a clean tag on tile 3 (good - this is how it should look always).
Tile 4 "YOU Cross STOPPED / IRON No answer" dimmed: "STOPPED" means "never thrown"; History calls it "never thrown"; a third word
for one idea.

**exe1080_history.** The exchange appears: headline, then each beat line, then the big beat line AGAIN ("IRON HITS YOU WITH THE
CROSS FOR 7 TO THE HEAD" twice), the Why, "Damage: you took 7 - Iron took 6" (a fourth copy of the headline numbers), then a
rules list ("IRON defends: Slip (dodges straight punches)"). The panel is two thirds empty below. Web history (my run): every
exchange is three copies of "YOU HIT HIM WITH THE JAB FOR 3 TO THE HEAD".

**web1080_landed.** The -5 lands beside Iron's body figure (good - this is the right target). The CRIT stamp is BEHIND the answer
card: "RIT" shows. Lead banner is a glove + arrows icon: whose lead? (the .exe says "YOUR LEAD" in words - better).

**web1080_blocked.** "IRON'S PICKS 1 seen TRADE 100% / After his Uppercut he threw: nothing seen yet" - its second line runs
into "BEAT 2 OF 4". BLOCK stamp behind the card ("OC"). Tile "YOU Block high 88%".

**web1080_verdict.** No headline at all, only a yellow "IRON CRIT! OVERHAND -26 HEAD" banner over the left ropes. A -26 crit is
the biggest moment of the round and it has no Why.

**web945_landed.** Strip tiles 1-3 overflow: "Cross" over the picture, "BLOCKED / YOU Block / high STOPS IT" wraps on three lines
and covers the art; tile 3 "FEINT Body Jab FEINT YOU Held NO BITE" - FEINT twice, "Held" is a fourth word for "did not bite".
Silk's Guard reads 0/6 with no word on what that means now.

**web945_blocked / web945_feint.** Stamps behind cards again ("OCI", "EIN"). Tiles "YOU Block high STOPS IT" - "STOPS IT" in
green on YOUR block is right; the colour rule is just not applied consistently (exe greens HIS defence).

**web945_trade.** The "-3" flies into Iron's "FEINT SPENT" chip and covers it. "FEINT SPENT" (web) vs "FEINT USED" (exe).

**web945_verdict.** Headline form changes: "YOUR JAB is blocked." + "Why: Iron blocked high - your Jab went to the head, right
into the gloves." Clear and plain - but a different grammar from "X DID MORE DAMAGE". Red speed-streak bars draw across
Iron's head and neck (x 850-930, y 255-300 of 1280) - an effect ON the fighter.

**web1080_film_sheet.** Of 24 frames, 7 show only empty striped slots or nothing (dead time between beats); in every frame with
two cards the stamp is under the second card; "You -2" floats in empty space with no anchor; "NO DEFENCE / you were punching"
is the smallest text on the screen and carries the actual Why.

**From my own run (seed 11).** Exchanges 5, 6 and 7 were the same story (my Jab lands 3, his Uppercut misses) and each got the full
headline + Why + History entry; nothing said "third time he has tried that Uppercut" - the pattern a player should read.

## 3. Missing, useless, and what each change does

MISSING
- **The round count, live.** Replace the 0 : 0 boxes' dead time with the judge's running count for this round (light 1, medium 2,
  heavy 3, crit +1), e.g. "5 : 7". Does: tells the player whether to take risks in the remaining exchanges - the real decision.
- **Who leads next, inside the verdict.** The exe has it in the top banner ("NEXT: YOUR LEAD"); put it on the verdict itself as the
  one button. Does: one place to look, one thing to press.
- **A pattern line about him.** "His answers: Slip 5 - Block 1 - Trade 1" as COUNTS with little card icons, not %. Does: the
  thinking premium the design wants (read him, then pick) without maths.
- **Why the lead changed** when it changes (a counter, a crit, a broken guard) - one icon on the verdict. Does: teaches the lead rule.

USELESS (cut or move to hover)
- The two big rope captions at the verdict (left/right): copies of the headline. Cut.
- "Block 58%", "Block high 88%" after the fact on tiles, and "only stops 49%" in the Why: the chance was for the decision, not the
  result. Cut from the beat; keep chances on the answer buttons only.
- "YOUR CRITICAL HIT / NOW both above the hurt line, neither tired": cut (or one icon on the card it concerns).
- "[3]" beat number boxes inside the Why; "PLAY-BY-PLAY", "HISTORY H" (say "LOG", the key on hover).
- History's repeated lines: one line per beat, the headline once.

## 4. Where the two homes disagree (the .exe is the product)

| Thing | .exe | web page |
|---|---|---|
| Verdict headline | always "X DID MORE DAMAGE: a TO YOUR b" | "YOU DID MORE DAMAGE..." OR "YOUR JAB is blocked." OR none (crit banner only) |
| Who leads | words: "YOUR LEAD" / "IRON LEADS" / "NEXT: YOUR LEAD" | glove + arrows icon only |
| Damage number | flies through empty floor (bottom centre) | lands beside the hit man's body figure |
| Stamps | on top of the cards | under the answer card (cut) |
| Strip tile results | "FAILED"/"WORKS" in green for HIS defence; "STOPPED" | "STOPS IT" green on YOUR defence; "Held", "Walks through it" |
| Feint chip | FEINT USED | FEINT SPENT |
| Rope captions at verdict | big left + right captions | none (crit banner on left) |
| Commentary toggle | absent | "COMMENTARY ON" |
| Picks readout | one line, % | two lines, %, second collides with the beat counter |
The .exe's top banner words and stamp layering are right; the web's damage-to-figure flight is right. Each home should take the
other's good half.

## 5. THE LIST TO 10 (most important first)

1. **One verdict card, one place.** At the end of an exchange the duel lane (bottom centre, where the punch and answer cards just
   played) turns into the VERDICT CARD, 760 x 200 px: line 1, 44 px, the winner's colour: "IRON'S CROSS GOT THROUGH" (the
   deciding beat in plain words: `<who>'S <card> GOT THROUGH` / `YOUR <card> GOT THROUGH` / `ALL BLOCKED` / `EVEN`). Line 2, a
   tug bar: "YOU 6" on the left, "7 IRON" on the right, filled in each colour, 28 px numbers. Line 3, 22 px, the Why in at most
   10 words: "You threw into his counter." No other place on screen repeats line 1 or the numbers. Remove the left and right
   rope captions and the top-right box at the verdict.
2. **The live round count in the score boxes.** The two boxes beside R1 show the judge's count this round (e.g. 5 and 7), tween +n
   on each landed punch, and a small "ROUND SO FAR" under the hex. On the bell they become the 10-9.
3. **Stamps always on top** (web: z-order above both cards). Stamp text equals the tile result word (LANDED / BLOCKED / SLIPPED /
   MISSED / FEINT / DOWN / NOT THROWN) - one word per outcome across stamp, tile, ticker and History.
4. **Colour = whose good news.** Blue for anything good for you, red for anything good for him, whatever the verb: "HIS SLIP
   FAILED" is blue, "HIS SLIP WORKED" is red. No green anywhere on the strip.
5. **Every damage number flies to the hit man's body figure** (the web's behaviour) and lands on the HEAD or BODY ring there as a
   red chip for 1.2 s. Nothing flies through the middle; nothing lands on another chip (move FEINT chips below the bar).
6. **The strip tile: two lines, no wrap.** Top: "YOU - JAB" (actor + card, card name never cut, 16 px). Bottom: the result word +
   number ("LANDED 3", "BLOCKED", "NOT THROWN" greyed with a dashed border). No chance %, no second verb. DECIDED IT is a gold
   ribbon on the deciding tile's top edge, never a flying stamp over two tiles.
7. **"His answers" as counts with card icons**, top right under his bar: [Slip icon] 5 [Block icon] 1 [Trade icon] 1, the most
   used one ringed; hover gives the %. Replaces "IRON'S PICKS 7 SEEN SLIP 71% ..." and its second line.
8. **The next action on the verdict card:** one yellow button on its right edge, "YOUR LEAD - PICK PUNCHES" or "HE LEADS - READY",
   pulsing. Remove "YOUR CRITICAL HIT / NOW both above...".
9. **Pattern call-out, one line, only when true:** if the same card of his did the same thing 3 times this round, the Why says it
   ("3rd Uppercut he has missed this round"). This is the only thinking aid the Why needs.
10. **History = the strip, stacked.** One row per exchange: R1-7, the tug bar, the deciding tile, the Why; expand for the beats.
    Never a beat line twice. Call it LOG.
11. **Words:** one name per idea - FEINT USED (both homes), NOT THROWN (not "STOPPED", "never thrown"), DID NOT BITE (not "Held",
    "Stays put" - a non-answer tile is not shown at all). No "ROCK", no "PLAY-BY-PLAY", no beat number boxes "[3]".
12. **No effect on the fighters:** remove the red speed streaks the web draws across his head on a blocked verdict.
13. **No dead air:** between beats the duel lane keeps the last two cards dimmed until the next pair slides in (no empty striped
    slots); an empty answer slot shows a card back with "?" while he picks.
14. **945 high:** render the .exe at a real 1680x945 window and check the DOWN chip covers neither STAMINA nor the body figure
    (put DOWN in the head ring itself, which turns red).

## 6. Drawn 10/10

[critic_10.png](critic_10.png): the verdict moment of exe1080_verdict redrawn - one verdict card in the duel lane (headline,
tug bar 6 : 7, ten-word Why, the next-action button), the live round count 3 : 2 in the score boxes (the judge counts by punch weight: Jab 1 + Body Jab 1 + crit 1 = 3 for you, Cross 2 for him - he did more DAMAGE but you are AHEAD on points, the one fact the old screen hides), the -7 chip landed on
Silk's head ring, his answers as counted card icons, the strip with two-line tiles, blue/red outcome colours, DECIDED IT as a
ribbon on tile 3, the never-thrown Cross greyed and dashed. Nothing near the fighters.

## 7. Checked against earlier rounds (prior_research + NARRATE1-7 / RESOLVE1-3, read AFTER the scores)

`python ops/Tools/prior_research.py beat screen headline play-by-play` points to research/topics/ui_screens.md and J52 (on screen
only what the player acts on now, the rest to hover) - my items 3, 7 and the "USELESS" list follow that line. Against the rounds:
- **Item 1 (one verdict card) CHANGES a built item.** RESOLVE3 item 0 built "IRON DID MORE DAMAGE: 5 TO YOUR 3" in both homes.
  I keep its numbers (as the tug bar) but make line 1 the deciding event, and I add the removal of the rope captions / top-right
  box, which no round has done. New.
- **Item 2 (live round count): new.** No earlier round shows the judge's count during the round.
- **Item 3 (stamps on top): partly a repeat.** RESOLVE2C asked for the strike; RESOLVE3 item 4 built it, and its fit test checks
  cuts, not layering: the web stills of this round still put the stamp under the answer card. A defect in a built item.
- **Item 4 (colour = whose good news): new.**
- **Item 5 (number flies to the figure): repeat, built.** RESOLVE2C #4, RESOLVE3 item 5. The web does it; on exe1080_landed /
  exe945_landed the -3 is caught mid-flight in the middle - check the .exe lands it at the figure.
- **Item 6 (tile two lines, DECIDED IT as a ribbon): partly a repeat.** RESOLVE3 items 3 and 9 built the gold frame and the fit;
  exe1080_verdict still shows the DECIDED IT stamp flying across two tiles, and web945_landed tiles still wrap three lines.
- **Item 7 (his answers as counts): new.**
- **Item 8 (next action on the verdict): new** (the .exe has PICK YOUR PUNCHES beside the strip; I move it onto the verdict and
  cut the "YOUR CRITICAL HIT / NOW both above the hurt line" box).
- **Item 9 (pattern call-out): new.**
- **Item 10 (History without repeats): partly a repeat.** RESOLVE2C #3 fixed one-word-per-row; the triple repeat of the line is new.
- **Item 11 (one word per idea): partly a repeat.** RESOLVE3 item 7 says "NOT THROWN" replaced STOPPED, but exe945_verdict in this
  round's own stills still reads "STOPPED" - either the still predates the change or the .exe path missed it. Worth one check.
  The beat-number tag "[3]" was ASKED FOR by RESOLVE2C #2 and built in RESOLVE3 item 2; I recommend removing it (it reads as a
  card cost to a first-time player). That reverses an earlier critic: the owner decides.
- **Item 12 (no streaks on the fighter): new.**
- **Item 13 (no dead air): repeat, built** (RESOLVE2C #1, RESOLVE3 item 1, empty_lane=0). My run agrees (empty_lane=0); the empty
  striped slots on the film sheet are the gaps between exchanges, which the driver does not count. The "?" card back is new.
- **Item 14 (945 check of the DOWN chip): new** (RESOLVE3 item 10 put DOWN on the body figure; at 945 it covers the figure, at 1080
  it covers STAMINA).
