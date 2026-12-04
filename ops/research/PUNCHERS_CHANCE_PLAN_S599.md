# Puncher's Chance - the whole plan on one page (S599, 4 Dec 2026)

Owner S599: "have you reviewed the whole design/production plan for the punchers chance what qare the next steps has the
fighter scale up been designed (attributes,unlocks,progression etc)".
This page gathers what is already decided and measured; it invents no new feature. Sources read for it: FIGHT_SCOPE_S586 (the
fight), PROGRESSION_SCOPE_S597 + docs/PROGRESS2_RESULT.md (the scale-up), docs/STEAM_RELEASE_PLAN.md (6 Nov, older than the
card fight), the board plan in roadmap.json, the METHOD lines of the handover (corner, pictures, narrator, ground: not re-opened at
their pages today), and this session's results (DEFENCE4, KICKFIGHT2, MATCH32, RESOLVE1, WALK2, CUP598
trial). Every score below is a critic's or a player's, with its page.

## 1. What the game is today
A boxing gym career (sign a boxer, train him by the week, book bouts, rank, turn pro) whose every bout is played by you as a
card fight: he shows a combination, you answer card by card, with hit %, crit % and damage on each card. The .exe has both
(BUILD 5, 4 Dec); the web page is the prototype where new rules are tried first.

## 2. Where each part stands
| Part | State | Evidence | Stays? (bar 7) |
|---|---|---|---|
| Card fight, boxing rules | BUILT, both homes | cup trial, Opus as player: fun 6, mechanics 5, depth 4, clarity 6 (one player; four more to play) | not yet - depth |
| Defence (High / Low / Cover) | candidate measured, not in the game | critic A S599: depth 6, balance 7 | one more round (DEFENCE5 briefed) |
| Feint, clinch | BUILT, ON | critics: feint 6 / 5-7, hold 4-5 | round 3 queued |
| Corner between rounds | BUILT, ON | carries most of the skill (+11 coach cards, +7.5 calls) | yes |
| Kickboxing deck | BUILT, both homes, tests green | probe FAILED: reading his kicks 48.0 v always Step in 50.0 | round 3 running (KICKFIGHT3) |
| Bust at 31 (your rules idea) | DROPPED (owner S599: "drop the 31") | critic 4 / 4; cup players fun 4.5, depth 4.0 | no |
| Pivot card (your idea) | prototype, probe 8 of 28 runs | none yet | probe to rerun |
| MMA / ground | rules design only | critics: depth 5-6 | counter-ways first (GRAPPLEMAP3) |
| Each beat shown card v card | BUILT on the web | critic S599: what happened 6, why 4, in the way 5 | another round; the .exe is behind the web |
| Fight pictures and motion | BUILT | critics 3 / 10 overall; walking: no step take passes (4-6) | the takes are redone in Cascadeur (WALK2 phase 2) |
| Narrator | BUILT | critic 6 / 10 (the "why" is guessed) | NARRATE7 queued |
| Card and deck pictures | BUILT | critic 6 / 10, 33 faults | your call "make your own with our art", not started |
| Gym career (week, money, ranking, pro) | BUILT and walked: 60 weeks, money stays above $8,305 | harness walk, docs/progress2/walk_harness.txt | yes, with 10 named breaks (W1-W10) |
| FIGHTER SCALE-UP (attributes, unlocks, progression) | DESIGNED + partly measured, NOT built | section 3 | not scored by critics yet |
| Run between fights / fight plan | measured: the plan is worth ~6 of 30 points | PLANWATCH2-6 | no plan page until it is worth more |
| Practice room (Tekken style) | not started | - | waits for a walk you accept |
| Sound, settings, handbook, Steam page | sounds partly in; the rest not built | STEAM_RELEASE_PLAN s1 | release gates |
| Strangers have played it | never | STEAM_RELEASE_PLAN s1 | the biggest gap |

