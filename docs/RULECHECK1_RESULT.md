# RULECHECK1 - machine checks on Rules 1.6 LIVE (S609)

Run: `node proto/mmaduel/engine/check_rulecheck1.mjs` (about 2.5 min; `--quick` about 40 s; `--out f.json` saves every row).
Loaded the way the page loads it: rules_v16 + content_v16 + rulings.json. No rule, content, engine or page file was changed.

**RULECHECK1: 19/25.** The 6 FAILs are real findings, not broken checks: every planted mutant is caught. The script stays red until they are fixed.

## Result by check
| check | verdict | what ran |
|---|---|---|
| 1 Graph | clean | 16 matchups, 18 positions, 457 nodes, 2314 edges: no dead card, no unreachable finish, no forced idle, no state without a way out |
| 2 Producer / consumer | 13 findings | 49 live source files, 73 cards, 102 rule keys |
| 3 Hidden information | bots clean, Read clean, **page leaks 2 ways** | 48 bouts, 3757 bot questions on a scrambled twin, 2840 page views |
| 4 Second answer | clean | 600 bouts, 906 second answers: always after a Read, never a third; 23 Read feints (8 answered = bitten, 15 left = nothing) |
| 5 Every refusal says why | gaps in all 4 cases | 600 bouts, 1027 fizzles, 29137 held answer cards |
| 6 Determinism | clean | 60 bouts run twice and replayed, 15 through the page loop |

## Findings, most important first
### A. His breath bar gives away the hidden card (1135 views, all 48 bouts)
The engine takes the card's breath (`v12/resolve.mjs` resolveSlot, `f.sta -= cost`) BEFORE the Read / answer question, and the page draws that state.
Example: pressure_boxer, seed 37920944, turn 1 slot 1: a Body Jab shows 8, a Hook in the same hidden slot shows 7.

### B. A full Submission threat names the hidden card (7 views, 3 bouts)
With his threat full, Basic Cover and the Guard vanish from the offered answers and the panel says "NO BASIC COVER: his Submission threat is full" only when the unread ? IS a submission.
Example: bjj_technician, seed 2464528355, turn 5 slot 1: Scissor Sweep offers basic_cover + guard; Triangle Choke offers nothing and prints the message. The same difference shows in the offered answers, the blind odds and the left panel.

### C. An answer card in your hand disappears with no word (4398 of 29137 held)
The answer panel lists only usable answers. Wrong position (all of ground_cover, slip, parry, high_guard, body_shell, arm_defence, step_out, hip_escape_reaction, check_kick, sprawl); slip / step_out unpayable under Chop (92); Basic Cover on a second answer against a full-threat submission (1).

### D. Fizzles with a vague reason
- A knockdown (you at KNOCKED_DOWN or OVER_DOWNED) reads "the fight moved" - about 20 card ids (jab, cross, hook, teep, study_him, step_back ...).
- Technical Stand-Up short of breath because of the Control tax reads "too tired or not possible from there" (`fizzleWhy` compares the printed cost, not the taxed one).

### E. A refused card says only "not now" (50 cases, always with cards already on the strip)
follow_down_basic (43), then hook, teep, body_jab, shoulder_feint, cage_cut.

### F. A card does nothing and the log does not say why
Study Him with Reads already at the most (554), Recover Breath with breath and fatigue already full (79). The board stamp still reads as if it worked.

### G. Declared but unused (tidy-up, no play effect seen)
- Card field `applies_status` (CAGE_PRESSURE on teep, cage_cut; LIMPING on low_kick) is not read: the engine has its own rules for both.
- Card fields `tags`, `control_side`, `no_clinch`, `sweep` and `reaction.vs` (16 cards): read only by old v1.1 code or not at all.
- Rule keys `edges`, `exactPositions`; fighter fields `defended`, `momSpent`: not read by the live engine.
- LEG_SUB is answered by Basic Cover's list but no card attacks with it.
- **Design, not tidy-up:** HIGH_KICK and PUSH attacks have no specialist answer (with `narrow`, a specialist stops only its first family).

## Planted mutants (each caught)
1 a finish card from a position that does not exist. 2 a status nobody produces; a tag and a card field nobody reads. 3 a bot that peeks at his hand and strip; a Read that uncovers more than one card; a panel that prints his hidden card. 4 a second answer with no Read; three answers a turn. 5 a refused card with a blank reason; a fizzle with a blank reason. 6 a bot with unseeded dice.

## Limits
- The hidden-data test keeps what is public the same (ATTACK / NO ATTACK, STRIKE / GRAPPLE, width, basic or not). The drawn HUD is not rendered in node: his breath is checked from the page's own snapshot, which hud.mjs prints.
- The cards dropped at the hand limit go to the discard pile, which the bots count as public; treated as public here.
- "Producer / consumer" finds reads by text in the live files.
- The graph runs each card as a success with breath and Momentum full.
- Not covered: TEST 1.6kd, TEST 1.7, Gauntlet reward decks, the .exe port. Player understanding and the Read-premium numbers of section 6 are not rule checks.

## Regression (unchanged)
`check_web.mjs` 15173/15173; `WEB_RULES=v16` 16572/16572; `check_tourney1.mjs` 31/31.
