# SYNERGY1M - merge every seat's synergy ideas into ONE shortlist the owner can approve, grounded in the real rules (S600)

Kind: design merge (no game file edited, no Godot). Model: claude-opus-5-5. Discipline: card-battler systems designer who reads code.

## The owner's words (5 Dec 2026)
"we need some more synergies like shorten the cooldown of next card , bring back a card from discard pile, draw a card from the draw
pile, next shot guarantee crit ... you can propose you ideas here to approve for investing in them or no , and you can also ask other
agents to do the same without restrictions, they should be able to link mechanics, alter, remove, add etc"; then "some good ideas
here, ask dola, arena, goose, ziva, ludo, grokbots, chatgpt for more synergies and mechanics"; then "also check your research on games
like breachway, clutchtime, kungfu card, mmc, ironbound how they go deep into the synergies".
NOTHING is probed or built before he picks: this task ends in a page he reads and a list he ticks.

## Read (whole)
- The brief every seat got: ops/research/TASK_SYNERGY1.md.
- The answers: ops/research/SYNERGY1_ARENA.md, SYNERGY1_CHATGPT.md, SYNERGY1_KALLI.md, SYNERGY1_JOHN.md, SYNERGY1_MARIA.md (Maria's
  file starts with an older, unrelated answer: her synergy ideas begin at "1. Read pips"). If docs/SYNERGY1_GOOSE.md exists on
  origin (issue 482) read it too. Dola, Ludo and Ziva have not answered (their apps are closed / need the owner's sign-in): say so.
- Claude's seven (proposed to him first; he said "some good ideas here"): 1 Rhythm (a landed Jab takes one exchange off heavy
  punches' wait; a missed heavy adds one) - 2 Double up (once a round throw the punch that just landed again for +1 stamina) -
  3 The opening (three clean body punches arm one sure crit on the next head punch; a lit mark on his body figure; gone at the bell) -
  4 Named combinations (an order bonus; he reads it the third time) - 5 The corner's card (a side pile of one-use specials; draw
  between rounds and on a counter) - 6 Defence feeds the attack (a clean block / slip = the next lead punch 1 cheaper; blocking a
  heavy takes one off your own waits) - 7 One big shot (once a bout).
- The real rules: proto/twohands/core/fight4_rules.mjs (CARDS, TUNE, cdFor, finish, the crit bonuses), core/fight4_bots.mjs,
  ops/research/CRITIC_PACK.md "THE CARD FIGHT", ops/research/CARDREF1_REFERENCE_GAMES.md (our reads of his five reference games).

## Do
1. One table of every DISTINCT idea across all sources (merge duplicates; keep who proposed it and from which game). Mark where the
   seats agree: e.g. all five put "build marks / pips, then a sure crit" first, all five call "draw a card" the weakest of his four,
   all five cut the flat +10 crit links. Keep Arena's added gap: the man who is losing has no way back.
2. The SHORTLIST: at most 8 ideas, as 2 or 3 SETS that work together (a first set of 3, then what comes after). For each idea:
   name; one plain line (what he does, what he gets - say what it DOES first); the boxing truth; what it replaces or cuts; the
   functions and TUNE keys it would touch in both homes (JS and scripts/rules/fight4); cheap or structural; its probe plan (bars, a
   grid search for the best fixed plan, a house opponent that uses the new tool, a one-rep trial first); how it shows (one icon or
   effect on the card or the body figure, never a sentence). Depth and balance only: no fun score, nobody has played these.
3. The reference games: half a page, what each of the five does for synergies and which shortlist idea borrows from it (Ironbound:
   ChatGPT and John looked it up - equipment changes how cards work; say it is second-hand).
4. THE PAGE he reads: `docs/synergy1/shortlist.html`, 1920 wide, rendered to `docs/synergy1/shortlist.png` with
   `python tools/render_mockup.py` (read its usage; off-screen only). One CARD per shortlisted idea: the real card painting it
   changes (proto/twohands/img/cards_b/<id>.webp), the icon / pips drawn as they would show, the name, ONE line, "replaces: ...".
   Sets grouped and labelled FIRST / NEXT / LATER. Little text; no tables as the main content; no glow; our holo untouched.
   Open the png yourself and fix anything cut, tiny or unreadable.
5. `docs/SYNERGY1_SHORTLIST.md`: the table, the shortlist, the references, and at the end the exact question to put to him.

## OWNED FILES
docs/SYNERGY1_SHORTLIST.md, docs/synergy1/ (page, png). Main checkout E:/FightCamp/Lean, read-only for everything else; commit by
pathspec (`git commit -- docs/SYNERGY1_SHORTLIST.md docs/synergy1`), push.

## Test command
None (design). Open docs/synergy1/shortlist.png with the file tool and list what each card shows.

## Contract
- OWNS: the files above
- RED_TEST: none (design merge)
- REGRESSION: none
- VISUAL: docs/synergy1/shortlist.png opened by you

## Prior research
`python ops/Tools/prior_research.py synergy deckbuilder cooldown combo`: name which older study each shortlisted idea follows or
contradicts (CARDREF1, CARDREF2_MARTIAL_ARTS, the S585 thinking-premium work: "kinds shown help, cards shown replace thinking").

## What would a human do?
A lead designer lays every proposal side by side, keeps what several people found independently, throws out what fights the game's
open hand, and brings the owner three things he can say yes or no to, each with a picture.

## Prefab check
Not a build. Icons on the page: simple shapes drawn in the page itself.

## Feedback loops
For EVERY shortlisted idea write its loop and cap in the shortlist: what it feeds (marks feed crits, crits feed the lead, the lead
feeds marks), whether that feeds back, the cap (e.g. 3 marks, lost on a stopped cash-in, cleared at the bell), and the one-rep
trial its probe starts with. This task itself changes nothing in the game.

## PC rules
Nothing opens on the monitors; pictures are opened with the file tool only. No Godot. The watchdog before the render.

## Acceptance
The shortlist, the page and its png committed and pushed. End with SYNERGY1M DONE or SYNERGY1M FAILED: <reason>.
