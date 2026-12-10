# CAREERMODES1 - ideas: what sits on the map, and two modes (S613 brainstorm, not a design yet)

Owner, 10 Dec (S613), on the career map picture:
- "how about something like this" (a painted top-down city map) -> look B, docs/careermap2/city.png.
- "we need events with variety , compare the run to other similar games" -> ops/research/TASK_RUNEVENTS1.md (the comparison
  and a first event set: docs/RUNEVENTS1_COMPARE.md, docs/RUNEVENTS1_EVENTS.md).
- "i expect ,gyms,tournaments,teachers and whatever else can fit , we can do a mode for career mode and andother for
  roguelike run . brainstorm for ideas" -> this page.

- "lets add more layers and make it feel like open world , try to make it travel anywhere in the world , example first
  tier is done in a big city , then in the country and then the whole world" -> ops/research/TASK_WORLDMAP1.md (three layers:
  the city, the country, the world; docs/WORLDMAP1_DESIGN.md and docs/worldmap1/).

Status: ideas only. Nothing here is measured, scored or built. Depth and balance are judged after the comparison lands and a
probe; fun only after it is played (CLAUDE.md). The run today: docs/CAREERMAP1_DESIGN.md (12 stops, 8 kinds, 8 bouts).

## 1. Places on the map (each is a decision, not a menu)

| Place | The decision | It costs | It gives | Mode |
|---|---|---|---|---|
| Gym of an art (boxing gym, Thai camp, wrestling room, BJJ academy, judo dojo, karate dojo, sambo club) | which art to grow | purse, the stop | mastery in that art, one of its cards, the second art | both |
| Teacher (old champion, cutman, film analyst, strength coach, a master of one move) | take his test now or come back stronger | a sparring goal ("land 3 body shots"), sometimes purse | ONE signature move or a lasting perk; he remembers you in the career | both |
| Tournament (one-night bracket of 3, grand prix, grappling-only open, boxing smoker) | enter, or walk past | health carried from fight to fight, no rest | a big purse, a rare card, a rank jump or a trophy item | both |
| Fight night / hard fight | the safe win or the ranked rival | health | purse, a card, rank | both |
| Belt exam | fight under that art's own rules | the stop, health | a real belt: the next tree row, a signature slot | both |
| Gear shop | which ONE item | purse | an item that changes the whole run (gloves, shin pads, mouthguard, a lucky robe) | both |
| Doctor / physio | heal now, or fight hurt | purse | health back; in the career: treat a chronic mark | both |
| Manager and sponsors | sign a deal with a demand | a condition ("win by knockout", "no decisions") | more purse a win; a broken deal costs rank or the sponsor | both |
| Short-notice offer | fight tomorrow as a late replacement | low health, no scouting | double purse, a rank jump | both |
| Back-room smoker | odd rules for cash | injury risk, no rank | cash, a rare card | run first |
| Bookmaker | bet on yourself at shown odds | purse at stake | purse | run |
| Camp abroad (Bangkok, Rio, the Caucasus, Tokyo) | travel to the best teachers of one art | purse, time (a season in the career) | that art's best cards and teachers; the school's edge | career first |
| Rival on the road | answer a callout, protect your coach, settle a grudge | varies | a grudge fight, a habit learned, a rival file | both |
| Home gym | (career) where you rest, teach, and who trains beside you | upkeep | rest, sparring partners, later: seminars for money | career |
| Road event ("?") | a small story with two or three choices | varies | varies | both |

## 2. Two modes on the same map

**Roguelike run** - one season, played in one sitting. The map draws a different set of places from the pool each time, so
two runs do not meet the same teachers, gyms and events. A champion waits at the end. It ends and you start again; only
unlocks carry over (arts, schools, teachers met, items seen). This is today's Gauntlet grown up.

**Career** - one fighter from 20 to retirement on ONE fixed country that stays: the same gyms, teachers who remember you,
tournaments on dates, rivals who age and move, the ladder and the belt (CAREERMAP1's living world). A season of the career can
be played as a run on the map; between seasons the world moves.

What they share: the fight, the cards, the places, the events. What differs: what is kept (unlocks v the fighter himself),
whether the map is drawn or fixed, and whether time passes.

## 3. Open (his call, or the study's)
- Which game's map he pictures (asked 10 Dec).
- Which mode is built first. My view: the roguelike run - it is one sitting, it is what the Gauntlet already is, and every
  place built for it serves the career later.
- How many kinds of place a single run shows (the comparison will say what similar games do).
- Items (gear) are a new system; they enter only with caps and a probe.

## 4. Feedback loops to cap before any probe
Tournaments (three purses in a row), sponsors (purse per win), the bookmaker (a repeatable gamble) and gear (permanent
bonuses) each feed winning with the fruits of winning. Each needs a cap in the design: one tournament a run, one sponsor at a
time, one bet a venue with a stake limit, a fixed number of gear slots. The events' loops and caps are in RUNEVENTS1_EVENTS.md.
