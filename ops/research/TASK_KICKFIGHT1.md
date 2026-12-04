# KICKFIGHT1 - the kickboxing fight: PLAY on the kickboxing deck, web first, then the .exe (owner S597)

Kind: build (rules in both homes + the fight screen in both homes). Model: claude-opus-5-5. Discipline: kickboxing.
Why: owner S597: "how do we add kickboxing fight next and fix the progression ?" (the progression half is TASK_PROGRESS2).
Today: the kick rules exist ONLY in the MMA engine (proto/twohands/core/fight4m_rules.mjs + fight4m_data.mjs: low kick, body
kick, head kick, teep, knee, the check; critics 6-7, bar 7). The fight screen (fight4.html, the .exe scripts/ui/fight4) runs the
BOXING engine (core/fight4_rules.mjs, its port scripts/rules/fight4/*.gd) - no kick anywhere. On the DECKS page (DECKS1) the
kickboxing panel's PLAY is grey.
Read first: ops/research/WORKER_S566.md, this brief, docs/DECKS1_RESULT.md, fight4m_data.mjs (CARDS, TUNE, POOL: the kick
numbers that passed), fight4_rules.mjs, scripts/rules/fight4/F4Rules.gd + F4Data.gd (the port), tests/fight4_match_test.gd (or
the JS/GD 0-diff test the port uses), memory feedback_card_art_from_our_poses_s591. Run
`python ops/Tools/prior_research.py kick deck fight4 kickboxing` and say which study's verdict you follow (KICKSPEC, KICKFIX2-4).

## Decided (Claude, designer and developer)
1. ONE ENGINE, TWO DECKS. The kicks come into the boxing card engine (fight4_rules.mjs / F4Rules.gd) as a `deck` field on the
   bout: "boxing" (today, untouched) or "kickboxing" (boxing's punches + the kick cards of fight4m: low kick, body kick, head kick,
   teep, knee, the check as the leg defence), with fight4m's tuned numbers (TUNE kicks / checkBack and the KICKFIX4 fixes that
   passed). No second fight screen. The MMA engine stays as it is (its ground and clinch are not this task).
2. THE BOXING DECK DOES NOT MOVE: every boxing bout is identical before and after (the watch test, the JS/GD match test, seed for
   seed). A boxing bout never deals a kick.
3. Balance probe before the screen: kickboxer v kickboxer (4 seeds x 240 bot bouts, with intervals): no card in > 40% of plays,
   each kick used 5%+, red/blue 45-55%; boxer-deck v kickboxer-deck under the same rules (the boxer may not kick) 25-45% for the
   boxer. A failed bar = tune the kick numbers inside this task (two rounds at most), then say so.
4. Ring pictures: the screen shows a kick with the ring pictures we have (assets/fight4/men, proto/twohands/img: list what kick
   frames exist; KICKCLIPS2 renders on E:/FightCamp/tmp/kickclips2 are OUR rig). A kick with no picture yet shows its card art
   large in the ring tile (an honest stand-in) and goes on a list for the render step (Part C).
5. Card faces: the kick cards use cardface.js / Fight4CardFace.gd like every card (CARDFACE4B owns those files: use, do not edit;
   if a kick needs a face change, write it in the result for CARDFACE). Card art from DECKS2 (the gear fix running now):
   barefoot, gloves, shorts, ring.

## Do
Part A (web): fight4_rules.mjs deck field + kick cards; the bots play the kick deck (fight4_bots.mjs reads the hand, not a
fixed list); fight4.html?deck=kickboxing; the DECKS page's kickboxing PLAY opens it (decks.js: READY); the narrator words for
kicks (narrate4.js: one line each - "LOW KICK lands - his leg -2"); version.js next number + changelog line. Node tests: the
existing fight4 checks green + a new kick check (every kick resolves at each range, the check answers a low kick, a boxing deck
never deals a kick).
Part B (.exe): port to scripts/rules/fight4 (F4Data / F4Rules: the deck, the kick cards) with the JS/GD 0-diff match test
extended to kickboxing bouts (50 bouts, 0 diffs); TITLE > DECKS > KICKBOXING > PLAY opens the fight screen with the kick deck
(scripts/ui/decks PLAY wiring: one line); tests/fight4_screen_test.gd gets a kickboxing run (deals kick cards, a full bout ends).
Part C (after SHARPMEN2 ships and no windowed render runs): the missing kick ring frames rendered the way the punch frames were
(our rig, both corners, landed / blocked / checked / missed), each opened at full size: the kick lands on the OTHER man.

## OWNED FILES
proto/twohands/core/fight4_rules.mjs, fight4_bots.mjs (the deck reading only), fight4.html (the deck parameter), decks.js (the
kickboxing PLAY line), narrate4.js (kick words only; NARRATE6 / NARREXE1 own the rest - pull main before you edit), version.js,
scripts/rules/fight4/F4Data.gd, F4Rules.gd, F4Bot.gd (deck reading), F4Narrate*.gd (kick words), scripts/ui/decks/ (PLAY
wiring), the kick frames in assets/fight4/men and proto/twohands/img (new files only), tests/fight4_*_test.gd (kick runs),
docs/KICKFIGHT1_RESULT.md, docs/kickfight1/, ops/previews/s597_kickfight1/. Not the screen layout files (HUDC4 owns them), not
cardface.js / Fight4CardFace.gd. After any rules change: remake the watch data from a clean archive
(`node proto/twohands/tools/f4_two_bots.mjs base=spawn seed=4242 save=tests/data`) and say so.
Godot only through `python ops/Tools/godot_slot.py run --who kickfight1 -- <cmd>` (never with timeout); stills on the hidden
desktop; one windowed render at a time; nothing opens on his monitors. Own clean worktree off main. Commit by pathspec. If
ArcheAge runs and RAM passes 85%, pause. Do not push the public site.

## Then
The probe table, the node + Godot tests green (exact pass lines), a still of the web kickboxing fight at 1920 and his 945 window
and one of the .exe, a 30 s film of a kickboxing bout (web), opened by you. Print for the main session ONE fresh critic command
(CRITIC_PACK + CRITIC_ACCESS first; DEPTH and BALANCE of the kick deck, READS on the screen; bar 7; no fun score until he plays).
Post: `python ops/Tools/agent_comms.py ask "Kickboxing fight: play it - OK?" --options "OK|Needs changes" --attach <still>`.
Tell the main session to export. DONE line.

## Prior research
KICKSPEC, KICKCLIPS2, KICKFIX2-4 (the limp loop capped, the checked low kick costs the kicker 2), DECKS1, FIGHT4MMA rounds.

## What would a human do?
A kickboxing game adds the legs to the same fight system a boxing game has, with the check as the leg's block, and tests that the
boxing game it came from did not change.

## Prefab check
Our own engine and fight4m's tuned kick numbers; our rig's kick renders.

## Feedback loops
1. Leg damage -> slower steps -> more leg kicks land: capped by the KICKFIX4 limp cap (keep it; print one bout's leg bar first).
2. A checked low kick hurts the kicker -> fewer low kicks -> the check is taken less -> low kicks pay again: a balancing loop;
   the probe's "each kick 5%+" bar watches it.
One-rep trial: one printed kickboxing bout, beat by beat, before the 4 x 240 probe.

## Acceptance
PLAY on the kickboxing panel opens a kickboxing fight in both homes; the boxing deck 0-diff; the probe bars met; tests green; a
fresh critic 7+ on DEPTH and BALANCE; his board answer.
