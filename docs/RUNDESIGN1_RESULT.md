# RUNDESIGN1 - result: the design behind the fight (S591, 2026-12-02)

Brief: `ops/research/TASK_RUNDESIGN1.md`. Console worker, Opus 5.5. No code, no page, no rule changed.
The map: `ops/research/RUNDESIGN1_MAP.md`. The mock-up: `ops/previews/s591_rundesign1/fight_week.html` / `.png`
(1920x1080, opened and checked: nothing cut by the bottom, choice cards, no key / value rows).

Read before writing: CRITIC_PACK.md (sections 1-4), GENRE1_DOLA.md, GENRE1_CLAUDE_S586.md, PCSTEAM1_DOLA.md,
PCSTEAM1_DOLA_2.md, PCSTEAM1_ZIVA.md, FIGHT4_S590.md, COOLDOWN1_SLIPEND1_S591.md, DESIGN_CARDGAME_SCOPE.md (3.7, 3.8 and
the round 6 ladder), the S592 block of NEXT_SESSION_PROMPT.md, the S578 design
`docs/superpowers/specs/2026-11-28-punchers-chance-steam-design.md` (section 6, the whole game for the older fight), and
`fight4_sim.mjs n=1 seed=30 level=1 ids=silk,iron log=1`.

## 1. The three structures

| | (a) THE ROAD - a run of bouts with picks between | (b) A CAREER - one fighter who grows | (c) THE STABLE - a gym that owns several fighters |
|---|---|---|---|
| 30 minutes | 3 bouts (about 8 minutes each) and three short weeks; a whole road (7 bouts) is about an hour, saved between bouts | 3 bouts and the weeks between; a career is 20-40 bouts over many evenings | one bout of one fighter and the week of all of them (who trains, who rests, who fights) |
| between bouts he decides | who to fight (3 offers), how to prepare (1 of 3 week cards), what goes when the hand is full, a sharpening after a rung | the same, plus long-term growth: attributes, money, which belts to chase, when to retire | which fighter fights, who spars whom, the gym's money, signing and releasing |
| he keeps when he loses | the road goes on (3 losses end it); the record book and unlocks across roads | everything: the career goes on with a drop in rank and a hurt | the gym; one fighter's loss is one of several |
| why he starts again | a new fighter or road to win, a rival named in the book, different offers each road | he does not start again - he goes on; a new career for a new style | a better fighter to sign |
| closest games | run deckbuilders (one card added between fights; a short completable run); a perfect-information short-run tactics game (no hurt carried, unlocks only) | a boxing career sim with a day planner; a text boxing sim of camps and ratings | a fantasy football league with a roster that is hurt and grows; a mercenary-company sim |
| NOT taken from them | random card draws (our fight has no deck and that is why it reads); a whole new deck per run (we keep the style's grammar); difficulty that only adds numbers | stat bloat over a long career (the complaint Dola's study found most); a day planner of chores | permanent death; a roster to manage before the fight is fun |
| cost on what exists | smallest: one wrapper page and a road state; fight4 reads a hand list, attributes and a start head % (the rules already take `P.cards`); opponents = the pool + `BOT` habit switches that `fight4_habits.mjs` already has | bigger: a world (rankings that move, ages), money, attribute growth that has to stay inside the balanced table for 20+ bouts | biggest: several fighters' states, a gym economy - it is FightCamp's game, already built in Godot |

## 2. One-rep trial: one loop by hand, with real numbers (written before the rest of the map)

