# READSTRIP1D - the "?" strip as a pure JavaScript module with its tests (S601; Dola; self-contained, no repo needed)

You write CODE this time. JavaScript only (ES modules, Node 20, no packages). Give back TWO complete files, each in its own
code block with the file name on the line above it: `f4_strip.mjs` and `f4_strip_test.mjs`. Use braces and semicolons
everywhere so the code survives lost indentation. No explanations between the files; a short note after them is fine.

## The game in five lines
A boxing card fight. Each exchange the opponent lays out a SEQUENCE of up to 4 cards (punches and steps), e.g.
jab - step_in - body_hook - step_back. The player sees a 4-slot strip of it BEFORE answering. The owner's idea: the strip starts
as ? - ? - ? - ? and is uncovered by what the player has already seen this opponent do in this fight. The strip never lies.

## Cards (id: kind, lane, speed)
jab: attack, high, fast | body_jab: attack, low, fast | cross: attack, high, medium | body_cross: attack, low, medium |
left_hook: attack, high, medium | right_hook: attack, high, medium | body_hook: attack, low, medium |
overhand: attack, high, slow | uppercut: attack, high, slow | step_in: move, none, fast | step_back: move, none, fast |
guard_high: guard, high, fast | guard_low: guard, low, fast | feint: attack, high, fast (shown as an attack; never named).
An empty slot is `null` and always shows as empty.

## Reveal levels of one slot
0 = "?" | 1 = KIND (attack / move / guard) | 2 = KIND + LANE (high / low; a move shows its direction in / back) |
3 = NAME (the card id). The module returns for each slot `{level, kind, lane, name}` with the fields above its level set to null.

## Three keys (the thing we will compare; `key` is an option)
- "exact" (the owner's): the whole 4-card sequence is the pattern. Seen 0 times before: all slots level 0. Seen once: every slot
  level 1. Seen twice or more: every slot level 3. A sequence that shares its FIRST n cards with a known one shows those first n
  slots at the known level and the rest at 0 (his example: after jab-step_in-body_hook-step_back twice, a new
  step_in-cross-body_hook-guard_high reads step_in - ? - ? - ? only if a known sequence starts with step_in; otherwise all ?).
- "opener": the first TWO cards are the pattern key. Slots 1-2 use the count of sequences seen that start with the same two
  cards; slots 3-4 use the count of sequences seen with the same two openers AND the same card in that slot. Count 0 -> level 0,
  1 -> level 1, 2 -> level 2, 3 or more -> level 3.
- "habit": each slot is keyed on the card BEFORE it (slot 1 on the range: "close" / "mid" / "long", given in the input). The
  count is how often this opponent followed that previous card (or range) with this exact card. Same count -> level steps.

## Options (all with defaults; every one changes the result and must be tested)
`key` ("exact"); `maxFree` (3: the highest level given for free; with 2 a name is never shown free); `slowBonus` (1: a slow card
gets +1 level, a fast card +0, never above 3 - slow punches are easier to see coming); `read` (0: the player's read skill, an
integer 0-3 that is ADDED to the count before it is turned into a level, never to the level itself, and never lifts a slot seen
0 times above level 1); `paidLook` (null or a slot index 0-3: that slot is shown at level 3 whatever else says);
`movesFirst` (true: a move slot is always at least level 1).
A feint is never shown above level 2 and at level 2 or less it looks exactly like the attack it copies (`shownAs` in the input).

## API
`export function newBook()` -> an empty memory of one opponent.
`export function observe(book, sequence, range)` -> records one full sequence the player has now seen (after the exchange).
`export function reveal(book, sequence, range, options)` -> array of 4 slot objects for the strip shown BEFORE the exchange.
`export function countNamed(strip)` and `export function countHidden(strip)` -> helpers for a probe.
Pure functions: no randomness, no dates, no input mutated except `book` by `observe`. `reveal` never changes `book`.

## Tests (f4_strip_test.mjs, run with `node f4_strip_test.mjs`, prints one line per case and `F4_STRIP_TEST PASS n=<count>`
or `F4_STRIP_TEST FAIL <case>` and exits 1)
At least 30 cases: the owner's two examples above word for word; each key at counts 0-3; maxFree 2 hides names; slowBonus on a
slow and a fast card; read 0-3 and its cap on an unseen slot; paidLook; movesFirst; a feint at every level; empty slots;
`reveal` leaves `book` unchanged (deep compare); two different opponents' books never mix; the strip never shows a card that is
not in the sequence (the strip never lies) checked over 500 generated sequences from a small seeded generator of your own.
