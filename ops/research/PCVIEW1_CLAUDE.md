# PCVIEW1 - Claude: which camera view for Puncher's Chance (S578)

Method (owner S578: "for searching use simple google search or dola do not waste arena"): two Google AI Mode questions in
the built-in browser pane + Claude's web search; every review number re-read on the Steam page itself. Dola's answer
(SQ349) is the second opinion when it lands. Quotes are short and come from the AI summary of Steam reviews: treat them as
the gist, not checked word for word.

## The closest games (view, Steam reviews checked 2026-11-28)
| Game | View | Steam (English, all time) | What players praise about the view |
|---|---|---|---|
| Into the Breach | isometric, 8x8, fixed camera | 93% of 12,771 | the whole board readable "like a chess puzzle"; every enemy attack drawn on the tiles before it happens |
| Tactical Breach Wizards | isometric rooms | 97% of 10,620 | clear target previews, rewind, knockback through windows feels big |
| Fights in Tight Spaces | isometric grid + action close-ups, HUD-free replay | 91% of 2,476 | readable enemy intentions; the replay shows the kicks and ring-outs like a fight film |
| Shogun Showdown | side view, one lane | (not checked) | no tile doubt at all; hit-stop and screen shake make strikes punchy (Polygon) |
| Hoplite (mobile) | top-down hex, one screen | not on Steam | nothing hidden; lunges and bashes snap from tile to tile |
| Turn Based Boxing Tactics | pixel art, ring | about 15 reviews | too small to learn from |

## What reads best, what feels best
- READING the board: top-down and small fixed isometric boards both win; isometric wins when height matters. A ring is
  flat, so height never matters - the only thing that can hide in our ring is one fighter behind the other.
- FEEL (the punch landing, the knockdown): every praised game gets it from a moment, not from the board camera - a close-up
  or replay (Fights in Tight Spaces), hit-stop + shake (Shogun Showdown), big knockback (Breach Wizards).

## Complaints we must not repeat
1. Tiles or units hidden behind tall things (players toggle transparency or hover blind).
2. Camera rotation chores and 90-degree snaps that confuse which way is "forward".
3. Diagonal grids that fight the arrow keys.
4. A pulled-back camera makes melee look like small floaty swipes.

## How we do better, for a boxing ring
1. ONE fixed camera, never rotates; blue always on the same side (our south=blue rule already).
2. A small board: about 7x7 tiles inside the ropes, so the men stay big (complaint 4). Ropes and posts low and see-through.
3. Plan arrows on the tiles like Into the Breach: your two planned steps, sideways included (circling, cutting off), drawn
   before ROLL; his appear as each exchange turns over.
4. The exchange zooms in by itself on a landed big shot (1.5 s, the same close-up as Kalli's K-FIGHT3D1 rule), then back
   out; hit-stop on contact. The board view never has to carry the impact.
5. Clicks are on tiles, never on diagonal keys.

## Recommendation
BOTH, from one camera: an isometric board for planning (high angle, about 50-60 degrees, so neither man hides the other),
and the automatic push-in on the punch for the feel. A pure 90-degree top-down view loses the boxers themselves - from
straight above a punch is a short line from a shoulder; it is only worth one mockup to show him the difference.

COST: our fight pictures are rendered from 3D at one camera (S559 #16). An isometric ring needs each move rendered facing
the way the man can face on the grid (at least 4 directions; sideways steps add the walk-side clips). That is a render job,
not an art job - the models and clips stay the same - but it restarts the picture set.

NEXT: Ludo draws two mockups (isometric 7x7 ring + high-angle top-down, two fighters, the planned-step arrows) for him to
compare.

Sources: Steam pages store.steampowered.com/app/590380 (Into the Breach), /app/1265820 (Fights in Tight Spaces),
Tactical Breach Wizards Steam page (via AI Mode), /app/2990450 (Turn Based Boxing Tactics); Polygon "Shogun Showdown is a
lesson in positioning" (2024-10-31); PC Gamer Fights in Tight Spaces review; Reddit r/IndieDev thread on tactics cameras.
