# RUN_GHOSTS_S604 - other builds as ghosts, on this PC first (page 8 of 9)

Scope: RUNSCOPE row 8 and decision 5 (ghosts on this PC; online is the owner's money / scope question, asked only once this
page passes). Tags as page 1.

## What he SEES, chooses, how often, what it costs
THE OFFER (RUNDESIGN2 3.1, three men as cards): when a ghost fits, one of the three is a GHOST card: a silver frame, the
fighter's name and flag, "a build from your run 4" or "a house build", his record at that point (3-1), his school, his
three trait pips, and his best card. A ghost is a known man: his deck and traits are on the card, his habits are hidden
until TAPE. He can take him or not. Cost: as any bout (a loss is a loss).
How often: about one offer in three once ghosts exist [design]. After the Title, the run goes on as DEFENCES against ghosts
only, until 10 wins in all (a CHAMPION) or 5 losses in all (RETIRED).

## What a ghost is
After every bout the build is saved: known cards and branches, stats, school, traits, the bout number, wins and losses, and
his ANSWER HABITS - the fight already counts each man's answers per situation (`G.hab`: ans / follow / count, `newHab` in
fight4_rules.mjs) [ours]. The ghost plays with the house bot's odds reading plus his recorded habits (his favourite answer
to a jab, his favourite lead at Mid). A ghost is the man he was at that bout, not at the end.
Two sources on this PC: his own past fighters, and SEEDED HOUSE BUILDS (one per school per path, 18, written by us).

## Matching (Backpack Battles / Super Auto Pets / The Bazaar)
| rule | value | source |
|---|---|---|
| matched by | the same bout number, the same wins, at or under his rank | Backpack Battles: the same rank tier and the same win count [checked]; The Bazaar: your rank or lower [John, unchecked] |
| no ghost fits | the house man of the rung | Backpack Battles uses your own "dark reflection" in custom games [checked]; ours: the house man (a mirror is a dull fight) |
| run end | 10 wins = champion, 5 losses = retired (after the Title) | SAP Arena: 10 wins, 5 lives [checked]; Backpack Battles: stop at 10 wins, 5 lives, +1 back at round 8 [checked] |
| before the Title | 3 losses end it | THE ROAD [ours] |
| difficulty | the player picks: GHOSTS ON / OFF | SAP replaced hidden skill matching with a picked difficulty, Dec 2025 [John, unchecked] |
| a ghost's level | his own stats, no rung added | [design] |

## The legacy card (Inscryption's deathcard)
When a run ends (title, retired or three losses), he builds ONE legacy card from three of the fighter's cards: the PUNCH of
one (its line, reach, cost), the BRANCH of a second (one sharpen effect), the NAME and painting of the fighter. It joins the
gym (page 9): a coach of its family can deal it in later runs. Inscryption builds its deathcard from three cards of the run
[John, unchecked: the wiki refused us]. Caps: one legacy card in any draft, it cannot be sharpened again, the gym keeps 5
(the oldest retires to the record book). His last build becomes a ghost.

## What it changes IN THE BOUT
A ghost brings a real build: cards the house men never hold (an allied school's card, a tier III signature with its
wind-up). He can tell: the ghost card's best card and pips are the warning; TAPE uncovers the habits; after the bout,
"Silva (run 4) answered your jab with a slip 7 times in 9" - his own old habit, now read against him.

## Menus
| menu | shows | wired to |
|---|---|---|
| THE OFFER | the ghost card (silver frame) | ghost store (local save), the matcher |
| VERSUS | his known cards and traits; habits after TAPE | ghost build |
| THE FIGHT | his signature wind-up, his trait chips | fight4: a ghost = a fighter with a `known` list + traits + a habit-weighted bot |
| AFTER THE BOUT | his habits read | ghost habit table |
| RECORD BOOK | the ghost roster, champions, legacy cards | meta save |
| END OF RUN | build the legacy card: 3 slots | run state -> meta save |

## Feedback loops
1. A strong build -> a strong ghost -> harder dates -> fewer wins -> weaker ghosts. Self-limiting; cap: ghosts matched at or
   under his rank, the same wins.
2. Legacy cards -> better drafts -> stronger runs -> more legacy cards. Cap: one legacy card in a draft, 5 kept, no sharpen.
3. Ghosts of his own habits -> he meets his own habit -> he changes it. The loop is the point (reading).

## The probe (after LOCK2)
RUNSCOPE's bar: a ghost of a strong build (a Title run's last save) beats the house man of the same rung by <= 10 points
(else ghosts become the hard mode by accident). Arms: the house man v the ghost, the same reading player, 3 styles x 4 seeds
x 240 bouts, ghosts from 200 harness runs. Second bar: a ghost played by its recorded habits is beaten by a reader +3 or more
over a reader of the plain bot (the habit is readable). One-rep trial: the overview meets one seeded ghost.

## What a human would do
Backpack Battles and Super Auto Pets fight other players' saved boards matched by round and wins [checked]. The Bazaar
went wrong on money and balance swings [John]. Ours starts local (no server, no store), ghosts never pay out power.

## Risks and avoid
- A habit-weighted bot is new engine work (the bot today reads odds); it must not become a better bot than the house man.
- Online (a server) is the owner's call, later. Never a paid ghost, never a paid piece that reaches a fight.
