# REVIEW608 - ZIVA: Puncher's Chance, THE .EXE SIDE

Game: **Puncher's Chance** (the Godot project's `.exe` side: title screen -> PUNCHER'S CHANCE -> `scripts/ui/mmaduel/*` on
`scripts/rules/mmaduel/*`). Judged build: this repo on branch `ziva/review608` (= main), Godot 4.7.2, the fight screens
at **v0.607.1** (their own version stamp, bottom right). HINT stayed OFF in every bout. Nothing in the game was changed.

## Method (so the numbers can be trusted)

- I ran the game **from the editor** first (the editor's Play tab, `scenes/mmaduel/PunchersChance.tscn`), which confirmed
  the screens but cannot hold a bout: a run dies at ~30 s (`Playtest timed out after 30 seconds`), and a bout is 3-6
  minutes. So the whole bouts were played in **the project's own windowed build** (`Godot_v4.7.2 ... --path . --windowed`),
  started on the never-shown desktop (`tools/hidden_play.py`, the tool the brief names for this: "seats on the PC may run
  it only on the hidden desktop"). Same scene, same scripts, same HUD; no window on the owner's monitors.
- **I played with real clicks and read the screen between them**: every decision in bouts 1 and 5 and the first rounds of
  2-4 was taken after taking a screenshot and looking at it; the later rounds of each bout were played at a faster clip
  (a repeating, legal-card-first click pattern) and then read back from the fight log. Where I did not read, I lost - see
  BALANCE. This is written into each score.
- Engine measurements (event counts, animation seconds, question counts) come from the same rules modules headless, with
  seeds I name, so anyone can re-run them.

## SCORES

| | score | one line why |
|---|---|---|
| **LOOK** | **6/10** | The fight screen itself is clean, legible and consistent with the page (7.5): dark navy, gold, two fighter panels, a clear stage, big odds. But the build opens on the shelved old game's title (12 items, 9 dimmed under "SHELVED"), the stage is a bare cage with two flat stick men, and the end is a bare panel over the fight: no art, no show, nothing warm. |
| **CLARITY + THE FIRST FIVE MINUTES** | **8/10** | In ~90 seconds a new player knows the job: HOW TO PLAY (8 lines), the turn line ("click his head, body or legs - the floor to step, yourself to set up"), and the left panel's live "what reaches now" list took me from zero to a real turn without help; every number has a hover card. Off 2: the first turns are thin (often one legal card reaches a zone), and the chips (COMBO, CAGE, MOMENTUM, the v1.5 meters) appear with no in-place word until hovered. |
| **DEPTH** | **7/10** | Real decisions every turn - which zone, which family, points vs breath, and the one answer you hold or spend - and the Read is a true skill loop: I read his Roundhouse, covered it and the log said "your Basic Cover (read): stopped it". Off 3: on many turns only one card reaches (so the choice is the zone, not the card), and after the first two turns of a round the hand repeats, so the same answer wins twice. |
| **BALANCE** | **5/10 (from play, unsure)** | 5 whole bouts, 5 losses: two decisions by 28-29 on **all three** judges' cards, two KOs, one 13-15 damage KO - and in three bouts I dealt 0-4 damage. The LOOKAHEAD bot reads and counters blind answers, so a player who does not read is punished from round 1. I could not finish a bot-vs-bot probe inside my budget, so this 5 is my play, not a measurement: I am sure the bot is strong, not sure the game is unfair. |
| **SPEED** | **6/10** | Measured: a 3-round decision bout is 277-329 events = **83-98 s of animation at 1x** (42-49 s at 2x, 21-24 s at 4x) across 24 activations, with ~67 questions asked of me (12 commits, ~30 Reads shown, ~18 Reacts, ~15 discards). Fine for a card duel, but the default is 1x, the only accelerators are the SPEED button and Space, and **one mistimed Space presses GO** and silently passes your whole turn (it cost me two turns in bout 1). |
| **PLAY** | **6/10** | I played **5 whole bouts** (HINT off; 3 on LIVE 1.4, 2 on TEST 1.5; boxer, wrestler, BJJ, kickboxer as me). Best moment, and it is the game: his two ? cards, one ATTACK, I spend my Read, the Roundhouse turns over and my Basic Cover eats it. Worst: three bouts where my turns fizzled or passed and his reads undid everything, so the last round was watching. I would play a sixth - which is the real test - but I never once won, and a losing 4-6 minute bout with a dead last round is heavy. |
| **THE .EXE v THE PAGE** | **6/10** | The fight **is** the page's: `assets/data/mmaduel_content_v14.json` and `_v15.json`, the two rules files and `fight_hud_layout.json` are **byte-identical** to the page's copies (checked with a diff), so the rules, the cards, the four fighters and the HUD are the same game. It is 4 page versions behind (0.607.1 vs 0.607.5): no tale of the tape, round cards, hit effects, crowd or finish, no rendered fighters, no intro/menu/settings/pause, no GAUNTLET - **and it is missing the page's 0.607.4 fix**, so the .exe can still offer a strip card that cannot work (the page's changelog quotes the owner: "why i have option to standup from standing position ?"). |
| **OVERALL** | **6/10** | A genuinely readable, rules-solid card duel inside a developer shell: the fight is the page's fight, the wrappers (title, offer fix, show, gauntlet, the Why) are not. As a playable game it is already interesting for 20 minutes; as a product it is the middle of a port. |

## THE PLAY NOTES (5 whole bouts, HINT off)

Screenshots in `docs/review608/ziva/` (numbered as cited).

**1. Pressure Boxer (me, striker) v BJJ Technician - LIVE 1.4 - bout No. 545662 - lost, DECISION 28-29 (all three cards).**
Played turn by turn with screenshots. What I understood and when: the first screen (`02_bout1_turn1.png`) told me the job in
two lines ("click his head, body or legs on the stage... the floor to step, yourself to set up" / "he can answer one of your
attacks"). Clicking his head gave me one card, `03` - CROSS, 75% hit, 3 dmg - and I put it plus BODY JAB on the strip (`06`).
GO played them: the Cross landed (his head 12 -> 9) and the Body Jab was stopped by his Basic Cover (`10_bout1_his_turn.png`).
His turn (`11`) showed three ? cards, all NO ATTACK, with "nothing to answer here - GO ON" - so the whole turn was one click.
Where I got confused: the "nothing reaches now" list told me **"HOOK needs CLOSE" while the position box said CLOSE**
(`14_bout1_head_after_step.png`); it is computed after my Step Back card, not for where I stand now, and nothing on screen
says so. I also lost a turn to Space (see SPEED). End: 28-29 on the striker, the grappler and the balanced card, 4-2 damage
in my favour, and I could not tell from the end screen which rounds I lost (`29_bout1_END_decision_loss.png`).

**2. Chain Wrestler (me, grappler) v Range Kickboxer - LIVE 1.4 - bout No. 127009 - lost, KO round 3.**
My first turn read "YOU REACH: Double Leg" (`32_bout2_turn1.png`) - the position box telling a wrestler the only thing that
reaches is a shot, which is exactly right - and I played takedowns. Result: 3 takedowns, 1 damage, 0 positions won; he read
my shots ("his Basic Cover: beaten", "HE Technical Stand-Up - fizzled") and KO'd me with 18 damage. Lesson the game taught
me honestly: a wrestler who only shoots against a reader loses.

**3. BJJ Technician (me, grappler) v Pressure Boxer - TEST 1.5 - bout No. 589691 - lost, DECISION 28-29.**
TEST 1.5's adds are visible and good (`36_bout3_turn1_test15.png`): a SUBMISSION THREAT meter under my panel with
"+Dangerous from his back" and "-Plain striking" (my edge and my gap), his COMBO CHAIN meter, and the GUARD pool. From mid
range a BJJ man reaches only "Pull Guard" - and it fizzled, which the log explains card by card: "his Guard: up (3) / his
Guard took 1 (a takedown / sub 2 harder) - 2 left". The guard is legible in the log and as pips; that part is done well.

**4. Range Kickboxer (me, striker) v Chain Wrestler - TEST 1.5 - bout No. 325383 - lost, DECISION 27-30.**
The ground (`45_bout4_mid_test15.png`): OPEN GUARD, "he is on top", "NO ATTACK REACHES FROM HERE", his CONTROL meter at 3/3
paying "you lose 1 breath underneath" every turn, my GUARD pips draining one a hit. Two things I learned here: (a) from the
bottom your options live under **YOURSELF** (Recover Breath / Technical Stand-Up / Hip Escape) and not in the YOUR CARDS
hand, so a player who only looks at his hand spends the round on his back; (b) the v1.5 meters really do change the fight -
his Control meter is what beat me.

**5. Pressure Boxer (me) v Range Kickboxer - LIVE 1.4 - bout No. 755140 - lost, KO round 2, 13-15 damage (my best bout).**
The best fight of the five and the only one where the loop came together. His turn: slot 1 NO ATTACK, slot 2 ATTACK
(`48_bout5_read_attack_slot2.png`); I spent my one Read on the ? and it turned over - **HIS ROUNDHOUSE, head kick, 68% lands,
5 dmg if you take it** - with my answers priced against it: HIGH GUARD "WRONG ANSWER - does not stop a head kick", BASIC COVER
"60% -2 dmg". I covered it and the log read "your Basic Cover (read): stopped it", 5 damage became 3. My turn, built by hand
(`50_bout5_my_turn.png`, `52_bout5_body_options.png`): JAB head 82% 2 dmg, then Body Jab and Teep - all three landed, 6 damage,
and the position box said "HE IS ON THE CAGE 1/3". He still won: "his Slip (read): stopped it, hit back 3", a Shoulder Feint
that baited my cover ("he bit: +1 momentum"), a knockdown and a Cross into a used answer. I finished on 0 head.

**The `.exe` v the page, seen:** the same live screen as the page's still, piece for piece (`docs/mmaport3/2_your_turn_web.png`
v `docs/review608/ziva/02_bout1_turn1.png`): same panels, same PASS/YOUR CARDS/HINT OFF/SPEED 1x row, same v0.607.1 stamp.
What the page has since added (its changelog, read after playing) is the show and the render: 0.607.2 the ground seen from
above, 0.607.3 the rendered fighters in a ring, card paintings, sounds, 0.607.4 the offered-cards fix, 0.607.5 the tale of
the tape, round cards, hit effects, stamps, crowd, five finishes; plus the intro, menu, settings, pause and THE GAUNTLET.

## MISSING / USELESS OPTIONS (the owner's rule: an option only if you can act on it, and say what it changes)

**Title screen** (`00_title.png`). Missing: a plain PLAY that is the game; the fight's own settings (rules, HINT, SPEED,
sound) reachable from the title; anything that tells you today's build is a fight. Useless: 9 of the 12 items are dimmed
under "SHELVED - THE OLD CARD FIGHT AND THE GYM CAREER" (Old card fight, Decks, Watch a fight, Replay a fight, Resume,
New career, Quick start) - by the owner's own S607 ruling the career is off the table, so they are pure noise; SETTINGS
and CREDITS are the old game's, not the fight's. What each live option changes: PUNCHER'S CHANCE -> the fight; FREE PLAY ->
the practice room; SETTINGS/CREDITS -> the old shell.

