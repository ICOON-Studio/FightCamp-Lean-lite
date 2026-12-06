# RUN_GHOSTS_S604 - other builds as ghosts, on this PC first (page 8 of 9) - round 2 (RUNDESIGN4)

Scope: RUNSCOPE row 8 and decision 5 (ghosts on this PC; online is the owner's money / scope question, asked only once this
page passes). Tags as page 1.

## Round 2: what changed and why
| change | answers |
|---|---|
| the ghost bot reuses what exists: the recorded habit table (`G.hab`: ans / see / follow / count) and `habitAnswer` / `pattern` in fight4_bots.mjs (lines 159-160) - not new engine work; the risk line is dropped | A ghosts 1, A code check |
| the ghost card shows ONE habit free (his most-used answer); TAPE shows the rest | A ghosts 2, B ghosts 3 |
| "his own habit read against him" is the HEADLINE of the after-bout report in a ghost bout | A ghosts 3 |
| ghosts arrive from the Regional act on, as one of the three ROUTE men (one offer in three), not only after the Title | B ghosts 1 |
| the seeded house builds play habit tables recorded from real played bouts (playtest logs), not our guess | B ghosts 2 |
| the matcher's bar is probed (<= 10 points over the house man of the rung) | A ghosts 4 |
| online stays the owner's call; the local store is kept | B ghosts 4 |

## What he SEES, chooses, how often, what it costs
THE OFFER (page 6, the route): from the Regional act on, one of the three men may be a GHOST card: silver frame, name and flag, "a
build from your run 4" or "a house build", his record at that point (3-1), his school, his trait pips, his best card, and ONE
habit free ("slips the first straight - 7 of 9"). The rest of his habits wait for TAPE. He takes him or not; a ghost stands in
the EVEN or DANGEROUS slot at that slot's rung. Cost: as any bout.
How often: about one offer in three from the Regional act [design]. After the Title, DEFENCES against ghosts only, until 10 wins
in all (CHAMPION) or 5 losses (RETIRED) - the optional tail.

## What a ghost is
After every bout the build is saved: his ring of 6 and his other known cards, branches, stats, school, traits, the bout number,
wins and losses, and his habit table - the fight already counts each man's answers per situation (`G.hab`, `newHab` line 188,
filled in `setAnswer` and `finish`) [code]. The ghost plays the house bot's odds for his leads and `habitAnswer` over HIS table
for his answers, so he answers as the player who built him did. A ghost is the man he was at that bout.
Two sources on this PC: his own past fighters, and SEEDED HOUSE BUILDS (one per school per path, 18), whose habit tables come from
recorded played bouts (playtest logs, anonymous), never from a table we write by hand.

## Matching
| rule | value | source |
|---|---|---|
| matched by | the same act, the same wins, at or under his rank | Backpack Battles [checked]; The Bazaar [John, unchecked] |
| no ghost fits | the house man of the slot | [design] |
| run end | 10 wins = champion, 5 losses = retired (after the Title) | SAP Arena, Backpack Battles [checked] |
| before the Title | 3 losses end it | page 6 |
| difficulty | the player picks: GHOSTS ON / OFF | SAP [John, unchecked] |
| a ghost's level | his own stats, plus the slot's rung | [design] |

## The legacy card (Inscryption's deathcard)
When a run ends he builds ONE legacy card from three of the fighter's cards: the PUNCH of one, the BRANCH of a second, the NAME of
the fighter. It joins the gym (page 9): a coach of its family can deal it later. Caps: one legacy card in any draft, it cannot be
sharpened again, the gym keeps 5. His last build becomes a ghost.

## What it changes IN THE BOUT
A ghost brings a real build: cards the house men never hold (an allied card, a signature with its wind-up) and a real player's
habits. THE AFTER-BOUT REPORT opens with the habit line: "Silva (run 4) slipped your jab 7 times in 9 - that was you".

## Menus
| menu | shows | wired to |
|---|---|---|
| THE OFFER | the ghost card, one habit free | ghost store (local save), the matcher |
| FIGHT WEEK | his ring; habits after TAPE | ghost build |
| THE FIGHT | his signature wind-up, his trait chips | fight4: a fighter with a `known` list + traits; answers by `habitAnswer` over his table |
| AFTER THE BOUT | the habit headline | ghost habit table + fight log |
| RECORD BOOK | ghosts, champions, legacy cards | meta save |
| END OF RUN | the legacy card: 3 slots | run state -> meta save |

## Feedback loops
1. Strong build -> strong ghost -> harder dates. Self-limiting; cap: matched at or under his rank, the same act and wins.
2. Legacy cards -> better drafts. Cap: one in a draft, 5 kept, no sharpen.
3. His own habits -> he meets them -> he changes them. The loop is the point.

## The probe (after LEVERS1)
A ghost of a strong build beats the house man of the same rung by <= 10 points (3 styles x 4 seeds x 240 bouts, ghosts from 200
harness runs). A ghost played by its table is beaten by a reader +3 or more over a reader of the plain bot (the habit is readable).

## What a human would do
Backpack Battles and Super Auto Pets fight other players' saved boards matched by round and wins [checked]. Ours starts local,
shows one habit as the warning, and never pays power for a ghost.

## Risks and avoid
- A ghost bot must not be better than the house man; the probe bar holds it.
- Online is the owner's call, later. Never a paid ghost, never a paid piece that reaches a fight.
