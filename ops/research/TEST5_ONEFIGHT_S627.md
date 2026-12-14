# TEST 5 - ONE MMA FIGHT: STRIKER v GRAPPLER (spec, S626 -> build in S627)
He asked "how the fight would go mma vs mma , both fighters have all cards ?", then "we should use the attributes and perks to make them different too". Told him the plan below in chat; no more questions needed, build it.
Why: TEST 3.11 and TEST 4 both failed his test (can you say your plan after a bout?): "No, still no plan", "got recked on the ground", "sitll didnt understand what load does when to use it". Evidence and numbers: PLAN_SCOPE_S626.md.

## What he gets
He picks ONE of two MMA fighters, the other is his opponent. Before the bell a screen shows both side by side and ONE line each: how this man wins. During the bout his plan stands on the screen.

## Rules to build (test38, proto/mmaduel/fight2/engine; switch `twoDecks`, off by default)
1. TWO DECKS A MAN: standing and ground, about 10 attack cards each (small, so the same cards come back and a plan can be learnt). Where the fight is decides which one is in play. When the place changes (feet <-> ground) the hand,
   draw pile and used pile of the old place go aside untouched and the other set comes in; the first time he gets 4 or 5 cards. Check at the end of step() in fight.mjs (`!!s.ground` against a stored `s.mat`); the defence hand is dealt smart already (dealDef 2).
   It is in play at once for the man whose turn it is, so a takedown is rewarded with ground cards.
2. LOAD GOES OUT as a button. The warning STAYS: the opponent commits to his dearest attack at the end of his turn and it is shown ("HE IS SETTING UP: TAKEDOWN"), with its rule in the box itself, not in a tooltip: hit him for 4+ and he loses it. No cost or damage bonus.
3. Keep: your hand stays, bad cards (Dead Leg, Winded, Rocked), your defence cards seen on your own turn, counters only against big swings, 30 health, STEP IN.
4. ATTRIBUTES BIG ENOUGH TO CHANGE PLAY. Today they are not felt (Technique 2 points = +5 % crit, Power 3 = +1 damage on cards of 3+). Takedown and hold-down chances ignore attributes altogether: make them count.
   Two perks each, shown with their words on the screen before the bell and on the plate.

## The two men (first draft, names fictional)
- STRIKER. Standing: chop the legs, then the Head Kick (low-kick x2, calf-kick, teep x2, jab, cross, switch-stance, head-kick x2). Ground: GET UP (upkick x2, teep = Push Him Off, elbow x2, shoulder-feint = Buck, grind, deep-breath).
  Defence: sprawl x2, lean-back, slip, hip-escape, knee-shield. High Power and Speed, low on the ground. Perks: Chopping Wood, Iron Chin or Sniper. His line: "Keep it standing. Kill the legs, then the Head Kick."
- GRAPPLER. Standing: GET HIM DOWN (level-jab x2, jab, overhand, double-leg x2, single-leg x2, level-change, cage-pressure). Ground: pass, pound, choke (ground-and-pound x2, pass x2, short-elbows, posture-up, ride, back-take, choke x2).
  Defence: slip, cover-and-drive, high-guard, underhook, crossface, heavy-base. High Conditioning and IQ, slower hands. Perks: Chain Wrestler, Mat Boss. His line: "Get him down. Pass, pound, take the back."
Probe already run (decks from the same cards in one pile): striker v grappler 56 %, half the turns on the ground, the place changes 5 times a bout, KO 28 / tap 5 / judges 60 (tools/fight2/mma_probe.mjs).

## The screen
- Before the bell: two men, STANDING and GROUND strength bars that mean something in the rules, attributes, two perks with their words, the line. Buttons: the man, how good the opponent is, FIGHT. Nothing else on it (no deck editor, no run in this test).
- In the bout: a plan line under the round ("KEEP IT STANDING" / "GET HIM DOWN"), and which deck is in play on the hand's label (STANDING DECK / GROUND DECK) with the change shown when it happens.

## Feedback loops
Takedown -> ground cards at once -> stronger ground turn -> harder to get up: cap = the striker's ground deck is built to get up, get-up price stays, the bell stands them up. Small decks -> the same strong card every other turn: cap = Head Kick x2 at most, price stays.

## Done when
check_cards / two / flow / status / events green with the switch off AND on, a check for the swap; table: neither man over 60 %; layout_check at 1920x1080 and 812x375; Claude plays TWO WHOLE bouts by hand, one as each man (tools/fight2/hand.mjs), and shows
the screens to a fresh reader who does not know the cards (a fresh agent: "what is your plan, what does each thing on the screen mean?") - Claude's own "I had a plan" was wrong twice. Then his TRY button. Nothing else is built until he has played it.