**Pick screen** (`01_pick_live14.png`, `35_bout3_pick_test15.png`). Live: RULES (LIVE 1.4 / TEST 1.5, with one line each),
YOU and HIM (4 fighter cards, 7 stats as 5-box bars, one line of style), BOUT No. + NEW No. (the seed; the same number deals
the same cards), BACK, FIGHT. Missing: the fighter's **edge and gap** ("+Dangerous from his back", "-Plain striking") are
shown in the fight panels but **not on the pick card**, so you choose blind; the v1.5 signature meter is not on the card
either (you learn what kind of fighter he is after the bell); no weight of the rules change beyond one line. Useless/opaque:
"BOUT No." is a seed field with a dev name - keep it, but call it "Bout number (repeatable)" and put NEW No. inside it.

**Fight screen, your turn** (`02`, `05`, `06`, `52`, `53`). Live and working: the stage targets (his head/body/legs, the
floor to step, yourself to set up) **and** the same five as rows in the left panel; the strip's 3 places, each with its
card's real numbers; GO / PASS with points and slots left and BREATH now -> after; YOUR CARDS (the whole hand, with what
each does and why it cannot be played); HINT; SPEED; HOW TO PLAY; EDIT HUD; the fight log; the position badge. Missing: a
one-click **CLEAR the strip** (TAKE IT OFF appears only after you click the card you want gone); a total "this turn does
about 6 damage" line; a warning when the card you just placed is the one he is most likely to answer. Useless: nothing is
dead, but **PASS sits as big as GO** and is what an empty strip gives you - the same button that a mistimed Space presses.

