# RUNDESIGN3 - result: the career as a roguelike deckbuilder run, one design page per mechanism (S604, 6 Dec 2026)

Brief: `ops/research/TASK_RUNDESIGN3.md`; scope `ops/research/RUNSCOPE_S604.md`. Console worker, Opus 5.5, worktree
`E:/FightCamp/wt/rundesign3`, branch `rundesign3`. Design only: no code, no probe run, nothing opened on his monitors.

## What I wrote
| page | the one-line design it argues |
|---|---|
| `ops/research/RUN_TRAINDRAFT_S604.md` | a coach day = pick 1 of 3 (new move / sharpen / +1 stat) or skip; the RING CAP (8 cards go in, picked on the versus page) replaces card removal; RETRAIN at $300 +$100 |
| `ops/research/RUN_COACHES_S604.md` | Pads / Defence / Strength and conditioning / Sparring, tiers 1-3, each tier's pool; six new answer cards (Catch, Pull Back, Shoulder Roll, Frame, Pivot, Parry) |
| `ops/research/RUN_SHARPEN_S604.md` | a two-branch fork for every boxing card (11) and three new ones, each branch beats one answer or style and pays for it |
| `ops/research/RUN_SCHOOLS_S604.md` | the six ARTS kits by country and flag, plus a home coach, the gap closed in two days, an allied school at the Regional belt (3 cards, never its edge) |
| `ops/research/RUN_SIGNATURE_S604.md` | Body Snatcher / Matador / Engine, three tiers each, tier III = a once-a-round signature with a visible wind-up; 3 slots, 4 at most |
| `ops/research/RUN_BELTS_S604.md` | THE ROAD's acts kept; a named boss per belt with ONE habit that at least two pools beat; the first bell becomes a tune-up |
| `ops/research/RUN_WEEK_S604.md` | two days, a day = a coach (the draft) or REST / TAPE; HALF / NORMAL / DOUBLE with a 15% knock shown |
| `ops/research/RUN_GHOSTS_S604.md` | saved builds with their recorded answer habits (the fight's `G.hab`), matched by bout and wins at or under his rank; defences after the Title to 10 wins / 5 losses; the legacy card |
| `ops/research/RUN_GYM_META_S604.md` | gym points buy coach tiers and schools (kinds, not the fighter's potential); bar run 10 <= run 1 + 10 |
| `ops/research/RUN_OVERVIEW_S604.md` | a Cuba run walked by hand (21 stops), the screen list, the critic brief |

## Findings for the main session
1. **The card fight deals no hand.** Every known card is on the table every exchange (`mkF` `list`, `punchesAt` filters by
   reach and cooldown only). StS-style removal has nothing to thin, and without a cap "take every card" is always right. The
   pages use a RING CAP of 8 (picked per opponent on the versus page) as the brake, and keep the rising price for RETRAIN.
2. **The first bell had to become a tune-up** (no step, a loss counts half), so the act's last win can be the boss after a
   week to prepare. THE ROAD's five act wins, three losses and twelve dates are unchanged.
3. **The one-rep trial's skip rate was 1 in 15 (about 7%)**, under the 10-40% bar, and the three stat points arrived by
   bout 6. Both are named as probe items (the skip's pay; stats rarer or the ceiling lower).
4. **Brazil's starting card is the Feint**, which every man has today. Until LOCK2 decides whether the feint becomes a known
   move, Brazil starts with Frame (my call, written on the schools page).
5. **Six answer cards, 28 sharpen branches, 9 traits are new fight rules.** All are [design] sizes; each needs its own probe
   arm after LOCK2's port. The first build should ship the 11 boxing cards' forks and the answer cards one pool at a time.
No probe was run: the base fight has a fixed plan at 72% (PROGRESS7), so the card-level numbers wait for LOCK2, as the brief
says. I did not run roadcrit2 either: THE ROAD's measured numbers (RUNDESIGN2 s0, s5) cover what the pages quote, and the draft
cannot be put in road2.mjs without new code.

## John's links checked (6 Dec)
| claim | link | held? |
|---|---|---|
| NSM: players improve only by cards, matches do not raise stats, why | steamcommunity.com/app/883130/discussions/0/1742227898974938965 | HELD (developer's post). Bronze / silver / gold / black tiers and "+2 past the ceiling" are NOT in that thread: marked unchecked |
| StS removal 75 gold, +25 a use | slaythespire.wiki.gg/wiki/Merchant | HELD (once per shop) |
| StS map: 17 floors, 53 / 8 / 12 / 5 / 22% | slaythespire.wiki.gg/wiki/Map_Generation | HELD |
| StS card rewards 1 of 3, rare 3 / 10 / 100% | slay-the-spire.fandom.com/wiki/Card_Rewards | NOT REACHED (fandom: 402; wiki.gg has no such page): unchecked |
| Balatro reroll $5, +$1 | balatrowiki.org/w/The_Shop | HELD; "5 Joker slots" not on that page: unchecked |
| Backpack Battles: same rank + same wins; 5 lives, 1 back at round 8; stop at 10 wins; your own copy if no one fits | backpackbattles.wiki.gg (John's zh page) | HELD, except: the copy is for custom games, and "gold and health fixed by round" is NOT on the page |
| Super Auto Pets: 10 wins, 5 lives, teams from the same turn | superautopets.wiki.gg/wiki/The_Basics | HELD (Arena Normal; Easy has 7 lives) |
| Punch Club 2 dropped stat decay | gamingbolt.com (the interview) | HELD; "strong moves spend a resource training refills" is NOT in the interview: dropped |
| FM24 Half / Normal / Double | community.sports-interactive.com (manual) | NOT REACHED (403): unchecked |
| Monster Train clans, Inscryption deathcard / campfire | fandom / wiki.gg | NOT REACHED (402 / 401): unchecked; MT's primary + allied clan was checked earlier in ARTS_SCOPE_S601 |
Seven links opened and held; two of John's sub-claims did not hold (Punch Club 2's resource, Backpack Battles' fixed gold
and health); four sources could not be reached and are marked [John, unchecked] on the pages.

## Open taste questions for the owner (Claude asks them on the board)
1. How many cards go into the ring: 8 (a choice from mid-run) or every card he knows (no choice, simpler)?
2. After the Title: defend against ghosts until 10 wins / 5 losses, or the run ends at the Title?
3. Trait slots: 3 (one a belt) or up to 4 (the 4th paid by a win over the dangerous man)?

## Next
Two FRESH critics on the nine pages + the overview (brief at the end of RUN_OVERVIEW_S604.md: DEPTH and BALANCE, 7+ DEPTH);
then the mock-ups (run map, draft, profile). Probes after LOCK2's port.

RUNDESIGN3 DONE
