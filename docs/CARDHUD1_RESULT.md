# CARDHUD1 - the fight screen as mock-up v3 (S594)

The owner answered Q-S294-365 with "Yes, build it". `proto/twohands/fight4.html` is now **v0.594.2**. It follows mock-up v3 (`ops/previews/s591_cardart/mock/fight_screen_v3.png`), fitted into the 1920x945 stage.

## What is where on the screen
- **HUD (top, 0-165 px):** each man has his name, style, four bars with numbers (HEAD, BODY, STAMINA, GUARD) and his tags underneath (HEAD HURT, TIRED, SEEING RED, ON THE ROPES, DOWN n). The middle shows ROUND n OF 3, ten exchange pips (gold = done, white = now), the cards score and the lead label (YOUR LEAD / IRON LEADS). There are no portraits, because `proto/twohands/img/` has no painted portrait of our fighters. Nothing was generated.
- **Ring** (centre, drawn at 0.74 size, same pictures and scenes as before). Under it is the **range strip** CLOSE / MID / LONG, with the current range lit. Nothing sits on or beside the fighters.
- **RINGSIDE** (left of the ring): one line from the announcer after each exchange, built by `ringside(lines, names)` in `fight4_hud.js`. Under it, in small grey type, is the caption of the beat now playing (the old ring caption).
- **YOUR COMBINATION** (top left): the slots as small picture cards (numbered, cost and combo line), with the THROW button underneath showing its stamina. A warning line ("does not reach", "costs N, you have M") sits under the button. When he leads, his shown cards sit here as picture cards, his hidden ones face down. They turn over as he throws them. His feet and "Guard up" also show here.
- **HIS PICKS SO FAR** (right): his defences as bars with %, from `G.hab[HE].ans`. Below the bars are the read lines (he blocks where your first punch goes, he has seen it), his guard and stamina, and after-his-punch habits.
- **THE BEAT BOX** (middle band): "THIS / LAST EXCHANGE, BEAT BY BEAT". Your row is on top and his below, one column per beat in the order it happened. Each cell shows what was played (LEADS / THEN / TRADE 1ST / COUNTER ... and the card), the result word in green or red, and the roll. The last column holds AFTER (who leads next, why, the cause icon) and NOW (hurt / tired for both men). Everything v0.594.1 showed is kept: the feint beat, the Trade sharing a beat with the punch it raced, the punches NOT THROWN or STOPPED greyed with the reason. The word "answer" does not appear. The box stays on screen as the last exchange while you choose your next cards. The flat beat strip that sat under it in v0.594.1 is gone, because the box replaces it.
- **THE HAND** (bottom): one picture card for each punch, move, the Guard and the Feint. Each card has the picture, cost gem, order number, name, speed dots, kind and target, HIT / DAMAGE / CRIT / CRIT DMG boxes, and one effect line (combo, push, next punch crit). The rule's words are in the tooltip. A card you cannot play is grey with its reason on the bottom line. The Feint is the one plain card: purple, with the FX swap icon. When he leads, the answer cards take the hand's place in the same style: Block (high / low), Slip / Roll, Step back, Trade (with its punch buttons), Clinch, Take it. The reaction windows (counter, hurt, press) and the corner use the same cards.
- **COOLING DOWN pile** (right of the hand): drawn only when `TUNE.cd` is on. The cards on cooldown leave the hand and sit there with "back in N". With the switch off (the default) nothing is drawn.
- **Continue** after an exchange is a big button in the hand area (Space / Enter as before).
- Effects are unchanged: `fx.js` FX.moment on the stage.

