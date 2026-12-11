# TASK ARTDECKS1 - four new fighters, one per art, each with a full deck: Muay Thai, Judo, Karate, Sambo (S616)

Kind: design (part A) then probe (part B; engine keys + content + measurement). Model: part A Antigravity (free seat, design +
data), part B Arena or a PC console worker (node only). Discipline: the Puncher's Chance JS engine (proto/mmaduel/engine), the
KD20 instrument.

## Why (the owner, word for word)
Asked "how are knees, elbows going ? will we have full decks soon ?", told the arts were ordered after the 2-hour .exe:
**"its ok to change the order"** (S616, 11 Dec; ledger D-S616-ARTS; CLAUDE.md "ARTS AND SCHOOLS ... ORDER CHANGED"). His earlier
answers stand: **"All fourteen arts"** (Q-S294-405), **"Country and flag"** for a fighter's school (Q-404), **"Yes, real belts"**
(Q-406). Today the game has four fighters (Pressure Boxer, Range Kickboxer, Chain Wrestler, BJJ Technician), 22-24 cards each,
75 different cards. This task adds the next four arts as four new fighters on the same engine and rules (LIVE 1.9 / TEST 2.1:
an MMA bout, the cage, the ground ladder), each with a FULL deck.

## Part A - the design (Antigravity) - write only the files under OWNS, run no terminal command
Read: proto/mmaduel/engine/content_v19.json (the four fighters: stats, art, signature, traits, decks; the 75 cards and their
fields), proto/mmaduel/engine/clinch1/content_cardsonly.json and docs/CLINCH1B_RESULT.md (the knees, elbows, cut and ground-elbow
cards that exist, OFF), docs/allcards/rulebooks/ours.md (the rules in words), docs/ARTS_SCOPE_S601.md sections 3 and 5 (the
shared skeleton; the six pilot schools by country), proto/mmaduel/engine/v15s/sig.mjs (the four signature meters: COMBO, CHOP,
CONTROL, THREAT).
For each of the four arts write:
1. The fighter: name (plain English style name, like "Range Kickboxer"), art id, country + flag (his "Country and flag": Thailand
   for Muay Thai, Japan for Judo, Japan or Okinawa for Karate, Russia for Sambo - the kit words describe that country's training
   tradition), the eight stats 1-5 (sum within +-1 of the four existing fighters'), an edge and a gap in one line each.
2. Its signature: reuse one of the four meters with the art's own numbers, OR name a new one in the same shape (fills on one
   event, cap 3, pays one plain effect) - say which and why. Muay Thai's should live in the clinch (knees from the tie-up).
3. The FULL deck: 22-24 card ids, like the existing decks. Prefer existing cards (the 75 + the cards-only clinch set). A NEW card
   only where the art needs a move the engine has no card for (a hip throw, a foot sweep, a reverse punch, a spinning heel kick,
   a knee bar), written in the SAME card schema as content_v19.json with every field filled from the nearest existing card of
   its family (cost_ap, cost_stamina, dmg, hit_bonus, legal_ranges, source_positions, destination positions, attack_family,
   timing, rarity) and a one-line reason for each number. At most 6 new cards an art. No new card KIND, no new rule.
4. A one-line real-sport source for each art's core moves (a rulebook or a federation page; mark [checked] only if you read it).
Files: docs/ARTDECKS1_DESIGN.md (the four fighters, decks, new cards, sources, a table "deck v the existing four: where it should
win, where it should lose") and proto/mmaduel/engine/artdecks1/content_arts.json (data only: {"fighters": {...}, "decks":
{"v15": {...}}, "cards": [...]} - the four new fighters, their decks, the new cards).

## Part B - wire and measure (Arena or a PC console worker; after part A is merged)
1. A loader artdecks1/load_ad.mjs: TEST 2.1 (as wrestle0/load_wr.mjs builds it) + content_arts.json when `rules.artDecks` is on;
   off = byte-identical bout logs (check_artdecks1.mjs proves it on 16 seeded pairings, LIVE 1.9 and TEST 2.1).
2. One-rep trial: 50 bouts Muay Thai v Boxer and Judo v BJJ, the log read by eye.
3. THE FULL FIELD: the eight fighters, 64 ordered pairings x 300 bouts (seat swaps as KD20), the premiums, the fixed-plan grid
   SEARCH for each new deck (memory S600: a pass needs a search for the best fixed plan).
4. Bars: each new fighter 42-58% against the field (pilot band) and 45-55% for the old four; no fighter beats all seven; no
   pairing side above 65%; finishes 45-62%; the Read premium at least 8; each new deck's best fixed plan at most 60%; each new
   card played in 5%+ of its owner's turns where legal. A fighter that fails gets at most TWO re-sizing rounds (stats or card
   numbers, never the bar), then it is reported failed with what was tried.
