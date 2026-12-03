# HUDC2 critic 2 - the .exe fight screen against look C "bold arcade"

A fresh critic (Opus), 3 Dec. Read: docs/hudc2/critic2_brief.md, ops/research/CRITIC_PACK.md (head). Opened with the Read tool:
the four marked pictures' notes (2026-12-03-01/-02/-03/-06, marked.png of -03 and -06), exe_compare_a / a945 / b / c / lead,
and the full stills fight4_a_lead, f_leadhe, n_after, k_panels_answer, g_corner, web_leadme_150. Card paintings and the men's
pictures judged for PLACE and SIZE only.

## Scores

| | Score | Why, in one line |
|---|---|---|
| 1. MATCH to the C mocks | **7 / 10** | Every zone of C is in the right place (top bars, R1 plate, lead banner, range tabs, combination, hand, exchange tiles, big result slab, CRIT! slab), but the hand and the small labels are a size down, a few texts sit on busy backgrounds, and the crit moment keeps the whole hand up where C clears it. |
| 2. READABILITY and HIERARCHY | **7 / 10** | Who leads (YOUR LEAD / HIS LEAD / NEXT: IRON ATTACKS) and the one big yellow action read at once; what just happened reads from the slab and tiles; but four texts are near-unreadable and two moments show stale or useless words. |
| 3. HIS MARKS | **5 of 6 answered, 1 partly** | Details below. |

No fun score (owner rule: fun is rated after play).

## 3. His marks, one by one

| Mark | Answered? | Why |
|---|---|---|
| 01 "move the pointer and line next to the body not inside" | **ANSWERED** | The pointer lines are gone. The head and body numbers now sit in two rings BESIDE the holo figure (head ring at head height, body ring at chest height); nothing is drawn inside the body. The hurt part still lights (corner still: head glows yellow, head ring turns red at 58/122). |
| 02 "same here not in his face" | **ANSWERED** | Same change: no line ends in the face. |
| 03 "some better gauges here maybe instead of text" (STAMINA / GUARD) | **ANSWERED** (small) | Each now has a segmented bar under the number (yellow stamina, green guard, empty segments dark, low stamina turns red, e.g. Iron 4/22). The bars are only ~8 px tall and sit tight under the number, so the number still does most of the talking. |
| 06 lead chevrons: "arrow colour matches fighters ? can the arrows be replaced with like a punch thrown to the direction ? it looks cheap" | **PARTLY** | Chevrons are gone and the colour now follows the leader (blue for you, red for him). But what replaced them is a comet streak ending in a starburst ON the other man's head (f_leadhe: a red ring with rays sits on Silk's hair). It does not read as a punch thrown, it reads as "Silk got hit", and it breaks his rule "nothing near the fighters". |
| 3 Dec: the men must stand IN the ring | **ANSWERED** | Men are smaller than the mock; feet stand on the canvas well in front of the back edge. One nit: Iron's boot soles touch the hand's caption line (y ~810) in a_lead / leadhe. |
| 3 Dec: Step in / Step back easy to notice | **ANSWERED** | Two full-width green buttons with arrows sit right above the big yellow button (C had two small green text lines). Hard to miss. |

## What is off (the evidence behind the scores)

