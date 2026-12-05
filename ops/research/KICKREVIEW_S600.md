# KICKREVIEW - the owner's kickboxing deck review (v0.600.8), 5 Dec 2026 (S600)

Source: HIS Claude Doc "Puncher's Chance - Kickboxing Deck Review (v0.600.8)", https://claude.ai/artifact/KAJ6zhF5GT8NxdN3SLfyVJ
(read with the docs connector, never web-fetched). This page is a faithful condensed copy; quoted strings are the screen's own
words as he wrote them down. Re-read the doc itself before a brief changes anything he did not list here.

## His verdict
Kickboxing is a real design change, not a reskin: Long is a weapon now. What works: the leg bar; checks make a kick a two-way
bet; defence became reads; the CRITICAL beat ("One more punch, or bank it"); jab - cross - body kick went 15-0.

## Bugs (his list, his fix beside each)
1. Combination legality is half-enforced: `Low Kick -> Jab` is accepted; `Jab -> Knee -> Cross` is accepted and then THROW is
   greyed with no message. -> Block it AT THE CLICK and name the reason.
2. Fast clicking builds illegal combinations (Low Kick + Body Kick + Head Kick). -> Validate on commit too.
3. Three names for one rule: `A KICK ENDS THE COMBINATION` / `one kick only` / `kick ends it`. -> One wording everywhere.
4. Three percentages for one decision: Trade 56%, the Teep sub-button 95%, the result line "Iron's guard stops 48%". -> Show
   the one number that applies.
5. A dead corner card: "Ice and the towel - +0 head, you have 122 of 122". -> Hide or swap it when the bar is full.
6. Card text is cut: `KICK - HI...`, `IN 67%: jams any`, `Block high sto...`, `his Body Jab is...`. -> Size cards to their text.
7. A debug string on screen: "his kicks from Long: LOW 0 - HIGH 0 (Head 0, Body 0, Teep 0)". -> Remove it.
8. The range strip stayed CLOSE while the header said `FROM MID` after a queued step back. -> One projected range in both.
9. Cards move while he builds (the second click lands on a different card). -> Positions stay fixed.

## Balance (his reading from play; to be measured before any number changes)
- THE TEEP IS OVERTUNED: 1 stamina, 95%, 5-8 damage, keeps the lead, works at Long and Mid, and as a Trade it stopped his whole
  combination. The Jab has no reason to exist outside Close.
- THE LEG BAR HAS NO MIDDLE: 36 points, a kick takes 5, a check 3; `1 MORE LOW KICK = HURT` was showing after one kick each.
- NOTHING IN THE CORNER TREATS LEGS: the card labelled LEGS gives stamina.
- RUB THE RIBS DOMINATES: +5 body and +1 stamina an exchange for six exchanges.
- THE PRESS HAS NO DOWNSIDE: 3 stamina, "he can't defend", he won 23-0 with it.
- THE HEAD KICK IS A TRAP: 3 stamina, 66%, must go last, and is the card most often cancelled.

## Presentation
- The art is still boxing: gloves, boots, punch portraits on kick cards; the fighters never kick in the animation.
- The opponents are still boxing archetypes. He wants a low-kick specialist, a teep-and-points man, a clinch-and-knees man.

## HIS THREE FIXES FIRST
1. One combination rule, one message, enforced at the click.
2. Nerf the Teep, or make a missed one cost the lead.
3. Give the legs a real slide, and a corner card for them.

## What we do with it (S600 decision, Claude)
- KICKUI1 (`ops/research/TASK_KICKUI1.md`): bugs 1-9, the fight screen, both homes. Launch after RESOLVE3 is merged (one
  fight-screen worker at a time).
- KICKBAL1 (to brief after LOCK1AP merges, so it probes on the locked boxing rules): the Teep, the leg bar's slide + a legs
  corner card, Rub the ribs, the press, the Head Kick. Probe first, grid search for the best fixed plan
  (memory: feedback_bars_must_search_s600), both homes, nothing ON before its bars pass.
- Presentation: kick pictures in the ring and kick card art = TEEPART1 and its family (queued); three kickboxing house fighters
  ride on KICKBAL1 (their habits are DEFENCE6's subject too).
