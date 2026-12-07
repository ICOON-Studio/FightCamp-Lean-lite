# TASK DECKREF1 - break down four deckbuilders the owner owns: every card, mechanic, synergy and the progression (S606)

Kind: research (read-only study of installed games; nothing in our game changes). Model: Opus 5.5, high.
Discipline: card-battler / roguelike deckbuilder design analysis, data mining of shipped game files. Seat: one worker per game
(the prompt names YOUR game). Read `ops/research/WORKER_S566.md` first. Work in E:/FightCamp/Lean on `main`, writing ONLY your
own folder (below) and committing by explicit paths.

## Why
Owner S606, word for word: "i want you to break down breachway and slay the spaire 2 and kungfu cqard . All their cards,
mechanics , progression break down each one compare them to what we have and learn how to make card deckbuilder games.you can
play any of these game in your virtual desktop . make an excel or something listing the breakdown of their mechanic/synergies
for each game", then "and mmc" (Mixed Martial Cards). Our fight core is now a card duel (MMA Duel, proto/mmaduel); he wants us
to learn the craft from the best and from the closest games, card by card.

## The games (all installed, E:/SteamLibrary/steamapps/common/)
| Worker | Game | Engine / where the data is | What we already know |
|---|---|---|---|
| A | Slay the Spire 2 | Godot 4 + C#: `data_sts2_windows_x86_64/sts2.dll` (cards, powers, relics, characters are C# classes); text and numbers also in `SlayTheSpire2.pck` (Godot pack: localisation tables) | nothing yet |
| B | Breachway | Unity IL2CPP: `GameAssembly.dll` + `Breachway_Data/il2cpp_data/Metadata/global-metadata.dat`; tables in `Breachway_Data/StreamingAssets` and the `aa` bundles | CARDREF1 read its card table (1,823 entries) - medium depth |
| C | Mixed Martial Cards (demo) + Kungfu Card | MMC: Electron, `resources/app.asar` (scrambled JS; CARDREF1 decoded its text table on paper with our own script, `E:/tmp/cardref1/asar.py`, `deob*.py`). Kungfu Card: Unity Mono, `KungFuCard_Data/Managed/Assembly-CSharp.dll` + `StreamingAssets/Localization`, `PVE` | CARDREF1 section 1 (MMC, deep) and the Kungfu Card rules book |

Tools: Python (UnityPy 1.25 is installed), your own small readers, the REA MCP tools if your session has them (inspect_managed_
artifact / decompile for .NET, inspect_il2cpp_metadata for IL2CPP, analyze_javascript_application for Electron). A new tool
download (e.g. ilspycmd, AssetRipper, Il2CppDumper) is NOT allowed - write the reader yourself or use what is installed.

## The owner's REA rule (CLAUDE.md, binding)
Read-only inspection of the installed files; findings written as notes and numbers in OUR OWN WORDS; nothing of theirs (art,
code, text) copied into our project. Card NAMES and NUMBERS are facts and may be listed; every card's EFFECT is written in our own
short words (never their card text pasted). No runtime hooking. Decoded copies of their files stay outside the repo
(E:/tmp/deckref1/<game>/) and are deleted at the end.

