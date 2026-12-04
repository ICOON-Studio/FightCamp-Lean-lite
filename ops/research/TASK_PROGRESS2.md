# PROGRESS2 - fix the progression, all three: the career path, cards that grow with training, sports that unlock (owner S597)

Kind: METHOD scope + probe + build (CLAUDE.md item 8: a scoped plan first, then its phases). Model: claude-opus-5-5.
Discipline: boxing first (the career), kickboxing as the first unlocked sport (after KICKFIGHT1).
Why: owner S597: "how do we add kickboxing fight next and fix the progression ?"; asked which progression - the career path, cards
growing with training, or unlocking sports - he answered "all of them".
What Claude found (read in the code, S597): the card fight he plays every booked bout in (GODOTFIGHT4, F4Career.gd) reads the
boxer's STATS only (power, speed, technique + IQ, defence, chin, conditioning -> attributes 1-10, slope-capped) and his style
word. It reads NOTHING of what he learned in the gym: MoveMastery (New / Learning / Usable 30 / Sharp 60 / Signature 85),
MoveTree (16 moves, rows), LearnSlots (the coach's three cards) all exist in scripts/rules and are never seen in the fight -
every boxer is dealt the same deck. The decks (DECKS1) are a menu with no lock: nothing is earned. The career path (amateur ->
ladder -> pro offer) is built (RankLine, LadderRep, BeltRoad, SkillAwards, the pro offer at 7 wins + top 3 or 9 wins) but has
not been walked end to end since the card fight replaced the auto fight.
Paper designs that exist (read, do not redo): ops/research/DESIGN_PROGRESSION1.md (S559: a card = a move he knows at Usable 30;
Learning shown dimmed; Sharp = pick one of two upgrades; one Signature with an effect; other arts are branches taught by a coach
of that art; attributes feed the board), PROGRESSION_MAP_S448.md + PROGRESSION_SUMMARY_S448.md (the move tree, the coach's three
cards, styles; critics reached 7-8), the measures PROGP2 / PROGP3 / PROGP4 (docs/PROGP*_RESULT.md: "cheaper or faster" is a real
choice for the overhand only; no other upgrade pair passed two seeds; attribute ranges kept narrow).
Read first: ops/research/WORKER_S566.md, this brief, the three designs above, scripts/rules/fight4/F4Career.gd, MoveMastery.gd,
MoveTree.gd, LearnSlots.gd, SkillAwards.gd, RankLine.gd, tools/career_harness.gd, scripts/ui/decks/DecksData.gd, the critic
pack (ops/research/CRITIC_PACK.md). Run `python ops/Tools/prior_research.py progression deck mastery unlock career` and say which
study's verdict you follow.

## Phase 1 - the scope (one page, ops/research/PROGRESSION_SCOPE_S597.md)
1. WALK THE CAREER as the player gets it (as_game): career_harness from the walk-in to the pro debut, and the .exe screens on the
   hidden desktop at each step (sign, train, first bout in the card fight, the rank earned, the ladder, the pro offer, turning pro).
   List every break: a step that stalls, a number that never moves, a screen that does not show the change (S544/S545: the page
   he lands on says was -> now, NEW marked, one pulsing next action), a wait the game imposes (S546: he books when his boxers are
   ready). Each break: where, what he sees, the fix.
2. THE THREE TRACKS, each one paragraph + a menu table (every menu it shows on, what it is wired to):
   a. CAREER PATH: the fixes from the walk.
   b. CARDS GROW WITH TRAINING: the fight deck is built from his known moves - a move at Usable (30+) is a card; a Learning move is
      not dealt (it shows on the fighter page with its bar, "Uppercut - Learning 22/30"); a new boxer starts with the row-1 moves he
      knows; mastery from pads (as today) + a small capped gain from throwing the card in a bout; Sharp and Signature per
      DESIGN_PROGRESSION1 3b, ONLY where PROGP2/4 measured a real choice (else Sharp = a plain +hit step, said so). The opponent's
      deck from his data the same way. After a bout: "was -> now" on the cards that grew.
   c. SPORTS UNLOCK: a deck is locked until the gym can teach it - hiring a coach of that art opens its branch (DESIGN_PROGRESSION1
      3c); a boxer learning the kick branch (check first, then teep, low kick, body kick, head kick) gets kick cards in a
      kickboxing bout (KICKFIGHT1's deck); the DECKS page shows LOCKED + the plain reason + what opens it (not COMING SOON for a deck
      that exists). The TEST CLUB (four fighters, Q-246) has every deck open, for the screens and tests.
3. `## Feedback loops` (below) filled for the three tracks with their caps.

## Phase 2 - the probe (greybox, before any critic; DEPTH_SCOPE_S534)
P1 deck from mastery: a 4-card boxer (row 1) v a 10-card boxer of the same stats, bot v bot, 4 seeds x 240: the bigger deck wins
   55-70% (learning matters, never decides alone). P2 the in-bout mastery gain is capped: a 12-round bout grows a card by at most
   the cap; a season (career_harness) shows a move reaching Usable in 2-3 weeks of pads (the decided pace, CLAUDE.md). P3 a boxer
   with only check + teep v a full kickboxer 25-45% (DESIGN_PROGRESSION1 P1). P4 no Sharp pick taken by 80%+ of bot careers.
One-rep trial first: one printed bout of each pairing. Results with intervals in docs/progress2/.

## Phase 3 - critics (two fresh, one code-checked)
CRITIC_PACK + CRITIC_ACCESS first; the scope page + the probe tables; DEPTH and BALANCE only (no fun score: not built, owner
S596), bar 7 (owner S596). Each ends with the list to 10/10 and draws its 10/10 (tools/render_mockup.py). Below 7 = another round
(two at most, then the scope goes to the main session with the numbers). At 7+: post
`python ops/Tools/agent_comms.py ask "Progression plan (career, cards, sports) - build it?" --options "Build it|Needs changes" --attach ops/research/PROGRESSION_SCOPE_S597.md`
and STOP (the build waits for his answer; the main session relaunches you or a new worker for Phase 4).

## Phase 4 - the build (after his "Build it"; may be split into briefs by the main session)
F4Career.fighter_of takes the boxer's known moves -> the dealt deck (both homes: the JS side gets a `known` list on the fighter,
0-diff when every card is known); the fighter page cards with bars; the after-bout was -> now; the DECKS page lock from the gym's
coaches; the career walk fixes. Golden-path test walks it end to end (CLAUDE.md: wired, shown, 7+).

