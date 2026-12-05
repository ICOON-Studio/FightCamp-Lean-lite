# RESOLVE2C - critic review (fresh eyes, presentation round)

Material read: ops/research/CRITIC_PACK.md (incl. "THE CARD FIGHT" section), ops/research/CRITIC_ACCESS.md, the film
ops/previews/s600_resolve2/resolve2_film.mp4 (45 s, 1920x1080; frames pulled at 2 fps into ops/previews/resolve2/frames,
f_NNN = t (NNN-1)/2 s), and the stills in ops/previews/resolve2/stills. Every picture named below was opened at full size.
No earlier score was read. No fun score (presentation round).

## Scores

| Axis | Score | Evidence |
|---|---|---|
| 1. UNDERSTAND WHAT HAPPENED | 6 | At 4.0 s (f_009) it works: YOUR "BODY JAB" card against IRON's "BLOCK LOW" with a BLOCKED stamp and the line "IRON BLOCKS YOUR BODY JAB" - who, what, what it met, all on screen; but at 34.0 s (f_069) and 44.0 s (f_089) the meet lane shows only a blank card back or nothing while the line says "YOU BLOCK HIS LEFT HOOK" / "IRON SLIPS YOUR JAB", and at 14.0 s (f_029) three chips say "Overhand / Body Jab / Left Hook STOPPED" with no word of why they stopped. |
| 2. UNDERSTAND WHY | 5 | Exchange 4 is right (29.0 s, f_059: "Iron's Body Jab (beat 2)... You had no defence - you were punching" matches the TRADE beat), but exchange 3 (22.0 s, f_045) says "A free counter after a miss" when the beats just showed a FEINT he did not bite, and exchange 2 (14.0 s, f_029 / web_verdict) reads "Even - the biggest: Iron's Cross (beat 1), 7 to the head: You punched back into it." - three clauses glued by colons. |
| 3. READ (from a sofa) | 6 | The beat line is big and the number bigger (web_crit: "IRON ROCKS YOU WITH THE LEFT BODY HOOK FOR 13", the 13 about 60 px), stamps are about 45 px; but chip text is cut ("STOPPE..." at 19.0 s f_039, "LANDS -3 ..." at 32.0 s f_063), the .exe line is clipped mid-word ("YOU HIT HIM WITH THE JAB FOR 3 TO THE H", exe_landed; "...FOR 4 TO THE", exe945_trade), and HISTORY sets each line one word per row (web_history: "IRON / HITS / YOU / WITH / THE / CROSS"). |
| 4. MATCH (his words) | 6 | Beat by beat with the line as it happens is delivered (f_023 at 11.0 s: TRADE stamp and "IRON HITS YOU WITH THE CROSS FOR 7" in the same instant), but the "Hearthstone" part is weak: the two cards appear side by side in a dark strip under the ring and the stamp lands on them - no attacker card travelling into the answer card, no impact, and the damage number does not fly to the hit man's body figure (web_crit: the -13 floats on the ring floor at the left; web945_landed: the -7 hangs at the right edge over nothing). |
| 5. NOT IN THE WAY | 6 | Faces and the hand stay clear during play (f_009, f_053), but the feint is said three times at once (19.0 s, f_039: FEINT stamp + "IRON'S FEINT! YOU DID NOT BITE" big words + the narrator line), the .exe SPEED 2x button sits on top of the IRON'S PICKS text (exe_down: "IRON'S [SPEED 2x] SLIP 71%"), and the counter tooltip covers three hand cards (20.0 s, f_041). |

**OVERALL: 6 / 10 - below the bar of 7.** The idea is right and the moment it works (f_009, f_023, web_crit) it reads well;
it loses the player where the lane goes blank, where the Why disagrees with the beats, and where text is cut.

Other things seen (not scored separately):
- Label mismatch: the lane header says "ROUND 1, EXCHANGE 2 OF 10" while the score box says "EXCH 3 / 10" (19.0 s, f_039).
- The .exe and the web page are not the same screen: the .exe verdict sits under a "PLAY-BY-PLAY - 1" heading with a
  "THE EXCHANGE SO FAR / THE EXCHANGE PLAYS..." box (exe_verdict, exe_landed); the web has neither.
- exe_down: line "YOU ARE DOWN!" and a DOWN! stamp, but the blue fighter is drawn standing in guard.
- "IRON leads" banner replaces the narrator line during your counter window (20.0 s, f_041) - reads like Iron is attacking.

## To reach 10/10 (most important first)

1. **Never an empty lane.** Every beat that has a line has its two cards in the lane with a stamp (block, slip, roll,
   step in, miss included). Hold each beat until its cards have met: minimum 0.9 s of "both cards + stamp" at 1x.
   Fixes f_069 / f_089.
2. **Why built from the beats, one sentence.** Generate it from the deciding beat's chip: "Your Body Jab [2] landed while
   he was spent from the feint" - name the chip number, the cause, the result; no colon chains. Never "after a miss"
   when the beat was a feint; add a feint case. Show the deciding chip number as a yellow tag in the line.
3. **Nothing cut, anywhere.** Narrator line: shrink the font or drop to two full lines before clipping (.exe "TO THE H");
   chips: 2 lines of whole words, no ellipsis; HISTORY: the line runs the full width of the row, cards to its left.
   Add a test that fails when any label's text overflows its box in the .exe.
4. **The Hearthstone move.** The thrower's card starts at his side (blue from left, red from right), travels 300-400 px
   and strikes the answer card (0.25 s, small shake), the answer card flips on contact, then the stamp. A block bounces the
   attacker card back; a slip makes it pass behind; a trade makes both cards strike each other.
5. **Damage flies to the body figure.** The -N travels from the lane to the hit zone (head or body) on the hit man's
   plate figure and lights it (picture 3); never a number left floating on the ring floor.
6. **Say a thing once.** At a feint: the stamp OR the big words, not both; the narrator line carries the result.
7. **Name the cut-short punches.** Unthrown cards read "NOT THROWN - combination broken at beat 2" (hover for why),
   never a bare "STOPPED".
8. **One label for the exchange number** (lane header and score box agree), and nothing overlaps the PICKS text in the
   .exe (move SPEED into the button row).
9. **One screen in two homes.** The .exe uses the web's layout for the lane, the line and the verdict (no extra
   PLAY-BY-PLAY / "THE EXCHANGE PLAYS..." box), so the owner judges one design.
10. **A knockdown is shown on the body** (fallen pose or a knee) when the line says "YOU ARE DOWN!".

## My 10/10, drawn

![critic 10/10](critic_10.png) - docs/resolve2/critic_10.html -> docs/resolve2/critic_10.png (1920x1080, rendered with
tools/render_mockup.py). Pink numbers: (1) attacker card struck into the answer card, stamp between them with the damage;
(2) the beat line in one full line, number biggest, the last beat dimmed below it; (3) the damage lit on the hit man's body
figure on his plate; (4) the chip row in whole words, numbered, the deciding chip outlined; (5) one Why sentence that
points at the chip numbers.
