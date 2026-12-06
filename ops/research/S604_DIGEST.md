# S604 digest (6 Dec 2026, Opus 5.5)

## Stage 1 - collect what S603 left running
- READSTRIP2 merged (FAILED: the ?-?-?-? strip pays ~5 bouts in 100; seeing his whole turn barely helps). PROGRESS7 merged (the
  upgrades pass; the BASE fight has a fixed plan at 72.2 / 76.5%: body jab, body hook, rear hook, step in + block the shown zone).
  RINGCLICK1 merged (the click-the-men page, ringclick_check PASS bouts=6 paths=23). SYNERGY2B collected by diff (FAILED: the three
  effects cost the victim < 4 win points, so no answer can pay 5; the answers win the exchange). Arena PRs #487 / #488 closed
  (RING2D2 merged by diff in S603; SYNERGY2A superseded).
- LOCK2 told the PROGRESS7 finding; its reply: with its lead switches on the plan still wins 71.7 / 73.5 -> LOCK2 closes FAILED on
  that bar, the zone answer named as the next fix. LIVEGUARD6 told his Q-421 "Yes, put round 4 in" (installing).
- Six finished worker consoles stopped (RAM 80% -> 77%); four landed worktrees retired by hand (E: 17.9 -> 25 GB free).

## Stage 2 - his asks of the session
- "why feint requires 2 attacks ? why cant the attack start with fake ?": the RULES never needed two (feintAny / feintFree since
  S596); the WEB page did (its Feint card waited for 2 punches and always faked the first). Fixed (v0.604.1): click Feint first,
  the next punch picked is the fake, any slot but the last, THROW says "add a punch after it". The .exe already worked this way
  (Fight4Hand FEINTANY2). Checked in the pane: fake in slot 1 and in slot 2 thrown, no console errors.
- "what is this ?" (NOT THROWN tiles) + "so how the player knwos why his punch did nothing ?": the tile's reason was computed and
  hidden by a later CSS rule; the verdict's fallback said "You were punching too.". CUTWHY1: the tile shows its reason in yellow,
  the picture greyed; the verdict names the punches that never came ("Your Left Hook and Check Hook never came"; 3+ = "Your last
  3 punches never came"), both homes word for word: fight4_resolve_why_test PASS web_diff=0, fight4_verdict_card_test PASS
  twin_diff=0 why_long=0.
- "what decided means ?": the strip tag now says WON IT FOR YOU / WON IT FOR IRON (BIGGEST PUNCH when even), both homes.
  KNOWN, NOT REPRODUCED: his shot showed "IRON - 4" over a COUNTER Jab in Iron's lead; the rules open a counter only for the
  defender (two openWindow calls), 60 simulated bouts found no held-feint counter. Reproduce from a live bout next session.
- "i want a classic deck board 4 slots for player 4 slots for opponent and show the ? in his strip": QBOARD1 (v0.604.2) - the ?
  page (fight4_q.html, built by tools/qstrip/make_q.py) shows a board in the left panel: his 4 slots over your 4. His turn: his
  row = the ? strip, your row = where your one answer meets each punch (a ? stays a ? there). Your turn: your combination below,
  his hidden answer above. Shots: ops/previews/s604_qboard/ (sent to him).
- The women's overhand from the same World Class HD lift: 20 runs rendered (hidden desktop, ~10 min), ground-locked, sheets
  opened, installed (install.py w); fight4_overhand_runs_test PASS 667 checks (458e5d0b9). On /review.
- His run ask (Q-416/417): RUNSCOPE_S604 (nine mechanism pages, Claude's decisions) -> RUNDESIGN3 (console worker) wrote them:
  TRAINDRAFT, COACHES, SHARPEN, SCHOOLS, SIGNATURE, BELTS, WEEK, GHOSTS, GYM_META + OVERVIEW (merged 1bfc02f2c). Finding: the card
  fight deals no hand, so removal does nothing -> a RING CAP of 8 cards picked on the versus page. John's links: 7 held, 2
  sub-claims did not, 4 unreachable (marked). Critic A (code-checked) running (RUNCRIT1A); critic B next.
- Cartwheel prices read (Basic $16 / 200 credits, Pro $50 / 500; ~3 credits a 2-actor 2 s clip); its terms make the uploader
  answer for the video's rights -> what ships should be lifted from video we film. Board Q-422.
- FREELOCAL1 (his video's repos) queued to John (SQ383): each tool's code AND weights licence, commercial use.

## Stage 3 - METHOD
LEVERS_SCOPE_S604: PROGRESS7 / LOCK2 / SYNERGY2B / READSTRIP2 agree - ONE ANSWER DOMINATES (block the zone of the shown first
punch) AND EVERY CHOICE IS TOO SMALL (an exchange's best decision ~1-2.5 damage, ~0.7 win points a damage point). No new strip /
synergy / progression / lock patch round until its phases are built: LOCK3 (the zone answer; brief written), LEVERS1 (fewer,
bigger exchanges / effects that bite), then re-run what waited. Board Q-423.

## Board
Q-422 Cartwheel after the trial; Q-423 fix the core first; Q-424 cards into the ring (8 / all); Q-425 after the title; Q-426 trait
slots (3 / 4).
