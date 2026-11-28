# MMCPLAY1 - Claude's playtest of the Mixed Martial Cards demo rules (S577)

Played on their own rules, offline, through `ops/research/mmc_harness/play_cli.mjs` (their rules code from the installed
demo, our harness; no save touched). Notes in our words; nothing of theirs is copied here.

| bout | my deck | against | how it was played | result |
|---|---|---|---|---|
| 1 | Kickboxer | their campaign boss "Blackout" Reyes (match-4) | by hand, every decision | **won, TKO round 3** (79 HP v 0) |
| 2 | Combos +distance cards | their AI, Leg Decimator +distance cards | by hand to round 2 (10 exchanges), then my written rule | **won, judges** (59 v 55) |
| 3 | Leg Decimator | campaign "Tough-looking Kid" (match-3) | my written rule (`play_cli.mjs finish`: how I played bouts 1-2, as code) | **won, judges** (61 v 24) |

Logs: `E:/FightCamp/wt_tmp/MMCPLAY1/claude/b1..b3.json.log.txt` (scratch, not in the repo).

**HARNESS BUG, found after these three bouts:** the harness gave each fighter +0 stamina at the rest between rounds; their
server gives +30. All three of my bouts (and Dola's) ran with that bug, so every "no stamina left" moment from round 2
on is partly OUR harness, not their design. It is fixed for all new bouts (`restStamina`, default 30), and every
AI v AI / random / rule measurement in docs/MMCPLAY1_RESULT.md was rerun with the fix. The old bouts keep `rest: 0` in
their state files so they still replay exactly.

## Fun 6 / Depth 6 / Clarity 4

- **Fun 6.** The good moments are real. Bout 1, R2 E6: I was Off rhythm and could not react, so I had to guess blind. I put up
  a head block, and it stopped his full-power hook. Bout 2, R2 E7: a blind High guard stopped his full-power head kick and
  won the initiative back. Bout 1, R2 E7: my Superman Punch shows to him as a Calf Kick. He dodged a "leg kick" three times
  in a row and ate three punches to the head. But the middle of every bout is the same loop: feint, he bites, full power.
- **Depth 6.** Three real levers: when to feint, when to end an exchange (the cost climb: my full-power cross cost 9
  stamina on the 5th attack of an exchange), and blind guessing while Off rhythm. Everything else goes on autopilot:
  block by line (head / body / legs), play the free instants (Windmill, One-two).
- **Clarity 4.** One turn is up to five decisions, and three of them are "nothing to do here" clicks. My harness passed
  for me 2-4 times a turn. Combo keeps the initiative even when you block it (bout 2, R2 E7: I blocked his body hook and
  he still kept the initiative), which reads as a bug until you learn the rule. (The stamina starvation I saw - 0-15 stamina by round 2, rounds 3-4 of bout 2 all passes - came
  partly from the harness bug above, so I do not score it against them.)

## The structure, part by part

- **Initiative: interesting.** The whole game is about who attacks. It changed hands on 35% of attack turns (AI v AI).
  Each way to win it back is a decision: a block (only against a non-combo attack), a counter, calling a feint, or a blind
  prediction while Off rhythm.
- **The three windows: one live, one rare, one mostly dead.** Reaction is the normal answer: a card in 50% of attack turns.
  Prediction is the best moment in the game, but it only comes up when you cannot react: 16% of attack turns. Surprise has
  a card in 14% of turns and is mostly free utility (Windmill, One-two, Lightning Reflexes). Decision-wise it is a
  "continue" button.
- **Long range: a rule, not a place.** 46% of attacks. It only matters as "cannot be countered by a reaction" plus "no clinch
  this turn". It never felt like distance.
- **Create distance: weak and confusing.** It is not in any starter deck. With the cards added it came up in 8% of attack
  turns. When the defender uses Disengage, the ATTACKER keeps the initiative and his stamina costs reset (bout 2, R2 E9:
  his Disengage gave me a fresh, cheap exchange), so it helps the man it is used against. Pursue takes the initiative even
  when no distance was made (bout 2, R2 E9): a 2-stamina "buy the initiative" card. Their AI never plays Pursue.
- **Feint mode: the engine, but not a free win.** It works both ways: if he answers it, he can't react next turn; if he
  lets it go, you lose the initiative. Their AI bit 58% of feints (6 of my 7 in bout 1). But once the rest was fixed, my
  feint-first rule won only 5 of 20 bouts against their AI (0 of 10 against Leg Decimator: all TKO, leg kicks), while
  random play won 9 of 20. The feint loop looked dominant only while my harness starved both fighters of stamina.
- **Clinch door: shut.** No starter deck has a Clinch card. With Clinch added to both decks, their AI never played it in 12
  bouts, so I never reached the grappling game.
- **The exchange that gets dearer: the best rule in the game.** It caps combos without a hard limit and makes "end the
  exchange now or one more?" a real question on every turn.

## Bugs seen in their game (none of ours to fix)

1. Their AI cannot read a disguised card. It dodged the same Superman Punch as a "leg kick" three turns running (bout 1, R2 E7).
2. Their AI never plays Pursue or Clinch, and its campaign AIs use no distance cards: two of their six structure pieces never
   show up against the computer.
3. (Withdrawn: "stamina barely comes back at rest" was our harness bug, see the top.)
4. Pursue gives the initiative with no distance on the table (it may be meant; the card text says it prevents distance).
5. Their hard AI is barely better than random: with the rest fixed, Combos played at random won 9 of 20 against it
   (4/10 against the hard generic AI, 5/10 against the campaign boss). That points to a lot of luck in the draw, a weak
   AI, or both. (Before the fix I measured 14 of 20; that number was the harness bug.)
6. One deck is much too strong: Combos won 9 of 10 non-mirror AI v AI bouts (Leg Decimator 1 of 9).

## Build: 6/10 as a game I would play again

The one thing that would raise it most: an opponent that reads back. Against a human, the feint/predict layer would be a real
mind game; against this AI the result sits close to a coin flip (random play wins 45%). Their own PLAY screen says multiplayer is the recommended way to play.

## Three ideas for Puncher's chance from their structure

1. **The exchange that gets dearer.** Problem it solves: our beats feel the same one after another, and nothing makes a
   long attack streak riskier than a short one. In ours: each beat in a row that you press costs +1 stamina, and the count
   resets when you step back or he takes the lead. "One more or reset?" becomes a choice on every beat.
2. **Off rhythm after you answer a feint.** Problem it solves: our feint is too strong and has no clean answer (S567 league:
   "the feint is the broken plan"). In ours: a feint the defender lets go hands him the lead. A feint he guards against
   leaves him with no guard change next beat, so he can only guess blind. That gives the feint a price and a reward, and
   the blind guess becomes a moment.
3. **The guess is only blind when you are behind.** Problem it solves: in ours, both men choose blind every beat, so no beat
   stands out. In theirs you see his card unless you are Off rhythm. In ours: you plan after seeing his tell, except on a
   beat after you were caught (staggered or Off rhythm), where you plan blind. Being behind feels different, and getting
   out of it is a read.

Not for us: their windows as separate clicks (3-5 decisions a turn, 2-4 of them empty), Combo keeping the lead through a
block (the block feels worthless), and distance as a flag instead of a place. Our range track already does distance better.

MMCPLAY1_CLAUDE DONE