1. **Lead effect on a head** (f_leadhe, f_leadme, a945): the starburst sits on the receiving man's head. Mark 06 asked for a punch thrown toward the other side; owner rule says effects stay behind the men and nothing near them. The web page's version (web_leadme_150) is no better - its comet also flies at head height, and its painted "YOUR LEAD" on the canvas is half hidden by the men.
2. **Red text on the red corner pad**: "IRON'S PICKS 1 seen SLIP 100%" (a_lead) sits over the red turnbuckle pad - red on red, hard to read. C had "IRON'S HABIT" as one short line that clears the pad.
3. **Grey-on-dark labels nobody can read**: "LAST EXCHANGE - ROUND 1 - EXCHANGE 1 OF 10" above the tiles (n_after), the line under "IRON THROWS" (k_panels: "You see his first ..."), the narrator line "waiting for the first exchange" (leadhe, crit), "PUNCHES 0 of 3". All are dark grey on the dark floor gradient.
4. **Crit moment is noisy and stale** (p_crit_slab): the CRIT! slab is right, but the full hand, the step buttons and TAKE A BREATH stay lit underneath, and the narrator still says "waiting for the first exchange". C clears the bottom to a THIS EXCHANGE strip (YOU 1 / YOU 2 - NOW in yellow / YOU 3 NEXT) and has a hit burst at the glove.
5. **Hand is a size down from C**: card titles and numbers are fine, but the caption "HAND - UP TO 4 - CLICK ORDER IS THROW ORDER - NUMBERS FROM CLOSE" is ~13 px capitals; C's caption is short ("HAND - UP TO 4 - CLICK ORDER"). The combination slot 4 butts into card 1 (no gap at x ~470).
6. **Holo rings are cramped**: three-digit numbers ("124", "122") fill the ring edge to edge, and the "/ 122" under them is tiny. C's jersey numbers had room.
7. **Corner screen shows things you cannot use** (g_corner): the CLOSE / MID / LONG tabs stay up between rounds, two corner cards offer "+0 STAMINA" and "+0 BODY" (a choice that changes nothing should be greyed with the reason, or not offered), and "WATER AND A BRE..." is cut.
8. **Exchange tiles**: C shows the whole exchange (5 tiles); the .exe shows 3 in a_after - fine when the exchange had 3 beats, but the tiles leave a 300 px empty gap before the result text; the result block could sit closer.

## THE LIST TO 10/10 (MATCH first, most important first; all layout work)

1. **Replace the lead streak + head starburst with a thrown glove, behind the men.** A painted glove (leader's colour: blue #3a8cff for you, red #ff4a4a for him) about 90 px wide, travelling from the leader's side toward the other along the TOP rope line (y ~250, above both heads, never crossing a head), with 3 speed lines behind it, 0.4 s, drawn behind the men and the ropes in front. No ring or burst on anyone's head. Same on the web page.
2. **Crit moment clears the bottom like C**: while the CRIT! slab shows, hide the hand, step buttons and the big button; show C's THIS EXCHANGE strip (3 tiles 230 x 100 px, bottom-left, the crit tile in yellow #ffcc33 with "NOW"). Add the white-blue burst at the GLOVE, behind the struck man's head (owner rule). Narrator must say the crit line, not "waiting for the first exchange".
3. **Move IRON'S PICKS off the red pad**: put it on a dark plate (black 70 %, 8 px corner cut) right-aligned under Iron's bar at y ~190, one line: "IRON'S HABIT  SLIP 100%  - 1 seen"; the second line moves to the hover.
4. **Lift every grey caption to readable**: LAST EXCHANGE header, the line under IRON THROWS, the narrator when idle, PUNCHES n of 3 - all at least #c8cdd8 on a dark plate, 16 px minimum.
5. **Gauges bigger**: stamina and guard segment bars 14 px tall (from ~8), 4 px gap under the number, the number stays as is. That finishes mark 03.
6. **Holo rings 10 % bigger** (or drop the "/ max" into the hover): three digits must have 6 px clear of the ring edge.
7. **Shorten the hand caption** to C's "HAND - UP TO 4 - CLICK ORDER" and give 12 px between combination slot 4 and card 1.
8. **Keep the boots off the HUD**: drop the hand caption 10 px or raise the men 10 px so no sole touches it.
9. **Corner screen**: hide the range tabs; grey a "+0" corner card and say why on it ("you are full"); widen the title box so "WATER AND A BREATH" fits.
10. **After-exchange layout**: pull the result block (MADE HIM MISS ... / IRON LEADS button) left so it sits 40 px after the last tile, as in C.

With 1-4 done MATCH goes to 9; 5-10 take it to 10.
