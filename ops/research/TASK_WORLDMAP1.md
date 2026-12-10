# TASK WORLDMAP1 - three layers of map: the city, the country, the world (S613)

Kind: design map + three pictures (no game code, no rules change). Seat: Antigravity (docs-only worktree). Discipline: world and
progression design for a deckbuilder; a code-drawn painted map.

## Why
The owner (S613, after the painted city map docs/careermap2/city.png and the ideas page docs/CAREERMODES1_IDEAS.md): "lets add
more layers and make it feel like open world , try to make it travel anywhere in the world , example first tier is done in a
big city , then in the country and then the whole world". Earlier the same day: "i expect ,gyms,tournaments,teachers and
whatever else can fit , we can do a mode for career mode and andother for roguelike run" and "we need events with variety".
The game is PUNCHER'S CHANCE (never "MMA Duel" / "Ring Switches"): one fighter, card duels, arts (boxing, kickboxing, Muay Thai,
wrestling, BJJ, judo, karate, sambo ...). Read ops/research/CRITIC_PACK.md first for the whole game (grep, do not read it whole).

## Prior research (read, do not redo)
- docs/CAREERMODES1_IDEAS.md - the places that can sit on a map and the two modes (roguelike run, career).
- docs/RUNEVENTS1_COMPARE.md, docs/RUNEVENTS1_EVENTS.md - the run compared with 13 games; 28 road events and their caps.
- docs/CAREERMAP1_DESIGN.md - the career, the ladder, the 12-stop run. docs/ARTS_SCOPE_S601.md is NOT in this copy: arts have
  home countries (Thailand Muay Thai, Brazil BJJ, Japan judo / karate, Russia sambo / wrestling, USA boxing / wrestling, ...).
- docs/careermap2/city.html - the LOOK to keep: a painted top-down map drawn entirely by canvas code (sea, coast, fields,
  walled districts with roofs, a road, stops as signs, our own hover panel). Copy its drawing helpers; do not use any image,
  map tile, download or generator. docs/careermap2/city.png is its render.

## What would a human do?
An open-world designer gives each layer its own reason to exist: the city teaches the game and holds the first gyms and halls;
the country adds travel, regional styles, tournaments and rivals; the world adds the homes of the arts and the belts. He says
what unlocks the next layer, what travel costs, what stays open behind you (you can always go back), and he keeps every layer
readable in ten seconds.

## Prefab check
No download (no map data, no tiles): coastlines are hand-written simplified polygons in the page's code, recognisable not
exact. Real cities and countries may be named; fighters, gyms, teachers and promoters are fictional.

## Do
1. THE LAYERS (docs/WORLDMAP1_DESIGN.md, under 300 lines, plain words): for the city, the country and the world -
   what places it holds (from the ideas page: gyms of each art, teachers, tournaments, fight nights, belt exams, gear shop,
   doctor, manager and sponsors, smokers, camps abroad, rivals, road events), how many of each, what a player does there in a
   session, what unlocks the next layer (ladder rank, belts, money, a win), what travel costs (money, health, time in the
   career), what stays open behind him. Say how each layer works in BOTH modes: the roguelike run (a fresh draw of places, one
   sitting - maybe one layer a run or all three shortened) and the career (one fixed world that stays and ages). A table of
   every place kind x layer x mode. "Travel anywhere" must be true on the world layer: say what is on at least 10 named
   places in the world and why a player would go there (the home of an art, a belt, a teacher, a tournament).
2. THE NUMBERS THAT KEEP IT SMALL: how many places a session shows at once, how long each layer lasts (fights), and what is
   left out of a first version. This project builds small: name the smallest first version that still feels like a world.
3. THREE PICTURES, each a 1920x1080 page in docs/worldmap1/ in city.html's look and layout (top bar, map on the left 1400 px,
   a right column for the next choice): city.html may be reused as layer 1 with gyms / a teacher / a tournament / a gear shop
   added as signs; country.html (a country with 6 to 9 cities and the places between them, the route travelled so far, where
   you can go next); world.html (the continents, 10 to 14 places, the homes of the arts, sea and air routes, what is locked).
   Every sign has a hover panel in the page's own style (name, what you decide there, cost and gain). Little text on the map.
   You cannot render: write the pages so they open with no network and no missing file (fonts and the four fighter pictures
   are in this copy at the same relative paths city.html uses).

## Feedback loops
Travel that pays more than it costs (go abroad -> better teachers -> more wins -> more money -> go abroad) needs a cap: a
travel cost that rises with distance, a limit on camps a season, teachers who teach one thing once. Unlocking a layer early
(skip the city) must not skip its fights' rewards. List each loop the layers open and its cap. One-rep trial: walk one
career season and one roguelike run through the three layers in a table and show the totals stay inside RUNEVENTS1's caps.

## Not allowed
No fun / PLAY score, no fun words (balance and depth only before it is played). No code outside docs/worldmap1/*.html and no
other file than docs/WORLDMAP1_DESIGN.md. No terminal command, no app, no download, nothing opens on the owner's screens. Do
not commit. Plain words; quote the owner verbatim.

## Output
docs/WORLDMAP1_DESIGN.md, docs/worldmap1/city.html, docs/worldmap1/country.html, docs/worldmap1/world.html. End your report
with what unlocks each layer, the place counts per layer, the smallest first version, and `WORLDMAP1 DONE`.
