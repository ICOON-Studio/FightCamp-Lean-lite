# KICKFIGHT1 critic brief - Puncher's chance, the kickboxing fight (S597)

Open first: ops/research/CRITIC_PACK.md and ops/research/CRITIC_ACCESS.md (the whole game). Then docs/KICKFIGHT1_RESULT.md
(the probe table), the pictures in docs/kickfight1/exe/ (the .exe at 1920 x 1080 and his 1920 x 945 window, a landed Body Kick
in the ring), docs/kickfight1/film/ (web stills + kb_film_30s.mp4, 34 s of a kickboxing bout on the web page) and the rules:
proto/twohands/core/fight4_rules.mjs (deck 'kickboxing', TUNE kick keys, the kick cards in CARDS).

## What it is
The boxing card fight with a second deck: the punches + Low Kick, Body Kick, Head Kick, Teep, Knee. A legs bar (leg damage slows
his steps, capped), Block low CHECKS a low kick (the kicker's own leg pays 3), Step in JAMS a kick inside its range, a kick ends
the combination (a Low Kick or Teep may open it), the defender sees only KICK, not which one. Boxing deck unchanged.

## Score (bar 7; NO fun score - not played yet)
1. DEPTH of the kick deck - are there real choices between the five kicks and the punches at each range, and real answers to
   each kick (check, jam, roll, block)? Is any kick strictly better or never worth it? 0-10.
2. BALANCE - read the probe table: kickboxer v kickboxer, boxer v kickboxer, every card's share of plays. 0-10.
3. READS on the screen - can the player tell, from the hand and the ring, which kick lands where, what it costs, and what the
   check / jam did? 0-10.
For each: what is missing, what is useless, what each changes for the player.
End with THE LIST TO 10/10 (most important first, buildable) and draw your 10/10 as a 1920x1080 HTML page rendered with
tools/render_mockup.py.