**Fight screen, his turn** (`11`, `48`, `55`). This is the best-designed screen in the build: each of his cards is a ? with
an ATTACK / NO ATTACK badge, the ? is clickable to Read, your one answer is named with its fits %, its stops % and - after a
read - an explicit "WRONG ANSWER - does not stop a head kick", plus TAKE IT ("no answer - keep it for a later attack") and
GO ON. Missing: after your Read, a line that says what the answer would have cost you; and the read counter never says what a
Read is worth in this moment. Useless: none.

**The strip and the log.** The strip stamps every card with its result ("HIT 3", "BLOCKED · HIS BASIC COVER", "HIS BASIC
COVER TOOK SOME"), which is the clearest thing on the screen; the log prints every card and why it did nothing. Missing: the
log cannot be filtered or cleared and it never says which round you are reading.

**Discard** (`22_bout1_round1_end.png`). Live: "8 CARDS · KEEP 7 / Drop one card", every card with what it does. Missing:
an order (worst last), a "keep the best 7" one click that the engine already knows - `MDTurn.default_discard()` is exactly
that function, and the bots use it; a human is asked a filler question every turn. Useless: the choice itself, most turns.

**End screen** (`29`, `34`, `46`, `56`). Live: who won, how (KNOCKOUT / DECISION / round), the three judges' cards, and five
numbers a side (damage, knockdowns, takedowns, positions won, submission tries), the bout number, REMATCH (same cards), NEW
BOUT (new cards), PICK FIGHTERS. Missing: **per-round cards and what decided it** - my two decisions read 28-29 on a striker,
a grappler and a balanced card and the screen never says which rounds went where or what to change; the fight log and the
stamps are hidden behind the panel; no change-rules and no change-HINT from here (both exist on the pick screen, one click
back).

**HOW TO PLAY / EDIT HUD** (`40`, `41`). Live: 8 lines that cover the whole game, and a real HUD editor (pick a box, drag,
edges resize, SNAP, RESET ALL, RESET THIS, HIDE, COPY, DONE, saved at once). Missing: the editor's **keys are nowhere on
screen** (Esc, arrows, Shift = 10 px, +/-, H = hide, Delete = reset - only in the code); HOW TO PLAY says "Hover any word"
but not that the ? cards are clickable, which is the one thing a new player must learn.

## TO REACH 10/10 (each specific enough to build, most important first)

**LOOK 6 -> 10.** 1) Make the title the game: one big PLAY card that is Puncher's Chance, the fight's settings on it, and
the shelved list behind one "the old game" line (a pick screen with no journey back to a career that is off). 2) Give the
stage a place: the page's own ring picture and crowd from `proto/mmaduel/web/img` (the .exe already loads card paintings
from `assets/decks`, so the pipeline exists), so the fight happens somewhere. 3) Draw the ground the way the page does from
0.607.2 (the mat from above, the top man's back to us) - the .exe has the six ground poses but not the tilt that makes them
tell apart. 4) Put the injuries on the men: the panels light head/body/legs as they are hurt; the stick figure should show
it too (a red limb, a limp) instead of only the bar. 5) The end screen in the page's 0.607.5 style: a finish card, the round
cards, the crowd - one screen, but the fight deserves one.

