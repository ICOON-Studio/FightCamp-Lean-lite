# SPECIALS1 - jumping and spinning kicks as SPECIAL cards (flying knee, spinning back kick, jumping switch kick) (owner S597)

Kind: mechanic design + greybox probe (rules copy) + critics; the build waits for his board answer. Model: claude-opus-5-5.
Discipline: kickboxing (and MMA / muay thai where the move is legal). START AFTER KICKFIGHT1 PART A HAS COMMITTED (the kick deck in
fight4_rules.mjs): you probe a COPY of that file.
Why: owner S597 "will have jumoping kicks ?"; told they fit as special cards (big when they land, open and tired when they miss,
like the Superman punch), he said "Yes, design them". He asked about installing Tekken 7 for reference: no (disk, and nothing of
it may be used) - references come from videos and frame data, read for numbers in our own words.
Read first: ops/research/WORKER_S566.md, this brief, TASK_KICKFIGHT1.md + its result, proto/twohands/core/fight4_rules.mjs (the
kick deck after KICKFIGHT1), fight4m_data.mjs (kick numbers, the KICKSPEC Superman punch), the METHOD lines in NEXT_SESSION_PROMPT.md
("A SPECIAL MOVE IS WORTH WHAT THE ANSWERS TO IT ARE" - KICKSPEC1; "the size of a bonus is a lever before the choice of it" -
CORNER3), TASK_PIVOT1.md (the same probe shape). Run `python ops/Tools/prior_research.py flying knee spinning superman special`.

## The design (Claude, designer - the probe may change the numbers, not the shape without saying why)
Three SPECIAL cards, each 3 stamina, at most ONE special per exchange, and a special cannot be the first card of a bout:
1. FLYING KNEE - a jump in from Mid to the head: closes the distance (ends at Close), big damage + high crit. Answers that work:
   step back (he jumps into nothing and lands off balance), a straight to the face as he comes (a counter crit chance), block high
   (cuts damage). A miss: he lands at Close off balance - his next answer -X (he cannot slip / roll that exchange).
2. SPINNING BACK KICK - Mid / Long, to the body (or head): very hard to read (it shows only KICK), big body damage. Answers: the
   check does nothing (it is not a low kick), step in (jams it: the kicker is hit with his back turned, +crit for the answer), cover
   body. A miss: his back is turned - the other man's next punch +hit and +crit.
3. JUMPING SWITCH KICK - Mid, to the head: a fast head kick off a switch (the feint of the stance). Faster than the head kick (beats
   a slow punch), less damage than the flying knee. Answers: block high, slip under is wrong (it is a kick), step back.
Each special: a stamina cost that hurts in a long round, a TIRED state after a miss (stamina -1 extra), and the narrator's cause
record names it ("He jumped into the step back").
Unlock (later, with PROGRESS2): a special needs its base kick at Sharp (60). For the probe: every kickboxer has them.
Art and clips (later, its own brief): our rig's flying_knee_punch_mixamo is on disk (assets/anim/kicks), a flying side kick and
spin kicks are in his Downloads Mixamo pool (check each before any download); card art from our pose (never a text prompt).

## Do
1. A COPY of the kick rules (proto/twohands/tools/specials1/), switch TUNE.specials (0 = KICKFIGHT1's deck, 0-diff proven on 50
   seeded bouts). Never edit the live rules file.
2. One-rep trial: one printed kickboxing bout with every special and its answer.
3. Probe, 4 seeds x 240, look-ahead bots, intervals. Bars:
   S1 each special used in 3-12% of leads (special = rare), no special over 15%.
   S2 a special-spam bot (throws one whenever legal) v the field wins 35-50% (the misses must cost).
   S3 each special has a winning answer: its best answer stops it 50%+ of the time; a man who reads it (answers right) gains
      +8 points or more over a man who answers blind (the thinking premium, S585).
   S4 specials end fights a little more, not a lot: stoppages within +5 points of KICKFIGHT1's deck; a landed special decides the
      bout <= 35% of the time it lands.
   S5 the boxing deck and KICKFIGHT1's kick deck unchanged with the switch off.
   Tune inside two rounds; report what failed.
4. Two fresh critics (one checks the code of the copy): DEPTH and BALANCE only (no fun score: not built), bar 7, THE LIST TO 10/10
   and their 10/10 drawn. Below 7 = one more round, then the numbers to the main session.
5. At 7+: ops/research/SPECIALS_MAP_S597.md (rules, numbers, probe table, menu table: the hand, the card faces, the decks page,
   the narrator's cause line, the gym's unlock) and post
   `python ops/Tools/agent_comms.py ask "Jumping and spinning kicks (flying knee, spinning back kick, switch kick): build them?" --options "Build it|Needs changes" --attach ops/research/SPECIALS_MAP_S597.md`.
   STOP there.

## OWNED FILES
proto/twohands/tools/specials1/ (new), ops/research/SPECIALS_MAP_S597.md, docs/SPECIALS1_RESULT.md, docs/specials1/,
ops/previews/s597_specials1/. No live game file. Node only. Own clean worktree off main. Commit by pathspec. Long probes write to a
file. If ArcheAge runs and RAM passes 85%, say so to the main session (it pauses only on his word).

## Prior research
KICKSPEC1 (the Superman punch as a faked kick: worth = its answers), KICKFIX2-4, CORNER3, FEINT1-2, PIVOT1 (same probe shape).

## What would a human do?
A kickboxing coach: "the flying knee wins fights when he walks in on it and loses them when he steps back - throw it when he
comes forward." The designer makes that true in numbers, and makes a miss expensive enough that nobody spams it.

## Prefab check
Our rules engine and bots; the clips on disk for later.

## Feedback loops
1. Special lands -> big damage -> earlier stoppages -> specials look better: capped by the 3 stamina cost, one a exchange, the miss
   penalty, and S4. Trial: print the stoppage per special in the one-rep bout.
2. Specials -> the bot's habit read learns them -> right answers -> fewer specials: a balancing loop; S1/S3 watch it.
3. Tired after a miss -> more misses: capped (the TIRED extra lasts one exchange).

## Acceptance
S1-S5 met (or the failures named), two critics 7+ on DEPTH and BALANCE, the map on his board.
