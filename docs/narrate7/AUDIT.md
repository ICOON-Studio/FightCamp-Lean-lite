# NARRATE7 audit (S597) - does the booth's WHY name what the rules decided?

**Method.** I played 50 bot bouts with `oddsBot` against `oddsBot` from seed 4242: the four styles in turn, 1,389 exchanges. Each exchange's WHY line (and its second line) is classified by the cause families it names. That is set against the rules' own `cause` record, its top entry.
- **right:** the line names the top cause's family.
- **empty:** the line names no cause.
- **wrong:** the line names another family.

The tools are `ops/previews/s597_narrate7/narrate7_audit.mjs` (`nar=before|after n=50 seed=4242`; `check=1` replays the same bouts on the pre-NARRATE7 rules) and `narrate7_sample.mjs` for one bout's narration. "Before" is the narrate4.js and rules of commit 60efb0bfe, copied to `ops/previews/s597_narrate7/before/`.

**Rolls unchanged.** Over the 50 bouts the before rules and the NARRATE7 rules give 0 roll differences (`check=1`, `roll_diffs=0`). The cause record only writes down what the dice met.

## Result

| | exchanges | right | empty | wrong |
|---|---|---|---|---|
| before (NARRATE6 narrator, log-guessing) | 1389 | 855 (61.6%) | 20 (1.4%) | 514 (37.0%) |
| **after (NARRATE7, words the rules' cause)** | 1389 | **1389 (100.0%)** | **0 (0.0%)** | **0 (0.0%)** |
| bar (TASK_NARRATE7 item 7) | | >= 90% | 0 | <= 5% |

### Per top-cause kind, before (right / empty / wrong)

| cause | n | right | empty | wrong |
|---|---|---|---|---|
| def (the defence beat the punch type) | 652 | 420 | 8 | 224 |
| trade | 248 | 152 | 10 | 86 |
| wrong (the wrong defence for that punch) | 179 | 89 | 2 | 88 |
| tired | 96 | 49 | 0 | 47 |
| tie (hold / tie-up) | 65 | 60 | 0 | 5 |
| open (no defence / caught moving) | 53 | 23 | 0 | 30 |
| counter | 29 | 15 | 0 | 14 |
| quiet (nothing thrown) | 23 | 23 | 0 | 0 |
| feint | 20 | 10 | 0 | 10 |
| odds | 11 | 11 | 0 | 0 |
| range | 10 | 1 | 0 | 9 |
| hurt | 3 | 2 | 0 | 1 |

After, every kind is right in every exchange: def 652/652, trade 248/248, wrong 179/179, tired 96/96, tie 65/65, open 53/53, counter 29/29, quiet 23/23, feint 20/20, odds 11/11, range 10/10, hurt 3/3.

### Typical before errors (what the critic saw)
- `def > counter > crit`, read as crit: "You were punching - nothing covered the Left Body Hook, and it crit." The real cause was that Iron slipped the jab and the slip gave him a free counter. This is the critic's 01:05.50 case. After: "Iron slipped your Jab - a slip beats straight punches - and his Left Body Hook was a free counter."
- `counter > feint`, read as range: "Too close for a straight punch - it gets smothered."
- `wrong > feint > range`, read as feint: "Iron's feint pulled your defence - the real punch was free."
- Tiredness was never the reason, although stamina ran down to 0. After, 96 of 96 tired exchanges name the man and his stamina.

### Classifier notes (said, not hidden)
- **First fix.** The first run of the classifier counted "went to the body" as a wrong-defence word. It now needs "went to the body." / "went upstairs.", and def also matches "hit the gloves", "covered up", "checked" and "made X miss". This first fix changed the before numbers from 52.1 / 7.3 / 40.6 (empty / wrong) to the 61.6 / 1.4 / 37.0 above.
- **Second fix.** The after run first showed 5 empties: "you were caught" (the classifier only knew "was caught") and "it lands 56% of the time" (an odds wording the classifier did not know). Both lines name the right cause. With the two patterns added, after = 100 / 0 / 0. The before narrator never says either phrase, so its numbers did not move.

## The booth's real sizes at 1920x1080 (DOM measure)

Measured with `ops/previews/s597_narrate7/narr_play.py` (playwright, headless msedge, 20 fast bouts each, about 480 samples). Each cell is **computed font-size px / measured cap height px (canvas, the element's own font) / lowest effective opacity %**.
- **compact:** the hand of cards is up, or the booth is stepped down to fit.
- **enlarged:** the booth is not stepped down.

Before = commit 60efb0bfe served from a clean archive; after = this branch. Raw numbers: `ops/previews/s597_narrate7/dom_before.json`, `dom_after.json`.

| line kind | compact before | compact after | enlarged before | enlarged after |
|---|---|---|---|---|
| headline | 26-40 / 18-28 / 35 | 40 / 28 / 100 | 40 / 28 / 35 | 40 / 28 / 100 |
| hero | - | 28 / 20 / 100 | - | - |
| chain | 22-30 / 16-21 / 35 | 28 / 20 / 100 | 30 / 21 / 35 | 28 / 20 / 100 |
| why | 22-30 / 16-21 / 35 | 28 / 20 / 100 | - | 28 / 20 / 100 |
| why line 2 | - | - | - | - |
| next | 22-26 / 16-18 / 35 | 28 / 20 / 100 | - | - |
| next punch | 22 / 16 / 35 | - | - | - |
| last | 24 / 17 / 35 | - | 24 / 17 / 35 | - |
| round story | 30 / 21 / 67 | 28 / 20 / 100 | 30 / 21 / 35 | 28 / 20 / 100 |
| chip | 22-24 / 16-17 / 35 | 22 / 16 / 100 | 24 / 17 / 35 | 22 / 16 / 100 |
| gloss | 22 / 16 / 35 | 22 / 16 / 100 | 22 / 16 / 95 | 22 / 16 / 100 |
| never thrown | 22-24 / 16-17 / 67 | 22 / 16 / 100 | - | 22 / 16 / 100 |
| total | 22-24 / 16-17 / 67 | 24 / 17 / 100 | - | - |
| tag | 24 / 17 / 100 | - | - | - |
| label | 24 / 17 / 35 | 22 / 16 / 100 | 24 / 17 / 35 | 22 / 16 / 100 |

- **Before:** the fit steps shrank the chain and the WHY to 22 px (cap 16) and the headline to 26 px. Notes ran at 67% and the whole booth went down to 35% (the CRIT slab dimmed it on its own edge).
- **After:** headline 40 (cap 28), every body line 28 (cap 20), notes 22-24 (cap 16-17) in light grey #c3cad8 at 100%, in both modes. The fit steps now drop content and never type size:
  - t1: the status tag
  - t2: the damage total
  - t3: the second WHY line
  - t4: the chain cut to 3 lines
  - t5: the chain cut to 2 lines, and the hero line
- **The critic's 16 px:** that was the cap height of the compact body (22 px type). The compact body is now 28 px type with a 20 px cap height.
- **Real-speed film run** (180 s, seed 3, 636 samples):
  - same sizes
  - 0 cut lines
  - 0 words within 48 px of an edge
  - 0 gaps to the tray under 24 px
  - booth bottom at most y 762
