# KICKUI1 - the kickboxing screen bugs from the owner's review (S600)

Brief: ops/research/TASK_KICKUI1.md (review ops/research/KICKREVIEW_S600.md). Branch kickui1, page v0.600.12. Not merged.

Prior research followed: KICKFIGHT1-3 results ("a kick ends it" - now one wording), S597 hand by area with the red reason on
the card, HUDC6 (the card and slot layout this fixes in place).

## The method: ONE legality
`planWhy(G, plan)` (core/fight4_rules.mjs) and its twin `F4Core.plan_why` (scripts/rules/fight4, helpers in the new
F4Legal.gd) return "" or ONE plain reason. `planLegal` / `plan_legal` are now `plan_why == ""`. The screen asks it at the
CLICK (the card it would add: `addWhy` / `Fight4Hand.add_why`) and at THROW - both homes. The wording
"A kick ends the combination" is one constant (KICK_END / L.KICK_END).

## RULE SWITCH to measure (KICKBAL1)
`TUNE.kickOpen 6 -> 0` in both homes: the Low Kick and the Teep may no longer open a combination (the owner's bug 1,
"Low Kick -> Jab accepted"). A gating switch, not a number, but it changes play: in the kickboxing fixture (50 bot bouts)
leads opening with a kick 260 -> 143, kick-opened combinations 179 -> 41, kicks thrown 574 -> 429. Fixtures re-dumped
(corner, default, edge, kickboxing, narrate, resolve_why, startlong, switches). KICKBAL1 should measure the kick deck
with this on.

## Bug by bug (web page + .exe)
1. Legality half-enforced - FIXED both. Low Kick -> Jab refused at the click, the Jab card says the reason in red; Jab -> Knee
   -> Cross refused (the knee counts as a kick); THROW names the reason when a combination cannot go.
2. Fast clicks built illegal combos - FIXED both. Every click is checked against the plan it would make; THROW re-checks.
3. Three wordings - FIXED both: "A kick ends the combination" on cards, slots, header, THROW. The old "kick ends it" /
   "one kick only" lines are out of the card tables.
4. Three percentages - FIXED both: the Trade card's big number and its buttons show the chance your punch lands AFTER his
   guard (hit x (100 - stop)), the number the result line reports. The tooltip shows the guard's share.
5. Corner +0 card - FIXED both: a pick that gives +0 is not offered (never none: the body pick stays while it gives breath).
6. Cut card text - FIXED both at 1920x1080 and 1680x945 (page check): card lines wrap to two rows, answer cards wider,
   kick slot "High kick" / "Low kick" instead of "KICK - HI...". A fanned lead card still lets the next card cover part of
   its bottom line; the header states the reason in full.
7. Debug line "his kicks from Long: LOW 0 - HIGH 0" - REMOVED both (AK.habits gone).
8. Range strip v header - FIXED both: the range tabs show the range you throw from after a queued step.
9. Cards moving while building - FIXED both: the hand keeps each card's place within the exchange (a refused click, a
   step, a card added).

## Evidence
- Page: `python proto/twohands/tools/fight4_kickui_page.py http://127.0.0.1:8811/ docs/kickui1/after 1920x1080 1680x945`
  -> KICKUI_PAGE ok at both sizes; on origin/main (served copy) it reproduced bugs 1, 2, 6, 8, 9. Node:
  `node proto/twohands/tools/fight4_kickui_check.mjs` -> KICKUI_CHECK ok=12 bad=0; fight4_kick_check ok=55 bad=0,
  fight4_check ok=157 bad=0.
- .exe: tests/fight4_kickui_test.gd -> FIGHT4_KICKUI failures=0. Mutants: click check removed -> 4 FAIL (bugs 1, 2);
  hand pin off -> 9 FAIL (bug 9); range tabs not updated -> 1 FAIL (bug 8).
- RESULT: TESTS="fight4_kickui_test fight4_screen_test fight4_rules_match_test fight4_kick_screen_test fight4_cardface_test
  fight4_bot_match_test fight4_rules_edge_test fight4_narrate_test fight4_resolve_why_test fight4_resolve_test" -> all PASS.
- fight4_kick_answer_test went red (its one seeded bout no longer showed a hidden kick lead with kickOpen 0). Changed to try
  up to 6 seeds until a hidden kick is answered and swapped, and to read "High kick" / "Low kick":
  FIGHT4_KICK_ANSWER failures=0 checks=4 swaps=2 stepin=4.
- Stills (opened): docs/kickui1/before/ and docs/kickui1/after/ - <size>_built / _step / _answer at 1920x1080 and 1680x945.
  .exe stills were not rendered (headless tests above cover the .exe screen).

KICKUI1 DONE