**CLARITY + FIRST FIVE MINUTES 8 -> 10.** 1) The first bout's first his-turn: force the Read (mark the ? "READ THIS ONE" and
say what a read does in one line) - it is the whole game and it currently costs a Study Him to discover. 2) Name every chip
where it sits: "COMBO 2" -> "COMBO 2 (+2% crit)", "CAGE 1/3" -> "CAGE 1/3 (at 3 he cannot step back)". 3) Fix the
"nothing reaches now" list to say when it is talking about **after** your strip cards ("after Step Back: HOOK needs CLOSE"),
which today contradicts the CLOSE badge. 4) On the pick screen, print each fighter's edge and gap and his v1.5 meter under
his stat bars - the fight already knows them. 5) A one-line coach note in the choices panel at the first turn of the first
bout only ("pick a zone, then the card; GO plays them left to right"), and it goes away for good.

**DEPTH 7 -> 10.** 1) Port the page's 0.607.4 rule (a later strip place offers only a card that can work if the fight goes
on) - the .exe still offers dead cards after a finishing blow, which teaches the wrong lesson. 2) Show the opponent's
adaptation inside the turn: the pack's own "she has adapted" note (14 words, replaces the coach's line) when a line of yours
stops working. 3) Make the second use of the same answer cost more (or name it): today the same cover wins twice with nothing
on screen to explain it. 4) Give the player a reason to hold a read: print what a Read is worth on the button ("a sure stop +
3 back") and let a Read be kept across a round for one attack you choose. 5) One more lever per fighter that is visible on
the stage (the v1.5 meters are exactly this - finish them for LIVE too, or the two rulesets play the same game).

**BALANCE 5 -> 10.** 1) Measure with the bot instrument I could not finish inside budget (LOOKAHEAD v a no-read policy,
seats swapped, 200 bouts, both rulesets) and put the number on the build; that is the only way to know whether my five losses
are the bot or me. 2) If the bot is ahead, hand the first bout a weaker opponent: the ladder the pack promises ("a bot that
looks one move ahead" for the first bout) instead of LOOKAHEAD in every seat. 3) State the difficulty on the pick screen
(one line: "the computer reads; HINT on shows you its pick") so a loser knows which knob he has. 4) Because a bout is 4-6
minutes and one loss is heavy, add the rematch-with-the-same-cards the end screen already offers (it works - REMATCH is the
same seed) and tell the player that. 5) Show the running scorecards in the round box (the page's round card does this; the
.exe's R1 R2 R3 chips only fill at the end), so a losing player knows he is losing while he can still act.

**SPEED 6 -> 10.** 1) Space must not press GO: at a commit question, Space with an empty strip does nothing (or asks "pass
the turn?"); it is the one input that can lose a turn by accident and it cost me two. 2) The discard is filler: one button
"keep the best 7" (the engine's own default_discard) with the option to open it and pick - measured, 12-20 of these a bout.
3) Remember SPEED across a session and show it on the pick screen: the default 1x is 83-98 s of animation a bout. 4) Auto
speed-up on non-events: when his card is NO ATTACK and I have no read, the whole turn is one GO ON - let it play itself with
the bell, and only stop me when something can be answered. 5) A turn timer that names the cost of the pause: "you have taken
40 s this turn" - the .exe is 3-6 minutes a bout and nothing on screen tells you the clock is real.

