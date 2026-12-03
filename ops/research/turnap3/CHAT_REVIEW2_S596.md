# The owner's second playtest chat (claude.ai, project Puncher's Chance, chat "Game playtest review report", 3 Dec 2026)

Source: https://claude.ai/chat/9d51e6f8-de09-4e82-a4e9-27675bf43919 (his chat; read in Chrome on his request "can you get the context from this").
Build played: v0.596.turnap1 (proto/twohands/turnap.html). Three bouts: Silk v Iron (KO'd R2), Iron v Silk (lost 28-29), part of Silk v Ghost.
Its own caveat: "Source fetch is blocked ... the scoring rule below is inferred from match evidence, not read from the code."
His prompts, verbatim: "playtest this and write a reveiew and recommendation on how to improve the flow,fun,depth for the player";
"do you think the judges were wrong on this one ? whoever control middle and pushes more should be rewarded";
"give me your report for the developer"; then "or can you improve this on the spot ? and playtest it until its perfect ,you can
add/change mechanics or cards whatvwer you want and giveme your version" -> that chat is now REBUILDING the page as its own v2
(plan: extract source, build v2, headless harness + tuning, hands-on playtest, deliver file + changelog).

## Review 1 (flow, fun, depth) - claims, in short
FLOW
- The log is the game: knockdown / KO / round end are one grey line each; panels never react (no flash, numbers, HURT state).
- Log reverse-chronological, declarations and resolutions interleaved -> group each exchange, oldest first, dice behind a toggle.
- His turn is longer than mine: every punch he throws opens a defence prompt, most with one obvious answer -> auto-resolve when I
  have nothing to spend, or a standing guard policy that prompts only on heavy shots and reads.
- RANGE RATCHET: at Long there is no Step in; the AI closes for free ("Iron walks through it - Mid", "Ghost steps in - Close")
  while I pay 1 AP to make distance.
- Bugs: "AP tyour turn"; "his turn" in my panel; Head -6/122 after the KO; defence costs read "1 st" while the resource is AP;
  Fakes vanish at Close unexplained.
FUN
- Silk v Iron is a beating: Overhand 12 / 26 crit v Check Hook 6 / 11 with equal heads (122 v 124); he needs 8 clean, I need 22;
  also losing on points 12-20. Reversed it is a split decision: the asymmetry is the style, not the AI.
- Stalemate: correct defence -> round 2 of Iron v Silk 0 v 3 over ten turns; blocking should cost more / guard decay harder.
- No agency when gassed: "takes it" seven times at 0 stamina 0 AP -> desperation clinch, a last swing at bad odds, survival points.
- Feints dead: no %, no tell, no hint of what makes him bite; a miss is punished by an Overhand crit into a knockdown.
DEPTH
- Card says crit 22%, resolver 37% (+10 Cross, +6 Timing, -4 Chin, +10 behind the jab, +15 he is punching): show the live
  number on the face, the stack on hover.
- Defence answers itself: cards print "Block low - does not stop it", "Slip - does not stop it" -> hide stop %, show the punch's
  shape (high/low, heavy/quick), make defence a bet; then feints carry the system.
- AI has one move: Trade to nearly everything, Block high on a read; press / out / counter are skins (Ghost should invite leads,
  Silk circle and refuse, Iron walk in and eat jabs).
- Invisible: ring position and ropes, +10 at full reach, guard decay on blocking (6 -> 2, silent refill), hurt / chin states.
- Body work inert: his body 67/69 after three rounds -> body damage should drain stamina and lower guard.
FIRST: (1) Step in at Long + AI pays AP to close; (2) live crit / hit on the card face; (3) body drains stamina; (4) hide stop %,
show punch shape; (5) knockdown / hurt / KO moments (count, panel state, bell); (6) Overhand down or Silk's ceiling up.

## Review 2 (scoring, the developer report)
Bout: Iron (player) v Silk (AI). Card: R1 points 6-7 -> 10-9 Silk; R2 0-3 -> 10-9 Silk; R3 15-0 -> 10-9 Iron; 28-29, Iron
landed 21 v 10 and lost.
- Round-by-round is right, keep it.
- 10-8 appears knockdown-only: R3 was a 15-0 shutout, Silk HURT, 0 stamina 0 AP, "takes it" x7 -> 10-9. An earlier 12-20 round
  with a knockdown was 10-8. R3 as 10-8 = 29-29.
- R2 indefensible: Iron pressed and landed nothing, Silk circled, stepped back, clinched, WARNED FOR HOLDING, won 10-9. The warning
  costs nothing ("prints and is discarded").
- His "whoever controls the middle and pushes more": half right. Ring position is tracked ("Iron has the ropes behind him") and
  feeds nothing. Only EFFECTIVE aggression counts (landing while advancing), never walking forward; else the out-fighter dies.
- Model: clean punching decides a round when the margin is clear (>= 4); margin <= 3 -> tiebreakers: effective aggression, ring
  generalship (share of the round the other man had the ropes behind him, who dictated range changes), defence (made him miss,
  blocked heavy shots). A referee warning costs a point; holding subtracts.
- 10-8 on any of: knockdown; the other man unable to answer >= 3 turns (0 AP / 0 stamina, forced takes); margin >= 10; he ends the
  round HURT and shut out.
- Range fix supports it: AI must pay AP to close; Step in at Long.
- Cheapest win: a RUNNING SCORECARD on screen during the round ("I went into round 3 not knowing I was down 18-20").
- Points run 0-15 a round but the card is 10-9 almost always: it throws the signal away.
