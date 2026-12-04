# MATCH32 map (S597) - bust at the line, round 2: GO ON or STAND after every punch (31)

Owner S597: "something like the other fun card like Αγωνια or 31", then "Yes, test both" (board question Q-S294-385 stays open).
Round 1 (ops/research/MATCH31_MAP_S597.md): no rule stayed; both critics named one fix - decide punch by punch. Agonia's match (A) is
dropped (it rarely binds without a dealt hand). Status: PROBED on the MATCH31 rules copy + the TEST PAGE; nothing built into the game.
Result table: docs/MATCH32_RESULT.md. Code: proto/twohands/tools/match31/ (rules + bots, search "MATCH32") and proto/twohands/tools/match32/.

## The rule (Claude, designer) - variant B2
1. The leader plans up to 4 punches (his first guess). After EACH punch of his he sees landed / stopped and his LOAD and picks GO ON (the
   planned next card, a swap for another legal card, or one more card past the plan, 4 at most) or STAND.
2. LOAD per punch: jab / stiff 4, body jab 5, cross 7, hooks / uppercut / body cross 8, body hook / overhand 9. A punch that does not land
   adds strain 5. Line 24. Over the line after a punch = BUST; a card that alone crosses the line is not thrown (BUST 100% on its card).
3. THE BAND: stand with the load at 20-24 = keep the lead (even with nothing landed) + 12% damage on his next opener (one opener, ends with
   the round). Below 20: today's rule (keep it if a punch landed).
4. The damage bonus (+20% x load / line) reads the PLANNED load only; the strain only counts to the line.
5. Bust price, ONE: B2 = a free counter for him, no forced lead change. Price 1 (the lead + a counter he pays for) is measured beside it.
6. Every GO ON card shows its bust chance ("BUST 42% · blocked 27"); the bot's quick rule reads the same function (bustOdds).
Numbers: VARIANT_TUNE.B2 = { line 24, strain 5, band 4, bandTot 1, bustBonus 20, goon 1, bustPrice 2, bustSt 0, carryDmg 12 }.
Controls on the same copy: F = today + 15% leader damage (flatLead), T = today + A's trade filter (tradeF).

## The verdict of the probe (docs/MATCH32_RESULT.md)
B2 as run passes busts (9.7%), knockdowns, the depth meter (3.74 real choices a lead v today's 2.63; more than 2 in 66% v 40%; error 0.40)
and the lead kept (57.5%); it FAILS the premium over the flat-damage control (-0.9), the endings (49.8% early v 29.2%), two pairings, the
GO ON v STAND gap (8.5% of windows within 2 points), and the fixed-stop bots (stop at 16 wins 54.6%). The bust price drives the endings:
price 1 brings them back (see the result's last column).

## Feedback loops
GO ON -> a band stand -> the lead + 12% on the next opener -> more leads kept -> more combinations to push. Caps: one opener, only from the
band, the load resets each combination, a bust hands over a counter. Measured: the lead kept 42 -> 57.5%; with the free counter (price 2)
the endings rose to 50%; with price 1 they return to today's.

## The menus (where each rule shows) - the test page now, what the .exe build would wire
| menu | shows | test page (fight4_match.html?v=B2) | .exe build (after his yes) |
|---|---|---|---|
| the lead hand (f4_hand.js zones) | each card's load and the running total "LOAD 8 -> 20 / 24"; no card is refused for the line any more | DONE (strip on every card, no glow) | Fight4Hand: the strip on the card face |
| the throw strip (slots) | each slot's running load; header LOAD n / 24 · you decide after each punch | DONE | Fight4Strip header + slot sub-line |
| THE GO ON / STAND window (new) | after each punch of yours: the load (LOAD 12 = 12 / 24, the strain apart), one card per GO ON option (the planned card, SWAP IN, ONE MORE) with hit %, damage, crit, its load and "BUST n% · blocked x" or "safe · lands y"; a STAND card with the load, what it keeps (the band: the lead + 12%) | DONE (docs/match32/goon_B2.png) | a react window kind 'goon' in the Fight4 screen (the counter / press windows' place), same cards |
| the prompt line | GO ON OR STAND - one click. Stand at 20-24: keep the lead, +12% on your next opener | DONE | the window title |
| the narrator cause line | "Silk STANDS at 24 / 24 - near the line: he keeps the lead, +12% on his next opener", "Iron BUSTS: 21 + 5 strain = 26, over 24 - a free counter for him", "Silk goes on: Body Cross" | log lines with meta (stand / bust / go) | a cause record written by the rules (METHOD NARRATE7), the booth words it |
| the answer side | the leader's load is not shown to the answerer yet (critic A #6) | NOT DONE | "HIS LOAD 15 / 24" on the answer hand |
| the version line | MATCH31/32 TEST v0.597.m2 · B2 · ?v=B2 / 0 / A / B / C | DONE (top left) | - |

## Tests and tools
- `node proto/twohands/tools/match31/zero_diff.mjs n=12` -> diff=0 (variant 0 = today).
- `node proto/twohands/tools/match32/trial.mjs n=6` - the printed bout with every window and its bust %, then a 6-bout count.
- `node proto/twohands/tools/match32/probe.mjs v=B2 seed=40 n=120 nDeg=60 nMeter=6 arms=...` (R, B, D, G, S8-S20, M), run_controls.sh,
  run_final.sh (PART 1 / 2), run_p1.sh (price 1, one job at a time, watchdog-gated), summarize.mjs.
- `python proto/twohands/tools/match32/page_test.py docs/match32 8832` (serve proto/twohands on 8832): MATCH32_PAGE PASS - a GO ON / STAND
  window with STAND, every GO ON card with its load, every risky card with its bust %, nothing past 1920 x 1080, bouts end.

## Critics (DEPTH and BALANCE only, bar 7; no fun score)
Briefs: docs/match32/critic_a_brief.md (design) and docs/match32/critic_b_brief.md (reads the code). Worker consoles cannot start critics;
the main session's CRITICS tab runs them - reviews to docs/match32/critic_a_review.md / critic_b_review.md, each with THE LIST TO 10/10 and
its 10/10 drawn.