## 3. The fighter scale-up, as designed (PROGRESSION_SCOPE_S597)
- ATTRIBUTES: seven stats that grow by the training week (pace 1.0 a focused week, slowed near his potential). Built.
- THE BREAK (W1): training never reaches the card fight. The fight reads the seven stats and the style word; every boxer of a
  style is dealt the same deck. "A new weapon: the uppercut" - and the uppercut card never appears.
- UNLOCKS - a card is a move he knows: a move trained to Usable (30) on the pads is dealt in his bouts. A new boxer starts with
  Jab, Body Jab, Cross, Left Hook. Uppercut, Body Hook, Check Hook, Stiff Jab follow in 2-3 weeks of pads each (measured in the walk).
- GROWTH BY USE: a card thrown in a bout adds a little to its move, capped (+2 a move, +6 a bout): a bout = a tenth of a pad week.
- UPGRADES: at Sharp (60) a card gets a step; at Sharp Cross he picks ONE: Overhand or Right Hook. A Signature move (85) is
  left out of the first build.
- SPORTS: hire a kickboxing coach ($450 a week) -> the kick branch opens (Check -> Teep -> Low -> Body -> Head kick; Knee) ->
  kickboxing bouts for a boxer with 2+ kick cards.
- HIS OPPONENTS scale the same way: a seasoned man holds more cards, so the ladder gets harder in a way you can read.
- MEASURED: 10 cards v 4 cards wins 58.2% (bar 55-70: learning helps, never decides) PASS. Overhand or Right Hook 51.2% PASS (a
  real choice). Sharp = +5 hit: 50.0 / 47.1 (bar 52-58) FAIL - you cannot feel it. Cheaper overhand v sharper 58.1 FAIL (solved
  pick). Boxer with two kick moves v full kickboxer 50.6% (bar 25-45) FAIL - the kick deck gives no edge.
- NOT DESIGNED YET: the Signature move; a fighter's age / decline; weight classes inside the card fight; what the coach's own
  skill adds to a card; any progression for the gym itself beyond members and money. These are gaps, not decisions.

## 4. What I think is wrong with how we are working (my read)
1. The fight has many open rounds at once (defence, feint, kicks, pivot, bust at 31, ground, the beat screen, the narrator) and
   none has closed at 7. Each round adds a rule; the cup's first player still says depth 4.
2. The board's NEXT list holds 76 rows; the rule is 14. Most are fight variations.
3. The part that makes it a GAME - your boxer growing between bouts and feeling it in the next bout - is designed and unbuilt.
4. The .exe is behind the web page, and no stranger has played either.

## 5. The order I propose (each step closes before the next opens)
1. LOCK THE BOXING FIGHT. The cup (five players, running) names the lowest axis; fix that, play again, stop at 7.5-8 or after
   three rounds. Defence round 5 goes in only if its critics give 7. Bust at 31, pivot, specials, ground: parked until this closes.
2. BUILD THE SCALE-UP, boxing only (track b + the career fixes W1-W9): resize the Sharp step (PROGRESS3, running), two critics
   at 7, then the build: the dealt deck = the moves he knows, on the fighter page, the training page, before the bell and after
   the bout. One golden-path test from walk-in to pro debut.
3. BRING THE .EXE LEVEL WITH THE WEB and give you a build: a career you play for two hours, fights included. Your play is the gate.
4. PICTURES IN PARALLEL (the PC's one Cascadeur seat): the walk, then the hit reactions. Never blocks 1-3.
5. FIVE STRANGERS play that build (the Steam plan's Gate 1, never done). 3 of 5 keep playing and can say why they won or lost.
6. THEN the second sport (kicks, once its read pays), the practice room, announcers, Steam page - in the order the strangers'
   notes say.

## 6. What needs you
- A yes or no on the order in section 5 (it parks your bust-at-31 and pivot ideas until the boxing fight is locked - they stay
  in the cup so the players still rate them).
- Later, money calls already open: announcer voices (Google credits ran out), a capsule artist for the Steam page.
