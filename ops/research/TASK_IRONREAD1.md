# IRONREAD1 - how Ironbound builds its card synergies, read from its own rules files (S600)

Kind: reference-game study (reading only). Model: claude-opus-5-5. Discipline: card-game systems designer.
Read first: `ops/research/CARDREF1_REFERENCE_GAMES.md` (section 5 says Ironbound was "not read": this task fills it),
`docs/SYNERGY1_SHORTLIST.md` (our eight synergy ideas A-H), `ops/research/CRITIC_PACK.md` (our game), and the fight rules
`proto/twohands/core/fight4_rules.mjs` (TUNE block and the crit / counter code) so every comparison is with what we run.

## The owner's words (5 Dec 2026)
"also check your research on games like , breachway,cluthctime,kungfucard,mmc,ironbound how they go deep into the sunergies" and,
told that Ironbound could not be read: "the game is installed on e ? what is the problem ?". His standing rule (all projects):
REA on a game he has installed is done, read-only, "findings written as notes and numbers in our own words; nothing of theirs
(assets, code, text) copied into our projects; no runtime hooking of online games".

## What is ready (S600 did the unlocking, statically, from the installed files)
The six packs in `E:/SteamLibrary/steamapps/common/Ironbound/data/` have a file list scrambled with a standard stream cipher; the
16-byte key sits in the program. The rules pack is unpacked, as plain text, OUTSIDE the repo:
`E:/FightCamp/wt_tmp/ironbound_read/game/` - 37 files, 1.2 MB: game.lua (the turn and combat rules), cards_common.lua, one
.lua + .xml per class (assassin, berserker, crusader, pirate, samurai, witch), items_weapons / shields / trinkets / common /
arena .lua + items.xml (the equipment that changes cards), perks.lua / .xml, ai.lua (how the bot weighs a play),
bots_solo.xml, daily_quests, ranks, decks.xml, tutorial.lua. The reader is `E:/FightCamp/wt_tmp/ironbound_read/unpak.py`
(`python -I unpak.py key.bin <pak> [out_dir]`) if another pack is wanted (base.pak, client.pak: fonts, screens, art - not
needed here). NOTHING from that folder is copied into the repo: no file, no card text, no code. The key stays there.

## The work
1. THE LOOP in our words: what a turn is, the resources (and how each is gained and spent), how a card is played and answered,
   how a match ends. From game.lua and one class file. Numbers in a table.
2. THE SYNERGY MACHINERY, the heart of this task: every way one card or item changes ANOTHER card - cooldowns and what resets
   or shortens them, cards returned to hand, draws, guaranteed crits or "next attack" buffs, combo chains, stances / marks /
   stacks, on-hit and on-block triggers, class resources. For each: the rule in one line, its numbers, its cap (what stops it
   looping), how many cards / items feed it, and how the player is SHOWN it (from the xml: icons, counters, text slots).
3. ONE CLASS END TO END (pick the one whose kit is most combo-driven): its cards, the two or three engines a player builds, the
   turn where the engine pays off, with the arithmetic.
4. THE BOT: what ai.lua scores (does it value a set-up card, a cooldown, a held answer?). We need this for our house bot, which
   does not price a resting card (COOLDOWN1's finding).
5. AGAINST OUR SHORTLIST: for each of A-H in SYNERGY1_SHORTLIST.md - does Ironbound have a cousin, what did they cap it with,
   what would we change in ours. Then: up to three mechanisms of theirs we do NOT have an idea for, each written as a
   boxing-native idea with a probe plan and its feedback loop and cap. Remember: cooldowns are OFF in our card fight today, and
   the owner said a shorter cooldown was NOT his ask for the card game.
6. Write `ops/research/IRONREAD1_IRONBOUND_SYNERGIES.md` (our words and numbers only; quote at most a card NAME where needed),
   replace section 5's "not read" paragraph in CARDREF1_REFERENCE_GAMES.md with a short summary + link, and add one half-page
   `docs/synergy1/ironbound.html` in the shortlist page's style, rendered with `python tools/render_mockup.py`, opened by you.

## OWNED FILES
ops/research/IRONREAD1_IRONBOUND_SYNERGIES.md, ops/research/CARDREF1_REFERENCE_GAMES.md (section 5 only),
docs/synergy1/ironbound.html + .png, docs/IRONREAD1_RESULT.md. No game code, no rule number, no test changes.
Worktree: a free seeded one (`git worktree list`; a dirty one = take the next; create none), branch `ironread1` off origin/main.

## Test command
None. Proof: the page opened, and `git status` shows only the owned files.

## Contract
- OWNS: the files above
- RED_TEST: none (study)
- REGRESSION: no file from E:/FightCamp/wt_tmp/ironbound_read in the repo (`git status`, and grep the diff for long quoted text)
- VISUAL: the half-page opened by you at 1920x1080, nothing cut

## Prior research
`python ops/Tools/prior_research.py ironbound synergy cooldown deckbuilder`: CARDREF1 (the five reference games), SYNERGY1_*
(five seats' ideas), SYNERGY1_SHORTLIST, COOLDOWN1. Say which verdict each comparison follows.

## What would a human do?
A designer reads the rules script before the card list, draws the resource loop on one page, then plays three turns on paper
with one class to see where the engine pays.

## Prefab check
Nothing to fetch or buy: the game is installed and unpacked. Do not start the game, do not hook it, do not go online with it.

## Feedback loops
This is a study, no rule changes. For each mechanism proposed in step 5: name what it feeds, whether that feeds back, and the
cap - the same table the shortlist uses. One-rep trial: step 2 for ONE mechanism (their cooldown rule), before the rest.

## PC rules
Reading only: no Godot, no game process. Nothing opens on the monitors (pages by the file tool). The watchdog before the render.

## Acceptance
The study page, CARDREF1 section 5, the half-page; committed by pathspec and pushed on branch ironread1 (docs + research only),
NOT merged. End with IRONREAD1 DONE or IRONREAD1 FAILED: <reason>.
