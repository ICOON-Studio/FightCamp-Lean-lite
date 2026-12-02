# CARDHUD1 - the fight screen as mock-up v3: picture cards, the new HUD, the beat box (S594)

Kind: build
Model: claude-opus-5-5
Discipline: boxing (Puncher's Chance, the open exchange the owner plays).
Read first: ops/research/WORKER_S566.md (how a console worker works here: commits by pathspec, no questions, nothing on the
monitors, the watchdog before heavy runs, version.js rules).

## The owner's word
Board question Q-S294-365, "Fight screen v3: announcer and beat-by-beat box back, cooldown pile added. Build it like this?"
-> "Yes, build it". THE SPEC IS THE MOCK-UP: `ops/previews/s591_cardart/mock/fight_screen_v3.png` (open it) and its source
`ops/previews/s591_cardart/mock/fight_screen_v3.html` (structure, sizes, colours). Numbers in the mock are examples.

## What to build on `proto/twohands/fight4.html` (v0.594.1 today - read the top of `proto/twohands/version.js`)
1. TOP HUD as the mock: each man's name + style, his four bars (head, body, stamina, guard) with the numbers beside them,
   his tags (HEAD HURT, TIRED ...) under his bars; in the middle ROUND n OF 3, the exchange pips, the cards score, the lead
   label. Portraits: only if a painted portrait of OUR fighter exists in the repo (`proto/twohands/img/`); else no portrait
   (do not generate one). The ring picture stays where the mock has it, the range strip CLOSE / MID / LONG under it (lit =
   now). Nothing on or beside the fighters (owner S562).
2. RINGSIDE (the announcer, mock left of the ring): ONE short line after each exchange, made from that exchange's log lines
   (who led, the big thing: a crit, a slip that took the lead, a hurt, a knockdown, a feint that bit, a hold warned). Plain
   words, at most ~16 words, no numbers. A pure function `ringside(lines)` in a new file `proto/twohands/fight4_hud.js`.
3. YOUR COMBINATION top left (mock): the slots as small PICTURE cards (1, 2, 3, 4), the THROW button under them with its
   stamina. His shown cards (when he leads) in the same place, his hidden ones face down.
4. THE HAND at the bottom (mock): one PICTURE card a punch, a move, the Guard and the Feint - picture on top, name, speed dots
   (v0.594.1 `pips()`), kind and target, then HIT / DAMAGE / CRIT / CRIT DMG in boxes, the cost gem top right, one line of
   effect (combo, push ...) at the bottom; the words that explain a rule go to the tooltip (owner S591 "this is not how games
   explaint things"; S593 effects not sentences). A card you cannot play is greyed with its reason in one short line. When
   he leads, your answer cards (Block, Slip / Roll, Step back, Trade, Clinch, Take it) take the hand's place in the same
   picture-card style.
5. THE BEAT BOX (mock middle, "LAST EXCHANGE, BEAT BY BEAT"): two rows, one a man, a column a beat, in the order it
   happened - what each man did in that beat (lead, the defence that met it, the trade, the counter), the result word in
   green (good for you) / red (bad for you) with the roll, and the last column AFTER: who leads next and why (with the
   cause icon), and NOW: hurt / tired. Keep everything v0.594.1 shows in its two rows: the feint beat, the Trade sharing a
   beat with the punch it raced (TRADE 1ST / 2ND), the punches NOT THROWN greyed with why. No word "answer" (owner S593).
6. HIS PICKS SO FAR (mock right): his defences as short bars with %, from `G.hab[HE].ans` (today's "What he did so far").
7. COOLING DOWN pile (mock right of the hand): ONLY when the cooldown switch is on (`TUNE.cd`; it is OFF today) - then the
   cards on cooldown sit there with "back in N". When it is off, nothing is drawn there.
8. Effects stay as v0.594.1 wires them (`fx.js`: FX.moment on the stage). Version line + changelog in version.js
   (0.594.n, newest first; no apostrophe inside a string - run `node --check proto/twohands/version.js`).

## The pictures
Card art = `ops/previews/s591_cardart/picks2/<id>.png` (the owner's picks: jab, stiff, cross, hook, check, rhook, upper,
over) and `ops/previews/s591_cardart/cards/<id>-v1.png` for the rest (bjab, bhook, guard, stepin, back, circle, blockhigh,
blocklow, slip, roll, clinch, takeit, back-v1 = the face-down back). Convert each to `proto/twohands/img/cards/<id>.webp`
(Pillow, 360 px wide, quality 82) - card ids as `CARDS` in fight4_rules.mjs (hook = Left Hook, check = Check Hook,
rhook = Right Hook, bhook = Body Hook, upper = Uppercut, over = Overhand, stiff = Stiff Jab, bjab = Body Jab, bcross = Body
Cross: use bjab's picture until it has its own; feint: no picture - a plain purple card with the FX `swap` icon). The lead
hook, uppercut and overhand pictures will be remade later (CARDPOSE2): load by id so a new file drops in.

## Keep working
- Every rule, number, tooltip and click path of v0.594.1. The page tests use selectors - keep them, or update the tools
  you own so they test the same thing: `#cards .ac.click`, `.ac[data-id]`, `[data-ans]`, `[data-re]`, `[data-mv]`,
  `[data-guard]`, `[data-feint]`, `[data-rm]`, `#throw`, `#goon`, `#over`, `#again`, `#coming .pc`, `.lc`, `.bt`.
- Files under 500 lines each: move the card and beat-box drawing into `proto/twohands/fight4_hud.js` (plain functions
  that return HTML; imported by the page's module).
- The stage is 1920x945 scaled to the window: nothing below 945, no scroll, at 1920x945 and 1360x633.

## Tests (run each, paste its last line in the result page)
Watchdog before each (`powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once`; RED = wait).
Page server: 127.0.0.1:8797 (if down: `python proto/cardgame/serve.py 8797 twohands` in a terminal tab).
- `node proto/twohands/core/fight4_check.mjs` -> `FIGHT4_CHECK ok=105 bad=0` (no rule edits)
- `python proto/twohands/tools/fight4_page_play.py <out> 1920 945 300 31` and `<out> 1360 633 200 32` -> errors 0, scroll False
- `fight4_page_guard.py <out>`, `fight4_page_moves.py`, `fight4_page_step.py`, `fight4_page_read.py <out> 8`,
  `fight4_page_corner.py <out>`, `fight4_page_answers.py <out> 24` -> each ok / errors 0
- RED first: before you change the layout, write `proto/twohands/tools/fight4_page_hud.py` (headless Edge, 1920x945, real
  speed one bout): it fails on today's page and passes when the HUD, the picture hand (an <img> on every hand card that
  loads), the beat box with two rows and the ringside line are on screen, nothing below 945.

## VISUAL GATE
Stills at 1920x945 from the page itself (the hud test's shots): the lead screen, the answer screen, the beat box after a
trade and after a feint, the press window. Open EVERY still with your file tool before you say done; check no card cut by
the bottom, no text on the fighters, cards readable. The owner closes it by playing.

## Prior research
`ops/research/FIGHT4CLEAR1_S593.md` (his marks the page answers), `docs/ANSWERPICS1_RESULT.md`, memory notes: plain facts
on cards (S582), numbered slot strip (S566), nothing near the fighters (S562), effects not sentences (S593).

## What would a human do?
Look at Slay the Spire / Monster Train / Balatro hands: picture on top, cost gem, one effect line, numbers big, rules in the
tooltip; the last turn as a readable log of icons.

## Prefab check
No library: plain HTML/CSS like the page today; the mock's own CSS is the starting point.

## Contract
OWNS: proto/twohands/fight4.html, proto/twohands/fight4_hud.js, proto/twohands/version.js, proto/twohands/img/cards/,
proto/twohands/tools/fight4_page_hud.py, proto/twohands/tools/fight4_page_*.py (selector updates only), docs/CARDHUD1_RESULT.md
RED_TEST: proto/twohands/tools/fight4_page_hud.py (red on v0.594.1)
REGRESSION: the page tests above, fight4_check 105
VISUAL: the five stills, opened

## Done
`docs/CARDHUD1_RESULT.md` (what plays where, each test's last line, the stills listed with one line each, what is still
not right), last line `CARDHUD1 DONE`. Commit your files by pathspec and push. Do not edit `proto/twohands/core/`.
