# HUDMOCK2 - the fight HUD he picked: A (broadcast) as the base, with C's beat-by-beat row (S596)

## The pictures
- ops/previews/s596_hud/hud_ac.png - 1920x945 (his browser window)
- ops/previews/s596_hud/hud_ac_1080.png - 1920x1080 (the game's window, what GODOTFIGHT1B builds to)
- Built by ops/previews/s596_hud/make_hud2.py (hud_ac.html / hud_ac_1080.html beside them). It uses the s595 art and
  hud.css in place (ops/previews/s595_hud: pair_idle.png, bg/*-v2.png) plus the card pictures in proto/twohands/img/cards.
  No new art. Playwright headless (Edge), nothing opened on a monitor.

## From A (broadcast)
- The ring fills the top of the screen; the two men in the middle with nothing on or near them.
- The TV score bug: SILK 9 | ROUND 2 OF 3, 2, EXCHANGE 4 OF 10 | 10 IRON, and the YOUR LEAD tab under it.
- A name plate a man on the ring's lower edges: name + style, HEAD and BODY bars (word + "65 / 122"),
  STAMINA and GUARD as word + number + "of N", the chips (FEINT READY, TIRED).
- The hand along the bottom, A's cards (picture, cost gem, SPEED + target, HIT % and DAMAGE as word + number;
  Guard shows STOPS HIS TRADE %), the combination slots and the THROW button on the left.

## From C (the corner's table)
- The beat-by-beat row of the last exchange, moved in where A had its one-line ticker, full width under the ring:
  columns BEAT 1 / BEAT 2 / BEAT 3 / AFTER, one row YOU and one row IRON; each cell = the card picture, who did what,
  the result as a word (MISSED / LANDS / FAILED / NO COVER / TIRED / HE MISSED BIG) and its number.
- Not taken from C: the side sheets, the corner's advice, HOW HE ANSWERS, the THIS COMBINATION boxes (A's layout has no
  room without shrinking the ring, and the pick was A as the base).

## What I changed after looking
1. Every number got its word: the judges' scores carry JUDGES; the cost gem on each card carries STAMINA under it;
   the range pills carry RANGE; C's "91, needed 54" became "rolled 91, needed 54"; the slot card reads
   HIT 76% / DAMAGE 6 (was "76% · 6 dmg"); C's "NO COVER a hook" became "NO COVER nothing to slip"; the AFTER cells say
   "2 of 3 missed" and "STAMINA 3 of 22"; the button says "costs 3 stamina".
2. First render: the YOUR LEAD tab sat on the men's heads and gloves at 945 - the men now start at y=132 (under the tab)
   and end above the range box (945: 316 px tall; 1080: 412 px).
3. The slot card's "HIT 76% · DMG 6" wrapped its last digit to a third line - split into two lines.
4. The first STAMINA label under the gem was 8 px (too small) - now 11 px gold on dark.
5. Ring height: 512 px at 945, 620 px at 1080; the beat row is 138 px at both; the cards are 226 px tall at 945 and
   252 px at 1080. The script checks every element against the screen edge and the text boxes for clipping: 0 and 0 at
   both sizes.

## For the main session
- The plates overlap the ring corners at both sizes (as in A); the men stay clear between them.
- The range box sits under the men's feet (about 16 px gap at 945, wider at 1080).

HUDMOCK2 DONE
