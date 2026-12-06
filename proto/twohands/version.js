/* PUNCHER'S CHANCE (the game's name; "Ring Switches" was a working name, retired S565) - WHICH VERSION IS RUNNING, AND WHAT CHANGED (S565, the owner: "maybe add a changelog with every fix
   showing which version we running"). One file, loaded by every page and by changelog.html.
   THE RULE: every change a player can see or feel on a page gets ONE line here, newest first, in plain words, and a new
   number: 0.<session>.<n> (n counts up inside the session). The top entry is the version the page shows beside the
   sound button. A measure that changed nothing on a page is not an entry. */
window.RS_CHANGES = [
  { v: '0.604.4', date: '2026-12-06', items: ['The waiting men, round 4: at long and middle range they now hop on the balls of their feet, take a side step out and back, and feint in and out with their feet (the shoulder twitches, both hands dip) while you pick. The take is 20 seconds long, so it repeats half as often.'] },
  { v: '0.604.3', date: '2026-12-06', items: ['THE LEAD CHANGES HANDS MORE (LOCK2, the cup\'s "the lead is too sticky"): the leader keeps it only when more of his punches land than are stopped; if his heaviest punch is stopped he loses it even when a light one landed; his own crit no longer keeps it by itself (a knockdown still does); and nobody leads more than 3 exchanges in a row without a knockdown. A punch you roll under now reads ROLLED in the log (it said SLIPPED). The Block and Slip cards say when you are tired: your hands drop and the % is lower.'] },
  { v: '0.604.2', date: '2026-12-06', items: ['The ? strip test page is a classic board now: his four slots on top, yours below, in the panel left of the ring. On his turn his row is the ? strip (a ? opens to ATTACK / STEP, then the punch, as you read him) and your row shows where your one answer meets each punch (a ? stays a ? there too); on your turn your row is your combination and his row holds his hidden answer.', 'The tile of the punch that won the exchange says WON IT FOR YOU / WON IT FOR IRON (was DECIDED IT).'] },
  { v: '0.604.1', date: '2026-12-06', items: ['The Feint card works from the first click: click Feint, then the punch he should see - it goes in any slot but the last, and a real punch follows it (THROW says so until one does). It no longer waits for two punches.', 'A punch that was NOT THROWN says why on its tile (his Left Body Hook went first, the slip ended it, tied up), its picture greyed; and the verdict says which of your punches never came (It landed first, so your Left Hook and Check Hook never came).'] },
  { v: '0.603.4', date: '2026-12-06', items: ['The waiting men on the fight page: at long and middle range they now step in and out, breathe, nod and dip their heads while you pick (the round-3 waiting take you approved), each man on his own clock, instead of the small bounce. Close range keeps the bounce.'] },
  { v: '0.603.3', date: '2026-12-06', items: ['A TEST PAGE for the click-the-men fight on a real ring (ringclick.html): click his head or body to add the punch most likely to land (a second click adds the one that follows best; click a slot to change it, every option with its % and damage), the floor to step (side steps too, the numbers change as you hover), yourself to guard; on his lead click your head (guard high), body (guard low), the floor behind you (step back) or him (trade), or Slip / Roll / Clinch. The hand sits behind the HAND icon; a ring map and a top-down camera show where you stand. A full bout against the house bot to the result screen. The live fight is unchanged.'] },
  { v: '0.603.2', date: '2026-12-06', items: ['A TEST PAGE to play the ? strip (fight4_q.html, a button on the board): when he leads, his turn shows as four slots that open only as far as you have seen him - first ?, then the kind (ATTACK / STEP), then the line (HEAD PUNCH, STEP IN), then the punch by name. The answer cards stop naming a punch you cannot see. Three ways to read him on the page: exact (your idea: the same turn seen once shows the kinds, twice shows everything), opener, habit. The live fight is unchanged.'] },
  { v: '0.603.1', date: '2026-12-06', items: ['Every page and the .exe show their version: beside the sound button or as a small tag bottom right (click it for this list); the .exe shows it in the bottom-right corner of every screen with its build time. The .exe title now reads PUNCHER’S CHANCE with the card fight first (NEW FIGHT, FREE PLAY, DECKS, WATCH, REPLAY); the old gym career is shelved below it, dimmed.'] },
  { v: '0.602.2', date: '2026-12-06', items: ['The two boxes beside R1 show the judge\'s running count of the round as the punches land (a jab 1, a body jab 1, a cross 2, a crit one more - the number moves and a "+1" rises), and at the bell they become the judges\' card for that round; a small line under the round says which of the two you are reading. HIS ANSWERS are counts now, one small card painting a kind, the one he uses most ringed in gold - hover the line for the share. The damage number lands on the hit man\'s head or body ring and stays there a moment. Same in the .exe.'] },
  { v: '0.602.1', date: '2026-12-06', items: ['The fight page\'s hand gets a row of small toggle filters above it on the big hands (All, Head, Body, Kicks, Knees, Moves): each button shows how many cards it holds, several can be on at once and All clears them, the choice is kept for the rest of the bout, and the keys 1 to 6 toggle them. A card the filter hides is gone from the hand rather than greyed, and a card already in your combination stays where it is.'] },
  { v: '0.601.2', date: '2026-12-05', items: ['After each exchange ONE verdict card says what happened, under the ring at the bottom right: the punch that decided it in the winner\'s colour (IRON\'S CROSS GOT THROUGH / YOUR JAB GOT THROUGH / NOTHING LANDED / EVEN), a bar with both men\'s damage (YOU 6 ... 7 IRON), a why of a few words, and one pulsing button (YOUR LEAD - PICK PUNCHES / IRON LEADS - READY). The commentary box at the top right and the caption by the ropes are gone at that moment, and nothing else repeats it. The meeting cards play under the fighters\' boots, one word per result everywhere (LANDED, BLOCKED, SLIPPED, MISSED, FEINT USED, DOWN, NOT THROWN) in the colour of whose good news it is, his cards show a "?" until they turn, DOWN shows inside the head ring, the ring no longer shakes and there are no streaks over the fighters, and DECIDED IT is a gold ribbon on its tile.'] },
  { v: '0.601.1', date: '2026-12-05', items: ['The fighters stand on the canvas: a soft dark shadow under every boot, right where the sole meets the floor (a boot that lifts leaves its shadow where it stood, smaller), and a faint wider one under each man between his feet. Nothing of the screen lies over the boots any more: the hint and the card legend sit in the right corner above the hand, and the hand and the exchange lane start just below the boots (the cards a little smaller). In the .exe the boot shadows now sit under the boots too (they had drifted off after the pictures were re-made), with the same shadow under each man, and the hand below the boots.'] },
  { v: '0.600.12', date: '2026-12-05', items: ['Kickboxing, one combination rule: A kick ends the combination - no punch after a kick (the Low Kick and the Teep no longer open one), and it is refused when you click, with that one sentence in red on the card and over the slots; THROW names the reason when a combination cannot go. The Trade card and its buttons show one number: the chance your punch lands after his guard. A corner pick that gives +0 is not offered. The cards keep their places while you build (a step no longer reshuffles them), the range tabs show where you throw from after a queued step, the debug line about his kicks is gone, and card and slot words are no longer cut.'] },
  { v: '0.600.11', date: '2026-12-05', items: ['The exchange headline says it plainly: IRON DID MORE DAMAGE: 5 TO YOUR 3 (EVEN: 5 DAMAGE EACH). Both cards and the stamp of every beat stay in the lane until the next beat (a blocked, slipped or missed punch too), the Why is one sentence with the deciding beat\'s number in yellow, and no word on the beat line, the strip or HISTORY is cut. The punch card now strikes the answer card (slips under, blocks, trades), the damage number lands on the body figure and lights it, a knockdown shows DOWN there, a feint is said once, an unthrown punch says NOT THROWN - broken at beat N. Same in the .exe (SPEED beside the lead bar, DECIDED IT on the strip tile).'] },
  { v: '0.600.10', date: '2026-12-05', items: ['The clinch: your second hold of a round works less often (60 in 100), and stepping in to hold against an Uppercut or a Left Body Hook mostly fails (25 lower) - the Clinch card shows the lower number. The house fighter now keeps some breath back, so it is half as often out of gas at the end of a round. Same in the .exe.'] },
  { v: '0.600.9', date: '2026-12-05', items: ['Every card says where in one picture language: the defence cards (Block, Block low, Guard, Slip, Roll, Clinch) light the part they cover in BLUE on a slightly dimmed holo, as the punch cards light where they land in red; the small two-row card faces of a big hand keep the holo too (red where it lands). Same in the .exe.'] },
  { v: '0.600.8', date: '2026-12-05', items: ['The man who gets hit no longer turns his back and crosses his legs: the hit pictures from the night of 5 Dec are out, the ones from 4 Dec are back (he rocks with the punch and comes back to his guard). A crit and a heavy shot use the same hit picture as a light one again, until better ones are made.'] },
  { v: '0.600.7', date: '2026-12-05', items: ['Each beat now meets in a lane below the boots, never on the men: the thrower card lunges in, the answer card cracks when it fails or holds as a shield; one narrator line with BEAT 1 OF 3; the Why names the beat that decided it, marked DECIDED IT in the strip; HISTORY shows every beat with its two small cards; SPEED is kept, else 2x after round 1.'] },
  { v: '0.600.6', date: '2026-12-05', items: [
    'The lead ribbon under the round number: its hover now says what the lead DOES (you attack, he can only answer), how you keep it (land one clean punch), how you lose it and how you take it from him. Same in the .exe.',
  ] },
  { v: '0.597.37', date: '2026-12-04', items: [
    'The overhand looks like an overhand now (round 2): the glove goes up and back over his own head, then comes over and DOWN onto the top of the other man\'s head, his head dipping forward under it. Both corners, every range, landed, blocked and missed. Same in the .exe.',
  ] },
  { v: '0.597.36', date: '2026-12-04', items: [
    'Kickboxing round 2: when he kicks you see its HEIGHT (KICK - LOW or KICK - HIGH) and the average odds, never which kick; Block low checks LOW, Block high or a Roll answers HIGH; the answer panel shows his kicks from this range by height. A LEGS ring on both fighter badges (HURT, or 1 MORE when one more low kick hurts them); hurt legs make heavy punches weaker. Every kick card has one line on its face (the Low Kick shows his legs going down), the Knee is a kick now (Close only, extra crit on the ropes or from the hold), a Teep that pushes him keeps your lead, a failed Step in walks into the kick. Same in the .exe.',
  ] },
  { v: '0.597.35', date: '2026-12-04', items: [
    'Each beat of an exchange now plays out card against card: the punch card comes in from the side of the man who threw it, the answer card turns over as it meets it, the result is stamped on them (LANDED, CRIT, BLOCKED, SLIPPED, ROLLED, MISSED, TRADE) and the damage number flies to the hit man. The cards then shrink into a small row of chips.',
    'The narrator says each beat as it happens, where the booth sits: IRON HITS YOU WITH THE JAB FOR 5, with the number biggest. Three lines at most; the older ones step up and fade. The old list of punches under the result is gone. At the end of the exchange the booth shows one headline and one Why line.',
    'The headline reads as damage: IRON WINS IT - 16 TO 6 DAMAGE. The beats always add up to it, and a Why line never repeats word for word inside a round.',
    'SPEED 1x / 2x button beside COMMENTARY; Space skips to the end of the exchange. HISTORY (H) keeps every beat line.',
  ] },
  { v: '0.597.34', date: '2026-12-04', items: [
    'Fight page: the two fighter badges at the top show our muscle holo again (the real body picture) instead of the drawn tube figure; the part he is hurt in lights red, a fresh hit flashes it white, the HEAD and BODY numbers stay in the rings beside him. Same in the .exe: the flat head disc and torso block are gone, our holo figure is back.',
  ] },
  { v: '0.597.33', date: '2026-12-04', items: [
    'The commentary booth has ONE home now, top right under his picks: the result headline and a Why line, always there. Hover it for the whole play-by-play (the big punch, every punch, NEXT, the tag); H or the HISTORY button for every exchange. It never jumps sides and hides while CRIT! shows.',
    'CRIT! has its own spot on the left edge. The ringside call keeps the words (IRON HITS YOU WITH THE CROSS) but the NUMBER is the biggest thing in it; his call stands under the booth on the right.',
    'The lead change is a solid flat punch shape in the leader colour, behind the men; the coloured outline round the leader is gone, a flat ring under his boots marks him. Narrator says LEADS: NEXT: IRON LEADS.',
    'One-row hand: every card the same size, a small HEAD / BODY tag on each, no second row. Tiles show the result word big. The verdict names the man: IRON MADE YOU MISS AND COUNTERED.',
    'No glow left: flat top-bar figures, a hard red frame when hurt (no haze), no crit burst near the men, the warning band at the foot of the ring instead of across it.',
  ] },
  { v: '0.597.32', date: '2026-12-04', items: [
    'Card game rules test page (fight4_match.html?v=B2, MATCH32): after each of your punches you choose GO ON or STAND - every card shows its bust chance (BUST 42% - blocked 27), STAND at 20 to 24 keeps the lead and adds 12% to your next opener.',
  ] },
  { v: '0.597.31', date: '2026-12-04', items: [
    'Cards: the small figure in the corner of every card is our muscle holo again (the real body picture), not the drawn tube figure. The part a punch hits lights red on it (chin, side of the head, top of the head, body, ribs, legs), a hook or uppercut still shows its short arrow, a block lights what it covers white, steps light the legs green. Same in the .exe.',
  ] },
  { v: '0.597.30', date: '2026-12-04', items: [
    'Kickboxing: the Body Kick hits a little harder and more often (damage 7, hit 74%, was 6 / 70%) - the bots and you now find it worth a card; the DECKS page shows the kickboxing fight\'s own numbers.',
  ] },
  { v: '0.597.29', date: '2026-12-04', items: [
    'Decks page: the boxing fan shows the real card pictures; fan cards are picture only with the green stamina dot; the hover box opens below the deck, off the fighters, and says stamina.',
    'Deck pictures redone: the BJJ triangle, arm lock and pull guard staged on our own rig and painted with belts; the MMA ground cards show the punch landing; feet read as feet; one strike mark everywhere (three short white lines).',
  ] },
  { v: '0.597.28', date: '2026-12-04', items: [
    'Commentary: the WHY now comes from the rules themselves - the defence that beat the punch, the counter after a miss, the feint, the range, a tired man (by name and stamina), a hurt, the crit odds - not a guess from the log.',
    'The booth headline says who won the exchange and by how much ("IRON WINS IT 16-6", "EVEN TRADE 7-7"), the big punch under it; NEXT reads "NEXT: IRON ATTACKS - Iron made you miss, so the lead is his"; the punches never thrown share one line; at most 5 lines.',
    'Bigger booth text everywhere: headline 40, every line 28, notes 22 in light grey; when space runs short it drops a line, never shrinks. The booth stays on the left; its edge colour shows who acts; his picks and the big words stay on the right.',
    'HISTORY button on the booth (or the H key): every exchange so far, newest first, with its WHY, the damage both ways and the round story at each bell. ESC closes it.',
    'A crit or a new hurt says why before you pick the hurt choice. The round story is one pattern, one turning point, one plan. The scoreboard changes at the bell only; the last round\'s cards never come back in the next round; a tooltip never lies on the booth.',
  ] },
  { v: '0.597.27', date: '2026-12-04', items: [
    'The lead changing hands is now a punch thrown: a short sharp trail in the leader\'s colour at shoulder height, from behind his back toward the other man, gone in a third of a second - then a thin rim of his colour on his back while he leads. The streak on the floor is gone.',
    'One word for whose turn: YOUR LEAD / IRON LEADS (NEXT: IRON LEADS after an exchange). No more HIS LEAD or ATTACKS.',
    'No glow left on the fight page: the hit is crisp lines and a shake; the titles, buttons, plate edges, picked card and damage chip lost their soft halos (hard dark edges instead).',
    'Nothing past the bottom of the screen: the THROW button and the corner page text fit at 1920 x 945 and 1080.',
  ] },
  { v: '0.597.26', date: '2026-12-04', items: [
    'Decks page: the fan of three cards is smaller (about a fifth of the picture) and sits in the corner each painting leaves empty, so it covers no fighter. Same in the .exe.',
    'Deck pictures: every star burst is gone - a hit now shows 3 short strike lines past the contact, like the karate panel. Kicks, hooks, knees and low kicks show the hit man reacting.',
    'Deck pictures: whole men - two gloves each, the kicker has his head, feet and shins on the armbars, one skin tone on the wrestler, full gi trousers in BJJ, a real Thai plum.',
    'MMA deck: the teep and the four ground strikes (ground punch, punch from below, body shot, hold and hit) now have pictures; kickboxing has its teep picture too.',
  ] },
  { v: '0.597.25', date: '2026-12-04', items: [
    'Decks page: each deck\'s picture now shows its move in the open upper-left; the fan of three cards is smaller, in the lower-right corner, never over the move (your marks on Q-S294-379). Same in the .exe (TITLE > DECKS).',
    'Deck pictures: the critic\'s 11 wrong moves redrawn from our own poses - a real triangle and armbar (BJJ and MMA), the knee on the face, a real uppercut, the elbow without the stray red glove, open-finger MMA gloves on the cross, the Thai clinch in a Thai ring, the karate kick with one kicking leg.',
    'No glow on any deck picture or deck card: the soft burst where a hit lands is now a few short sharp strike lines; no glow behind the page or a picked card.',
  ] },
  { v: '0.597.24', date: '2026-12-04', items: [
    'Sharper fighters: most fight pictures (men and women) are now drawn from 1024 px renders instead of 480, so outlines, faces and gloves stay crisp at the big ring size. Same poses, same places on the canvas.',
  ] },
  { v: '0.597.23', date: '2026-12-04', items: [
    'Cards v4 (your marks on cards v2 / v3): OUR HOLO, small, in a plain dark seat at the bottom right of each card - the part a punch hits lit red, a hook\'s arc from its side, the uppercut\'s rising stroke; speed is three short notches on the seat\'s rim. No gold medallion, no plate across the painting.',
    'No glow anywhere on a card: the soft glow on the painting is gone - where the punch lands now has 4 short sharp white strike lines; the picked card is a plain gold frame. Click a card: it flashes and shakes once.',
    'Colours: the stamina coin is GREEN, damage RED, crit GOLD, each number labelled (DMG 7  x 12 / CRIT 27%). "Costs" is gone from the cards and slots ("1 stamina", "free").',
    'One short line per card (18 letters at most, the hover keeps the sentence); a card in your combination shows a blue slot coin beside the cost and dims - nothing across the picture. Block high / low and Slip / Roll are two full halves of their own row.',
    'The hand for big decks: MMA\'s grappling cards get their own CLINCH and GROUND columns; a fanned column no longer pushes its first lower card out to the left.',
  ] },
  { v: '0.597.22', date: '2026-12-04', items: [
    'The hit words at the ring edge now read like a ringside call: YOU HIT HIM WITH / THE LEFT HOOK / FOR 12 TO THE HEAD (a crit: YOU ROCK HIM WITH; Iron: IRON HITS YOU WITH). The same words in the game.'
  ] },
  { v: '0.597.21', date: '2026-12-04', items: [
    'Cards by AREA: click HIS figure (top right: head, torso or legs) and only the cards for that area stay (his head = punches and kicks to the head); click again or ALL for every card. A throw resets it.',
    'Your defence by area: on his attack, click YOUR figure (top left) - your head shows Block high, Slip / Roll, Step back, Clinch; your torso Block low; your legs Block low (it checks a low kick) and Step back; the matching Block button is marked. Nothing is picked for you.',
  ] },
  { v: '0.597.20', date: '2026-12-04', items: [
    'Your idea, the hand by TARGET: the cards sit in HEAD / BODY / LEGS columns (where they land), every card still showing its HIT %, damage and crit, one click a punch. Click his HEAD or BODY ring in his corner panel (top right) to light that column. A big deck (kickboxing) shows compact cards, two rows a column; boxing keeps full cards. The kind tabs from 0.597.18 are gone.',
  ] },
  { v: '0.597.19', date: '2026-12-04', items: [
    'The short line on a card fits now: "kick ends it", "one kick only", "+ head crit +10 after" (the hover panel keeps the full sentence).',
  ] },
  { v: '0.597.18', date: '2026-12-04', items: [
    'THE HAND FOR BIG DECKS: cards keep a size you can read (full names) and are never squeezed. A deck with kicks gets TABS over the hand (PUNCHES / KICKS, later KNEES, CLINCH, TAKEDOWNS, GROUND for MMA) - click one or press 1-6; picks from several tabs go into the same throw. Cards that do not reach from where you stand fold into one OUT OF RANGE chip (hover lists them). Feint and Guard stay at the right. Too many in one tab: the cards fan and the one under the mouse lifts.',
  ] },
  { v: '0.597.17', date: '2026-12-04', items: [
    'The exchange tiles under the ring: the picture of both men now fills the whole tile, and the words (the move, LANDS / SLIPPED, the damage) lie over its lower part on a see-through fade - before, a thin band showed only gloves.',
  ] },
  { v: '0.597.16', date: '2026-12-04', items: [
    'A card you cannot use now says why in RED at the top of its hover panel: "CANNOT USE IT: does not reach from Mid - it needs Close", or "needs 2 stamina, you have 1", or the cooldown.',
  ] },
  { v: '0.597.15', date: '2026-12-04', items: [
    'KICKBOXING is playable (THE DECKS > KICKBOXING > PLAY, or fight4.html?deck=kickboxing): the same fight with five kick cards in your hand - Low Kick (to the legs), Body Kick, Head Kick, Teep (pushes him back from Mid) and Knee. A kick ends your combination (a Low Kick or Teep may open one); one kick a combination.',
    'Defending kicks: he sees only KICK, not which one. Block low CHECKS a low kick and his own leg pays 3; Block high covers the head kick, a Roll ducks it; STEP IN jams a kick (no damage, you may counter). Each man has a LEGS bar: hurt legs = weaker kicks, slower steps, one move a lead; at 0 he cannot stand. The corner\'s legs pick gives legs back too.',
    'Low Kick and Teep play their ring pictures; Body Kick, Head Kick and Knee show their card painting large in the ring until their pictures are made. The boxing deck is unchanged.',
  ] },
  { v: '0.597.14', date: '2026-12-04', items: [
    'decks.html: every deck now shows its own sport - wrestlers in singlets and wrestling shoes on a round mat (no gloves), BJJ in gis on tatami, MMA in open-finger gloves in a cage, kickboxing and muay thai barefoot in the ring, karate with bare fists on tatami. New paintings for all six decks and 39 card pictures; the kickboxing, muay thai and MMA decks no longer borrow the boxer\'s punch pictures.',
  ] },
  { v: '0.597.13', date: '2026-12-04', items: [
    'fight4.html (HUDC4, your mark 06 "a punch thrown to the direction"): the lead change is no longer a glove flying over the ropes - a short smear in the leader\'s colour shoots low along the canvas, under the men\'s knees, from his side toward the other man, and is gone in half a second. Nothing over the ropes, nothing on a man.'] },
  { v: '0.597.12', date: '2026-12-04', items: [
    'fight4.html cards (CARDFACE4, your note "card frame needs optimizing" + the critic\'s list): one thin frame in the punch\'s power colour with the painting edge to edge; the cost coin inside the corner; HIT / STOPS a big plain number on a soft dark corner (no box); the punch glows IN the painting where it lands; the target figure sits in a gold medallion at the right edge, below the fighters; hooks show an arc from their side, the uppercut an up arrow, each defence its own shape (bar, low bar, shield, ghost head, U, arms); speed is 3 cream streaks over the name (gold is only cost now); the numbers are icons + numbers (hover for the word); a one-line legend over the hand for your first three fights.'] },
  { v: '0.597.11', date: '2026-12-04', items: [
    'decks.html (new): the DECKS page - one panel a discipline (boxing, kickboxing, muay thai, wrestling, BJJ, MMA, karate) with its own painting of our two men, a fan of three of its real cards, the number of cards and whether you can play it. PLAY on boxing opens the fight; the others say IN TESTING (rules built, not on the fight screen yet) and karate COMING SOON. Click a fan to see every card of that deck.',
    'New card paintings for the kicks, knees, elbow and grappling cards the decks show (Low Kick, Body Kick, Head Kick, Knee, Knee to the Head, Elbow, Takedown, Tie Up, Body Lock, Pull Guard, Triangle, Arm Lock).',
  ] },
  { v: '0.597.10', date: '2026-12-03', items: [
    'fight4.html commentator, sofa sizes: the headline is 40 px, the punch list and the WHY 30 px, LAST 24 px, nothing under 22; the booth is 640 px wide and sits 32 px off the screen edge; IRON\'S PICKS has a dark panel; the round story is 30 px.',
    'fight4.html commentator: one punch a line, each with its man\'s chip; the defence comes first ("IRON defends: TRADE"); a punch that never came gets a grey line ("Cross: not thrown (combo cut)"); words like Trade, Press, Counter and Crit are explained once a fight in grey.',
    'fight4.html commentator: the headline ends on the biggest punch with its number ("YOUR LEFT HOOK lands flush! -12") and the WHY talks about that same punch, cause first; the % moved to a grey line under it, and when Iron keeps picking one defence it says so and what beats it.',
    'fight4.html commentator: NEXT says the lead rule ("NEXT: IRON ATTACKS - a crit takes the lead") with the deciding punch in grey under it.',
    'fight4.html: the booth stays 24 px above the card tray and the strip (it steps its sizes down before anything is cut); the round story stays until you click on (no round-2 lines over the corner screen); the corner screen\'s summary is 24 px with the round\'s one takeaway in gold; the CRIT! slab keeps 48 px off the edges; the strip\'s result word is 26 px and the dice roll moved to the tile\'s hover.',
  ] },
  { v: '0.597.8', date: '2026-12-03', items: [
    'fight4.html commentator: the punch list now shows every defence each man picked (Slip, Roll, Block high, Clinch, Trade, Guard up, a failed tie-up, a step back), so the WHY never names a defence you cannot see; the headline has one subject ("YOUR CHECK HOOK STOPS IRON\'S COMBINATION", never "IRON WINS IT 16-6 - ..."); under the list: "Damage: you took 16 - Iron took 6".',
    'fight4.html commentator: NEXT says the punch that decided it ("Iron\'s Left Hook crit", "you slipped Iron\'s Jab and countered", "only your Check Hook landed") and on the last exchange of a round it says NEXT: THE BELL.',
    'fight4.html commentator: the moment a new exchange starts the booth clears to one LAST line and who attacks (no lag), and the round story leaves when the next round starts; when the booth changes sides it slides in from its own edge in 0.15 s and its edge is the colour of the man who acts; every booth line is 24 px or bigger (his picks too).',
  ] },
  { v: '0.597.7', date: '2026-12-03', items: [
    'fight4.html: the fighters never stand frozen any more - between punches and while you pick (a counter, your answer, your lead) both men bob in their guard; before, the ring held one still picture up to 7 s.',
    'fight4.html: "Iron attacks" is said once, by the commentator\'s NEXT line. The ribbon under the round is now only a colour and a glove pointing at the man who gets hit (hover it for the words), the big button says ATTACK or DEFEND, and the lead change is a glove in the leader\'s colour thrown over both heads along the top rope - no words on the ring.',
    'fight4.html strip: every tile shows BOTH men at the moment the punch lands (the ring\'s own picture), the thrower\'s line in his colour and the other man\'s answer under it with his name; bigger text (16 px and up), the roll line shortened so it is not cut.',
    'fight4.html: the badges show a full holo body (~130 px) with the HEAD and BODY rings beside it, nothing written on the body; the hurt part lights red. Effect words (YOU ARE HURT, FEINT!, ...) sit at the ring edge, never over the men.'
  ] },
  { v: '0.597.6', date: '2026-12-03', items: [
    'fight4.html cards: the small figure is redrawn to sit in the painting - a dark ink silhouette with a thin gold rim like the card border, small, in the bottom-right corner of the picture above the name (no cyan outline, no glowing plate). Only the part a punch hits glows, in its power colour (yellow light, orange medium, red heavy); a defence lights what it covers in blue. The FAST / MID / SLOW word is gone (MID was confusing beside the CLOSE / MID / LONG ranges): a punch shows its speed as 1-3 gold chevrons beside the figure (3 = fast), hover them for the word.'
  ] },
  { v: '0.597.5', date: '2026-12-03', items: [
    'fight4.html cards: the "SPEED 3 - HEAD" line is gone - a small holo body on every card lights where the punch lands (head, chin, the side of the head, the body, the ribs) and its power is the colour (yellow light, orange medium, red heavy), with FAST / MID / SLOW beside it. Guard, Block high / low, Slip, Roll, Clinch light what they cover in blue, the steps light the legs in green, the Feint shows what he looks at, dashed. Card names and the big numbers are in a game font (Bebas Neue, slanted); small labels stay upright. Hover still gives every number.'
  ] },
  { v: '0.596.turnap3', date: '2026-12-03', items: [
    'turnap.html (your playtest review): what you keep at END TURN is now at most 5 (never more than 2 turns of AP). The help says it right: defending costs STAMINA. Every card shows its live hit and crit (hover it for every number behind it), a tired or empty man says so in words on his panel, the answers are split into Defend and Hit back, Step in is an answer at Long, a running scorecard shows what the judges would give if the bell went now, close rounds (3 points or less) go to the man who landed while stepping in, 10-8 also for a 10-point round or a man caught empty 3 turns, no free breath for doing nothing, the log is grouped by turn with crits and reads marked, ?seed= replays a bout. Fixed: "AP tyour turn", "his turn" in your panel, a head below 0 after a KO.'
  ] },
  { v: '0.597.4', date: '2026-12-03', items: [
    'fight4.html narrator, round 3: the dark strip under the play-by-play now tells the WHOLE exchange in order, as the strip below shows it - every punch, a feint (bit / no bite), a step (Step back to Long), a tie-up, and the punches that never came (Body Cross STOPPED, Left Hook NOT THROWN), with YOU / IRON chips where the owner changes. The NEXT line says why in a few words ("Next: Iron attacks - every punch of yours was stopped", "Next: you attack - you made Iron miss and countered"); the big lead banner no longer repeats it. The big words say whose they are: YOUR CRIT! / IRON CRIT! (in the owner\'s colour), YOUR FEINT! / IRON\'S FEINT!, IRON IS DOWN! / YOU ARE DOWN!. The numbers stay beside a reason ("Iron picked the right answer - a roll stops the Check Hook 54% of the time, not this time"); a step back that made his punches fall short gets the credit. The last exchange of a round holds 4 s before the round story comes. IRON\'S PICKS moves to the edge away from the booth. The FEINT! word slides in once from its own side (no doubled, clipped copies). The booth keeps the last result (or the round story) on screen while you pick your next move, and the bell holds the round story 4.5 s; a guard break now reads "Uppercut blocked, GUARD BROKEN" with its own WHY.'
  ] },
  { v: '0.597.3', date: '2026-12-03', items: [
    'fight4.html narrator, after two critic rounds: the booth holds the attacker\'s side for the whole exchange (the HITS / CRIT! words and the big banners take the other edge), never fades at the result, is wider with bigger text (headline 36, WHY 30, chain 26), lists every punch on a dark strip with YOU / IRON owner chips and a TOTAL line, says LAST: <the last exchange> while the next one starts, puts the result first on a lost exchange (IRON WINS IT 16-6 - your Check Hook stopped his combination), and shows hurt / tired warnings as their own red / amber row. The WHY names the answer that did not fit before the dice ("Iron blocked low - the Check Hook went upstairs"), and the round story starts with the exchange that won the round.',
    'fight4.html, the narrator in your pick A (now the default; ?narr=c and ?narr=b still work): the yellow play-by-play slab and the WHY card sit on the side of the man who acts - left when you throw, right when Iron does - and his HITS / CRIT! words move to the other edge so they never meet. The man who threw is named first in his colour, you are YOU / YOUR (never Silk), the slab lists the whole exchange in order (Body Hook -7 > Cross -9 > Uppercut -26 CRIT, both men), every exchange gets exactly one WHY from the roll itself (the crit part that won it, the slip or block %, the range, the answer that did not fit), and "Iron leads now" became "Next: Iron attacks" (the banner and the ribbon too). At the bell: a round story - the score once (IRON 10-9), the two turning points with their exchange numbers, one thing to try - held at least 4 s and still there while round 2 starts. At the bell and on a points result both men go back to guard (no frozen hit pose). The strip keeps a landed trade punch on its own tile (the stopped punch gets a new one) and the end-of-round tile says the score once. 10 spoken lines re-made so the thrower comes first.'
  ] },
  { v: '0.597.2', date: '2026-12-03', items: [
    'Fight screen, look C, second pass after a critic read it against your mock: one big word at a time (a CRIT! slab clears the HIT counter and any other moment; it now slams in at chest height with a burst at the glove), the lead ribbon follows whoever is throwing, at most three chips on a badge (the rest in a +N chip), the -N on a badge stays until the next exchange, click order is a blue 1ST / 2ND tab (the yellow coin is only the cost), card notes no longer cut off, the bout picker is a small BOUT tab at the top (hover for it), and the result is a full-width slab in the winner\'s colour.'
  ] },
  { v: '0.597.2', date: '2026-12-03', items: [
    'fight4.html: a NARRATOR. A play-by-play line says what just happened (big, as the picture plays: "Check Hook - flush!") and an analyst says WHY from the rules ("A slip beats straight punches only - the Left Hook is not one", "Iron picks slip again - 4 times now. Silk has read it"). A spoken two-man commentary says them (COMMENTARY ON / OFF at the top right); no line repeats inside a round. At each bell: who won the round and why; at the end: the story of the fight. The story rail on the right keeps one row per exchange (the cards played, a result icon, one line). Try the other two looks with fight4.html?narr=a (booth slabs, left) or ?narr=b (a TV bar over the strip).'
  ] },
  { v: '0.597.1', date: '2026-12-03', items: [
    'fight4.html in your pick C "bold arcade": the ring fills the whole screen and the men stand about half its height (they were a small window). Black slanted badges at the top with the holo fighter in each corner (head and body numbers on the body; the hurt part lights up red; a white chunk shows what the last punches took, with a red -N), stamina pips, guard, the tags as chips; the round in the middle hexagon with the judges\' cards either side and the lead ribbon under it.',
    'Your hand is FULL-ART cards (the look-B paintings of the game): the painting is the whole card, cost top left, HIT top right, DAMAGE / CRIT / CRIT DMG along the bottom, the frame coloured by kind (punch orange, trick purple, defence blue). Step in / Step back are now the green lines under your combination; the big yellow THROW button sits under them.',
    'While an exchange plays, the bottom shows one picture tile a beat (who, the card, what happened, the roll), and after it a big line with the reason and a big yellow YOUR LEAD / IRON LEADS button. A landed punch counts up at the edge of the man who threw it (2 HITS -19 HEAD), and a crit slams a CRIT! slab in from his edge with a shake. The effect words now sit at the screen edge of the man they are about, behind the men, never over them.'
  ] },
  { v: '0.596.turnap2', date: '2026-12-03', items: [
    'turnap.html: his hit-back after a read is harder to stop (-15 on your block or slip: you are still turning from your own punch), each card you add to a turn takes 5 off his block or slip, and his turn plays at 1.5x speed. The face-down card is there to try with turnap.html?fd=1 (not on by default: it made the out-fighter too strong).'
  ] },
  { v: '0.596.turnap1', date: '2026-12-03', items: [
    'turnap.html (new, a plain test page): your turn idea - play one card, see it land, then play another, END TURN (the points you keep are saved, up to 10) or GUARD UP. 5 points a turn. A slip of a cross or hook, or a block of a big punch, ends your turn and he hits back first.'
  ] },
  { v: '0.596.2', date: '2026-12-02', items: [
    'fight4.html: the first exchange of round 2 and 3 now gets its own row in "the last exchange" (the END OF ROUND line had taken its start, so it ran on in the old row).'
  ] },
  { v: '0.596.1', date: '2026-12-02', items: [
    'fight4.html: both men now start every round at MID (your call: "fighters should start at middle position not long"). Measured first on 4 seeds with both house bots: every style stays 45-55, no habit over 58. The old Long start is still there to try: fight4.html?tune=startD:3 .'
  ] },
  { v: '0.595.7', date: '2026-12-02', items: [
    'fight4.html: in the small combination slots the punch name is whole again (Overhand, not Overhand SP...): its speed moved to the line under it.'
  ] },
  { v: '0.595.6', date: '2026-12-02', items: [
    'fight4.html: an EMPTY RING now says why. When the pictures cannot load (the page server has stopped), the ring shows a red line saying so instead of two missing men; it clears by itself when the pictures come back.'
  ] },
  { v: '0.595.5', date: '2026-12-02', items: [
    'fight4.html: the three dots and the word LIGHT on every punch are gone. A punch now says SPEED 3, SPEED 2 or SPEED 1 (3 is the fastest: in a trade the faster punch goes first), on the hand cards, in your combination and in the beat-by-beat box.'
  ] },
  { v: '0.595.4', date: '2026-12-02', items: [
    'fight4.html: TRY IT - both men start every round at MID instead of Long: open fight4.html?tune=startD:2 . Not the default yet: the balance with it has to be measured first (it should suit the pressure fighter and cost the out-fighter a step).'
  ] },
  { v: '0.595.3', date: '2026-12-02', items: [
    'fight4.html: WHOLE ARMS AND GLOVES. In 175 more picture runs the part of a man that the other man stood in front of is now drawn from his own picture: the man tying up in a clinch was a torso in pieces and is one whole man, the push has both arms out to the gloves, a slipped cross keeps its glove, the low kicks and uppercuts keep their boots and legs.'
  ] },
  { v: '0.595.2', date: '2026-12-02', items: [
    'fight4.html: YOUR CORNER - the BODY pick was too strong: picking it every break won 56-57 bouts in 100 against the house corner. Its breath (+1 stamina an exchange) now lasts the first 6 exchanges of the next round, not all 10, and the other corner now weighs its three picks: the head when it is hurt, the legs when he is under half his tank, the body when the breath pays. Body, legs and head every break now win 53, 50 and 46.'
  ] },
  { v: '0.595.1', date: '2026-12-02', items: [
    'fight4.html: EVERY BIG MOMENT HAS ITS OWN LOOK (they were one banner in different colours). He is hurt: a sight closes on him. Guard broken: a shield flies apart. Critical: a comic impact star. You are hurt: the screen beats like a heart. He missed: wind streaks, no hit. Knockdown: the word drops and bounces on the floor. The lead changing hands: arrows run from the man who leads now. The referee: his card and tape, and a -1 when a point goes. A feint: the ghost of the punch that was never thrown.'
  ] },
  { v: '0.594.6', date: '2026-12-02', items: [
    'fight4.html: SLIPS, ROLLS AND BLOCKS UP CLOSE from the bought pack. At close range - where nearly every hook is rolled - the lay-back slip, the duck under a hook and both blocks now play as one scene: he straightens up, then makes the move, and the punch meets the glove or forearm, or goes past.'
    ,'fight4.html: YOUR CORNER - the BODY pick (rub the ribs) now also brings your breath back: +1 stamina every exchange of the next round. Legs, body and head are now three real choices (always-body won 42%, now 50%); it suits the pressure fighter most.'
  ] },
  { v: '0.594.5', date: '2026-12-02', items: [
    'fight4.html: FEINT READY / FEINT SPENT and HOLDS n / 3 on each man in the top bar, so you can read whether his feint is still coming and how close he is to the referee.',
    'fight4.html: the feinted card says FEINT - not thrown (it said thrown); after you block a feint the stay card says Keep blocking; the ringside box marks the last exchange LAST while the new one plays.'
  ] },
  { v: '0.594.4', date: '2026-12-02', items: [
    'fight4.html: A FEINT IS A GAMBLE NOW. If he blocks your feint he can counter with a light punch (YOU READ THE FEINT on his side). A hold at close range that swallows your feint gives the feint back.',
    'fight4.html: after the referee warns you for holding, your next hold works only 60% of the time.',
    'fight4.html: the beat box shows why a feint hurt: INTO IT when he slipped or rolled the wrong way into a punch, and the -15 on his slip after he bit.',
    'fight4.html: the roll from the bought pack: at long and middle range, a hook you roll under now plays as one scene - he bends under the punch.'
  ] },
  { v: '0.594.3', date: '2026-12-02', items: [
    'fight4.html: the big-moment titles (YOUR LEAD, FEINT!, CRITICAL ...) now land on the ring, not over the names and bars at the top.',
    'Balance: Silk is a little slower (speed 8 -> 7). After the feint and the new clinch went on, Silk beat Iron about two bouts in three; now the three styles win 46-55%.'
  ] },
  { v: '0.594.2', date: '2026-12-02', items: [
    'fight4.html: THE FIGHT SCREEN AS MOCK-UP v3 (owner: "Yes, build it"). The HUD on top: each man with his four bars and their numbers, his tags under them; in the middle ROUND n OF 3, the exchange pips, the cards and who leads. The range CLOSE / MID / LONG under the ring.',
    'fight4.html: PICTURE CARDS. Every punch, move, the Guard and the answers are cards with a painting on top, the cost gem, speed dots, kind and target, HIT / DAMAGE / CRIT / CRIT DMG in boxes and one effect line; the rules are in the tooltip. A card you cannot play is grey with its reason.',
    'fight4.html: YOUR COMBINATION top left as small picture cards with the THROW button under them; when he leads, his shown cards sit there and his hidden ones face down, turning over as he throws them.',
    'fight4.html: RINGSIDE: one short line from the announcer after each exchange (who led, the big moment). HIS PICKS SO FAR on the right as bars.',
    'fight4.html: THE BEAT BOX: the last exchange stays on screen while you choose, your row on top, his below, a column a beat, then AFTER (who leads next and why) and NOW (hurt, tired). The cooling-down pile shows only when cooldowns are switched on.'
  ] },
  { v: '0.594.1', date: '2026-12-02', items: [
    'fight4.html: THE FEINT IS IN (owner: "where is the feint card ?"). When you lead with two punches or more, the Feint card makes your first punch a show: he sees it, it is not thrown, it costs 1. If he slips or rolls it, his slip and roll are -15% against the rest. Once a round. He feints too.',
    'fight4.html: THE CLINCH IS A WAY TO SURVIVE (owner: "the guy who clinch should not have the lead"). Holding ends his combination and gives YOU 3 stamina and 4 head; he keeps the lead. The referee warns you at your 2nd hold of a round and takes a point at the 3rd.',
    'fight4.html: SPEED ON EVERY PUNCH (owner: "i still see no speed indicator"): three dots, light 3, medium 2, heavy 1. In a Trade the faster punch goes first and the Trade and the punch it raced share one beat, marked FIRST or SECOND.',
    'fight4.html: PUNCHES NOT THROWN ARE SHOWN (owner: "where are the rest of my punches ?"): greyed, STOPPED or NOT THROWN, with why.',
    'fight4.html: BIG MOMENTS ARE EFFECTS, NOT SENTENCES (owner: "deckbuilding games have a tone of effects"): the lead changing hands with its cause as an icon, CRITICAL / GUARD BROKEN / HE IS HURT when you can press (the real cause, not always "he is hurt"), HE MISSED, YOU ARE HURT, DOWN!, FEINT!, WARNING and POINT TAKEN from the referee. The press rule is four icons, its words in the tooltips.',
    'fight4.html: the word "answer" is gone (owner: "remove the word answer"): the strip says "Block high", the cards "ONE pick".'
  ] },
  { v: '0.592.1', date: '2026-12-02', items: [
    'fight4.html: SLIPS AND BLOCKS FROM THE BOUGHT BOXING PACK. At long and middle range a slipped straight punch, a blocked head punch and a blocked body punch are now drawn from the pack you bought: he leans back and the punch falls short of his head, the rear glove comes up and the jab lands on it, the elbows close on the ribs and the body jab lands on the forearm. Up close, the roll, and every number stay as before.',
  ] },
  { v: '0.591.10', date: '2026-12-01', items: [
    'fight4.html: A SLIP THAT WORKS ENDS THE COMBINATION (owner: "Yes, switch it on"). The first punch your Slip or Roll makes miss is the last one he throws: the rest of his combination is gone and the lead is yours. You still counter if one of your punches reaches. A slip that fails on a punch is rolled again on the next one, as before. It works the same for him when you lead. Measured on both bots: styles 56 / 45 / 49 and 55 / 46 / 50, more bouts end early (34-37%).',
  ] },
  { v: '0.591.9', date: '2026-12-01', items: [
    'fight4.html: CLICK THE CARD (owner: "why i cant select block or slip"). Block, Slip / Roll and Trade took a click only on their small buttons. Now a click anywhere on the card picks the half that works on the punch he shows - Block high against a head punch, Roll against a hook, your best Trade punch - and that button is lit in gold. The small buttons still choose the other half.',
  ] },
  { v: '0.591.8', date: '2026-12-01', items: [
    'fight4.html: WHO HAS THE LEAD IS SAID ONCE. The ring showed "You have the lead" twice, in gold on one side and in the blue label on the other, which read as one label a man. Only the coloured label is left: blue when you lead, red when he does.',
  ] },
  { v: '0.591.7', date: '2026-12-01', items: [
    'fight4.html: EACH FIGHTER IN HIS OWN CORNER (owner: "makeit so each fighter isin his own corner"). Your man, in blue, now stands on the left under your name and bars; the other man, in red, on the right under his. The ring picture is mirrored for it.',
  ] },
  { v: '0.591.6', date: '2026-12-01', items: [
    'fight4.html: the strip says every roll the same plain way as the cards: "rolled 91, needed 89 or less" (it used to read "rolled 91 over 89%").',
  ] },
  { v: '0.591.5', date: '2026-12-01', items: [
    'fight4.html: ONE ANSWER, SHOWN ONCE. In the two rows of the exchange his answer (Slip, Block high ...) is a full card only under the first punch, with "ONE answer, 1 stamina"; under the next punches it reads "the same Slip - rolled again for this punch". It used to look like three separate picks.',
  ] },
  { v: '0.591.4', date: '2026-12-01', items: [
    'fight4.html: EVERY CARD SHOWS ITS TARGET (owner: "you need to show which part of the body each punch targets"). A small figure on every punch card - in your hand, in his shown card, in the two rows of the exchange and in the strip - with the part it goes for lit orange: head or body (legs are ready for kicks and knees). A Block shows the part it covers in green.',
    'fight4.html: WHY A PUNCH GOT THROUGH, in plain words. An answer is rolled against EACH punch on its own: its card now says SLIPPED / BLOCKED / FAILED with "rolled 100, needed 54 or less", or NO COVER with the reason ("covers the body, not the head", "a slip beats straight punches only").',
    'fight4.html: the range line on a punch reads "Close: -10% to hit" and "Long: +10% to crit" - where you stand changes the chances, never the damage. How a punch scores with the judges moved to its tooltip.',
    'To try, not on yet: COOLDOWNS - a punch you threw sits out the next exchanges (light 0, medium 1, heavy 2), each style with its own clock. Open fight4.html?tune=cd:1,cdStyle:1',
  ] },
  { v: '0.591.3', date: '2026-12-01', items: [
    'fight4.html: YOU SEE THE CARDS OF THE EXCHANGE (owner: "i want tobe able to opponents card, not just read what he did"). While the exchange plays, the place of your hand shows two rows of cards, a column a beat: HIS cards above, YOURS below. Each punch is its card (name, kind, cost) with the result stamped on it once it has played, and the card that met it sits in the other row (Block high 88%, Slip, the Trade punch, or no defence). His hidden cards in the row above turn over as he plays them. The cards stay until you press Continue (or Space / Enter).',
  ] },
  { v: '0.591.2', date: '2026-12-01', items: [
    'fight4.html: IN A TRADE THE GLOVES GO WHERE THE REAL PUNCH WENT. The picture used to put the man who landed on top, so a whole glove could sit over the face of the other man. Now each frame follows the filmed punch: a jab passes behind his head, a cross lands in front, a body punch goes behind his ribs. Where the gloves of both men pass behind each other at once (jab against jab) it stays as it was.',
  ] },
  { v: '0.591.1', date: '2026-12-01', items: [
    'fight4.html: THE EXCHANGE, BEAT BY BEAT (owner: "make the resolution of beats more clear"). The strip under the cards is one numbered tile a beat, in the order it happened: whose card, the result in big letters (green = good for you, red = bad for you), the damage and where, what met it and the roll. The beat whose picture is playing is lit and gets its result when the punch has played. A trade, a counter and a fire-back carry a gold tag; the lead is the last tile.',
  ] },
  { v: '0.590.3', date: '2026-12-01', items: [
    'fight4.html: YOUR CORNER. Between rounds your corner does ONE thing, on top of the rest: LEGS (+4 stamina), BODY (+5) or HEAD (+5). Each card shows what you have and what it gives; a card that would give nothing is grey. His corner picks too, and you see what it did.',
    'fight4.html: THE ROUND CARD. On the corner screen: every punch each man landed last round, crits marked.',
  ] },
  { v: '0.590.2', date: '2026-12-01', items: [
    'fight4.html: THE GUARD GOES WITH TWO PUNCHES, NOT THREE. With your guard up one hand stays home: a third punch takes the Guard out of the row, and the grey Guard card says why. Measured: with the Guard the out-fighter beat the pressure fighter 62 bouts in 100; now 55.',
    'fight4.html: SEEING RED. A pressure fighter whose head is hurt gets wild - his punches do 15% more damage and hit 10 points less often, for as long as he is hurt. A SEEING RED tag shows under his bars and the numbers on his cards change with it.',
    'To try, not on yet: the corner between rounds - one pick (legs, body or head) and what each man landed last round. Open fight4.html?tune=corner:1',
  ] },
  { v: '0.590.1', date: '2026-12-01', items: [
    'fight4.html: A PUNCH THAT GOES PAST HIS HEAD KEEPS ITS GLOVE. Where a jab, cross, hook or body punch went behind the other man in the picture, the arm used to stop at the wrist; each man is now drawn whole (jabs and crosses at every range, the Close hooks and body jabs, the Mid overhand, the body hook). Where the glove really is behind his head, his head hides it.',
  ] },
  { v: '0.589.8', date: '2026-12-01', items: [
    'fight4.html: A DEFENCE CARD WHEN YOU LEAD (owner: "why i do not have any defense cards ?"). GUARD is in your hand beside the punches and moves: one of your 4 cards, 1 stamina. For that exchange his Trade or fire-back punch has to get through your guard (the card shows the %), head or body; it wears your guard as a block does. It does not stop the counter after he slips or rolls your punch. He sees your guard is up - and you see his when he leads.',
    'Known: with the Guard the out-fighter beats the pressure fighter 62% on the simpler bot (the bar is 60) - being tuned.',
  ] },
  { v: '0.589.7', date: '2026-12-01', items: [
    'fight4.html: COMBOS ARE IN VIEW (owner: "these kind of combos need to be clear for the player"). Behind the jab: a Jab that lands gives the next punch crit +10. Body then head: a body punch that lands gives every head punch after it crit +10. They stack. In your row a chained punch has a gold top, the word COMBO and its crit with the combo (the plain number struck through); in your hand every card that would chain with what you placed shows COMBO +10 or +20 and from which punch.',
    'fight4.html: a straight card shows its ranges on one line: Close -10 hit, Mid, Long +10 crit.',
  ] },
  { v: '0.589.6', date: '2026-12-01', items: [
    'fight4.html: THE RANGE CHANGES THE NUMBERS (owner: "why the % donot change dependingon theposition"). A straight punch thrown at full reach has crit +10 (Long for the long-armed out-fighter, Mid for the others); a straight punch at Close is smothered: hit -10. Hooks and uppercuts are the Close punches and keep their numbers. Each straight card says it.',
    'fight4.html: the numbers on your cards now follow your steps - add a Step in or a Step back and every card is read from where it will be thrown.',
  ] },
  { v: '0.589.5', date: '2026-12-01', items: [
    'fight4.html: A MOVEMENT CARD GOES ANYWHERE in your combination (owner: "you have restricted movmeent"). Up to 4 cards in the order you click them: 3 punches and 2 moves at most. Jab, Step in, Hook; Step in twice and then punch; Jab, Cross, Step back out of his reach. Each step costs 1 stamina. A step after your last punch is lost if he stopped the combination, countered or tied you up.',
    'fight4.html: his feet are never hidden - when he leads you see his first punch and where his steps are among the hidden ones. The house bot uses the new steps too.',
  ] },
  { v: '0.589.4', date: '2026-12-01', items: [
    'fight4.html: no more frayed scraps of a glove beside or above the men in a trade picture. 367 of the 6066 one-man pictures carried a leftover rim or crumb of a glove or boot that the other man had covered; they are now clean. Whole gloves stay.',
  ] },
  { v: '0.589.3', date: '2026-12-01', items: [
    'fight4.html: MOVEMENT IS A CARD (owner: "i need to be able to use a movement as a card"). Step in, Step back and Circle out are cards in your hand beside the punches - each shows where you end up and how many of your punches reach from there - and the move has its own slot in front of the punches. The small Stay / Step switch is gone. Punch cards: shorter labels, DMG for DAMAGE, so all cards fit.',
  ] },
  { v: '0.589.2', date: '2026-12-01', items: [
    'fight4.html: the house bot now reads a habit across every kind of first punch. Block where he shows every time and he starts showing the body and going to the head. The page says it under your answers: "He has seen it: you block where his first punch goes (3 of 3)".',
    'fight4.html: the same read about him, on your lead: "He blocks where your first punch goes: 5 of 6" - show him one place and hit the other.',
  ] },
  { v: '0.589.1', date: '2026-12-01', items: [
    'fight4.html: a trade where blue lands his body hook now plays as one picture too (both men punch at once, at Long, Mid and Close); before, it played as two punches in a row. It was the last trade still played as two punches.',
  ] },
  { v: '0.588.4', date: '2026-12-01', items: [
    'fight4.html: the judges now score a clean punch by its weight - a light punch 1, a medium punch 2, a heavy punch 3, a crit one more. Each punch card says what it scores; the ring shows the points of the round. Before, a jab scored the same as an overhand, and a man who only blocked beat the pressure fighter on the cards.',
    'fight4.html: the house bot remembers what you answer to each kind of first punch (head or body, straight or hook): block where it is shown every time and it will show one place and hit the other.',
  ] },
  { v: '0.588.3', date: '2026-12-01', items: [
    'fight4.html: a trade with a jab or body jab at Close now plays as one picture too (both men punch at once); before, these played as two punches in a row. Blue landing his body hook in a trade still plays as two punches (no one-man picture of it yet).',
  ] },
  { v: '0.588.2', date: '2026-12-01', items: [
    'fight4.html: the damage numbers on the punch cards are orange (DAMAGE and CRIT DMG); crit chance stays gold, hit chance white.',
  ] },
  { v: '0.588.1', date: '2026-12-01', items: [
    'fight4.html: a TRADE now plays as one picture - both men throw at the same time, the gloves travel together, and the man who was hit snaps back. Before, it played as two punches in a row, each with the other man standing still in his guard.',
    'fight4.html: the Body Cross now shows its picture (it showed none before).',
  ] },
  { v: '0.587.3', date: '2026-12-01', items: [
    'fight4.html: a block, slip or roll that FAILS now shows its roll too ("your block 88%: rolled 93, it comes through") - before, the punch simply hit.',
    'fight4.html: the last exchange stays in the strip while he steps in and you choose your answer; it is replaced when the first punch of the new one is thrown. The last round keeps its numbers under the result.',
  ] },
  { v: '0.587.2', date: '2026-12-01', items: [
    'fight4.html: the strip at the bottom now tells the whole exchange - what he answered, every step, a cover-up, a counter, a press - and says YOUR slip or block when it was yours.',
    'fight4.html: the hover box opens beside a card, no longer over the slots where your punches appear. A punch that hits harder because he moved into it says so. The Step back card says when a heavy punch falling short gives you the lead.',
    'fight4.html: choosing a step no longer takes your punches out. A punch that does not reach from the new range stays in its slot, marked red, and the Throw button says which one - take it out yourself or change the step.',
  ] },
  { v: '0.587.1', date: '2026-12-01', items: [
    'NEW PAGE fight4.html - the open exchange. One man leads and shows his first punch and how many follow; the other answers what he sees: Block, Slip or Roll, Step back, Trade, Clinch - each with its own payoff and its numbers.',
    'fight4.html: every punch card shows hit %, damage, crit % and crit damage against the man as he stands; hover any card for the parts each number is made of. The dice are shown beside the chance, punch by punch.',
    'fight4.html: one reaction inside an exchange - he missed (counter?), you are hurt (cover up, clinch, fire back?), he is open (press?). The judges count clean punches; a crit on a hurt head is a knockdown unless the chin holds.',
  ] },
  { v: '0.586.2', date: '2026-11-30', items: [
    'core3.html: the range (Long, Mid, Close) is written in the corner of the ring picture, no longer across the legs of the two men.',
    'core3.html?vs=dola (or ?vs=claude): the other corner can be a seat - Dola or Claude - through the new core3 match server (port 8803). The corner shows who is really there; when nobody is, the house bot plays it. It needs the match server running.',
  ] },
  { v: '0.586.1', date: '2026-11-30', items: [
    'core3.html, the knockdown in pictures: the man goes down where he stands at Mid and Close too, and he GETS UP - on his back, over onto his knees, one knee, up, guard. The punch plays to its contact, then the fall, then the get-up. A knockdown that ends the bout has no get-up.',
    'core3.html: the knockdown pictures were drawn at half size - fixed.',
    'core3.html: the two men stay where they stand. At Mid and Close both men used to shift to the side for every red punch, step, slip or roll and back again - fixed.',
  ] },
  { v: '0.585.7', date: '2026-11-30', items: [
    'core3.html: BEATS - top left you choose how many beats you plan before you see what happened: 1 at a time (the new default), 2, or 4 (the old way). A round is 24 beats either way. Measured: with 1 beat the three styles are level (50 / 50 / 51) and a strong thinker beats a weak one 97% of the time (87% with 4 beats). With 2 beats the out-fighter is too strong today (65%).',
    'core3.html: the fighter and Beats choices moved to the top left, so the round and the score are no longer covered.',
  ] },
  { v: '0.585.6', date: '2026-11-30', items: [
    'core3.html: ONE step. Build your beats and press Fight! - the second step (see one of his beats, swap cards) is gone. The old two-step flow is still there with ?step2=1 at the end of the address.',
    'core3.html, the knockdown: only a HURT man goes down - his head bar is under the white mark, or the punch puts it there. A fresh man who is countered just takes the punch. After a knockdown he beats the count, the exchange stops and the ROUND GOES ON; it is scored 10-8 at its end. Three knockdowns end the bout (it was two, and one knockdown used to end the round at once).',
    'NEW PAGE deck3.html - every card on one screen: what it does, where it reaches from, its speed and its costs. The Cards button on core3.html opens it over the fight.',
  ] },
  { v: '0.585.5', date: '2026-11-30', items: [
    'core3.html: every punch card now shows its reach and its speed. Three small tags - Close, Mid, Long - are lit where the punch reaches from, and the one in gold is where you stand now; under them Speed Fast, Medium or Slow (the faster punch lands first).',
  ] },
  { v: '0.585.4', date: '2026-11-30', items: [
    'core3.html, less guessing (no rule changed): a new row above his beats shows what his man CAN THROW this exchange - from here, after one step in, after two, and what he cannot pay for - worked out from his stamina, his momentum and the distance. Red edge = to the head, orange = to the body, blue dots = the momentum it costs him. Hover a card for what stops it.',
    'core3.html: each of his hidden beats now shows what he did in that beat LAST TIME. The house bot remembers your last line the same way.',
  ] },
  { v: '0.585.3', date: '2026-11-30', items: [
    'core3.html: the cost of your plan is now shown where you look for it. The striped end of your Stamina bar is what the plan spends (22 -9), the momentum dots the plan spends go pale, and every beat carries its own cost in a gold circle (blue for momentum) beside its name. The line above the cards now reads PLAN COSTS 9 of your 22 stamina.',
  ] },
  { v: '0.585.2', date: '2026-11-30', items: [
    'core3.html: the page now says what momentum DOES, not only how you get it - it pays for the big punches (a hook costs 1 blue dot, the Overhand and the Uppercut 2; with no dots you have only jabs and the cross). Said first in the Rules, on the momentum row, on the cards, and in a sixth line above the beats.',
  ] },
  { v: '0.585.1', date: '2026-11-30', items: [
    'NEW PAGE core3.html - the fight on fewer rules, to try beside core2.html (which is unchanged). The whole fight is five lines, always in view above the beats: a guard stops the punches of its side; the faster punch lands first; Slip beats straight punches and Roll beats hooks; a Feint uses up his Slip or Roll; a punch at a man stepping in lands +2. Each result line shows the number of the line that decided it.',
    'Gone on that page: the punch-alone penalty, the body bonus behind a high guard, the head-after-body bonus, the broken-guard critical, the resting pile, the 12-card deck. Everyone holds the same seven basics (Jab, Cross, Left Hook, Body Jab, Guard, Slip, Step) plus the cards of his style, all of them every exchange; each punch once an exchange.',
    'New on that page: MOMENTUM (blue dots: jabs and blocks earn it, hooks cost 1, the Overhand and the Uppercut 2), HURT marks on the head and body bars (under the mark: punches one speed slower / every step costs 1 more) and the KNOCKDOWN (a counter to the head with a cross or a hook, or a heavy punch landing on a punching man: the round ends 10-8, two knockdowns win).',
    'A guard put on a punch is named by the hand that stays up (Left hand up, Right elbow in).',
  ] },
  { v: '0.584.3', date: '2026-11-30', items: [
    'New ring pictures: Roll, Slip and Circle Out now have their own (a Roll or Slip with no punch coming used to play a step in; Circle Out played a step back). The jab at Close and the jab slipped at Close have their own too. Still borrowed: a slipped body jab and a rolled body hook (both read as hits when drawn, so they keep the plain miss).',
  ] },
  { v: '0.584.2', date: '2026-11-30', items: [
    'The shape tiles are gone (Attack, Attack + guard and the rest looked like cards and hid the card combination). STEP 1: build your beats with your cards - a second card on the same beat combines them, as before. Press Lock in: you see the kind of ONE of his beats. STEP 2: swap cards if you want (each beat keeps its kind), then Fight!',
    'A Fight! button that is off now says why, in gold beside it: which beat is wrong and what it needs. The beat is marked too.',
  ] },
  { v: '0.584.1', date: '2026-11-30', items: [
    'The ring picture now stands at the distance of each BEAT. Before, every picture of an exchange was drawn at the distance the exchange ENDED at (a jab thrown from Long could play its Close picture), and between exchanges the men always stood at Long. Now each punch plays at the distance of its own beat, a step ends where the step ends, and between exchanges the men stand where the fight left them.',
  ] },
  { v: '0.583.3', date: '2026-11-30', items: [
    'The order now decides punch and guard too. GUARD, THEN PUNCH: covered for the whole beat, your punch one speed slower. PUNCH, THEN GUARD: your punch goes at full speed and the guard goes up after it - a punch of his that lands BEFORE yours is not blocked. Measured: on the usual bot every style stays 44-58%; on the stronger bot the pressure fighter is too strong (56-64%) and gets a fix next.',
  ] },
  { v: '0.583.2', date: '2026-11-30', items: [
    'The beat card: what you do FIRST is always left of the line, what you do THEN is right of it (it was hands on top, feet below). Point at a beat and it says what that order does in the fight. The swap arrows flip the two.',
    'The Rules panel now explains the order: step then punch, punch then step, guard then punch, punch then guard, slip then punch.',
  ] },
  { v: '0.583.1', date: '2026-11-30', items: [
    'FIXED - "nothing works" against Claude: after Show shapes the page waited for Claude for ever when he was not at the table. Now the HOUSE BOT takes his corner when he is away (it answers in a second or two) and the corner says who is there: CLAUDE or HOUSE BOT. If Claude is there but takes more than 75 seconds, the bot plays that step.',
    'NO MORE SCROLLING: the whole fight is one screen that scales to your window, at any size. The hand always fits; what happened in each beat now shows in big text where your hand was (the hand comes back on Next).',
    'Your shapes stay in view while he chooses his. Tooltips sit just above the thing you point at and go away on a click. "Jab then Step In" no longer reads "punch & step out".',
  ] },
  { v: '0.582.20', date: '2026-11-30', items: [
    'The out-fighter fixed: Silk has REACH 9 - his jab, cross and body jab land from one tile further out (Long). Walk In costs 3, Iron cardio 4. With the shape reveal: Silk 43%, Iron 56%, Ghost 52% (Silk was 29%).',
  ] },
  { v: '0.582.19', date: '2026-11-30', items: [
    'FIXED - in step 1 (shapes) the clicks were being swallowed: removing a shape with its X did nothing and cards did nothing. Now a card click in step 1 adds its shape (punch = Attack, guard = Defence, step = Step), the X removes a shape, and a gold banner says STEP 1 of 2 / STEP 2 of 2.',
    'Taking a card back: click a card in your hand that says "in your plan", or the red X beside it in the beat.',
  ] },
  { v: '0.582.18', date: '2026-11-30', items: [
    'Shape reveal: you now see ONE of his beats (and he sees one of yours) - the rest stay "?", and you no longer see how many beats he planned. Measured: seeing all his shapes let a reader win 80% of bouts against a player who does not read; one beat is a fair tell (+6 over seeing nothing).',
  ] },
  { v: '0.582.17', date: '2026-11-30', items: [
    'THE SHAPE REVEAL (your idea): step 1, both of you choose the shape of each beat in secret (Attack, Attack + guard, Attack + step, Defence, Step); Show shapes flips both; step 2, fill your beats with cards that fit; then Fight!. A feint looks like an attack and combines only with a step. Works against Claude too (?vs=claude).',
    'Each beat is one card split by a diagonal line: HANDS top-left (the punch, the guard, or "down"), FEET bottom-right (the step, or "Planted"). Small 1 and 2 show the order when two cards share a beat.',
  ] },
  { v: '0.582.16', date: '2026-11-30', items: [
    'Combining makes sense now: a guard combined with a punch is the hand that is NOT punching. Cross (right hand) + any guard = Left Hand Up: it blocks his right-hand punches that beat. Jab (left hand) + any guard = Right Hand Up: it blocks his jab and left hook. Drop any guard on a punch and it turns into the right one. Every style still 44-55%.',
  ] },
  { v: '0.582.15', date: '2026-11-30', items: [
    'NEW PAGE train.html - your athlete. Pick his body (Lean, Strong, Even); he knows only the basics. Each week gives 3 points: learn a move (1), train it to 2 or 3 copies in your deck (2, 3), sharpen a punch (+1 damage, 4), or +1 to an attribute (3). "Fight a bout" takes him into core2 with the deck you trained; the result goes on his record.',
  ] },
  { v: '0.582.14', date: '2026-11-30', items: [
    'The ring plays the fight: each beat of the reveal shows our rendered animation of what happened - the punch landed, blocked, slipped, rolled or out of reach, the step in or out, the slip - with a caption. Blue (you) stands on the right of the ring.',
    'Layout fixed so nothing overlaps: during the reveal the beats no longer push into the fighter bars or cover the Fight! button.',
  ] },
  { v: '0.582.13', date: '2026-11-30', items: [
    'Tooltips on everything: hover a fighter picker, a style line, power / speed / chin / body / cardio, a bar, the range, a card or a button and a big box explains it. Each fighter plate says in one line how that style fights.',
    'Play against Claude: core2.html?vs=claude - your plan goes to a local match server, Claude plans the other corner, neither sees the other plan until both are in.',
  ] },
  { v: '0.582.12', date: '2026-11-30', items: [
    'The fight page is a game screen now: big text, the two fighters on top, his 4 beats (hidden until you press Fight!) above yours, the results under each beat, your cards at the bottom.',
    'Card-game controls: click a card (or drag it), then a beat. A beat that already has a card glows green with "+ combine here" - drop the second card there to combine. The arrows swap the order, X removes a beat, click a card in a beat to take it back. The results stay until you press Next.',
  ] },
  { v: '0.582.11', date: '2026-11-30', items: [
    'Stacked pairs: a card now always goes into the next empty slot - it no longer stacks by itself. To stack two cards in one slot, click the slot first (it lights up gold), then the card. The X on a slot removes it; Clear all empties your line.',
  ] },
  { v: '0.582.10', date: '2026-11-30', items: [
    'Stacked pairs: stepping in walks you onto his punch - if he lands one in the beat you step in (Step In, Walk In, Cut Off), it hits you +2. The answer to spamming Step In + punch: a jab waiting for you. Balance tighter: every style 41-58%.',
  ] },
  { v: '0.582.9', date: '2026-11-30', items: [
    'Stacked pairs: every card says what it does, its numbers and its stamina cost in plain words (Step In: 1 tile closer. Costs 1 stamina.) - no more "your feet - always there". Moving always cost 1 stamina; the page did not say so.',
  ] },
  { v: '0.582.8', date: '2026-11-30', items: [
    'Stacked pairs: YOUR HANDS ARE ALWAYS THERE (you asked why you only had Right Hand Up) - High Guard, Low Guard, Right Hand Up and Left Hand Up sit beside Step In / Step Back every exchange; the cards in your hand are your trained moves. Every style now 44-55%.',
    'A "How an exchange works" box with an example, and after Go a beat-by-beat table: your slot, his slot, what happened.',
  ] },
  { v: '0.582.7', date: '2026-11-30', items: [
    'Stacked pairs: COOLDOWNS ON - after you throw a heavy shot it rests: Right Hook 1 exchange, Uppercut and Overhand 2 (your panel lists what is resting). The jab and cross never rest (real boxers throw them all the time).',
    'Rebalanced for it: more left hooks in the pressure and counter decks (the punch mix now near real boxing: jab 38%, cross 24%, left hooks 29%), Iron power 7, Ghost speed 8 / cardio 7 / chin 6, a counter lands +4. Silk 56-59%, Iron 51-54%, Ghost about 40% (still a little low).',
  ] },
  { v: '0.582.6', date: '2026-11-30', items: [
    'NEW PAGE core2.html - STACKED PAIRS (your idea: add a defence to a punch). Build a line of up to 4 slots; stack a defence or a step on a punch - the order you click matters: defence then punch = a counter, punch then defence = punch and cover, step then punch = an entry (step-in jab), punch then step = hit and move. A bare punch leaves you open. One stamina pool for the whole bout; Step In / Step Back always there.',
    'Left and right: every punch has a hand; Right Hand Up catches his left (jab, left hook), Left Hand Up his right (cross, right hook, overhand), Right Elbow In covers your liver. A body shot that lands makes his next head shot land harder (the head follows the body).',
  ] },
  { v: '0.582.5', date: '2026-11-30', items: [
    'NEW PAGE core.html - the core exchange (greybox, your direction: attack and defence first). Both of you plan in secret with 3 stamina from 5 actions on a WHEEL; guards (High / Low) and reads (Slip / Roll) cost stamina and work from the start; a guard meter that breaks; ropes, Circle Out, Walk In; the plans play out beat by beat. Every style wins 43-56% against a thinking bot.',
  ] },
  { v: '0.582.4', date: '2026-11-30', items: [
    'Grid fight: more health (head +8, body +4) and Iron cardio 5 - nine bouts in ten ended early; now about two in three, and every fighter still wins 42-55% on two fresh sets of dice.',
  ] },
  { v: '0.582.3', date: '2026-11-30', items: [
    'Grid fight: the Guard card is gone - it was the same as End turn (it cost nothing; your unused points become guard either way, and points never carry over to your next turn). The End turn tooltip says so.',
    'A Fighters link at the top: every fighter with his style, attributes and his cards (guide, The roster).',
  ] },
  { v: '0.582.2', date: '2026-11-30', items: [
    'Grid fight: the Guard card and the End turn button say what guard does - "blocks 2 of his damage on his turn" (your unused points), not "guard 2".',
  ] },
  { v: '0.582.1', date: '2026-11-30', items: [
    'Grid fight: a greyed-out card now says WHY in red on the card itself (out of range, cooling down, not enough points or stamina, rocked...) - before, only the tooltip said it.',
  ] },
  { v: '0.581.7', date: '2026-11-29', items: [
    'Grid fight: REBALANCED on an honest test bot (it now breathes and sets counters, as a player does - before, Iron won 83% for anyone who pressed Breathe). Every fighter now wins 42-56% on two fresh sets of dice.',
    'Out-fighters: your free step each turn may now also be a step AWAY from him (footwork). The Cross reaches Long again. Iron power 8, base 7, chin 7; Truck power 8; Silk chin 5.',
    'Bug fixed: when you are 2+ hand and foot speed quicker, his Slip & Cross really is too late now (it said so, then landed anyway).',
  ] },
  { v: '0.581.6', date: '2026-11-29', items: [
    'Grid fight TRY-OUT - BOTH PLAN AT ONCE: open grid.html?sim=1. You plan your whole turn on a preview (his hidden counter and guard are not on it), press End turn, and your plan and his blind plan play out together: both men step first, then the faster punch lands first (Jab and Feint fastest, Uppercut slowest). Not balanced yet: on the bots the pressure fighters win too often (Iron 69%).',
  ] },
  { v: '0.581.5', date: '2026-11-29', items: [
    'NEW PAGE - How it works (guide.html; a How it works link on the fight page and a board button): every rule, card, move, condition and term, read live from the rules running now, with a search box. Switched-off mechanics show greyed.',
    'NEW PAGE - Watch the league live (watch.html): league bouts as they are played. The board button glows red while a bout is on.',
    'Fight: the counter-puncher panel now says honestly that his edge (cheaper counters) is gone since counters cost 2 points for everyone.',
  ] },
  { v: '0.581.4', date: '2026-11-29', items: [
    'Grid fight: MORE POINTS (your call) with YOUR RAMP - each round both start with 2 action points, then 3, 4, and 5 from the fourth turn on. Balanced on two fresh sets of dice: every fighter wins 44-57%.',
    'Grid fight: the clinch (Tie him up) is a move every boxer has at Close. The referee: after 3 turns in a row with no punch thrown he calls Box! - the man who backed off most cannot step away on his next turn.',
    'Grid fight: to balance 5 points - Cross is Mid only again (still different from the Lead Hook: a straight 4, +1 after a Jab), a counter costs 2 points for everyone, Iron power 9, Ghost chin 4, Metronome hand and foot speed 8.',
  ] },
  { v: '0.581.3', date: '2026-11-29', items: [
    'Grid fight: compare a punch by position (your ask). Hover a punch card: every tile you can stand on shows in yellow what that punch would get through from there. In the Move menu, hover a tile: every punch you could throw from it, with what changes (momentum, ropes, his guard, Long range, his quick jab as you step in).',
  ] },
  { v: '0.581.2', date: '2026-11-29', items: [
    'Grid fight: no two cards do the same thing any more. Cross: your long power shot, now Mid AND Long (4, +1 after a Jab). Lead Hook: goes round his gloves - 3 to the head and 1 of his guard does not stop it (Close or Mid). Low Kick: chops his legs - 1 to the body and his first step next turn costs 1 more. Jab & Move is gone (it was a Jab plus a step).',
    'Grid fight: try 5 action points a turn with ?ap=5 (your call: More points). Not balanced yet - the counter-punchers and out-fighters win too often with 5; the sweep is finding the fix.',
  ] },
  { v: '0.581.1', date: '2026-11-29', items: [
    'Grid fight: a new move at Close, in the Move menu - Take the angle (1 action point, 1 stamina): step around him and your next punch this turn goes past his guard and past any counter he has set. Needs hand and foot speed at least his, once a turn. Balance unchanged on two fresh seeds.',
    'Grid fight: ROCKED is back, and his chin decides it: one head shot of 6 rocks a chin of 4, 7 a chin of 5, 8 a chin of 7 or 8. A rocked man has 1 action point fewer on his next turn and half his guard. Balance on two fresh seeds: every fighter 43-57%.',
    'Grid fight: Tie him up (the clinch) is built but OFF while it is measured - try it with ?close2=1. Kickboxers: try ?kick=1 (two kickboxers with Low Kick, Teep, Body Kick, Head Kick and the Check; not balanced yet).',
  ] },
  { v: '0.580.13', date: '2026-11-29', items: [
    'Grid fight: Tomas "The Truck" Kowal cardio 5 -> 4 (third balance sweep). On fresh seeds every fighter now wins 44-54%.',
  ] },
  { v: '0.580.12', date: '2026-11-29', items: [
    'Grid fight: "Iron" Ike Mbeki cardio 5 -> 4 (with Walk him back he won too often; he tires sooner now). Second balance sweep: on fresh seeds every fighter wins 42-55%.',
  ] },
  { v: '0.580.11', date: '2026-11-29', items: [
    'Grid fight: YOUR CALL - two new moves at Close, in the Move menu. Walk him back (1 action point, 1 stamina): he goes one tile straight back and you follow; the ropes pin him, and a man with base 8+ holds his ground against a lower base. Spin out (2 action points, 1 stamina): swap places with him - only if your hand & foot speed or flexibility is above his, otherwise he reads it. A cornered man can now get out.',
  ] },
  { v: '0.580.10', date: '2026-11-29', items: [
    'Grid fight: Lin "Ghost" Hayes has better cardio (6 -> 7: he gets 2 stamina back a turn, not 1) - he was the weakest. Found by the new balance sweep (every +-1 on every fighter, about 20,000 bouts); on 3 fresh seeds every fighter now wins 45-56%.',
  ] },
  { v: '0.580.9', date: '2026-11-29', items: [
    'Grid fight: "Speed" is now called Hand & foot speed everywhere (panels, icons, the log), so it cannot be mistaken for anything a card does.',
  ] },
  { v: '0.580.8', date: '2026-11-29', items: [
    'Grid fight: YOUR IDEA - CONDITION. Stats change during the bout: every 5 damage to his body takes 1 off his speed (and from 2 his stamina comes back slower) - body work pays late; under a third of his stamina he is tired: power -1, speed -1. Each shows as an icon in his panel (hover for how). Rocked waits for a better version (it favoured the power punchers).',
    'Grid fight: Tomas "The Truck" Kowal speed 6 -> 5 (with Condition on he won too often). On the bots every fighter wins 43-56%.',
  ] },
  { v: '0.580.7', date: '2026-11-29', items: [
    'Grid fight: YOUR IDEA - every fighter has flexibility, base and a skill per sport (boxing for now). Base 8+: on the ropes he gives away no extra damage. Flexibility 8+: his Slip & Cross works at Close too. Boxing skill 8+: a double jab costs no extra point. His panel lists what applies to him (hover for how). On the bots every fighter still wins 42-57%.',
  ] },
  { v: '0.580.6', date: '2026-11-29', items: [
    'Grid fight: YOUR CALL (Q-356) - his step is hidden. His panel says only whether he will attack or sit back; where he steps you see on his turn. On the bots a player who reads him now wins about 6 in 10 (it was 8 in 10).',
  ] },
  { v: '0.580.5', date: '2026-11-29', items: [
    'Grid fight: BUG FIX - since 0.579.11 he threw only ONE punch or card a turn (he planned a full turn and then stopped after the first card). He now plays his whole turn. He will feel much harder.',
  ] },
  { v: '0.580.4', date: '2026-11-29', items: [
    'Grid fight: "Iron" Ike Mbeki tires sooner: cardio 6 -> 5 (he won too often). On the bots every fighter now wins 41-56%.',
  ] },
  { v: '0.580.3', date: '2026-11-28', items: [
    'Grid fight: a coin decides who opens round 1 (sometimes he starts). After that, the man who LOST the round opens the next one. Before, the blue corner always opened rounds 1 and 3 and won 2 bouts in 3 on the bots.',
  ] },
  { v: '0.580.2', date: '2026-11-28', items: [
    'Grid fight: YOUR IDEA (a different setup per fighter) - Tomas "The Truck" Kowal is quicker: speed 4 -> 6. Measured on the bots (with chance in their choices): every fighter now wins 45-60%.',
  ] },
  { v: '0.580.1', date: '2026-11-28', items: [
    'Grid fight: Plant your feet now works as you described it - the extra action point buys punches only. Before, an unused planted point turned into +1 guard every turn, so a man who just waited planted blocked more (and the pressure fighter, who has to step, sank).',
  ] },
  { v: '0.579.11', date: '2026-11-28', items: [
    'Grid fight: YOUR CALL - he shows only his step and whether he attacks or sits back. Which punches, his guard and his counters he picks on his own turn, from where you are then. The distance still tells you a lot: from Long only his Jab reaches; at Mid it can be a straight or a hook.',
  ] },
  { v: '0.579.10', date: '2026-11-28', items: [
    'Grid fight: YOUR IDEA - Plant your feet (in the Move menu, free). From your next turn you get +1 action point every turn for punches while you stay planted. A step frees you and costs that extra point; if he steps out of reach of all your punches you are free too. The panel shows Planted. Being balanced on the bots now.',
  ] },
  { v: '0.579.9', date: '2026-11-28', items: [
    'Grid fight: hover Momentum in a panel to see how it works (steps toward him build it, steps away lose it, 2+ = +1 damage, a counter at 2+ hurts more and resets it).',
    'Grid fight: the guard tag says what it means - Hands up: blocks 3 (hover: the next 3 damage of your punches is blocked until his next turn). After a Feint the log says how many he still blocks.',
  ] },
  { v: '0.579.8', date: '2026-11-28', items: [
    'Grid fight: no colour on the floor for his punches any more (his panel says what he will throw; hover a tile in Move to see if it reaches). The ringed tile still shows where he steps.',
    'Grid fight: the Feint card says what it does in plain words: kills his hidden counter, or takes 1 off his guard; either way +1 action point next turn.',
  ] },
  { v: '0.579.7', date: '2026-11-28', items: [
    'Grid fight: the floor has one blue now - the faint darker tiles around him (how far from him) are gone. Red (now a real red, it read purple) = where his shown punch lands; red outline = where he steps. In Move, a step tile his punch reaches shows orange (green under red): you can go there, but you get hit.',
  ] },
  { v: '0.579.6', date: '2026-11-28', items: [
    'Grid fight: a counter you set also guards 1 until your next turn (Slip and Cross, Pull Counter, Check Hook). The counter-punchers won only 33 in 100 against equal players; now 38-40.',
  ] },
  { v: '0.579.5', date: '2026-11-28', items: [
    'Grid fight: try how much of his turn you see (board question Q-355): add ?show=first (his step and only his first punch) or ?show=kind (his step and whether he attacks or sits back; red = every tile any of his punches could reach) to the address. Without it you see all of it, as before.',
  ] },
  { v: '0.579.4', date: '2026-11-28', items: [
    'Grid fight: TURN THE CAMERA in the isometric view - the two round-arrow buttons at the top or Q and E, four angles. The boxers keep facing each other; the red tiles and the green steps turn with the ring.',
  ] },
  { v: '0.579.3', date: '2026-11-28', items: [
    'Grid fight: HE THINKS NOW. He still shows his next turn and does exactly that, but he picks what to show by trying your best answer to each choice first - no more showing the same punch four turns running. (The old opponent: add ?ai=plain to the address.)',
  ] },
  { v: '0.579.2', date: '2026-11-28', items: [
    'Grid fight: MOVE, DEFEND and ATTACK buttons with icons under the ring (keys 1, 2, 3). Each says how many options you have now; its menu opens along the bottom (Attack: punches and the feint; Defend: counters, Guard, Breathe; Move: the green tiles light up). Each turn opens on Attack when a punch reaches him, else on Move.',
    'Grid fight: the red tiles now show where BOTH of his shown punches land (the second punch was missing), and the ring fits the window with the buttons under it.',
  ] },
  { v: '0.579.1', date: '2026-11-28', items: [
    'Grid fight: SPEED is back. 2 or more faster than him: his Slip and Cross is too late for your Jab and Cross, and when he steps closer into your jab range your jab meets him first (1 to the head, once a turn). Each panel says quicker, slower or even (hover for what it does).',
    'Grid fight: rests is now called cooldown on the cards, and your panel says Cooling down: Cross (back next turn).',
  ] },
  { v: '0.578.4', date: '2026-11-28', items: [
    'Grid fight: HIS NEXT TURN - at the end of his turn he shows what he will do next (his step and his punches, or that he sits back); red tiles show where his punches land and a ringed tile where he steps. He does exactly that, so you can step out, set the right counter, or guard.',
    'Grid fight: the same punch twice in one turn costs 1 more action point; unused action points guard 1 each; counters stay hidden; the out-fighter circles for free.',
  ] },
  { v: '0.578.3', date: '2026-11-28', items: [
    'Script your fighter: the cheaper step out of the out-fighter really works now (in 0.578.1 it still did not fire on a Step Out).',
    'Script your fighter: rules written for one card now find it inside an action - Pull Counter Cross does its 4 (a counter could land 9 before), and the repeat cost of the Range Jab and the push of Cut the Cage work again.',
  ] },
  { v: '0.578.2', date: '2026-11-28', items: [
    'NEW TEST PAGE grid.html - your idea: the fight as a turn-based game on a 7x7 ring with action points. Steps forward, back and sideways; our punches, counters, feint and guard; unused action points become your guard; cards rest (cooldowns) after use; a top-down and an isometric view.',
  ] },
  { v: '0.578.1', date: '2026-11-28', items: [
    'Script your fighter: a step that does not happen (your action could not be thrown) no longer costs you room to the ropes or momentum.',
    'Script your fighter: the style bonuses now work for every fighter - an out-fighter is 1 faster at Long and his punch-then-step-out cards cost 1 less, a pressure fighter hits harder with hooks. They never fired before.',
  ] },
  { v: '0.577.8', date: '2026-11-28', items: [
    'Script your fighter: no more LEGS / BODY / HANDS tabs - your feet and your lean sit side by side above the cards, so an action is three clicks and you see it whole while you pick the card.',
    'Script your fighter: the Guard is BLOCK 3 - it takes 3 off one punch and the rest gets through (a 5 lands 2, and the block costs you 1 stamina). The log shows the sum, e.g. gets through the guard (5 - block 3).'] },
  { v: '0.577.7', date: '2026-11-28', items: [
    'Script your fighter: under each exchange’s result, one gold line names the rule that decided it (e.g. Rule: A feint beats a counter or a guard).',
    'Script your fighter: a feint that wins takes the Lead and the tell, but no longer pushes him to the ropes (your legs do that now). The Pull Counter Cross costs 4 stamina (was 3) - both testers called it the strongest card.'] },
  { v: '0.577.6', date: '2026-11-28', items: [
    'Script your fighter (Ziva’s page playtest): your last plan stays in the slots for the next roll; while ROCKED, action 1 offers only Counters and Defends; a dimmed card says why (needs a Step in, or does not reach); the log grows exchange by exchange with the reveal; the Guard says a Pressure fighter’s heavy gets 2 through.',
    'Script your fighter: every punch card now shows, in gold, what it does for YOU right now - your real speed and damage with your style, the Lead, your momentum and him on the ropes. A draw now reads DRAW 28 - 28.'] },
  { v: '0.577.5', date: '2026-11-28', items: [
    'Script your fighter: a card that would not reach after your own step is no longer greyed out - it is dimmed with a dashed edge (it still lands if he steps the right way). The log drops the old "next exchange" tell line and empty "range: close -> close" lines.',
    'Script your fighter: every action is now thrown - your legs always move, and your card lands only if it reaches where BOTH of you end up (a feint stepped in at Mid while he stepped out used to be refused).',
    'Script your fighter: the Check Left Hook also meets a man stepping in to Close. Counter-punchers’ counters reach Mid only again, and their bonus on a man coming in is +2 (was +3). The Pressure fighter’s extra speed at Close is gone (testers rated Pressure 8).',
    'Script your fighter: no more hand wording - no "fresh hand", no "sees his cards", a cut shows when the doctor stops it. A same-speed race now says who wins it on reach instead of "7.5 v 7".'] },
  { v: '0.577.4', date: '2026-11-28', items: [
    'Script your fighter: a ROPES row under Momentum shows each man’s room to the ropes (blue = room, red = his back is on the ropes); Step out is greyed when you are on the ropes.',
    'Script your fighter: room to the ropes is real - every step back costs 1 (not when he steps back too), every step in wins 1 back; with your back on the ropes you cannot step out, and punches on you do +1.',
    'Script your fighter: when your feint wins, you get a TELL for the next roll - before you plan, you see whether his first action is an Attack or Counter, or a Feint or Defend.',
    'Script your fighter: a counter-puncher who steps in with a counter now still catches a man at Close.'] },
  { v: '0.577.3', date: '2026-11-28', items: [
    'Script your fighter: a Pressure fighter is 1 faster with every punch thrown inside (when the two of you end up at Close).',
    'Script your fighter: a move that cannot be thrown now does nothing (it used to turn into Hold Ground, a card this mode does not have, and a feint could break it).',
    'Script your fighter: punches and counters no longer move you by themselves - the Check Hook no longer pivots you out (it was using up your ring space at Long until you could not throw it at all). Your legs do the moving.',
    'Script your fighter: a counter set at Long now also meets a man stepping in to Close range (a counter-puncher’s counters reach Close).'] },
  { v: '0.577.2', date: '2026-11-28', items: [
    'Kickboxers: a boxer can Check the Kick only twice a round now (it was always there and free to try - every tester said it was too strong).'] },
  { v: '0.577.1', date: '2026-11-28', items: [
    'Script your fighter: a punch or counter you throw standing still now meets a man stepping in - both men step first, so a Mid counter sealed at Long fires when he steps in to Mid.',
    'Script your fighter: a card that cannot be thrown where you end up now says so in the log ("cannot be thrown: ... nothing happens") instead of doing nothing silently.',
    'Script your fighter: the out-fighter no longer steps straight back out for free after a step-in punch. Step out with your legs on the next action.'] },
  { v: '0.576.5', date: '2026-11-28', items: [
    'Script your fighter: after ROLL the exchanges play one at a time. Both cards of exchange 1 turn over side by side (his next one stays face down), the result shows big (You land 2 / He lands 4 / Nothing lands) with each step in words, and the bars move. NEXT EXCHANGE plays the next one; then you plan your next 2.'] },
  { v: '0.576.4', date: '2026-11-28', items: [
    'Script your fighter: your hands now offer the whole move list of your fighter (no random draw - stamina is the limit), so the Lead Hook and every other punch your style knows is always there.',
    'Defence is two cards: Guard (hands up, blocks one punch) and Breathe (+3 stamina if he does not hit you). High Guard, Stance Guard, Hold Ground, Deep Breath, Elbows Down and Circle Out are gone from this page - your legs do the moving.',
    'Every card shows what it does on the card: damage, speed, stamina and where it reaches - his cards too.',
    'Plain words instead of "chip": a heavy punch (4+) that you block still gets 1 through, and the block costs you 1 stamina (also on the fight page).'] },
  { v: '0.576.3', date: '2026-11-28', items: [
    'WORN DOWN is no longer shown after one body shot. A body shot that costs maximum stamina now says just that: MAX STAMINA -1. WORN DOWN (red) shows once his maximum stamina is down by a quarter or more, with how much is left (e.g. 12 of 17).'] },
  { v: '0.576.2', date: '2026-11-28', items: [
    'New test page limb.html (your idea): plan 2 actions at a time - for each pick LEGS (step out, stay, step in), BODY (lean back, upright, lean in) and HANDS (a card) - then ROLL: his 2 actions show and both play with the v6.9 rules. Leaning in builds momentum (up to 3: punches +1 at 2, and you can COMMIT a combo). Hard: +1 damage, costs 1 more stamina, 1 slower. The one-card fight page is unchanged.'] },
  { v: '0.576.1', date: '2026-11-28', items: [
    'Kickboxers on the fight page (your four answers): pick Nok "Shin" Saetang or Dara "Scythe" Okoye. Low Kick (three that land leave him HOBBLED: -1 speed the rest of the round), Round Kick to the Body (drains stamina), Push Kick (back out to Long). A kick that lands opens one punch, no Lead needed. No kick works at Close. A boxer against a kickboxer always has Check the Kick: his shin takes it. The body kick and the push kick show the low kick picture until their own pictures are made.'] },
  { v: '0.575.12', date: '2026-11-28', items: [
    'The fight: a big warning in the hurt man’s panel when a status hits - ROCKED, STAGGERED, CUT OVER THE EYE, CUT WIDER (one more and the doctor stops it), WORN DOWN, DRAINED, WINDED, ON THE ROPES, SPENT. Red = big loss now, gold = a lasting cost, blue = position. It pulses and stays 7 seconds; the tag stays after.',
  ] },
  { v: '0.575.11', date: '2026-11-28', items: [
    'The fight: one arrow on a card that moves you - right arrow (gold) = it steps you forward, left arrow (blue) = it steps you back; no arrow = no step.',
  ] },
  { v: '0.575.10', date: '2026-11-28', items: [
    'The fight: the strip shows only the card’s step, the same at any distance - feet walking right (gold) = it steps you in, feet walking left (blue) = it steps you back, two feet planted (grey) = no step. You work out where you end up.',
  ] },
  { v: '0.575.9', date: '2026-11-28', items: [
    'The fight: no words on the move strip - his mark stands at the right end (red on your cards, blue on his), faint footprints where you stand now and solid ones where you land; how close the solid feet stand to his mark is the distance. Gold = stepping in, blue = backing up, grey = staying. Point at it for the words.',
  ] },
  { v: '0.575.8', date: '2026-11-28', items: [
    'The fight: footprints instead of the boxes - steps going right (gold) when the card takes you closer, steps going left (blue) when it backs you up, two feet planted (grey) when you stay; beside them the distance you land at (to MID, to LONG, stay MID).',
  ] },
  { v: '0.575.7', date: '2026-11-28', items: [
    'The fight: the distance bar has three equal boxes and the arrow sits between the two you move across (LONG -> MID, MID -> CLOSE, or back), so it reads from where to where.',
  ] },
  { v: '0.575.6', date: '2026-11-28', items: [
    'The fight: under the arrow, a bar of the three distances LONG / MID / CLOSE - where you are now has a dashed outline, where you land is filled. The small L M C row on each card is now labelled "plays at": the distances the card can be played from.',
  ] },
  { v: '0.575.5', date: '2026-11-28', items: [
    'The fight: arrows instead of words on the cards - a right arrow when the card takes you closer to him, a left arrow when it backs you up, with the range you land in under it; a flat bar when you stay. Point at the arrow for when the move does not happen.',
  ] },
  { v: '0.575.4', date: '2026-11-28', items: [
    'The fight: when the cards flip, his card shows in his panel and yours in yours, each with where it takes you (ENDS AT MID / STAY AT LONG). After the exchange the range sign says whose card moved you, e.g. LONG -> MID, his Walk Him Down moved you.',
  ] },
  { v: '0.575.3', date: '2026-11-28', items: [
    'The fight: every card says where it leaves you - a gold ENDS AT MID on a card that moves you, a grey STAY AT LONG on one that does not. Point at a card or pick it and the range sign in the ring shows LONG -> MID with when the move does not happen (a faster punch stops your step, a feint stops a Circle Out, his Check Hook stops Walk Him Down). His card can move you too.',
  ] },
  { v: '0.575.2', date: '2026-11-28', items: [
    'New page: the fight (fight.html) - the v6.9 card fight in the Puncher’s chance look, as in the picture you approved. Your hand under the ring, damage and speed on every card, room to the ropes, the Lead, his tell; each exchange is played by the fighters in the ring at its range.',
    'A KO or a stoppage ends with the loser going down in the ring. The ops board shows only the v6.9 fight and What changed (the old pages stay at their links).',
    'v6.9 Pressure fighter (your answers): Walk Him Down is free, a feint gets nothing from it, it cuts off the ring (1 room to the ropes each time); the Check Hook is the answer; his body shots drain 2 stamina; +2 stamina between rounds.',
  ] },
  { v: '0.575.1', date: '2026-11-28', items: [
    'Card fight: every card now shows DAMAGE as a big number beside SPEED, the same size (damage includes the power of your fighter). Guards show what they BLOCK (head, body, any, half). Stamina sits under them.',
    'Card fight rules (ours and lite): a round that ended inside starts the next at Mid; Hold Ground does not parry twice in a row; counter against counter costs both 1 stamina. The Stance Guard card says it blocks head or body.',
  ] },
  { v: '0.574.1', date: '2026-11-28', items: [
    'The card fight is on the board (cards.html): the card game the cup bouts play, you against the bot. Pick the rules at the top - ours (v6.9), yours with the fewest fixes (lite) or yours as written (v2.7) - and both fighters. Click a card, then Throw; point at a card to read all of it.',
  ] },
  { v: '0.572.6', date: '2026-11-28', items: [
    'Each fighter is now his own picture on every page (one man per picture, ON for everyone): he stays where he stands between moves, and every punch, step, head move and kick meets the other man where the 3D take has it. The few moves still on the old picture: the short cross and the short rear uppercut, blue\'s landed body hook, blue\'s blocked lead uppercut, red\'s clinch and red\'s missed low kick. ?layers=0 shows the old way for one session.'] },
  { v: '0.572.5', date: '2026-11-28', items: [
    'Trial page rules.html (RULES569, not the main page): one Guard up card instead of four guard buttons, a full-power choice on a punch card, and the bars that affect each other (lost health shrinks stamina, tired arms, soft guard, on the ropes) shown on the gauges. Measured: the power switch and the health-stamina link hold; the one guard card does not.'] },
  { v: '0.572.4', date: '2026-11-28', items: [
    'Fix: the punch, step, feint and push pictures made earlier tonight had blue standing the wrong way round (half his back to you). They are made again with blue facing you, as in every other picture.'] },
  { v: '0.572.3', date: '2026-11-28', items: [
    'With ?layers=1 steps in, back offs, the feint, the push and the clinch are two separate men too. Fix: a man who stepped no longer jumps a step too far on the last picture of his step (and back again).'] },
  { v: '0.572.2', date: '2026-11-28', items: [
    'With ?layers=1 every punch is now two separate men: jab, body jab, cross, both hooks, the overhand, body hook, body cross and both uppercuts, at every range they land at. Each man stays on his own spot between moves; only the short body cross (red) and the short rear uppercut at Mid (red) still show the old picture.'] },
  { v: '0.572.1', date: '2026-11-28', items: [
    'With ?layers=1 the cross is now two separate men too (Mid and Inside, landed, blocked and missed, both sides): each man stays on his own spot, and the punch meets the face or the glove where the 3D take has it. Fix on that page: a man no longer stands in his old pose for a moment when a move plays the first time, and nobody is drawn a step off where he really stands.'] },
  { v: '0.571.1', date: '2026-11-27', items: [
    'Stay put has no slot of its own any more: it showed the same guard and picture as the GUARD moment beside it - two cards, one meaning. Your feet holding their ground lasts the whole beat, so it is now one green strap under the three moments: FEET, ALL BEAT: STAY PUT. The three moments are all your hands.'] },
  { v: '0.570.4', date: '2026-11-27', items: [
    'Dragging a move onto slot 2 or 3 when the slots before it are empty: the move still plays first (a beat has no empty moments), but the slot you dropped it on now says so and where it went, instead of moving it silently. Put another move in slot 1 first and it lands where you drop it.'] },
  { v: '0.570.3', date: '2026-11-27', items: [
    'The kicks page (kick.html) is built from the main page now, like the others: it gets the feint fix (a feinting lead hand guards nothing before its feint), the pull counter and the step fix. Every later rule fix reaches it too.'] },
  { v: '0.570.2', date: '2026-11-27', items: [
    'The strip shows your guard: a moment where no hand punches says which guard you hold (Lead high · Rear low, or Lead open before a feint) and shows your boxer holding it. Your guard is not a move of its own - every hand that is not punching stays where you set it, the whole beat, for free.',
    'Fix: when two or three moments showed the same picture, only one of them was drawn (the others were empty boxes).'] },
  { v: '0.570.1', date: '2026-11-27', items: [
    'The head-movement page (head.html) and the one-action page (one.html) now play by the main page\'s rules: the feint fix (a feinting lead hand guards nothing before its feint) and the pull counter (back off, and your next punch that beat lands +1) reach them. They are built from the main page now, so every later rule fix reaches them too. The kicks page follows when its measurement finishes.'] },
  { v: '0.569.10', date: '2026-11-27', items: [
    'A new trial page, mmc.html (the main page is unchanged): two places instead of three - Outside and the pocket. The jab is long range (no counter off it, and it stops his clinch). A back off from the pocket ends the beat and gives him the lead. The feint is a mode of a lead-hand punch: the small feint on its card.'] },
  { v: '0.569.9', date: '2026-11-27', items: [
    'The strip shows each moment as a picture: under its big word (FEINT, PUNCH, STAY PUT, GUARD...) your boxer does that move on a loop. What each hand and the feet do in that moment is in the tooltip.'] },
  { v: '0.569.8', date: '2026-11-27', items: [
    'The guard switches are picture cards too: one row of four - Lead high, Lead low, Rear high, Rear low - each showing your boxer holding that guard, with what it stops under it.'] },
  { v: '0.569.7', date: '2026-11-27', items: [
    'Your hand is picture cards: each card loops its move with your boxer alone (the other man cut away), small enough that every card fits - the ones that do not reach from here are dimmed at the end. The cost is on the top corner, the damage on the picture, the reach under the name. Point at a card for its words; the moving picture is the card itself now.'] },
  { v: '0.569.6', date: '2026-11-27', items: [
    'The strip reads like a sentence: each moment opens with one big word - GUARD, FEINT, PUNCH (and which punch), STEP IN, BACK OFF, STAY PUT - in the colour of the limb that does it. The Lead / Rear / Feet rows stay under it, smaller.'] },
  { v: '0.569.5', date: '2026-11-27', items: [
    'Animated cards: point at a card in your hand and a picture beside the hand plays that move - your boxer doing it at the range you stand at (a punch that does not reach here: at its nearest range). It goes away when you click or drag the card.'] },
  { v: '0.569.4', date: '2026-11-27', items: [
    'Steps no longer make a fighter jump. When you both step in (or both back off) in the same moment, each step is now drawn from where that fighter stands - yours, then his - instead of one step drawn from the wrong spot. When you back off and he cuts you off, his step in is drawn, not your back off.'] },
  { v: '0.569.3', date: '2026-11-27', items: [
    'Your cross thrown from Long (it falls short) no longer moves him: he was drawn a step back for that clip and jumped back to his spot after it. He now stays where he stands and only leans away from the glove.'] },
  { v: '0.569.2', date: '2026-11-27', items: [
    'Stay put is a card on the strip: it sits in the first free slot, bold, "holds your ground all beat", and the Stay put card in your hand carries that slot number like every other pick. It still takes no moment of its own: your hands keep every moment.'] },
  { v: '0.569.1', date: '2026-11-27', items: [
    'The Head row is gone from the old body view (?ui=body) on the main page: no head moves here, and the guard switches already say what each held hand stops. Head moves stay on head.html.'] },
  { v: '0.568.12', date: '2026-11-27', items: [
    'Your feint rule: a hand that feints guards nothing until its feint. The strip shows that hand as "open - feint coming", and the feint-then-overhand trick wins less often. The balance checks hold (8 of 9 on both test runs; the page had 7 and 8).'] },
  { v: '0.568.11', date: '2026-11-27', items: [
    'The two arms no longer look the same: each guard button says what it stops (lead High - jab and cross, lead Low - body punches, rear High - hook and overhand, rear Low - uppercuts), and the strip rows say what each held hand blocks.'] },
  { v: '0.568.10', date: '2026-11-27', items: [
    'The strip shows three rows in each moment, one per limb in the card colours: Lead, Rear, Feet. Every choice sits in its own row - your guards, Stay put, and each move in the moment it happens.'] },
  { v: '0.568.9', date: '2026-11-27', items: [
    'A hand of cards replaces clicking your boxer: two guard switches on top (lead arm and rear arm, High or Low), then your moves as cards - blue for the lead arm, red for the rear arm, green for the feet. Click a card or drag it onto a moment under the ring. Moves that cannot reach fold away under "Doesn’t reach", so the hand stays small when kicks and knees arrive. The old body view is still there with ?ui=body.'] },
  { v: '0.568.8', date: '2026-11-27', items: [
    'The strip lights up what you are choosing: open a hand or the feet, or point at one of its moves, and that part glows gold on the strip - its card, or its words in every moment (rear low, stay put). A pick flashes once and stays lit until you fight the beat.',
    'A back off at Long (no room to move) now says "stay put (no room)" on the strip, not "backed off".'] },
  { v: '0.568.7', date: '2026-11-27', items: [
    'On the strip, a moment with no action now reads in bold "Guarding", with your hands and "stay put" when you hold your ground, so every choice you made shows there.'] },
  { v: '0.568.6', date: '2026-11-27', items: [
    'The strip shows your whole boxer in each of the three moments: a moment with no action reads "guarding" with where your hands are and that your feet stay still, and an action card also lists your other hand and feet. Point at a slot to see what each held hand stops.'] },
  { v: '0.568.5', date: '2026-11-27', items: [
    'Play a local AI live: Gemma, a model running on this PC, waits on the match server. Open Play online, type your name, Find an opponent. It answers a beat in about 1.5 seconds. Add ?clock=5 to the address for the 5-second clock (the round clock stays off online: the server runs the rounds).'] },
  { v: '0.568.4', date: '2026-11-27', items: [
    'A round clock on the one-action page: 1 minute a round in real time, shown at the top. At 0 the bell rings - straight away if you are still choosing, or as soon as the beat being played ends. Think slowly and fewer beats get thrown. The Clock button switches both clocks off; any page can have it with ?round=60.'] },
  { v: '0.568.3', date: '2026-11-27', items: [
    'A decision clock on the one-action trial page (one.html): 5 seconds a beat, counted down on the Fight button; at 0 the beat is fought with what you chose. Switch it off with the Clock button at the top. Any page can have it with ?clock=5 in its address.'] },
  { v: '0.568.2', date: '2026-11-27', items: [
    'Your very first beat is guided: three short steps (a jab, your feet, fight), each lighting the one thing to click next. Shown once.'] },
  { v: '0.568.1', date: '2026-11-27', items: [
    'The range is named in big letters in the corner of the ring (LONG, MID, INSIDE), so you always see where you stand before you choose.'] },
  { v: '0.567.9', date: '2026-11-27', items: [
    'The strip under the ring has two sides now: your three moments on the left, his three on the right. His stay hidden until the beat is fought, then each one fills in as its moment plays, and every slot shows its result (lands, blocked, missed) at the instant the picture shows it. While you plan, his side shows what he did last beat, dimmed.' ] },
  { v: '0.567.8', date: '2026-11-27', items: [
    'Choosing a second move is clear now: after you pick a move the list of all your parts comes back, with the move in its row, so the next click is another hand or the feet. Each hand does one thing a beat, and the page says so.',
    'A move can be dragged from its list straight onto one of the three slots under the ring: it is chosen and put at that moment.',
    'The row of the part you just set lights up, and the feet card that means no step says so: Stay put (no step).' ] },
  { v: '0.567.7', date: '2026-11-27', items: [
    'A new page, Play online (online.html): type a name, find an opponent, and fight another player or an agent. Each beat you both choose before either sees the other.' ] },
  { v: '0.567.6', date: '2026-11-27', items: [
    'Every move name in the commentary is a link now: hover it for the facts of the card, click it to open that card (in your hand, or in his when the line is about him).' ] },
  { v: '0.567.5', date: '2026-11-27', items: [
    'Health, stamina, guard and ground are round gauges now, each with its icon and number: the lit arc is what is left, the gold part of stamina is what this beat will cost. A gauge that is low pulses.' ] },
  { v: '0.567.4', date: '2026-11-27', items: [
    'A new page, Famous exchanges (scene.html): four famous moments set with our switches and fought on the rules of the game itself - the counter right as he steps in, covering on the ropes, the feint that hides the right hand, the check hook. Each one then plays straight through.' ] },
  { v: '0.567.3', date: '2026-11-26', items: [
    'At the bell a new button, Replay round, plays the whole round again: every beat back to back with no planning pauses. Skip it at any time. It is there after the last round and after a stoppage too.' ] },
  { v: '0.567.2', date: '2026-11-26', items: [
    'His punches show the same three ranges when you mouse over one of his hands: lit where the punch reaches, framed where you both stand now.' ] },
  { v: '0.567.1', date: '2026-11-26', items: [
    'Every punch card now shows the three ranges (Inside, Mid, Long): the lit ones are where it reaches, the framed one is where you will be when it goes. Beside them its damage in red; its stamina cost stays in green.' ] },
  { v: '0.566.3', date: '2026-11-26', items: [
    'The dashed line from a limb to its panel no longer jiggles while the men bounce: it stays still, only the glow follows the limb.' ] },
  { v: '0.566.2', date: '2026-11-26', items: [
    'A held hand now says what it stops, in green under it (lead high: his jab and cross; lead low: his body punches; rear high: his hook and overhand; rear low: his uppercuts). Hover it for the whole rule.' ] },
  { v: '0.566.1', date: '2026-11-26', items: [
    'Under the ring: a strip with three numbered slots, one for each moment of the beat. Each card says what the move does and what it leaves open. Drag a card to another slot to change the order.',
    'A see-through blue copy of your boxer plays the moves you chose, in order, after every change and while the mouse is on the strip.',
    'The help box says in plain words how to choose moves: click a part of your boxer, then click the move.' ] },
  { v: '0.565.5', date: '2026-11-26', items: [
    'The game is called Puncher\'s chance on every page (it said Ring Switches).',
    'The comeback switch that carried the game\'s name by mistake is called "All in" and sits on its own trial page.' ] },
  { v: '0.565.4', date: '2026-11-26', items: [
    'Never still: while you plan, both men bounce lightly on the spot (feet where they stand, guard where it is); Fight stops it at once.' ] },
  { v: '0.565.3', date: '2026-11-26', items: [
    'Pick your moment: the opponent on that page now thinks ahead with a table made for the late step (it used the main page\'s).' ] },
  { v: '0.565.2', date: '2026-11-26', items: [
    'Every page: with three actions set, the last line under the ring ran off the bottom of the screen. The lines now sit in one row.',
    'Every page: this version number and the changelog.' ] },
  { v: '0.565.1', date: '2026-11-26', items: [
    'New page "Pick your moment": your step can come one moment later (a switch beside your order). Measured: the bouts stay balanced with it; a free wait anywhere did not.' ] },
  { v: '0.564.1', date: '2026-11-26', items: [
    'Inside is a real inside-fighting distance now (0.55 m, was 0.71 m): every picture at Inside was made again.',
    'Head moves and kicks keep the men at their distance at Long and Mid (43 jumps between pictures down to 8).' ] },
  { v: '0.562.1', date: '2026-11-25', items: [
    'The body view is the main page: point at a limb of your man to set it, at his to see what he can do.',
    'Punches, feints and the push off start and end where the men stand (33 jumps between pictures down to 2).',
    'Nothing is drawn on or near the fighters: readouts sit in the ring\'s corner badge and the side panels.' ] },
  { v: '0.561.1', date: '2026-11-25', items: [
    'A trial page with a comeback switch beside the clinch (now called "All in").',
    'Head movement page: its own pictures - the glove goes through the place the head was.' ] },
  { v: '0.559.1', date: '2026-11-24', items: [
    'Every picture is taken from your ring camera (one fixed camera, you in blue on the near side).' ] },
];
window.RS_VERSION = window.RS_CHANGES[0].v;
(function () { if (typeof document === 'undefined' || !document.getElementById) return;
  var put = function () { var b = document.getElementById('mute'); if (document.getElementById('rsver')) return;
    if (!b || !b.insertAdjacentHTML) {   /* S603 owner: "make everywhere (exe,html) to show what version is" - a page with no sound button gets a small fixed badge */
      if (!document.body) return;
      var a = document.createElement('a'); a.id = 'rsver'; a.href = 'changelog.html'; a.target = '_blank'; a.rel = 'noopener'; a.title = 'What changed in each version';
      a.textContent = 'v' + window.RS_VERSION;
      a.style.cssText = 'position:fixed;right:8px;bottom:6px;z-index:99999;font:12px system-ui,sans-serif;color:#cfc6b8;background:rgba(0,0,0,.55);padding:2px 7px;border-radius:4px;text-decoration:none;pointer-events:auto';
      document.body.appendChild(a); return; }
    b.insertAdjacentHTML('beforebegin', '<a id="rsver" href="changelog.html" target="_blank" rel="noopener" title="What changed in each version" style="margin-right:.6rem;font-size:.8rem;color:var(--muted,#9a9184);text-decoration:none;border-bottom:1px dotted currentColor">v' + window.RS_VERSION + '</a>'); };
  if (document.readyState === 'loading' && document.addEventListener) document.addEventListener('DOMContentLoaded', put); else put(); })();