## Decided along the way
- `cards/back-v1.png` is a **step-back** painting, not a card back. It is the Step back and Bank it picture. The face-down card is a CSS pattern with "?".
- `picks2/takeit.png` (the owner's picks folder) is used for Take it, and `picks2/upper.png` for the Uppercut (not upper_s594).
- Pictures load by id (`fight4_hud.js` ART map: hook, upper, over ...), so a CARDPOSE2 remake only needs a new `img/cards/<id>.webp`. The Body Cross shows the Body Jab picture.
- The old step-then-punches lead builder (used only with `moves:0`) is gone. `myLead` always runs the card builder, and with `moves:0` the move cards are grey ("0 moves at most").
- File sizes: fight4.html 375 lines (was 398), fight4_hud.js 105 lines, fight4_page_hud.py 76 lines.

## Tests (last line of each)
- RED first, on v0.594.1: `fight4_page_hud.py` -> `FIGHT4_HUD FAIL HUD missing: {"round": "", "pips": 0, "score": false, "bars": [4, 4], "range": 0}; lead hand: no picture on ['Jab', ...] ... never saw beats; never saw ring`
- `node proto/twohands/core/fight4_check.mjs` -> `FIGHT4_CHECK ok=105 bad=0` (no rule edits)
- `fight4_page_hud.py <out> 4` -> `FIGHT4_HUD ok; seen {'hud': 124, 'hand_lead': 44, 'hand_answer': 58, 'beats': 99, 'ring': 120}; page errors 0 []`
- `fight4_page_play.py <out> 1920 945 300 31` -> `FIGHT4_PAGE 1920x945 seed=31: bouts finished 9, ... stage {'w': 1920, 'h': 945, 'low': 939, 'scroll': False}, errors 0`
- `fight4_page_play.py <out> 1360 633 200 32` -> `FIGHT4_PAGE 1360x633 seed=32: bouts finished 6, ... stage {'w': 1286, 'h': 633, 'low': 629, 'scroll': False}, errors 0`
- `fight4_page_guard.py` -> `FIGHT4_GUARD ok; lowest pixel 939; page errors []`
- `fight4_page_moves.py` -> `FIGHT4_MOVES ok; lowest pixel 939; page errors []`
- `fight4_page_step.py` -> `FIGHT4_STEP ok; page errors []`
- `fight4_page_read.py <out> 8` -> `FIGHT4_READ ok; lowest pixel 939; page errors []`
- `fight4_page_corner.py <out>` -> `FIGHT4_PAGE_CORNER ok {...all six picks raised their bar...} []`
- `fight4_page_answers.py <out> 24` -> `ANSWERS shown=6/6 errors=0`

Notes on the tests:
- The page server on 8797 dropped twice during parallel runs (connection refused). Each test it broke was run again on its own and passed.
- `fight4_page_answers.py` got one selector-type update: its ring crop moved to the new ring box (`RING = {x 732, y 168, 456 x 216}`).
- The hud test ignores the `.fx-layer` overlay when it looks for the lowest pixel. That layer is clipped by the stage, and it already reached 1000 px on v0.594.1.
- Every selector the tests use is unchanged: `#cards .ac.click`, `.ac[data-id]`, `[data-ans]`, `[data-re]`, `[data-mv]`, `[data-guard]`, `[data-feint]`, `[data-rm]`, `#throw`, `#goon`, `#over`, `#again`, `#coming .pc`, `#coming .ttl`, `#habits`, `.lc`. `.bt` is gone with the flat strip. No test used it.

## Stills (1920x945, from the page, opened one by one)
All are in `E:/FightCamp/wt_tmp/CARDHUD1/hud/` (the hud test makes them again):
- `lead_built.png`: you lead with a Feint + Cross + Jab in the slots, the hand of picture cards, Left Hook / Check Hook grey ("does not reach from Long"), combo lines in gold.
- `answer_screen.png`: Iron throws. His Cross is shown and two cards are face down. The six answer cards have pictures, with the Block high/low, Slip/Roll and Trade buttons.
- `beats_after_trade.png`: the beat box after a Trade. TRADE Check Hook CRIT -11 head, his Body Jab MISSES, AFTER: you lead next (the critical hit), NOW: you head hurt, Iron tired.
- `beats_after_feint.png`: the beat box after your Feint. FEINT Cross / Held NO BITE, LEADS Jab BLOCKED / Block high STOPS IT, his Walks through it, AFTER: Iron leads next.
- `press_window.png`: CRITICAL, one more punch: the four FX badges in the combination place, the press cards with numbers, Bank it.
- Also `lead_screen.png` and `over.png`. At 1360x633: `E:/FightCamp/wt_tmp/CARDHUD1/play1360/lead_built_1360x633.png` (the tooltip shown beside a card).
- Checked on each: no card cut by the bottom (the hand ends at 939), no text on the fighters, card numbers readable.

## What is still not right
- The FX title of a lead change ("YOUR LEAD / THE CRITICAL HIT") now lands over the HUD names and bars for about a second. fx.js places it at the top of the stage, and I did not edit fx.js.
- In a trade beat, when his raced second punch was never thrown, the beat box can show the Trade in its own column with nothing under it in his row. That is the v0.594.1 column logic, moved unchanged.
- The ringside line between exchanges keeps the last exchange's line while the press / hurt windows of the new exchange play. It changes when the exchange ends.
- The lead hook, uppercut and overhand pictures are the ones CARDPOSE2 will remake.
- The owner closes the visual gate by playing.

CARDHUD1 DONE