5. Two fresh critics (Claude runs them; CRITIC_PACK + CRITIC_ACCESS): DEPTH and BALANCE only (nothing played). Bar: DEPTH 7.
No page, no game screen, no picture in this task: a fighter that passes goes to his board first.

### Arm 2 - the owner's idea: the kind of fighter defined by perks and traits (S616, 11 Dec)
His words: **"what if the different kind of fighter is defined by perks and traits"**. Part B measures BOTH forms of the same
four arts, same fighters' stats, same instrument, same seeds:
- ARM 1 FULL DECKS: part A's 22-24 card decks.
- ARM 2 TRAITS: one SHARED pool (the cards every fighter may draw: the basics plus the commons all four existing decks share -
  list it), plus each art's OWN small set (6-8 cards nobody else gets: the Thai knee and elbow, the judo hip throw, the sambo knee
  bar ...), plus 2-3 TRAITS an art: passive rules with a VISIBLE trigger and one plain effect (e.g. "a knee from the clinch
  marks a cut"), cap 3 where they stack, each its own key. Part A writes the arm-2 sets and traits too (section "Arm 2" of the
  design page; data under "arm2" in content_arts.json). His character-sheet perks (docs/NWMAP1_OWNER_MAPPING.md, measured in
  NWMAP1) are NOT part of this arm: arm 2 is the art's identity, perks come with levels.
- Bars for both arms as in step 4, plus: each art is told apart by a blind reader of 20 logs at 80%+ (does the art read as
  itself), and the card count to balance (arm 1 v arm 2) in the result's first table.

## Feedback loops
- A new art's signature meter -> its pay -> wins -> nothing outside the bout (no campaign yet): capped by the meter's cap of 3.
- New cards that return or draw (if any) -> more of the same card: once a turn, as the pair returns of RULEIDEAS1 B.
- The cards-only clinch set enters with Muay Thai: clinch share -> knees -> cuts (TKO - CUT): stop a run if TKO - CUT passes 8%
  of bouts or clinch turns pass 30%.
One-rep trial before every full run (part B step 2).

## Not allowed
No change to LIVE / TEST rules files or to content_v19.json; the arts live in your own files behind `rules.artDecks` (off).
Node only: no Godot, no .gd file, no picture. Never delete, skip or loosen an existing test or check. No fun words. Part A writes
only its two files. Commit by explicit paths, push the branch, never merge.

## Contract
- OWNS: docs/ARTDECKS1_DESIGN.md, proto/mmaduel/engine/artdecks1/ (content_arts.json, load_ad.mjs, run / tables files),
  proto/mmaduel/engine/check_artdecks1.mjs, docs/ARTDECKS1_RESULT.md, docs/artdecks1/
- RED_TEST: proto/mmaduel/engine/check_artdecks1.mjs (artDecks off = byte-identical logs on LIVE 1.9 and TEST 2.1; every new
  deck has 22-24 legal card ids that exist; every new card carries every field of the schema; red before the layer exists)
- REGRESSION: `node proto/mmaduel/engine/check_kd20.mjs`, `node proto/mmaduel/engine/check_rulebook2.mjs`,
  `node proto/mmaduel/web/check_web.mjs`
- VISUAL: no (part B's tables; pictures come after his board)

## Result
Part A: docs/ARTDECKS1_DESIGN.md (both arms), last line `ARTDECKS1A DONE`. Part B: docs/ARTDECKS1_RESULT.md opening with ONE plain line for
the owner (which of the four new fighters hold their own against the four we have), the field table, each bar PASS / FAIL with
the bouts behind it, the critics' table, `RESULT:` lines; last line `ARTDECKS1 DONE`.

## Prior research
docs/ARTS_SCOPE_S601.md (sections 3, 5, 7), docs/CLINCH1B_RESULT.md + ops/research/CLINCH_SCOPE_S614.md (the clinch cards'
known faults: BJJ v Wrestler 63, finishes 61 - a Muay Thai deck inherits them), docs/KD20_RESULT.md (the instrument),
docs/allcards/rulebooks/ours.md, docs/DECKREF1 workbook lessons (docs/deckref/LESSONS.md), memory S606: we are building a
deckbuilder - judge a deck as a deck, never by fit to the gym sim.

## What would a human do?
A card-game designer adding four fighters to a working fighting card game builds each deck mostly from the cards the game already
has, adds only the handful of moves that make the art itself (a judo throw, a Thai knee from the clinch), and plays all eight
against each other before anyone draws a picture.

## Prefab check
None to take: the engine, its cards and the instrument are ours. Real-sport rulebooks only as sources for which moves an art has.
