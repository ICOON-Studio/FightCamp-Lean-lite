# Reference read: Football Rising (installed as "Your Football Life") - S582

Owner S582: "you can also check Football Rising:Zero to Hero installed on e, for more ideas". Method (owner REA rule):
read-only text scan of the installed pack `E:\SteamLibrary\steamapps\common\Your Football Life\FootballRising.pck`
(a Godot 4 game, 687 MB); field names and short strings only, counted with grep; nothing run, copied or decrypted.
Everything below is INFERRED from names, in our words - enough for the shape, not the numbers.

## What it seems to be made of
- A CAREER of one player from youth up ("youth training", XP, training kinds), with card play inside matches.
- CARDS BY ROLE: card ids carry a position prefix (defensive mid, winger, attacking mid, centre back, striker), so the deck
  is what your role and growth give you, not a fixed starter.
- EVERY CARD IS A CHANCE: actions resolve as success or fail ("dribble success / fail", a base success rate per card, a
  success boost in percent, "tackle resist"), not as fixed damage.
- RARITY TIERS of the same action (normal / super / legend versions: "legend dribble", "god tackle", "desperate tackle").
- STAMINA: a match stamina cost per card, a recovery value.
- CHAINS BY CHANCE: "chance to continue", "more chances" - a success can keep your move going (a chain that ends on a fail).
- TRAINING BY KIND: technique, speed, recovery, physical, judgment, attack, defense, light / basic, team - each raises a
  different side of the player; an injury chance is tied to training.

## Ideas for Puncher's Chance (Claude, S582)
1. The owner's athlete idea is this game's spine: a body with attributes, moves learned through TRAINING, the deck grows
   from what was trained - confirmed as a working shape by a shipped game.
2. Levels of the same move (a plain Jab, a sharp Jab, a "Lightning Jab") instead of new cards: training upgrades a card.
3. Training kinds map to boxing: pad work (technique), sparring (judgment / reads), roadwork (cardio), strength (power),
   defence drills (guards and reads) - each training week is a choice with a cost (fatigue, an injury chance).
4. A chain that continues while it lands (our combination: a 1-2-3 keeps going while punches land, ends when one is
   blocked or slipped) - a natural cap on long combinations, alongside the stamina pool.
5. Keep our fixed outcomes (damage known, the read is the gamble) rather than success-percent dice: the owner's game
   is a read game; percent rolls would hide why a punch missed.
