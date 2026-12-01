# TASK RUNDESIGN1 - the design behind the fight: what the player does between bouts (S591)

Kind: design (a design map with a mock-up; no code). Model: claude-opus-5-5. Discipline: Puncher's Chance (boxing
today; the owner asked on 2 Dec 2026 for kicks, wrestling and submissions in the fight - TASK_FIGHT4MMA0 runs beside
this). Seat: console worker (PC) - read `ops/research/WORKER_S566.md` first. Estimate: 2-3 hours.

## Why
Owner S591: "should start the cardart or building thedesign behind the fight ?" -> "you can start both"; and "fight is
not that bad". Puncher's Chance has a fight (`proto/twohands/fight4.html`, the open exchange) and nothing around it:
you pick two styles and play one bout. A Steam game needs the reason to play the next bout. The study exists
(`ops/research/GENRE1_DOLA.md`, `GENRE1_CLAUDE_S586.md`: how duel games turn a pick into a read and what run games put
between fights; `PCSTEAM1_DOLA.md`, `PCSTEAM1_DOLA_2.md`, `PCSTEAM1_ZIVA.md`); nothing has been decided from it.
This task writes the first design map for the owner to approve. Nothing is built from it before two fresh critics
score its depth and its play 8 or more and he has seen it.

## Do
1. READ: `ops/research/CRITIC_PACK.md` (the game as it stands), the five studies above, `ops/research/FIGHT4_S590.md`
   and `COOLDOWN1_SLIPEND1_S591.md` (what the fight is today), `DESIGN_CARDGAME_SCOPE.md` (the earlier card game's
   scope and why it was left), the memory of his steer in `NEXT_SESSION_PROMPT.md` (the top S592 block). Play three
   bouts of the fight by its rules in your head from a log: `node proto/twohands/core/fight4_sim.mjs n=1 seed=30
   level=1 ids=silk,iron log=1`.
2. THREE STRUCTURES, each in ten lines: what a session of 30 minutes is, what the player decides between bouts, what
   he keeps when he loses, why he starts again. At least: (a) a run of bouts with picks between them, (b) a career of
   one fighter that grows, (c) a gym or camp that owns several fighters. For each: the two reference games it is
   closest to and what we would NOT take from them, and its cost to build on what exists.
3. CHOOSE ONE and write the map `ops/research/RUNDESIGN1_MAP.md`:
   - the loop in one picture (text boxes and arrows), one bout to the next;
   - what a fighter IS between bouts: his cards (how he gets one, loses one, improves one - the fight has ten punches,
     seven answers, three moves, a guard), his six attributes, his style, his hurt (does damage carry over?);
   - the decisions between bouts, each with at least three real options and what each changes IN THE NEXT FIGHT (a
     choice that changes nothing the player can see in the fight is cut);
   - the opponents: how the next one is chosen and what the player knows about him before the bell (the fight already
     shows "what you know about him" - his habits);
   - the end: how a run / career is won and lost, and what is kept;
   - where kicks, wrestling and submissions enter if TASK_FIGHT4MMA0 succeeds (a discipline as something earned, a
     camp, a second fighter - say which and why);
   - a table of every screen and what each is wired to; what is cut on purpose; the first playable slice (the least
     that can be built in one session and still be a loop).
4. ONE MOCK-UP of the main between-bouts screen, 1920x1080 HTML rendered with `tools/render_mockup.py` (read its
   header for the command), saved under `ops/previews/s591_rundesign1/`: a picture of the moment with the choices as
   cards (a painting placeholder, a name, at most four plain facts, its own button; details in a tooltip) - never rows
   of key / value. Game words, little text. Nothing cut by the bottom of the screen.
5. RESULT `docs/RUNDESIGN1_RESULT.md`: the three structures in a table, the choice and why, the open questions that
   are the owner's (taste and scope only, each with your recommendation), the brief you would give two fresh critics.
   Last line `RUNDESIGN1 DONE` or `RUNDESIGN1 BLOCKED: <why>`.

## Feedback loops
- WINNING FEEDS WINNING: a won bout gives a card or a stat, which wins the next bout. Name the brake (opponents that
  scale, a price for every gain, a hurt that carries over) and its cap.
- LOSING FEEDS LOSING: carried damage or a lost card makes the next bout harder. Name the floor (rest, a free
  recovery, a guaranteed pick) so one loss is not the end of the session.
- CARD COUNT: more cards in the hand make every exchange slower to read (the hand is 8 cards wide today). Cap the hand
  and say what a new card replaces.
- One-rep trial: walk ONE loop by hand in the result page (bout, choice, next bout) with real numbers from a sim log
  before writing the rest of the map.

## Not allowed
- No code, no page, no rule change, no render except the one mock-up through `tools/render_mockup.py`. Nothing opens
  on the owner's monitors (images with the file tool only).
- No real fighter, promotion or other game's names, cards or text in the design: study them, write ours.
- Do not score your own design; do not write the critics' answers.
- Commit only your paths (`git commit -m "<message>" -- <paths>`); push once at the end.

## Contract
- OWNS: ops/research/RUNDESIGN1_MAP.md, docs/RUNDESIGN1_RESULT.md, ops/previews/s591_rundesign1/ (the mock-up html and
  png)
- RED_TEST: - (design: no map of the game around the fight exists)
- REGRESSION: none (no code)
- VISUAL: the mock-up, opened by the worker and again by the launching session

## VISUAL GATE
The mock-up is a picture of a moment with choice cards, no key / value rows as its main content, no card cut by the
bottom of 1080, plain game words. The owner judges it.

## Prior research
Named in step 1. The verdicts this follows: S534 (a mechanic stays only at 8 depth / 8 play from critics; probe
before build), S544-S546 (a decision screen is a scene with choice cards; a click shows what changed; little text),
S586 (the fight is an open exchange), S591 ("fight is not that bad").

## What would a human do?
A designer writes the loop on one page before a line of code: fight, reward, choice, next fight. He checks that every
choice between fights can be SEEN in the next fight, and he cuts the ones that cannot.

## Prefab check
Our own studies and tools. Nothing to buy or download.
