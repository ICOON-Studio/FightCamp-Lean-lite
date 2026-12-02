# S592 digest (2026-12-02, Fable 5.2) - punches that land on the cards, four runs collected, critics and the pack pictures started

## His words
1. Board, Q-S294-363 "New fight is playable. How does it play?": **"Good, keep going"**.
2. Three marks on the S591 hook / uppercut sheet: point 1 (rear hook take 2, the uppercut) **"not good"**; point 2 (lead
   hook take 2) **"wtf is this it doesnt connec"**; point 3 (rear hook take 1) **"same doesntconnect"**.

## Card art: a punch that lands is SEEN landing (`ops/previews/s591_cardart/`, not in git)
- Cause: in our own contact frames the hit man still holds his guard, so the glove arrives on his GLOVE; the S591 repaint
  ("keep the pose exactly") copied a blocked punch - on every head punch of the set, not only the three he marked.
- `repaint_connect.py [card ...]`: the PUNCHER keeps our pose, the hit man's guard is opened in words (gloves down, the
  glove on bare face, the head knocked, an impact burst where they touch). 4 takes a card (2 credits), `connect/`.
  The rear hook and the uppercut start from the knockdown runs' frame 0 (`blue_rear_hook_ko_r1`, `blue_rear_uppercut_ko_r1`).
- Picks, each opened at full size, in `picks2/`: hook v4, rhook v4, upper v1, check v1, cross v1, over v1, jab v4,
  stiff v1, takeit v2. Sheet `sheetC/cards_that_land.png` (sent, review board, map frame `s592_cards`).
  Known: the lead hook and the check hook show a long, nearly straight arm (our own pose). Rejects: check v2 / v3 (a
  border), upper v2 / v3 (no vest), rhook v3 (the red gloves still up).
- Mock-up with the new pictures: `mock/fight_screen_v2.png` (sent, review board). Board question **Q-S294-364**: "Fight
  page with picture cards and a new HUD ... Build it like this?" (Yes, build it / Change it first).
- NOT remade (no head punch in them): bjab, bhook, the blocks, slip, roll, back, clinch, the steps, guard.

## Collected
- **Arena FIGHT4POS1** (PR 479 closed, commit 1334600ff): its three files merged three-way onto today's copies
  (`git merge-file` with the merge base 965a2a6e1; one conflict in `fight4_habits.mjs` `bout`, resolved by hand: Arena's
  body plus main's `G.cornerOf` line). Three OFF bot switches (`posSample`, `posNext`, `posTurn`); fight output with no
  tune identical before and after; `fight4_check` 105. Re-read on today's rules (`ops/research/s592_fight4/pos1_*.txt`):
  the no-steps man 50% -> 48% with Arena's best set (bar 42), early endings 31 -> 16%, Iron 38%. Stays OFF.
- **ANIMOANS1** (sheets looked at, zoomed): slip (lay back), high block (rear-glove parry), low block (elbows on the
  ribs) read at Long and Mid. The ROLL folds the man to belt height, his head at the other man's hips: not for the page
  until re-baked at half size (`animo_bake.gd ... takes=Bend_At_Waist amount=0.5`, then the render: his game closed).
- **FIGHT4MMA0** and **RUNDESIGN1**: result pages read; critics briefed (below).

## Started (state at the wrap-up, 05:35)
| run | seat | state |
|---|---|---|
| ROADCRIT1-B | Fable console worker | DONE in 4 min: balance risk 4, the week 5 depth / 6 play, the road 6 / 7 (`ops/research/ROADCRIT1_B.md`, drawing `roadcrit1/B_10.png`). Under 8: another round of the map. |
| ROADCRIT1-A | Opus console worker (tab ROADCRIT1-A critic) | running (code-checked: reproduces the map's numbers, plays always-rest / always-learn roads) |
| MMACRIT1-A | Opus console worker (tab MMACRIT1-A critic) | running; its drawing is written, it waits on the watchdog (memory RED) to render |
| MMACRIT1-B | - | NOT launched (three PC agents at once; Fable's weekly limit is at 88%: run it on Opus or wait for Thursday) |
| ANSWERPICS1 | Opus console worker (tab ANSWERPICS1 worker) | running: red test written, waits on the watchdog. Brief `TASK_ANSWERPICS1.md`: slip / high block / low block at Long and Mid as one scene from the one-man layers; the roll and Close stay on today's pictures; `?ans=0` = the old pictures |
| FIGHT4ST1 | Arena, chat 01a234cc, branch `arena/ea734832-fightcamp-lean-lite` | running (the bot budgets stamina) |

Critic B's list for the road (the nine changes are in its page): break "learn until the cards run out, then rest" (a hurt
not rested gets worse once), the first bout before the first week, DANGEROUS gives a better belt-night pick instead of
skipping a bout, the tape changes the fight screen, each LEARN dealt against the man, a week for Iron, cut TUNE-UP,
measure the road itself, the man as the picture.

## The man who reads the first punch (item 3 of the S592 page) - measured, nothing changed
`fight4_habits.mjs n=80 seed=30 only=readLine` (`ops/research/s592_fight4/read_*.txt`):
| tune | habit | as Silk | as Iron | as Ghost | worst pairing |
|---|---|---|---|---|---|
| none | 53 | 61 | 43 | 54 | Silk v Iron 64 |
| `bot.genR:8` (the bot carries "he makes the right read" over to every first punch) | 50 | 63 | 36 | 52 | Silk v Iron 71 |
| `bot.genR:-1` | 50 | 63 | 36 | 52 | 71 |
| `bot.see:8,bot.genR:4` | 51 | 62 | 39 | 52 | Silk v Iron 63 |
Reading: the bot KNOWING the habit moves it 2-3 points and costs the pressure fighter 4-7; `genR` stays 0. Why: since
`slipEnd`, every first punch except the Uppercut has one right answer (slip a straight, roll a hook) that works 54-62% of
the time (`slip0 30 + slipD 4 x defence`), ends the exchange, gives the lead and opens the counter; a leader who knows it
can only make the first punch cheap or mix the lines behind it. The habit is inside the habits tool's own bar (42-58) on
this seed; the S591 page asked for 45. What is left is a RULE or a new card (a feint: the punch shown is not the punch
thrown), not a bot setting - a design item with its own probe and critics, not started.

## PC
Memory sat at 91-99% all session (his game 4.7 GB, Firefox 5.5 GB, Claude 9-10 GB with the workers): the watchdog went RED
three times and the workers wait on it by their briefs. The finished critic's tab and the Arena browser tab were closed to
free memory. One headless mock-up render of mine ran on a RED reading (a `| head` hid the exit code): read the watchdog
on its own line before a render.

## Traps
- `git merge-file` on a file whose working copy has CRLF: take all three sides from git (`git show <rev>:<path>`), not the
  working copy, or the whole file conflicts.
- Arena's page in a HIDDEN browser pane: `read_page` is empty, refs cannot be clicked, the only `textarea` is the
  reCAPTCHA response field (never fill it: S592 filled it by mistake and cleared it). What works: `resize_window 1280x800`,
  a screenshot, focus the `[contenteditable=true]` box, `type`, Return.
- A python edit inside a shell line followed by other lines: a failed assert does not stop the next line. One edit, one check.
- `agent_comms.py ask --attach` wants an absolute path for a file under `ops/previews/`.
