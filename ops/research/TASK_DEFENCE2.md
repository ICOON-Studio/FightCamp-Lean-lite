# DEFENCE2 - defence by body part, the same choice everywhere, the target shown on the body, a feint costs rhythm (S597)

Kind: design + probe (then build in a later task). Model: claude-opus-5-5. Discipline: boxing first, the same model for the
kick decks (fight4m: kickboxing / MMA).
HIS WORDS (S597, on the Guard card's tooltip): "should not we have denfece option for each part of body i do not think guard is
designed well and with the scope of all the otherdiscpilens addition.how kicks blend when defence is only for head ?";
"it should be like choice of body defence heade defence maybe a low efect defence with mix of those or leg kick defence (leg
check) , maybe show to the player the part of the body that will be targeted (if there is a feint then face conquences like
getting off rythm or something) so he can chose where he is faster to fo counter -react or back-off or clinch etc".

## What exists (read it in code first: proto/twohands/core/fight4_rules.mjs `odds` / `answers`, fight4m_rules.mjs)
- ANSWER turn: block by zone (head = Block high, body = Block low), cover (both, weaker: coverPen), slip (straights), roll
  (hooks), clinch, trade, step back; fight4m adds zone 'legs' + Check (checkP). The defender sees the first punch's
  zone + line (seenKey) before he answers. A feint already raises the slip miss (feintPen).
- LEAD turn: the Guard card = ONE guard (a.lead, guardW / guardFade) for whatever comes back. This is what he calls
  "not designed well".

## Design (decided; the probe measures it, the critics score depth)
1. One defence vocabulary for every turn and discipline: HIGH guard (head), LOW guard (body), COVER (all zones, weaker),
   CHECK (legs; only in rulesets with kicks). The Guard card becomes that choice (one card, three or four faces, or three
   cards - pick by the probe and the hand's room). Slip / roll stay answer-only.
2. The target shown on the body: the leader's first strike lights its zone on the defender's holo figure (head / body /
   legs) and its line (straight / hook / kick) as a small mark - the information the rules already give, now as a picture.
3. A feint costs rhythm on ANY wrong guess: the defender who guarded / slipped the faked zone is "off rhythm" for the rest of
   that exchange (his answers' stop chance down, his trade later) - one number, TUNE.offRhythm; today's feintPen folds in.
4. Then his real choices stay: counter (trade), back off (step back), clinch, block / slip / roll / check - each shows its
   numbers (S586 rule: hit %, crit %).

## Do
1. Read the code paths; write the design as a one-page map + a table of every menu it appears on (S425 rule: wired + shown).
2. PROBE first on the rules (scratch copy, switches OFF by default, the house bots; method as TURNAP3 / FEINTANY: 4 seeds x
   120 bouts, styles, pairings, habit edges ALWAYS-HIGH / ALWAYS-LOW / ALWAYS-COVER / ALWAYS-CHECK, the thinking premium
   two-step v one-step bot): no single guard may be a dominant habit; the feint must pay but not dominate; boxing styles
   stay in 45-55; the kick deck with Check measured the same way.
3. Two fresh critics on the map + numbers (CRITIC_PACK first): DEPTH and BALANCE only, no fun score (owner rule S596), bar 7
   (S596), each with its list to 10. One critic checks the claims against the code.
4. Stop there: report; the build (both homes, the holo target, the guard faces on the card) is a later task once 7+.

## Feedback loops
Guard choice -> his habit model reads it (hab.ans) -> the bot aims at the unguarded zone -> the player guards that zone ->
...: cap = the habit memory window (as today); the feint's off-rhythm -> fewer stops -> more damage -> more feints by the bot:
cap = feint cost (stamina) and one feint per exchange. One-rep trial (1 seed x 20 bouts) before the full probe.

## OWNED FILES
A scratch copy of the rules (E:\FightCamp\wt_tmp\DEFENCE2), ops/research/defence2/ (probe + map + critic briefs),
docs/DEFENCE2_RESULT.md. NO edit to proto/twohands/core/*.mjs, scripts/rules/fight4, the pages or the .exe in this task.

## Prior research
ops/research/topics/defence.md (Settled: block / evade / range, defence by region U76, guard styles D64), kicks_legs.md,
clinch.md; FEINTANY / FEINTREAD results, TURNAP3_RESULT (method), fight4m_check.mjs (Check).
`python ops/Tools/prior_research.py guard block high low leg check defence body part` first.

## What would a human do?
Fighting games (Tekken / Street Fighter: high / low / overhead guards; UFC: block high / low / leg check) give defence by
height and show the telegraph; a wrong read is punished by frame disadvantage = "off rhythm".

## Prefab check
Our own rules; the existing zone / Check code.

## Acceptance
Probe rows (styles, pairings, habit edges, premium) for boxing and the kick deck, the map with its menu table, two critics
DEPTH + BALANCE 7+ (or the plain reason it cannot reach 7 and what would).