**PLAY 6 -> 10.** The three that would have made me start a sixth bout immediately: 1) the fix in SPEED 1 (the accidental
pass), 2) the per-round cards in the end screen (BALANCE 5) so a loss teaches something, 3) a weaker first opponent
(BALANCE 2) so a new player wins once before meeting the reader.

**THE .EXE v THE PAGE 6 -> 10.** 1) Port 0.607.4's offered-cards fix into `PCOptions.plan_options` (the page's line:
`if (plan.length && !P.some((p) => !p.over && canPlay(p, pi, c))) continue;`) - it is 4 lines and it is a defect the owner
himself found. 2) Ship the page's 0.607.5 show in the fight screen: tale of the tape, the ROUND n slam, the round card with
the judges' scores, the hit effects and the five finishes. 3) The rendered fighters and the ring (0.607.3) - the step that
makes the .exe look like the page instead of a prototype. 4) The fight's own menus: settings (sound, text size, HINT, rules),
a pause, and the RULES picker reachable without leaving a bout. 5) THE GAUNTLET (0.606.7) as the second door on the title:
it is the page's best idea and the .exe has no long-form mode at all.

**OVERALL 6 -> 10.** The fight screen is already the page's fight and it works; ten means the four things around it: the
title learns to be a game (LOOK 1), the end screen tells you what happened (BALANCE 5), the offer fix and the show land
(EXE v PAGE 1-2), and Space stops being able to lose a turn (SPEED 1).

## TOP 5 (across every score)

1. **Never let Space pass the turn** (SPEED). At a commit question with an empty strip, Space does nothing or asks - the
   button PASS already exists. It is the only input in the game that can cost a turn by accident, and it cost me two in
   bout 1; every other score I marked down has a moment where I was not looking at the screen.
2. **Port the page's 0.607.4 offered-cards fix** into `PCOptions.plan_options` (4 lines, one diff against `options.mjs`).
   The owner asked the question himself ("why i have option to standup from standing position ?"); the .exe still answers it
   wrong by offering a card that cannot work.
3. **The end screen must tell you what happened**: per-round cards, which rounds each judge gave, damage by round, and the
   fight log one click away. Today two of my five bouts died on 28-29 on all three cards with nothing to learn from.
4. **Name the chips and the edges where they sit** (COMBO, CAGE, MOMENTUM, SUBMISSION THREAT / CONTROL / CHOP / COMBO CHAIN,
   and each fighter's edge + gap on the pick card). Every one of them already exists and each one changes a decision; the
   amount of play they change is invisible right now.
5. **One weak first opponent, and say who reads.** LOOKAHEAD in every seat, at every ruleset, for a player who has never
   read a ?, produced 5 losses in 5 bouts for me. Give the first bout a one-step bot, print "the computer reads its hand and
   yours" on the pick screen, and put HINT's promise ("shows you its pick") in the same line.

## The 10/10 drawing

`docs/review608/REVIEW608_ZIVA_10of10.html` (+ `..._10of10.png` rendered with `tools/render_mockup.py`): my own drawing of
the fight screen at 10/10, 1920x1080, CSS and SVG only - the same proven bones (panels, round box, stage, choices, strip,
GO panel, log) with the five fixes above drawn where they belong: a named chip row, the offer check ("can this still work?"),
a per-place TAKE IT OFF and a turn forecast, the round-by-round scorecards in the box, the coach note, and Space printed as
SPEED rather than GO.

REVIEW608 ZIVA DONE
