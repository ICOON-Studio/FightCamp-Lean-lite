# DEFENCE3 - defence by body part, probe round 3: a read that pays, a cover that costs, no dead Guard face (S597)

Kind: design probe (no build in the game files). Model: claude-opus-5-5. Discipline: boxing first, the kick deck second.
Why: DEFENCE2's two fresh critics (ops/research/defence2/CRITIC_A.md, CRITIC_B.md): DEPTH 6 and 5, BALANCE 6 and 6 (bar 7, owner
S596 "maket it 7"). Both agree: COVER is a real answer but a hedge that LOWERS the thinking premium (two-step v one-step 55.0 -> 50.9);
the Guard card face is dead (stops 0.01-0.12 a bout); CHECK is replaced by COVER on the kick deck; the boxing "today" rows were run with
genTie 0 while the game has genTie 1 since CARDS2 (fight4_rules.mjs:92); the feint "pays" mostly because COVER made it safe
(feintPunish 1.21 -> 0.22 a bout). His idea behind all of it: defending by body part.
Read first: ops/research/WORKER_S566.md, this brief, both critic reviews (their "To reach 10/10" lists = your spec), their pictures
(CRITIC_A_10.png, critic_b_10.png), DEFENCE2_MAP.md, docs/DEFENCE2_RESULT.md, ops/research/defence2/ (probe scripts, scratch.patch).
Run `python ops/Tools/prior_research.py defence cover feint guard` first and say which study's verdict this follows.

## Decided (Claude, designer)
1. CUT the Guard card face (both critics). The face counter goes with it, so a seed replays the same bout.
2. CATCH: a correct HIGH / LOW that stops his last (or a heavy) punch opens a light counter window (reuse openWindow,
   counterMinW 1). COVER and a wrong-zone block never open it. This is the read's own reward.
3. COVER COSTS, two ways, probed alone and together: (a) it leaks by length - coverPen on punch 1, +10 for each punch after
   (guardFade's shape); (b) under genTie each COVER gives the leader +1 generalship.
4. The feint bites only the answer it fooled, by line: a faked straight bites SLIP and the block on its zone; a faked hook bites
   ROLL and the block on its zone. Every answer has one clear way to be wrong.
5. CHECK pays its own way on the kick deck: only a CHECK hurts the shin; COVER against a leg kick resolves 'blocked', not
   'checked'. CHECK is always offered, with its own stop % on the button. Off rhythm ports to the kick-deck fake too.
6. Fix the kick-deck bot crash in the bot (filter the look-ahead answer through the real answers), never with a rules-gate patch.
7. The read is shown (his feint rate by slot, his head:body split after each opener, this fight only): a menu-table row for later,
   not built in this round.

## Probe (scratch copies only; the repo rules stay as they are)
- Baseline FIRST on today's rules (genTie 1), then each switch alone, then the set.
- 4 seeds x 240 bouts a row (480 for habit and think rows); every bar printed with its +/- (95%); a bar passes only when the whole
  interval sits inside it.
- Fix the probe habits both critics flagged (kick `face` overriding, the noFeint fallback) before any row.
- Run D1 (COVER, no off rhythm) with feinter / noFeint, to tell which switch makes the feint pay.
Bars: thinking premium two-step v one-step 55+ (outside the noise); always-COVER 45-52 with its stoppage rate 15%+;
always-HIGH / always-LOW under 42; styles 45-55, worst pairing 58 or less; always-feint and never-feint both under 50; the
early-ending rate beside every coverPen row; kick deck: CHECK used 10%+ by the bots, K2 on the real files.

## Feedback loops
- CATCH -> more counters -> the bots read zones harder -> more zone blocks -> more catches. Cap: counterMinW 1 (light punches
  only), one window a exchange; trial: one rep of always-HIGH must stay under 42 before the full probe.
- COVER -> generalship to the leader -> he wins close rounds -> the coverer must open up. Cap: +1 a COVER, genTie only breaks ties.
- Feint -> off rhythm -> easier hits -> more feints. Cap: feintCap 1 a exchange + feint stamina; always-feint under 50.
- Zone habit -> the bots' habit memory aims at the open zone. Cap: the memory window; habit edges 42-58.
One-rep trial run of each loop before the full probe, printed first in the result.

## OWNED FILES
ops/research/defence3/ (probe scripts, scratch copies, rows, DEFENCE3_MAP.md), docs/DEFENCE3_RESULT.md. No change to
proto/twohands/core/*.mjs or scripts/rules (a scratch copy + a patch file, as DEFENCE2). Node only (no Godot). Nothing opens on the
owner's monitors. Commit by pathspec (git commit -- <files>).

## Then
DEFENCE3_MAP.md with the menu table (every place it appears and what it is wired to) and the probe rows. Print for the main session
two critic commands (critic A plain, critic B code-checked), briefs as defence2/CRITIC_BRIEF_A/B.md with round 3 and the new files.
DEPTH and BALANCE only, no fun score (owner S596). Bar 7 on both from both critics before anything reaches his board.

## Prior research
DEFENCE1 / DEFENCE2 results and critics, CARDS2_RESULT (genTie), THINK / core3_skill (the thinking premium), DEPTH_SCOPE_S534.

## What would a human do?
A coach teaches a high guard that catches and fires back, and a shell that survives but gives away the round: two real choices.

## Prefab check
None: our own rules.

## Acceptance
Every bar inside with its interval (or the plain reason it cannot be), both critics 7+ on DEPTH and BALANCE.