Bout 1, Club (the sim's own bout: `fight4_sim.mjs n=1 seed=30 level=1 ids=silk,iron log=1`, bout 30000): you are SILK,
he is IRON. Round 1 is level 10-10 (Iron slips Silk's cross and crit-counters for 13 at R1.6; Silk's guard breaks at R1.10 and Iron's jab crits). Round
2: an Iron overhand for 12 hurts Silk's head at R2.3. Iron wins round 3 10-8. **Iron wins on the cards.** Silk ends with
head 14 of 122 (11%), body 54 of 65, stamina 3 of 31; Iron with head 35 of 124. (A full-distance bout: both heads near
empty is normal at 3 x 10 - the base bouts end with 23-34% of the head left on average.)

AFTER THE BOUT: a loss (record 0-1, losses left 2). Silk's head is under 80%, so he carries a CUT EYE: head 80% at the next
bell (98 of 122). What Iron did in this bout (he answers with Block high, Slip and a Trade with hooks) is now known for a rematch.

THE OFFER: TUNE-UP (a counter-puncher, -1 chin), EVEN = IRON AGAIN as a rival (all his habits known), DANGEROUS (a
pressure fighter +1 power, nothing known). He takes the rematch.

FIGHT WEEK: LEARN THE OVERHAND, REST, STUDY HIS TAPE (Iron is a rival: the tape is spent; so the third card is
CONDITIONING in the full game - in this trial the choice is between the first two).
- REST: head 100%; Silk v Iron = **53.3%** (240 bouts).
- LEARN THE OVERHAND with the cut eye: **46.7%** next bout; then the Overhand stays: **63.3%** in every later bout at
  full head (+10).
- Do nothing new and carry the cut eye with no card: 43.3%.

Reading the trial: the week is a real choice. REST wins the rematch by 6.6 points; LEARN pays for itself after one more
bout. Both are visible in the fight: the head bar starts at 80% or 100%; the Overhand is in the hand or not. What the bot
cannot price is STUDY HIS TAPE - a human reading the printed habits; the critics judge that.
What the trial changed in the map: (1) the head floor at 80% (60% costs 30+ points: the first draft's "half the damage
heals" would have started Silk at 56% here, i.e. a road lost on one bout); (2) attributes do not grow (+1 cardio for Iron
is +16: one pick would have been always right); (3) the offer table per style (the Uppercut is +20 for Silk).

## 3. The choice: (a) THE ROAD, with the career's face (a ladder, a record, a rival, a belt)

Why:
1. **The fight's balance survives it.** 30 sessions put the three styles at 47-55. A single attribute point moves a bout
   0-16 points (map, section 0). A career that grows for 20+ bouts must either inflate both sides (and the table becomes
   a different game every rung) or let the player outgrow it. A road keeps the fighter within one card and three
   sharpenings of the balanced start, and the record book keeps nothing that adds power.
2. **The depth of fight4 is the read, and a road delivers a new man to read every bout, with an end in sight.** The
   step up a rung is a hidden habit, not only a bigger number.
3. **It is the cheapest to build on what exists**: the rules already take a hand list (`P.cards`) and attributes; the
   habit bots exist; the corner exists. A career needs a world; a stable is FightCamp.
4. The seats agree on a short run first (Dola, GENRE1 part B: "a short run first, 5-7 fights"; "carry injuries, not
   stats"; "never make the game harder forever after a loss").

This reverses the S578 call ("a career, not a run", made for the older scripted-roll fight). The new evidence is the
measured size of a stat point (section 0 of the map) and the open exchange's depth sitting in the read. The ladder,
the record, the rival and the belt are kept from the career so it still feels like a boxer's road.

## 4. Questions that are the owner's (taste and scope), each with my recommendation

1. **A road (about an hour, then a new road) or a career (one fighter for many evenings)?** Recommendation: the road,
   for the three reasons above. If he wants a career, the same screens work, but the fighter's growth must be cards and
   sharpenings, never attribute points.
2. **Kicks, wrestling and submissions as earned roads (a boxing title opens kickboxing, then mixed)?** Recommendation:
   yes, earned roads, not cards inside a boxing road (each rule set keeps its own balance; a new road is the reason to
   start again).
3. **Three losses end a road?** Recommendation: three. Two makes the first road too short for a new player; four makes a
   loss mean nothing.
4. **Do club (amateur) bouts stay 3 x 10 exchanges?** Recommendation: yes for now. 3 x 6 was measured: the styles stay in
   the bar (47 / 51 / 53) but bouts end early 9% of the time against 31%, and carried hurt would hardly exist on the club
   rung. A shorter club bout is a later call with its own measurement.
5. **Money: none in the first build (the purse is a score)?** Recommendation: none. Nothing money could buy changes the
   next fight more visibly than a week card does.

## 5. The brief for two fresh critics

Two critics, fresh chats, one of them code-checked (it reads `proto/twohands/core/fight4_rules.mjs` and
`fight4_bots.mjs` and the measure numbers). Open with `ops/research/CRITIC_PACK.md` and `CRITIC_ACCESS.md` (owner
S403) - but for Puncher's Chance give the fight as it is: `fight4.html` played from
http://127.0.0.1:8797/fight4.html (a full bout as Silk against Iron), then this map and the mock-up picture. Do not give
them this result page's reasons or any earlier score.

Ask, in this order:
1. Play one bout. Then read the map. Which decision between bouts would you think about longest, and which would you
   click without thinking? Name the dead one.
2. For each decision (the offer, the week, what goes, the belt night): does the choice show in the next fight, and could
   you tell in the fight that you chose well or badly?
3. Which options are missing between bouts, which are useless, and what does each change?
4. The road against a career against a stable: which would make you start the next road tonight, and why?
5. The feedback loops: find a strategy that always wins a road (always rest, always learn, always the dangerous man).
   The code-checked critic tries it on the numbers (map section 0) and the bots.
6. Score DEPTH and PLAY (fun) out of 10, each with the list of changes that would reach 10/10, most important first,
   specific enough to build (owner S405), and draw your 10/10 FIGHT WEEK screen as a 1920x1080 HTML page rendered with
   `tools/render_mockup.py` (owner S411).
The bar: 8+ on both from both critics before anything is built (owner S534).

## 6. What this task did not do
- No critic was run (the brief says so: not my scores, not their answers).
- STUDY HIS TAPE, CONDITIONING and SPARRING are not measured: tape needs a human reading habits; the other two need rule
  switches that do not exist yet. HURT HAND likewise.
- The opponent's rung scaling (+1 to one attribute) is estimated from the table for YOUR +1, not measured on the
  opponent's side.
- Side findings handed to the fight work, not acted on: Silk wins 8 points MORE without his Stiff Jab; the body
  attribute changes nothing for Silk and Ghost (identical bouts).
- The measuring harness is scratch, outside the repo: `E:/FightCamp/wt_tmp/RUNDESIGN1/rd1_measure.mjs` (and logs).
  If the slice is approved it should become `proto/twohands/core/road_measure.mjs` with the choice-premium bot.

RUNDESIGN1 DONE
