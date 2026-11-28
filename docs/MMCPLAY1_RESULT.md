# MMCPLAY1 - our agents play Mixed Martial Cards (demo) on its own rules: what its structure teaches (S577)

Owner S569: "can you make the agents play it in the background ?", "i care about the way they structured it and their
rules". S577: "have the playtesters provide solutions report bugs and rate the current build after they play it and
suggest ideas". Read-only use of the installed demo; notes and numbers in our words; nothing of theirs is in the repo.

## How it was done
- `ops/research/mmc_harness/` (our code only). `extract.mjs` copies the demo's `dist/` out of the INSTALLED `app.asar` into
  `E:/FightCamp/wt_tmp/mmc_x` and replaces their server (`index.js`: express, Steam, saves) with four empty functions;
  `uuid` and `ws` are stubbed. `engine.mjs` builds a match the way their server's `createGame` does (the same player and
  game fields, their AI objects, their campaign opponents) and runs their own `gameTick` / `playCard` / `skipTurn` under
  a virtual clock: a 4-round bout takes ~20 s. `deob.mjs` makes their obfuscated modules readable, for notes only.
- No network, no Steam, nothing saved: every run checks the save folders (`%APPDATA%/MixedMartialCards-*`) and the install
  folder. **0 files changed** in every run.
- `match.mjs` = their AI v their AI, one line per turn. `play_cli.mjs` = you v their AI by text, replayable from a seed
  (for chat seats). `play_by_message.mjs` = the chat-seat driver (Dola). `peek_check.mjs` = does their AI peek.
- HARNESS BUG found mid-task and fixed: rest gave +0 stamina (their server gives +30). Every number below is from the
  rerun with the fix. My three bouts and Dola's two were played before the fix (marked).

## Their AI v their AI (rest fixed; `match.mjs`, logs in E:/FightCamp/wt_tmp/MMCPLAY1/fixed/)

| | 21 bouts, the three starter decks | 12 bouts, the same decks with 2 each of Push kick, Disengage, Pursue, Clinch (OUR variant) |
|---|---|---|
| turns a bout (attack turns + exchange-ending passes) | 51.6 (40.0 attacks) | 58.8 (45.8 attacks) |
| attacks an exchange | 3.5 | 2.6 |
| **initiative**: the attacker keeps it / loses it, per attack | 65% / 35% | 62% / 38% |
| why it moved (per attack) | Combo keeps it 30%, defended 25%, not defended 22%, feint bitten 13%, feint called 7%, counter 4% | Combo 23%, defended 23%, feint bitten 19%, not defended 16%, feint called 7%, Push kick 5%, Disengage 5%, counter 4% |
| **windows** with a card played, per attack: prediction / reaction / surprise / no answer at all | 18% / 52% / 15% / 21% | 19% / 53% / 17% / 16% |
| **long range** share of attacks | 47% | 54% |
| modes: normal / full power / **feint** | 49% / 28% / 23% | 45% / 27% / 28% |
| **feints**: bitten (he answered it, now Off rhythm) / called (he let it go, took the initiative) | 58% / 28% | 67% / 24% |
| **create distance** | 0 (no starter deck has the cards) | 10% of attacks (Push kick 35, Disengage 29; Pursue 0) |
| **clinch** entries | 0 | 0 (their AI never plays Clinch) |
| results | KO 17, TKO 3, judges 1; 11 of 21 over in round 2 | judges 6, KO 4, TKO 2 |
| deck wins, non-mirror | Combos 9/10, Kickboxer 4/9, Leg Decimator 1/9 | Combos 4/6, Kickboxer 3/5, Leg Decimator 1/5 |

Their AI against two simple players of ours (Combos deck, 10 seeds each, `play_cli.mjs live auto=random` / `finish`):
- random legal plays: won **4/10** v the hard AI (Leg Decimator), **5/10** v their campaign boss "Blackout" Reyes.
- Claude's written rule (feint, then full power while he is Off rhythm; answer by line; end the exchange after 4 attacks):
  **0/10** (all TKO, leg kicks) and **5/10**. A simple feint loop does not beat their AI.
- Does their AI peek at the face-down card when it predicts? Its blind guess covers the attack's line 51% of the time
  against 44% for a blind guesser with the same mix (79 predictions, `peek_check.mjs`): no clear peeking.
- Before the rest fix the same runs gave random 14/20 and mostly judges' decisions: stamina at 0 from round 2. Those
  numbers are dropped.

## The playtesters

| seat | bouts | fun / depth / clarity | build (would play again) | full page |
|---|---|---|---|---|
| Claude | 3 won (TKO boss; judges x2). Played before the rest fix; bouts 2 (from round 2) and 3 by my written rule | 6 / 6 / 4 | 6 | ops/research/mmcplay1/MMCPLAY1_CLAUDE.md |
| Dola | 1 lost (judges, v the boss), 1 unfinished (round 3, ahead on the head) | no scores: seat taken by another session before the report | - | ops/research/mmcplay1/MMCPLAY1_DOLA.md |
| Ziva, Kalli, John, Maria | not played: Ziva only through its own chat (S577 note); the Grok bots are out of quota | | | |

What the two of us agree on (each seen in our own bouts):
- **The engine is three levers:** the feint (answer it and you are Off rhythm; let it go and you lose the lead), the
  exchange that gets dearer (when to stop), and the blind guess when you cannot react. Both of us also found the disguised
  card (a punch shown to him as a calf kick).
- **Long range is a word, not a place.** It means "can't be countered by a reaction". Dola read it as distance ("we're at
  long range ... instead of closing into his counter range"). It misleads.
- **Many clicks are not decisions.** The surprise window was "PASS, my attack is already committed" for about a third of
  Dola's plays, and the free cards (Windmill, One-two) are always played.
- **Create distance and the clinch hardly exist.** No starter deck has them; their AI never plays Pursue or Clinch; in 12
  bouts with the cards added, create distance came up in 10% of attacks and the clinch never.

Bugs in their game (theirs, not ours to fix): their AI cannot read a disguised card (it dodged the same "leg kick" three
times running); their AI never plays Pursue or Clinch; Pursue takes the initiative with no distance made; one deck is far
too strong (Combos 9 of 10 non-mirror wins); their hard AI is close to a coin flip against random play (11 of 20).

## Five lines for the owner: what of their structure would make Puncher's chance better, and what would not

1. **Take it: the exchange that gets dearer.** Each beat in a row that you press costs +1 stamina, reset when you step out
   or lose the lead. It gives "one more or reset?" on every beat, the decision our same-feeling beats lack.
2. **Take it: the feint with a price on both sides.** A feint he guards against leaves him unable to change guard next beat;
   a feint he lets go hands him the lead. That is the clean answer our too-strong feint (S567) never had.
3. **Take it, with care: blind only when you are behind.** You normally plan after seeing his tell. On the beat after you
   were caught (staggered or Off rhythm) you plan blind. Being behind feels different, but Dola avoided guessing, so it
   needs a clear picture and a real payoff when the guess is right.
4. **Leave it: distance as a card word.** Their "long range" and "create distance" are flags, not a place. They confused a
   careful reader and barely came up in play. Our Long / Mid / Inside track already does distance better.
5. **Leave it: answer windows as separate clicks, and a lead that survives a block.** 3-5 decisions a turn, 2-4 of them
   empty, and Combo keeping the initiative through a block (30% of all their initiative moves) made the block feel
   worthless. Keep one plan per beat, and let a good guard win something.

MMCPLAY1 DONE