## OWNED FILES
ops/research/PROGRESSION_SCOPE_S597.md, docs/PROGRESS2_RESULT.md, docs/progress2/, ops/previews/s597_progress2/, probe scripts
under proto/twohands/tools/progress2_*.mjs and tools/progress2_*.gd (new files). Phases 1-3 change NO game file. Phase 4 files
are named in its brief. Godot only through `python ops/Tools/godot_slot.py run --who progress2 -- <cmd>` (never with timeout);
screens on the hidden desktop; nothing opens on his monitors. Own clean worktree off main. Commit by pathspec. If ArcheAge runs and
RAM passes 85%, pause.

## Prior research
DESIGN_PROGRESSION1 (S559), PROGRESSION_MAP_S448 (+ critic rounds S448-S448D), PROGP2-4, PROGPROBE1R2, JOHN_CARDGAME_MARKET_S538,
GODOTFIGHT4 (F4Career's mapping and its slope cap), DECKS1.

## What would a human do?
A sports-manager designer plays his own career start to pro, lists every place the player cannot see his work pay off, and makes
the training show up where it counts: in the fight, as cards he earned.

## Prefab check
Our own rule modules (MoveMastery, MoveTree, LearnSlots, SkillAwards, RankLine) - wire them, do not rewrite them.

## Feedback loops
1. Train -> more cards -> more wins -> better opponents -> more in-bout mastery: capped per bout (P2) and by matchmaking by
   rating; the one-rep trial prints one bout's gain.
2. Bigger deck -> wins (P1 bar 55-70%): the deck size never decides alone; stats keep the slope cap F4Career already has.
3. A coach of an art -> a new deck -> new bouts/earnings -> money for more coaches: the coach's wage (GymBills) is the brake;
   print one season's money with and without the kick coach.
4. Sharp upgrade -> more use of that card -> more mastery on it: only on cards where the pick was measured a real choice.

## Acceptance
Phase 1-3: the scope page with the walk's break list, the probe bars met, two critics 7+ on DEPTH and BALANCE, his board answer.
Phase 4: the deck he is dealt is the moves his boxer knows, in both homes; the decks lock and open from the gym; the career walks
from walk-in to pro debut with every change shown; golden-path test green.