Playing: only if the files cannot answer a question (e.g. how the map or unlock screens feel). Then ONLY on the never-shown
desktop (`python tools/hidden_desktop.py run --timeout=600 <exe>`), never his monitors. Never his save slot: before launching,
copy the game's save folder to E:/tmp/deckref1/<game>/save_backup and restore it after; never launch while he is playing
(check for the game's process first). Screenshots stay in E:/tmp/deckref1/<game>/shots, opened with the file tool.

## Do (for YOUR game; C does both of its games)
Write `docs/deckref/<game_slug>/` (slugs: sts2, breachway, mmc, kungfucard):
1. `cards.csv` - EVERY card: id, name, owner (character / class / ship part / style), type, rarity, cost (and cost type),
   upgraded cost, effect in our words (short), numbers (damage, block, draw...), upgraded numbers, keywords (comma list),
   archetype tags (comma list, your names), how you get it (starter / reward / shop / event). One row a card.
2. `mechanics.csv` - every keyword, status, resource and rule: name, kind (resource / status / buff / debuff / keyword / rule),
   what it does in our words, its numbers (stacks, decay, caps), how many cards use it, the 3 best examples.
3. `synergies.csv` - every archetype / build: name, the engine (enabler cards), the payoffs, the glue (relics / items), why it
   works, its counters, and a 1-5 "how deep" score with one line of reason. Also the cross-archetype bridges.
4. `progression.csv` - every long-game layer: the run (map, nodes, floors, acts, rewards per fight, shop prices, removal, upgrade
   rules, rarity odds), relics / items / ship parts, characters and unlocks, meta progression across runs, difficulty ladder
   (ascensions etc.). Numbers wherever the files have them.
5. `enemies.csv` if the game has PvE: the enemies and how they telegraph intent (the closest thing to our ? strip).
6. `REPORT.md` (one page, plain words) - the game's core loop in 5 lines; what makes a turn a decision; how it shows information
   and hides it; how the deck grows and thins; the 10 best ideas we could learn, each with "in MMA Duel this would be..." and its
   risk; and a side-by-side with MMA Duel (read proto/mmaduel/engine/content_v13.json, rules_v13.json, docs/MMACORE4_RESULT.md):
   cards per fighter, keywords, resources, hidden information, progression - what we have, what they have, what we lack.
CSV: UTF-8, comma separated, a header row, quotes where needed. Claude builds the Excel workbook from your CSVs afterwards.

## Feedback loops
None: a read-only study; nothing feeds back into the game.

## Not allowed
No edit outside `docs/deckref/<your slug>/` and `ops/research/DECKREF1_<SLUG>_NOTES.md` (optional working notes). No new
downloads. Nothing of theirs into the repo (no art, no code, no pasted card text). Never `git add -A`. No questions in the tab.
At most 2 python / node processes. The watchdog before any batch that runs over a minute
(`powershell -NoProfile -ExecutionPolicy Bypass -File E:\FightCamp\Lean\ops\Tools\pc_watchdog.ps1 -Once`; RED = wait 5 min).

## Contract
- OWNS: docs/deckref/<slug>/ (and ops/research/DECKREF1_<SLUG>_NOTES.md)
- RED_TEST: `python -c` check that every CSV parses, cards.csv has one row per card the files define (print both counts - they
  must match, or say which cards and why not), and no effect cell is longer than 160 characters (our words, short).
- REGRESSION: none (no code).
- VISUAL: none (shots, if any, stay outside the repo).

## Result
RESULT lines, then the last line `DECKREF1 <SLUG> DONE`:
- `RESULT: cards -> <n rows> of <n defined>`
- `RESULT: mechanics -> <n>, synergies -> <n>, progression rows -> <n>`
- `RESULT: decoded copies deleted -> yes`

## Prior research
ops/research/CARDREF1_REFERENCE_GAMES.md (read whole - how MMC, Kungfu Card and Breachway were read before), IRONREAD1_IRONBOUND_
SYNERGIES.md (the model for a synergy read), SYNERGY1*.md, CARDBATTLER1_*.md, CARDREF2_MARTIAL_ARTS.md.

## What would a human do?
A designer studying a game they admire: pull the full card list, sort it by what each card is FOR, find the 5-10 engines the
designers built on purpose, note the numbers that make them work, then ask what one idea we would steal.

## Prefab check
None: this is a read.

## Worker D - MMA Arena (added S606, owner: "yes add it i instaaled use rea on all if need")
Slug `mmaarena`, folder E:/SteamLibrary/steamapps/common/MMA Arena (Steam app 1047380). It was downloading when you were
launched: wait until `E:/SteamLibrary/steamapps/appmanifest_1047380.acf` shows "StateFlags" "4" (check every 2 minutes, at
most 90 minutes; then work with what is on disk and say so). REA is allowed on it (the owner's words above). What we know:
CARDREF1 section 2 (rules and fixed numbers read on 22 Nov); the move VALUE table was not in the local files then - look again
(game data, asset bundles, StreamingAssets, and any cache the game keeps under %USERPROFILE%/AppData/LocalLow or /Roaming).
It is an ONLINE game: no runtime hooking, no network capture, no memory reading. PLAYING IT IS ALLOWED (owner S606: "run it on
your virtual desktop make a new fighter just to find everything and then delete the fighter.i think my account also mayhave
everything unlocked or many things uunlock you can access it to see numbers only"):
- Only on the never-shown desktop with `tools/hidden_play.py` (read its header: start in the background, `wins` must report no
  window on the visible desktop, `seq` to click / type / `shot`). Pictures to E:/tmp/deckref1/mmaarena/shots, opened with the
  file tool. Never his monitors. First check the game is not already running (he may be playing it): if it is, wait.
- Steam trap: a Steam game started from its exe may quit and be restarted BY STEAM on the visible desktop. Right after `start`,
  run `wins`; if a window of the game is on the visible desktop, stop that process by PID at once and report it - do not retry
  in a way that shows windows to him.
- His account: LOOK only - collection, move lists, numbers. Spend nothing, buy nothing, change no setting, play no ranked or
  online match, send nothing to other players.
- Make ONE new fighter for the study (any name, e.g. DECKREF), read every move / level / number the screens show, then DELETE
  that fighter, and only that one. If the game asks for anything that costs money or currency, stop and report.
- Record numbers from the screens into the CSVs (effects in our own words); the screenshots stay outside the repo and are
  deleted at the end with the decoded copies.
If the values are still not reachable, list every move with discipline, target, position, level and secondary effect, and leave
the value cells empty with "server-side" in the notes. Last line `DECKREF1 MMAARENA DONE`. Do not touch the workbook: Claude rebuilds it
(add `('mmaarena', 'MMA Arena', 'Arena')` to GAMES in docs/deckref/build_workbook.py only if asked).

## Worker E - LONESTAR (added S606, owner: "do same analysis on lonestar installed on e to learn deaper combos and synergies")
Slug `lonestar`, folder E:/SteamLibrary/steamapps/common/LONESTAR (Unity Mono: LONESTAR_Data/Managed/Assembly-CSharp.dll + the
assets). REA is allowed (the owner's rule). Same files as the others (cards, mechanics, synergies, progression, enemies, REPORT),
PLUS the reason he asked for it - DEEPER COMBOS:
- `combos.csv`: every combo / engine the files make possible: name, the pieces (cards / parts / relics), the trigger chain step by
  step (A triggers B, B adds X to C...), the payoff with its numbers, the example turn that fires it (what is played in what
  order, what each step yields), how deep it is (pieces needed), what breaks it, and the cap or the lack of one.
- `synergy_graph.csv`: one row per "feeds" link: from (card / keyword / resource), to, what is passed (a status, a resource, a
  trigger, a multiplier), and how often it fires. From this, name the hubs (the 5-10 things most combos run through).
- In REPORT.md, a section "How Lonestar makes combos deep" (the rules that let a combo grow: triggers on triggers, multipliers,
  positional / adjacency rules, timing, resource conversion) and "10 combo rules we could use in Puncher's Chance", each with an
  example sequence in OUR fight (a Puncher's Chance turn using our cards) and its risk / cap.
Last line `DECKREF1 LONESTAR DONE`. Do not touch the workbook or the page: Claude rebuilds them (add `('lonestar', 'Lonestar',
'Lonestar')` to GAMES in docs/deckref/build_workbook.py only if asked).
